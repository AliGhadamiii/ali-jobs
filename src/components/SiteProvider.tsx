"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Locale } from "@/data/portfolio";

type Theme = "dark" | "light";

interface SiteContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  theme: Theme;
  toggleTheme: () => void;
  mounted: boolean;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fa");
  const [theme, setThemeState] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLocale = localStorage.getItem("site-locale");
    if (savedLocale === "fa" || savedLocale === "en") {
      setLocaleState(savedLocale);
    }

    const savedTheme = localStorage.getItem("site-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setThemeState(savedTheme);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === "fa" ? "rtl" : "ltr";
    if (mounted) {
      localStorage.setItem("site-locale", locale);
    }
  }, [locale, mounted]);

  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    if (mounted) {
      localStorage.setItem("site-theme", theme);
    }
  }, [theme, mounted]);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleLocale = () => setLocaleState((prev) => (prev === "fa" ? "en" : "fa"));
  const toggleTheme = () => setThemeState((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <SiteContext.Provider
      value={{ locale, setLocale, toggleLocale, theme, toggleTheme, mounted }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used within SiteProvider");
  }
  return ctx;
}
