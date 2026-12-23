import { HowItWorks } from "@/components/how-it-works";
import { ToolGrid } from "@/components/tool-grid";
export default function Home() {
  return <>
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-5 py-4 sm:px-8">
        <svg viewBox="0 0 36 40" className="h-9 w-8" aria-hidden="true"><path d="M7 2h15l9 9v24a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Z" fill="#0F766E"/><path d="M22 2v9h9" fill="#99F6E4"/><path d="M11 21h13m-13 6h9" stroke="white" strokeWidth="2.5" strokeLinecap="round"/></svg>
        <span className="text-xl font-bold tracking-tight text-slate-900">NoUpload<span className="text-teal-700">PDF</span></span>
      </div>
    </header>
    <main className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
      <section className="py-12 text-center sm:py-16">
        <div className="mb-5 inline-flex rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800">Privacy-first PDF tools</div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">Your files never leave your computer</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">A free PDF toolbox for everyday tasks. All tools are designed to run locally in your browser.</p>
      </section>
      <HowItWorks />
      <section aria-labelledby="tools-heading">
        <div className="mb-5"><h2 id="tools-heading" className="text-2xl font-bold tracking-tight text-slate-900">PDF tools</h2></div>
        <ToolGrid />
      </section>
    </main>
    <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-sm text-slate-500">NoUploadPDF · Private by design</footer>
  </>;
}