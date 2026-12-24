export const toolGroups = [
  { id: "organize", name: "Organize" },
  { id: "convert", name: "Convert" },
  { id: "edit", name: "Edit" },
] as const;

export type ToolGroupId = (typeof toolGroups)[number]["id"];
export type PdfTool = {
  slug: string;
  name: string;
  description: string;
  icon: string;
  group: ToolGroupId;
  status: "coming-soon";
};
export const pdfTools: PdfTool[] = [
  {
    slug: "merge",
    group: "organize",
    name: "Merge PDF",
    description: "Combine multiple PDFs into one file.",
    icon: "⊕",
    status: "coming-soon",
  },
  {
    slug: "split",
    group: "organize",
    name: "Split PDF",
    description: "Divide a PDF into separate files.",
    icon: "◫",
    status: "coming-soon",
  },
  {
    slug: "extract",
    group: "organize",
    name: "Extract pages",
    description: "Save selected pages as a new PDF.",
    icon: "↗",
    status: "coming-soon",
  },
  {
    slug: "rotate",
    group: "organize",
    name: "Rotate PDF",
    description: "Turn pages to the right orientation.",
    icon: "↻",
    status: "coming-soon",
  },
  {
    slug: "organize",
    group: "organize",
    name: "Organize pages",
    description: "Reorder or remove pages with ease.",
    icon: "▦",
    status: "coming-soon",
  },
  {
    slug: "images",
    group: "convert",
    name: "Images to PDF",
    description: "Turn your images into a PDF.",
    icon: "▧",
    status: "coming-soon",
  },
  {
    slug: "picture",
    group: "convert",
    name: "PDF to images",
    description: "Export PDF pages as images.",
    icon: "▣",
    status: "coming-soon",
  },
  {
    slug: "numbers",
    group: "edit",
    name: "Page numbers",
    description: "Add page numbers to your PDF.",
    icon: "№",
    status: "coming-soon",
  },
  {
    slug: "watermark",
    group: "edit",
    name: "Watermark",
    description: "Add a text watermark to pages.",
    icon: "♧",
    status: "coming-soon",
  },
  {
    slug: "sign",
    group: "edit",
    name: "Sign PDF",
    description: "Add your signature to a document.",
    icon: "✎",
    status: "coming-soon",
  },
  {
    slug: "compress",
    group: "edit",
    name: "Compress PDF",
    description: "Reduce the size of your PDF file.",
    icon: "⊟",
    status: "coming-soon",
  },
];
export function getToolBySlug(slug: string): PdfTool | undefined {
  return pdfTools.find((tool) => tool.slug === slug);
}

export function getToolGroups() {
  return toolGroups.map((group) => ({
    ...group,
    tools: pdfTools.filter((tool) => tool.group === group.id),
  })).filter((group) => group.tools.length > 0);
}
