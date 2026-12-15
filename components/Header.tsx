"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems } from "./nav";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 whitespace-nowrap">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-clay font-serif text-base text-cream sm:h-9 sm:w-9">
            長
          </span>
          <span className="font-serif text-base font-bold text-ink sm:text-lg">長照計畫3.0報你知</span>
        </Link>

        {/* 桌機選單 */}
        <nav className="hidden items-center gap-6 text-[15px] lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-ink-soft underline-offset-8 transition-colors hover:text-clay hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="tel:1966"
            className="whitespace-nowrap rounded-lg bg-clay px-3 py-2 text-sm font-medium text-cream transition-colors hover:bg-clay-dark sm:px-4"
            aria-label="撥打長照專線 1966"
          >
            <span className="sm:hidden">撥 1966</span>
            <span className="hidden sm:inline">撥打 1966</span>
          </a>

          {/* 手機選單按鈕 */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-sand lg:hidden"
            aria-label={open ? "關閉選單" : "開啟選單"}
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
          </button>
        </div>
      </div>

      {/* 手機／平板選單 */}
      {open && (
        <nav className="grid max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-cream px-4 py-3 sm:grid-cols-2 sm:gap-x-4 sm:px-6 lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 text-ink hover:bg-sand hover:text-clay"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
