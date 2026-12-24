# PDF engine

- Code runs in a Web Worker. Do not use the DOM, React, or `window`.
- File contents stay in the browser. Do not use `fetch` or analytics.
- Keep one PDF operation per file.
- Keep one active job at a time and transfer input buffers when the page can release them.
- Keep pdf.js rendering in the page shell. The worker uses `@cantoo/pdf-lib` for PDF inspection and edits.
