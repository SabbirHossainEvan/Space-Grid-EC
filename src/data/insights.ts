import type { Insight } from "@/types";

// SAMPLE articles. Body text is editorial copy written to demonstrate the
// insights experience. Tagged `isSample: true` and clearly marked in the UI.
export const insights: Insight[] = [
  {
    slug: "passive-cooling-for-dhaka-homes",
    title: {
      en: "Passive cooling for Dhaka homes",
      bn: "ঢাকার বাসার জন্য নিষ্ক্রিয় শীতলকরণ",
    },
    category: "architecture",
    excerpt: {
      en: "Five low-cost moves that cut cooling bills before you switch on an air conditioner.",
      bn: "এয়ার কন্ডিশনার চালুর আগে শীতলকরণ বিল কমানোর পাঁচটি সাশ্রয়ী উপায়।",
    },
    cover:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80",
    author: { en: "SPACEGRID Editorial", bn: "স্পেসগ্রিড সম্পাদকীয়" },
    date: "2024-06-12",
    readingTime: 6,
    isSample: true,
    body: {
      en: "Dhaka's long hot season pushes households toward ever-larger air conditioners, but the cheapest cooling is the cooling you never need. A few design choices made early can quietly lower indoor temperatures by several degrees.\n\nStart with shade. Deep overhangs on the south and west, pergolas over terraces and deciduous planting block the harshest sun while letting in winter warmth. Next, route breeze. A plan that aligns openings on either side of a room lets air pass through rather than stagnate.\n\nThen manage the surfaces. Light-coloured roofs reflect heat, and a ventilated roof cavity stops the sun-baked surface from radiating into the rooms below. Finally, separate hot and wet zones so the kitchen and bathroom don't dump heat and humidity into living spaces. None of this replaces mechanical cooling, but each move shrinks the load it has to carry.",
      bn: "ঢাকার দীর্ঘ গরম মৌসুম পরিবারগুলোকে ক্রমশ বড় এয়ার কন্ডিশনারের দিকে ঠেলে দেয়, তবে সবচেয়ে সস্তা শীতলকরণ হলো যা আদৌ দরকার হয় না। শুরুতে নেওয়া কয়েকটি নকশা সিদ্ধান্ত চুপচাপ ঘরের তাপমাত্রা কয়েক ডিগ্রি কমিয়ে দিতে পারে।\n\nশুরু করুন ছায়া দিয়ে। দক্ষিণ ও পশ্চিমে গভীর ওভারহ্যাং, টেরেসে পার্গোলা আর পর্ণমোচী উদ্ভিদ সবচেয়ে কঠিন রোদ আটকে, অথচ শীতের উষ্ণতা ঢুকতে দেয়। তারপর বাতাসের পথ তৈরি করুন। এমন পরিকল্পনা যাতে এক দিকের খোলার বিপরীতে অন্য দিকের খোলা থাকে — বাতাস যাত্র করে, আটকে থাকে না।\n\nএরপর পৃষ্ঠ সামলান। হালকা রঙের ছাদ তাপ প্রতিফলিত করে, আর বায়ুচলাচলযুক্ত ছাদ গহ্বর রোদে তপ্ত পৃষ্ঠকে নিচের ঘরে বিকিরণ করতে বাধা দেয়। অবশেষে গরম ও ভেজা অঞ্চল আলাদা করুন যাতে রান্নাঘর ও বাথরুম বসবাসের জায়গায় তাপ ও আর্দ্রতা না ছড়ায়। এর কোনোটাই যান্ত্রিক শীতলকরণের বিকল্প নয়, তবে প্রতিটি পদক্ষেপ সেই ভার হালকা করে যা এটি বহন করে।",
    },
    tags: ["climate", "residential", "energy"],
  },
  {
    slug: "the-quiet-interior",
    title: {
      en: "The quiet interior",
      bn: "শান্ত অন্তঃস্থল",
    },
    category: "interior-design",
    excerpt: {
      en: "Why restraint, acoustics and a single material palette beat feature walls every time.",
      bn: "কেন সংযম, ধ্বনিবিজ্ঞান ও একক উপাদান রং প্রতিবার ফিচার দেয়ালকে হারায়।",
    },
    cover:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
    author: { en: "SPACEGRID Editorial", bn: "স্পেসগ্রিড সম্পাদকীয়" },
    date: "2024-05-28",
    readingTime: 5,
    isSample: true,
    body: {
      en: "A truly restful room rarely announces itself. The most memorable interiors are quiet — they rely on proportion, light and a restrained palette rather than a single feature wall to do the talking.\n\nAcoustics matter as much as appearance. Soft furnishings, rugs and upholstered panels absorb the hard reflections that make a room feel harsh, even when it looks fine in a photograph.\n\nA single material palette — one wood, one stone, one metal — gives a room a clear spine. Variations can come from texture and light, not from adding more materials. The result is a space that feels considered, ages well, and lets the people inside it be the main event.",
      bn: "প্রকৃত শান্ত কক্ষ কদাচিৎ নিজেকে ঘোষণা করে। সবচেয়ে স্মরণীয় অন্তঃস্থল শান্ত — তা একটি ফিচার দেয়ালের বদলে অনুপাত, আলো ও সংযত রং-এর উপর নির্ভর করে।\n\nধ্বনিবিজ্ঞান চেহারার মতোই গুরুত্বপূর্ণ। নরম আসবাব, কার্পেট ও প্যানেল কঠিন প্রতিফলন শোষণ করে যা একটি ঘরকে রুক্ষ মনে করায়, এমনকি ছবিতে ভালো দেখালেও।\n\nএকক উপাদান রং — এক কাঠ, এক পাথর, এক ধাতু — ঘরকে একটি স্পষ্ট মেরুদণ্ড দেয়। বৈচিত্র্য আসতে পারে টেক্সচার ও আলো থেকে, আর উপাদান বাড়ানোর দরকার নেই। ফলাফল এমন এক স্থান যা সুচিন্তিত মনে হয়, সময়ের সাথে ভালো থাকে, আর ভেতরের মানুষদের মূল ঘটনা হতে দেয়।",
    },
    tags: ["residential", "acoustics", "minimalism"],
  },
  {
    slug: "facades-that-age-well",
    title: {
      en: "Facades that age well",
      bn: "যে ফ্যাসাড সময়ের সাথে ভালো থাকে",
    },
    category: "exterior-design",
    excerpt: {
      en: "Choosing materials and details that look better after a monsoon, not worse.",
      bn: "এমন উপাদান ও বিস্তার বেছে নেওয়া যা বর্ষার পর খারাপ নয়, ভালো দেখায়।",
    },
    cover:
      "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1600&q=80",
    author: { en: "SPACEGRID Editorial", bn: "স্পেসগ্রিড সম্পাদকীয়" },
    date: "2024-05-10",
    readingTime: 4,
    isSample: true,
    body: {
      en: "A facade is judged over decades, not in a render. The best-looking facades in Dhaka are often the ones that have weathered a decade of monsoons and still read as intentional.\n\nThree habits help. First, choose materials whose weathered state is their finished state — lime plaster, brick, board-formed concrete. Second, detail water movement so streaks are designed, not accidental: drips, kerbs and overhangs tell water where to go. Third, avoid materials that promise permanence in a brochure but stain within a year.\n\nA facade designed to age is a facade that does not need an expensive refresh every five years. It also reads as honest — a quality clients and passers-by both feel even if they cannot name it.",
      bn: "একটি ফ্যাসাড রেন্ডারে নয়, দশক ধরে বিচার হয়। ঢাকার সবচেয়ে সুন্দর ফ্যাসাড প্রায়শই সেইগুলো যা এক দশক বর্ষা সহ্য করেছে এবং এখনও সুচিন্তিত মনে হয়।\n\nতিনটি অভ্যাস সাহায্য করে। প্রথমত, এমন উপাদান বেছে নিন যার আবহাওয়া-প্রাপ্ত অবস্থাই তার সমাপ্ত অবস্থা — চুন প্লাস্টার, ইট, বোর্ড-ফর্মড কংক্রিট। দ্বিতীয়ত, জলের গতি এমনভাবে বিস্তারিত করুন যাতে দাগ আকস্মিক নয়, নকশাকৃত: ড্রিপ, কার্ব ও ওভারহ্যাং জলকে তার গন্তব্য জানায়। তৃতীয়ত, এমন উপাদান এড়ান যা ব্রোশিয়ারে স্থায়িনীতার প্রতিশ্রুতি দেয় কিন্তু এক বছরের মধ্যে দাগ ধরে।\n\nবার্ধক্যের জন্য ডিজাইন করা ফ্যাসাড হলো এমন ফ্যাসাড যা পাঁচ বছরে ব্যয়বহুল রিফ্রেশ চায় না। এটি সৎও মনে হয় — এমন গুণ যা গ্রাহক ও পথচারী উভয়ই অনুভব করে, নাম দিতে না পারলেও।",
    },
    tags: ["materials", "maintenance", "facades"],
  },
  {
    slug: "choosing-a-tech-stack-2024",
    title: {
      en: "Choosing a tech stack in 2024",
      bn: "২০২৪-এ একটি টেক স্ট্যাক বেছে নেওয়া",
    },
    category: "technology",
    excerpt: {
      en: "A pragmatic guide for founders choosing between Next.js, Remix, Flutter and friends.",
      bn: "Next.js, Remix, Flutter ও অন্যান্যের মধ্যে বেছে নেওয়া প্রতিষ্ঠাতাদের জন্য একটি বাস্তবসম্মত নির্দেশিকা।",
    },
    cover:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
    author: { en: "SPACEGRID Editorial", bn: "স্পেসগ্রিড সম্পাদকীয়" },
    date: "2024-04-22",
    readingTime: 7,
    isSample: true,
    body: {
      en: "Tech stack choices are rarely permanent, but they are expensive to reverse. The useful question is not which stack is best in the abstract, but which fits your team, your problem and your runway.\n\nIf your team already knows React, Next.js is usually the pragmatic web choice: it covers marketing pages and full applications in one tool, with strong defaults for performance and SEO. For mobile, a cross-platform choice like React Native or Flutter gets you to both stores quickly; go native only when a specific capability demands it.\n\nThe boring parts — database, auth, observability — should be boring. Pick the choice your team can operate at 2am. The exciting parts — the framework your product lives in — are where judgement matters, and that judgement should be anchored in your team's actual skill, not in what is trending this month.",
      bn: "টেক স্ট্যাক পছন্দ কদাচিৎ স্থায়ী হয়, তবে উল্টাতে ব্যয়বহুল। কাজের প্রশ্ন এটা নয় যে বিমূর্তভাবে কোন স্ট্যাক সেরা, বরং যেটি আপনার দল, আপনার সমস্যা ও আপনার রানওয়ের সাথে মানে।\n\nআপনার দল যদি ইতিমধ্যে React জানে, Next.js সাধারণত বাস্তবসম্মত ওয়েব পছন্দ: এটি এক টুলে মার্কেটিং পেজ ও সম্পূর্ণ অ্যাপ ঢাকে, পারফরম্যান্স ও SEO-এর জন্য শক্ত ডিফল্ট সহ। মোবাইলের জন্য React Native বা Flutter-এর মতো ক্রস-প্ল্যাটফর্ম পছন্দ আপনাকে দ্রুত উভয় স্টোরে নিয়ে যায়; নেটিভ যান কেবল যখন নির্দিষ্ট সক্ষমতা দাবি করে।\n\nক্লান্তিকর অংশগুলো — ডেটাবেস, অথ, পর্যবেক্ষণ — ক্লান্তিকর হওয়া উচিত। সেই পছন্দ করুন যা আপনার দল রাত ২টায় পরিচালনা করতে পারে। রোমাঞ্চকর অংশ — যে ফ্রেমওয়ার্কে আপনার পণ্য বাস করে — সেখানেই বিচার গুরুত্বপূর্ণ, আর সেই বিচার হওয়া উচিত আপনার দলের প্রকৃত দক্ষতায় নোঙর করা, এ মাসে যা ট্রেন্ড করছে তাতে নয়।",
    },
    tags: ["tech-stack", "engineering", "founders"],
  },
  {
    slug: "offline-first-apps-bangladesh",
    title: {
      en: "Offline-first apps for Bangladesh",
      bn: "বাংলাদেশের জন্য অফলাইন-ফার্স্ট অ্যাপ",
    },
    category: "software-development",
    excerpt: {
      en: "Designing apps that survive the connectivity reality of rural field work.",
      bn: "গ্রামীণ মাঠ কাজের সংযোগ বাস্তবতা টেকে এমন অ্যাপ ডিজাইন।",
    },
    cover:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&q=80",
    author: { en: "SPACEGRID Editorial", bn: "স্পেসগ্রিড সম্পাদকীয়" },
    date: "2024-03-30",
    readingTime: 5,
    isSample: true,
    body: {
      en: "Field apps in Bangladesh often meet patchy 3G, shared devices and budget Android hardware. An app that assumes always-on connectivity will fail its users within the first hour of field testing.\n\nThe fix is offline-first architecture. Write to a local store immediately, queue outbound syncs, and resolve conflicts with clear rules. Show users their pending and synced states explicitly, so a dropped signal never feels like lost work.\n\nSmall APKs matter too. A 50MB app is a real cost on metered data; aim to stay under 15MB where possible. The discipline of offline-first and small bundles tends to produce better apps even for urban users on good networks.",
      bn: "বাংলাদেশে মাঠ অ্যাপ প্রায়শই অনিয়মিত 3G, ভাগাভাগি ডিভাইস ও বাজেট অ্যান্ড্রয়েড হার্ডওয়্যারে গিয়ে দেখা দেয়। যে অ্যাপ সর্বদা-চালু সংযোগ ধরে নেয়, তা মাঠ পরীক্ষার প্রথম ঘণ্টায় ব্যবহারকারীকে ফেল করবে।\n\nসমাধান হলো অফলাইন-ফার্স্ট আর্কিটেকচার। সাথে সাথে স্থানীয় স্টোরে লিখুন, বাইরের সিঙ্ক সারিবদ্ধ করুন, আর স্পষ্ট নিয়মে দ্বন্দ্ব নিষ্ক্রিয় করুন। ব্যবহারকারীদের তাদের অপেক্ষমাণ ও সিঙ্ককৃত অবস্থা স্পষ্টভাবে দেখান, যাতে বিচ্ছিন্ন সংকেত কখনও হারানো কাজ মনে না হয়।\n\nছোট APK-ও গুরুত্বপূর্ণ। একটি ৫০MB অ্যাপ মিটারড ডেটায় প্রকৃত ব্যয়; সম্ভব হলে ১৫MB-এর নিচে রাখুন। অফলাইন-ফার্স্ট ও ছোট বান্ডলের শৃঙ্খলা ভালো নেটওয়ার্কে শহুরে ব্যবহারকারীর জন্যেও উন্নত অ্যাপ তৈরি করে।",
    },
    tags: ["mobile", "offline", "field-apps"],
  },
  {
    slug: "designing-for-two-languages",
    title: {
      en: "Designing for two languages",
      bn: "দুই ভাষার জন্য ডিজাইন",
    },
    category: "design-inspiration",
    excerpt: {
      en: "What building a bilingual EN/BN site taught us about typography, layout and content.",
      bn: "দ্বিভাষিক EN/BN সাইট বানানো আমাদের টাইপোগ্রাফি, বিন্যাস ও বিষয়বস্তুর কী শিখিয়েছে।",
    },
    cover:
      "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=1600&q=80",
    author: { en: "SPACEGRID Editorial", bn: "স্পেসগ্রিড সম্পাদকীয়" },
    date: "2024-03-12",
    readingTime: 6,
    isSample: true,
    body: {
      en: "A bilingual site is not two monolingual sites sharing a URL. Designing for English and Bangla at the same time changes layout, typography and even content length in surprising ways.\n\nBangla text runs longer than its English equivalent, so fixed-height cards break. We use fluid type and min-heights instead of fixed heights. Headings need more vertical room because the conjuncts in Bangla script climb above and below the baseline.\n\nThe font choice matters enormously. A capable Bangla variable font like Hind Siliguri, paired with Inter for English, keeps the two scripts visually related without forcing one to imitate the other. Finally, write both languages as originals — translating an English site into Bangla reads like a translation, while writing both from a shared brief reads as native in each.",
      bn: "একটি দ্বিভাষিক সাইট এক URL ভাগ করা দুটি একভাষিক সাইট নয়। একই সাথে ইংরেজি ও বাংলার জন্য ডিজাইন করা বিন্যাস, টাইপোগ্রাফি এবং এমনকি বিষয়বস্তুর দৈর্ঘ্যও অপ্রত্যাশিতভাবে বদলায়।\n\nবাংলা লেখা তার ইংরেজি সমতুল্যের চেয়ে দীর্ঘ হয়, তাই নির্দিষ্ট-উচ্চতার কার্ড ভেঙে যায়। আমরা নির্দিষ্ট উচ্চতার বদলে ফ্লুয়েড টাইপ ও min-height ব্যবহার করি। শিরোনামে বেশি উল্লম্ব জায়গা দরকার কারণ বাংলা লিপির যুক্তাক্ষর ভিত্তি রেখার উপরে ও নিচে উঠে।\n\nফন্ট নির্বাচন অত্যন্ত গুরুত্বপূর্ণ। Hind Siliguri-এর মতো সক্ষম বাংলা ভেরিয়েবল ফন্ট, ইংরেজির জন্য Inter-এর সাথে যুক্ত, দুই লিপিকে চাক্ষুষভাবে সম্পর্কিত রাখে অথচ একটিকে অপরটির অনুকরণ করতে বাধ্য করে না। অবশেষে, উভয় ভাষাই মূল হিসেবে লিখুন — একটি ইংরেজি সাইটকে বাংলায় অনুবাদ করলে অনুবাদ মনে হয়, অন্যদিকে এক ভাগাভাগি ব্রিফ থেকে উভয় লেখা প্রতিটিতে মাতৃভাষিক মনে হয়।",
    },
    tags: ["i18n", "typography", "bilingual"],
  },
  {
    slug: "why-we-open-sourced-our-design-tokens",
    title: {
      en: "Why we keep our design tokens in one file",
      bn: "কেন আমরা ডিজাইন টোকেন এক ফাইলে রাখি",
    },
    category: "company-news",
    excerpt: {
      en: "A single source of truth for color, type and spacing keeps design and engineering honest.",
      bn: "রং, টাইপ ও স্পেসিংয়ের জন্য এক সত্য উৎস ডিজাইন ও প্রকৌশলকে সৎ রাখে।",
    },
    cover:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1600&q=80",
    author: { en: "SPACEGRID Editorial", bn: "স্পেসগ্রিড সম্পাদকীয়" },
    date: "2024-02-20",
    readingTime: 4,
    isSample: true,
    body: {
      en: "When design decisions live in a designer's head and a developer's CSS, they drift. The same 'brand blue' becomes five slightly different hexes across a codebase within a year.\n\nOur answer is a single tokens file that both design and engineering read from. Colors, spacing scale, radii and type sizes all start there. Tailwind v4's @theme directive lets us wire these tokens straight into utility classes, so there is no translation step between design and code.\n\nThe payoff is consistency at no extra effort, and a brand that survives team turnover. When a new designer or engineer joins, the tokens file is the first thing we point them to.",
      bn: "যখন ডিজাইন সিদ্ধান্ত একজন ডিজাইনারের মাথায় আর একজন ডেভেলপারের CSS-এ থাকে, তখন তা দূরে সরে যায়। একই 'ব্র্যান্ড নীল' এক বছরের মধ্যে এক কোডবেস জুড়ে পাঁচটি সামান্য ভিন্ন হেক্স হয়ে যায়।\n\nআমাদের উত্তর হলো একক টোকেন ফাইল যা ডিজাইন ও প্রকৌশল উভয়ই পড়ে। রং, স্পেসিং স্কেল, ব্যাসার্ধ ও টাইপ সাইজ — সব সেখান থেকে শুরু। Tailwind v4-এর @theme নির্দেশ আমাদের এই টোকেন সরাসরি ইউটিলিটি ক্লাসে যুক্ত করতে দেয়, যাতে ডিজাইন ও কোডের মধ্যে কোনো অনুবাদ ধাপ না থাকে।\n\nপ্রতিদান হলো কোনো অতিরিক্ত চেষ্টা ছাড়াই সামঞ্জস্য, আর এমন ব্র্যান্ড যা দল পরিবর্তন সহ্য করে। নতুন ডিজাইনার বা প্রকৌশলী যোগ দিলে টোকেন ফাইলই প্রথম যেটি দেখাই।",
    },
    tags: ["design-systems", "tokens", "tailwind"],
  },
  {
    slug: "what-an-architecture-brief-should-contain",
    title: {
      en: "What an architecture brief should contain",
      bn: "একটি স্থাপত্য ব্রিফে যা থাকা উচিত",
    },
    category: "design-inspiration",
    excerpt: {
      en: "A short checklist that turns a vague wish into a design-ready brief.",
      bn: "একটি অস্পষ্ট ইচ্ছাকে নকশা-প্রস্তুত ব্রিফে রূপ দেওয়ার একটি ছোট চেকলিস্ট।",
    },
    cover:
      "https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1600&q=80",
    author: { en: "SPACEGRID Editorial", bn: "স্পেসগ্রিড সম্পাদকীয়" },
    date: "2024-01-30",
    readingTime: 5,
    isSample: true,
    body: {
      en: "A good brief does not demand a solution; it describes a problem richly enough that the right solution becomes findable. The best briefs we receive share a few qualities.\n\nThey describe people before rooms: how many, what ages, what routines, what they want to feel. They state the budget honestly and the constraints clearly — site, by-laws, neighbours. They separate must-haves from nice-to-haves. And they share reference images not as instructions, but as a way to align taste.\n\nA brief that does this turns the first meeting from a guessing game into a productive conversation. The building that follows tends to fit the people who will live in it — which is, after all, the whole point.",
      bn: "একটি ভালো ব্রিফ সমাধান দাবি করে না; এটি সমস্যাটিকে এত সমৃদ্ধভাবে বর্ণনা করে যে সঠিক সমাধান খুঁজে পাওয়া যায়। আমরা যে সেরা ব্রিফগুলো পাই তা কয়েকটি গুণ ভাগ করে।\n\nতা ঘরের আগে মানুষকে বর্ণনা করে: কতজন, কী বয়স, কী রুটিন, কী অনুভব করতে চায়। তা বাজেট সৎভাবে ও শর্ত স্পষ্টভাবে জানায় — স্থান, বিধি, প্রতিবেশী। তা অপরিহার্যকে কাম্য থেকে আলাদা করে। আর তা রেফারেন্স ছবি নির্দেশ হিসেবে নয়, রুচি মেলানোর উপায় হিসেবে ভাগ করে।\n\nএমন ব্রিফ প্রথম সাক্ষাৎকে অনুমান-খেলা থেকে উৎপাদনশীল কথোপকথনে রূপ দেয়। পরবর্তী ভবন তার বাসিন্দাদের সাথে মানায় — যা তো মূল উদ্দেশ্যই।",
    },
    tags: ["brief", "process", "clients"],
  },
];

export const getInsightBySlug = (slug: string): Insight | undefined =>
  insights.find((i) => i.slug === slug);

export const getInsightSlugs = () => insights.map((i) => i.slug);

export const getRelatedInsights = (slug: string, limit = 2): Insight[] => {
  const current = insights.find((i) => i.slug === slug);
  if (!current) return insights.slice(0, limit);
  return insights
    .filter((i) => i.slug !== slug)
    .sort((a, b) => {
      const aMatch = a.category === current.category ? 0 : 1;
      const bMatch = b.category === current.category ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, limit);
};

export const featuredInsight = insights[0];
