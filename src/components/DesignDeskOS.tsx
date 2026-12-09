"use client";

import React, { useEffect, useState } from "react";
import { AppWindow } from "./desk/AppWindow";
import { DeskCanvas } from "./desk/DeskCanvas";
import { type AppId, DockBar } from "./desk/DockBar";
import { AboutWindow } from "./windows/AboutWindow";
import { BlogWindow } from "./windows/BlogWindow";
import { ContactWindow } from "./windows/ContactWindow";
import { ResumeWindow } from "./windows/ResumeWindow";
import { WorkWindow } from "./windows/WorkWindow";

export function DesignDeskOS() {
  const [activeApp, setActiveApp] = useState<AppId>("desk");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const handleOpenApp = (app: AppId, projectId?: string) => {
    setSelectedProjectId(projectId ?? null);
    setActiveApp(app);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const appParam = params.get("app") as AppId | null;
    if (
      appParam === "work" ||
      appParam === "about" ||
      appParam === "resume" ||
      appParam === "blog" ||
      appParam === "contact"
    ) {
      setActiveApp(appParam);
    }
  }, []);

  // Keyboard shortcuts 1..6 to switch apps like a desktop OS
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const map: Record<string, AppId> = {
        "1": "desk",
        "2": "work",
        "3": "about",
        "4": "resume",
        "5": "blog",
        "6": "contact",
      };
      if (map[e.key]) {
        setActiveApp(map[e.key]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const windowTitles: Record<Exclude<AppId, "desk">, string> = {
    work: "case-studies.fig",
    about: "about-ali.md",
    resume: "resume-2026.pdf",
    blog: "design-notes.md",
    contact: "contact.app",
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <DeskCanvas appOpen={activeApp !== "desk"} onOpenApp={handleOpenApp} />

      {activeApp !== "desk" && (
        <AppWindow
          title={windowTitles[activeApp]}
          onClose={() => {
            setActiveApp("desk");
            setSelectedProjectId(null);
          }}
        >
          {activeApp === "work" && (
            <WorkWindow
              initialProjectId={selectedProjectId}
              onClearInitialProject={() => setSelectedProjectId(null)}
            />
          )}
          {activeApp === "about" && (
            <AboutWindow onOpenContact={() => setActiveApp("contact")} />
          )}
          {activeApp === "resume" && <ResumeWindow />}
          {activeApp === "blog" && <BlogWindow />}
          {activeApp === "contact" && <ContactWindow />}
        </AppWindow>
      )}

      <DockBar activeApp={activeApp} onSelectApp={(app) => handleOpenApp(app)} />
    </div>
  );
}
