# Runs the reader's code: in Pyodide (python/runtime.ts) and in the
# project's .venv for the tests (python/testing.ts), so the browser and
# the tests agree. Ported from PCAP_prep's harness.py.
#
# A panel run is a script: main.py with fresh globals. A run with a
# `scope` (sandbox) is a notebook cell: its namespace carries over
# between runs, and the last expression's repr is printed with
# `display`. Every run starts in a working directory that holds only
# the run's files.
import ast
import builtins
import contextlib
import importlib
import io
import json
import linecache
import os
import shutil
import sys
import traceback
import types

FILENAME = "main.py"
WORK = None
_SYS_PATH = list(sys.path)
# Pyodide turns bytecode caching off; CPython writes __pycache__ on
# import, and lessons show it.
sys.dont_write_bytecode = False
# Packages that take a while to import: imported before the run's
# clock starts (lab_prepare).
HEAVY = ("numpy", "pandas", "matplotlib", "sklearn", "scipy")


def lab_init(work):
    global WORK
    WORK = work


def _is_learner_file(path):
    return bool(path) and path.startswith(WORK + "/")


def _forget_learner_modules():
    """Drop every module imported from the working directory.

    So the next run imports its own files.
    """
    for name, module in list(sys.modules.items()):
        paths = [
            getattr(module, "__file__", None) or "",
            *(getattr(module, "__path__", None) or []),
        ]
        if any(p.startswith(WORK + "/") for p in paths):
            del sys.modules[name]
    sys.path[:] = [WORK, *_SYS_PATH]
    importlib.invalidate_caches()


def lab_reset(files_json):
    """Empty the working directory and seed it with the run's files."""
    os.chdir("/")  # the in-memory FS can't remove the current directory
    if os.path.isdir(WORK):
        shutil.rmtree(WORK)
    os.makedirs(WORK)
    os.chdir(WORK)
    _forget_learner_modules()
    for name, text in json.loads(files_json).items():
        path = os.path.join(WORK, name)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8", newline="") as f:
            f.write(text)


def lab_files():
    """Text of every file in the working directory after a run.

    Keyed by relative path ("logs/day.txt"); None for a binary file.
    Bytecode in __pycache__ is left out.
    """
    out = {}
    for folder, dirs, names in os.walk(WORK):
        dirs[:] = sorted(d for d in dirs if d != "__pycache__")
        for name in sorted(names):
            path = os.path.join(folder, name)
            try:
                with open(path, encoding="utf-8", newline="") as f:
                    out[os.path.relpath(path, WORK)] = f.read()
            except UnicodeDecodeError:
                out[os.path.relpath(path, WORK)] = None
    return json.dumps(out)


def _imported_modules(src):
    try:
        tree = ast.parse(src)
    except SyntaxError:
        return set()
    names = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            names.update(alias.name.split(".")[0] for alias in node.names)
        elif (isinstance(node, ast.ImportFrom) and node.module
              and not node.level):
            names.add(node.module.split(".")[0])
    return names


def lab_prepare(src):
    """Import the heavy packages src uses, before the clock starts.

    matplotlib draws off-screen, and plt.show() draws nothing: the
    figures come back from lab_figures().
    """
    for name in sorted(_imported_modules(src) & set(HEAVY)):
        try:
            importlib.import_module(name)
        except Exception:
            continue  # the run reports it
        if name == "matplotlib":
            import matplotlib

            matplotlib.use("Agg")
            import matplotlib.pyplot as plt

            plt.show = lambda *args, **kwargs: None


def lab_figures():
    """Every open matplotlib figure as a base64 PNG (then closed)."""
    if "matplotlib.pyplot" not in sys.modules:
        return json.dumps([])
    import base64
    import warnings

    plt = sys.modules["matplotlib.pyplot"]
    images = []
    for num in plt.get_fignums():
        buffer = io.BytesIO()
        # Agg in Pyodide warns about fractional sizes: not the reader's
        # problem.
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            plt.figure(num).savefig(
                buffer, format="png", dpi=110, bbox_inches="tight"
            )
        images.append(base64.b64encode(buffer.getvalue()).decode())
    plt.close("all")
    return json.dumps(images)


_CAUSE = (
    "\nThe above exception was the direct cause of the following "
    "exception:\n\n"
)
_CONTEXT = (
    "\nDuring handling of the above exception, another exception "
    "occurred:\n\n"
)


def _reader_frames(e):
    """The frames of e's traceback in the reader's files."""
    return [
        f
        for f in traceback.extract_tb(e.__traceback__)
        if f.filename == FILENAME or _is_learner_file(f.filename)
    ]


def _traceback_text(e, seen):
    """e's traceback as CPython prints it, trimmed to the reader's.

    The exceptions e came from go first, joined by CPython's lines:
    the cause of `raise ... from error` always, an exception it was
    raised while handling only if it passed through the reader's
    code.
    """
    seen.add(id(e))
    text = ""
    cause, context = e.__cause__, e.__context__
    if cause is not None and id(cause) not in seen:
        text = _traceback_text(cause, seen) + _CAUSE
    elif (
        context is not None
        and not e.__suppress_context__
        and id(context) not in seen
        and _reader_frames(context)
    ):
        text = _traceback_text(context, seen) + _CONTEXT
    if isinstance(e, SyntaxError) and _is_learner_file(e.filename):
        e.filename = os.path.relpath(e.filename, WORK)
    frames = _reader_frames(e)
    if frames:
        # A module from the working directory appears under its
        # relative path ("helper.py").
        listing = "".join(traceback.format_list(frames))
        listing = listing.replace(f'File "{WORK}/', 'File "')
        text += "Traceback (most recent call last):\n" + listing
    # With its traceback, so the message gets Python's hints ("Did you
    # mean: 'price'?"). Paths in messages ("consider renaming
    # '/home/pyodide/lab/a.py'") are shown relative too.
    exception = traceback.TracebackException.from_exception(e)
    last = "".join(exception.format_exception_only())
    return text + last.replace(WORK + "/", "")


