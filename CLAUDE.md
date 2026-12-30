# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

PythonLab101 is an interactive, bilingual (EN/DE) web app that teaches programming with Python to complete beginners,
up to the level `../PandasLab101` and `../MLLab101` assume. Its idea is the **memory step-through**: code runs line by
line while names point to objects in memory, then you run real Python in the browser (Pyodide). It is a sister app of
the `*Lab101` apps and copies their stack and conventions. The shell comes from PandasLab101; the Python runtime,
tracer, `input()` support, error explainer and exercise grader are ported from `../PCAP_prep` (React → Svelte;
PCAP's copies are newer than `../PCEP_prep`'s). Deployed as a static site to GitHub Pages.

- `PLAN.md` holds the agreed decisions, the chapter list, the internal PCEP/PCAP coverage checklist and the phased
  roadmap. **Check it for the current phase before starting work, and tick off items when they're done.** For any
  shared piece, the siblings (or PCAP_prep for the runtime) are the reference: copy and adapt, don't reinvent.
- **Never show certification framing** (no PCEP/PCAP, exam, objective ids) in the UI or the text, and **never link
  the sibling apps** or the escape rooms. The user decided both.
- **Always link the official Python docs.** Inline `<DocLink doc="print" />` where the text names something, and
  `meta.ts` → `docs` (the "Python documentation" box). Names and URLs live only in `src/lib/docs/python.ts`
  (`pythonDocs`: path with anchor, label, `api`/`guide`); add a name there, then run
  `node scripts/check_doc_links.mjs` (checks pages and anchors). `registry.test.ts` fails if a module's code imports
  a standard library module without a `lib:<module>` doc entry in its `meta.docs`.
- No storyline: small everyday examples with varying topics.

Content rules: the text addresses the reader as "you"/"du" and never names a target audience (no "students",
"beginners", "bootcamp" etc.). Assume no programming knowledge; introduce every term the first time it appears.
Every module ships with both `en` and `de` content. Code, identifiers, strings in code and Python's output stay
English in both languages; German prose keeps Python's decimal point (`3.5`). All Python follows **PEP 8**
(snippets and the app's `.py` files; `python/pep8.test.ts` runs pycodestyle, a deliberate exception goes in its
`ALLOWED` with the reason). Module text structure: short intuition
→ memory step-through → Python panel → `<Predict>` / `<TryThis>` → common mistakes → short takeaway (EN
"**Takeaway:**", DE "**Merke:**"). Ship a module with **one** example first and put further ideas in PLAN.md's
"Additional examples" backlog. Every claim the text makes about Python output is pinned in the module test against
CPython (see `start/first-script/first-script.test.ts`).

## Commands

```bash
npm run dev                     # dev server
npm run check                   # svelte-check (types)
npm run lint                    # prettier --check + eslint; `npm run format` fixes formatting
npm test                        # vitest, all tests once
npx vitest run src/lib/modules/registry.test.ts -t "docs"   # single file / single test
BASE_PATH=/PythonLab101 npm run build && BASE_PATH=/PythonLab101 npx vite preview   # build as served on GitHub Pages
node scripts/check_doc_links.mjs   # every docs.python.org page and anchor exists (network; run after adding names)
```

CPython for the tests (once; tests that need it are skipped without it, so set it up):

```bash
python3.14 -m venv .venv && .venv/bin/pip install -r scripts/requirements.txt
```

The `.venv` must be **Python 3.14**, the version Pyodide v314.0.7 runs (`hasVenvPython()` checks it): error messages
and reprs differ between versions. `scripts/requirements.txt` pins numpy/pandas/matplotlib/scikit-learn (for the ecosystem
chapter) to the Pyodide build in `python/pyodide.worker.ts`; bump both together. Test helpers in `python/testing.ts`:
`runSnippet(code, { files, stdin })` (stdout of `python -c`; throws on error), `runFailing(code)` (stdout + stderr of
code that must fail), `runProgram(code, { files, stdin, scope })` / `runPrograms(jobs)` (the browser's harness: stdout
as the panel shows it, `PyError`, files after the run). CI (`.github/workflows/deploy.yml`) sets up `.venv`,
then runs check, lint, test and build; on `main` it deploys `build/` to Pages.

## SvelteKit 3 specifics (differ from older docs and training data)

