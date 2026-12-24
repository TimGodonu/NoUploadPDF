import { getToolGroups } from "@/lib/tools";
import { ToolCard } from "./tool-card";

export function ToolGrid() {
  return (
    <div id="tools-heading" className="space-y-5">
      {getToolGroups().map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`}>
          <h2 id={`group-${group.id}`} className="mb-2 text-lg font-semibold tracking-tight text-slate-900">
            {group.name}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {group.tools.map((tool) => <ToolCard key={tool.slug} tool={tool} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
