"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Layers,
  Users,
  Briefcase,
} from "lucide-react";
import { portfolioData, type ProjectItem, uiTranslations, withBasePath } from "@/data/portfolio";
import { useSite } from "../SiteProvider";

type FilterCategory = "all" | "design-system" | "product-ux" | "tooling";
type TransitionPhase = "idle" | "exiting-grid" | "exiting-detail";

interface WorkWindowProps {
  initialProjectId?: string | null;
  onClearInitialProject?: () => void;
}

export function WorkWindow({ initialProjectId, onClearInitialProject }: WorkWindowProps) {
  const { locale } = useSite();
  const t = uiTranslations[locale].projects;
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(() => {
    if (!initialProjectId) return null;
    return portfolioData.projects.find((p) => p.id === initialProjectId) ?? null;
  });
  const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>("idle");
  const [gridPop, setGridPop] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const savedGridScrollRef = useRef<number>(0);
  const navTimerRef = useRef<number | null>(null);

  const getScrollContainer = () =>
    (containerRef.current?.closest('[data-window-scroll="true"]') as HTMLElement | null) ?? null;

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (initialProjectId) {
      const found = portfolioData.projects.find((p) => p.id === initialProjectId) ?? null;
      const scroller = getScrollContainer();
      if (scroller) scroller.scrollTop = 0;
      setTransitionPhase("idle");
      setGridPop(false);
      setSelected(found);
    }
  }, [initialProjectId]);

  useLayoutEffect(() => {
    if (!selected && gridPop) {
      const scroller = getScrollContainer();
      if (scroller) {
        scroller.scrollTop = savedGridScrollRef.current;
      }
    }
  }, [selected, gridPop]);

  const scheduleTransition = (nextFn: () => void, delayMs: number) => {
    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
    }
    navTimerRef.current = window.setTimeout(() => {
      navTimerRef.current = null;
      nextFn();
    }, delayMs);
  };

  const handleOpenProject = (project: ProjectItem) => {
    if (transitionPhase !== "idle") return;
    const scroller = getScrollContainer();
    if (scroller) {
      savedGridScrollRef.current = scroller.scrollTop;
    }
    setTransitionPhase("exiting-grid");
    scheduleTransition(() => {
      const s = getScrollContainer();
      if (s) s.scrollTop = 0;
      setGridPop(false);
      setSelected(project);
      setTransitionPhase("idle");
    }, 160);
  };

  const handleBackToGrid = () => {
    if (transitionPhase !== "idle") return;
    setTransitionPhase("exiting-detail");
    scheduleTransition(() => {
      setGridPop(true);
      setSelected(null);
      onClearInitialProject?.();
      setTransitionPhase("idle");
    }, 150);
  };

  const handleSwitchProject = (project: ProjectItem) => {
    if (transitionPhase !== "idle") return;
    setTransitionPhase("exiting-detail");
    scheduleTransition(() => {
      const s = getScrollContainer();
      if (s) s.scrollTop = 0;
      setSelected(project);
      setTransitionPhase("idle");
    }, 150);
  };

  const BackIcon = locale === "fa" ? ArrowRight : ArrowLeft;
  const ForwardIcon = locale === "fa" ? ArrowLeft : ArrowRight;

  const counts = {
    all: portfolioData.projects.length,
    "design-system": portfolioData.projects.filter((p) => p.category === "design-system").length,
    "product-ux": portfolioData.projects.filter((p) => p.category === "product-ux").length,
    tooling: portfolioData.projects.filter((p) => p.category === "tooling").length,
  };

  const categories: { key: FilterCategory; label: string }[] = [
    { key: "all", label: `${t.filters.all} (${counts.all})` },
    { key: "design-system", label: `${t.filters["design-system"]} (${counts["design-system"]})` },
    { key: "product-ux", label: `${t.filters["product-ux"]} (${counts["product-ux"]})` },
    { key: "tooling", label: `${t.filters.tooling} (${counts.tooling})` },
  ];

  const filtered =
    filter === "all"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  if (selected) {
    const currentIndex = portfolioData.projects.findIndex((p) => p.id === selected.id);
    const prevProject = currentIndex > 0 ? portfolioData.projects[currentIndex - 1] : null;
    const nextProject =
      currentIndex >= 0 && currentIndex < portfolioData.projects.length - 1
        ? portfolioData.projects[currentIndex + 1]
        : null;
    const isExiting = transitionPhase === "exiting-detail";

    return (
      <div
        ref={containerRef}
        key={selected.id}
        style={{
          transition: "opacity 160ms var(--ease-apple), transform 160ms var(--ease-apple)",
          opacity: isExiting ? 0 : undefined,
          transform: isExiting ? "translate3d(0, 12px, 0) scale(0.985)" : undefined,
          willChange: "transform, opacity",
        }}
        className={`${isExiting ? "" : "animate-macos-push "}mx-auto max-w-3xl space-y-8`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBackToGrid}
            className="apple-press inline-flex items-center gap-2 rounded-full bg-[#F3F3F1] px-3.5 py-1.5 text-xs font-semibold text-[#1F3DFF] hover:bg-[#EAEAE6] dark:bg-zinc-900 dark:text-sky-400 dark:hover:bg-zinc-800"
          >
            <BackIcon className="h-4 w-4" />
            <span>{locale === "fa" ? "بازگشت به همه پروژه‌ها" : "Back to all case studies"}</span>
          </button>

          <span className="font-mono text-xs text-[#5C5C5C] dark:text-zinc-400">
            {String(currentIndex + 1).padStart(2, "0")} /{" "}
            {String(portfolioData.projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Case Study Header */}
        <div className="border-b border-[#E4E4E1] pb-6 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#5C5C5C] dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-[#1F3DFF] dark:text-sky-400">
              <Layers className="h-3.5 w-3.5" />
              {t.filters[selected.category]}
            </span>
            <span>•</span>
            <span>{selected.year}</span>
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl dark:text-white">
            {selected.title[locale]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A4A4A] dark:text-zinc-300">
            {selected.description[locale]}
          </p>

          {/* Role / Duration / Team Meta */}
          <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#5C5C5C] dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-[#1F3DFF] dark:text-sky-400" />
              <span>{selected.role[locale]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#1F3DFF] dark:text-sky-400" />
              <span>{selected.duration[locale]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#1F3DFF] dark:text-sky-400" />
              <span>{selected.team[locale]}</span>
            </span>
          </div>
        </div>

        {/* 3 KPI Metric Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {selected.metrics.map((m, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-4 dark:border-zinc-800 dark:bg-zinc-900/70"
            >
              <div
                dir="ltr"
                className="font-mono text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white"
              >
                {m.value}
              </div>
              <div className="mt-1 text-xs text-[#5C5C5C] dark:text-zinc-400">
                {m.label[locale]}
              </div>
            </div>
          ))}
        </div>

        <CaseCover project={selected} index={currentIndex} wide />

        {/* Case Study Deep-Dive: Problem, Approach, Architecture */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E4E4E1] bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#1F3DFF] dark:text-sky-400">
              {locale === "fa" ? "01. چالش و مسئله" : "01. THE PROBLEM"}
            </span>
            <p className="mt-2.5 text-sm leading-7 text-[#3A3A3A] sm:text-base dark:text-zinc-300">
              {selected.caseStudy.problem[locale]}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E4E4E1] bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#1F3DFF] dark:text-sky-400">
                {locale === "fa" ? "02. رویکرد طراحی و مهندسی" : "02. APPROACH"}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A] dark:text-zinc-300">
                {selected.caseStudy.approach[locale]}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E4E4E1] bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#1F3DFF] dark:text-sky-400">
                {locale === "fa" ? "03. معماری و پیاده‌سازی" : "03. SYSTEM ARCHITECTURE"}
              </span>
              <p className="mt-2 text-sm leading-relaxed text-[#3A3A3A] dark:text-zinc-300">
                {selected.caseStudy.architecture[locale]}
              </p>
            </div>
          </div>

          {/* Step-by-Step Execution */}
          <div className="space-y-3">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
              {locale === "fa" ? "04. مراحل کلیدی اجرا" : "04. EXECUTION STEPS"}
            </span>
            {selected.caseStudy.steps.map((step, sIdx) => (
              <div
                key={sIdx}
                className="rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <h4 className="text-sm font-semibold text-[#0A0A0A] dark:text-white">
                  {step.title[locale]}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-[#4A4A4A] dark:text-zinc-400">
                  {step.detail[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h3 className="text-sm font-semibold text-[#0A0A0A] dark:text-white">
            {t.highlights}
          </h3>
          <ul className="mt-4 space-y-3">
            {selected.highlights[locale].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3A3A3A] dark:text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#12B76A]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {selected.tech.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#E4E4E1] bg-white px-3 py-1 font-mono text-xs text-[#3A3A3A] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={selected.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="apple-press inline-flex items-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#0A0A0A] dark:hover:bg-zinc-200"
          >
            <ExternalLink className="h-4 w-4" />
            <span>{t.liveDemo}</span>
          </a>
          <a
            href={selected.specsUrl}
            target="_blank"
            rel="noreferrer"
            className="apple-press inline-flex items-center gap-2 rounded-xl border border-[#D6D6D2] bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          >
            <FileText className="h-4 w-4" />
            <span>{t.specsLink}</span>
          </a>
        </div>

        {/* Next / Previous Case Study Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E1] pt-6 dark:border-zinc-800">
          {prevProject ? (
            <button
              type="button"
              onClick={() => handleSwitchProject(prevProject)}
              className="apple-press inline-flex max-w-full min-w-0 items-center gap-2 rounded-xl border border-[#E4E4E1] bg-[#FAFAF8] px-3.5 py-2.5 text-start text-xs font-medium text-[#0A0A0A] hover:border-[#1F3DFF] sm:px-4 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <BackIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="line-clamp-1 max-w-[200px] min-w-0">{prevProject.title[locale]}</span>
            </button>
          ) : (
            <span />
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => handleSwitchProject(nextProject)}
              className="apple-press inline-flex max-w-full min-w-0 items-center gap-2 rounded-xl border border-[#E4E4E1] bg-[#FAFAF8] px-3.5 py-2.5 text-end text-xs font-medium text-[#0A0A0A] hover:border-[#1F3DFF] sm:px-4 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <span className="line-clamp-1 max-w-[200px] min-w-0">{nextProject.title[locale]}</span>
              <ForwardIcon className="h-3.5 w-3.5 shrink-0" />
            </button>
          )}
        </div>
      </div>
    );
  }

  const isExitingGrid = transitionPhase === "exiting-grid";

  return (
    <div
      ref={containerRef}
      style={{
        transition: "opacity 160ms var(--ease-apple), transform 160ms var(--ease-apple)",
        opacity: isExitingGrid ? 0 : undefined,
        transform: isExitingGrid ? "translate3d(0, -8px, 0) scale(0.985)" : undefined,
        willChange: "transform, opacity",
      }}
      className={isExitingGrid ? "" : gridPop ? "animate-macos-pop" : ""}
    >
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

        {/* Apple-style Segmented Control */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="inline-flex flex-wrap gap-1 rounded-2xl bg-[#EFEFED] p-1 dark:bg-zinc-900"
        >
          {categories.map((cat) => {
            const active = filter === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat.key)}
                className={`apple-press rounded-xl px-3.5 py-1.5 text-xs font-medium ${
                  active
                    ? "bg-white text-[#0A0A0A] shadow-[0_2px_8px_rgba(0,0,0,0.08)] dark:bg-zinc-800 dark:text-white"
                    : "text-[#5C5C5C] hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 md:gap-7">
        {filtered.map((project, index) => (
          <FolderCard
            key={project.id}
            project={project}
            index={index}
            onSelect={() => handleOpenProject(project)}
          />
        ))}
      </div>
    </div>
  );
}

const FOLDER_THEMES = [
  {
    surface: "bg-[#F3F2EE] border-[#E3E2DC] dark:bg-[#161618] dark:border-white/[0.08]",
    tabText: "text-[#575650] dark:text-zinc-300",
    dot: "bg-[#1F3DFF] dark:bg-sky-400",
    accentText: "text-[#1F3DFF] dark:text-sky-400",
    pillBg: "bg-[#F3F3F0] text-[#3B3B38] border border-black/[0.06] dark:bg-zinc-800 dark:text-zinc-200 dark:border-white/[0.08]",
  },
  {
    surface: "bg-[#F1F3F6] border-[#E1E4EB] dark:bg-[#15171C] dark:border-white/[0.08]",
    tabText: "text-[#4D5566] dark:text-slate-300",
    dot: "bg-[#6366F1] dark:bg-indigo-400",
    accentText: "text-[#1F3DFF] dark:text-sky-400",
    pillBg: "bg-[#F1F3F7] text-[#353D4D] border border-black/[0.06] dark:bg-zinc-800 dark:text-slate-200 dark:border-white/[0.08]",
  },
];

function FolderCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: () => void;
}) {
  const { locale } = useSite();
  const t = uiTranslations[locale].projects;
  const theme = FOLDER_THEMES[index % FOLDER_THEMES.length];
  const sheenRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!sheenRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left - 130);
    const y = Math.round(e.clientY - rect.top - 130);
    sheenRef.current.style.opacity = "1";
    sheenRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleLeave = () => {
    if (sheenRef.current) sheenRef.current.style.opacity = "0";
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="folder-card group relative flex w-full min-w-0 cursor-pointer flex-col text-start focus-visible:outline-none"
    >
      {/* Top Stepped macOS Folder Tab (flush die-cut silhouette) */}
      <div className="flex min-w-0 items-end justify-between gap-2 pe-3 sm:pe-4">
        <div
          className={`relative z-10 -mb-px inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-t-[13px] border border-b-0 px-3 py-1.5 font-mono text-[11px] font-medium sm:gap-2 sm:px-3.5 ${theme.surface} ${theme.tabText}`}
        >
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`} />
          <span className="shrink-0">{String(index + 1).padStart(2, "0")}</span>
          <span className="shrink-0 opacity-45">/</span>
          <span className="truncate">{t.filters[project.category]}</span>
        </div>
        <span className="shrink-0 pb-1.5 font-mono text-[11px] text-[#7A7A75] dark:text-zinc-500">
          {project.year}
        </span>
      </div>

      {/* Folder Back-Plate + Concentric Preview Sheet + Concentric Front Pocket */}
      <div
        className={`relative overflow-hidden rounded-b-[24px] rounded-te-[24px] border p-2.5 pt-3.5 shadow-[0_10px_28px_-14px_rgba(10,10,10,0.09)] dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.55)] ${theme.surface}`}
      >
        {/* GPU-Only macOS Specular Sheen */}
        <div
          ref={sheenRef}
          aria-hidden="true"
          style={{
            left: 0,
            top: 0,
            width: 260,
            height: 260,
            opacity: 0,
            background: "radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)",
            transition: "opacity 240ms var(--ease-dock)",
            willChange: "transform, opacity",
          }}
          className="pointer-events-none absolute z-30 rounded-full"
        />

        {/* Inner UI Preview Sheet (24px - 10px = 14px exact concentric radius, contained lift) */}
        <div className="folder-sheet relative z-10 overflow-hidden rounded-[14px] border border-black/[0.06] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-zinc-900">
          <img
            src={withBasePath(project.image)}
            alt={project.title[locale]}
            className="folder-sheet-img aspect-[16/9] w-full object-cover object-center"
          />
        </div>

        {/* Front Concentric Pocket Sleeve (24px - 10px = 14px exact concentric radius) */}
        <div className="folder-pocket relative z-20 -mt-5 min-w-0 rounded-[14px] border border-black/[0.07] bg-white p-3.5 shadow-[0_-6px_18px_rgba(0,0,0,0.04)] group-hover:border-black/[0.12] sm:p-4 dark:border-white/[0.09] dark:bg-[#1C1C1F] dark:shadow-[0_-6px_20px_rgba(0,0,0,0.35)] dark:group-hover:border-white/[0.15]">
          <div className="flex items-start justify-between gap-2.5 sm:gap-3">
            <h3 className="min-w-0 flex-1 text-base font-semibold leading-snug tracking-tight text-[#0A0A0A] sm:text-[17px] dark:text-white">
              {project.title[locale]}
            </h3>
            <span
              dir="ltr"
              className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-medium sm:px-2.5 sm:text-[11px] ${theme.pillBg}`}
            >
              {project.metrics[0]?.value}
            </span>
          </div>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#525252] sm:text-[13px] dark:text-zinc-400">
            {project.summary[locale]}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex min-w-0 flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-black/[0.06] bg-[#FAFAF8] px-2.5 py-0.5 font-mono text-[10px] text-[#4A4A4A] dark:border-white/10 dark:bg-zinc-800/80 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <span
              className={`shrink-0 font-mono text-[11px] font-medium opacity-70 transition-opacity duration-[240ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 ${theme.accentText}`}
            >
              {t.viewDetails} {locale === "fa" ? "←" : "→"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const ACCENT_PALETTES = [
  "#1F3DFF",
  "#8B5CF6",
  "#0EA5E9",
  "#12B76A",
  "#FF4F00",
];

function CaseCover({
  project,
  index = 0,
  wide = false,
  darkVariant = false,
}: {
  project: ProjectItem;
  index?: number;
  wide?: boolean;
  darkVariant?: boolean;
}) {
  const { locale } = useSite();
  const t = uiTranslations[locale].projects;
  const sheenRef = useRef<HTMLDivElement>(null);
  const accent = ACCENT_PALETTES[index % ACCENT_PALETTES.length];

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!sheenRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left - 140);
    const y = Math.round(e.clientY - rect.top - 140);
    sheenRef.current.style.opacity = "1";
    sheenRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => {
        if (sheenRef.current) sheenRef.current.style.opacity = "0";
      }}
      className={`case-cover group relative overflow-hidden rounded-[20px] border shadow-[0_16px_40px_-14px_rgba(10,10,10,0.14)] ${
        wide ? "aspect-[16/8]" : "aspect-[16/10]"
      } ${
        darkVariant
          ? "border-zinc-800 bg-[#0A0A0A] text-white"
          : "border-[#E4E4E1] bg-[#F3F3F1] text-[#0A0A0A] dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
      }`}
    >
      {/* Real UI Showcase Image with Apple Hover Zoom */}
      <img
        src={withBasePath(project.image)}
        alt={project.title[locale]}
        className="case-cover-img absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* GPU-Only Apple Cursor Specular Sheen */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        style={{
          left: 0,
          top: 0,
          width: 280,
          height: 280,
          opacity: 0,
          background: "radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 68%)",
          transition: "opacity 320ms ease",
          willChange: "transform, opacity",
        }}
        className="pointer-events-none absolute z-10 rounded-full"
      />

      {/* Subtle Corner Tag Badge */}
      <span
        style={{ borderColor: accent }}
        className="apple-glass absolute start-4 top-4 z-10 rounded-full border border-white/40 bg-black/55 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-white shadow-sm"
      >
        {String(index + 1).padStart(2, "0")} • {t.filters[project.category]}
      </span>
    </div>
  );
}