- Kit config lives in `vite.config.ts` inside `sveltekit({...})`. There is no `svelte.config.js`.
- The lib alias is `#lib` (Node subpath import, set in package.json), **not** `$lib`. Imports of `.ts` files need the
  extension: `import { t } from '#lib/i18n/index.ts'`. `.svelte` imports already have one.
- Param matchers are defined in one file, `src/params.ts`, via `defineParams` from `@sveltejs/kit/params`.
- `base` is gone from `$app/paths`. Use the helpers in `src/lib/paths.ts` (`homeHref`, `chapterHref`, `moduleHref`,
  `missionsHref`, `sandboxHref`, `glossaryHref`, `switchLangHref`). They add the base path and the trailing slash
  (`trailingSlash = 'always'`). A new top-level route also needs a helper and a branch in `switchLangHref`.
- Every page is prerendered. Code that touches browser APIs (`localStorage`, `Worker`, `navigator`,
  `requestAnimationFrame`) must run in `$effect`/`onMount` or event handlers, never at component top level.
- mdsvex: a bare `<` or `>` in markdown prose breaks the compile; write `&lt;` / `&gt;`. Bare braces are Svelte
  expressions, so code inside content goes in JS strings (`String.raw` in `examples.ts`) passed as props. A source
  line that **starts** with a component (`<DocLink …`, also after indentation or a list marker) ends the paragraph,
  so put at least one word before it on the line (`registry.test.ts` checks `<DocLink`).
- Prettier (run by `npm run format`) collapses runs of spaces in a component's JS string props in markdown, e.g.
  `<Predict output={'   12'} />`: write such spaces as `\x20`. `modules/predict.test.ts` runs every `<Predict>` and
  checks its `output` against CPython.
- Keep `package-lock.json` in step with the siblings' versions; a fresh lock pulls a newer Svelte that deprecates
  `class:` and `{@const}`, which the shared components use.

## Architecture

- **Shell (from PandasLab101)**: routes `[lang=lang]/` → home, `[chapter]/`, `[chapter]/[module]/`, `missions/`,
  `sandbox/`, `glossary/` (`glossary/terms.ts`: each term with 1–3 modules and its docs; claims pinned in
  `terms.test.ts`); the root `/` redirects by browser language. `modules/registry.ts` discovers modules via
  `import.meta.glob`, so adding a module never touches routes. Chapters (0–15) are fixed in `chapters.ts`. Shared UI
  strings go in `src/lib/i18n/{en,de}.ts`, which must have the same keys (`satisfies` enforces it).
  `ui/ChapterArt.svelte` tells each chapter's idea as a short phased story on its tile (vocabulary in `ui/art.css`,
  phases in `ui/artPhases.svelte.ts`; at rest the last phase, the finished picture).
- **Modules**: a folder `src/lib/modules/<chapter>/<slug>/` with `meta.ts` (`order`, `title`, `summary`, `docs`,
  `related`), `content.{en,de}.md`, `examples.ts` (every Python snippet the content shows, as
  `export default { name: String.raw'…' }` with backticks), optional `traces.ts` (step-through snippets:
  `export default { name: { code: String.raw'…', heap?: 'all', stdin?, maxSteps? } }`, a `TraceSpec`; after any change
  run `node scripts/gen_traces.mjs`, which writes `traces.generated.json`; `modules/traces.test.ts` fails while stale),
  optional `Lesson.svelte` / `Art.svelte`, and a `<slug>.test.ts` pinning the text's claims.
