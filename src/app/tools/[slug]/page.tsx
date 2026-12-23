import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getToolBySlug, pdfTools } from "@/lib/tools";

type ToolPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pdfTools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = getToolBySlug((await params).slug);
  if (!tool) notFound();
  return { title: `${tool.name} | NoUploadPDF`, description: tool.description };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug((await params).slug);
  if (!tool) notFound();

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <Link href="/#tools-heading" className="text-sm font-medium text-teal-700 hover:underline">
          All PDF tools
        </Link>
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <span aria-hidden="true" className="text-3xl text-teal-700">{tool.icon}</span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{tool.name}</h1>
          <p className="mt-2 text-slate-600">{tool.description}</p>
          <span className="mt-5 inline-block rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
            Coming soon
          </span>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
