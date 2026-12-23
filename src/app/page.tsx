import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HowItWorks } from "@/components/how-it-works";
import { ToolGrid } from "@/components/tool-grid";
export default function Home() {
  return <>
    <SiteHeader />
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
    <SiteFooter />
  </>;
}