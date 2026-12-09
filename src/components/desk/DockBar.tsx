"use client";

import React, { useEffect, useRef } from "react";
import { BookOpen, Briefcase, FileText, FolderKanban, LayoutGrid, Mail } from "lucide-react";
import { uiTranslations } from "@/data/portfolio";
import { useSite } from "../SiteProvider";

export type AppId = "desk" | "work" | "about" | "resume" | "blog" | "contact";

interface DockBarProps {
  activeApp: AppId;
  onSelectApp: (app: AppId) => void;
}

export function DockBar({ activeApp, onSelectApp }: DockBarProps) {
  const { locale } = useSite();
  const t = uiTranslations[locale].dock;

  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const targetScales = useRef<number[]>([1, 1, 1, 1, 1, 1]);
  const currentScales = useRef<number[]>([1, 1, 1, 1, 1, 1]);
  const rafId = useRef<number | null>(null);

  const items: {
    id: AppId;
    label: string;
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      id: "desk",
      label: t.desk,
      icon: <LayoutGrid className="h-5 w-5" />,
      accent: "bg-[#0A0A0A] text-white dark:bg-white dark:text-[#0A0A0A]",
    },
    {
      id: "work",
      label: t.work,
      icon: <FolderKanban className="h-5 w-5" />,
      accent: "bg-[#1F3DFF] text-white",
    },
    {
      id: "about",
      label: t.about,
      icon: <Briefcase className="h-5 w-5" />,
      accent: "bg-[#8B5CF6] text-white",
    },
    {
      id: "resume",
      label: t.resume,
      icon: <FileText className="h-5 w-5" />,
      accent: "bg-[#FF4F00] text-white",
    },
    {
      id: "blog",
      label: t.blog,
      icon: <BookOpen className="h-5 w-5" />,
      accent: "bg-[#0EA5E9] text-white",
    },
    {
      id: "contact",
      label: t.contact,
      icon: <Mail className="h-5 w-5" />,
      accent: "bg-[#12B76A] text-white",
    },
  ];

  // Smooth 60/120fps lerp loop directly mutating transforms (zero React re-renders)
  const startAnimation = () => {
    if (rafId.current !== null) return;
    const step = () => {
      let moving = false;
      for (let i = 0; i < 6; i++) {
        const target = targetScales.current[i];
        const curr = currentScales.current[i];
        const diff = target - curr;
        const next = Math.abs(diff) < 0.001 ? target : curr + diff * 0.18;
        if (next !== target) moving = true;
        currentScales.current[i] = next;

        const iconEl = iconRefs.current[i];
        const btnEl = btnRefs.current[i];
        if (iconEl) {
          const liftY = (next - 1) * 26;
          iconEl.style.transform = `translate3d(0, ${(-liftY).toFixed(2)}px, 0) scale(${next.toFixed(3)})`;
        }
        if (btnEl) {
          const isDesktop = typeof window !== "undefined" && window.innerWidth >= 640;
          const extraSpace = isDesktop ? (next - 1) * 14 : 0;
          btnEl.style.marginInline = isDesktop ? `${extraSpace.toFixed(2)}px` : "";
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

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const mx = e.clientX;
    const radius = 125;
    for (let i = 0; i < items.length; i++) {
      const el = btnRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const dist = Math.abs(mx - cx);
      if (dist >= radius) {
        targetScales.current[i] = 1;
      } else {
        const influence = Math.cos((dist / radius) * (Math.PI / 2));
        targetScales.current[i] = 1 + 0.36 * influence;
      }
    }
    startAnimation();
  };

  const handlePointerLeave = () => {
    targetScales.current = [1, 1, 1, 1, 1, 1];
    startAnimation();
  };

  return (
    <nav
      aria-label="Dock"
      className="no-print fixed bottom-3 left-1/2 z-40 w-[calc(100vw-16px)] max-w-[440px] -translate-x-1/2 sm:bottom-4 sm:w-auto sm:max-w-none"
    >
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="apple-glass grid grid-cols-6 items-end gap-0.5 rounded-[20px] border border-white/70 bg-[#F6F6F4]/85 px-1.5 py-1.5 shadow-[0_24px_60px_rgba(10,10,10,0.16),inset_0_1px_0_rgba(255,255,255,0.8)] sm:flex sm:gap-2 sm:rounded-[22px] sm:px-3.5 sm:py-2 dark:border-white/10 dark:bg-zinc-900/75 dark:shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)]"
      >
        {items.map((item, idx) => {
          const isActive = activeApp === item.id;

          return (
            <button
              key={item.id}
              ref={(el) => {
                btnRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onSelectApp(item.id)}
              aria-current={isActive ? "page" : undefined}
              className="group relative flex min-w-0 flex-col items-center gap-1 rounded-xl px-0.5 py-0.5 hover:z-50 focus-visible:z-50 focus-visible:outline-none active:scale-95 sm:px-1.5"
            >
              <span
                ref={(el) => {
                  iconRefs.current[idx] = el;
                }}
                style={{ transformOrigin: "bottom center", willChange: "transform" }}
                className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-[12px] sm:h-11 sm:w-11 sm:rounded-[14px] ${
                  isActive
                    ? `${item.accent} shadow-[0_8px_20px_rgba(0,0,0,0.18)]`
                    : "border border-black/10 bg-gradient-to-b from-white to-[#F2F2F0] text-[#1C1C1E] shadow-[0_2px_8px_rgba(0,0,0,0.06),inset_0_1px_0_#fff] dark:border-white/15 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-100 dark:shadow-[0_4px_12px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]"
                }`}
              >
                {item.icon}
              </span>

              {/* macOS Pill Tooltip (Desktop hover only) */}
              <span
                style={{
                  transition:
                    "opacity 240ms var(--ease-dock), transform 240ms var(--ease-dock), translate 240ms var(--ease-dock)",
                }}
                className="apple-glass pointer-events-none absolute -top-13 z-50 hidden translate-y-1 whitespace-nowrap rounded-lg border border-black/5 bg-[#1C1C1E]/95 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg group-hover:translate-y-0 group-hover:opacity-100 sm:block dark:border-white/10 dark:bg-zinc-100/95 dark:text-[#0A0A0A]"
              >
                {item.label}
              </span>

              <span className="w-full truncate text-center text-[9px] font-medium leading-tight text-[#5C5C5C] sm:hidden dark:text-zinc-400">
                {item.label}
              </span>

              {/* Active macOS Running Indicator Dot */}
              <span
                className={`hidden h-1 w-1 rounded-full transition-all duration-300 sm:block ${
                  isActive
                    ? "scale-100 bg-[#0A0A0A] dark:bg-white"
                    : "scale-0 bg-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
