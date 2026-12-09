"use client";

import React, { useEffect, useState } from "react";
import { Minus, Plus, X } from "lucide-react";

interface AppWindowProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function AppWindow({ title, onClose, children }: AppWindowProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-30 flex items-start justify-center bg-black/10 px-2.5 pt-14 pb-22 backdrop-blur-[2px] transition-all duration-300 sm:px-6 sm:pt-18 sm:pb-26 dark:bg-black/35"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        style={{
          transition: "max-width 420ms var(--ease-apple)",
        }}
        className={`animate-window-in apple-glass flex h-full w-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-white/70 bg-white/92 shadow-[0_32px_90px_rgba(10,10,10,0.18),0_2px_10px_rgba(10,10,10,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] sm:rounded-[22px] dark:border-white/12 dark:bg-[#111113]/92 dark:shadow-[0_32px_90px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] ${
          expanded ? "max-w-7xl" : "max-w-5xl"
        }`}
      >
        {/* macOS Window Title Bar with Interactive Traffic Lights */}
        <div
          dir="ltr"
          onDoubleClick={() => setExpanded((v) => !v)}
          className="no-print apple-glass flex shrink-0 items-center gap-3 border-b border-black/[0.06] bg-[#FAFAF8]/75 px-4 py-3 select-none dark:border-white/[0.07] dark:bg-zinc-950/75"
        >
          <div className="group/lights flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close window"
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F57] text-black/70 shadow-inner transition-transform active:scale-90"
            >
              <X className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover/lights:opacity-100" strokeWidth={2.8} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Minimize window"
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FEBC2E] text-black/70 shadow-inner transition-transform active:scale-90"
            >
              <Minus className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover/lights:opacity-100" strokeWidth={2.8} />
            </button>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-label="Toggle expand window"
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#28C840] text-black/70 shadow-inner transition-transform active:scale-90"
            >
              <Plus className="h-2.5 w-2.5 opacity-0 transition-opacity group-hover/lights:opacity-100" strokeWidth={2.8} />
            </button>
          </div>

          <div className="flex-1 text-center font-mono text-xs font-medium text-[#5C5C5C] dark:text-zinc-400">
            {title}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="apple-press inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#5C5C5C] hover:bg-black/[0.06] hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Window Body */}
        <div
          data-window-scroll="true"
          className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain p-4 sm:p-8 lg:p-10"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
