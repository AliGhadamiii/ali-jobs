# Bilingual Personal Website (Next.js + TypeScript + Tailwind CSS)

وب‌سایت شخصی دوزبانه (فارسی راست‌به‌چپ / انگلیسی چپ‌به‌چپ) با طراحی ترکیبی مینیمال و فنی (تم تاریک و روشن).

## Features / امکانات
- **Bilingual (FA / EN):** Instant switch between Persian (`RTL`) and English (`LTR`) with `Vazirmatn`, `Inter`, and `JetBrains Mono`.
- **Dark / Light Theme:** Hybrid developer-tech dark mode and clean minimal light mode.
- **Sections:** Hero (with interactive config card), About, Portfolio (category filter + detail modal), Resume (timeline + skills + print/PDF), Blog (search + `/blog/[slug]` article pages), and Contact (copy email + API route `/api/contact`).
- **Single Config File:** Edit `src/data/portfolio.ts` to customize your name, bio, projects, experience, skills, blog posts, and social links.

## Running Locally / اجرا روی سیستم
> **نکته مهم درباره Google Drive:** اگر این پوشه روی درایو مجازی `G:\My Drive` قرار دارد، سیستم‌عامل ویندوز/گوگل‌درایو اجازه استخراج هزاران فایل `node_modules` را مستقیماً روی درایو مجازی نمی‌دهد. برای اجرای محلی، پروژه را در یک مسیر محلی (مثلاً `C:\Projects\personal-website`) کپی کنید و سپس دستورات زیر را اجرا نمایید:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.
