import type { Product } from "@/types";

// SAMPLE product catalogue. Statuses are intentionally conservative:
// most products are "Coming Soon" or "In Development" so we never claim a
// fictional product is live. Replace with real product data before launch.
export const products: Product[] = [
  {
    slug: "gridplan",
    name: "GridPlan",
    category: "saas",
    tagline: {
      en: "Floor-plan collaboration for studios",
      bn: "স্টুডিওর জন্য ফ্লোর-প্ল্যান সহযোগিতা",
    },
    status: "in-development",
    cover:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    logoColor: "#4070B0",
    shortDescription: {
      en: "A collaborative drawing review tool for architecture studios, with markups, version compare and client comments.",
      bn: "স্থাপত্য স্টুডিওর জন্য একটি সহযোগিতামূলক অঙ্কন পর্যালোচনা টুল — মার্কআপ, সংস্করণ তুলনা ও গ্রাহক মন্তব্য সহ।",
    },
    intro: {
      en: "GridPlan brings drawing review out of email threads. Studios upload a plan, reviewers drop pins with comments, and everyone sees a single source of truth across revisions.",
      bn: "GridPlan অঙ্কন পর্যালোচনাকে ইমেইল থ্রেডের বাইরে আনে। স্টুডিও একটি প্ল্যান আপলোড করে, পর্যালোচকরা মন্তব্য সহ পিন ফেলেন, আর সবাই সংশোধন জুড়ে এক সত্য উৎস দেখেন।",
    },
    features: [
      {
        en: "Pinned comments anchored to drawing coordinates",
        bn: "অঙ্কন স্থানাঙ্কে নোঙর করা পিন করা মন্তব্য",
      },
      {
        en: "Side-by-side revision compare",
        bn: "পাশাপাশি সংস্করণ তুলনা",
      },
      {
        en: "Role-based access for team and client",
        bn: "দল ও গ্রাহকের জন্য রোল-ভিত্তিক প্রবেশ",
      },
      {
        en: "Export resolved comments to PDF",
        bn: "নিষ্পত্তিকৃত মন্তব্য PDF-এ রপ্তানি",
      },
    ],
    benefits: [
      {
        en: "Cuts review cycles from days to hours",
        bn: "পর্যালোচনা চক্র দিন থেকে ঘণ্টায়",
      },
      {
        en: "Audit trail of every decision",
        bn: "প্রতিটি সিদ্ধান্তের অডিট ট্রেইল",
      },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "WebSocket"],
    platforms: [{ en: "Web (modern browsers)", bn: "ওয়েব (আধুনিক ব্রাউজার)" }],
  },
  {
    slug: "studioflow",
    name: "StudioFlow",
    category: "business-software",
    tagline: {
      en: "Project pipeline for design studios",
      bn: "ডিজাইন স্টুডিওর জন্য প্রকল্প পাইপলাইন",
    },
    status: "in-development",
    cover:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
    logoColor: "#5B9BD5",
    shortDescription: {
      en: "A lightweight pipeline, timesheet and invoicing tool purpose-built for small architecture and design studios.",
      bn: "ছোট স্থাপত্য ও ডিজাইন স্টুডিওর জন্য বিশেষভাবে তৈরি হালকা পাইপলাইন, টাইমশিট ও ইনভয়েস টুল।",
    },
    intro: {
      en: "StudioFlow tracks leads, projects, hours and invoices in one calm dashboard, designed for studios that find full ERPs too heavy.",
      bn: "StudioFlow এক শান্ত ড্যাশবোর্ডে লিড, প্রকল্প, ঘণ্টা ও ইনভয়েস ট্র্যাক করে — পূর্ণ ERP-কে ভারী মনে করা স্টুডিওর জন্য।",
    },
    features: [
      {
        en: "Kanban pipeline with stage automations",
        bn: "স্টেজ অটোমেশন সহ কানবান পাইপলাইন",
      },
      {
        en: "One-click timesheet from calendar",
        bn: "ক্যালেন্ডার থেকে এক-ক্লিক টাইমশিট",
      },
      {
        en: "Branded invoice PDFs",
        bn: "ব্র্যান্ডেড ইনভয়েস PDF",
      },
      {
        en: "BDT + USD invoicing",
        bn: "BDT + USD ইনভয়েসিং",
      },
    ],
    benefits: [
      {
        en: "Replaces three spreadsheets with one screen",
        bn: "তিন স্প্রেডশিটের বদলে এক স্ক্রিন",
      },
      {
        en: "Built around studio realities, not generic CRM logic",
        bn: "সাধারণ CRM যুক্তি নয়, স্টুডিও বাস্তবতার চারপাশে তৈরি",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    platforms: [{ en: "Web", bn: "ওয়েব" }],
  },
  {
    slug: "planmate-mobile",
    name: "PlanMate",
    category: "mobile-apps",
    tagline: {
      en: "Site notes that sync to your drawings",
      bn: "অঙ্কনে সিঙ্ক হওয়া সাইট নোট",
    },
    status: "coming-soon",
    cover:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80",
    logoColor: "#6BA9E8",
    shortDescription: {
      en: "A mobile companion for architects on site: capture photos, markups and RFIs that link back to plan sheets.",
      bn: "মাঠে স্থপতিদের জন্য একটি মোবাইল সহযোগী: ছবি, মার্কআপ ও RFI ধারণ যা প্ল্যান শিটে সংযুক্ত হয়।",
    },
    intro: {
      en: "PlanMate turns site visits into structured records. Snap a photo, tag it to a drawing region, and it lands in the project file before you leave the site.",
      bn: "PlanMate সাইট পরিদর্শনকে কাঠামোগত রেকর্ডে রূপ দেয়। একটি ছবি তুলুন, অঙ্কন অঞ্চলে ট্যাগ করুন, আর স্থান ছাড়ার আগেই তা প্রকল্প ফাইলে চলে যায়।",
    },
    features: [
      {
        en: "Photo-to-plan pinning",
        bn: "ছবি-থেকে-প্ল্যান পিনিং",
      },
      {
        en: "Offline-first capture",
        bn: "অফলাইন-ফার্স্ট ধারণ",
      },
      {
        en: "RFI export to PDF",
        bn: "RFI PDF-এ রপ্তানি",
      },
      {
        en: "Team assignments and due dates",
        bn: "দল নিয়োগ ও নির্ধারিত তারিখ",
      },
    ],
    benefits: [
      {
        en: "Closes the gap between site and office",
        bn: "মাঠ ও অফিসের ফারাক ভরাট",
      },
      {
        en: "No more lost site notebooks",
        bn: "হারিয়ে যাওয়া সাইট নোটবুক আর নয়",
      },
    ],
    techStack: ["React Native", "Expo", "TypeScript", "SQLite"],
    platforms: [
      { en: "Android", bn: "অ্যান্ড্রয়েড" },
      { en: "iOS", bn: "আইওএস" },
    ],
  },
  {
    slug: "material-library",
    name: "Material Library",
    category: "productivity-tools",
    tagline: {
      en: "A shared material palette for your studio",
      bn: "আপনার স্টুডিওর জন্য ভাগাভাগি উপাদান রং",
    },
    status: "in-development",
    cover:
      "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=1600&q=80",
    logoColor: "#4070B0",
    shortDescription: {
      en: "A central library of materials, finishes and samples your studio has approved, with supplier and cost tracking.",
      bn: "আপনার স্টুডিও অনুমোদিত উপাদান, ফিনিশ ও নমুনার কেন্দ্রীয় লাইব্রেরি — সরবরাহকারী ও ব্যয় ট্র্যাকিং সহ।",
    },
    intro: {
      en: "Material Library ends the era of forgotten sample boards. Every approved material lives in one place, searchable by finish, supplier and project.",
      bn: "Material Library ভুলে যাওয়া নমুনা বোর্ডের যুগ শেষ করে। প্রতিটি অনুমোদিত উপাদান এক স্থানে বাস করে — ফিনিশ, সরবরাহকারী ও প্রকল্প দিয়ে অনুসন্ধানযোগ্য।",
    },
    features: [
      {
        en: "Searchable material database",
        bn: "অনুসন্ধানযোগ্য উপাদান ডেটাবেস",
      },
      {
        en: "Supplier and lead-time tracking",
        bn: "সরবরাহকারী ও লিড-টাইম ট্র্যাকিং",
      },
      {
        en: "Attach to projects and sheets",
        bn: "প্রকল্প ও শিটে সংযুক্ত করুন",
      },
      {
        en: "Cost history over time",
        bn: "সময়ের সাথে ব্যয়ের ইতিহাস",
      },
    ],
    benefits: [
      {
        en: "Never re-source the same material twice",
        bn: "একই উপাদান দুবার সংগ্রহ করতে হবে না",
      },
      {
        en: "Cost trends inform better specs",
        bn: "ব্যয়ের প্রবণতা উন্নত স্পেসিফিকেশনে সাহায্য",
      },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL"],
    platforms: [{ en: "Web", bn: "ওয়েব" }],
  },
  {
    slug: "spacegrid-portal",
    name: "SpaceGrid Portal",
    category: "custom-solutions",
    tagline: {
      en: "A client portal framework for design + build firms",
      bn: "ডিজাইন + বিল্ড প্রতিষ্ঠানের জন্য গ্রাহক পোর্টাল ফ্রেমওয়ার্ক",
    },
    status: "in-development",
    cover:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    logoColor: "#001848",
    shortDescription: {
      en: "A white-label client portal that gives design and build firms a branded home for drawings, milestones and approvals.",
      bn: "একটি হোয়াইট-লেবেল গ্রাহক পোর্টাল যা ডিজাইন ও বিল্ড প্রতিষ্ঠানকে অঙ্কন, মাইলস্টোন ও অনুমোদনের জন্য ব্র্যান্ডেড আস্তানা দেয়।",
    },
    intro: {
      en: "SpaceGrid Portal is the framework we use to spin up branded client portals fast. Clients get a single login for drawings, milestones and approvals; firms get a professional front-of-house.",
      bn: "SpaceGrid Portal হলো সেই ফ্রেমওয়ার্ক যা দিয়ে আমরা দ্রুত ব্র্যান্ডেড গ্রাহক পোর্টাল চালু করি। গ্রাহকরা অঙ্কন, মাইলস্টোন ও অনুমোদনের জন্য এক লগইন পান; প্রতিষ্ঠানগুলো পেশাদার সামনের অংশ পায়।",
    },
    features: [
      {
        en: "White-label theming",
        bn: "হোয়াইট-লেবেল থিমিং",
      },
      {
        en: "Drawing viewer and approvals",
        bn: "অঙ্কন ভিউয়ার ও অনুমোদন",
      },
      {
        en: "Milestone timeline",
        bn: "মাইলস্টোন টাইমলাইন",
      },
      {
        en: "Role-based client access",
        bn: "রোল-ভিত্তিক গ্রাহক প্রবেশ",
      },
    ],
    benefits: [
      {
        en: "Launch a portal in days, not months",
        bn: "মাস নয়, দিনে পোর্টাল চালু",
      },
      {
        en: "Branded experience per firm",
        bn: "প্রতি প্রতিষ্ঠানে ব্র্যান্ডেড অভিজ্ঞতা",
      },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL"],
    platforms: [{ en: "Web", bn: "ওয়েব" }],
  },
  {
    slug: "designpulse",
    name: "DesignPulse",
    category: "saas",
    tagline: {
      en: "Lightweight analytics for design portfolios",
      bn: "ডিজাইন পোর্টফোলিওর জন্য হালকা অ্যানালিটিক্স",
    },
    status: "coming-soon",
    cover:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    logoColor: "#5B9BD5",
    shortDescription: {
      en: "Privacy-friendly analytics tuned for design portfolios: which projects get viewed, and where interest comes from.",
      bn: "ডিজাইন পোর্টফোলিওর জন্য গোপনীয়তা-বান্ধব অ্যানালিটিক্স: কোন প্রকল্প দেখা হয় আর আগ্রহ কোথা থেকে আসে।",
    },
    intro: {
      en: "DesignPulse gives studios a privacy-friendly view of portfolio engagement without the weight (or cookies) of mainstream analytics.",
      bn: "DesignPulse স্টুডিওকে পোর্টফোলিও সম্পৃক্ততার গোপনীয়তা-বান্ধব দৃশ্য দেয় — মূলধারার অ্যানালিটিক্সের ভার (বা কুকি) ছাড়া।",
    },
    features: [
      {
        en: "Project-level engagement",
        bn: "প্রকল্প-স্তরের সম্পৃক্ততা",
      },
      {
        en: "Source and geography breakdown",
        bn: "উৎস ও ভূগোল বিভাজন",
      },
      {
        en: "Cookieless by default",
        bn: "ডিফল্টে কুকিবিহীন",
      },
      {
        en: "Weekly digest email",
        bn: "সাপ্তাহিক সারসংক্ষেপ ইমেইল",
      },
    ],
    benefits: [
      {
        en: "GDPR-friendly out of the box",
        bn: "শুরু থেকেই GDPR-বান্ধব",
      },
      {
        en: "Focuses on projects, not page vanity",
        bn: "পেজের আত্মপ্রসাদ নয়, প্রকল্পে মনোযোগ",
      },
    ],
    techStack: ["TypeScript", "Edge runtime", "ClickHouse"],
    platforms: [{ en: "Web", bn: "ওয়েব" }],
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getProductSlugs = () => products.map((p) => p.slug);

export const getRelatedProducts = (slug: string, limit = 2): Product[] =>
  products.filter((p) => p.slug !== slug).slice(0, limit);
