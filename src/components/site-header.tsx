"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { getToolGroups } from "@/lib/tools";

export function SiteHeader() {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeMenus(event: PointerEvent) {
      header.current?.querySelectorAll("details[open]").forEach((menu) => {
        if (!menu.contains(event.target as Node)) menu.removeAttribute("open");
      });
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const menu = header.current?.querySelector<HTMLDetailsElement>("details[open]");
      if (menu) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    }

    document.addEventListener("pointerdown", closeMenus);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", closeMenus);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function closeAllMenus() {
    header.current?.querySelectorAll("details[open]").forEach((menu) => menu.removeAttribute("open"));
  }

  return (
    <header ref={header} className="relative z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3 sm:px-8">
        <Link href="/" onClick={closeAllMenus}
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
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-1 text-sm font-medium text-slate-700">
          {getToolGroups().map((group) => (
            <details key={group.id} name="tool-groups" className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-3 py-2
                hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-teal-700
                [&::-webkit-details-marker]:hidden">
                {group.name}
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 group-open:rotate-180">
                  <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="absolute left-0 top-full z-20 mt-1 min-w-44 rounded-xl border border-slate-200
                bg-white p-1.5 shadow-lg">
                {group.tools.map((tool) => (
                  <Link key={tool.slug} href={`/tools/${tool.slug}`} onClick={closeAllMenus}
                    className="block rounded-lg px-3 py-2 hover:bg-teal-50 hover:text-teal-800
                      focus-visible:outline-2 focus-visible:outline-teal-700">
                    {tool.name}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <Link href="/about" onClick={closeAllMenus}
            className="rounded-lg px-3 py-2 hover:bg-teal-50 hover:text-teal-800
              focus-visible:outline-2 focus-visible:outline-teal-700">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