def _error(e):
    """An exception as a dict, the traceback trimmed to the reader's.

    Only main.py and the modules in the working directory stay in the
    traceback. `line` is in main.py.
    """
    frames = _reader_frames(e)
    main_lines = [f.lineno for f in frames if f.filename == FILENAME]
    line = main_lines[-1] if main_lines else None
    if isinstance(e, SyntaxError) and e.filename == FILENAME:
        line = e.lineno
    return {
        "type": type(e).__name__,
        "message": str(e).replace(WORK + "/", ""),
        "line": line,
        "traceback": _traceback_text(e, set()),
    }


def _exit(code=None):
    """exit() and quit() for the reader's code.

    The built-in ones close sys.stdin, which would break input() in
    every later run on this interpreter.
    """
    raise SystemExit(code)


def _echo_input(prompt=""):
    """input() that echoes the line read, as a terminal shows it."""
    line = builtins.input(prompt)
    sys.stdout.write(line + "\n")
    return line


def _quiet_input(prompt=""):
    """input() for mission checks: no prompt and no echo.

    So the output compares exactly, however the prompt is worded.
    """
    return builtins.input()


def _main_module(quiet_input=False):
    """A fresh module __main__; its __dict__ is the program's globals.

    exit, quit and input are replaced in a copy of the builtins, so
    they don't show up in the program's globals or dir().
    """
    read = _quiet_input if quiet_input else _echo_input
    replaced = {"exit": _exit, "quit": _exit, "input": read}
    main = types.ModuleType("__main__")
    main.__builtins__ = {**builtins.__dict__, **replaced}
    return main


@contextlib.contextmanager
def _running_as_main(main):
    """sys.modules["__main__"] is the program while it runs.

    So code that looks itself up there finds the program's names, as
    in a terminal: unittest.main() finds the program's test classes.
    sys.argv is that of `python main.py`.
    """
    before = sys.modules.get("__main__")
    argv = sys.argv
    sys.modules["__main__"] = main
    sys.argv = [FILENAME]
    try:
        yield
    finally:
        sys.argv = argv
        if before is None:
            del sys.modules["__main__"]
        else:
            sys.modules["__main__"] = before


def _lines(text):
    """Text compared line by line.

    Trailing spaces and blank lines at the end don't count.
    """
    return "\n".join(line.rstrip() for line in text.rstrip().split("\n"))


def _check(ns, check):
    """One mission check, evaluated in the program's globals.

    `call` is an expression; it passes when its value equals `expect`
    (of the same type), what it printed matches `prints` and/or it
    raised `raises`. Ported from PCEP_prep.
    """
    result = {
        "call": check["call"],
        "passed": False,
        "got": None,
        "want": None,
        "printed": "",
        "error": None,
    }
    buffer = io.StringIO()
    try:
        with contextlib.redirect_stdout(buffer):
            got = eval(check["call"], ns)
    except Exception as e:
        result["printed"] = buffer.getvalue()
        result["error"] = f"{type(e).__name__}: {e}"
        result["passed"] = check.get("raises") == type(e).__name__
        return result
    result["printed"] = buffer.getvalue()
    result["got"] = repr(got)
    passed = "raises" not in check
    if "expect" in check:
        want = eval(check["expect"], {"__builtins__": builtins})
        result["want"] = repr(want)
        passed = passed and type(got) is type(want) and got == want
    if "prints" in check:
        same = _lines(result["printed"]) == _lines(check["prints"])
        passed = passed and same
    result["passed"] = passed
    return result


_scopes = {}


def lab_run(src, scope=None, fresh=False, display=False,
            checks_json="[]", quiet_input=False):
    """Run src as main.py.

    With fresh globals, or in the namespace `scope` (kept between runs;
    `fresh` empties it). With `display`, the last expression's repr is
    printed, as in a notebook. A mission run passes `checks` (run in
    the program's globals when it raised nothing) and `quiet_input`.
    Returns JSON: {"error": null or the error, "expr": source of the
    last expression or null, "checks": [...]}.
    """
    lines = src.splitlines(True)
    linecache.cache[FILENAME] = (len(src), None, lines, FILENAME)
    if scope is None:
        main = _main_module(quiet_input)
    else:
        if fresh or scope not in _scopes:
            _scopes[scope] = _main_module()
        main = _scopes[scope]
    ns = main.__dict__
    error = None
    expr = None
    try:
        tree = ast.parse(src, FILENAME)
        last = None
        body = tree.body
        if scope is not None and body and isinstance(body[-1], ast.Expr):
            last = body.pop()
        with _running_as_main(main):
            exec(compile(tree, FILENAME, "exec"), ns)
        if last is not None:
            expr = ast.get_source_segment(src, last)
            code = compile(ast.Expression(last.value), FILENAME, "eval")
            with _running_as_main(main):
                value = eval(code, ns)
            if display and value is not None:
                print(repr(value))
    except SystemExit:
        pass
    except BaseException as e:
        error = _error(e)
    finally:
        sys.stdout.flush()
        sys.stderr.flush()
    checks = []
    if error is None:
        with _running_as_main(main):
            checks = [_check(ns, c) for c in json.loads(checks_json)]
    return json.dumps({"error": error, "expr": expr, "checks": checks})
