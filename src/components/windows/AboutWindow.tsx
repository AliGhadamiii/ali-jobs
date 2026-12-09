"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { portfolioData, uiTranslations, withBasePath } from "@/data/portfolio";
import { useSite } from "../SiteProvider";

export function AboutWindow({ onOpenContact }: { onOpenContact: () => void }) {
  const { locale } = useSite();
  const t = uiTranslations[locale].about;
  const { profile, principles, designOpsTools } = portfolioData;
  const ArrowIcon = locale === "fa" ? ArrowUpLeft : ArrowUpRight;

  const toolRefs = useRef<(HTMLLIElement | null)[]>([]);
  const toolIconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const targetScales = useRef<number[]>(designOpsTools.map(() => 1));
  const currentScales = useRef<number[]>(designOpsTools.map(() => 1));
  const rafId = useRef<number | null>(null);

  const startDockAnim = () => {
    if (rafId.current !== null) return;
    const step = () => {
      let moving = false;
      for (let i = 0; i < designOpsTools.length; i++) {
        const target = targetScales.current[i];
        const curr = currentScales.current[i];
        const diff = target - curr;
        const next = Math.abs(diff) < 0.001 ? target : curr + diff * 0.18;
        if (next !== target) moving = true;
        currentScales.current[i] = next;
        const iconEl = toolIconRefs.current[i];
        if (iconEl) {
          const lift = (next - 1) * 18;
          iconEl.style.transform = `translate3d(0, ${(-lift).toFixed(2)}px, 0) scale(${next.toFixed(3)})`;
        }
      }
      if (moving) {
        rafId.current = requestAnimationFrame(step);
      } else {
        rafId.current = null;
      }
    };
    rafId.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handleDockMove = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType === "touch") return;
    const mx = e.clientX;
    const radius = 105;
    for (let idx = 0; idx < designOpsTools.length; idx++) {
      const el = toolRefs.current[idx];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const dist = Math.abs(mx - cx);
      if (dist >= radius) {
        targetScales.current[idx] = 1;
      } else {
        targetScales.current[idx] = 1 + 0.28 * Math.cos((dist / radius) * (Math.PI / 2));
      }
    }
    startDockAnim();
  };

  const handleDockLeave = () => {
    targetScales.current = designOpsTools.map(() => 1);
    startDockAnim();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Main narrative column */}
      <div className="min-w-0 space-y-6 lg:col-span-7">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#1F3DFF] dark:text-sky-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-[#0A0A0A] sm:text-3xl dark:text-white">
            <span className="bg-gradient-to-t from-[#DCE9FF] via-[#DCE9FF]/50 to-transparent px-1 dark:from-[#1F3DFF]/30 dark:via-[#1F3DFF]/15">
              {t.title}
            </span>
          </h2>
        </div>

        <div className="space-y-4 text-base leading-8 text-[#3A3A3A] dark:text-zinc-300">
          {profile.aboutBio[locale].map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Design Principles */}
        <div className="pt-2">
          <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
            {locale === "fa" ? "اصول طراحی" : "DESIGN PRINCIPLES"}
          </span>
          <div className="mt-3 grid gap-3">
            {principles.map((p) => (
              <div
                key={p.num}
                style={{ transition: "transform 280ms var(--ease-apple), box-shadow 280ms var(--ease-apple), border-color 220ms ease" }}
                className="group grid grid-cols-[28px_1fr] gap-3 rounded-2xl border border-[#E4E4E1] bg-white p-4 hover:-translate-y-0.5 hover:border-[#CFE0FF] hover:shadow-[0_12px_28px_rgba(31,61,255,0.07)] dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-sky-500/40"
              >
                <span className="font-mono text-sm font-medium text-[#1F3DFF] dark:text-sky-400">
                  {p.num}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#0A0A0A] dark:text-white">
                    {p.title[locale]}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4A4A4A] dark:text-zinc-400">
                    {p.desc[locale]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DesignOps & AI Tool Dock with macOS Magnification */}
        <div className="rounded-2xl border border-[#E4E4E1] bg-[#FCFCFB] p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
          <p className="text-sm font-medium text-[#3A3A3A] dark:text-zinc-300">
            {locale === "fa"
              ? "جعبه ابزار روزمره در طراحی محصول و DesignOps:"
              : "Daily toolkit across Product Design & DesignOps:"}
          </p>
          <ul
            onPointerMove={handleDockMove}
            onPointerLeave={handleDockLeave}
            className="mt-4 grid grid-cols-3 place-items-center gap-3 rounded-2xl border border-black/[0.06] bg-white/85 p-3 shadow-[inset_0_1px_0_#fff] sm:flex sm:flex-wrap sm:items-end sm:justify-between sm:gap-2 dark:border-white/[0.08] dark:bg-zinc-950/70"
          >
            {designOpsTools.map((tool, idx) => {
              return (
                <li
                  key={tool.name}
                  ref={(el) => {
                    toolRefs.current[idx] = el;
                  }}
                  tabIndex={0}
                  className="group relative flex w-full min-w-0 flex-col items-center gap-1.5 outline-none hover:z-40 focus-within:z-40 sm:w-16"
                >
                  <span
                    ref={(el) => {
                      toolIconRefs.current[idx] = el;
                    }}
                    style={{
                      transformOrigin: "bottom center",
                      willChange: "transform",
                    }}
                    className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-black/10 bg-gradient-to-b from-white to-[#EFEFEC] font-mono text-xs font-bold text-[#0A0A0A] shadow-[0_3px_10px_rgba(0,0,0,0.06),inset_0_1px_0_#fff] dark:border-zinc-700 dark:from-zinc-800 dark:to-zinc-900 dark:text-white"
                  >
                    {tool.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="truncate font-mono text-[11px] text-[#5C5C5C] transition-colors group-hover:text-[#0A0A0A] dark:text-zinc-400 dark:group-hover:text-white">
                    {tool.name}
                  </span>
                  <span className="apple-glass pointer-events-none absolute -top-11 z-50 hidden w-max max-w-[160px] rounded-lg bg-[#1C1C1E]/95 px-2.5 py-1 text-center text-[11px] text-white opacity-0 shadow-md transition-all duration-200 group-hover:-top-12 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block dark:bg-zinc-100 dark:text-[#0A0A0A]">
                    {tool.tip[locale]}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Side Portrait, Facts & CTA */}
      <div className="min-w-0 space-y-4 lg:col-span-5">
        <div className="group overflow-hidden rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FAFAF8] dark:bg-zinc-900">
            <div aria-hidden="true" className="desk-dots pointer-events-none absolute inset-0" />
            <img
              src={withBasePath("/images/arash-cutout.png?v=4")}
              alt={profile.brand[locale]}
              className="dock-hover-card relative z-10 h-full w-full object-contain object-bottom pt-2 group-hover:scale-[1.08]"
            />
          </div>
          <div className="flex items-center justify-between px-1.5 pt-2.5 pb-1">
            <div>
              <p className="text-sm font-semibold text-[#0A0A0A] dark:text-white">
                {profile.brand[locale]}
              </p>
              <p className="text-xs text-[#5C5C5C] dark:text-zinc-400">
                {profile.role[locale]}
              </p>
            </div>
            <span dir="ltr" className="font-mono text-[11px] text-[#1F3DFF] dark:text-sky-400">
              {profile.handle}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {profile.stats.map((stat, idx) => (
            <div
              key={idx}
              className="dock-hover-card flex items-center justify-between rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-5 hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <span className="text-sm font-medium text-[#4A4A4A] dark:text-zinc-400">
                {stat.label[locale]}
              </span>
              <span className="font-mono text-3xl font-bold text-[#0A0A0A] dark:text-white">
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E4E4E1] bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
          <dl className="grid gap-4">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
                {t.currentFocusLabel}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[#0A0A0A] dark:text-zinc-200">
                {t.currentFocusValue}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
                {t.locationLabel}
              </dt>
              <dd className="mt-1 text-sm text-[#0A0A0A] dark:text-zinc-200">
                {profile.location[locale]}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={onOpenContact}
            className="apple-press mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A0A0A] px-4 py-3 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#0A0A0A] dark:hover:bg-zinc-200"
          >
            <span>{uiTranslations[locale].hero.contactMe}</span>
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
