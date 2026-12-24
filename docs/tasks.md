# Implementation tasks

Complete tasks in order. Tick a task only when its done criteria have been verified.

- [x] **1. Brand favicon** — Replace any default Next.js favicon with a PDF page and lock in `#0F766E`.
  Done when the browser tab shows the branded icon.
- [x] **2. Tool pages** — Generate a page for every tool from the registry.
  Done when all 11 links resolve and each page shows Coming soon.
- [x] **3. Home layout and navigation** — Keep the introduction compact and show all eleven tools
  on the first screen without scrolling. Add a shared top menu with one dropdown per tool group
  and an About page.
  Done when the home page explains the site and shows every tool in the initial viewport, and
  every page has working group menus and a link to About.
- [x] **4. Shared shell** — Add file selection, file details, page thumbnails, progress, and download controls.
  Done when all tool pages share the responsive shell and each selected PDF shows its pages and details.
- [x] **5. Worker foundation** — Add the shared worker job protocol and one-at-a-time runner.
  Done when the worker validates local PDFs, reports progress, transfers file buffers, and gives a useful
  error for unavailable tools and invalid, damaged, or password-locked files.
- [ ] **6. Merge PDF** — Combine PDFs in the selected order.
  Done when a downloaded PDF contains all pages in that order.
- [ ] **7. Split PDF** — Split a PDF into separate files by selected ranges.
  Done when downloaded outputs contain the expected pages.
- [ ] **8. Extract pages** — Save selected pages as a new PDF.
  Done when the output contains only the selected pages in order.
- [ ] **9. Rotate PDF** — Rotate selected pages.
  Done when the downloaded PDF has the requested orientations.
- [ ] **10. Organize pages** — Reorder or delete pages.
  Done when the output reflects the chosen order and removals.
- [ ] **11. Images to PDF** — Combine photos into one PDF.
  Done when the output contains the selected images in order.
- [ ] **12. PDF to images** — Render and export PDF pages as images.
  Done when exported images match the selected pages.
- [ ] **13. Page numbers** — Add sequential page numbers.
  Done when the downloaded PDF shows the expected numbers.
- [ ] **14. Watermark** — Apply a text watermark.
  Done when the downloaded PDF shows the watermark on the selected pages.
- [ ] **15. Sign PDF** — Place a signature on a document.
  Done when the downloaded PDF contains the signature in the selected location.
- [ ] **16. Compress PDF** — Reduce file size where possible.
  Done when output size is shown and the tool reports when no reduction is achieved.

For each tool, verify invalid-input handling and confirm file contents stay in the browser. Update its
registry status when it is ready.
