import { pdfTools } from "@/lib/tools";
import { ToolCard } from "./tool-card";

export function ToolGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {pdfTools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
    </div>
  );
}
