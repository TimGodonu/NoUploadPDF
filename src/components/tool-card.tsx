import type { PdfTool } from "@/lib/tool-registry";
export function ToolCard({ tool }: { tool: PdfTool }) {
  return <article className="flex min-h-48 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="mb-4 flex items-start justify-between gap-2">
      <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-xl bg-teal-50 text-2xl font-semibold text-teal-700">{tool.icon}</span>
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">Coming soon</span>
    </div>
    <h3 className="text-lg font-semibold tracking-tight text-slate-900">{tool.name}</h3>
    <p className="mt-1 text-sm leading-6 text-slate-600">{tool.description}</p>
  </article>;
}