export type PdfTool = { slug: string; name: string; description: string; icon: string; status: "coming-soon" };
export const pdfTools: PdfTool[] = [
  {
    slug: "merge",
    name: "Merge PDF",
    description: "Combine multiple PDFs into one file.",
    icon: "⊕",
    status: "coming-soon",
  },
  {
    slug: "split",
    name: "Split PDF",
    description: "Divide a PDF into separate files.",
    icon: "◫",
    status: "coming-soon",
  },
  {
    slug: "extract",
    name: "Extract pages",
    description: "Save selected pages as a new PDF.",
    icon: "↗",
    status: "coming-soon",
  },
  {
    slug: "rotate",
    name: "Rotate PDF",
    description: "Turn pages to the right orientation.",
    icon: "↻",
    status: "coming-soon",
  },
  {
    slug: "organize",
    name: "Organize pages",
    description: "Reorder or remove pages with ease.",
    icon: "▦",
    status: "coming-soon",
  },
  {
    slug: "images",
    name: "Images to PDF",
    description: "Turn your images into a PDF.",
    icon: "▧",
    status: "coming-soon",
  },
  {
    slug: "picture",
    name: "PDF to images",
    description: "Export PDF pages as images.",
    icon: "▣",
    status: "coming-soon",
  },
  {
    slug: "numbers",
    name: "Page numbers",
    description: "Add page numbers to your PDF.",
    icon: "№",
    status: "coming-soon",
  },
  {
    slug: "watermark",
    name: "Watermark",
    description: "Add a text watermark to pages.",
    icon: "♧",
    status: "coming-soon",
  },
  {
    slug: "sign",
    name: "Sign PDF",
    description: "Add your signature to a document.",
    icon: "✎",
    status: "coming-soon",
  },
  {
    slug: "compress",
    name: "Compress PDF",
    description: "Reduce the size of your PDF file.",
    icon: "⊟",
    status: "coming-soon",
  },
];
export function getToolBySlug(slug: string): PdfTool | undefined {
  return pdfTools.find((tool) => tool.slug === slug);
}
