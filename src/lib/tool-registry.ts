export type PdfTool = { id: string; name: string; description: string; icon: string; status: "coming-soon" };
export const pdfTools: PdfTool[] = [
  { id: "merge", name: "Merge PDF", description: "Combine multiple PDFs into one file.", icon: "⊕", status: "coming-soon" },
  { id: "split", name: "Split PDF", description: "Divide a PDF into separate files.", icon: "◫", status: "coming-soon" },
  { id: "extract", name: "Extract pages", description: "Save selected pages as a new PDF.", icon: "↗", status: "coming-soon" },
  { id: "rotate", name: "Rotate PDF", description: "Turn pages to the right orientation.", icon: "↻", status: "coming-soon" },
  { id: "organize", name: "Organize pages", description: "Reorder or remove pages with ease.", icon: "▦", status: "coming-soon" },
  { id: "images", name: "Images to PDF", description: "Turn your images into a PDF.", icon: "▧", status: "coming-soon" },
  { id: "picture", name: "PDF to images", description: "Export PDF pages as images.", icon: "▣", status: "coming-soon" },
  { id: "numbers", name: "Page numbers", description: "Add page numbers to your PDF.", icon: "№", status: "coming-soon" },
  { id: "watermark", name: "Watermark", description: "Add a text watermark to pages.", icon: "♧", status: "coming-soon" },
  { id: "sign", name: "Sign PDF", description: "Add your signature to a document.", icon: "✎", status: "coming-soon" },
  { id: "compress", name: "Compress PDF", description: "Reduce the size of your PDF file.", icon: "⊟", status: "coming-soon" },
];