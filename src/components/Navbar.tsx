"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X, Languages } from "lucide-react";
import { portfolioData, uiTranslations } from "@/data/portfolio";
import { useSite } from "./SiteProvider";

export function Navbar() {
  const { locale, toggleLocale, theme, toggleTheme, mounted } = useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = uiTranslations[locale].nav;

  const navLinks = [
    { href: "/?app=about", label: t.about },
    { href: "/?app=work", label: t.projects },
    { href: "/?app=resume", label: t.resume },
    { href: "/?app=blog", label: t.blog },
    { href: "/?app=contact", label: t.contact },
  ];

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#E4E4E1] bg-[#FAFAF8]/85 backdrop-blur-md dark:border-zinc-800 dark:bg-[#050505]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <span className="apple-press flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E4E1] bg-white font-display text-sm font-bold text-[#0A0A0A] group-hover:border-[#1F3DFF] dark:border-zinc-800 dark:bg-zinc-900 dark:text-white">
            AJ
          </span>
          <span className="flex flex-col leading-none">
            <span>{portfolioData.profile.brand[locale]}</span>
            <span className="mt-1 font-mono text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
              {portfolioData.profile.handle}
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            <Languages className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{locale === "fa" ? "EN" : "FA"}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
          >
            {mounted && theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <nav className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
