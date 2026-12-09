"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, ExternalLink, Mail, Send } from "lucide-react";
import { portfolioData, uiTranslations, withBasePath } from "@/data/portfolio";
import { useSite } from "../SiteProvider";

export function ContactWindow() {
  const { locale } = useSite();
  const t = uiTranslations[locale].contact;
  const deskT = uiTranslations[locale].desk;
  const { profile } = portfolioData;

  const [copied, setCopied] = useState(false);
  const [tehranTime, setTehranTime] = useState("--:--");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Tehran",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTehranTime(formatted);
      } catch {
        setTehranTime("12:00");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!cleanName || !emailPattern.test(cleanEmail) || !cleanSubject || cleanMessage.length < 5) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      `[Portfolio] ${cleanSubject}`
    )}&body=${encodeURIComponent(
      `${cleanMessage}\n\n---\n${cleanName}\n${cleanEmail}`
    )}`;

    window.setTimeout(() => {
      setStatus("success");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      window.location.href = mailtoUrl;
    }, 260);
  };

  return (
    <div className="relative grid items-start gap-8 lg:grid-cols-12">
      {/* Dynamic-Island-Style Floating Copy Toast */}
      {copied && (
        <div
          role="status"
          className="animate-apple-toast fixed bottom-26 left-1/2 z-50 inline-flex items-center gap-2 rounded-full bg-[#1C1C1E] px-4 py-2 text-xs font-medium text-white shadow-[0_14px_34px_rgba(0,0,0,0.28)] dark:bg-white dark:text-[#0A0A0A]"
        >
          <Check className="h-3.5 w-3.5 text-[#12B76A]" />
          <span>
            {locale === "fa"
              ? "ایمیل در کلیپ‌بورد کپی شد"
              : "Email copied to clipboard"}
          </span>
        </div>
      )}

      {/* Left column */}
      <div className="min-w-0 space-y-7 lg:col-span-7">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EDF8F1] px-3 py-1.5 text-xs font-medium text-[#15723A] dark:bg-emerald-950/60 dark:text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#12B76A]" />
            <span>{profile.availability[locale]}</span>
          </div>

          <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#0A0A0A] sm:text-4xl dark:text-white">
            {t.title}
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#5C5C5C] sm:text-base dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        {/* Copyable Email Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1F3DFF] shadow-xs dark:bg-zinc-800 dark:text-sky-400">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
                {t.emailLabel}
              </p>
              <p dir="ltr" className="break-all font-mono text-sm font-medium text-[#0A0A0A] dark:text-white">
                {profile.email}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`apple-press inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium ${
              copied
                ? "border-[#BFE6CE] bg-[#EDF8F1] text-[#15723A] dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                : "border-[#D6D6D2] bg-white text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            }`}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? t.copied : t.copyEmail}</span>
          </button>
        </div>

        {/* Direct Message Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E4E4E1] bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/50"
        >
          <h3 className="text-base font-semibold text-[#0A0A0A] dark:text-white">
            {t.formTitle}
          </h3>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#3A3A3A] dark:text-zinc-300">
                {t.nameLabel}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full rounded-xl border border-[#E4E4E1] bg-[#FAFAF8] px-3 py-2 text-sm text-[#0A0A0A] transition focus:border-[#1F3DFF] focus:bg-white focus:ring-2 focus:ring-[#1F3DFF]/15 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#3A3A3A] dark:text-zinc-300">
                {t.emailLabel}
              </label>
              <input
                type="email"
                dir="ltr"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full rounded-xl border border-[#E4E4E1] bg-[#FAFAF8] px-3 py-2 text-sm text-[#0A0A0A] transition focus:border-[#1F3DFF] focus:bg-white focus:ring-2 focus:ring-[#1F3DFF]/15 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="mt-3.5">
            <label className="mb-1 block text-xs font-medium text-[#3A3A3A] dark:text-zinc-300">
              {t.subjectLabel}
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={t.subjectPlaceholder}
              className="w-full rounded-xl border border-[#E4E4E1] bg-[#FAFAF8] px-3 py-2 text-sm text-[#0A0A0A] transition focus:border-[#1F3DFF] focus:bg-white focus:ring-2 focus:ring-[#1F3DFF]/15 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          <div className="mt-3.5">
            <label className="mb-1 block text-xs font-medium text-[#3A3A3A] dark:text-zinc-300">
              {t.messageLabel}
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.messagePlaceholder}
              className="w-full resize-none rounded-xl border border-[#E4E4E1] bg-[#FAFAF8] px-3 py-2 text-sm text-[#0A0A0A] transition focus:border-[#1F3DFF] focus:bg-white focus:ring-2 focus:ring-[#1F3DFF]/15 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            />
          </div>

          {status === "success" && (
            <p className="mt-3 rounded-xl bg-[#EDF8F1] px-3.5 py-2 text-xs font-medium text-[#15723A] dark:bg-emerald-950 dark:text-emerald-300">
              {t.successMsg}
            </p>
          )}
          {status === "error" && (
            <p className="mt-3 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">
              {t.errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="apple-press mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-[#0A0A0A]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{status === "submitting" ? t.sendingBtn : t.sendBtn}</span>
          </button>
        </form>
      </div>

      {/* Right column */}
      <div className="min-w-0 space-y-5 lg:col-span-5">
        <div className="relative overflow-hidden rounded-2xl border border-[#E4E4E1] bg-[#FAFAF8] p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div
            aria-hidden="true"
            className="desk-dots pointer-events-none absolute inset-0"
          />

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E1] bg-white px-3 py-1 text-xs font-medium text-[#3A3A3A] dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              <span className="h-2 w-2 rounded-full bg-[#12B76A]" />
              <span>{deskT.cityTime}</span>
            </span>
            <span className="font-mono text-xs text-[#5C5C5C] dark:text-zinc-400">
              UTC+3:30
            </span>
          </div>

          <div className="relative my-8 flex items-center justify-center">
            <div className="apple-press relative h-28 w-28 rounded-2xl border border-[#E4E4E1] bg-white p-1.5 shadow-sm dark:border-zinc-700 dark:bg-zinc-950">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 border-[1.5px] border-[#1F3DFF]"
              >
                <span className="absolute -left-1 -top-1 h-2 w-2 border-[1.5px] border-[#1F3DFF] bg-white" />
                <span className="absolute -right-1 -top-1 h-2 w-2 border-[1.5px] border-[#1F3DFF] bg-white" />
                <span className="absolute -bottom-1 -left-1 h-2 w-2 border-[1.5px] border-[#1F3DFF] bg-white" />
                <span className="absolute -bottom-1 -right-1 h-2 w-2 border-[1.5px] border-[#1F3DFF] bg-white" />
                <span
                  dir="ltr"
                  className="absolute -top-6 left-0 rounded bg-[#1F3DFF] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white"
                >
                  {profile.handle}
                </span>
              </div>
              <img
                src={withBasePath("/images/arash-cutout.png?v=4")}
                alt={profile.brand[locale]}
                className="h-full w-full rounded-xl object-cover object-top"
              />
            </div>
          </div>

          <div className="apple-glass relative flex flex-wrap items-end justify-between gap-2 rounded-xl border border-[#E4E4E1] bg-white/90 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/90">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
                {locale === "fa" ? "ساعت محلی" : "LOCAL TIME"}
              </span>
              <b dir="ltr" className="font-mono text-2xl font-semibold text-[#0A0A0A] dark:text-white">
                {tehranTime}
              </b>
            </div>
            <span className="text-xs text-[#5C5C5C] dark:text-zinc-400">
              {profile.location[locale]}
            </span>
          </div>
        </div>

        {/* Social Links List */}
        <div className="rounded-2xl border border-[#E4E4E1] bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
          <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#5C5C5C] dark:text-zinc-400">
            {t.socialsTitle}
          </h3>
          <div className="divide-y divide-[#E4E4E1] dark:divide-zinc-800">
            {profile.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="apple-press flex items-center justify-between rounded-lg px-2 py-3 text-sm transition hover:bg-[#FAFAF8] hover:text-[#1F3DFF] dark:hover:bg-zinc-800/60 dark:hover:text-sky-400"
              >
                <span className="font-medium text-[#0A0A0A] dark:text-zinc-100">
                  {social.name}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5C5C] dark:text-zinc-400">
                  <span dir="ltr">{social.handle}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
