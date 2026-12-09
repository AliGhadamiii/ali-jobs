"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, ExternalLink, Search } from "lucide-react";
import { type BlogPost, portfolioData, uiTranslations } from "@/data/portfolio";
import { useSite } from "../SiteProvider";

export function BlogWindow() {
  const { locale } = useSite();
  const t = uiTranslations[locale].blog;
  const [query, setQuery] = useState("");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const ReadArrow = locale === "fa" ? ArrowLeft : ArrowRight;
  const BackArrow = locale === "fa" ? ArrowRight : ArrowLeft;

  const filtered = portfolioData.blogPosts.filter((post) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      post.title[locale].toLowerCase().includes(q) ||
      post.excerpt[locale].toLowerCase().includes(q) ||
      post.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  if (activePost) {
    return (
      <article className="animate-window-in mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActivePost(null)}
            className="apple-press inline-flex items-center gap-1.5 rounded-full bg-[#F3F3F1] px-3.5 py-1.5 text-xs font-semibold text-[#1F3DFF] hover:bg-[#EAEAE6] dark:bg-zinc-900 dark:text-sky-400"
          >
            <BackArrow className="h-4 w-4" />
            <span>{t.backToBlog}</span>
          </button>

          <Link
            href={`/blog/${activePost.slug}`}
            className="apple-press inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5C5C] transition hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
          >
            <span>{locale === "fa" ? "لینک مستقیم" : "Permalink"}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <header className="mt-6 border-b border-[#E4E4E1] pb-6 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[#5C5C5C] dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {activePost.date[locale]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {activePost.readTime[locale]}
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-[#0A0A0A] sm:text-3xl dark:text-white">
            {activePost.title[locale]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A4A4A] dark:text-zinc-400">
            {activePost.excerpt[locale]}
          </p>
        </header>

        <div className="mt-8 space-y-8">
          {activePost.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h3 className="text-lg font-semibold text-[#0A0A0A] dark:text-white">
                {section.heading[locale]}
              </h3>
              {section.paragraphs[locale].map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm leading-8 text-[#3A3A3A] sm:text-base dark:text-zinc-300"
                >
                  {p}
                </p>
              ))}
              {section.code && (
                <pre
                  dir="ltr"
                  className="overflow-x-auto rounded-xl border border-[#E4E4E1] bg-[#0A0A0A] p-4 font-mono text-xs leading-6 text-zinc-100 dark:border-zinc-800"
                >
                  <code>{section.code.snippet}</code>
                </pre>
              )}
            </section>
          ))}
        </div>
      </article>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#1F3DFF] dark:text-sky-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl dark:text-white">
            {t.title}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#5C5C5C] sm:text-base dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5C5C]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-xl border border-[#E4E4E1] bg-[#FAFAF8] py-2.5 pe-3 ps-9 text-sm text-[#0A0A0A] placeholder:text-[#8A8A85] transition focus:border-[#1F3DFF] focus:bg-white focus:ring-2 focus:ring-[#1F3DFF]/15 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D6D6D2] p-10 text-center text-sm text-[#5C5C5C] dark:border-zinc-800">
          {t.noResults}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.slug}
              onClick={() => setActivePost(post)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActivePost(post);
                }
              }}
              className="group apple-press flex min-w-0 cursor-pointer flex-col justify-between rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-5 hover:-translate-y-1 hover:border-[#1F3DFF]/40 hover:bg-white hover:shadow-[0_18px_36px_-12px_rgba(10,10,10,0.12)] focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:bg-zinc-900"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#5C5C5C] dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date[locale]}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime[locale]}
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#1F3DFF] dark:text-white dark:group-hover:text-sky-400">
                  {post.title[locale]}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A] dark:text-zinc-400">
                  {post.excerpt[locale]}
                </p>
              </div>

              <div className="mt-5 border-t border-[#E4E4E1] pt-4 dark:border-zinc-800">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E4E4E1] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[#5C5C5C] dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F3DFF] dark:text-sky-400">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{t.readArticle}</span>
                  <ReadArrow className="dock-hover-card h-3.5 w-3.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
