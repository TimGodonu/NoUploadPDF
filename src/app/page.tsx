import { ToolGrid } from "@/components/tool-grid";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
      <section className="py-5 sm:py-6">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Your free PDF toolbox</h1>
        <p className="mt-1 text-base text-slate-600">Your files never leave your computer.</p>
      </section>
      <ToolGrid />
    </main>
  );
}