- **Missions** (`src/lib/missions/`): one file per chapter in `chapters/<chapter>.ts` (picked up by glob), each
  mission `io` (stdin → stdout cases) or `function` (checks: `call` + `expect`/`prints`/`raises`, evaluated in the
  program's globals by `harness.py`). `check.ts` grades (`checkRequests` → runs → `grade`); while checking,
  `input()` shows no prompt and no echo. `missions.test.ts` plays every solution (must pass) and starter (must
  fail) in `.venv` and runs pycodestyle on both. Progress (solved + latest code) in `progress.svelte.ts`.
  Missions use only what the chapters up to theirs teach (no f-strings before chapter 4).
- **Sandbox** (`routes/[lang=lang]/sandbox/`): a notebook-cell panel, a step-through of the editor's code (traced
  as a new program with the sandbox's files and typed stdin), a file list the runs read and write back, and a
  history; files and history persist via `lib/sandbox/store.ts`.
- **`src/lib/python/`** (runtime ported from PCAP_prep): `PythonPanel` (`<PythonPanel code={examples.x} files={…} />`,
  editable CodeMirror with the highlighted `<pre>` as prerendered fallback) runs code through `client.ts`
  (`pythonRunner`: one shared worker, created on the first Run; runs queued; a run over 5 s terminates the worker and
  the next run starts a fresh one; the clock stops while downloading packages and while `input()` waits).
  `pyodide.worker.ts` loads Pyodide from the jsDelivr CDN (it sends CORS + CORP, so it works under COEP) and runs
  `harness.py` via `runtime.ts`: every run is `main.py` with fresh globals (a fresh module `__main__`, so
  `unittest.main()` works) in a working directory holding only the panel's `files`; a run with a `scope` (sandbox) is a notebook cell whose namespace carries over and whose last
  expression is printed. Errors come back as `PyError` with the traceback trimmed to the reader's own files;
  `explain.ts` explains them (EN/DE; patterns pinned in `explain.test.ts`). `input()` asks in the panel through
  shared memory (`inputChannel.ts`), which needs cross-origin isolation: COOP/COEP headers in `vite.config.ts` for
  dev/preview, `static/coi-sw.js` on GitHub Pages; without it the panel shows an input box. Lines read are echoed
  into stdout like a terminal. The tests run the same `harness.py` in `.venv` (`runProgram`), so browser and tests
  agree.
- **Tracer** (`python/trace.py`, schema in `python/traceTypes.ts`; design stays in the main session): a step before
  every line and at every return/yield/exception, each a full snapshot of the frames (`Global` first) and the heap
  objects they reach. Heap ids and frame ids are stable for the whole trace. Containers, functions (with defaults
  and closure cells), classes, instances, generators and modules are heap objects; scalars are inline unless
  `heap: 'all'` (None/True/False always inline). Limits: 200 steps, 30 items per container, 80 objects per step.
  CPython and Pyodide give identical JSON (checked); `traceSnippets()` pins `PYTHONHASHSEED=0`, so a live retrace in
  Pyodide may order a set of strings differently. Tests: `trace.test.ts`.
- **Step-through UI** (`src/lib/viz/`): `<StepPlayer spec={specs.x} trace={traces.traces.x} />` (with
  `import specs from './traces.ts'` and `import traces from './traces.generated.json'`) shows the code with the next
  (▶) and last (✓) line, step chips, back/play/next, the sentences from `steps.ts` (`describeStep`, pinned in
  `steps.test.ts`), `MemoryView` and the output so far; "Edit code" retraces in Pyodide. `MemoryView` keys frames and
  objects by id (flip) and draws arrows from layout offsets. `<Predict code={…} output={…}>question</Predict>`
  (`ui/Predict.svelte`): guess, then reveal; pin `output` in the module test.

## Verifying UI changes

Run `npm run dev` (or build + `vite preview`), then use the headless-Chrome helpers. **Restart `vite preview` after
every rebuild**: it indexes `build/` at startup, so new hashed files 404 and pages render unstyled.

- `node scripts/screenshot.mjs <url> <out.png> "<js>" [waitMs]`: runs JS in the page (inside an async function; it
  must `return` a value), saves a screenshot and prints the return value and console messages. Env: `W`/`H` window
  size, `HOVER=x,y`, `CDP_PORT`. To check a Python panel, click `button.run` and poll for `.python pre.stdout` (the
  first run downloads Pyodide).
- `find build/en build/de -name index.html | sed -e 's#build##' -e 's#index.html##' | xargs node scripts/a11y-audit.mjs http://localhost:4173/PythonLab101 dark`
  (with a `BASE_PATH=/PythonLab101` build in `vite preview`): axe-core audit of all pages; `{}` means no
  violations. Set your own `CDP_PORT` (e.g. 9581): the sibling apps' sessions use the same scripts, and on a shared
  port two audits drive one Chrome and report each other's pages. Run it for `light` and `dark` and keep it at zero.
  In zsh an unquoted `$(…)` list is not word-split, hence `xargs`.

Check both languages, both themes and a narrow width (`W=500`).

## Subagents

Prefer cheaper models for delegated work: Sonnet for implementing a module that follows an existing reference module
and for EN/DE content; Haiku for boilerplate and consistency checks (i18n keys, doc links). Keep the design of the
tracer and its JSON schema, `MemoryView`, the mission grader, and any review of Python semantics in the main session.

## Git

Commit after each finished step (a phase item or a module), once `check`, `lint` and `test` pass (with `.venv` set
up, so the Python checks actually ran).
