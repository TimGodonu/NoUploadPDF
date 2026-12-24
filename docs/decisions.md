# Decision records

## 1. Where should files be processed?

**Question** — Where does PDF processing run?

**Decision** — Process every file in the visitor's browser.

**Why** — This protects privacy, avoids server processing costs, supports the free plan, and avoids upload
and download delays.

**Costs** — The visitor's device does the work, and a browser tab has limited memory. Heavy jobs could need
a server later. That would require a new decision about the privacy promise and product scope.

## 2. How should tools share code?

**Question** — How do we keep tool pages and PDF operations consistent?

**Decision** — Use one tool registry, a shared UI shell, and one PDF engine in a Web Worker. Keep one PDF
operation per engine file.

**Why** — A single registry keeps navigation consistent. Shared controls reduce duplication, and the worker
keeps processing off the interface thread.

**Costs** — Changes to shared interfaces affect multiple tools and require coordinated tests.

## 3. How should changes reach production?

**Question** — How should we review and verify changes?

**Decision** — Put every change through a pull request with CI and a Vercel preview.

**Why** — CI catches lint, type, and build failures. Previews allow visual and interaction checks before
production.

**Costs** — Reviews and checks take time, and preview usage counts toward Vercel plan limits.

## 4. How do tool pages keep stable URLs?

**Question** — Where does a tool page's address come from?

**Decision** — Give each tool a fixed, unique slug in `src/lib/tools.ts`. Build URLs from that slug and
keep it unchanged when the display name changes.

**Why** — Bookmarks and shared links keep working after a tool is renamed.

**Costs** — Slugs need to be maintained explicitly. Changing a published slug would require a redirect.

## 5. How should visitors discover tools?

**Question** — How do we make the toolbox immediately visible and easy to navigate?

**Decision** — Keep the home-page introduction compact so all tools appear in the first screen. Use a
shared top navigation with one dropdown per tool group and an About link.

**Why** — Visitors can understand the site and find a tool as soon as they arrive, then navigate from
any page.

**Costs** — The layout and navigation need responsive checks as screen sizes and tool groups change.

## 6. Which libraries should handle PDF editing and page previews?

**Question** — Which libraries should process PDFs and render page thumbnails?

**Decision** — Use `@cantoo/pdf-lib` for PDF inspection and editing in the worker. Use `pdfjs-dist`
in the page shell to render thumbnails.

**Why** — The original `pdf-lib` has had no release since 2021. The Cantoo fork is the maintained
choice for PDF changes, while pdf.js is dedicated to page rendering.

**Costs** — The worker and browser must load separate PDF libraries, which adds to download size and memory use.
