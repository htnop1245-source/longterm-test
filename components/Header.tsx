"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems } from "./nav";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-teal-700">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-sm text-white">
            長
          </span>
          <span className="leading-tight">
            長照 3.0
            <span className="block text-xs font-medium text-slate-500">服務介紹</span>
          </span>
        </Link>

        {/* 桌機選單 */}
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-slate-600 transition-colors hover:text-teal-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:1966"
            className="rounded-full bg-orange-400 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-500"
          >
            撥打 1966
          </a>

          {/* 手機選單按鈕 */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label={open ? "關閉選單" : "開啟選單"}
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* 手機選單 */}
      {open && (
        <nav className="border-t border-slate-100 bg-white px-6 py-3 md:hidden">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-700"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
