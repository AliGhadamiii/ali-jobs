"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { type BlogPost, uiTranslations } from "@/data/portfolio";
import { useSite } from "./SiteProvider";

export function BlogArticleView({ post }: { post: BlogPost }) {
  const { locale } = useSite();
  const t = uiTranslations[locale].blog;
  const BackIcon = locale === "fa" ? ArrowRight : ArrowLeft;

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
      <Link
        href="/?app=blog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#1F3DFF] transition hover:opacity-80 dark:text-sky-400"
      >
        <BackIcon className="h-4 w-4" />
        <span>{t.backToBlog}</span>
      </Link>

      <header className="mt-6 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {post.date[locale]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime[locale]}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
          {post.title[locale]}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {post.excerpt[locale]}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <div className="mt-10 space-y-10">
        {post.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
              {section.heading[locale]}
            </h2>
            {section.paragraphs[locale].map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className="text-base leading-8 text-zinc-700 dark:text-zinc-300"
              >
                {paragraph}
              </p>
            ))}
            {section.code && (
              <pre
                dir="ltr"
                className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-900 p-4 font-mono text-xs leading-6 text-zinc-100 dark:border-zinc-800"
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
