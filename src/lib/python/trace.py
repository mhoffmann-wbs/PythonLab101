# Memory step-through: runs code as main.py under sys.settrace and
# records, before every line and at every return, yield and exception,
# the call frames and the heap objects they reach. Loaded into
# harness.py's namespace (it uses FILENAME, _main_module,
# _running_as_main and _error). The JSON shape is python/traceTypes.ts.
# Grown from PCAP_prep's pcap_trace and its _Values.
import dis
import inspect
import types

MAX_STEPS = 200
MAX_ITEMS = 30  # items of one container
MAX_OBJECTS = 80  # objects in one step; more are drawn as their repr
MAX_REPR = 60
_YIELD = dis.opmap["YIELD_VALUE"]
CO_NEWLOCALS = inspect.CO_NEWLOCALS
# Drawn inline unless the snippet sets heap: 'all'. None, True and
# False are always inline.
_SCALARS = (int, float, complex, str, bytes, range)
_SINGLETONS = (type(None), bool)
_SEQUENCES = (
    ("list", list),
    ("tuple", tuple),
    ("set", set),
    ("frozenset", frozenset),
)


class _Dots:
    def __repr__(self):
        return "…"


_DOTS = _Dots()


class _TraceLimit(BaseException):
    """Stops a trace that reaches its step budget.

    Not an Exception, so the traced code can't catch it.
    """


class _Tee:
    """Stands in for sys.stdout and keeps what was printed.

    Passes the text on, and hands out what was printed since the last
    step.
    """

    def __init__(self, inner):
        self.inner = inner
        self.pending = []

    def write(self, text):
        self.pending.append(text)
        return self.inner.write(text)

    def flush(self):
        self.inner.flush()

    def take(self):
        text = "".join(self.pending)
        self.pending = []
        return text


def _short(text):
    return text if len(text) <= MAX_REPR else text[:MAX_REPR - 1] + "…"


def _safe_repr(value):
    try:
        return _short(repr(value))
    except Exception:
        return f"<{type(value).__name__}>"


def _dunder(name):
    return name.startswith("__") and name.endswith("__")


def _visible(name):
    """Names a frame shows: no dunders, no hidden ones such as ".0"."""
    return name.isidentifier() and not _dunder(name)


def _own_class(cls):
    """A class the reader's code defined, not one of Python's."""
    return getattr(cls, "__module__", None) == "__main__"


def _class_body(code):
    """The body of a class statement: it runs once to build the class.

    The tracer skips it, so a class statement is one step.
    """
    return code.co_name != "<module>" and not code.co_flags & CO_NEWLOCALS


def _inline(v):
    return {"repr": _safe_repr(v), "type": type(v).__name__}


