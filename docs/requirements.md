# NoUploadPDF requirements

## Product

NoUploadPDF is a free PDF toolbox for everyday document tasks. Visitors select files, work on them in their
browser, and download the result. Files never leave the browser.

## Personas

- Asha merges two bank statements for a loan application.
- Ravi signs a client's form and sends it back today.
- Meera combines photos of her handwritten notes into one PDF.

## Tools

1. Merge PDF — combine multiple PDFs into one file.
2. Split PDF — divide a PDF into separate files.
3. Extract pages — save selected pages as a new PDF.
4. Rotate PDF — change the orientation of pages.
5. Organize pages — reorder or delete pages.
6. Images to PDF — combine images into a PDF.
7. PDF to images — export PDF pages as images.
8. Page numbers — add sequential page numbers.
9. Watermark — add a text watermark to pages.
10. Sign PDF — place a signature on a document.
11. Compress PDF — reduce file size where possible.

## Non-functional requirements

- Privacy — file contents stay in the browser. No file uploads, server-side PDF processing, or file analytics.
- Speed — keep the interface responsive during processing by running PDF work in a Web Worker.
- Simplicity — make tools usable without an account or sign-up.
- Cost — keep hosting compatible with Vercel's free Hobby plan. Processing uses the visitor's device.

## Design and architecture

The home page must explain what NoUploadPDF does in the first screen and show all eleven tools without
scrolling. Keep the introduction compact enough for the tool grid to remain visible.

The top of every page must include a navigation menu with one dropdown per tool group and a link to
an About page.

Use Next.js App Router with TypeScript on Node.js, deployed as a normal Vercel app. Keep one tool registry,
a shared UI shell, and one PDF engine in a Web Worker. Use permissively licensed libraries, with
`@cantoo/pdf-lib` for PDF editing and `pdfjs-dist` for rendering and thumbnails. Do not introduce AGPL dependencies.

The site's primary accent is teal `#0F766E`, taken from the home-page brand mark.

## Out of scope

Password protection, password unlocking, accounts, and OCR are out of scope.
