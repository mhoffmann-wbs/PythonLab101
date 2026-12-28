# PythonLab101

Learn to program with Python from the very first line. Watch your code run step by step and see what happens in
memory, then run real Python right in the browser (Pyodide). Bilingual (English/German), built with SvelteKit and
deployed as a static site to GitHub Pages.

## Develop

```bash
npm install
python3.14 -m venv .venv && .venv/bin/pip install -r scripts/requirements.txt   # CPython for the tests
npm run dev
npm run check && npm run lint && npm test
```

See `PLAN.md` for the roadmap and `CLAUDE.md` for the conventions.
