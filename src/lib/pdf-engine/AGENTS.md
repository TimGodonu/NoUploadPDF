# PDF engine

- Code runs in a Web Worker. Do not use the DOM, React, or `window`.
- File contents stay in the browser. Do not use `fetch` or analytics.
- Keep one PDF operation per file.