class _Heap:
    """Numbers objects by identity for the whole trace (#1, #2, …).

    Describes, per step, the objects reachable from the frames.
    """

    def __init__(self, heap_all):
        self.heap_all = heap_all
        self.ids = {}
        self.keep = []  # keeps numbered objects alive: no id() reuse
        self.objects = {}

    def number(self, obj):
        key = id(obj)
        if key not in self.ids:
            self.ids[key] = len(self.ids) + 1
            self.keep.append(obj)
        return self.ids[key]

    def start(self):
        self.objects = {}

    def snapshot(self):
        return [self.objects[n] for n in sorted(self.objects)]

    def value(self, v):
        scalar = not self.heap_all and isinstance(v, _SCALARS)
        if isinstance(v, _SINGLETONS) or scalar:
            return _inline(v)
        n = self.number(v)
        if n not in self.objects:
            if len(self.objects) >= MAX_OBJECTS:
                return _inline(v)
            self.objects[n] = None  # placeholder: a cycle back finds it
            description = self.describe(v)
            self.objects[n] = {
                "id": n, "type": type(v).__name__, **description
            }
        return {"ref": n}

    def bindings(self, pairs):
        return [
            {"name": str(k), "value": self.value(v)}
            for k, v in pairs
            if _visible(str(k))
        ]

    def items(self, iterable):
        items = list(iterable)
        values = [self.value(x) for x in items[:MAX_ITEMS]]
        return values, max(0, len(items) - MAX_ITEMS)

    def describe(self, v):
        if isinstance(v, _SCALARS):
            return {"kind": "value", "repr": _safe_repr(v)}
        if isinstance(v, dict):
            pairs = list(v.items())
            entries = [
                [self.value(k), self.value(x)] for k, x in pairs[:MAX_ITEMS]
            ]
            more = max(0, len(pairs) - MAX_ITEMS)
            return {"kind": "dict", "entries": entries, "more": more}
        for kind, cls in _SEQUENCES:
            if isinstance(v, cls):
                items, more = self.items(v)
                return {"kind": kind, "items": items, "more": more}
        if isinstance(v, types.FunctionType):
            return self.function(v)
        builtin = (types.BuiltinFunctionType, types.BuiltinMethodType)
        owner = getattr(v, "__self__", None)
        bound = owner is not None and not isinstance(owner, types.ModuleType)
        if isinstance(v, builtin) and bound:
            # word.upper: a method of a built-in type, bound to word.
            cls = owner if isinstance(owner, type) else type(owner)
            return {
                "kind": "method",
                "name": v.__name__,
                "self": self.value(owner),
                "function": {
                    "repr": f"{cls.__name__}.{v.__name__}",
                    "type": "method_descriptor",
                },
            }
        if isinstance(v, builtin):
            return {
                "kind": "function",
                "name": v.__name__,
                "params": None,
                "builtin": True,
                "defaults": [],
                "closure": [],
            }
        if isinstance(v, types.CellType):
            try:
                return {"kind": "cell", "value": self.value(v.cell_contents)}
            except ValueError:
                return {"kind": "cell", "value": None}
        if isinstance(v, types.MethodType):
            return {
                "kind": "method",
                "name": v.__func__.__name__,
                "self": self.value(v.__self__),
                "function": self.value(v.__func__),
            }
        if isinstance(v, type):
            return self.cls(v)
        if isinstance(v, types.ModuleType):
            return {"kind": "module", "name": v.__name__}
        if isinstance(v, types.GeneratorType):
            return self.generator(v)
        if _own_class(type(v)) and hasattr(v, "__dict__"):
            return {
                "kind": "instance",
                "cls": self.value(type(v)),
                "attrs": self.bindings(vars(v).items()),
            }
        return {"kind": "object", "repr": _safe_repr(v)}

    def cls(self, c):
        attrs = []
        if _own_class(c):
            # Methods such as __init__ are shown; __module__, __doc__
            # and the like are not.
            for k, x in vars(c).items():
                if not _dunder(k) or isinstance(x, types.FunctionType):
                    attrs.append({"name": k, "value": self.value(x)})
        bases = [b.__name__ for b in c.__bases__ if b is not object]
        return {
            "kind": "class",
            "name": c.__name__,
            "bases": bases,
            "attrs": attrs,
        }

    def function(self, f):
        code = f.__code__
        try:
            # Defaults show as "…": their values are drawn as arrows
            # under "default values".
            sig = inspect.signature(f)
            dots = [
                p.replace(default=_DOTS) if p.default is not p.empty else p
                for p in sig.parameters.values()
            ]
            plain = sig.replace(parameters=dots, return_annotation=sig.empty)
            params = str(plain)
        except (TypeError, ValueError):
            params = None
        positional = code.co_varnames[:code.co_argcount]
        values = f.__defaults__ or ()
        names = positional[len(positional) - len(values):]
        defaults = list(zip(names, values))
        defaults += list((f.__kwdefaults__ or {}).items())
        closure = zip(code.co_freevars, f.__closure__ or ())
        return {
            "kind": "function",
            "name": f.__qualname__.replace(".<locals>", ""),
            "params": params,
            "builtin": False,
            "defaults": self.bindings(defaults),
            "closure": [
                {"name": name, "value": self.value(cell)}
                for name, cell in closure
            ],
        }

    def generator(self, g):
        # GEN_SUSPENDED → suspended
        state = inspect.getgeneratorstate(g)[4:].lower()
        frame = g.gi_frame
        suspended = state == "suspended" and frame is not None
        local = dict(frame.f_locals).items() if suspended else []
        return {
            "kind": "generator",
            "name": g.__qualname__.replace(".<locals>", ""),
            "state": state,
            "line": frame.f_lineno if suspended else None,
            "locals": self.bindings(local),
        }


