"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Languages, Moon, Sun, X } from "lucide-react";
import { portfolioData, type ProjectItem, uiTranslations, withBasePath } from "@/data/portfolio";
import { useSite } from "../SiteProvider";
import type { AppId } from "./DockBar";

interface DeskCanvasProps {
  appOpen: boolean;
  onOpenApp: (app: AppId, projectId?: string) => void;
}

interface NoodlePath {
  d: string;
  hot: boolean;
}

interface NoodleCircle {
  cx: number;
  cy: number;
}

const FOLDER_COLORS = [
  { back: "#7FA7F5", front: "#A3C2FA" }, // Soft macOS Sky Blue
  { back: "#E8A67D", front: "#F3C3A3" }, // Soft Warm Sand/Peach
  { back: "#A694EE", front: "#C2B5F7" }, // Soft Lavender
  { back: "#6EC4B6", front: "#96DBD0" }, // Soft Sage Teal
];

const DESK_PROJECTS = portfolioData.projects.slice(0, 4);

export function DeskCanvas({ appOpen, onOpenApp }: DeskCanvasProps) {
  const { locale, toggleLocale, theme, toggleTheme, mounted } = useSite();
  const deskT = uiTranslations[locale].desk;
  const { profile } = portfolioData;
  const isRtl = locale === "fa";
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  const deskRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const helloRef = useRef<HTMLParagraphElement>(null);
  const h1WrapRef = useRef<HTMLDivElement>(null);
  const g1Ref = useRef<HTMLSpanElement>(null);
  const g2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const folderRefs = useRef<(HTMLDivElement | null)[]>([]);
  const folderIcoRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cornerRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const [tehranTime, setTehranTime] = useState("--:--");
  const [hoveredWord, setHoveredWord] = useState<0 | 1>(1);
  const [selBox, setSelBox] = useState({ x: 0, y: 0, w: 0, h: 0, label: "" });
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [hotId, setHotId] = useState<string | null>(null);
  const [peekProject, setPeekProject] = useState<ProjectItem | null>(null);
  const [noodles, setNoodles] = useState<{ paths: NoodlePath[]; anchors: NoodleCircle[] }>({
    paths: [],
    anchors: [],
  });

  // Track item coordinates & whether user manually dragged them
  const itemPos = useRef<Record<string, { x: number; y: number; moved: boolean }>>({});
  const dragRef = useRef<{
    id: string | null;
    el: HTMLDivElement | null;
    sx: number;
    sy: number;
    ox: number;
    oy: number;
    moved: boolean;
  }>({ id: null, el: null, sx: 0, sy: 0, ox: 0, oy: 0, moved: false });
  const zCounter = useRef(15);

  useEffect(() => {
    const updateClock = () => {
      try {
        setTehranTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Tehran",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setTehranTime("12:00");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const updateWordSelection = useCallback((wordIdx: 0 | 1) => {
    const wrap = h1WrapRef.current;
    const target = wordIdx === 0 ? g1Ref.current : g2Ref.current;
    if (!wrap || !target) return;
    const r = target.getBoundingClientRect();
    const p = wrap.getBoundingClientRect();
    const pad = 6;
    const x = r.left - p.left - pad;
    const y = r.top - p.top + r.height * 0.04;
    const w = r.width + pad * 2;
    const h = r.height * 0.9;
    setSelBox({
      x,
      y,
      w,
      h,
      label: `W ${Math.round(w)} × H ${Math.round(h)}`,
    });
  }, []);

  const drawNoodles = useCallback(() => {
    const desk = deskRef.current;
    const portrait = portraitRef.current;
    const noteEl = noteRef.current;
    if (!desk || !portrait || window.innerWidth < 1024) {
      setNoodles({ paths: [], anchors: [] });
      return;
    }

    const d = desk.getBoundingClientRect();
    const p = portrait.getBoundingClientRect();
    if (p.width === 0) return;

    // Anchor points on portrait shoulders/torso (mirrored in RTL)
    const folderSideDir = isRtl ? -1 : 1;
    const noteSideDir = isRtl ? 1 : -1;

    const F_ANCHOR = {
      x: isRtl
        ? p.left - d.left + p.width * 0.14
        : p.right - d.left - p.width * 0.14,
      y: p.top - d.top + p.height * 0.48,
      dir: folderSideDir,
      used: false,
    };

    const N_ANCHOR = {
      x: isRtl
        ? p.right - d.left - p.width * 0.16
        : p.left - d.left + p.width * 0.16,
      y: p.top - d.top + p.height * 0.56,
      dir: noteSideDir,
      used: false,
    };

    const nextPaths: NoodlePath[] = [];
    const anyFolderHot = DESK_PROJECTS.some((proj) => hotId === proj.id);

    const buildLink = (
      el: HTMLElement | null,
      ico: HTMLElement | null,
      isHot: boolean,
      anchor: typeof F_ANCHOR
    ) => {
      if (!el || !ico) return;
      const b = el.getBoundingClientRect();
      const r = ico.getBoundingClientRect();
      if (b.width === 0) return;

      const cx = b.left - d.left + b.width / 2;
      const cy = r.top - d.top + r.height / 2;
      const ux = cx - anchor.x;
      const uy = cy - anchor.y;
      const G = 10;

      let ex = 0;
      let ey = 0;
      let tx = 0;
      let ty = 0;

      if (Math.abs(ux) < 60 && Math.abs(uy) > Math.abs(ux) * 1.15) {
        if (uy < 0) {
          ex = cx;
          ey = b.bottom - d.top + G;
          tx = 0;
          ty = 1;
        } else {
          ex = cx;
          ey = b.top - d.top - G;
          tx = 0;
          ty = -1;
        }
      } else if (ux * anchor.dir > 0) {
        ex = anchor.dir > 0 ? r.left - d.left - G : r.right - d.left + G;
        ey = cy;
        tx = -anchor.dir;
        ty = 0;
      } else {
        ex = anchor.dir > 0 ? r.right - d.left + G : r.left - d.left - G;
        ey = cy;
        tx = anchor.dir;
        ty = 0;
      }

      const k = Math.max(50, Math.hypot(ex - anchor.x, ey - anchor.y) * 0.45);
      const dStr = `M ${anchor.x.toFixed(1)} ${anchor.y.toFixed(1)} C ${(
        anchor.x +
        anchor.dir * k
      ).toFixed(1)} ${anchor.y.toFixed(1)}, ${(ex + tx * k).toFixed(1)} ${(
        ey +
        ty * k
      ).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      nextPaths.push({ d: dStr, hot: isHot });
      anchor.used = true;
    };

    DESK_PROJECTS.forEach((proj, idx) => {
      buildLink(
        folderRefs.current[idx] ?? null,
        folderIcoRefs.current[idx] ?? null,
        hotId === proj.id,
        F_ANCHOR
      );
    });

    if (noteEl) {
      buildLink(noteEl, noteEl, hotId === "note" || !anyFolderHot, N_ANCHOR);
    }

    const anchors: NoodleCircle[] = [];
    if (F_ANCHOR.used) anchors.push({ cx: F_ANCHOR.x, cy: F_ANCHOR.y });
    if (N_ANCHOR.used) anchors.push({ cx: N_ANCHOR.x, cy: N_ANCHOR.y });

    setNoodles({ paths: nextPaths, anchors });
  }, [hotId, isRtl]);

  // Exact algorithmic stage layout matching reference site (adapted for RTL/LTR!)
  const runLayout = useCallback(() => {
    const desk = deskRef.current;
    const portrait = portraitRef.current;
    const hello = helloRef.current;
    const h1Wrap = h1WrapRef.current;
    const g1 = g1Ref.current;
    const g2 = g2Ref.current;
    const sub = subRef.current;
    const noteEl = noteRef.current;
    const cornerEl = cornerRef.current;
    const statusEl = statusRef.current;

    if (!desk || !portrait || !hello || !h1Wrap || !g1 || !g2 || !sub || !noteEl) return;

    const small = window.innerWidth < 1024;
    if (small) {
      g1.style.fontSize = "";
      g2.style.fontSize = "";
      portrait.style.width = "";
      portrait.style.left = "";
      portrait.style.top = "";
      hello.style.left = "";
      hello.style.right = "";
      hello.style.top = "";
      h1Wrap.style.left = "";
      h1Wrap.style.right = "";
      h1Wrap.style.top = "";
      sub.style.left = "";
      sub.style.right = "";
      sub.style.top = "";
      sub.style.maxWidth = "";
      if (cornerEl) {
        cornerEl.style.left = "";
        cornerEl.style.right = "";
      }
      if (statusEl) {
        statusEl.style.left = "";
        statusEl.style.right = "";
      }
      noteEl.style.transform = "";
      folderRefs.current.forEach((f) => {
        if (f) f.style.transform = "";
      });
      updateWordSelection(hoveredWord);
      setNoodles({ paths: [], anchors: [] });
      return;
    }

    const W = desk.clientWidth;
    const H = desk.clientHeight;
    const m = Math.max(36, (W - 1480) / 2);
    const top = 84;
    const bottom = H - 96; // Dock line

    // Align top header with stage grid
    if (cornerEl) {
      cornerEl.style.left = isRtl ? "" : `${m}px`;
      cornerEl.style.right = isRtl ? `${m}px` : "";
    }
    if (statusEl) {
      statusEl.style.right = isRtl ? "" : `${m}px`;
      statusEl.style.left = isRtl ? `${m}px` : "";
    }

    // 1. Centered Portrait standing cleanly on the Dock line (aspect 656 x 992)
    const ph = Math.min(bottom - top + 6, (W * 0.275) * (992 / 656));
    const pw = ph * (656 / 992);
    const px = (W - pw) / 2;
    const py = bottom - ph + 6;
    portrait.style.width = `${pw}px`;
    portrait.style.left = `${px}px`;
    portrait.style.top = `${py}px`;

    // 2. Primary Side Column (Left in LTR, Right in RTL): hello -> PRODUCT / DESIGNER -> sub -> sticky note
    const sideAvailW = Math.max(240, px - m - 72);
    g1.style.fontSize = "100px";
    g2.style.fontSize = "100px";
    const maxWordW = Math.max(g1.offsetWidth, g2.offsetWidth) || 320;
    const f = Math.max(36, Math.min(112, (sideAvailW / maxWordW) * 100));
    g1.style.fontSize = `${f}px`;
    g2.style.fontSize = `${f}px`;

    sub.style.maxWidth = `${Math.min(370, sideAvailW)}px`;

    const blockH =
      hello.offsetHeight + 14 + h1Wrap.offsetHeight + 20 + sub.offsetHeight + 22 + noteEl.offsetHeight;
    const by = Math.max(top, (top + bottom) / 2 - blockH / 2 - 6);

    const setSideX = (el: HTMLElement) => {
      if (isRtl) {
        el.style.right = `${m}px`;
        el.style.left = "";
      } else {
        el.style.left = `${m}px`;
        el.style.right = "";
      }
    };

    setSideX(hello);
    hello.style.top = `${by}px`;

    setSideX(h1Wrap);
    h1Wrap.style.top = `${by + hello.offsetHeight + 14}px`;

    const rowBottom = by + hello.offsetHeight + 14 + h1Wrap.offsetHeight;
    setSideX(sub);
    sub.style.top = `${rowBottom + 20}px`;

    const noteY = Math.min(
      rowBottom + 20 + sub.offsetHeight + 22,
      bottom - noteEl.offsetHeight - 16
    );
    const noteX = isRtl ? W - m - noteEl.offsetWidth : m;

    if (!itemPos.current.note?.moved) {
      itemPos.current.note = { x: noteX, y: noteY, moved: false };
      noteEl.style.transform = `translate(${Math.round(noteX)}px, ${Math.round(noteY)}px)`;
    }

    // 3. Opposite Side Column: Staggered 1 or 2-column Folder Grid
    const validFolders = folderRefs.current.filter((f): f is HTMLDivElement => f !== null);
    if (validFolders.length > 0) {
      const fw = validFolders[0].offsetWidth;
      const fh = validFolders[0].offsetHeight;
      const n = validFolders.length;
      const avail = bottom - top - 24;
      const cols = n * fh + (n - 1) * 10 <= avail ? 1 : 2;
      const rows = Math.ceil(n / cols);
      let rg = 16;
      let half = 0;
      let colH = 0;

      if (cols === 1) {
        rg = Math.max(10, Math.min(30, (avail - n * fh) / Math.max(1, n - 1)));
        colH = n * fh + (n - 1) * rg;
      } else {
        rg = Math.max(8, Math.min(24, (avail - rows * fh - fh / 2) / Math.max(1, rows - 1)));
        half = (fh + rg) / 2;
        colH = rows * fh + (rows - 1) * rg + half;
      }

      const rz = px + pw;
      const cw = fw + 28;
      const gy = Math.max(top, (top + bottom) / 2 - colH / 2 - 12);

      validFolders.forEach((el, i) => {
        const key = DESK_PROJECTS[i]?.id ?? `folder-${i}`;
        if (itemPos.current[key]?.moved) return;

        const c = cols === 1 ? 0 : i % 2;
        const r = cols === 1 ? i : Math.floor(i / 2);
        const yPos = gy + r * (fh + rg) + (c === cols - 1 && cols === 2 ? half : 0);

        let xPos = 0;
        if (!isRtl) {
          let gx = Math.min(W - m - fw, rz + Math.max(110, (W - m - rz - fw) * 0.85));
          if (cols === 2) {
            gx = Math.max(rz + 72 + cw, Math.min(W - m - fw, gx));
          }
          xPos = gx - (cols - 1 - c) * cw;
        } else {
          let gx = Math.max(m, px - fw - Math.max(110, (px - m - fw) * 0.85));
          if (cols === 2) {
            gx = Math.min(px - 72 - cw - fw, Math.max(m, gx));
          }
          xPos = gx + (cols - 1 - c) * cw;
        }

        itemPos.current[key] = { x: xPos, y: yPos, moved: false };
        el.style.transform = `translate(${Math.round(xPos)}px, ${Math.round(yPos)}px)`;
      });
    }

    requestAnimationFrame(() => {
      updateWordSelection(hoveredWord);
      drawNoodles();
    });
  }, [drawNoodles, hoveredWord, isRtl, updateWordSelection]);

  useLayoutEffect(() => {
    // Reset dragged flags when switching RTL/LTR so layout cleanly realigns
    itemPos.current = {};
    runLayout();
  }, [locale, runLayout]);

  useEffect(() => {
    const onResize = () => runLayout();
    window.addEventListener("resize", onResize);
    if (document.fonts?.ready) {
      document.fonts.ready.then(runLayout);
    }
    return () => window.removeEventListener("resize", onResize);
  }, [runLayout]);

  // Dragging handlers for Desk Items (Note & Folders)
  const startDrag = (id: string, el: HTMLDivElement | null, e: React.PointerEvent) => {
    if (window.innerWidth < 1024 || e.button > 0 || !el) return;
    e.stopPropagation();
    el.setPointerCapture(e.pointerId);
    zCounter.current += 1;
    el.style.zIndex = String(zCounter.current);
    setActiveItem(id);

    const curr = itemPos.current[id] ?? { x: 0, y: 0, moved: false };
    dragRef.current = {
      id,
      el,
      sx: e.clientX,
      sy: e.clientY,
      ox: curr.x,
      oy: curr.y,
      moved: false,
    };
  };

  const handleDeskPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const desk = deskRef.current;
    if (desk && e.pointerType === "mouse") {
      const r = desk.getBoundingClientRect();
      desk.style.setProperty("--mx", `${e.clientX - r.left}px`);
      desk.style.setProperty("--my", `${e.clientY - r.top}px`);
      if (spotRef.current) spotRef.current.style.opacity = "1";
    }

    const dr = dragRef.current;
    if (dr.id && dr.el && desk) {
      const dx = e.clientX - dr.sx;
      const dy = e.clientY - dr.sy;
      if (!dr.moved && Math.hypot(dx, dy) < 4) return;
      dr.moved = true;
      dr.el.classList.add("dragging");

      const W = desk.clientWidth;
      const H = desk.clientHeight;
      const x = Math.min(Math.max(-dr.el.offsetWidth * 0.4, dr.ox + dx), W - dr.el.offsetWidth * 0.6);
      const y = Math.min(Math.max(0, dr.oy + dy), H - dr.el.offsetHeight * 0.5);

      itemPos.current[dr.id] = { x, y, moved: true };
      dr.el.style.transform = `translate(${x}px, ${y}px)`;
      drawNoodles();
    }
  };

  const endDrag = (onTap?: () => void) => {
    const dr = dragRef.current;
    if (!dr.id) return;
    if (dr.el) dr.el.classList.remove("dragging");
    const wasMoved = dr.moved;
    dragRef.current.id = null;
    dragRef.current.el = null;
    setTimeout(drawNoodles, 0);
    if (!wasMoved && onTap) {
      onTap();
    }
  };

  const handlePortraitMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.innerWidth < 1024 || !portraitImgRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const ex = (e.clientX - r.left) / r.width - 0.5;
    const ey = (e.clientY - r.top) / r.height - 0.5;
    const tx = (ex * 10).toFixed(2);
    const ty = (-4 + ey * 4).toFixed(2);
    const rt = (ex * 1.4).toFixed(3);
    portraitImgRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rt}deg) scale(1.035)`;
  };

  const resetPortrait = () => {
    if (!portraitImgRef.current) return;
    portraitImgRef.current.style.transform = "translate3d(0px, 0px, 0) rotate(0deg) scale(1)";
  };

  return (
    <div
      ref={deskRef}
      onPointerMove={handleDeskPointerMove}
      onPointerLeave={() => {
        if (spotRef.current) spotRef.current.style.opacity = "0";
      }}
      onClick={() => {
        setActiveItem(null);
        setPeekProject(null);
      }}
      style={{ transition: "transform 450ms var(--ease-apple), opacity 400ms var(--ease-apple)" }}
      className={`relative h-[100dvh] w-full max-w-full overflow-y-auto overflow-x-hidden bg-[#FAFAF8] select-none lg:overflow-hidden dark:bg-[#050505] ${
        appOpen ? "scale-[0.96] opacity-55" : "scale-100 opacity-100"
      }`}
    >
      {/* Dotted Canvas + Cursor Spotlight */}
      <div aria-hidden="true" className="desk-dots pointer-events-none fixed inset-0" />
      <div
        ref={spotRef}
        aria-hidden="true"
        className="desk-spotlight pointer-events-none fixed inset-0 opacity-0 transition-opacity duration-500"
      />

      {/* Top Bar (Aligned with Stage Grid on Desktop) */}
      <div className="relative z-30 flex items-center justify-between gap-2 px-4 py-3.5 sm:px-5 sm:py-4 lg:static">
        <div
          ref={cornerRef}
          className="flex min-w-0 items-center gap-2.5 sm:gap-3 lg:absolute lg:top-5 lg:z-30"
        >
          <span className="apple-press flex h-10 w-10 items-center justify-center rounded-xl border border-black/8 bg-white/90 font-display text-base font-bold tracking-tight text-[#0A0A0A] shadow-xs dark:border-white/10 dark:bg-zinc-900/90 dark:text-white">
            AJ
          </span>
          <div className="hidden sm:block">
            <p className="text-[13px] font-semibold leading-none text-[#0A0A0A] dark:text-white">
              {profile.brand[locale]}
            </p>
            <p className="mt-1 font-mono text-[10.5px] text-[#5C5C5C] dark:text-zinc-400">
              {profile.role[locale]}
            </p>
          </div>
        </div>

        <div
          ref={statusRef}
          className="flex items-center gap-2.5 lg:absolute lg:top-6 lg:z-30"
        >
          <span
            dir="ltr"
            className="hidden font-mono text-xs tabular-nums text-[#5C5C5C] sm:inline-block dark:text-zinc-400"
          >
            {deskT.cityTime} {tehranTime}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleLocale();
            }}
            aria-label="Switch language"
            className="apple-press apple-glass inline-flex items-center gap-1.5 rounded-xl border border-black/8 bg-white/85 px-2.5 py-1.5 font-mono text-xs font-medium text-[#3A3A3A] shadow-xs hover:border-black/20 dark:border-white/10 dark:bg-zinc-900/85 dark:text-zinc-200"
          >
            <Languages className="h-3.5 w-3.5 text-[#1F3DFF] dark:text-sky-400" />
            <span>{locale === "fa" ? "EN" : "FA"}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleTheme();
            }}
            aria-label="Toggle theme"
            className="apple-press apple-glass inline-flex h-8 w-8 items-center justify-center rounded-xl border border-black/8 bg-white/85 text-[#3A3A3A] shadow-xs hover:border-black/20 dark:border-white/10 dark:bg-zinc-900/85 dark:text-zinc-200"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Reference Stage: Hello + Stacked Giant Title + Sub + Note | Centered Portrait | Folders + Noodles */}
      <div className="relative mx-auto flex w-full max-w-xl flex-col gap-5 px-4 pt-1 pb-28 lg:pointer-events-none lg:static lg:mx-0 lg:block lg:max-w-none lg:p-0">
        {/* SVG Prototype Noodles (Desktop) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 hidden h-full w-full overflow-visible lg:block"
        >
          <defs>
            <marker
              id="noodleArrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" className="fill-[#1F3DFF] dark:fill-sky-400" />
            </marker>
          </defs>
          {noodles.paths.map((np, i) => (
            <path
              key={i}
              d={np.d}
              fill="none"
              markerEnd="url(#noodleArrow)"
              strokeWidth={np.hot ? 2 : 1.5}
              className={`stroke-[#1F3DFF] transition-opacity duration-200 dark:stroke-sky-400 ${
                np.hot ? "noodle-flow opacity-100" : "opacity-55"
              }`}
            />
          ))}
          {noodles.anchors.map((a, i) => (
            <circle
              key={i}
              cx={a.cx}
              cy={a.cy}
              r="4.5"
              strokeWidth="1.5"
              className="fill-white stroke-[#1F3DFF] dark:fill-zinc-950 dark:stroke-sky-400"
            />
          ))}
        </svg>

        {/* Hello + Availability Inline Badge */}
        <p
          ref={helloRef}
          className="pointer-events-auto relative z-20 m-0 flex flex-wrap items-center justify-center gap-2.5 text-center text-lg font-light tracking-tight text-[#8A8A85] sm:text-2xl lg:absolute lg:justify-start lg:gap-3 lg:text-start lg:whitespace-nowrap dark:text-zinc-400"
        >
          <span>
            {deskT.helloPrefix}{" "}
            <span className="font-semibold text-[#0A0A0A] dark:text-white">
              {profile.brand[locale]}
            </span>
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenApp("contact");
            }}
            className="apple-press inline-flex items-center gap-2 rounded-full bg-[#EDF8F1] px-3 py-1 text-xs font-medium text-[#15723A] shadow-xs hover:brightness-95 dark:bg-emerald-950/70 dark:text-emerald-300"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#12B76A]" />
            <span>{profile.availability[locale]}</span>
          </button>
        </p>

        {/* Giant Stacked Headline with Interactive Per-Word Figma Selection Box */}
        <div
          ref={h1WrapRef}
          onMouseLeave={() => {
            setHoveredWord(1);
            updateWordSelection(1);
          }}
          className="pointer-events-auto relative z-30 w-full max-w-full text-center lg:absolute lg:my-0 lg:inline-block lg:w-auto lg:text-start"
        >
          {/* Animated Figma Selection Frame over hovered word */}
          {selBox.w > 0 && (
            <div
              aria-hidden="true"
              style={{
                transform: `translate(${selBox.x}px, ${selBox.y}px)`,
                width: `${selBox.w}px`,
                height: `${selBox.h}px`,
                transition:
                  "transform 250ms var(--ease-dock), width 250ms var(--ease-dock), height 250ms var(--ease-dock)",
              }}
              className="pointer-events-none absolute left-0 top-0 z-30 hidden border-[1.5px] border-[#1F3DFF] lg:block dark:border-sky-400"
            >
              <span className="absolute -left-1 -top-1 h-2.5 w-2.5 border-[1.5px] border-[#1F3DFF] bg-white dark:border-sky-400 dark:bg-zinc-950" />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 border-[1.5px] border-[#1F3DFF] bg-white dark:border-sky-400 dark:bg-zinc-950" />
              <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 border-[1.5px] border-[#1F3DFF] bg-white dark:border-sky-400 dark:bg-zinc-950" />
              <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 border-[1.5px] border-[#1F3DFF] bg-white dark:border-sky-400 dark:bg-zinc-950" />
              <span
                dir="ltr"
                className="absolute left-1/2 top-[calc(100%+7px)] -translate-x-1/2 rounded bg-[#1F3DFF] px-1.5 py-0.5 font-mono text-[10.5px] font-medium whitespace-nowrap text-white tabular-nums dark:bg-sky-500 dark:text-zinc-950"
              >
                {selBox.label}
              </span>
            </div>
          )}

          <h1
            dir="ltr"
            className="m-0 flex w-full max-w-full flex-col items-center font-display leading-[0.9] text-[#0B0F1A] uppercase whitespace-normal lg:w-auto lg:items-start lg:leading-[0.88] lg:whitespace-nowrap dark:text-white"
          >
            <span
              ref={g1Ref}
              onMouseEnter={() => {
                setHoveredWord(0);
                updateWordSelection(0);
              }}
              className="inline-block max-w-full cursor-default text-[clamp(1.85rem,9vw,3.35rem)] font-medium tracking-[0.005em] sm:text-6xl"
            >
              {deskT.giantLine1}
            </span>
            <span
              ref={g2Ref}
              onMouseEnter={() => {
                setHoveredWord(1);
                updateWordSelection(1);
              }}
              className="inline-block max-w-full cursor-default text-[clamp(1.85rem,9vw,3.35rem)] font-semibold tracking-[0.005em] sm:text-6xl"
            >
              {deskT.giantLine2}
            </span>
          </h1>
        </div>

        {/* Centered Cutout Portrait Standing on the Dock Line */}
        <figure
          ref={portraitRef}
          onPointerMove={handlePortraitMove}
          onPointerLeave={resetPortrait}
          onClick={(e) => {
            e.stopPropagation();
            onOpenApp("about");
          }}
          title={isRtl ? "کلیک برای درباره من" : "Click to open About"}
          className="pointer-events-auto relative z-20 mx-auto my-0 w-48 cursor-pointer sm:w-64 lg:absolute lg:m-0 lg:w-72"
        >
          <img
            ref={portraitImgRef}
            src={withBasePath("/images/arash-cutout.png?v=4")}
            alt={profile.brand[locale]}
            draggable={false}
            style={{
              transformOrigin: "50% 100%",
              transform: "translate3d(0px, 0px, 0) rotate(0deg) scale(1)",
              transition: "transform 260ms var(--ease-dock), filter 260ms var(--ease-dock)",
              willChange: "transform",
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 88%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, #000 88%, transparent 100%)",
            }}
            className="block h-auto w-full select-none drop-shadow-[0_18px_36px_rgba(10,10,10,0.14)] dark:drop-shadow-[0_22px_44px_rgba(0,0,0,0.7)]"
          />
        </figure>

        {/* Subtitle & Domain Chips */}
        <div
          ref={subRef}
          className="pointer-events-auto relative z-20 w-full max-w-full text-center lg:absolute lg:max-w-md lg:text-start"
        >
          {isRtl && (
            <p className="mb-1.5 text-base font-semibold text-[#0A0A0A] dark:text-zinc-100">
              {deskT.giantLineFa}
            </p>
          )}
          <p className="m-0 text-sm leading-relaxed text-[#5E5E5E] sm:text-base dark:text-zinc-400">
            {profile.heroSubtitle[locale]}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
            {deskT.chips.map((chip) => {
              const toneClasses =
                chip.tone === "ds"
                  ? "bg-[#ECE4FD] text-[#3E296E] dark:bg-violet-950/70 dark:text-violet-200"
                  : chip.tone === "b2b"
                  ? "bg-[#D8F0FB] text-[#064A68] dark:bg-sky-950/70 dark:text-sky-200"
                  : "bg-[#FEE8D9] text-[#703309] dark:bg-orange-950/70 dark:text-orange-200";
              const dotClass =
                chip.tone === "ds"
                  ? "bg-[#8B5CF6]"
                  : chip.tone === "b2b"
                  ? "bg-[#0EA5E9]"
                  : "bg-[#F97316]";

              return (
                <button
                  key={chip.label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenApp("work");
                  }}
                  className={`apple-press inline-flex h-[30px] items-center gap-2 rounded-full px-3 text-xs font-medium hover:-translate-y-0.5 ${toneClasses}`}
                >
                  <span className={`h-2 w-2 rounded-full ${dotClass}`} />
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Draggable Yellow Sticky Note + 4 Case Study Folders */}
        <div className="grid w-full grid-cols-2 gap-3 lg:pointer-events-none lg:contents">
          {/* Draggable Sticky Note */}
          <div
            ref={noteRef}
            onPointerDown={(e) => startDrag("note", noteRef.current, e)}
            onPointerUp={() => endDrag()}
            onMouseEnter={() => setHotId("note")}
            onMouseLeave={() => setHotId(null)}
            onClick={(e) => e.stopPropagation()}
            className={`pointer-events-auto relative col-span-2 cursor-grab touch-none hover:z-40 active:cursor-grabbing lg:absolute lg:left-0 lg:top-0 lg:col-span-1 ${
              activeItem === "note" ? "lg:z-40" : "lg:z-20"
            }`}
          >
            {activeItem === "note" && <SelectionOutline label="sticky.note" />}
            <div className="dock-hover-card w-full rounded-xl rounded-br-2xl bg-[#FFF4B8] p-4 text-sm leading-snug text-[#3A3520] shadow-[0_1px_0_rgba(10,10,10,0.05),0_8px_20px_rgba(10,10,10,0.06)] hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(10,10,10,0.12)] lg:w-[220px] lg:rounded-[4px_4px_14px_4px]">
              <b className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-[#7A6B1F]">
                {deskT.stickyTitle}
              </b>
              <p className="text-[13px] leading-relaxed">{deskT.stickyBody}</p>
            </div>
          </div>

          {/* 4 Featured Draggable Case Study Folders */}
          {DESK_PROJECTS.map((proj, idx) => {
            const palette = FOLDER_COLORS[idx % FOLDER_COLORS.length];
            const isSelected = activeItem === proj.id || peekProject?.id === proj.id;

            return (
              <div
                key={proj.id}
                ref={(el) => {
                  folderRefs.current[idx] = el;
                }}
                onPointerDown={(e) => startDrag(proj.id, folderRefs.current[idx] ?? null, e)}
                onPointerUp={() =>
                  endDrag(() => {
                    setPeekProject(proj);
                    setActiveItem(proj.id);
                  })
                }
                onDoubleClick={(e) => {
                  e.stopPropagation();
                  setPeekProject(null);
                  onOpenApp("work", proj.id);
                }}
                onMouseEnter={() => setHotId(proj.id)}
                onMouseLeave={() => setHotId(null)}
                onClick={(e) => e.stopPropagation()}
                className={`pointer-events-auto relative flex w-full min-w-0 cursor-grab touch-none flex-col items-center rounded-2xl border border-[#E6E6E1] bg-white/85 px-2.5 py-3 hover:z-40 active:cursor-grabbing lg:absolute lg:left-0 lg:top-0 lg:w-[112px] lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 dark:border-zinc-800 dark:bg-zinc-900/75 dark:lg:bg-transparent ${
                  isSelected ? "lg:z-40" : "lg:z-20"
                }`}
              >
                {activeItem === proj.id && <SelectionOutline label={`${proj.id}.fig`} />}
                <button
                  type="button"
                  className="group flex w-full min-w-0 flex-col items-center gap-2 rounded-xl p-1 text-center focus-visible:outline-none active:scale-95 lg:w-28"
                >
                  <span
                    ref={(el) => {
                      folderIcoRefs.current[idx] = el;
                    }}
                    className="desk-folder-icon relative h-[52px] w-[66px] sm:h-[58px] sm:w-[72px]"
                  >
                    <svg viewBox="0 0 72 58" className="h-full w-full drop-shadow-sm">
                      <path
                        d="M4 10C4 6.686 6.686 4 10 4H25L31 11H62C65.314 11 68 13.686 68 17V48C68 51.314 65.314 54 62 54H10C6.686 54 4 51.314 4 48V10Z"
                        fill={palette.back}
                      />
                      <rect
                        x="4"
                        y="16"
                        width="64"
                        height="38"
                        rx="6"
                        fill={palette.front}
                      />
                    </svg>
                  </span>
                  <span
                    className={`max-w-full break-words rounded-md px-2 py-0.5 text-[12px] font-medium leading-tight transition-colors sm:text-[12.5px] ${
                      isSelected
                        ? "bg-[#1F3DFF] text-white"
                        : "text-[#0A0A0A] dark:text-zinc-100"
                    }`}
                  >
                    {proj.title[locale]}
                  </span>
                  <span className="-mt-1 font-mono text-[10.5px] text-[#5C5C5C] dark:text-zinc-400">
                    {proj.year}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Apple Quick Look Popover */}
        {peekProject && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-apple-pop apple-glass pointer-events-auto fixed bottom-22 left-1/2 z-40 max-h-[calc(100dvh-130px)] w-[calc(100vw-24px)] max-w-[360px] -translate-x-1/2 overflow-y-auto rounded-[18px] border border-white/75 bg-white/94 shadow-[0_28px_70px_rgba(10,10,10,0.22),inset_0_1px_0_#fff] lg:bottom-24 lg:left-auto lg:end-48 lg:translate-x-0 dark:border-white/12 dark:bg-zinc-900/94 dark:shadow-[0_28px_70px_rgba(0,0,0,0.7)]"
          >
            <div
              dir="ltr"
              className="flex items-center justify-between border-b border-black/[0.06] px-3.5 py-2.5 dark:border-white/[0.08]"
            >
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setPeekProject(null)}
                  aria-label="Close preview"
                  className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]"
                />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>
              <span className="font-mono text-[11px] text-[#5C5C5C] dark:text-zinc-400">
                {peekProject.id}.fig
              </span>
              <button
                type="button"
                onClick={() => setPeekProject(null)}
                aria-label="Close preview"
                className="apple-press rounded p-1 text-[#5C5C5C] hover:bg-black/5 dark:text-zinc-400 dark:hover:bg-white/10"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="p-4">
              <div className="group mb-3 overflow-hidden rounded-xl border border-[#E4E4E1] bg-[#F3F3F1] dark:border-zinc-800 dark:bg-zinc-950">
                <img
                  src={withBasePath(peekProject.image)}
                  alt={peekProject.title[locale]}
                  className="dock-hover-card aspect-[16/10] w-full object-cover group-hover:scale-[1.07]"
                />
              </div>
              <h3 className="text-base font-semibold text-[#0A0A0A] dark:text-white">
                {peekProject.title[locale]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4A4A4A] dark:text-zinc-400">
                {peekProject.summary[locale]}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {peekProject.tech.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#E4E4E1] px-2 py-0.5 font-mono text-[10px] text-[#5C5C5C] dark:border-zinc-800 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  const targetId = peekProject.id;
                  setPeekProject(null);
                  onOpenApp("work", targetId);
                }}
                className="apple-press mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-[#0A0A0A]"
              >
                <span>{deskT.openCaseStudy}</span>
                <ArrowIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SelectionOutline({ label }: { label: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-1.5 z-20 hidden border-[1.5px] border-[#1F3DFF] lg:block dark:border-sky-400"
    >
      <span className="absolute -left-1 -top-1 h-2 w-2 border-[1.5px] border-[#1F3DFF] bg-white dark:border-sky-400 dark:bg-zinc-950" />
      <span className="absolute -right-1 -top-1 h-2 w-2 border-[1.5px] border-[#1F3DFF] bg-white dark:border-sky-400 dark:bg-zinc-950" />
      <span className="absolute -bottom-1 -left-1 h-2 w-2 border-[1.5px] border-[#1F3DFF] bg-white dark:border-sky-400 dark:bg-zinc-950" />
      <span className="absolute -bottom-1 -right-1 h-2 w-2 border-[1.5px] border-[#1F3DFF] bg-white dark:border-sky-400 dark:bg-zinc-950" />
      <span
        dir="ltr"
        className="absolute left-1/2 top-[calc(100%+6px)] -translate-x-1/2 rounded bg-[#1F3DFF] px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap text-white dark:bg-sky-500 dark:text-zinc-950"
      >
        {label}
      </span>
    </div>
  );
}
