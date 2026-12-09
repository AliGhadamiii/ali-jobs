"use client";

import React from "react";
import { portfolioData, uiTranslations } from "@/data/portfolio";
import { useSite } from "./SiteProvider";

export function Footer() {
  const { locale } = useSite();
  const t = uiTranslations[locale].footer;
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-zinc-200/80 bg-zinc-100/60 py-8 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6">
        <p>
          © {year} {portfolioData.profile.brand[locale]} — {t.rights}
        </p>
        <p className="font-mono">{t.builtWith}</p>
      </div>
    </footer>
  );
}
