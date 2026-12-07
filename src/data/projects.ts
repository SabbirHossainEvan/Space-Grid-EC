import type { Project } from "@/types";

// All projects below are SAMPLE/illustrative case studies to demonstrate how
// SPACEGRID presents work. They are clearly tagged with `isSample: true` and a
// "Sample project" badge in the UI. They must NOT be misrepresented as real
// client engagements. Replace with real engagements before launch.
export const projects: Project[] = [
  {
    slug: "riverside-residence-gulshan",
    title: {
      en: "Riverside Residence",
      bn: "নদীতীর আবাস",
    },
    category: "architecture",
    serviceSlug: "architecture",
    excerpt: {
      en: "A six-bedroom family residence optimised for cross-ventilation and afternoon shade.",
      bn: "আড়াআড়ি বায়ুচলাচল ও বিকেলের ছায়ার জন্য অপ্টিমাইজড ছয়-বেডরুমের পরিবারিক বাসা।",
    },
    cover:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Gulshan, Dhaka", bn: "গুলশান, ঢাকা" },
    year: "2024",
    client: { en: "Private Client", bn: "ব্যক্তিগত গ্রাহক" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80",
        alt: "Front elevation of the residence",
      },
      {
        src: "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1600&q=80",
        alt: "Side facade detail",
      },
      {
        src: "https://images.unsplash.com/photo-1433086986601-37fbe985ae68?auto=format&fit=crop&w=1600&q=80",
        alt: "Surrounding landscape",
      },
    ],
    overview: {
      en: "Designed for a joint family of fourteen, this residence arranges private and shared spaces across three levels around a shaded central court that pulls breeze through the plan.",
      bn: "চৌদ্দ সদস্যের যৌথ পরিবারের জন্য ডিজাইন করা এই বাসা তিন তল জুড়ে ব্যক্তিগত ও ভাগাভাগি স্থানকে একটি ছায়াযুক্ত কেন্দ্রীয় আঙিনের চারপাশে সাজায় যা পরিকল্পনার মধ্য দিয়ে বাতাস টানে।",
    },
    challenges: {
      en: "Tight corner plot, west-facing frontage and a need for privacy from a busy road.",
      bn: "সংকীর্ণ কোণ প্লট, পশ্চিমমুখী সামনের অংশ এবং ব্যস্ত সড়ক থেকে গোপনীয়তার প্রয়োজন।",
    },
    solutions: {
      en: "A layered entry court, deep horizontal shading and a perforated boundary wall filter light and sound while keeping the facade legible.",
      bn: "একটি স্তরিত প্রবেশ আঙিন, গভীর অনুভূমিক ছায়া ও ছিদ্রযুক্ত সীমানা দেয়াল আলো ও শব্দ ছাঁকে অথচ ফ্যাসাড সুবোধ রাখে।",
    },
    highlights: [
      {
        en: "20% reduction in cooling load vs. a comparable plan",
        bn: "তুলনীয় প্ল্যানের চেয়ে ২০% কম শীতলকরণ লোড",
      },
      {
        en: "Central court that stays usable year-round",
        bn: "কেন্দ্রীয় আঙিন যা সারা বছর ব্যবহারযোগ্য",
      },
    ],
  },
  {
    slug: "commerce-point-banani",
    title: {
      en: "Commerce Point Office Tower",
      bn: "কমার্স পয়েন্ট অফিস টাওয়ার",
    },
    category: "architecture",
    serviceSlug: "architecture",
    excerpt: {
      en: "A twelve-storey mixed-use tower with retail podium and shaded office floors.",
      bn: "খুচরা পডিয়াম ও ছায়াযুক্ত অফিস তলা সহ বারো-তলা মিশ্র-ব্যবহার টাওয়ার।",
    },
    cover:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Banani, Dhaka", bn: "বনানী, ঢাকা" },
    year: "2023",
    client: { en: "Sample Developer", bn: "নমুনা ডেভেলপার" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
        alt: "Tower facade",
      },
      {
        src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80",
        alt: "Context view",
      },
    ],
    overview: {
      en: "A speculative office tower designed to keep operating costs low through passive shading and a shared services core, freeing floor plates for flexible tenancy.",
      bn: "একটি স্পেকুলেটিভ অফিস টাওয়ার — নিষ্ক্রিয় ছায়া ও ভাগাভাগি সার্ভিস কোরের মাধ্যমে পরিচালন ব্যয় কম রেখে ফ্লোর প্লেট নমনীয় ভাড়ার জন্য মুক্ত রাখা হয়েছে।",
    },
    challenges: {
      en: "Maximising leasable area while meeting daylight and setback rules on a small plot.",
      bn: "ছোট প্লটে দিবালোক ও সেটব্যাক বিধি মেনে ভাড়াযোগ্য এলাকা বৃদ্ধি।",
    },
    solutions: {
      en: "A compact core, transferable floor plates and an external shading grille that cuts solar gain by a third.",
      bn: "সংক্ষিপ্ত কোর, হস্তান্তরযোগ্য ফ্লোর প্লেট ও বাহ্যিক ছায়া গ্রিল যা সৌর আবহ এক-তৃতীয়াংশ কমায়।",
    },
    highlights: [
      {
        en: "Optimised FAR usage within by-laws",
        bn: "বিধিমালার মধ্যে অপ্টিমাইজড FAR ব্যবহার",
      },
      {
        en: "Shared services core reducing duplicate shafts",
        bn: "ভাগাভাগি সার্ভিস কোর — পুনরাবৃত্ত শ্যাফট কমায়",
      },
    ],
  },
  {
    slug: "minimal-loft-dhanmondi",
    title: {
      en: "Minimal Loft Apartment",
      bn: "মিনিমাল লফট অ্যাপার্টমেন্ট",
    },
    category: "interior-design",
    serviceSlug: "interior-design",
    excerpt: {
      en: "A 1,600 sq ft apartment reimagined with concealed storage and a single material palette.",
      bn: "১,৬০০ বর্গফুট ফ্ল্যাট — লুকানো সংরক্ষণ ও একক উপাদান রং দিয়ে নতুন রূপ।",
    },
    cover:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Dhanmondi, Dhaka", bn: "ধানমন্ডি, ঢাকা" },
    year: "2024",
    client: { en: "Private Client", bn: "ব্যক্তিগত গ্রাহক" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
        alt: "Living area",
      },
      {
        src: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=1600&q=80",
        alt: "Dining nook",
      },
    ],
    overview: {
      en: "We consolidated a cluttered plan into a calm, open sequence of living, dining and work zones, hiding storage behind full-height millwork.",
      bn: "আমরা একটি বিশৃঙ্খল পরিকল্পনাকে বসবাস, ভোজন ও কাজের শান্ত, উন্মুক্ত ক্রমে একত্রিত করেছি — সংরক্ষণ পূর্ণ-উচ্চতার কাঠাম্যের পেছনে লুকিয়ে।",
    },
    challenges: {
      en: "Accommodating a home office and a young child's play needs in one open plan.",
      bn: "এক উন্মুক্ত পরিকল্পনায় হোম অফিস ও ছোট শিশুর খেলার প্রয়োজন তোলা।",
    },
    solutions: {
      en: "A sliding pocket partition and a built-in play nook that doubles as a guest bed.",
      bn: "একটি স্লাইডিং পকেট পার্টিশন ও বিল্ট-ইন খেলার কুলুঙ্গি যা অতিথি বিছানাও।",
    },
    highlights: [
      {
        en: "Concealed storage along 11 metres of wall",
        bn: "১১ মিটার দেয়াল বরাবর লুকানো সংরক্ষণ",
      },
      {
        en: "Single oak-and-lime palette for visual calm",
        bn: "দৃশ্যমান শান্তির জন্য একক ওক-ও-লেবু রং",
      },
    ],
  },
  {
    slug: "north-cafe-banani",
    title: {
      en: "North Café",
      bn: "নর্থ ক্যাফে",
    },
    category: "interior-design",
    serviceSlug: "interior-design",
    excerpt: {
      en: "A 90-seat café designed around a single oak counter and a warm, layered lighting scheme.",
      bn: "একটি ওক কাউন্টার ও উষ্ণ, স্তরিত আলোর চারপাশে ডিজাইন করা ৯০-আসনের ক্যাফে।",
    },
    cover:
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Banani, Dhaka", bn: "বনানী, ঢাকা" },
    year: "2023",
    client: { en: "Sample Operator", bn: "নমুনা পরিচালক" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
        alt: "Café interior",
      },
      {
        src: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=1600&q=80",
        alt: "Seating detail",
      },
    ],
    overview: {
      en: "North Café's interior routes customers past a feature counter toward quieter rear seating, balancing buzz and intimacy in a single footprint.",
      bn: "নর্থ ক্যাফের অন্তঃস্থল গ্রাহকদের একটি ফিচার কাউন্টারের পাশ দিয়ে শান্ততর পেছনের আসনের দিকে নিয়ে যায় — এক ফুটপ্রিন্টে উচ্ছ্বাস ও নৈর মিলিয়ে।",
    },
    challenges: {
      en: "Serving high turnover at the front while keeping a lounge feel at the back.",
      bn: "সামনে উচ্চ পরিক্রমা রাখা অথচ পেছনে লাউঞ্জ অনুভূতি ধরে রাখা।",
    },
    solutions: {
      en: "Two seating densities, a sound-absorbent back wall and dimmable scene lighting.",
      bn: "দুই ঘনত্বের আসন, শব্দ-শোষী পেছনের দেয়াল ও ডিমেবল দৃশ্য আলো।",
    },
    highlights: [
      {
        en: "Single oak counter as the focal anchor",
        bn: "একক ওক কাউন্টার কেন্দ্রীয় বিন্দু হিসেবে",
      },
      {
        en: "Three-zone lighting scenes for day/evening/night",
        bn: "দিন/সন্ধ্যা/রাতের জন্য তিন-জোন আলোর দৃশ্য",
      },
    ],
  },
  {
    slug: "hillside-villa-chittagong",
    title: {
      en: "Hillside Villa",
      bn: "পাহাড়ি ভিলা",
    },
    category: "exterior-design",
    serviceSlug: "exterior-design",
    excerpt: {
      en: "A weekend villa whose facade steps down a hillside in a series of shaded terraces.",
      bn: "একটি উইকেন্ড ভিলা যার ফ্যাসাড পাহাড়ের ঢাল বেয়ে ছায়াযুক্ত টেরেসে নেমে যায়।",
    },
    cover:
      "https://images.unsplash.com/photo-1433086986601-37fbe985ae68?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Chittagong", bn: "চট্টগ্রাম" },
    year: "2024",
    client: { en: "Private Client", bn: "ব্যক্তিগত গ্রাহক" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1433086986601-37fbe985ae68?auto=format&fit=crop&w=1600&q=80",
        alt: "Villa exterior",
      },
      {
        src: "https://images.unsplash.com/photo-1519336555917-6292267d46f1?auto=format&fit=crop&w=1600&q=80",
        alt: "Landscape approach",
      },
    ],
    overview: {
      en: "The villa's exterior negotiates a steep slope through a cascade of terraces, each shaded by deep overhangs and planted edges that blend the building into its hillside setting.",
      bn: "ভিলার বহিঃস্থল একটি খাড়া ঢালের সাথে টেরেসের ধাপে আপস করে — প্রতিটি গভীর ওভারহ্যাং ও উদ্ভিদ-যুক্ত প্রান্ত দিয়ে ছায়াযুক্ত, যা ভবনকে পাহাড়ি পরিবেশে মিশিয়ে দেয়।",
    },
    challenges: {
      en: "Steep gradient, monsoon runoff and a desire for uninterrupted valley views.",
      bn: "খাড়া নতি, বর্ষার প্রবাহ ও নাবিল উপত্যকার দৃশ্যের ইচ্ছা।",
    },
    solutions: {
      en: "Stepped massing, a runoff channel built into the landscape and frameless corner glazing.",
      bn: "ধাপযুক্ত মাসিং, ভূদৃশ্যে বানানো প্রবাহ চ্যানেল ও ফ্রেমহীন কোণ গ্লেজিং।",
    },
    highlights: [
      {
        en: "Stepped terraces that follow the contour",
        bn: "কনট্যুর অনুসরণ করে ধাপযুক্ত টেরেস",
      },
      {
        en: "Runoff channel integrated into landscape",
        bn: "ভূদৃশ্যে সমন্বিত প্রবাহ চ্যানেল",
      },
    ],
  },
  {
    slug: "retail-facade-mirpur",
    title: {
      en: "Retail Facade Refresh",
      bn: "খুচরা ফ্যাসাড রিফ্রেশ",
    },
    category: "exterior-design",
    serviceSlug: "exterior-design",
    excerpt: {
      en: "A street-front retail facade redesign with backlit signage and a maintenance-friendly cladding system.",
      bn: "ব্যাকলিট সাইনেজ ও রক্ষণাবেক্ষণ-বান্ধব ক্ল্যাডিং ব্যবস্থায় রাস্তার সামনের খুচরা ফ্যাসাড পুনঃনকশা।",
    },
    cover:
      "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Mirpur, Dhaka", bn: "মিরপুর, ঢাকা" },
    year: "2023",
    client: { en: "Sample Brand", bn: "নমুনা ব্র্যান্ড" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1600&q=80",
        alt: "Retail facade",
      },
    ],
    overview: {
      en: "A weekend-only refresh of an aging showroom front, swapping faded tile for a rainscreen cladding system and integrating signage as part of the architecture.",
      bn: "একটি পুরোনো শোরুম সামনের অংশের শুধু উইকেন্ড রিফ্রেশ — ম্লান টাইলের বদলে রেইনস্ক্রিন ক্ল্যাডিং ব্যবস্থা এবং সাইনেজকে স্থাপত্যের অংশ হিসেবে সমন্বয়।",
    },
    challenges: {
      en: "Upgrading the facade without interrupting weekday trade.",
      bn: "সপ্তাহের কাজের দিনের ব্যবসা ব্যাহত না করে ফ্যাসাড আপগ্রেড।",
    },
    solutions: {
      en: "A pre-fabricated rainscreen installed overnight and a backlit signage spine.",
      bn: "রাতে ইনস্টল করা প্রি-ফ্যাব্রিকেটেড রেইনস্ক্রিন ও ব্যাকলিট সাইনেজ স্পাইন।",
    },
    highlights: [
      {
        en: "Zero downtime for the showroom",
        bn: "শোরুমের জন্য শূন্য ডাউনটাইম",
      },
      {
        en: "Cladding system rated for coastal humidity",
        bn: "উপকূলীয় আর্দ্রতার জন্য রেটেড ক্ল্যাডিং ব্যবস্থা",
      },
    ],
  },
  {
    slug: "fleetops-dashboard",
    title: {
      en: "FleetOps Dashboard",
      bn: "ফ্লিটঅপস ড্যাশবোর্ড",
    },
    category: "software-solutions",
    serviceSlug: "software-development",
    excerpt: {
      en: "A logistics dashboard unifying vehicle tracking, fuel and maintenance into one screen.",
      bn: "যানবাহন ট্র্যাকিং, জ্বালানি ও রক্ষণাবেক্ষণ এক স্ক্রিনে একত্র করা লজিস্টিকস ড্যাশবোর্ড।",
    },
    cover:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Dhaka, Bangladesh", bn: "ঢাকা, বাংলাদেশ" },
    year: "2024",
    client: { en: "Sample Logistics Co.", bn: "নমুনা লজিস্টিকস কো." },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
        alt: "Dashboard UI",
      },
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
        alt: "Analytics view",
      },
    ],
    overview: {
      en: "FleetOps consolidates live GPS, fuel card data and service logs so dispatchers see vehicle status, cost per kilometre and overdue maintenance in one place.",
      bn: "ফ্লিটঅপস লাইভ GPS, জ্বালানি কার্ড ডেটা ও সার্ভিস লগ একত্র করে — যাতে ডিসপ্যাচাররা যানবাহনের অবস্থা, কিলোমিটার প্রতি ব্যয় ও বকেয়া রক্ষণাবেক্ষণ এক স্থানে দেখেন।",
    },
    challenges: {
      en: "Reconciling three data sources with different update cadences and units.",
      bn: "ভিন্ন আপডেট ক্যাডেন্স ও এককের তিন ডেটা উৎস মিলিয়ে দেখা।",
    },
    solutions: {
      en: "A streaming ingestion layer, a normalised asset model and role-scoped views.",
      bn: "একটি স্ট্রিমিং ইনজেশন স্তর, নরমালাইজড অ্যাসেট মডেল ও রোল-স্কোপড ভিউ।",
    },
    technologies: ["TypeScript", "Next.js", "PostgreSQL", "Redis", "WebSocket"],
    highlights: [
      {
        en: "Single live screen replacing three tools",
        bn: "তিন টুলের বদলে এক লাইভ স্ক্রিন",
      },
      {
        en: "Role-based access for dispatch, finance and workshop",
        bn: "ডিসপ্যাচ, অর্থ ও ওয়ার্কশপের জন্য রোল-ভিত্তিক প্রবেশ",
      },
    ],
  },
  {
    slug: "farmgate-clinic-web",
    title: {
      en: "Farmgate Clinic Website",
      bn: "ফার্মগেট ক্লিনিক ওয়েবসাইট",
    },
    category: "web-development",
    serviceSlug: "web-development",
    excerpt: {
      en: "A bilingual clinic website with online appointment booking and a doctor directory.",
      bn: "অনলাইন অ্যাপয়েন্টমেন্ট বুকিং ও চিকিৎসক ডিরেক্টরি সহ দ্বিভাষিক ক্লিনিক ওয়েবসাইট।",
    },
    cover:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Farmgate, Dhaka", bn: "ফার্মগেট, ঢাকা" },
    year: "2024",
    client: { en: "Sample Clinic", bn: "নমুনা ক্লিনিক" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80",
        alt: "Website hero",
      },
    ],
    overview: {
      en: "We rebuilt a clinic's static brochure site into a bilingual, appointment-capable web app with a CMS-managed doctor directory and clear service pages.",
      bn: "আমরা একটি ক্লিনিকের স্থির ব্রোশিয়ার সাইটকে দ্বিভাষিক, অ্যাপয়েন্টমেন্ট-সক্ষম ওয়েব অ্যাপে পুনর্নির্মাণ করেছি — CMS-পরিচালিত চিকিৎসক ডিরেক্টরি ও স্পষ্ট পরিষেবা পেজ সহ।",
    },
    challenges: {
      en: "Serving an older patient demographic across English and Bangla.",
      bn: "ইংরেজি ও বাংলায় বয়স্ক রোগীদের সেবা দেওয়া।",
    },
    solutions: {
      en: "Large touch targets, a Bangla-first option and a one-tap appointment flow.",
      bn: "বড় টাচ টার্গেট, বাংলা-ফার্স্ট বিকল্প ও এক-ট্যাপ অ্যাপয়েন্টমেন্ট প্রবাহ।",
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Headless CMS"],
    highlights: [
      {
        en: "95+ Lighthouse performance score",
        bn: "৯৫+ Lighthouse পারফরম্যান্স স্কোর",
      },
      {
        en: "Fully bilingual out of the box",
        bn: "শুরু থেকেই সম্পূর্ণ দ্বিভাষিক",
      },
    ],
  },
  {
    slug: "agritrack-mobile",
    title: {
      en: "AgriTrack Mobile",
      bn: "অ্যাগ্রিট্র্যাক মোবাইল",
    },
    category: "mobile-applications",
    serviceSlug: "mobile-app-development",
    excerpt: {
      en: "A field app for agronomists to log crop observations offline and sync when online.",
      bn: "কৃষিবিদদের অফলাইনে ফসল পর্যবেক্ষণ লগ করে অনলাইনে সিঙ্ক করার মাঠ অ্যাপ।",
    },
    cover:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Rural Bangladesh", bn: "গ্রামীণ বাংলাদেশ" },
    year: "2024",
    client: { en: "Sample Agri Org", bn: "নমুনা কৃষি সংস্থা" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80",
        alt: "App on phone",
      },
    ],
    overview: {
      en: "AgriTrack lets field workers capture geo-tagged observations with photos and forms, then queues uploads so connectivity drops never lose data.",
      bn: "অ্যাগ্রিট্র্যাক মাঠ কর্মীদের জিও-ট্যাগড পর্যবেক্ষণ ছবি ও ফর্ম সহ ধারণ করতে দেয়, তারপর আপলোড সারিবদ্ধ করে — যাতে সংযোগ বিচ্ছিন্নতায় ডেটা হারায় না।",
    },
    challenges: {
      en: "Patchy rural connectivity and budget Android devices.",
      bn: "অনিয়মিত গ্রামীণ সংযোগ ও বাজেট অ্যান্ড্রয়েড ডিভাইস।",
    },
    solutions: {
      en: "An offline-first store with background sync and an APK under 15 MB.",
      bn: "অফলাইন-ফার্স্ট স্টোর, ব্যাকগ্রাউন্ড সিঙ্ক ও ১৫ MB-এর নিচে APK।",
    },
    technologies: ["React Native", "TypeScript", "SQLite", "Expo"],
    highlights: [
      {
        en: "Works fully offline, syncs automatically",
        bn: "সম্পূর্ণ অফলাইনে চলে, স্বয়ংক্রিয় সিঙ্ক",
      },
      {
        en: "APK kept under 15 MB for budget devices",
        bn: "বাজেট ডিভাইসের জন্য APK ১৫ MB-এর নিচে",
      },
    ],
  },
  {
    slug: "dwellmart-ecommerce",
    title: {
      en: "DwellMart E-commerce",
      bn: "ডুয়েলমার্ট ই-কমার্স",
    },
    category: "web-development",
    serviceSlug: "web-development",
    excerpt: {
      en: "A furniture e-commerce storefront with cash-on-delivery and bKass support.",
      bn: "ক্যাশ-অন-ডেলিভারি ও বিকাশ সমর্থন সহ আসবাব ই-কমার্স স্টোরফ্রন্ট।",
    },
    cover:
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1600&q=80",
    location: { en: "Dhaka, Bangladesh", bn: "ঢাকা, বাংলাদেশ" },
    year: "2024",
    client: { en: "Sample Retailer", bn: "নমুনা খুচরো" },
    isSample: true,
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1600&q=80",
        alt: "Storefront",
      },
    ],
    overview: {
      en: "DwellMart is a furniture storefront tuned for Bangladesh: cash-on-delivery, bKass, area-based delivery fees and a Bangla product catalogue.",
      bn: "ডুয়েলমার্ট বাংলাদেশের জন্য টিউনড একটি আসবাব স্টোরফ্রন্ট: ক্যাশ-অন-ডেলিভারি, বিকাশ, এলাকাভিত্তিক ডেলিভারি ফি ও বাংলা পণ্য ক্যাটালগ।",
    },
    challenges: {
      en: "Local payment and logistics conventions vs. off-the-shelf platforms.",
      bn: "বিদেশি প্ল্যাটফর্মের বিপরীতে স্থানীয় পেমেন্ট ও লজিস্টিক রীতি।",
    },
    solutions: {
      en: "A custom checkout with COD + bKass and an area-based fee engine.",
      bn: "COD + বিকাশ সহ কাস্টম চেকআউট ও এলাকাভিত্তিক ফি ইঞ্জিন।",
    },
    technologies: ["Next.js", "TypeScript", "Stripe/bKass", "PostgreSQL"],
    highlights: [
      {
        en: "COD + bKass checkout built for local habits",
        bn: "স্থানীয় অভ্যাসের জন্য COD + বিকাশ চেকআউট",
      },
      {
        en: "Area-based delivery fee engine",
        bn: "এলাকাভিত্তিক ডেলিভারি ফি ইঞ্জিন",
      },
    ],
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getProjectSlugs = () => projects.map((p) => p.slug);

export const getRelatedProjects = (
  slug: string,
  serviceSlug: string,
  limit = 2,
): Project[] =>
  projects
    .filter((p) => p.slug !== slug && p.serviceSlug === serviceSlug)
    .slice(0, limit);
