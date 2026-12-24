import Link from "next/link";
import type { PdfTool } from "@/lib/tools";

export function ToolCard({ tool }: { tool: PdfTool }) {
  return (
    <article>
      <Link href={`/tools/${tool.slug}`}
        className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm
          hover:border-teal-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-teal-700 sm:p-4">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-lg
            bg-teal-50 text-xl font-semibold text-teal-700">
            {tool.icon}
          </span>
          <h3 className="text-base font-semibold tracking-tight text-slate-900">{tool.name}</h3>
        </div>
        <p className="mt-2 text-sm leading-5 text-slate-600">{tool.description}</p>
        <span className="mt-2 self-start rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          Coming soon
        </span>
      </Link>
    </article>
  );
}
