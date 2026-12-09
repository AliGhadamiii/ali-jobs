"use client";

import React, { useState } from "react";
import { ChevronDown, GraduationCap, Printer } from "lucide-react";
import { portfolioData, uiTranslations } from "@/data/portfolio";
import { useSite } from "../SiteProvider";

export function ResumeWindow() {
  const { locale } = useSite();
  const t = uiTranslations[locale].resume;
  const [openJobId, setOpenJobId] = useState<string>(portfolioData.experience[0]?.id ?? "");

  return (
    <div className="space-y-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#1F3DFF] dark:text-sky-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl dark:text-white">
            {t.title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print apple-press inline-flex items-center gap-2 self-start rounded-xl border border-[#D6D6D2] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <Printer className="h-4 w-4 text-[#1F3DFF] dark:text-sky-400" />
          <span>{t.printBtn}</span>
        </button>
      </div>

      {/* Apple DisclosureGroup Smooth Accordion Experience Rows */}
      <div>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
          {t.experienceTitle}
        </h3>
        <div className="border-b border-[#E4E4E1] dark:border-zinc-800">
          {portfolioData.experience.map((exp) => {
            const isOpen = openJobId === exp.id;
            return (
              <div
                key={exp.id}
                className="border-t border-[#E4E4E1] dark:border-zinc-800"
              >
                <button
                  type="button"
                  onClick={() => setOpenJobId(isOpen ? "" : exp.id)}
                  aria-expanded={isOpen}
                  style={{ transition: "padding 320ms var(--ease-apple)" }}
                  className="grid w-full grid-cols-1 items-baseline gap-x-4 gap-y-1 py-4 text-start hover:ps-2.5 active:opacity-80 sm:grid-cols-[1.1fr_1.3fr_0.7fr_28px] sm:py-5"
                >
                  <span className="text-lg font-semibold tracking-tight text-[#0A0A0A] sm:text-xl dark:text-white">
                    {exp.company[locale]}
                  </span>
                  <span className="text-sm text-[#3A3A3A] sm:text-base dark:text-zinc-300">
                    {exp.role[locale]}
                  </span>
                  <span className="font-mono text-xs text-[#5C5C5C] sm:text-end dark:text-zinc-400">
                    {exp.period[locale]}
                  </span>
                  <span className="hidden justify-self-end text-[#5C5C5C] sm:flex dark:text-zinc-400">
                    <ChevronDown
                      style={{ transition: "transform 380ms var(--ease-apple)" }}
                      className={`h-4 w-4 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>

                {/* Smooth Grid-Row Height Transition */}
                <div
                  style={{
                    transition:
                      "grid-template-rows 400ms var(--ease-apple), opacity 320ms var(--ease-apple)",
                  }}
                  className={`grid ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-6 pe-2 ps-1">
                      <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[#1F3DFF] dark:text-sky-400">
                        {exp.location[locale]}
                      </p>
                      <ul className="max-w-3xl list-disc space-y-2 ps-4 text-sm leading-relaxed text-[#4A4A4A] marker:text-[#1F3DFF] dark:text-zinc-300 dark:marker:text-sky-400">
                        {exp.points[locale].map((pt, i) => (
                          <li key={i}>{pt}</li>
                        ))}
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {exp.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-[#E4E4E1] bg-[#FAFAF8] px-2.5 py-0.5 font-mono text-[11px] text-[#3A3A3A] dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Skills & Education Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-4 lg:col-span-8">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
            {t.skillsTitle}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {portfolioData.skills.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <h4 className="text-sm font-semibold text-[#0A0A0A] dark:text-white">
                  {group.title[locale]}
                </h4>
                <div className="mt-4 space-y-3">
                  {group.items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between font-mono text-[11px]">
                        <span className="text-[#3A3A3A] dark:text-zinc-300">{skill.name}</span>
                        <span className="text-[#5C5C5C] dark:text-zinc-400">{skill.level}%</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E4E4E1] dark:bg-zinc-800">
                        <div
                          style={{
                            width: `${skill.level}%`,
                            transition: "width 600ms var(--ease-apple)",
                          }}
                          className="h-full rounded-full bg-[#1F3DFF] dark:bg-sky-400"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 space-y-4 lg:col-span-4">
          <h3 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
            <GraduationCap className="h-4 w-4 text-[#1F3DFF] dark:text-sky-400" />
            <span>{t.educationTitle}</span>
          </h3>
          {portfolioData.education.map((edu) => (
            <div
              key={edu.id}
              className="rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <span className="font-mono text-xs text-[#1F3DFF] dark:text-sky-400">
                {edu.period[locale]}
              </span>
              <h4 className="mt-2 text-sm font-semibold text-[#0A0A0A] dark:text-white">
                {edu.degree[locale]}
              </h4>
              <p className="mt-1 text-sm text-[#4A4A4A] dark:text-zinc-400">
                {edu.institution[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
