# Implementation tasks

Complete tasks in order. Tick a task only when its done criteria have been verified.

- [x] **1. Brand favicon** — Replace any default Next.js favicon with a PDF page and lock in `#0F766E`.
  Done when the browser tab shows the branded icon.
- [ ] **2. Tool pages** — Generate a page for every tool from the registry.
  Done when all 11 links resolve and each page shows Coming soon.
- [ ] **3. Shared shell** — Add file selection, a file list, thumbnails, and download controls.
  Done when keyboard navigation and narrow-screen layouts work with sample files.
- [ ] **4. Worker foundation** — Add the shared worker engine and message interface.
  Done when a local sample operation returns a result and invalid input shows a useful error.
- [ ] **5. Merge PDF** — Combine PDFs in the selected order.
  Done when a downloaded PDF contains all pages in that order.
- [ ] **6. Split PDF** — Split a PDF into separate files by selected ranges.
  Done when downloaded outputs contain the expected pages.
- [ ] **7. Extract pages** — Save selected pages as a new PDF.
  Done when the output contains only the selected pages in order.
- [ ] **8. Rotate PDF** — Rotate selected pages.
  Done when the downloaded PDF has the requested orientations.
- [ ] **9. Organize pages** — Reorder or delete pages.
  Done when the output reflects the chosen order and removals.
- [ ] **10. Images to PDF** — Combine photos into one PDF.
  Done when the output contains the selected images in order.
- [ ] **11. PDF to images** — Render and export PDF pages as images.
  Done when exported images match the selected pages.
- [ ] **12. Page numbers** — Add sequential page numbers.
  Done when the downloaded PDF shows the expected numbers.
- [ ] **13. Watermark** — Apply a text watermark.
  Done when the downloaded PDF shows the watermark on the selected pages.
- [ ] **14. Sign PDF** — Place a signature on a document.
  Done when the downloaded PDF contains the signature in the selected location.
- [ ] **15. Compress PDF** — Reduce file size where possible.
  Done when output size is shown and the tool reports when no reduction is achieved.

For each tool, verify invalid-input handling and confirm file contents stay in the browser. Update its
registry status when it is ready.
