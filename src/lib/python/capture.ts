// Running code like a notebook cell in a named namespace (sandbox, missions): variables carry over
// between runs of the same scope, the last expression's repr is printed (with `display`), and errors
// come back as data with only the cell's own frames in the traceback. The Python source below runs in
// the Pyodide worker and in `.venv` (python/testing.ts), so the browser and the tests agree.

export interface CellRun {
	/** The source of the last expression, or null if the code doesn't end with one. */
	expr: string | null;
}

/** What `_lab_run` returns: a CellRun, or the error (formatted like a traceback). */
export type CellResult = CellRun | { error: string; errorType: string };

/** Defines `_lab_run(code, ns, display) -> JSON` (a CellResult) and `_lab_namespace(scope, fresh)`. */
export const LAB_PY = String.raw`
import ast as _lab_ast
import json as _lab_json

_lab_scopes = {}

def _lab_namespace(scope, fresh=False):
    if fresh or scope not in _lab_scopes:
        _lab_scopes[scope] = {"__name__": "__main__", "__builtins__": __builtins__}
    return _lab_scopes[scope]

def _lab_error(e):
    import traceback
    frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename == "<cell>"]
    head = "Traceback (most recent call last):\n" + "".join(traceback.format_list(frames)) if frames else ""
    return head + "".join(traceback.format_exception_only(type(e), e))

def _lab_run(code, ns, display=False):
    import linecache
    linecache.cache["<cell>"] = (len(code), None, code.splitlines(True), "<cell>")
    try:
        tree = _lab_ast.parse(code, "<cell>")
        last = None
        if tree.body and isinstance(tree.body[-1], _lab_ast.Expr):
            last = tree.body.pop()
        exec(compile(tree, "<cell>", "exec"), ns)
        expr = None
        if last is not None:
            expr = _lab_ast.get_source_segment(code, last)
            value = eval(compile(_lab_ast.Expression(last.value), "<cell>", "eval"), ns)
            if display and value is not None:
                print(repr(value))
        return _lab_json.dumps({"expr": expr})
    except Exception as e:
        return _lab_json.dumps({"error": _lab_error(e), "errorType": type(e).__name__})
`;
