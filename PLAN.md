# PythonLab101 – Implementation Plan

An interactive, bilingual (EN/DE) web app that teaches programming with Python, from the very first line. You watch
code run step by step and see what happens in memory: names pointing to objects, function calls stacking up, two
names sharing one list. Then you run real Python in the browser. Afterwards you are ready for `../PandasLab101` and
later `../MLLab101`. Sister app of the `*Lab101` apps (same stack and conventions; the shell comes from PandasLab101).

## Decisions

| Topic         | Decision                                                                                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Framework     | SvelteKit 3 + adapter-static, mdsvex. The shell is copied from PandasLab101 (without `frame/`, `sql/`, `data/`, the SQL toggle and the dataset)                                |
| Routing       | Prerendered `/{lang}/{chapter}/{module}`, `/{lang}/missions/`, `/{lang}/sandbox/`, `/{lang}/glossary/`                                                                         |
| Languages     | EN/DE. Identifiers, code and output stay English. The text never names a target audience                                                                                       |
| Readers       | Complete beginners: no programming knowledge assumed. General programming concepts (program, state, algorithm, decomposition, debugging) are taught, not just syntax           |
| Scope         | Core path = the full PCEP level (30-03 objectives plus the 30-02 extras), then chosen PCAP topics, the standard library, an ecosystem overview and "Python on your computer"   |
| Visual idea   | **Memory step-through**: line by line, names → objects, call frames, aliasing, output so far. Built on the `sys.settrace` tracer of `../PCAP_prep`, extended to a heap diagram |
| Truth         | CPython 3.14 in `.venv` (Pyodide 314.0.7 runs Python 3.14.2). Every output the text claims, every trace and every mission solution is checked there                            |
| `input()`     | Interactive, ported from `../PCAP_prep` (SharedArrayBuffer + `Atomics.wait`; a COI service worker on GitHub Pages)                                                             |
| Practice      | Inline `<Predict>` (guess the output, then reveal) and `<TryThis>`; **missions** per chapter (PCEP_prep's exercise grader); a **sandbox**. No quizzes, no flashcards           |
| Examples      | Small everyday examples with varying topics. **No storyline**                                                                                                                  |
| Docs links    | Every module links docs.python.org (`lib/docs/python.ts`); a test requires a `lib:<module>` link for every standard library module a module's code imports                     |
| Not in the UI | No certification/exam framing (the PCEP/PCAP blueprints are only the coverage checklist below). No links to the sibling apps or the escape rooms                               |
| Deploy        | GitHub Actions → Pages (base path `/PythonLab101`); CI sets up `.venv` on Python 3.14                                                                                          |

## Architecture (target)

- **Shell** (done, from PandasLab101): routes, `paths.ts`, i18n, `ui/`, registry, glossary, `editor/codemirror.ts`,
  `python/` (Pyodide worker, `PythonPanel`, `testing.ts`), `scripts/`, `deploy.yml`.
- **Runtime (Phase 1, done; ported from `../PCAP_prep/src/python/`)**: `harness.py` (run, error capture, module
  support, sandbox cells; trace follows in `trace.py`), the 5 s timeout that restarts the worker, `inputChannel.ts` + `coi-sw.js` + COOP/COEP headers in
  `vite.config.ts` for `input()`, `explain.ts` (beginner explanations of error messages, with DE strings).
- **Heap tracer** (`python/trace.py`, from PCAP's `_Values`): containers, instances, functions, closure cells and
  generators become heap objects with stable ids; children by reference; frames map names to them. Immutable scalars
  are drawn inline unless a snippet sets `heap: 'all'` (needed to show that rebinding creates a new object). Cached
  small ints are never pointed out. Step budget per snippet (cap 200; examples aim for 10–25 steps). One JSON schema
  for CPython and Pyodide.
- **`viz/MemoryView.svelte`** (frames left, objects right, arrows; stable keys so arrows animate) and
  **`viz/StepPlayer.svelte`** (controls modelled on PandasLab's: back/next/play, step chips, one sentence per step,
  output so far). PCAP's `visualizer/trace.ts` (`describeStep`, `changedVars`, `outputUpTo`) is the starting point.
- **Prerendered traces**: `scripts/gen_traces.mjs` runs each module's `traces.ts` in `.venv` and writes
  `traces.generated.json`, so step-throughs show instantly without Pyodide. A test fails when a snippet changed
  without regenerating. Edited code retraces live in Pyodide.
- **Missions** (Phase 2): a goal is function calls with expected values/exceptions or stdin→stdout cases (port of
  PCEP's `exercises/check.ts`); `missions.test.ts` plays every reference solution in `.venv`.
- **Files**: a panel's `files` prop seeds a fresh working directory for every run (done in the Phase 0 worker).

Module folder `src/lib/modules/<chapter>/<slug>/`: `meta.ts`, `content.{en,de}.md`, `examples.ts`, optional
`traces.ts`, optional `Lesson.svelte`/`Art.svelte`, and `<slug>.test.ts`. Text structure: intuition → memory
step-through → Python panel → `<Predict>` / `<TryThis>` → common mistakes → takeaway.

## Chapters (0–15)

**M** = centred on the memory step-through, **C** = a general programming-concept lesson. ✅ = built.

0. **`start`** Programs & Python: ✅ what-is-a-program (C), ✅ interpreter-and-repl (C), ✅ first-script,
   ✅ algorithm-recipe (C), ✅ reading-error-messages (C)
1. **`values`** Values & variables: ✅ literals-and-types, ✅ ⭐ variables-and-names (M, C; the reference
   module), ✅ operators-and-expressions, ✅ input-and-conversion (M), ✅ numbers-bits-notation
2. **`decisions`**: ✅ booleans-comparisons, ✅ if-else, ✅ elif-chains, ✅ nested-and-compound,
   ✅ debugging-by-hand (C)
3. **`loops`**: ✅ while-loop (M), ✅ for-and-range (M), ✅ loop-patterns (C), ✅ break-continue-pass,
   ✅ loop-else
4. **`text`**: ✅ string-basics (M), ✅ string-methods, ✅ formatting, ✅ text-checks (`is…()`, ordering, `ord`/`chr`,
   Unicode)
5. **`lists`**: ✅ list-basics, ✅ list-mutation (M: aliasing vs. copy), ✅ sort-and-search, ✅ nested-lists (M: the
   shared-row trap), ✅ list-comprehensions
6. **`collections`** Tuples, sets & dicts: ✅ tuples, ✅ sets, ✅ dict-basics (M), ✅ dict-iteration, ✅ nested-data
   (M: list of dicts, a JSON-like shape, the bridge to pandas)
7. **`functions`**: ✅ why-functions (C), ✅ def-and-return (M), ✅ parameters-and-arguments (M: the mutable
   default), ✅ args-kwargs, ✅ scope (M), ✅ recursion (M)
8. **`errors`**: ✅ exceptions-intro (C), ✅ try-except, ✅ exception-hierarchy, ✅ defensive-input (C, `assert`)
9. **`stdlib`**: ✅ import-and-namespaces (M), ✅ math, ✅ random, ✅ datetime, ✅ collections-module
10. **`files-data`**: ✅ text-files (M), ✅ csv, ✅ json (M), ✅ pathlib, ✅ re
11. **`objects`**: ✅ objects-and-methods (M), ✅ classes-init (M), ✅ class-vs-instance-vars (M),
    ✅ inheritance-isinstance (M), ✅ reading-library-objects (C: `fit`/`predict`, `repr`, `dir`)
12. **`functional`**: ✅ comprehensions-deep, ✅ lambda-and-key, ✅ map-filter, ✅ closures (M), ✅ generators (M)
13. **`craft`** Robust code: ✅ raise-and-propagate (M), ✅ else-finally-custom, ✅ own-modules (`__main__`),
    ✅ packages-and-pip, ✅ testing-and-debugging (C)
14. **`ecosystem`**: ✅ numpy, ✅ pandas, ✅ matplotlib, ✅ requests (static block + parsing a JSON string: no HTTP
    in the browser), ✅ scikit-learn, ✅ choosing-a-tool (C). Each: what it is for, a typical use case, a small
    runnable taste
15. **`on-your-computer`**: ✅ installing-python, ✅ scripts-and-repl, ✅ editors-vscode, ✅ jupyter,
    ✅ venv-and-pip

## Coverage checklist (internal only, never shown in the UI)

PCEP-30-03 (`../PCEP_prep/src/content/blueprint.ts`) → chapters:

| Objectives                                                             | Chapter(s) |
| ---------------------------------------------------------------------- | ---------- |
| 1.1.1 language fundamentals, 1.2.1 structure rules                     | 0          |
| 1.3.1 literals, 1.3.2 variables, 1.4.1 operators, 1.4.2 console I/O    | 1          |
| 2.1.1–2.1.3 if / elif / nested and compound                            | 2          |
| 2.2.1–2.2.5 while, for, range, nested loops, break/continue/pass       | 3          |
| 3.1.1–3.1.3 lists, 3.2.1 tuples, 3.3.1 sets, 3.4.1 dicts               | 5, 6       |
| 3.5.1–3.5.3 strings: construction, processing, formatting              | 4          |
| 4.1.1–4.1.5 functions, 4.2.1–4.2.2 exceptions, try/except              | 7, 8       |
| 5.1.1 text files, 5.1.2 CSV, 5.2.1 import, 5.2.2 math, 5.2.3 random    | 9, 10      |
| 30-02 extras: numeral systems, bitwise, loop else, list comprehensions | 1, 3, 5    |
| 30-02 extras: recursion, generators, exception hierarchy               | 7, 12, 8   |

PCAP-31-04 (`../PCAP_prep/src/content/blueprint.ts`), chosen parts → chapters: modules and packages, pip (S1) → 9,
13; exceptions in depth (S2) → 8, 13; strings (S3) → 4; OOP (S4, without name mangling and diamond MRO) → 11;
comprehensions, lambda, map/filter, closures, generators, loop else, streams/pathlib (S5) → 3, 10, 12; unit tests
and debugging (S6.1) → 13. Left out: version control, reviews, AI-assisted coding (S6.2/6.3).

## Phases

### Phase 0 – Setup ✅ (2026-12-28)

- [x] git init; shell copied from PandasLab101 without `frame/`, `sql/`, `data/`, missions, StepPlayer, the SQL
      toggle and the dataset; unused deps (PGlite, sql.js, lang-sql, d3) removed, the rest of the lock unchanged
- [x] Pyodide 314.0.7 from the CDN; the worker seeds a fresh working directory per run (`files`), loads packages
      on import, matplotlib figures only when the code imports it; `capture.ts` trimmed to sandbox cells
- [x] `.venv` on Python 3.14 (`scripts/requirements.txt`: numpy/pandas/matplotlib at the Pyodide versions);
      `runSnippet` / `runFailing` / `runCells`; CI on Python 3.14
- [x] i18n (pandas/SQL/frame keys dropped), chapters 0–15, placeholder chapter art, missions placeholder, a simple
      sandbox (cell namespace + "Clear variables")
- [x] Docs links: `lib/docs/python.ts`, `DocLink`, `DocsBox`, `scripts/check_doc_links.mjs` (pages and anchors,
      22/22 ok); registry test: a `lib:<module>` link for every imported standard library module
- [x] First module `start/first-script` (claims pinned in `first-script.test.ts`; panel output identical in
      Pyodide); first glossary terms
- [x] CLAUDE.md, PLAN.md; check / lint / test / build green; a11y audit light + dark at zero violations

### Phase 1 – Platform spike ✅ (2026-12-28)

- [x] Port PCAP's runtime into the worker: `harness.py` (scripts with fresh globals + sandbox cells; replaces
      `capture.ts`), error capture with `explain.ts` (EN/DE), 5 s timeout + worker restart (`client.ts`), `input()`
      (inputChannel + `static/coi-sw.js` + COOP/COEP in dev and preview). The jsDelivr CDN works under COEP
      `require-corp` (it sends CORS and CORP `cross-origin`; the service worker leaves cross-origin requests alone),
      so Pyodide stays on the CDN. Checked in headless Chrome with preview headers and on a header-less static server
      (service worker path) (2026-12-28)
- [x] Heap tracer (`trace.py`) and its JSON schema (`traceTypes.ts`); `gen_traces.mjs` + staleness test
      (`modules/traces.test.ts`: hashes of tracer and spec, re-recording in `.venv` gives the same JSON); the runtime
      takes `trace` for live retraces. CPython and Pyodide traces identical on 10 probe snippets (2026-12-28)
- [x] `MemoryView` + `StepPlayer`; live retrace of edited code; `<Predict>` (`viz/steps.ts`: one or two sentences
      per step in EN/DE, changed names/objects, output so far; step chips up to 40 steps, a slider beyond). Checked
      with a temporary demo in both themes, `W=500`, live retrace; a11y zero (2026-12-28)
- [x] ⭐ `values/variables-and-names` (reference module) and `values/input-and-conversion` (+ glossary: variable,
      assignment, object, type, type conversion, input()). PEP 8 for all Python (`pep8.test.ts`, pycodestyle);
      `harness.py` keeps Python's "Did you mean" hints (2026-12-28)

### Phase 2 – Reference chapters, missions, sandbox ✅ (2026-12-28)

- [x] Chapters 0–3 and 7 (frames and the call stack) (2026-12-28): 23 modules, EN/DE, claims pinned;
      glossary +50 terms (`terms.test.ts` pins their claims)
- [x] Mission grader (port of PCEP's `exercises/check.ts`), mission list and pages, progress in localStorage,
      missions for those chapters, `missions.test.ts` (2026-12-28): `harness.py` runs function checks and a quiet
      `input()`; `missions/check.ts` returns structured details (worded EN/DE on the page); 12 missions
      (`missions/chapters/<chapter>.ts`); solved missions and your latest code in localStorage
- [x] Sandbox: step-through, `input()`, files, history in localStorage (2026-12-28): `lib/sandbox/store.ts`
      (history, files, name rules; unit-tested); files a run writes come back into the list

### Phase 3 – Pandas-ready core ✅ (2026-12-28)

- [x] Chapters 5, 6 and 9, then 4 and 8 (+ missions) (2026-12-28)
  - [x] Chapter 5 modules (2026-12-28): 5 modules, EN/DE, claims pinned. Chapter 5 comes before functions
        (chapter 7) in reading order, so its code uses no `def`
  - [x] Chapter 5 missions (3 `io`: top three, undo list, above average) and 10 glossary terms (2026-12-28)
  - [x] Chapter 6 modules (2026-12-28): 5 modules, EN/DE, claims pinned; no `def` (chapter 7 comes later)
  - [x] Chapter 6 missions (3 `io`: vote tally, phone book, both parties) and 7 glossary terms (2026-12-28)
  - [x] Chapter 9 modules (2026-12-28): 5 modules, EN/DE, claims pinned; `random` claims only after `seed`, no
        claims about `today()`/`now()`
  - [x] Chapter 9 missions (3 `function`: circle area, due date, top word) and 7 glossary terms (2026-12-28)
  - [x] Chapter 4 modules (2026-12-28): 4 modules, EN/DE; code uses no lists and no `def`; f-strings from
        `formatting` on. `modules/predict.test.ts` checks every Predict answer against CPython
  - [x] Chapter 4 missions (3 `io`: initials, receipt line, yes or no) and 3 glossary terms; index, slice and
        method now also point to chapter 4 (2026-12-28)
  - [x] Chapter 8 modules (2026-12-28): 4 modules, EN/DE; no `raise`, `else`/`finally` or imports (chapters 13, 9)
  - [x] Chapter 8 missions (2 `function`: safe divide, parse age; 1 `io`: ask until valid) and 5 glossary terms
        (2026-12-28)

### Phase 4 – Files & standard library ✅ (2026-12-28)

- [x] Chapter 10 (seeded in-memory files) (+ missions) (2026-12-28)
  - [x] Platform: a module's `files.ts` seeds files for `PythonPanel` (shows them above the code and the files a
        run wrote after it), `TraceSpec.files` (StepPlayer shows them; live retraces get them) and
        `<Predict … files={files.x}>` (`predict.test.ts` runs it with them); 31 doc names
  - [x] 5 modules, EN/DE, claims pinned; `encoding="utf-8"` everywhere, `newline=""` for csv; only relative paths and
        `sorted()` listings (temp working directory); error texts of `IsADirectoryError`/`FileExistsError` not claimed
  - [x] 4 missions (`io`: shopping list, save a setting (JSON, `writes`); `function`: points per player (csv),
        find the times (re)) and 7 glossary terms

### Phase 5 – Advanced part ✅ (2026-12-29)

- [x] Chapter 11, then 12 and 13 (`own-modules` uses the harness's multi-file support) (+ missions)
  - [x] Chapter 11 (2026-12-29): a `class` statement traces as one step (the class body is skipped); step
        sentences name the new object `__init__` sets up, `self`, the caller (`a.add()`, or "on the same object"
        for `super().__init__`) and changed attributes (`self.count is now 0`, `Counter.total is now 1`); bound
        methods of built-in types are drawn as methods (`self`, `str.upper`); 21 doc names. 5 modules, EN/DE,
        claims pinned; no `raise`, lambda or generators (chapters 12, 13)
  - [x] Chapter 11 missions (3 `function`: step counter, two carts (shared class list), square is a rectangle
        (`super`, `__repr__`); checks share one namespace, so `(c := StepCounter(1000))` keeps `c`) and 8 glossary terms
  - [x] Chapter 12 (2026-12-29). Platform: generator frames carry `generator: true` (a `for` over `gen()` binds no
        name to the generator); step sentences say a generator "starts running", "hands out", "has no more values";
        "the lambda function", "the generator expression"; "`tick` now points to the function `step`"; a closure
        cell that changes: "`count` lives in a cell that `tick` keeps, so the new value stays after the call"
        5 modules (comprehensions-deep, lambda-and-key, map-filter, closures (M), generators (M)), EN/DE, claims
        pinned; no `raise`; no lambda bound to a name (E731); 33 doc names. 3 `function` missions (leaderboard:
        tuple key with `-points`; budget: closure with `nonlocal`; batches: generator keeps the last short batch) and
        7 glossary terms
  - [x] Chapter 13 (2026-12-29). Platform: an exception that leaves a frame uncaught reads "`check()` does not catch
        the `ValueError`: its frame goes away. The exception goes on at line 7 in the `Global` frame, where the call
        was."; the line after an exception in the same frame reads "Python skips the rest of the block and jumps to
        line 8."; every run is a real module `__main__` (`sys.modules["__main__"]`, `sys.argv == ["main.py"]` while it
        runs), so `unittest.main()` works in a panel as in a terminal. 5 modules (raise-and-propagate (M),
        else-finally-custom, own-modules (seeded `prices.py`), packages-and-pip (seeded `shop/`; pip as static
        text), testing-and-debugging (C)), EN/DE, claims pinned; Pyodide's `AttributeError` for a file that hides a
        standard library module has no "consider renaming" hint (CPython's has), so the text only names it for a
        terminal; a local `random.py` doesn't hide `random` in the panel (the harness imported it already); 17 doc
        names. 3 `function` missions (quantity: `raise ValueError`; logbook: `finally` on every way out; not enough
        money: own exception class) and 7 glossary terms

### Phase 6 – Closing ✅ (2026-12-30)

- [x] Chapters 14 and 15; `scripts/requirements.txt` gains scikit-learn at the Pyodide version (2026-12-29):
      scikit-learn 1.8.0 and scipy 1.18.0 (the Pyodide build's); 11 modules, EN/DE, claims pinned; no
      step-throughs (third-party objects) and no missions (chapter 15 happens outside the browser); terminal
      commands are static `bash` blocks, `requests.get` is a static block (pinned only as valid Python); jupyter's
      panels share one `scope`, so they behave like notebook cells; venv-and-pip claims nothing about
      `sys.prefix` (Pyodide and `.venv` differ); 21 doc names (`sys`, `venv`, `using/…`); 13 glossary terms
- [x] Per-chapter `ChapterArt` stories (replacing the placeholder); glossary complete (2026-12-30): 16 phased
      stories (a script prints line by line, a name moves to a new object, a True branch, loop rounds, a slice,
      two names on one list, a dict lookup, the call stack, an exception jumps to `except`, an import, read → change
      → write, instances of a class, filter → map, a fixed failing test, packages on Python, venv + pip); every
      module now has a glossary term (+ `chart`, the last one missing: `ecosystem/matplotlib`)
- [x] Final pass: both languages, both themes, `W=500`; a11y audit; Pages deploy (2026-12-30): axe `{}` on all 280
      pages in light and dark; `a11y-audit.mjs` reports a page where axe did not run instead of crashing

### Phase 7 – Everyday tools and gaps ✅ (2026-12-30)

Taken from the backlog: the tools everyday Python (and pandas code) uses constantly but no module teaches yet,
then memory pitfalls that suit the step-through, then the bridge to pandas. Each item extends existing modules
(no new chapters), with EN/DE text, claims pinned, doc names in `python.ts` and glossary terms where a new term
appears. Missions use only what their chapter teaches.

- [x] Missing everyday tools: `print(..., sep=, end=)` (`start/first-script`); the conditional expression
      `a if c else b` (`decisions/if-else`); `enumerate` and `" ".join(words)` with `split()` (`lists/list-basics`);
      `zip` and `dict(zip(keys, values))` (`collections/dict-basics`). A mission for `enumerate`/`zip` and one
      for `join` (2026-12-30): a new section each, EN/DE, claims pinned; `split()` was not taught anywhere
      either, so it comes with `join`; `sep=` introduces the term keyword argument; missions `lists-tidy-list`
      (`split`, `len`, `join`) and `collections-menu-card` (`enumerate(zip(...), start=1)`); glossary +5
      (keyword argument, conditional expression, `enumerate()`, `split()` and `join()`, `zip()`)
- [x] Assignment forms (`values/variables-and-names`): `count += 1` as rebinding and `a, b = b, a` as a
      step-through (both names point at the other object, no temporary name) (2026-12-30): `count += 1` already
      had its rebinding step-through in `values/operators-and-expressions`, and `collections/tuples` explains the
      swap with a tuple; so a section on multiple assignment (`width, height = 4, 3`), the swap step-through (the
      same two objects, the arrows trade places), the two-line swap that fails (`coffee coffee`) and the
      `ValueError` for too many values; the glossary's unpacking term links the module
- [x] Memory pitfalls: `is` vs. `==` (`decisions/booleans-comparisons`, with `is None` as the one common use);
      `0.1 + 0.2 == 0.3` is `False`; `items += [...]` changes the list in place while `items = items + [...]`
      builds a new one, as a step-through with an alias (`lists/list-mutation`) (2026-12-30): an `is`
      step-through (`int("1000")` is a second object `1000`, so `a == b` but not `a is b`), `is None` with
      PEP 8's rule; the float trap as a mistake with `round(x, 2)` (operators already explains the binary
      reason); a `+=` / `+` step-through (`plan is week` True, then False), `items += "jam"` adds characters;
      the list-mutation takeaway's broken backticks fixed; doc name `reference:is`; glossary: `is` (identity),
      augmented assignment on lists
- [x] Error pages: a doc link per exception type (`library/exceptions.html#NameError` etc. in `python.ts`) in
      `start/reading-error-messages` and chapter 8; `raise … from error` and `return` inside `finally` as a
      pitfall (`craft/else-finally-custom`) (2026-12-30): most names existed already; new `SyntaxError`,
      `IndentationError`, `KeyboardInterrupt`; `reading-error-messages` (which linked none) links its four
      types, `try-except` and `exception-hierarchy` the last two. `harness.py` now shows chained exceptions
      as CPython does (the cause of `from`; the exception being handled only if it passed through the
      reader's files; nothing after `from None`), pinned in `harness.test.ts`. A `raise … from` section
      (two tracebacks, vs. "During handling…" and `from None`) and `return` in `finally` as a mistake
      (the error vanishes; 3.14's `SyntaxWarning`); doc names `tutorial:exception-chaining`
- [x] Bridge to pandas: sorting a list of records by a field with `key=` (`collections/nested-data`, with a named
      function, as `lambda` comes in chapter 12); `csv.DictWriter` (`files-data/csv`); `json.dumps` with
      `ensure_ascii=False` for umlauts (`files-data/json`) (2026-12-30): `def` comes in chapter 7, after
      `nested-data`, and `functional/lambda-and-key` already sorts records by a field, so `nested-data` only
      points ahead (the books by year); `DictWriter` (`fieldnames`, `writeheader`, `writerows`; a missing key
      is an empty value, an extra key a `ValueError`); `ensure_ascii=False` (`\u00fc` vs. `ü`, both load
      back the same, files with `encoding="utf-8"`)
- [x] Final pass: check / lint / test, both languages, both themes, `W=500`, a11y audit at zero (2026-12-30):
      axe `{}` on all pages in light and dark; in Pyodide the `raise … from` panel shows the same chained
      traceback as CPython, and `return` in `finally` shows the `SyntaxWarning`, then `saved`; the `is` and
      `+=` step-throughs checked at their last steps (DE, light, `W=500`; EN, wide)

### Phase 8 – Everyday patterns ✅ (2026-12-30)

Taken from the backlog, again only what no module teaches yet: the small built-ins and patterns that everyday
code (and pandas code) relies on. Same rules as Phase 7: extend existing modules, EN/DE, claims pinned, doc
names and glossary terms, missions only with what their chapter teaches.

- [x] Numbers in chapter 1 (`values/operators-and-expressions`): `round(x, 2)` (and that `round(2.5)` is `2`),
      `abs`, `min`/`max` of several numbers, `divmod`; `decisions/booleans-comparisons` then points back instead
      of introducing `round` in passing. A mission (a bill split with rounding)
- [x] `while True:` with `break` (`loops/break-continue-pass`): read until `done` without repeating the
      `input()` line; compared with the condition-first loop of `loops/while-loop`. A mission (a small menu)
- [x] Several return values (`functions/def-and-return`): `return low, high` and `low, high = spread(...)` as a
      step-through (one tuple object comes back and is unpacked); `divmod` as the built-in example
- [x] Documenting and reading functions (`functions/parameters-and-arguments`): a docstring, `help()` on your
      own function and on `sorted` (check the output in Pyodide: `help` uses pydoc), and keyword-only
      parameters (`def f(a, *, b)`), so that a signature such as
      `sorted(iterable, /, *, key=None, reverse=False)` becomes readable
- [x] Grouping (`collections/nested-data`): records into a dict of lists (`if key not in groups:` …
      `append`), the step before pandas' `groupby`; `first, *rest` unpacking (`collections/tuples`). A mission
      (group names by city)
- [x] Final pass: check / lint / test, both languages, both themes, `W=500`, a11y audit at zero
      (a page with two `<Predict>`s gave two landmarks with one name: `Predict` is now labelled by its
      title and its question)

## Risks to watch

- Long traces: small examples and a step budget per snippet.
- Error messages are English in Pyodide; the German text explains them (`explain.ts`) and keeps the original.
- Deterministic grading: mission setups seed `random` and avoid `datetime.now()`.
- Cross-origin isolation for `input()` must work in `vite preview` and on Pages (`coi-sw.js` reloads once).

## Additional examples (backlog)

- `values/variables-and-names`: `del name`; a step-through with `id()`
  (careful: small ints are cached).
- `values/input-and-conversion`: `bool("False")` is `True`; `int("0x1A", 16)`
  (bases, links to `numbers-bits-notation`).
- `start/what-is-a-program`: a step-through of a three-instruction program with output so far; "instructions for
  a robot" (ambiguous vs. precise steps).
- `start/interpreter-and-repl`: `_` (the last value) in the REPL; a `help(print)` taste.
- `start/algorithm-recipe`: cooking time (per kilo plus a fixed time); a hand-traced table of the bill program;
  largest of three in words (for the decisions chapter).
- `start/reading-error-messages`: an error inside a function (two `File` lines); `IndentationError`.
- `values/literals-and-types`: `type()` after assignment as a step-through; `True + True`; `repr` vs. `print` of a
  string.
- `values/operators-and-expressions`: `math.isclose` for floats (stdlib chapter).
- `values/numbers-bits-notation`: `permissions |= write` / `&= ~write` as rebinding; `format(n, "08b")`; two's
  complement for `~x`.
- `decisions/booleans-comparisons`: `in`; `is` with a list (after chapter 5).
- `decisions/if-else`: checking `input()` text with `==`.
- `decisions/elif-chains`: a ticket price by age; a menu choice from `input()`.
- `decisions/nested-and-compound`: the leap-year rule; `in` with a tuple instead of `x == 1 or x == 2`.
- `decisions/debugging-by-hand`: an off-by-one in an age check; a wrong `and`/`or`; `breakpoint()`.
- `loops/while-loop`: a guessing game with `input()`; halving until 1.
- `loops/for-and-range`: `range(len(text))` with an index (`enumerate` in chapter 5, Phase 7).
- `loops/loop-patterns`: an average (accumulator / counter); a flag variable (`found = False`); building a text
  character by character.
- `loops/break-continue-pass`: `continue` to skip invalid input; `pass` as a stub in an `if`.
- `loops/loop-else`: "password contains a digit" once `isdigit()` is known; `while`-`else` with a retry counter.
- `functions/why-functions`: a trace of `def` creating the function object, then two calls.
- `functions/args-kwargs`: a step-through of unpacking in a call; a `print`-like function with `*args`.
- `functions/scope`: a nested function reading an enclosing variable (bridge to closures); a step-through of
  `global`.
- `functions/recursion`: a Fibonacci call tree (why it is slow); a recursive sum over a nested list; the same task
  as a loop.
- `lists/list-basics`: weekly temperatures with `min`/`max`/`sum`; slicing text (`"milk"[::-1]`);
  `list(range(...))`, `list("abc")`; unpacking `a, b, c = [1, 2, 3]`.
- `lists/list-mutation`: slice assignment `items[1:3] = [...]`; `clear()`; a function that changes its argument
  (after ch. 7).
- `lists/sort-and-search`: top 3 with `sorted(...)[:3]`; median by sorting; `index(x, start)`; `key=str.lower`;
  binary search on a sorted list; sort stability.
- `lists/nested-lists`: tic-tac-toe win check; a weekly timetable; column sums; a ragged grid; printing a grid with
  `end=""`; the same `row` appended in every round (the trap again).
- `lists/list-comprehensions`: word lengths; a comprehension over `range`; `int(x) for x in text.split()`; with
  `sum`/`max`.
- `collections/tuples`: a tuple holding a list; `for x, y in points`; tuple comparison; `+`, `count`,
  `index`; tuples as dict keys.
- `collections/sets`: `<=`/`issubset`, `^`, `frozenset`, set comprehensions, `update`/`|=`; dedupe keeping order;
  `in` on a list vs. a set.
- `collections/dict-basics`: `setdefault`; `update` and `|`; a dict as a menu lookup table.
- `collections/dict-iteration`: counting words with `split()`; the top scorer over `items()`; inverting a dict.
- `collections/nested-data`: a dict of dicts (id → record); `json.loads` of a small string.
- `stdlib/import-and-namespaces`: `from math import sqrt as root`; `help(math.sqrt)`; your own `math.py` hiding the
  real module; submodules (`os.path`).
- `stdlib/math`: `factorial`, `gcd`, `log`/`e`, `trunc`, `inf`/`isnan`, `prod`/`fsum`; Manhattan distance with `abs`;
  `round(1234, -2)`.
- `stdlib/random`: two dice 1000 times counted with a dict; guess-the-number; `uniform`; `choices` vs. `sample`.
- `stdlib/datetime`: `strptime`; days to a birthday with `replace(year=...)`; weekend check with `weekday()`;
  sorting dates; `timedelta(hours=...)` and `total_seconds()`.
- `stdlib/collections-module`: `Counter.update`/`subtract`/`total()`; `deque`; `defaultdict(int)`; namedtuple
  `_replace`/`_asdict`.
- `text/string-basics`: a palindrome check with `[::-1]`; `for i in range(len(word))` with `word[i]`; finding the
  first digit with a counter.
- `text/string-methods`: `replace` with a count; `find` with a start; `zfill`, `center`, `ljust`.
- `text/formatting`: `:+d` and `:e`; `!r`; a fill character (`{'Ada':*^9}`); triple-quoted f-strings.
- `text/text-checks`: a PIN check with `len()` and `isdigit()`; `"²".isdigit()` vs. `isdecimal()`; letter positions
  (a=1); decoding a Caesar shift.
- `errors/exceptions-intro`: a `KeyError` in a nested function; a "which function raised it?" Predict on a traceback.
- `errors/try-except`: `try` around a dict lookup (`KeyError`) vs. `get`; a `try` inside a function.
- `errors/exception-hierarchy`: `except (KeyError, IndexError):`; the full tree via `__mro__` (after chapter 11).
- `errors/defensive-input`: a menu loop; "at most 3 tries" with `for` … `else`; validating a dict record into a list of
  problems; `assert` on a function's result.
- `files-data/text-files`: `readline()`/`readlines()`; `enumerate` for line numbers; a log with a timestamp from
  `datetime`; mode `"x"`; `print(..., file=f, end="")`; a step-through of `"w"` wiping a file.
- `files-data/csv`: `delimiter=";"`; filtering and sorting a list of dicts read from CSV; `fieldnames=` for a file
  without a header; `float` prices with `round`.
- `files-data/json`: a to-do list of dicts in a file; `sort_keys=True`;
  `TypeError` for sets and dates (and `default=`); `json.loads` of a bare number or string.
- `files-data/pathlib`: `with_suffix`; `rglob`; `Path.unlink()`; `shutil` copy/move; `os.path` as the older style.
- `files-data/re`: named groups and `groupdict()`; `re.compile`; `re.split`; `re.IGNORECASE`; `\b`; alternation `|`;
  `re.finditer`; `\D`, `\W`, `\S`; a date-validation mission with `fullmatch`.

- `objects/objects-and-methods`: chaining `text.strip().lower().split()`; `(3).bit_length()`; `id()` before and after
  a list method vs. a str method
- `objects/classes-init`: default arguments in `__init__` (`balance=0`); a method that calls another through `self`
- `objects/class-vs-instance-vars`: an upper-case class constant (`MAX_SIZE`); `getattr`/`setattr` follow the same lookup
- `objects/inheritance-isinstance`: an override that extends the parent via `super().describe()`; `isinstance` with a
  tuple; `bool` is a subclass of `int`
- `objects/reading-library-objects`: `__eq__` for two equal points; configure in `__init__` vs. learn in `fit`
- `functional/comprehensions-deep`: invert a dict (`{v: k for k, v in d.items()}`); a dict comprehension with a filter;
  pairs with two `for` parts (`[(a, b) for a in range(3) for b in range(2)]`)
- `functional/lambda-and-key`: `max(d, key=d.get)`; `key=lambda w: (len(w), w)`; `key=abs`; a missing key gives `KeyError`
- `functional/map-filter`: `map` over two iterables (`map(pow, bases, exps)`); `map(len, words)` with `max`/`sum`;
  `all(map(...))` as input validation; a `for` loop over a map object
- `functional/closures`: a second step-through with two counters (two cells); `make_accumulator`; a call counter
  wrapped around a function (lead-in to decorators)
- `functional/generators`: reading a file's lines lazily; Fibonacci with `islice`; a filtering generator (`yield` in a
  `for` with `if`); `any(...)`/`max(...)` over a generator expression
- `craft/raise-and-propagate`: validate records in a loop and collect the messages; `raise` in `__init__` (a negative
  balance); `KeyError` vs. `ValueError` in a lookup function; catching at the top of a menu loop to ask again
- `craft/else-finally-custom`: a custom exception with an extra attribute via `super().__init__(message)`; a retry
  loop with `break` in `else`
- `craft/own-modules`: a `config.py` of settings; `import prices as p` and why `from prices import *` is discouraged;
  a circular import; `dir(prices)` and a module docstring
- `craft/packages-and-pip`: relative imports (`from . import stock`); a subpackage and re-exporting names in
  `__init__.py`; `__all__`; `pip show` and `pip freeze > requirements.txt` (chapter 15)
- `craft/testing-and-debugging`: `assertTrue`/`assertIn`/`assertAlmostEqual` (`0.1 + 0.2`); `setUp` with a fresh cart
  per test; writing the failing test first; bisecting a bug in a longer function
