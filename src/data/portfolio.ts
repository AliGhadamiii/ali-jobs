export type Locale = "fa" | "en";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix root-relative public asset paths when deployed under a GitHub Pages subpath. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/") || !BASE_PATH) return path;
  return `${BASE_PATH}${path}`;
}

export interface LocalizedText {
  fa: string;
  en: string;
}

export interface CaseMetric {
  value: string;
  label: LocalizedText;
}

export interface CaseStudyStep {
  title: LocalizedText;
  detail: LocalizedText;
}

export interface CaseStudyContent {
  problem: LocalizedText;
  approach: LocalizedText;
  architecture: LocalizedText;
  steps: CaseStudyStep[];
}

export interface ProjectItem {
  id: string;
  image: string;
  category: "design-system" | "product-ux" | "tooling";
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  duration: LocalizedText;
  team: LocalizedText;
  metrics: CaseMetric[];
  caseStudy: CaseStudyContent;
  highlights: {
    fa: string[];
    en: string[];
  };
  tech: string[];
  year: string;
  specsUrl: string;
  liveUrl: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  points: {
    fa: string[];
    en: string[];
  };
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  period: LocalizedText;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: {
    name: string;
    level: number; // 1 to 100
  }[];
}

export interface BlogSection {
  heading: LocalizedText;
  paragraphs: {
    fa: string[];
    en: string[];
  };
  code?: {
    language: string;
    snippet: string;
  };
}

export interface BlogPost {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  date: LocalizedText;
  readTime: LocalizedText;
  tags: string[];
  sections: BlogSection[];
}