def lab_trace(src, heap_all=False, max_steps=MAX_STEPS):
    """Run src as main.py and record its steps.

    Returns JSON (traceTypes.ts → Trace): {"steps": [...],
    "truncated": bool, "error": null or the error}.
    """
    lines = src.splitlines(True)
    linecache.cache[FILENAME] = (len(src), None, lines, FILENAME)
    max_steps = min(max_steps, MAX_STEPS)
    main = _main_module()
    scope = main.__dict__
    heap = _Heap(heap_all)
    frame_ids = {}
    frame_keep = []  # keeps traced frames alive: no id() reuse
    tee = _Tee(sys.stdout)
    steps = []
    unwinding = set()  # ids of frames an exception is passing through

    def frame_id(frame):
        if id(frame) not in frame_ids:
            frame_ids[id(frame)] = len(frame_ids) + 1
            frame_keep.append(frame)
        return frame_ids[id(frame)]

    def frames(frame):
        stack = []
        while frame is not None:
            code = frame.f_code
            if code.co_filename == FILENAME and not _class_body(code):
                module = frame.f_code.co_name == "<module>"
                names = scope if module else dict(frame.f_locals)
                entry = {
                    "id": frame_id(frame),
                    "name": "Global" if module else frame.f_code.co_name,
                    "line": frame.f_lineno,
                    "vars": heap.bindings(names.items()),
                }
                if code.co_flags & inspect.CO_GENERATOR:
                    entry["generator"] = True
                stack.append(entry)
            frame = frame.f_back
        return stack[::-1]

    def record(event, line, frame=None, detail=None, retval=None):
        heap.start()
        if frame is None:
            # end / error: only the globals are left. The module frame
            # was the first frame traced: id 1.
            stack = [{
                "id": 1,
                "name": "Global",
                "line": line or 0,
                "vars": heap.bindings(scope.items()),
            }]
        else:
            stack = frames(frame)
        ret = heap.value(retval[0]) if retval else None
        steps.append({
            "event": event,
            "line": line,
            "frames": stack,
            "heap": heap.snapshot(),
            "out": tee.take(),
            "detail": detail,
            "retval": ret,
        })

    def tracer(frame, event, arg):
        if frame.f_code.co_filename != FILENAME:
            return None
        if _class_body(frame.f_code):
            return None
        if len(steps) >= max_steps:
            raise _TraceLimit
        line = frame.f_lineno
        if event == "line":
            unwinding.discard(id(frame))
            record("line", line, frame)
        elif event == "return":
            # A frame left because of an exception also "returns"
            # None; that isn't a return.
            module = frame.f_code.co_name == "<module>"
            if id(frame) not in unwinding and not module:
                yielded = frame.f_code.co_code[frame.f_lasti] == _YIELD
                kind = "yield" if yielded else "return"
                record(kind, line, frame, retval=(arg,))
            unwinding.discard(id(frame))
        elif event == "exception":
            unwinding.add(id(frame))
            kind, exc, _ = arg
            record("exception", line, frame, f"{kind.__name__}: {exc}")
        return tracer

    error = None
    truncated = False
    sys.stdout = tee
    try:
        code = compile(src, FILENAME, "exec")
        sys.settrace(tracer)
        with _running_as_main(main):
            exec(code, scope)
    except _TraceLimit:
        truncated = True
    except SystemExit:
        pass
    except BaseException as e:
        error = _error(e)
    finally:
        sys.settrace(None)
        sys.stdout = tee.inner
        sys.stdout.flush()
    if not truncated:
        if error:
            detail = f"{error['type']}: {error['message']}"
            record("error", error["line"], detail=detail)
        else:
            record("end", None)
    return json.dumps(
        {"steps": steps, "truncated": truncated, "error": error}
    )
