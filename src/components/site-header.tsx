import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center px-5 py-4 sm:px-8">
        <Link href="/"
          className="inline-flex items-center gap-2.5 rounded focus-visible:outline-2 focus-visible:outline-teal-700">
          <svg viewBox="0 0 36 40" className="h-9 w-8" aria-hidden="true">
            <path d="M7 2h15l9 9v24a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Z" fill="#0F766E" />
            <path d="M22 2v9h9" fill="#99F6E4" />
            <path d="M11 21h13m-13 6h9" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            NoUpload<span className="text-teal-700">PDF</span>
          </span>
        </Link>
      </div>
    </header>
  );
}