export const portfolioData = {
  profile: {
    brand: {
      fa: "علی جابز",
      en: "Ali Jobs",
    },
    handle: "@alijobs",
    role: {
      fa: "مهندس دیزاین سیستم",
      en: "Design System Engineer",
    },
    availability: {
      fa: "آماده همکاری در پروژه‌های Design System",
      en: "Available for Design System roles",
    },
    location: {
      fa: "تهران، ایران (همکاری ریموت)",
      en: "Tehran, Iran (Open to Remote)",
    },
    email: "hello@alijobs.dev",
    heroTitle: {
      fa: "مهندسی دیزاین سیستم‌های مقیاس‌پذیر و رابط‌های کاربری دقیق.",
      en: "Engineering scalable design systems and precision UI libraries.",
    },
    heroSubtitle: {
      fa: "من معماری Figma و Design Tokenها را به کامپوننت‌های استاندارد React، TypeScript و سیستم‌های رابط کاربری دسترس‌پذیر تبدیل می‌کنم.",
      en: "I bridge Figma architecture and design tokens with accessible, production-grade React & TypeScript UI component systems.",
    },
    aboutBio: {
      fa: [
        "بیش از ۵ سال است که به عنوان مهندس دیزاین سیستم (Design System Engineer) در مرز بین طراحی محصول و مهندسی فرانت‌اند فعالیت می‌کنم. تخصص من ساخت کتابخانه‌های کامپوننت مقیاس‌پذیر، سیستم‌های توکن چندتمی و زیرساخت‌های رابط کاربری دوزبانه (RTL/LTR) است.",
        "از تعریف متغیرهای Figma و خط‌لوله‌های خودکار Design Token تا پیاده‌سازی کامپوننت‌های دسترس‌پذیر با React، TypeScript، CSS و Storybook، کمک می‌کنم تیم‌های طراحی و مهندسی با یک زبان مشترک سریع‌تر محصول بسازند.",
      ],
      en: [
        "I have spent over 5 years working as a Design System Engineer at the intersection of product design and frontend architecture—building accessible React & TypeScript component libraries, multi-brand token systems, and bilingual (RTL/LTR) UI foundations.",
        "From Figma Variables and automated Style Dictionary pipelines to Storybook documentation and visual regression testing, I help design and engineering teams ship faster from a single source of truth.",
      ],
    },
    stats: [
      {
        value: "5+",
        label: { fa: "سال تجربه دیزاین سیستم", en: "Years in Design Systems" },
      },
      {
        value: "4",
        label: { fa: "دیزاین سیستم مقیاس‌پذیر", en: "Design Systems Shipped" },
      },
      {
        value: "75+",
        label: { fa: "کامپوننت دسترس‌پذیر (WCAG)", en: "Accessible UI Components" },
      },
    ],
    socials: [
      { name: "GitHub", url: "https://github.com/alijobs", handle: "@alijobs" },
      { name: "Figma Community", url: "https://figma.com/@alijobs", handle: "@alijobs" },
      { name: "LinkedIn", url: "https://linkedin.com/in/alijobs", handle: "in/alijobs" },
      { name: "X / Twitter", url: "https://x.com/alijobs", handle: "@alijobs" },
    ],
  },

  projects: [
    {
      id: "parsa-design-system",
      image: "/images/projects/parsa-design-system.jpg",
      category: "design-system",
      featured: true,
      year: "2026",
      title: {
        fa: "دیزاین سیستم دوزبانه پارسا (Parsa DS)",
        en: "Parsa Bilingual Design System",
      },
      summary: {
        fa: "معماری سیستم طراحی و کتابخانه کامپوننت React/TypeScript با ۷۵+ المان و پشتیبانی بومی RTL/LTR.",
        en: "Bilingual React & TypeScript component library with 75+ accessible primitives and native RTL/LTR parity.",
      },
      description: {
        fa: "ساخت و راهبری کامل دیزاین سیستم سازمانی برای ۳ محصول وب و موبایل؛ از ساختار توکن‌های سه‌لایه در Figma تا پکیج npm نسخه شده و مستندات زنده Storybook.",
        en: "Architected and shipped an organization-wide design system powering 3 core products—from 3-tier Figma Variables to versioned React packages and Storybook docs.",
      },
      role: { fa: "مهندس ارشد دیزاین سیستم", en: "Lead Design System Engineer" },
      duration: { fa: "۶ ماه", en: "6 Months" },
      team: { fa: "۴ طراح، ۱۸ مهندس فرانت‌اند", en: "4 Designers, 18 Engineers" },
      metrics: [
        { value: "75+", label: { fa: "کامپوننت تست‌شده", en: "Production Primitives" } },
        { value: "-45%", label: { fa: "کاهش زمان Handoff", en: "Faster UI Delivery" } },
        { value: "100%", label: { fa: "کنتراست WCAG AA", en: "WCAG AA Compliance" } },
      ],
      caseStudy: {
        problem: {
          fa: "سه تیم محصول از کدهای پراکنده و رنگ‌های سخت‌کدشده استفاده می‌کردند که باعث ناهماهنگی در حالت RTL، باگ‌های تم تاریک و دوباره کاری مداوم بین طراحان و توسعه‌دهندگان می‌شد.",
          en: "Three product squads maintained duplicated UI components with hardcoded colors and physical CSS margins, causing RTL regressions, broken dark mode contrast, and slow handoffs.",
        },
        approach: {
          fa: "ابتدا یک ممیزی جامع از ۵۲ صفحه محصول انجام دادیم و کامپوننت‌های پایه را بر اساس Radix Primitives با API یکپارچه، ویژگی‌های منطقی CSS و قراردادهای نام‌گذاری مشترک بازنویسی کردیم.",
          en: "Started with a UI inventory across 52 product screens, then standardized composable primitives over Radix UI using logical CSS properties and strict TypeScript prop contracts.",
        },
        architecture: {
          fa: "توکن‌های طراحی در ۳ لایه (Primitive، Semantic، Component) تعریف و از طریق Style Dictionary به CSS Variables و Preset تیلویند تبدیل شدند.",
          en: "Structured tokens across Primitive, Semantic, and Component layers, compiled via Style Dictionary into CSS custom properties and a shared Tailwind preset.",
        },
        steps: [
          {
            title: { fa: "۱. ممیزی بصری و استانداردسازی توکن‌ها", en: "1. UI Audit & Token Taxonomy" },
            detail: {
              fa: "حذف ۴۲ رنگ تکراری و تثبیت پالت معنایی با پشتیبانی خودکار تم روشن و تاریک.",
              en: "Consolidated 42 redundant hex values into 18 semantic surface and ink tokens.",
            },
          },
          {
            title: { fa: "۲. مهندسی کامپوننت‌های RTL-First", en: "2. RTL-First Component Primitives" },
            detail: {
              fa: "پیاده‌سازی کامل ناوبری صفحه‌کلید، Focus Ring و چیدمان آینه‌ای برای فارسی و انگلیسی.",
              en: "Built full keyboard navigation, focus management, and mirrored layout behavior.",
            },
          },
          {
            title: { fa: "۳. انتشار خودکار و مستندات Storybook", en: "3. Versioning & Storybook Governance" },
            detail: {
              fa: "انتشار پکیج با Changesets و بررسی خودکار دسترسی‌پذیری در هر Pull Request.",
              en: "Automated npm releases with Changesets and axe-core checks on every PR.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "کاهش ۴۵ درصدی زمان طراحی تا پیاده‌سازی (Handoff) در اسپرینت‌های محصول",
          "پوشش کامل کنتراست استاندارد WCAG 2.2 AA در هر دو تم روشن و تاریک",
          "تعریف ۳ لایه توکن (Primitive، Semantic، Component) با خروجی خودکار CSS",
        ],
        en: [
          "Cut design-to-engineering handoff cycle time by 45% across product squads",
          "100% WCAG 2.2 AA contrast compliance across adaptive light and dark modes",
          "3-tier token taxonomy (Primitive, Semantic, Component) synced directly to CSS",
        ],
      },
      tech: ["React", "TypeScript", "Figma Variables", "Style Dictionary", "Storybook"],
      specsUrl: "https://figma.com/@alijobs",
      liveUrl: "https://parsa-ds-showcase.vercel.app",
    },
    {
      id: "raya-fintech-workspace",
      image: "/images/projects/raya-fintech-workspace.jpg",
      category: "product-ux",
      featured: true,
      year: "2025",
      title: {
        fa: "سیستم رابط و بازطراحی پنل مالی رایا",
        en: "Raya Fintech Workspace & Data Grid",
      },
      summary: {
        fa: "معماری مجدد جریان تایید پرداخت‌های سازمانی و ساخت سیستم جداول مالی پرتراکم.",
        en: "Enterprise treasury UX overhaul paired with a high-density virtualized financial grid system.",
      },
      description: {
        fa: "ترکیب پژوهش کاربری با مهندسی رابط کاربری؛ طراحی و پیاده‌سازی سیستم جداول، فیلترهای ترکیبی و جریان تایید دسته‌ای برای مدیران مالی سازمان‌ها.",
        en: "Combined contextual user research with frontend UI engineering to deliver virtualized financial tables, keyboard command flows, and batch payment approvals.",
      },
      role: { fa: "مهندس دیزاین سیستم و طراح UX", en: "Design System & UI Engineer" },
      duration: { fa: "۴ ماه", en: "4 Months" },
      team: { fa: "۲ طراح، ۶ مهندس محصول", en: "2 Designers, 6 Engineers" },
      metrics: [
        { value: "-38%", label: { fa: "زمان تایید تراکنش", en: "Approval Time" } },
        { value: "87", label: { fa: "امتیاز رضایت (SUS)", en: "SUS Score" } },
        { value: "60fps", label: { fa: "اسکرول ۵۰ هزار رکورد", en: "50k-Row Virtual Scroll" } },
      ],
      caseStudy: {
        problem: {
          fa: "جداول مالی فعلی هنگام بارگذاری بیش از ۲۰۰۰ تراکنش کند می‌شدند و مدیران مالی برای تایید پرداخت‌های گروهی مجبور به جابجایی بین ۵ صفحه مجزا بودند.",
          en: "Legacy treasury tables stalled past 2,000 rows, forcing finance leads to switch across 5 fragmented views to reconcile and approve batch payouts.",
        },
        approach: {
          fa: "پس از ۱۶ مصاحبه میدانی، جریان تایید در یک پنل کشویی متمرکز ادغام شد و یک الگوی جدول استاندارد با اعداد هم‌عرض (`tabular-nums`) طراحی گردید.",
          en: "After 16 interviews with treasury managers, consolidated approvals into a split inspection drawer and built a token-driven dense table pattern.",
        },
        architecture: {
          fa: "ساخت کامپوننت‌های جدول روی TanStack Table و Virtualizer همراه با میانبرهای صفحه‌کلید (`J/K`, `Enter`) و تم پرکنتراست برای خوانایی ارقام.",
          en: "Engineered table primitives on TanStack Table & Virtual with keyboard navigation (`J/K`, `Enter`) and high-contrast tabular numeral tokens.",
        },
        steps: [
          {
            title: { fa: "۱. کشف گلوگاه‌های کاربر در محیط واقعی", en: "1. Contextual Inquiry & Workflow Mapping" },
            detail: {
              fa: "مشاهده ۱۶ جلسه کاری واقعی و کاهش مراحل تایید از ۷ کلیک به ۲ مرحله.",
              en: "Shadowed 16 live reconciliation sessions, cutting payout approval steps from 7 clicks to 2.",
            },
          },
          {
            title: { fa: "۲. طراحی توکن‌های تراکم (Density Tokens)", en: "2. Density & Tabular Token Scale" },
            detail: {
              fa: "تعریف حالت‌های Compact و Comfortable برای تطبیق با مانیتورهای عریض مالی.",
              en: "Created Compact and Comfortable density modes tailored to financial monitors.",
            },
          },
          {
            title: { fa: "۳. پیاده‌سازی جدول مجازی‌سازی‌شده", en: "3. Virtualized Grid Engineering" },
            detail: {
              fa: "رندر روان ۵۰ هزار ردیف بدون افت فریم و پشتیبانی کامل از کپی و جستجوی سریع.",
              en: "Delivered 60fps scrolling over 50k transactions with instant command filtering.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "کاهش ۳۸ درصدی زمان انجام فرآیند تایید پرداخت‌های دسته‌ای",
          "افزایش امتیاز رضایت کاربران (SUS) از ۶۴ به ۸۷ در تست کاربردپذیری",
          "طراحی جدول‌های پرتراکم با تایپوگرافی خوانا و حالت تمرکز",
        ],
        en: [
          "Reduced batch payment approval completion time by 38%",
          "Improved System Usability Scale (SUS) score from 64 to 87 in usability testing",
          "Crafted high-density financial tables with tabular numerals and focus modes",
        ],
      },
      tech: ["TanStack Table", "React", "TypeScript", "UX Research", "Figma"],
      specsUrl: "https://figma.com/@alijobs",
      liveUrl: "https://raya-ux-case.vercel.app",
    },
    {
      id: "tokenbridge-pipeline",
      image: "/images/projects/tokenbridge-pipeline.jpg",
      category: "tooling",
      featured: true,
      year: "2025",
      title: {
        fa: "خط‌لوله همگام‌سازی توکن‌های TokenBridge",
        en: "TokenBridge Figma-to-Code Pipeline",
      },
      summary: {
        fa: "ابزار و پلاگین DesignOps برای تبدیل خودکار Figma Variables به PR کدهای CSS و Tailwind.",
        en: "Automated DesignOps pipeline syncing Figma Variables directly into versioned CSS & Tailwind PRs.",
      },
      description: {
        fa: "اتصال مستقیم کتابخانه Figma به مخزن GitHub؛ هر تغییر تاییدشده در رنگ، سایه یا تایپوگرافی به‌صورت خودکار به توکن‌های JSON، متغیرهای CSS و Changelog تبدیل می‌شود.",
        en: "Connected Figma libraries directly to GitHub CI so every approved variable update automatically generates CSS variables, Tailwind presets, and visual diff PRs.",
      },
      role: { fa: "معمار و توسعه‌دهنده اصلی", en: "Creator & Systems Engineer" },
      duration: { fa: "۳ ماه", en: "3 Months" },
      team: { fa: "تیم DesignOps (۲ نفر)", en: "2-person DesignOps Team" },
      metrics: [
        { value: "0", label: { fa: "مغایرت توکن در تولید", en: "Token Drift Incidents" } },
        { value: "3m", label: { fa: "زمان انتشار تغییرات", en: "Figma-to-PR Time" } },
        { value: "420+", label: { fa: "توکن همگام‌شده", en: "Managed Tokens" } },
      ],
      caseStudy: {
        problem: {
          fa: "تغییرات رنگ و فاصله‌گذاری در Figma هفته‌ها طول می‌کشید تا دستی در کدها به‌روزرسانی شود و اغلب اختلاف ظریفی بین محیط طراحی و تولید وجود داشت.",
          en: "Manual color and spacing updates took weeks to propagate from Figma to frontend repos, introducing subtle visual inconsistencies across releases.",
        },
        approach: {
          fa: "طراحی یک گردش‌کار تک‌کلیکی درون Figma که ساختار استاندارد W3C Design Tokens را استخراج و از طریق GitHub Action تبدیل به کد آماده ادغام می‌کند.",
          en: "Built a one-click Figma trigger exporting W3C-compliant JSON tokens into a GitHub Action that builds, validates, and opens a reviewable pull request.",
        },
        architecture: {
          fa: "موتور تبدیل بر پایه Style Dictionary v4، اعتبارسنجی خودکار نسبت کنتراست WCAG روی جفت‌های رنگی و تولید خروجی ESM + CSS.",
          en: "Powered by Style Dictionary v4 with automated WCAG contrast assertions on every semantic foreground/background pair before PR creation.",
        },
        steps: [
          {
            title: { fa: "۱. نگاشت ساختار Figma Variables به W3C JSON", en: "1. W3C Token Schema Mapping" },
            detail: {
              fa: "پشتیبانی کامل از Modeهای روشن، تاریک و برندهای متعدد بدون تکرار کلیدها.",
              en: "Mapped Light, Dark, and Brand variable modes cleanly to canonical JSON.",
            },
          },
          {
            title: { fa: "۲. گیت خودکار کنتراست در CI", en: "2. Automated Contrast Gate in CI" },
            detail: {
              fa: "جلوگیری از ادغام توکن‌هایی که کنتراست متن و پس‌زمینه آن‌ها کمتر از ۴.۵:۱ باشد.",
              en: "Blocked token PRs whenever text/surface contrast dropped below 4.5:1.",
            },
          },
          {
            title: { fa: "۳. تولید Changelog خوانا برای تیم محصول", en: "3. Human-Readable Diff Reports" },
            detail: {
              fa: "نمایش پیش‌نمایش رنگی تغییرات توکن‌ها مستقیماً داخل کامنت Pull Request.",
              en: "Rendered inline color swatch diffs directly inside GitHub PR comments.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "حذف ۱۰۰ درصدی مغایرت رنگ‌ها و سایزهای تایپوگرافی بین Figma و محیط تولید",
          "پشتیبانی از نگاشت خودکار حالت روشن و تاریک",
          "مستندسازی خودکار تغییرات توکن برای تیم‌های طراحی و فرانت‌اند",
        ],
        en: [
          "Eliminated visual token drift between Figma libraries and production builds",
          "Automated dark/light semantic mode mapping",
          "Generated human-readable token changelogs for designers and engineers",
        ],
      },
      tech: ["Style Dictionary", "Figma API", "TypeScript", "GitHub Actions", "Tailwind"],
      specsUrl: "https://github.com/alijobs/tokenbridge",
      liveUrl: "https://tokenbridge-docs.vercel.app",
    },
    {
      id: "novacare-ui-kit",
      image: "/images/projects/novacare-ui-kit.jpg",
      category: "design-system",
      featured: true,
      year: "2025",
      title: {
        fa: "کیت رابط کاربری سلامت نواکر (NovaCare UI)",
        en: "NovaCare Accessible Health UI Kit",
      },
      summary: {
        fa: "دیزاین سیستم موبایل‌محور و پرخوانایی برای بیماران و پزشکان با استاندارد کنتراست WCAG AAA.",
        en: "Accessible healthcare design system engineered for high readability, calm forms, and telehealth flows.",
      },
      description: {
        fa: "طراحی و مهندسی کامپوننت‌های فرم، تقویم نوبت‌دهی و پرونده پزشکی دیجیتال با تمرکز بر کاربران کم‌بینا، تایپوگرافی خوانا و تجربه آرامش‌بخش موبایل.",
        en: "Engineered accessible form controls, appointment pickers, and patient records prioritized for low-vision readability and stress-free mobile interactions.",
      },
      role: { fa: "مهندس دیزاین سیستم", en: "Design System Engineer" },
      duration: { fa: "۴ ماه", en: "4 Months" },
      team: { fa: "۳ طراح، ۸ مهندس وب و موبایل", en: "3 Designers, 8 Engineers" },
      metrics: [
        { value: "+29%", label: { fa: "تکمیل نوبت‌دهی اول", en: "First-Visit Booking" } },
        { value: "AAA", label: { fa: "استاندارد خوانایی متن", en: "Text Contrast Tier" } },
        { value: "24", label: { fa: "جلسه تست کاربری", en: "Usability Sessions" } },
      ],
      caseStudy: {
        problem: {
          fa: "فرم‌های طولانی نوبت‌دهی و فونت‌های کوچک باعث رها شدن فرآیند رزرو توسط کاربران مسن‌تر و افزایش تماس‌های پشتیبانی می‌شد.",
          en: "Dense medical forms and low-contrast labels caused high drop-off rates among older patients and overwhelmed phone support.",
        },
        approach: {
          fa: "بازطراحی توکن‌های تایپوگرافی با حداقل اندازه ۱۶ پیکسل برای بدنه، افزایش نواحی لمسی به ۴۸ پیکسل و اعتبارسنجی لحظه‌ای با پیام‌های خطای انسانی.",
          en: "Established a 16px minimum body scale, 48px touch targets, and forgiving inline validation with screen-reader live regions.",
        },
        architecture: {
          fa: "پکیج کامپوننت‌های مستقل فرم و تقویم با پشتیبانی کامل از تقویم جلالی/میلادی و راهنمای صوتی ARIA.",
          en: "Built calendar and multi-step form primitives supporting both Jalali and Gregorian locales with complete ARIA live-region announcements.",
        },
        steps: [
          {
            title: { fa: "۱. تست کاربردپذیری با ۲۴ کاربر واقعی", en: "1. Inclusive Usability Testing (n=24)" },
            detail: {
              fa: "شناسایی نقاط اصطکاک در انتخاب زمان پزشک و بازطراحی کارت‌های زمانی.",
              en: "Observed 24 patients across age groups to simplify slot selection and step indicators.",
            },
          },
          {
            title: { fa: "۲. استانداردسازی کامپوننت‌های فرم", en: "2. Accessible Form Primitives" },
            detail: {
              fa: "پیاده‌سازی Labelهای شفاف، حالت خطای پرکنتراست و ناوبری صفحه‌کلید.",
              en: "Built clear labels, high-contrast error states, and zero-trap keyboard navigation.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "افزایش ۲۹ درصدی نرخ تکمیل رزرو نوبت در اولین بازدید",
          "انجام تست کاربردپذیری با ۲۴ کاربر در بازه‌های سنی مختلف",
          "رعایت سطح کنتراست WCAG AAA در تمام فرم‌ها و متون حیاتی",
        ],
        en: [
          "Boosted first-visit appointment booking completion rate by 29%",
          "Validated across 24 moderated usability sessions spanning diverse age groups",
          "Achieved WCAG AAA contrast across critical medical forms and labels",
        ],
      },
      tech: ["React", "Radix UI", "WCAG AAA", "Jalali Calendar", "Figma"],
      specsUrl: "https://figma.com/@alijobs",
      liveUrl: "https://novacare-case.vercel.app",
    },
    {
      id: "sepehr-multi-brand-tokens",
      image: "/images/projects/sepehr-multi-brand-tokens.jpg",
      category: "design-system",
      featured: false,
      year: "2024",
      title: {
        fa: "معماری توکن‌های چندبرندی سپهر (Multi-Brand)",
        en: "Sepehr Multi-Brand Token Architecture",
      },
      summary: {
        fa: "پشتیبانی از ۴ برند مجزا و ۲ تم روشن/تاریک روی یک هسته مشترک React بدون تکرار کد.",
        en: "Single React component core powering 4 distinct fintech brands via runtime CSS token themes.",
      },
      description: {
        fa: "مهندسی لایه تمینگ چندبرندی برای گروه مالی سپهر که به ۴ زیرمجموعه اجازه می‌دهد با یک پکیج UI واحد، هویت رنگی، گردی گوشه‌ها و تایپوگرافی اختصاصی داشته باشند.",
        en: "Engineered a multi-brand theming layer enabling 4 financial subsidiaries to share one UI package while preserving distinct color, radius, and type identities.",
      },
      role: { fa: "مهندس دیزاین سیستم", en: "Design System Engineer" },
      duration: { fa: "۵ ماه", en: "5 Months" },
      team: { fa: "۳ طراح، ۱۲ مهندس", en: "3 Designers, 12 Engineers" },
      metrics: [
        { value: "4", label: { fa: "برند روی یک هسته", en: "Brands on 1 Core" } },
        { value: "-60%", label: { fa: "کاهش کد تکراری UI", en: "Less Duplicate UI Code" } },
        { value: "12KB", label: { fa: "حجم فایل تم CSS", en: "Theme CSS Footprint" } },
      ],
      caseStudy: {
        problem: {
          fa: "پس از خرید ۲ استارتاپ جدید، تیم‌ها ۴ فورک مختلف از کامپوننت‌ها نگهداری می‌کردند و هر باگ امنیتی یا باگ UX باید ۴ بار رفع می‌شد.",
          en: "Following two acquisitions, squads maintained 4 forked component repos where every accessibility or UX fix had to be patched four times.",
        },
        approach: {
          fa: "جداسازی کامل ساختار رفتاری کامپوننت از ظاهر بصری با استفاده از لایه توکن‌های برند (`data-brand`) و تست رگرسیون روی هر ۴ برند.",
          en: "Decoupled behavioral primitives from visual styling using `[data-brand]` CSS variable scopes and automated cross-brand visual checks.",
        },
        architecture: {
          fa: "تعریف توکن‌های ساختاری (`--radius-control`, `--shadow-card`, `--accent-primary`) که در زمان بیلد برای هر برند بسته‌بندی و در مرورگر با صفر محاسبه JS تعویض می‌شوند.",
          en: "Compiled structural tokens (`--radius-control`, `--accent-primary`) per brand into tiny CSS layers with zero runtime JS overhead.",
        },
        steps: [
          {
            title: { fa: "۱. استخراج متغیرهای مشترک بین ۴ برند", en: "1. Cross-Brand Token Matrix" },
            detail: {
              fa: "تعیین توکن‌های ثابت ساختاری و توکن‌های متغیر هویتی در Figma Variables.",
              en: "Separated invariant layout tokens from brand-specific personality tokens.",
            },
          },
          {
            title: { fa: "۲. یکپارچه‌سازی هسته کامپوننت", en: "2. Unified Package Migration" },
            detail: {
              fa: "مهاجرت تدریجی ۴ محصول به پکیج واحد در مدت ۸ هفته بدون توقف توسعه.",
              en: "Migrated all 4 products onto one shared package over 8 weeks with zero downtime.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "حذف ۴ مخزن موازی UI و تجمیع در یک پکیج استاندارد",
          "تعویض آنی تم برند و تم تاریک/روشن بدون رندر مجدد جاوااسکریپت",
          "کاهش ۶۰ درصدی هزینه نگهداری کامپوننت‌ها",
        ],
        en: [
          "Consolidated 4 forked UI repositories into a single versioned package",
          "Zero-JS instant runtime switching across 4 brands and dark/light modes",
          "Reduced ongoing UI maintenance overhead by 60%",
        ],
      },
      tech: ["CSS Variables", "React", "TypeScript", "Figma Modes", "Tailwind"],
      specsUrl: "https://figma.com/@alijobs",
      liveUrl: "https://sepehr-tokens-demo.vercel.app",
    },
    {
      id: "a11y-lens-devtools",
      image: "/images/projects/a11y-lens-devtools.jpg",
      category: "tooling",
      featured: false,
      year: "2024",
      title: {
        fa: "ابزار ممیزی دسترس‌پذیری A11yLens",
        en: "A11yLens Accessibility & RTL Inspector",
      },
      summary: {
        fa: "افزونه Storybook و DevTools برای کشف خطاهای کنتراست، تله‌های کیبورد و باگ‌های RTL.",
        en: "Storybook addon & browser inspector catching contrast failures, focus traps, and RTL layout bugs.",
      },
      description: {
        fa: "یک ابزار توسعه داخلی برای مهندسان دیزاین سیستم که هم‌زمان با طراحی و کدنویسی، وضعیت Focus Order، برچسب‌های ARIA و آینه‌سازی RTL را روی کامپوننت‌ها بررسی می‌کند.",
        en: "An internal developer tool inspecting live Focus Order, ARIA semantics, contrast ratios, and RTL mirroring directly inside Storybook and browser previews.",
      },
      role: { fa: "طراح و مهندس ابزار", en: "Tooling & Systems Engineer" },
      duration: { fa: "۲ ماه", en: "2 Months" },
      team: { fa: "پروژه متن‌باز / داخلی", en: "Open-Source / Internal" },
      metrics: [
        { value: "140+", label: { fa: "باگ کشف‌شده پیش از انتشار", en: "Bugs Caught Pre-Release" } },
        { value: "<2s", label: { fa: "زمان اسکن هر صفحه", en: "Scan Speed per View" } },
        { value: "RTL+A11y", label: { fa: "بررسی هم‌زمان دوگانه", en: "Dual-Check Engine" } },
      ],
      caseStudy: {
        problem: {
          fa: "ابزارهای عمومی دسترس‌پذیری مشکلات خاص راست‌به‌چپ (مثل آیکون‌های جهت‌دار آینه‌نشده یا حاشیه‌های فیزیکی `ml-*`) را تشخیص نمی‌دادند.",
          en: "Off-the-shelf accessibility linters missed RTL-specific defects such as unmirrored directional icons and hardcoded physical margins.",
        },
        approach: {
          fa: "ترکیب موتور استاندارد `axe-core` با قوانین اختصاصی بررسی جهت سند (`dir=rtl/ltr`) و رسم بصری مسیر Tab در صفحه.",
          en: "Extended `axe-core` with custom DOM checks for logical CSS spacing and interactive Tab-order overlay visualizations.",
        },
        architecture: {
          fa: "افزونه سبک TypeScript قابل اجرا هم به عنوان پنل Storybook و هم به عنوان ماژول CI در Playwright.",
          en: "Lightweight TypeScript package running both as a Storybook panel addon and a headless Playwright CI reporter.",
        },
        steps: [
          {
            title: { fa: "۱. رسم مسیر Tab Order روی کامپوننت", en: "1. Visual Tab-Order Overlay" },
            detail: {
              fa: "نمایش شماره‌گذاری شده ترتیب حرکت با کلید Tab برای طراحان و QA.",
              en: "Rendered numbered keyboard focus paths directly over interactive prototypes.",
            },
          },
          {
            title: { fa: "۲. تشخیص خودکار کلاس‌های فیزیکی", en: "2. Physical Direction Linter" },
            detail: {
              fa: "هشدار خودکار هنگام استفاده از `left/right` به جای `start/end` در کامپوننت‌های دوزبانه.",
              en: "Flagged non-logical directional spacing in bilingual component stories.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "کشف بیش از ۱۴۰ خطای دسترس‌پذیری و چیدمان RTL پیش از ادغام کد",
          "افزایش آگاهی تیم مهندسی با نمایش بصری ترتیب Tab روی صفحه",
          "اجرای خودکار در پایپ‌لاین تست Storybook",
        ],
        en: [
          "Caught 140+ accessibility and RTL layout regressions before production merge",
          "Visualized keyboard focus paths directly inside Storybook stories",
          "Integrated seamlessly into existing Playwright CI checks",
        ],
      },
      tech: ["TypeScript", "axe-core", "Storybook Addon", "Playwright", "DOM API"],
      specsUrl: "https://github.com/alijobs/a11ylens",
      liveUrl: "https://a11ylens-demo.vercel.app",
    },
    {
      id: "kian-data-viz-system",
      image: "/images/projects/kian-data-viz-system.jpg",
      category: "design-system",
      featured: false,
      year: "2024",
      title: {
        fa: "سیستم مصورسازی داده کیان (Kian Charts)",
        en: "Kian Accessible Data-Viz System",
      },
      summary: {
        fa: "مجموعه نمودارهای واکنش‌گرا با پالت رنگی دوستدار کوررنگی و جدول جایگزین برای صفحه‌خوان‌ها.",
        en: "Responsive SVG/Canvas chart primitives with colorblind-safe token palettes and screen-reader fallback tables.",
      },
      description: {
        fa: "طراحی و پیاده‌سازی سیستم نمودارهای تحلیلی (خطی، میله‌ای، دونات و Sparkline) هماهنگ با توکن‌های تم تاریک و روشن و پشتیبانی کامل از اعداد فارسی و انگلیسی.",
        en: "Designed and engineered an analytical charting library (line, bar, donut, sparkline) wired to dark/light semantic tokens with full keyboard tooltip inspection.",
      },
      role: { fa: "مهندس دیزاین سیستم", en: "Design System Engineer" },
      duration: { fa: "۳ ماه", en: "3 Months" },
      team: { fa: "۲ طراح، ۴ مهندس داده و فرانت‌اند", en: "2 Designers, 4 Engineers" },
      metrics: [
        { value: "12", label: { fa: "نوع نمودار استاندارد", en: "Chart Primitives" } },
        { value: "100%", label: { fa: "پالت ایمن کوررنگی", en: "Colorblind-Safe" } },
        { value: "RTL", label: { fa: "محور و Tooltip بومی", en: "Native RTL Axes" } },
      ],
      caseStudy: {
        problem: {
          fa: "نمودارهای مختلف در محصول هرکدام رنگ‌ها، Tooltip و فرمت تاریخ متفاوتی داشتند و در تم تاریک یا برای کاربران دچار کوررنگی قابل تفکیک نبودند.",
          en: "Product charts used inconsistent third-party palettes, broken RTL tooltips, and indistinguishable series colors in dark mode.",
        },
        approach: {
          fa: "طراحی یک پالت رنگی ۸گانه تست‌شده در شبیه‌سازهای کوررنگی همراه با الگوی بافت (Pattern) و جدول داده مخفی برای صفحه‌خوان‌ها.",
          en: "Curated an 8-color categorical token scale tested under deuteranopia/protanopia simulation with optional SVG stroke patterns.",
        },
        architecture: {
          fa: "رندر هیبریدی SVG روی لایه داده‌های منطقی، Tooltip شناور منطبق با مرزهای RTL/LTR و دسترسی کامل با کلیدهای جهت‌نما.",
          en: "Built composable React SVG chart wrappers with boundary-aware RTL/LTR tooltips and arrow-key data point scrubbing.",
        },
        steps: [
          {
            title: { fa: "۱. مهندسی توکن‌های رنگی نمودار", en: "1. Categorical & Sequential Chart Tokens" },
            detail: {
              fa: "تست تمام ترکیب‌ها در هر دو پس‌زمینه سفید و مشکی برای حفظ تفکیک بصری.",
              en: "Validated perceptual contrast of every data series across light and dark surfaces.",
            },
          },
          {
            title: { fa: "۲. استانداردسازی Tooltip و محورهای RTL", en: "2. Unified Tooltip & Axis Formatting" },
            detail: {
              fa: "پشتیبانی بومی از اعداد فارسی، واحدهای پولی و چیدمان راست‌به‌چپ محورها.",
              en: "Unified Intl number formatting and clean RTL/LTR axis alignment.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "یکپارچه‌سازی ۱۲ نوع نمودار در تمام داشبوردهای محصول",
          "پیاده‌سازی ناوبری صفحه‌کلید روی نقاط نمودار",
          "تطبیق خودکار پالت نمودار با تغییر تم روشن و تاریک",
        ],
        en: [
          "Standardized 12 analytical chart patterns across all product dashboards",
          "Added keyboard arrow-key scrubbing and screen-reader data summaries",
          "Seamless automatic palette adaptation across light and dark modes",
        ],
      },
      tech: ["React", "SVG", "TypeScript", "Design Tokens", "A11y"],
      specsUrl: "https://figma.com/@alijobs",
      liveUrl: "https://kian-charts-demo.vercel.app",
    },
    {
      id: "ava-commerce-checkout",
      image: "/images/projects/ava-commerce-checkout.jpg",
      category: "product-ux",
      featured: false,
      year: "2024",
      title: {
        fa: "بازطراحی جریان پرداخت و سبد خرید آوا",
        en: "Ava Modular Checkout & Flow Architecture",
      },
      summary: {
        fa: "معماری مجدد سیستم فرم‌های آدرس، زمان ارسال و پرداخت با افزایش ۲۴ درصدی نرخ تبدیل موبایل.",
        en: "Modular checkout state machine & responsive UI flow that lifted mobile conversion by 24%.",
      },
      description: {
        fa: "بازطراحی و پیاده‌سازی کامپوننت‌های ماژولار فرآیند خرید آنلاین؛ کاهش مراحل غیرضروری، ذخیره هوشمند وضعیت فرم و بهینه‌سازی برای صفحه کلید موبایل.",
        en: "Redesigned and engineered modular checkout steps—eliminating redundant fields, persisting state gracefully, and optimizing mobile input ergonomics.",
      },
      role: { fa: "مهندس رابط کاربری و طراح محصول", en: "UI Engineer & Product Designer" },
      duration: { fa: "۳ ماه", en: "3 Months" },
      team: { fa: "۲ طراح، ۵ مهندس", en: "2 Designers, 5 Engineers" },
      metrics: [
        { value: "+24%", label: { fa: "نرخ تبدیل موبایل", en: "Mobile Conversion" } },
        { value: "-42%", label: { fa: "خطای فرم آدرس", en: "Form Errors" } },
        { value: "3", label: { fa: "گام شفاف خرید", en: "Streamlined Steps" } },
      ],
      caseStudy: {
        problem: {
          fa: "نرخ ریزش کاربران در مرحله وارد کردن آدرس و انتخاب درگاه پرداخت در موبایل بسیار بالا بود.",
          en: "Mobile shoppers abandoned checkout at high rates during address entry and shipping slot selection.",
        },
        approach: {
          fa: "تبدیل فرم ۵ صفحه‌ای به یک آکاردئون ۳ مرحله‌ای شفاف با خلاصه زنده سبد خرید و تکمیل خودکار کد پستی.",
          en: "Collapsed 5 fragmented screens into a clear 3-step progressive disclosure flow with persistent order summary.",
        },
        architecture: {
          fa: "استفاده از ماشین وضعیت (State Machine) قابل پیش‌بینی و کامپوننت‌های فرم دیزاین سیستم با اعتبارسنجی آنی.",
          en: "Powered by a deterministic step state machine and shared design-system form primitives.",
        },
        steps: [
          {
            title: { fa: "۱. تحلیل قیف ریزش و ضبط جلسات", en: "1. Funnel & Drop-off Analysis" },
            detail: {
              fa: "شناسایی فیلدهای پراصطکاک و حذف ۴ ورودی غیرضروری در مرحله نخست.",
              en: "Identified top friction fields and removed 4 redundant inputs from step one.",
            },
          },
          {
            title: { fa: "۲. پروتوتایپ و تست A/B روی موبایل", en: "2. Mobile Prototype & A/B Rollout" },
            detail: {
              fa: "افزایش ۲۴ درصدی تکمیل پرداخت در تست A/B چهارهفته‌ای.",
              en: "Validated a +24% checkout completion lift across a 4-week A/B experiment.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "افزایش ۲۴ درصدی نرخ تبدیل خرید در موبایل",
          "کاهش ۴۲ درصدی خطاهای اعتبارسنجی فرم آدرس",
          "ارائه پکیج کامپوننت‌های Checkout قابل استفاده مجدد",
        ],
        en: [
          "Increased mobile checkout conversion rate by 24%",
          "Cut address form validation errors by 42%",
          "Delivered reusable checkout step primitives for future storefronts",
        ],
      },
      tech: ["React", "TypeScript", "State Machines", "Mobile UX", "Tailwind CSS"],
      specsUrl: "https://figma.com/@alijobs",
      liveUrl: "https://ava-checkout-demo.vercel.app",
    },
    {
      id: "storyguard-visual-ci",
      image: "/images/projects/storyguard-visual-ci.jpg",
      category: "tooling",
      featured: false,
      year: "2023",
      title: {
        fa: "سیستم تست رگرسیون بصری StoryGuard",
        en: "StoryGuard Visual Regression Runner",
      },
      summary: {
        fa: "موتور تست اسنپ‌شات خودکار برای مقایسه تمام کامپوننت‌ها در ماتریس RTL/LTR و Dark/Light.",
        en: "Self-hosted Playwright snapshot runner testing every Storybook component across RTL/LTR & Light/Dark.",
      },
      description: {
        fa: "راه‌اندازی زیرساخت تست بصری درون‌سازمانی بدون نیاز به سرویس‌های گران‌قیمت ابری؛ مقایسه پیکسل‌به‌پیکسل بیش از ۲۵۰ حالت کامپوننت پیش از هر انتشار.",
        en: "Built an in-house visual regression runner comparing 250+ component states across Light/Dark and RTL/LTR matrices inside CI before every release.",
      },
      role: { fa: "مهندس دیزاین سیستم", en: "Design System Engineer" },
      duration: { fa: "۲ ماه", en: "2 Months" },
      team: { fa: "تیم زیرساخت فرانت‌اند", en: "Frontend Platform Team" },
      metrics: [
        { value: "250+", label: { fa: "حالت تحت تست بصری", en: "Matrix Snapshots" } },
        { value: "4x", label: { fa: "ترکیب تم و جهت", en: "Theme × Dir Matrix" } },
        { value: "$0", label: { fa: "هزینه سرویس خارجی", en: "External SaaS Cost" } },
      ],
      caseStudy: {
        problem: {
          fa: "تغییرات ظاهری کوچک در یک کامپوننت پایه گاهی باعث شکستن چیدمان کامپوننت‌های دیگر در حالت تاریک یا RTL می‌شد.",
          en: "Small CSS tweaks to foundational primitives occasionally broke downstream layouts in dark mode or RTL views without failing unit tests.",
        },
        approach: {
          fa: "پیاده‌سازی اسکریپت Playwright که مستقیم روی بیلد استاتیک Storybook اجرا می‌شود و تمام Storyها را در ۴ ماتریس (Light/Dark × LTR/RTL) عکس‌برداری می‌کند.",
          en: "Wired a Playwright runner directly against the static Storybook build to capture every story across 4 theme/direction combinations.",
        },
        architecture: {
          fa: "تولید خودکار تصاویر Diff کنار هم در Artifactهای GitHub Actions برای بازبینی سریع توسط طراحان و مهندسان.",
          en: "Generated side-by-side pixel diff reports as CI artifacts so designers and engineers can approve intentional changes quickly.",
        },
        steps: [
          {
            title: { fa: "۱. استخراج خودکار لیست Storyها", en: "1. Story Index Discovery" },
            detail: {
              fa: "خواندن فایل `index.json` خروجی Storybook بدون نیاز به نگهداری لیست دستی تست.",
              en: "Parsed Storybook's `index.json` dynamically so new components are covered automatically.",
            },
          },
          {
            title: { fa: "۲. اجرای موازی در ۴ حالت محیطی", en: "2. 4-Way Parallel Matrix Capture" },
            detail: {
              fa: "اجرای کل ۲۵۰ تست بصری در کمتر از ۹۰ ثانیه در محیط CI.",
              en: "Completed all 250+ visual assertions in under 90 seconds per PR.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "پوشش خودکار ۱۰۰ درصدی کامپوننت‌های جدید بدون نوشتن کد تست اضافی",
          "کشف آنی شکستگی‌های RTL و Dark Mode پیش از انتشار",
          "صرفه‌جویی کامل در هزینه‌های ماهانه تست بصری ابری",
        ],
        en: [
          "Automatic 100% snapshot coverage for every new Storybook story",
          "Instant detection of RTL and Dark Mode visual regressions",
          "Zero recurring third-party SaaS licensing cost",
        ],
      },
      tech: ["Playwright", "Storybook", "TypeScript", "Docker", "GitHub Actions"],
      specsUrl: "https://github.com/alijobs/storyguard",
      liveUrl: "https://storyguard-docs.vercel.app",
    },
    {
      id: "sahand-admin-shell",
      image: "/images/projects/sahand-admin-shell.jpg",
      category: "product-ux",
      featured: false,
      year: "2023",
      title: {
        fa: "چارچوب پنل سازمانی سهند (Sahand Shell)",
        en: "Sahand Enterprise App Shell & Command Bar",
      },
      summary: {
        fa: "پوسته کاربردی کیبورد-محور با Command Palette (`⌘K`) و ناوبری چندسطحی برای ابزارهای داخلی SaaS.",
        en: "Keyboard-first application shell with `⌘K` Command Palette and adaptive sidebar for internal SaaS ops.",
      },
      description: {
        fa: "طراحی و ساخت چارچوب یکپارچه برای ۵ ابزار داخلی سازمانی؛ شامل ناوبری تطبیقی، جستجوی سریع با میانبر صفحه‌کلید و مدیریت حالت‌های خطا و بارگذاری.",
        en: "Designed and engineered a unified application shell across 5 internal SaaS operations tools featuring a `⌘K` command menu and unified loading/empty states.",
      },
      role: { fa: "مهندس رابط کاربری و طراح سیستم", en: "UI Engineer & Systems Designer" },
      duration: { fa: "۳ ماه", en: "3 Months" },
      team: { fa: "تیم ابزارهای داخلی (۵ نفر)", en: "5-person Internal Tools Squad" },
      metrics: [
        { value: "5", label: { fa: "اپلیکیشن یکپارچه", en: "Unified Apps" } },
        { value: "⌘K", label: { fa: "ناوبری فوری کیبورد", en: "Instant Command Menu" } },
        { value: "-50%", label: { fa: "زمان راه‌اندازی پنل جدید", en: "Faster App Bootstrap" } },
      ],
      caseStudy: {
        problem: {
          fa: "پنج پنل عملیاتی شرکت هرکدام منوی کناری، هدر و رفتار ریسپانسیو متفاوتی داشتند که جابجایی کارمندان بین ابزارها را گیج‌کننده می‌کرد.",
          en: "Five internal operations consoles each had different sidebars, breadcrumbs, and breakpoints, slowing down daily operator workflows.",
        },
        approach: {
          fa: "طراحی یک App Shell استاندارد با ناوبری جمع‌شونده، Command Palette جهانی و الگوهای یکسان برای Empty State و خطاها.",
          en: "Created a single responsive App Shell primitive featuring collapsible navigation, a global `⌘K` palette, and standardized empty/error states.",
        },
        architecture: {
          fa: "ارائه پوسته به عنوان کامپوننت ترکیبی (Compound Component) در React با پشتیبانی کامل از URL State و RTL/LTR.",
          en: "Shipped as composable React compound components with URL-synced drawer state and full RTL/LTR support.",
        },
        steps: [
          {
            title: { fa: "۱. استانداردسازی ناوبری و میانبرها", en: "1. Navigation & Shortcut System" },
            detail: {
              fa: "افزودن جستجوی دستوری `⌘K` برای دسترسی مستقیم اپراتورها به هر صفحه در کمتر از ۱ ثانیه.",
              en: "Added a global `⌘K` command palette letting operators jump to any view in under 1 second.",
            },
          },
          {
            title: { fa: "۲. الگوی یکپارچه وضعیت‌های سیستم", en: "2. Unified Feedback Patterns" },
            detail: {
              fa: "طراحی کتابخانه Skeleton، Toast و بنرهای خطا با زبان بصری واحد.",
              en: "Standardized Skeletons, Toasts, and inline error banners across all 5 apps.",
            },
          },
        ],
      },
      highlights: {
        fa: [
          "یکپارچه‌سازی ظاهر و رفتار ناوبری در ۵ محصول عملیاتی شرکت",
          "کاهش ۵۰ درصدی زمان راه‌اندازی صفحات و پنل‌های جدید",
          "افزایش سرعت اپراتورها با Command Palette صفحه‌کلید",
        ],
        en: [
          "Unified shell layout and navigation across 5 internal SaaS consoles",
          "Cut scaffolding time for new internal tools by 50%",
          "Accelerated operator navigation with a global `⌘K` command bar",
        ],
      },
      tech: ["React", "TypeScript", "Command Palette", "Tailwind CSS", "Design Systems"],
      specsUrl: "https://figma.com/@alijobs",
      liveUrl: "https://sahand-shell-demo.vercel.app",
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "exp-1",
      role: {
        fa: "مهندس ارشد دیزاین سیستم",
        en: "Senior Design System Engineer",
      },
      company: {
        fa: "استودیو فناوری نوا",
        en: "Nova Tech Studio",
      },
      period: {
        fa: "۱۴۰۲ تا اکنون",
        en: "2023 — Present",
      },
      location: {
        fa: "تهران / ریموت",
        en: "Tehran / Remote",
      },
      points: {
        fa: [
          "معماری و پیاده‌سازی دیزاین سیستم دوزبانه پارسا با بیش از ۷۵ کامپوننت React/TypeScript و توکن‌های معنایی در Figma و کد.",
          "راه‌اندازی خط‌لوله خودکار همگام‌سازی Figma Variables به CSS Custom Properties و Tailwind در ۳ محصول اصلی.",
          "استقرار مستندات زنده Storybook، تست‌های دسترس‌پذیری WCAG 2.2 AA و تست رگرسیون بصری.",
        ],
        en: [
          "Architected and shipped the Parsa bilingual design system (75+ React/TypeScript primitives) synced with Figma Variables.",
          "Built automated Figma-to-code token pipelines outputting CSS custom properties and Tailwind presets across 3 core products.",
          "Established Storybook documentation, automated WCAG 2.2 AA audits, and visual regression testing.",
        ],
      },
      stack: ["React", "TypeScript", "Design Tokens", "Storybook", "Figma"],
    },
    {
      id: "exp-2",
      role: {
        fa: "مهندس دیزاین سیستم و رابط کاربری",
        en: "Design System & UI Engineer",
      },
      company: {
        fa: "پلتفرم مالی سپهر",
        en: "Sepehr Fintech",
      },
      period: {
        fa: "۱۴۰۰ تا ۱۴۰۲",
        en: "2021 — 2023",
      },
      location: {
        fa: "تهران",
        en: "Tehran",
      },
      points: {
        fa: [
          "توسعه کتابخانه کامپوننت‌های مشترک با Radix Primitives و TypeScript و کاهش ۴۰ درصدی زمان تحویل ویژگی‌های فرانت‌اند.",
          "یکپارچه‌سازی تم روشن و تاریک و استانداردسازی تایپوگرافی فارسی/انگلیسی در داشبوردهای مالی.",
        ],
        en: [
          "Built the shared UI component library using Radix Primitives and TypeScript, cutting frontend delivery time by 40%.",
          "Unified light/dark theming and bilingual Persian/English typographic scales across financial dashboards.",
        ],
      },
      stack: ["React", "Radix UI", "Tailwind CSS", "Tokens Studio"],
    },
    {
      id: "exp-3",
      role: {
        fa: "مهندس رابط کاربری و طراح سیستم (فریلنس)",
        en: "UI Engineer & Systems Designer (Freelance)",
      },
      company: {
        fa: "پروژه‌های مستقل",
        en: "Independent Clients",
      },
      period: {
        fa: "۱۳۹۸ تا ۱۴۰۰",
        en: "2019 — 2021",
      },
      location: {
        fa: "ریموت",
        en: "Remote",
      },
      points: {
        fa: [
          "طراحی و پیاده‌سازی بیش از ۱۵ محصول وب، کیت‌های رابط کاربری ماژولار و سیستم‌های استایل مقیاس‌پذیر برای استارتاپ‌ها.",
        ],
        en: [
          "Designed and engineered 15+ responsive web products, modular UI kits, and scalable CSS architectures for startups.",
        ],
      },
      stack: ["TypeScript", "CSS Architecture", "Figma", "Next.js"],
    },
  ] satisfies ExperienceItem[],

  education: [
    {
      id: "edu-1",
      degree: {
        fa: "کارشناسی مهندسی کامپیوتر و طراحی تعامل",
        en: "B.Sc. in Computer Engineering & Interaction Design",
      },
      institution: {
        fa: "دانشگاه تهران",
        en: "University of Tehran",
      },
      period: {
        fa: "۱۳۹۵ تا ۱۳۹۹",
        en: "2016 — 2020",
      },
    },
  ] satisfies EducationItem[],

  skills: [
    {
      id: "design-systems",
      title: { fa: "معماری دیزاین سیستم و توکن‌ها", en: "Design Systems & Tokens" },
      items: [
        { name: "Figma Variables & Component API", level: 96 },
        { name: "Semantic Design Tokens", level: 96 },
        { name: "Bilingual RTL/LTR Foundations", level: 95 },
        { name: "System Governance & Docs", level: 92 },
      ],
    },
    {
      id: "ui-engineering",
      title: { fa: "مهندسی رابط کاربری (Frontend UI)", en: "Frontend UI Engineering" },
      items: [
        { name: "React / TypeScript Primitives", level: 95 },
        { name: "Modern CSS / Tailwind Architecture", level: 96 },
        { name: "Accessibility (WAI-ARIA / WCAG)", level: 92 },
        { name: "Motion & Micro-Interactions", level: 90 },
      ],
    },
    {
      id: "design-ops",
      title: { fa: "ابزارها، تست و DesignOps", en: "Tooling, Testing & DesignOps" },
      items: [
        { name: "Style Dictionary & Tokens Studio", level: 94 },
        { name: "Storybook & Chromatic", level: 91 },
        { name: "Playwright / Visual Regression", level: 86 },
        { name: "CI/CD Package Publishing", level: 88 },
      ],
    },
  ] satisfies SkillGroup[],

  blogPosts: [
    {
      slug: "semantic-design-tokens-bilingual-systems",
      title: {
        fa: "معماری Design Tokenهای معنایی برای محصولات دوزبانه (RTL/LTR)",
        en: "Architecting Semantic Design Tokens for Bilingual (RTL/LTR) Products",
      },
      excerpt: {
        fa: "چگونه ساختار ۳ لایه توکن‌ها به هماهنگی تم تاریک/روشن و تایپوگرافی فارسی و انگلیسی در Figma و کد کمک می‌کند.",
        en: "How a 3-tier token taxonomy keeps light/dark themes and Persian/English typography aligned across Figma and code.",
      },
      date: {
        fa: "۱۵ آذر ۱۴۰۵",
        en: "Dec 6, 2026",
      },
      readTime: {
        fa: "۵ دقیقه مطالعه",
        en: "5 min read",
      },
      tags: ["Design Systems", "Design Tokens", "RTL/LTR", "Figma"],
      sections: [
        {
          heading: {
            fa: "جداسازی مقادیر خام (Primitive) از نقش معنایی (Semantic)",
            en: "Separate Raw Primitives From Semantic Intent",
          },
          paragraphs: {
            fa: [
              "اگر در دیزاین سیستم مستقیماً از نام‌هایی مثل zinc-900 یا emerald-500 در کامپوننت‌ها استفاده کنید، پشتیبانی از تم تاریک و روشن و برندهای مختلف بسیار سخت می‌شود. به جای آن، توکن‌های معنایی مانند surface.primary، text.muted و accent.interactive را تعریف کنید.",
            ],
            en: [
              "Referencing raw palette values like zinc-900 directly inside components makes dark mode and multi-brand theming fragile. Mapping primitives to semantic intents such as surface.primary, text.muted, and accent.interactive keeps UI decisions resilient.",
            ],
          },
          code: {
            language: "json",
            snippet: `{\n  "color": {\n    "surface": { "primary": "{zinc.950}", "elevated": "{zinc.900}" },\n    "text": { "primary": "{zinc.50}", "muted": "{zinc.400}" },\n    "accent": { "interactive": "{emerald.500}" }\n  }\n}`,
          },
        },
        {
          heading: {
            fa: "هماهنگی مقیاس تایپوگرافی فارسی و انگلیسی",
            en: "Harmonizing Persian and Latin Type Scales",
          },
          paragraphs: {
            fa: [
              "فونت‌های فارسی معمولاً ارتفاع خط (line-height) بیشتری نسبت به فونت‌های لاتین نیاز دارند. تعریف توکن‌های مجزای line-height برای حالت RTL و LTR خوانایی متون را در هر دو زبان متعادل نگه می‌دارد.",
            ],
            en: [
              "Persian typefaces require slightly more generous line-height than Latin counterparts. Defining direction-aware typography tokens ensures balanced rhythm in both RTL and LTR layouts.",
            ],
          },
        },
      ],
    },
    {
      slug: "measuring-design-system-adoption",
      title: {
        fa: "چگونه موفقیت و پذیرش یک دیزاین سیستم را اندازه‌گیری کنیم؟",
        en: "How to Measure Design System Adoption Without Guesswork",
      },
      excerpt: {
        fa: "فراتر از تعداد کامپوننت‌ها: شاخص‌های واقعی برای سنجش تأثیر دیزاین سیستم روی سرعت تیم محصول و کیفیت تجربه کاربری.",
        en: "Beyond component counts: practical metrics to evaluate how a design system accelerates squads and improves UX consistency.",
      },
      date: {
        fa: "۲۸ آبان ۱۴۰۵",
        en: "Nov 18, 2026",
      },
      readTime: {
        fa: "۴ دقیقه مطالعه",
        en: "4 min read",
      },
      tags: ["DesignOps", "Metrics", "Governance"],
      sections: [
        {
          heading: {
            fa: "نسبت استفاده از کامپوننت‌های سیستم به کامپوننت‌های سفارشی",
            en: "Track System Coverage vs. Detached Overrides",
          },
          paragraphs: {
            fa: [
              "موفقیت یک دیزاین سیستم با تعداد فریم‌های Figma سنجیده نمی‌شود، بلکه با میزان استفاده واقعی در محصول و کاهش بازطراحی‌های تکراری معنا پیدا می‌کند. بررسی دوره‌ای نرخ Detach شدن کامپوننت‌ها بهترین سیگنال برای کشف نیازهای واقعی تیم‌هاست.",
            ],
            en: [
              "A design system succeeds when product teams rely on it instead of reinventing patterns. Auditing Figma instance coverage and detached components reveals exactly where the system needs to evolve.",
            ],
          },
        },
      ],
    },
    {
      slug: "designing-high-density-dashboards",
      title: {
        fa: "اصول طراحی داشبوردهای پرتراکم بدون شلوغی بصری",
        en: "Designing High-Density Dashboards Without Visual Clutter",
      },
      excerpt: {
        fa: "نکات کاربردی برای سلسله‌مراتب اطلاعات، استفاده هوشمند از حاشیه‌های ۱ پیکسلی و اعداد هم‌عرض در محصولات B2B.",
        en: "Practical principles for visual hierarchy, hairline borders, and tabular numerals in complex B2B interfaces.",
      },
      date: {
        fa: "۱۰ آبان ۱۴۰۵",
        en: "Nov 1, 2026",
      },
      readTime: {
        fa: "۶ دقیقه مطالعه",
        en: "6 min read",
      },
      tags: ["Product Design", "UI Craft", "Dashboards"],
      sections: [
        {
          heading: {
            fa: "خطوط مرزی ظریف به جای سایه‌های سنگین",
            en: "Favor Crisp Hairline Borders Over Heavy Elevation",
          },
          paragraphs: {
            fa: [
              "در رابط‌های تحلیلی و حرفه‌ای، جایگزینی سایه‌های سنگین با خطوط مرزی ظریف (1px hairline) و کنتراست کنترل‌شده سطوح، تمرکز کاربر را مستقیماً روی داده‌ها نگه می‌دارد.",
            ],
            en: [
              "In data-heavy workspaces, replacing heavy drop shadows with subtle 1px hairline borders and restrained surface contrast keeps visual focus firmly on the user's metrics and actions.",
            ],
          },
        },
      ],
    },
  ] satisfies BlogPost[],

  principles: [
    {
      num: "01",
      title: { fa: "وضوح قبل از تزئین", en: "Clarity Before Decoration" },
      desc: {
        fa: "هر المان روی صفحه باید دلیل وجودی و نقش مشخصی در مسیر کاربر داشته باشد.",
        en: "Every element on the canvas should earn its space by reducing cognitive load.",
      },
    },
    {
      num: "02",
      title: { fa: "توکن‌ها به جای حدس", en: "Tokens Over Guesswork" },
      desc: {
        fa: "تصمیم‌های رنگ، تایپوگرافی و فاصله‌گذاری با توکن‌های معنایی میان طراحی و کد مشترک هستند.",
        en: "Color, type, and spacing decisions live as shared semantic tokens across Figma and code.",
      },
    },
    {
      num: "03",
      title: { fa: "دسترس‌پذیری پیش‌فرض", en: "Accessible by Default" },
      desc: {
        fa: "کنتراست استاندارد، ناوبری صفحه‌کلید و پشتیبانی کامل RTL/LTR جزئی از کیفیت پایه است.",
        en: "WCAG contrast, keyboard flow, and native RTL/LTR parity are baseline product quality.",
      },
    },
    {
      num: "04",
      title: { fa: "هم‌راستایی با مهندسی", en: "Built With Engineering" },
      desc: {
        fa: "طراحی زمانی موفق است که در محصول نهایی سریع، تمیز و بدون اصطکاک پیاده‌سازی شود.",
        en: "Great design ships intact when specs, states, and edge cases speak the same language as code.",
      },
    },
  ],

  designOpsTools: [
    { name: "Figma", tip: { fa: "معماری سیستم و پروتوتایپ", en: "Component systems & prototypes" } },
    { name: "Tokens", tip: { fa: "متغیرهای چندتمی و توکن", en: "Multi-theme semantic tokens" } },
    { name: "Storybook", tip: { fa: "مستندسازی کامپوننت زنده", en: "Live component documentation" } },
    { name: "Tailwind", tip: { fa: "نگاشت توکن به استایل", en: "Token-to-utility mapping" } },
    { name: "Maze", tip: { fa: "تست کاربردپذیری سریع", en: "Unmoderated usability tests" } },
    { name: "AI Ops", tip: { fa: "تحلیل بازخورد و کپی‌رایتینگ", en: "Research synthesis & UX copy" } },
  ],
};

export const uiTranslations = {
  fa: {
    dock: {
      desk: "میز طراحی",
      work: "پروژه‌ها",
      about: "درباره من",
      resume: "رزومه",
      blog: "وبلاگ",
      contact: "تماس",
    },
    desk: {
      helloPrefix: "سلام، من",
      giantLine1: "DESIGN SYSTEM",
      giantLine2: "ENGINEER",
      giantLineFa: "مهندس دیزاین سیستم",
      stickyTitle: "یادداشت روی میز",
      stickyBody: "در حال توسعه نسخه ۲.۴ کتابخانه کامپوننت‌های React و توکن‌های پارسا در استودیو نوا.",
      widgetLabel: "کامپوننت و توکن فعال",
      dragHint: "آیتم‌های روی میز قابل جابجایی هستند • برای باز کردن پنجره‌ها از داک پایین استفاده کنید",
      noodleTag: "جریان تعاملی",
      openCaseStudy: "باز کردن کیس‌استادی",
      chips: [
        { label: "Design Systems", tone: "ds" as const },
        { label: "Design Tokens", tone: "b2b" as const },
        { label: "UI Engineering", tone: "b2c" as const },
      ],
      cityTime: "تهران",
    },
    nav: {
      about: "درباره من",
      projects: "نمونه‌کارها",
      resume: "رزومه",
      blog: "وبلاگ",
      contact: "تماس",
    },
    hero: {
      viewProjects: "مشاهده کیس‌استادی‌ها",
      contactMe: "گفتگو و همکاری",
      terminalTitle: "design.tokens.json",
      scrollHint: "اسکرول کنید",
    },
    about: {
      eyebrow: "// 01. درباره من",
      title: "پیوند مهندسی دقیق رابط کاربری و طراحی سیستماتیک",
      currentFocusLabel: "تمرکز فعلی",
      currentFocusValue: "معماری دیزاین سیستم، کتابخانه‌های React/TypeScript، Design Tokens و دسترس‌پذیری",
      locationLabel: "موقعیت",
    },
    projects: {
      eyebrow: "// 02. نمونه‌کارها و کیس‌استادی‌ها",
      title: "پروژه‌های برگزیده",
      subtitle: "گزیده‌ای از پروژه‌های طراحی محصول، معماری دیزاین سیستم و جریان‌های DesignOps.",
      filters: {
        all: "همه",
        "design-system": "دیزاین سیستم",
        "product-ux": "طراحی محصول",
        tooling: "ابزار و DesignOps",
      },
      viewDetails: "بررسی کیس‌استادی",
      liveDemo: "پروتوتایپ / پیش‌نمایش",
      specsLink: "فایل Figma / مستندات",
      highlights: "نتایج و دستاوردهای کلیدی",
      close: "بستن",
    },
    resume: {
      eyebrow: "// 03. رزومه و مهارت‌ها",
      title: "سوابق کاری و تخصص‌های طراحی",
      printBtn: "چاپ / ذخیره PDF",
      experienceTitle: "سوابق شغلی",
      educationTitle: "تحصیلات",
      skillsTitle: "مهارت‌ها و ابزارها",
    },
    blog: {
      eyebrow: "// 04. وبلاگ و یادداشت‌ها",
      title: "یادداشت‌های طراحی و دیزاین سیستم",
      subtitle: "تجربه‌ها و مقالاتی درباره معماری دیزاین سیستم، توکن‌های طراحی و تجربه کاربری.",
      searchPlaceholder: "جستجو در مقالات...",
      readArticle: "مطالعه مقاله",
      backToBlog: "بازگشت به وبلاگ",
      noResults: "مقاله‌ای با این عبارت پیدا نشد.",
    },
    contact: {
      eyebrow: "// 05. تماس با من",
      title: "بیایید درباره محصول یا دیزاین سیستم بعدی صحبت کنیم",
      subtitle: "برای مشاوره دیزاین سیستم، طراحی محصول یا همکاری تیمی خوشحال می‌شوم پیام بدهید.",
      copyEmail: "کپی ایمیل",
      copied: "کپی شد!",
      socialsTitle: "پروفایل‌ها و شبکه‌ها",
      formTitle: "ارسال پیام مستقیم",
      nameLabel: "نام شما",
      namePlaceholder: "مثلاً: سارا محمدی",
      emailLabel: "ایمیل",
      emailPlaceholder: "you@example.com",
      subjectLabel: "موضوع",
      subjectPlaceholder: "مشاوره دیزاین سیستم / طراحی محصول",
      messageLabel: "پیام",
      messagePlaceholder: "جزئیات پروژه، چالش طراحی یا پیام خود را بنویسید...",
      sendBtn: "ارسال پیام",
      sendingBtn: "در حال ارسال...",
      successMsg: "پیام شما با موفقیت ثبت شد! به‌زودی پاسخ می‌دهم.",
      errorMsg: "لطفاً تمام فیلدها را با اطلاعات معتبر تکمیل کنید.",
    },
    footer: {
      builtWith: "ساخته شده با Next.js، TypeScript و Tailwind CSS",
      rights: "تمامی حقوق محفوظ است.",
    },
  },
  en: {
    dock: {
      desk: "Desk",
      work: "Work",
      about: "About",
      resume: "Resume",
      blog: "Blog",
      contact: "Contact",
    },
    desk: {
      helloPrefix: "Hi, I'm",
      giantLine1: "DESIGN SYSTEM",
      giantLine2: "ENGINEER",
      giantLineFa: "Design System Engineer",
      stickyTitle: "STICKY NOTE",
      stickyBody: "Currently shipping Parsa DS v2.4 React component primitives & token pipeline at Nova Studio.",
      widgetLabel: "Active UI Components",
      dragHint: "Drag items on the desk • Switch app windows from the dock below",
      noodleTag: "prototype flow",
      openCaseStudy: "Open Case Study",
      chips: [
        { label: "Design Systems", tone: "ds" as const },
        { label: "Design Tokens", tone: "b2b" as const },
        { label: "UI Engineering", tone: "b2c" as const },
      ],
      cityTime: "Tehran",
    },
    nav: {
      about: "About",
      projects: "Case Studies",
      resume: "Resume",
      blog: "Blog",
      contact: "Contact",
    },
    hero: {
      viewProjects: "View Case Studies",
      contactMe: "Get in Touch",
      terminalTitle: "design.tokens.json",
      scrollHint: "Scroll down",
    },
    about: {
      eyebrow: "// 01. ABOUT ME",
      title: "Systematic design meets precision UI engineering",
      currentFocusLabel: "Current Focus",
      currentFocusValue: "Design System Architecture, React/TypeScript UI Libraries, Design Tokens & Accessibility",
      locationLabel: "Location",
    },
    projects: {
      eyebrow: "// 02. CASE STUDIES",
      title: "Selected Work",
      subtitle: "A curated selection of design systems, end-to-end product UX, and DesignOps workflows.",
      filters: {
        all: "All",
        "design-system": "Design Systems",
        "product-ux": "Product UX",
        tooling: "DesignOps & Tooling",
      },
      viewDetails: "Read Case Study",
      liveDemo: "Live Prototype",
      specsLink: "Figma / Specs",
      highlights: "Key Outcomes & Impact",
      close: "Close",
    },
    resume: {
      eyebrow: "// 03. RESUME & SKILLS",
      title: "Experience & Design Toolkit",
      printBtn: "Print / Save PDF",
      experienceTitle: "Work Experience",
      educationTitle: "Education",
      skillsTitle: "Capabilities & Tools",
    },
    blog: {
      eyebrow: "// 04. BLOG & NOTES",
      title: "Design & Systems Writing",
      subtitle: "Notes on design system architecture, semantic tokens, and crafting clean product interfaces.",
      searchPlaceholder: "Search articles...",
      readArticle: "Read Article",
      backToBlog: "Back to Blog",
      noResults: "No articles matched your search.",
    },
    contact: {
      eyebrow: "// 05. CONTACT",
      title: "Let’s shape your next product or design system",
      subtitle: "Looking for product design leadership, a design system audit, or collaboration? Drop a message.",
      copyEmail: "Copy Email",
      copied: "Copied!",
      socialsTitle: "Profiles & Channels",
      formTitle: "Send a Direct Message",
      nameLabel: "Your Name",
      namePlaceholder: "e.g., Sara Mohammadi",
      emailLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Design System / Product Design inquiry",
      messageLabel: "Message",
      messagePlaceholder: "Tell me a bit about your product, team, or design challenge...",
      sendBtn: "Send Message",
      sendingBtn: "Sending...",
      successMsg: "Your message has been received! I will get back to you soon.",
      errorMsg: "Please fill out all fields with valid details.",
    },
    footer: {
      builtWith: "Built with Next.js, TypeScript & Tailwind CSS",
      rights: "All rights reserved.",
    },
  },
} as const;
