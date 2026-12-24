import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About | NoUploadPDF" };

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">About NoUploadPDF</h1>
      <div className="mt-4 space-y-3 leading-7 text-slate-600">
        <p>NoUploadPDF is a free toolbox for everyday PDF tasks.</p>
        <p>When PDF tools process files, they do so in your browser. Your files are never uploaded.</p>
        <p>The tools currently listed are coming soon.</p>
      </div>
      <Link href="/" className="mt-6 inline-block font-medium text-teal-700 hover:underline">Back to tools</Link>
    </main>
  );
}
