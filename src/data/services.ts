import type { Service } from "@/types";

// Sample / illustrative service catalogue. Descriptions are written to
// reflect SPACEGRID's stated business divisions (Architecture & Design,
// Software & Technology, Digital Products) and are owned editorial copy.
export const services: Service[] = [
  {
    slug: "architecture",
    category: "architecture",
    icon: "Building2",
    shortTitle: { en: "Architecture & Planning", bn: "স্থাপত্য ও পরিকল্পনা" },
    shortDescription: {
      en: "Residential, commercial and institutional buildings designed from concept to construction drawings.",
      bn: "আবাসিক, বাণিজ্যিক ও প্রাতিষ্ঠানিক ভবন — ধারণা থেকে নির্মাণ অঙ্কন পর্যন্ত।",
    },
    heroTitle: {
      en: "Architecture that respects context and climate",
      bn: "প্রেক্ষাপট ও জলবায়ুকে সম্মান করে এমন স্থাপত্য",
    },
    heroSubtitle: {
      en: "From the first sketch to the final set of drawings, we shape buildings that are efficient to build and a pleasure to inhabit.",
      bn: "প্রথম স্কেচ থেকে চূড়ান্ত অঙ্কন পর্যন্ত — আমরা এমন ভবন গড়ি যা নির্মাণে সাশ্রয়ী এবং বসবাসে আনন্দদায়ক।",
    },
    overview: {
      en: "Our architecture practice covers the full delivery cycle: site analysis, concept design, design development, statutory approvals and construction documentation. We work closely with structural, MEP and landscape consultants to keep every drawing coordinated and buildable.",
      bn: "আমাদের স্থাপত্য পরিষেবা সম্পূর্ণ ডেলিভারি চক্র জুড়ে বিস্তৃত: স্থান বিশ্লেষণ, ধারণা নকশা, নকশা উন্নয়ন, আইনি অনুমোদন এবং নির্মাণ নথিকরণ। কাঠামোগত, এমইপি ও ভূদৃশ্য পরামর্শকদের সাথে নিবিড়ভাবে কাজ করে প্রতিটি অঙ্কন সমন্বিত ও নির্মাণযোগ্য রাখি।",
    },
    offerings: [
      {
        title: { en: "Residential Architecture", bn: "আবাসিক স্থাপত্য" },
        description: {
          en: "Single-family homes, duplexes, apartments and multi-unit housing designed for privacy, daylight and long-term value.",
          bn: "একক পরিবারের বাসা, ডুপ্লেক্স, অ্যাপার্টমেন্ট ও বহু-ইউনিট আবাসন — গোপনীয়তা, দিবালোক ও দীর্ঘমেয়াদি মূল্যের জন্য।",
        },
      },
      {
        title: { en: "Commercial Architecture", bn: "বাণিজ্যিক স্থাপত্য" },
        description: {
          en: "Office buildings, retail showrooms and mixed-use developments that balance footfall, branding and operational efficiency.",
          bn: "অফিস ভবন, খুচরা শোরুম ও মিশ্র-ব্যবহার উন্নয়ন — যাত্রীপ্রবাহ, ব্র্যান্ডিং ও পরিচালনাগত দক্ষতার ভারসাম্য।",
        },
      },
      {
        title: { en: "Building Planning", bn: "ভবন পরিকল্পনা" },
        description: {
          en: "Land-use optimisation, FAR/coverage studies and setback planning to maximise usable area within local by-laws.",
          bn: "ভূমি-ব্যবহার অপ্টিমাইজেশন, FAR/কভারেজ বিশ্লেষণ ও সেটব্যাক পরিকল্পনা — স্থানীয় বিধিমালার মধ্যে ব্যবহারযোগ্য এলাকা বৃদ্ধি।",
        },
      },
      {
        title: { en: "Floor Plan Design", bn: "ফ্লোর প্ল্যান নকশা" },
        description: {
          en: "Detailed floor plans tuned for circulation, furniture layout, ventilation and future flexibility.",
          bn: "চলাচল, আসবাব বিন্যাস, বায়ুচলাচল ও ভবিষ্যৎ নমনীয়তার জন্য বিস্তারিত ফ্লোর প্ল্যান।",
        },
      },
      {
        title: { en: "2D Drawings", bn: "টু-ডি অঙ্কন" },
        description: {
          en: "Plans, sections, elevations and detail drawings produced to construction-document standard.",
          bn: "প্ল্যান, সেকশন, এলিভেশন ও বিস্তারিত অঙ্কন — নির্মাণ-নথি মান অনুযায়ী।",
        },
      },
      {
        title: {
          en: "3D Architectural Visualization",
          bn: "থ্রিডি স্থাপত্য ভিজ্যুয়ালাইজেশন",
        },
        description: {
          en: "Photoreal renders and animated walkthroughs that let clients experience a building before it is built.",
          bn: "ফটোরিয়েলিস্টিক রেন্ডার ও অ্যানিমেটেড ওয়াক-থ্রু — নির্মাণের আগেই ভবন অনুভব করার সুবিধা।",
        },
      },
    ],
    benefits: [
      {
        en: "Coordinated drawings that reduce on-site confusion and rework.",
        bn: "সমন্বিত অঙ্কন যা কাজের জায়গায় বিভ্রান্তি ও পুনরায় কাজ কমায়।",
      },
      {
        en: "Climate-aware design tuned for Dhaka's heat, humidity and rainfall.",
        bn: "ঢাকার তাপ, আর্দ্রতা ও বৃষ্টিপাতের জন্য উপযুক্ত জলবায়ু-সচেতন নকশা।",
      },
      {
        en: "Clear approval-ready documentation for RAJUK, Paurashava and local authorities.",
        bn: "রাজুক, পৌরসভা ও স্থানীয় কর্তৃপক্ষের জন্য স্পষ্ট অনুমোদন-প্রস্তুত নথিপত্র।",
      },
      {
        en: "Honest cost and material guidance from concept onward.",
        bn: "ধারণা থেকেই সৎ ব্যয় ও উপাদান নির্দেশনা।",
      },
    ],
    process: [
      {
        title: { en: "Discover", bn: "আবিষ্কার" },
        description: {
          en: "Site visit, brief, budget and regulatory constraints are mapped together.",
          bn: "স্থান পরিদর্শন, ব্রিফ, বাজেট ও নিয়ন্ত্রক শর্ত একসাথে চিহ্নিত করা হয়।",
        },
      },
      {
        title: { en: "Strategy", bn: "কৌশল" },
        description: {
          en: "Massing options, FAR study and programme zoning are tested before committing.",
          bn: "মাসিং বিকল্প, FAR বিশ্লেষণ ও প্রোগ্রাম জোনিং চূড়ান্তকরণের আগে যাচাই করা হয়।",
        },
      },
      {
        title: { en: "Design", bn: "নকশা" },
        description: {
          en: "Concept, design development and construction drawings are produced in sequence.",
          bn: "ধারণা, নকশা উন্নয়ন ও নির্মাণ অঙ্কন ক্রমানুসারে তৈরি হয়।",
        },
      },
      {
        title: { en: "Approvals", bn: "অনুমোদন" },
        description: {
          en: "Drawings are packaged for statutory submission and followed up to sanction.",
          bn: "অঙ্কন আইনি জমার জন্য প্যাকেজ করা হয় এবং অনুমোদন পর্যন্ত অনুসরণ করা হয়।",
        },
      },
      {
        title: { en: "Support", bn: "সহায়তা" },
        description: {
          en: "Tender support and periodic site visits keep the built result true to design.",
          bn: "টেন্ডার সহায়তা ও পর্যায়ক্রমিক স্থান পরিদর্শন নকশার সাথে নির্মিত ফলাফল মিলিয়ে রাখে।",
        },
      },
    ],
    faqs: [
      {
        question: {
          en: "Do you handle RAJUK and local authority approvals?",
          bn: "আপনারা কি রাজুক ও স্থানীয় কর্তৃপক্ষের অনুমোদন সামলান?",
        },
        answer: {
          en: "Yes. We prepare approval-ready drawing sets and can coordinate submission on your behalf, though final sanction depends on the authority.",
          bn: "হ্যাঁ। আমরা অনুমোদন-প্রস্তুত অঙ্কন সেট তৈরি করি এবং আপনার পক্ষে জমা দেওয়ার সমন্বয় করতে পারি, তবে চূড়ান্ত অনুমোদন কর্তৃপক্ষের উপর নির্ভরশীল।",
        },
      },
      {
        question: {
          en: "Can you work from an existing sketch or reference image?",
          bn: "আপনারা কি বিদ্যমান স্কেচ বা রেফারেন্স ছবি থেকে কাজ করতে পারেন?",
        },
        answer: {
          en: "Absolutely. Share sketches, mood images or even a hand-drawn plan and we will develop it into a coordinated design.",
          bn: "অবশ্যই। স্কেচ, মুড ইমেজ বা হাতে আঁকা প্ল্যান শেয়ার করুন — আমরা সেটি সমন্বিত নকশায় রূপ দেব।",
        },
      },
      {
        question: {
          en: "What software do you deliver drawings in?",
          bn: "আপনারা কোন সফটওয়্যারে অঙ্কন দেন?",
        },
        answer: {
          en: "Production drawings are delivered in AutoCAD/Revit; 3D work in SketchUp, 3ds Max and Lumion. Files are provided in editable formats where agreed.",
          bn: "উৎপাদন অঙ্কন AutoCAD/Revit-এ; 3D কাজ SketchUp, 3ds Max ও Lumion-এ দেওয়া হয়। সম্মত ক্ষেত্রে ফাইল এডিটযোগ্য ফরম্যাটে দেওয়া হয়।",
        },
      },
    ],
  },
  {
    slug: "interior-design",
    category: "interior-design",
    icon: "Sofa",
    shortTitle: { en: "Interior Design", bn: "অন্তঃস্থল নকশা" },
    shortDescription: {
      en: "Considered interiors for homes, offices, retail and hospitality — from layout to lighting.",
      bn: "বাসা, অফিস, খুচরা ও আতিথেয়তার জন্য সুচিন্তিত অন্তঃস্থল — বিন্যাস থেকে আলোর নকশা পর্যন্ত।",
    },
    heroTitle: {
      en: "Interiors that feel inevitable",
      bn: "যে অন্তঃস্থল মনে হয় এমনটাই হওয়ার কথা ছিল",
    },
    heroSubtitle: {
      en: "We design spaces around how people actually live and work — calm, functional and quietly distinctive.",
      bn: "মানুষ আসলে যেভাবে বাসে ও কাজ করে — সেই অনুযায়ী স্থান গড়ি: শান্ত, কার্যকর এবং স্মূলভাবে স্বতন্ত্র।",
    },
    overview: {
      en: "Our interior design service covers space planning, material and palette selection, fixed joinery, lighting concepts, furniture specification and styling. We deliver concept boards, 2D layouts, 3D views and a furniture schedule you can hand to a contractor.",
      bn: "আমাদের অন্তঃস্থল নকশা পরিষেবা স্থান পরিকল্পনা, উপাদান ও রং নির্বাচন, স্থায়ী কাঠাম্য, আলোর ধারণা, আসবাব স্পেসিফিকেশন ও স্টাইলিং জুড়ে বিস্তৃত। আমরা ধারণা বোর্ড, 2D বিন্যাস, 3D ভিউ ও একটি আসবাব সূচি দেই যা আপনি ঠিকাদারকে দিতে পারেন।",
    },
    offerings: [
      {
        title: { en: "Residential Interiors", bn: "আবাসিক অন্তঃস্থল" },
        description: {
          en: "Apartments and houses designed for comfort, storage and everyday flow.",
          bn: "আরাম, সংরক্ষণ ও দৈনন্দিন চলাচলের জন্য অ্যাপার্টমেন্ট ও বাড়ির নকশা।",
        },
      },
      {
        title: { en: "Office Interiors", bn: "অফিস অন্তঃস্থল" },
        description: {
          en: "Workplaces tuned for focus, collaboration and brand expression.",
          bn: "মনোযোগ, সহযোগিতা ও ব্র্যান্ড প্রকাশের জন্য কর্মক্ষেত্র নকশা।",
        },
      },
      {
        title: { en: "Commercial Interiors", bn: "বাণিজ্যিক অন্তঃস্থল" },
        description: {
          en: "Showrooms, clinics and retail environments engineered for customer journey.",
          bn: "শোরুম, ক্লিনিক ও খুচরা পরিবেশ — গ্রাহক যাত্রার জন্য ডিজাইন করা।",
        },
      },
      {
        title: {
          en: "Restaurant & Hospitality",
          bn: "রেস্তোরাঁ ও আতিথেয়তা",
        },
        description: {
          en: "Cafés, restaurants and boutique stays where ambience is the product.",
          bn: "ক্যাফে, রেস্তোরাঁ ও বুটিক থাকা — যেখানে পরিবেশই মূল পণ্য।",
        },
      },
      {
        title: { en: "Space Planning", bn: "স্থান পরিকল্পনা" },
        description: {
          en: "Zoning, circulation and furniture layouts that squeeze the most from every square foot.",
          bn: "জোনিং, চলাচল ও আসবাব বিন্যাস — প্রতি বর্গফুট থেকে সর্বোচ্চ আদায়।",
        },
      },
      {
        title: {
          en: "Furniture & Lighting Concepts",
          bn: "আসবাব ও আলোর ধারণা",
        },
        description: {
          en: "Palette, finishes, fixture selection and a sourcing-ready schedule.",
          bn: "রং, ফিনিশ, ফিক্সচার নির্বাচন ও সোর্সিং-প্রস্তুত সূচি।",
        },
      },
    ],
    benefits: [
      {
        en: "Layouts tested against real furniture and circulation, not just aesthetics.",
        bn: "বিন্যাস শুধু নান্দনিকতা নয়, বাস্তব আসবাব ও চলাচলের সাথে যাচাই করা।",
      },
      {
        en: "Material palettes chosen for Dhaka's humidity and maintenance reality.",
        bn: "ঢাকার আর্দ্রতা ও রক্ষণাবেক্ষণ বাস্তবতার জন্য উপাদান নির্বাচন।",
      },
      {
        en: "A single point of accountability from concept to styling.",
        bn: "ধারণা থেকে স্টাইলিং পর্যন্ত একক জবাবদিহিতা।",
      },
      {
        en: "Editable 3D views so you can approve before a single wall is moved.",
        bn: "এডিটযোগ্য 3D ভিউ — যাতে একটি দেয়াল সরানোর আগেই আপনি অনুমোদন দিতে পারেন।",
      },
    ],
    process: [
      {
        title: { en: "Discover", bn: "আবিষ্কার" },
        description: {
          en: "We learn your routines, taste, storage needs and budget.",
          bn: "আপনার রুটিন, পছন্দ, সংরক্ষণ প্রয়োজন ও বাজেট বোঝা হয়।",
        },
      },
      {
        title: { en: "Strategy", bn: "কৌশল" },
        description: {
          en: "Space planning options and a direction board are presented.",
          bn: "স্থান পরিকল্পনা বিকল্প ও একটি দিকনির্দেশক বোর্ড উপস্থাপন করা হয়।",
        },
      },
      {
        title: { en: "Design", bn: "নকশা" },
        description: {
          en: "3D views, palettes, lighting and furniture schedule are finalised.",
          bn: "3D ভিউ, রং, আলো ও আসবাব সূচি চূড়ান্ত করা হয়।",
        },
      },
      {
        title: { en: "Procure", bn: "সংগ্রহ" },
        description: {
          en: "We help source materials, fixtures and furniture within budget.",
          bn: "বাজেটের মধ্যে উপাদান, ফিক্সচার ও আসবাব সংগ্রহে সহায়তা করা হয়।",
        },
      },
      {
        title: { en: "Style", bn: "স্টাইল" },
        description: {
          en: "Final styling and handover bring the design to life.",
          bn: "চূড়ান্ত স্টাইলিং ও হস্তান্তর নকশাকে বাস্তবে আনে।",
        },
      },
    ],
    faqs: [
      {
        question: {
          en: "Can you work with an existing apartment I'm renting?",
          bn: "আমি ভাড়ায় থাকি — আপনারা কি বিদ্যমান ফ্ল্যাট নিয়ে কাজ করেন?",
        },
        answer: {
          en: "Yes. We design renter-friendly solutions with removable joinery and lighting that move with you.",
          bn: "হ্যাঁ। অপসারণযোগ্য কাঠাম্য ও আলো সহ ভাড়াটে-বান্ধব সমাধান করি যা আপনার সাথে চলে যায়।",
        },
      },
      {
        question: {
          en: "Do you supply furniture or only design?",
          bn: "আপনারা কি আসবাব সরবরাহ করেন নাকি শুধু নকশা করেন?",
        },
        answer: {
          en: "We focus on design and specification, but can coordinate sourcing and procurement as an added service.",
          bn: "আমরা নকশা ও স্পেসিফিকেশনে মনোযোগী, তবে অতিরিক্ত পরিষেবা হিসেবে সোর্সিং ও প্রকিউরমেন্ট সমন্বয় করতে পারি।",
        },
      },
    ],
  },
  {
    slug: "exterior-design",
    category: "exterior-design",
    icon: "Trees",
    shortTitle: { en: "Exterior Design", bn: "বহিঃস্থল নকশা" },
    shortDescription: {
      en: "Facades, landscapes and 3D exterior visualization that give buildings their public face.",
      bn: "ফ্যাসাড, ভূদৃশ্য ও 3D বহিঃস্থল ভিজ্যুয়ালাইজেশন — ভবনের জনসম্মুখ তৈরিতে।",
    },
    heroTitle: {
      en: "The face your building shows the street",
      bn: "আপনার ভবন যে মুখ রাস্তায় দেখায়",
    },
    heroSubtitle: {
      en: "Facades, landscape and material studies that lift curb appeal and protect against Dhaka's weather.",
      bn: "ফ্যাসাড, ভূদৃশ্য ও উপাদান বিশ্লেষণ — যা বাহ্যিক আকর্ষণ বাড়ায় এবং ঢাকার আবহাওয়ার বিরুদ্ধে রক্ষা করে।",
    },
    overview: {
      en: "Exterior design ties architecture, climate and brand together. We design facades, entrance compositions, boundary walls and landscape that age gracefully, resist monsoon weathering and look intentional from every angle.",
      bn: "বহিঃস্থল নকশা স্থাপত্য, জলবায়ু ও ব্র্যান্ডকে একসুতোয় গাঁথে। আমরা ফ্যাসাড, প্রবেশদ্বার রচনা, সীমানা দেয়াল ও ভূদৃশ্য গড়ি যা সময়ের সাথে সুন্দর হয়, বর্ষার ক্ষয় সহ্য করে এবং প্রতিটি কোণ থেকে সুচিন্তিত দেখায়।",
    },
    offerings: [
      {
        title: { en: "Residential Exteriors", bn: "আবাসিক বহিঃস্থল" },
        description: {
          en: "House facades, gates, compound walls and entrance compositions.",
          bn: "বাড়ির ফ্যাসাড, গেট, চারপাশের দেয়াল ও প্রবেশদ্বার রচনা।",
        },
      },
      {
        title: { en: "Commercial Exteriors", bn: "বাণিজ্যিক বহিঃস্থল" },
        description: {
          en: "Showroom fronts, signage integration and branded facade systems.",
          bn: "শোরুম সামনের অংশ, সাইনেজ সমন্বয় ও ব্র্যান্ডেড ফ্যাসাড ব্যবস্থা।",
        },
      },
      {
        title: { en: "Building Facade", bn: "ভবন ফ্যাসাড" },
        description: {
          en: "Curtain wall, cladding and rainscreen studies tuned for sun and rain.",
          bn: "কার্টেন ওয়াল, ক্ল্যাডিং ও রেইনস্ক্রিন বিশ্লেষণ — রোদ ও বৃষ্টির জন্য।",
        },
      },
      {
        title: { en: "Landscape Design", bn: "ভূদৃশ্য নকশা" },
        description: {
          en: "Planting, paving, water features and outdoor lighting concepts.",
          bn: "উদ্ভিদ, পেভিং, জল উপাদান ও বাহ্যিক আলোর ধারণা।",
        },
      },
      {
        title: {
          en: "3D Exterior Visualization",
          bn: "থ্রিডি বহিঃস্থল ভিজ্যুয়ালাইজেশন",
        },
        description: {
          en: "Day, dusk and night renders plus material close-ups for decision-making.",
          bn: "দিন, গোধূলি ও রাতের রেন্ডার এবং সিদ্ধান্তের জন্য উপাদান ক্লোজ-আপ।",
        },
      },
    ],
    benefits: [
      {
        en: "Facades engineered for monsoon durability, not just render appeal.",
        bn: "ফ্যাসাড রেন্ডার আকর্ষণ নয়, বর্ষা স্থায়িনীতার জন্য ডিজাইন করা।",
      },
      {
        en: "Landscape choices that thrive in Dhaka's climate.",
        bn: "ঢাকার জলবায়ুতে টিকে থাকা ভূদৃশ্য নির্বাচন।",
      },
      {
        en: "Signage and facade designed as one composition.",
        bn: "সাইনেজ ও ফ্যাসাড এক সংযোজন হিসেবে ডিজাইন।",
      },
      {
        en: "Realistic day/dusk renders to commit with confidence.",
        bn: "বাস্তবসম্মত দিন/গোধূলি রেন্ডার — আত্মবিশ্বাসে চূড়ান্তকরণে।",
      },
    ],
    process: [
      {
        title: { en: "Discover", bn: "আবিষ্কার" },
        description: {
          en: "Street context, climate exposure and brand cues are mapped.",
          bn: "রাস্তার প্রেক্ষাপট, জলবায়ু প্রকাশ ও ব্র্যান্ড ইঙ্গিত চিহ্নিত করা হয়।",
        },
      },
      {
        title: { en: "Strategy", bn: "কৌশল" },
        description: {
          en: "Facade massing, material palette and landscape direction are set.",
          bn: "ফ্যাসাড মাসিং, উপাদান রং ও ভূদৃশ্য দিক নির্ধারিত হয়।",
        },
      },
      {
        title: { en: "Design", bn: "নকশা" },
        description: {
          en: "Elevations, sections and 3D renders are produced.",
          bn: "এলিভেশন, সেকশন ও 3D রেন্ডার তৈরি হয়।",
        },
      },
      {
        title: { en: "Detail", bn: "বিস্তার" },
        description: {
          en: "Material schedules and joinery details follow for execution.",
          bn: "কার্যকরণের জন্য উপাদান সূচি ও কাঠাম্য বিস্তার অনুসরণ করে।",
        },
      },
      {
        title: { en: "Deliver", bn: "প্রদান" },
        description: {
          en: "Final drawing set and visual package are handed over.",
          bn: "চূড়ান্ত অঙ্কন সেট ও ভিজ্যুয়াল প্যাকেজ হস্তান্তর করা হয়।",
        },
      },
    ],
    faqs: [
      {
        question: {
          en: "Can you redesign an existing facade without touching the structure?",
          bn: "কাঠামো না ছুঁয়ে কি বিদ্যমান ফ্যাসাড নতুন ডিজাইন করা যায়?",
        },
        answer: {
          en: "Often, yes. Lightweight cladding, paint, signage and lighting can transform a facade while the structural shell stays untouched.",
          bn: "প্রায়শই হ্যাঁ। হালকা ক্ল্যাডিং, রং, সাইনেজ ও আলো কাঠামো অপরিবর্তিত রেখেই ফ্যাসাড বদলে দিতে পারে।",
        },
      },
      {
        question: {
          en: "Do you provide night-time renders for lighting design?",
          bn: "আলোর নকশার জন্য কি রাতের রেন্ডার দেন?",
        },
        answer: {
          en: "Yes, day, dusk and night renders are a standard part of the exterior package.",
          bn: "হ্যাঁ, দিন, গোধূলি ও রাতের রেন্ডার বহিঃস্থল প্যাকেজের মানক অংশ।",
        },
      },
    ],
  },
  {
    slug: "software-development",
    category: "software-development",
    icon: "Code2",
    shortTitle: { en: "Software Development", bn: "সফটওয়্যার উন্নয়ন" },
    shortDescription: {
      en: "Custom software, automation, ERP/CRM and SaaS built to scale with your business.",
      bn: "কাস্টম সফটওয়্যার, অটোমেশন, ERP/CRM ও SaaS — আপনার ব্যবসার সাথে বাড়তে।",
    },
    heroTitle: {
      en: "Software that fits your business, not the other way round",
      bn: "সফটওয়্যার যা আপনার ব্যবসার সাথে মানায়, উল্টো নয়",
    },
    heroSubtitle: {
      en: "We build maintainable systems with clean architecture, automated tests and clear documentation so your team can own them long after launch.",
      bn: "আমরা পরিচ্ছন্ন আর্কিটেকচার, স্বয়ংক্রিয় পরীক্ষা ও স্পষ্ট নথি সহ রক্ষণাবেক্ষণযোগ্য সিস্টেম গড়ি — যাতে আপনার দল চালু হওয়ার অনেক পরেও মালিক হতে পারে।",
    },
    overview: {
      en: "From internal tools to multi-tenant SaaS, we engineer software with TypeScript, Python or Go on the backend and a modern React-based frontend. We bring structure to ambiguous problems: discovery workshops, data modelling, API design, then iterative delivery.",
      bn: "অভ্যন্তরীণ টুল থেকে মাল্টি-টেন্যান্ট SaaS পর্যন্ত — আমরা ব্যাকএন্ডে TypeScript, Python বা Go এবং আধুনিক React-ভিত্তিক ফ্রন্টএন্ড নিয়ে সফটওয়্যার গড়ি। অস্পষ্ট সমস্যায় আমরা কাঠামো আনি: আবিষ্কার ওয়ার্কশপ, ডেটা মডেলিং, API নকশা, তারপর পুনরাবৃত্তিমূলক ডেলিভারি।",
    },
    offerings: [
      {
        title: { en: "Custom Software", bn: "কাস্টম সফটওয়্যার" },
        description: {
          en: "Bespoke systems built around your exact workflow and data.",
          bn: "আপনার সঠিক ওয়ার্কফ্লো ও ডেটার চারপাশে তৈরি স্বনির্মিত সিস্টেম।",
        },
      },
      {
        title: { en: "Business Automation", bn: "ব্যবসা অটোমেশন" },
        description: {
          en: "Automate repetitive tasks, notifications, reports and approvals.",
          bn: "পুনরাবৃত্তিমূলক কাজ, বিজ্ঞপ্তি, রিপোর্ট ও অনুমোদন স্বয়ংক্রিয় করুন।",
        },
      },
      {
        title: { en: "ERP", bn: "ইআরপি" },
        description: {
          en: "Integrated modules for inventory, sales, HR and finance.",
          bn: "ইনভেন্টরি, বিক্রয়, এইচআর ও অর্থের জন্য সমন্বিত মডিউল।",
        },
      },
      {
        title: { en: "CRM", bn: "সিআরএম" },
        description: {
          en: "Pipeline, contacts and customer history in one place.",
          bn: "পাইপলাইন, পরিচিতি ও গ্রাহক ইতিহাস — এক স্থানে।",
        },
      },
      {
        title: { en: "SaaS Development", bn: "সাস উন্নয়ন" },
        description: {
          en: "Multi-tenant platforms with billing, roles and onboarding.",
          bn: "বিলিং, রোল ও অনবোর্ডিং সহ মাল্টি-টেন্যান্ট প্ল্যাটফর্ম।",
        },
      },
      {
        title: { en: "API Integration", bn: "এপিআই সমন্বয়" },
        description: {
          en: "Connect existing systems through well-documented APIs.",
          bn: "সুনথিভুক্ত API-এর মাধ্যমে বিদ্যমান সিস্টেম সংযুক্ত করুন।",
        },
      },
    ],
    benefits: [
      {
        en: "Code you actually own — no lock-in to a proprietary platform.",
        bn: "কোড যা আপনারই — কোনো মালিকানাধীন প্ল্যাটফর্মে আটকে না থেকে।",
      },
      {
        en: "Tested, documented and deployable on your own infrastructure.",
        bn: "পরীক্ষিত, নথিভুক্ত ও আপনার নিজ অবকাঠামোতে ডিপ্লয়যোগ্য।",
      },
      {
        en: "Honest estimates and a visible backlog you can steer.",
        bn: "সৎ অনুমান ও একটি দৃশ্যমান ব্যাকলগ যা আপনি চালাতে পারেন।",
      },
      {
        en: "Architecture that scales from 10 users to 10,000 without a rewrite.",
        bn: "আর্কিটেকচার যা ১০ থেকে ১০,০০০ ব্যবহারকারীতে পুনর্লিখন ছাড়াই বাড়ে।",
      },
    ],
    process: [
      {
        title: { en: "Discover", bn: "আবিষ্কার" },
        description: {
          en: "Workshops to map users, data flows and success metrics.",
          bn: "ব্যবহারকারী, ডেটা প্রবাহ ও সাফল্য মাপকাঠি চিহ্নিত ওয়ার্কশপ।",
        },
      },
      {
        title: { en: "Strategy", bn: "কৌশল" },
        description: {
          en: "Architecture, tech stack and roadmap are agreed before code.",
          bn: "কোডের আগে আর্কিটেকচার, টেক স্ট্যাক ও রোডম্যাপ নির্ধারিত হয়।",
        },
      },
      {
        title: { en: "Build", bn: "নির্মাণ" },
        description: {
          en: "Two-week iterations with demoable increments.",
          bn: "দুই সপ্তাহের পুনরাবৃত্তি — প্রতিটিতে ডেমোযোগ্য অগ্রগতি।",
        },
      },
      {
        title: { en: "Launch", bn: "চালু" },
        description: {
          en: "CI/CD, monitoring and a runbook are set up for go-live.",
          bn: "CI/CD, মনিটরিং ও রানবুক চালুর জন্য সেট আপ করা হয়।",
        },
      },
      {
        title: { en: "Grow", bn: "বৃদ্ধি" },
        description: {
          en: "We iterate on analytics and feedback after launch.",
          bn: "চালুর পর অ্যানালিটিক্স ও প্রতিক্রিয়া থেকে উন্নয়ন করা হয়।",
        },
      },
    ],
    faqs: [
      {
        question: {
          en: "Who owns the source code?",
          bn: "সোর্স কোডের মালিক কে?",
        },
        answer: {
          en: "You do. On project completion, the codebase is handed over with documentation and deployment instructions.",
          bn: "আপনি। প্রকল্প সমাপ্তিতে কোডবেস নথিপত্র ও ডিপ্লয়মেন্ট নির্দেশনা সহ হস্তান্তর করা হয়।",
        },
      },
      {
        question: {
          en: "Can you take over an existing codebase?",
          bn: "আপনারা কি বিদ্যমান কোডবেস গ্রহণ করতে পারেন?",
        },
        answer: {
          en: "Yes. We start with a code audit, document the state, then propose a stabilization and feature plan.",
          bn: "হ্যাঁ। আমরা একটি কোড অডিট দিয়ে শুরু করি, অবস্থা নথিভুক্ত করি, তারপর স্থিতিশীলকরণ ও ফিচার পরিকল্পনা দেই।",
        },
      },
    ],
  },
  {
    slug: "web-development",
    category: "web-development",
    icon: "Globe",
    shortTitle: { en: "Web Development", bn: "ওয়েব উন্নয়ন" },
    shortDescription: {
      en: "Corporate, business, e-commerce and web applications — fast, accessible and SEO-ready.",
      bn: "কর্পোরেট, বিজনেস, ই-কমার্স ও ওয়েব অ্যাপ — দ্রুত, অভিগম্য ও SEO-প্রস্তুত।",
    },
    heroTitle: {
      en: "Websites that load fast and rank well",
      bn: "ওয়েবসাইট যা দ্রুত লোড হয় এবং ভালো র‍্যাঙ্ক করে",
    },
    heroSubtitle: {
      en: "From marketing sites to full web apps, we build with Next.js and modern web standards — optimized for Core Web Vitals and accessibility.",
      bn: "মার্কেটিং সাইট থেকে সম্পূর্ণ ওয়েব অ্যাপ পর্যন্ত — Next.js ও আধুনিক ওয়েব মান দিয়ে গড়ি, Core Web Vitals ও অভিগম্যতার জন্য অপ্টিমাইজড।",
    },
    overview: {
      en: "Our web team builds marketing sites, business portals, e-commerce storefronts and full web applications. We use Next.js, React, TypeScript and edge-deployable runtimes to deliver fast, SEO-friendly experiences with strong accessibility and clean CMS integration where needed.",
      bn: "আমাদের ওয়েব দল মার্কেটিং সাইট, বিজনেস পোর্টাল, ই-কমার্স স্টোরফ্রন্ট ও সম্পূর্ণ ওয়েব অ্যাপ তৈরি করে। আমরা Next.js, React, TypeScript ও এজ-ডিপ্লয়যোগ্য রানটাইম ব্যবহার করে দ্রুত, SEO-বান্ধব অভিজ্ঞতা দেই — শক্তিশালী অভিগম্যতা ও প্রয়োজনে পরিচ্ছন্ন CMS সমন্বয় সহ।",
    },
    offerings: [
      {
        title: { en: "Corporate Websites", bn: "কর্পোরেট ওয়েবসাইট" },
        description: {
          en: "Brand-led sites that communicate credibility and capability.",
          bn: "ব্র্যান্ড-চালিত সাইট যা বিশ্বাসযোগ্যতা ও সক্ষমতা জানায়।",
        },
      },
      {
        title: { en: "Business Websites", bn: "বিজনেস ওয়েবসাইট" },
        description: {
          en: "Lead-focused sites for services and small businesses.",
          bn: "পরিষেবা ও ছোট ব্যবসার জন্য লিড-কেন্দ্রিক সাইট।",
        },
      },
      {
        title: { en: "E-commerce", bn: "ই-কমার্স" },
        description: {
          en: "Storefronts with payments, shipping and inventory.",
          bn: "পেমেন্ট, শিপিং ও ইনভেন্টরি সহ স্টোরফ্রন্ট।",
        },
      },
      {
        title: { en: "Landing Pages", bn: "ল্যান্ডিং পেজ" },
        description: {
          en: "High-converting campaign pages built in days.",
          bn: "কয়েক দিনে তৈরি উচ্চ-রূপান্তর ক্যাম্পেইন পেজ।",
        },
      },
      {
        title: { en: "Web Applications", bn: "ওয়েব অ্যাপ্লিকেশন" },
        description: {
          en: "Dashboards, portals and tools with auth and roles.",
          bn: "অথ ও রোল সহ ড্যাশবোর্ড, পোর্টাল ও টুল।",
        },
      },
      {
        title: { en: "Full-stack", bn: "ফুল-স্ট্যাক" },
        description: {
          en: "Frontend, API and database delivered as one system.",
          bn: "ফ্রন্টএন্ড, API ও ডেটাবেস — এক সিস্টেমে।",
        },
      },
    ],
    benefits: [
      {
        en: "Core Web Vitals tuned for search ranking.",
        bn: "সার্চ র‍্যাঙ্কের জন্য Core Web Vitals টিউনড।",
      },
      {
        en: "Accessibility audited against WCAG basics.",
        bn: "WCAG ভিত্তির বিরুদ্ধে অভিগম্যতা যাচাই।",
      },
      {
        en: "CMS-friendly architecture so non-developers can edit.",
        bn: "CMS-বান্ধব আর্কিটেকচার — যাতে অ-ডেভেলপাররা সম্পাদনা করতে পারে।",
      },
      {
        en: "Edge-ready delivery for global performance.",
        bn: "বিশ্বব্যাপী পারফরম্যান্সের জন্য এজ-প্রস্তুত ডেলিভারি।",
      },
    ],
    process: [
      {
        title: { en: "Discover", bn: "আবিষ্কার" },
        description: {
          en: "Goals, audience and content are mapped.",
          bn: "লক্ষ্য, শ্রোতা ও বিষয়বস্তু চিহ্নিত করা হয়।",
        },
      },
      {
        title: { en: "Strategy", bn: "কৌশল" },
        description: {
          en: "Sitemap, IA and tech stack are decided.",
          bn: "সাইটম্যাপ, তথ্য-স্থাপত্য ও টেক স্ট্যাক নির্ধারিত হয়।",
        },
      },
      {
        title: { en: "Design", bn: "নকশা" },
        description: {
          en: "Wireframes and UI are designed and approved.",
          bn: "ওয়্যারফ্রেম ও UI নকশা ও অনুমোদন করা হয়।",
        },
      },
      {
        title: { en: "Build", bn: "নির্মাণ" },
        description: {
          en: "Pages and features are built in priority order.",
          bn: "পেজ ও ফিচার অগ্রাধিকার ক্রমে নির্মিত হয়।",
        },
      },
      {
        title: { en: "Launch", bn: "চালু" },
        description: {
          en: "QA, analytics and SEO are verified before go-live.",
          bn: "চালুর আগে QA, অ্যানালিটিক্স ও SEO যাচাই করা হয়।",
        },
      },
    ],
    faqs: [
      {
        question: {
          en: "Can I edit content myself after launch?",
          bn: "চালুর পর কি আমি নিজে বিষয়বস্তু সম্পাদনা করতে পারব?",
        },
        answer: {
          en: "Yes. We can integrate a headless CMS so your team updates copy, images and blog posts without touching code.",
          bn: "হ্যাঁ। আমরা একটি হেডলেস CMS সমন্বয় করতে পারি যাতে আপনার দল কোড না ছুঁয়েই কপি, ছবি ও ব্লগ আপডেট করতে পারে।",
        },
      },
      {
        question: {
          en: "Do you handle hosting and domains?",
          bn: "আপনারা কি হোস্টিং ও ডোমেইন সামলান?",
        },
        answer: {
          en: "We configure and deploy to your preferred platform (e.g. Vercel, a VPS) and can manage it on retainer.",
          bn: "আমরা আপনার পছন্দের প্ল্যাটফর্মে (যেমন Vercel, VPS) কনফিগার ও ডিপ্লয় করি এবং রিটেইনারে পরিচালনা করতে পারি।",
        },
      },
    ],
  },
  {
    slug: "mobile-app-development",
    category: "mobile-app-development",
    icon: "Smartphone",
    shortTitle: { en: "Mobile App Development", bn: "মোবাইল অ্যাপ উন্নয়ন" },
    shortDescription: {
      en: "Android, iOS and cross-platform apps with offline-friendly design and mobile API integration.",
      bn: "Android, iOS ও ক্রস-প্ল্যাটফর্ম অ্যাপ — অফলাইন-বান্ধব নকশা ও মোবাইল API সমন্বয় সহ।",
    },
    heroTitle: {
      en: "Mobile apps built for Bangladesh and beyond",
      bn: "বাংলাদেশ ও তার বাইরের জন্য মোবাইল অ্যাপ",
    },
    heroSubtitle: {
      en: "From lightweight utility apps to complex business platforms, we ship native and cross-platform apps tuned for low-bandwidth networks.",
      bn: "হালকা ইউটিলিটি অ্যাপ থেকে জটিল বিজনেস প্ল্যাটফর্ম পর্যন্ত — আমরা নেটিভ ও ক্রস-প্ল্যাটফর্ম অ্যাপ তৈরি করি, কম-ব্যান্ডউইথ নেটওয়ার্কের জন্য টিউনড।",
    },
    overview: {
      en: "We build mobile apps using React Native or Flutter for cross-platform delivery, and native Swift/Kotlin where performance demands it. Our process covers UX, offline-first data handling, push notifications, store submission and post-launch monitoring.",
      bn: "আমরা ক্রস-প্ল্যাটফর্ম ডেলিভারির জন্য React Native বা Flutter এবং পারফরম্যান্স প্রয়োজনে নেটিভ Swift/Kotlin দিয়ে মোবাইল অ্যাপ গড়ি। আমাদের প্রক্রিয়া UX, অফলাইন-ফার্স্ট ডেটা ব্যবস্থাপনা, পুশ বিজ্ঞপ্তি, স্টোর জমা ও চালু-পরবর্তী মনিটরিং জুড়ে বিস্তৃত।",
    },
    offerings: [
      {
        title: { en: "Android Apps", bn: "অ্যান্ড্রয়েড অ্যাপ" },
        description: {
          en: "Native or cross-platform apps published to Google Play.",
          bn: "নেটিভ বা ক্রস-প্ল্যাটফর্ম অ্যাপ — Google Play-এ প্রকাশিত।",
        },
      },
      {
        title: { en: "iOS Apps", bn: "আইওএস অ্যাপ" },
        description: {
          en: "Apps built and submitted to the App Store.",
          bn: "অ্যাপ তৈরি ও App Store-এ জমা।",
        },
      },
      {
        title: { en: "Cross-platform", bn: "ক্রস-প্ল্যাটফর্ম" },
        description: {
          en: "One codebase for Android and iOS to save time and cost.",
          bn: "Android ও iOS-এর জন্য এক কোডবেস — সময় ও ব্যয় সাশ্রয়।",
        },
      },
      {
        title: { en: "Business Apps", bn: "বিজনেস অ্যাপ" },
        description: {
          en: "Field-force, sales and operations apps for teams on the move.",
          bn: "মাঠ-পর্যায়ের, বিক্রয় ও পরিচালনা অ্যাপ — চলমান দলের জন্য।",
        },
      },
      {
        title: { en: "Mobile API Integration", bn: "মোবাইল API সমন্বয়" },
        description: {
          en: "Secure, throttled APIs tuned for mobile data limits.",
          bn: "নিরাপদ, থ্রটলড API — মোবাইল ডেটা সীমার জন্য টিউনড।",
        },
      },
    ],
    benefits: [
      {
        en: "Offline-first patterns for unstable connectivity.",
        bn: "অস্থিতিশীল সংযোগের জন্য অফলাইন-ফার্স্ট প্যাটার্ন।",
      },
      {
        en: "Small APK/install sizes suited to budget devices.",
        bn: "বাজেট ডিভাইসের উপযোগী ছোট APK/ইনস্টল সাইজ।",
      },
      {
        en: "Store submission handled end to end.",
        bn: "স্টোর জমা শুরু থেকে শেষ পর্যন্ত সামলানো হয়।",
      },
      {
        en: "Push notifications and analytics wired in.",
        bn: "পুশ বিজ্ঞপ্তি ও অ্যানালিটিক্স সংযুক্ত।",
      },
    ],
    process: [
      {
        title: { en: "Discover", bn: "আবিষ্কার" },
        description: {
          en: "User journeys and offline needs are mapped.",
          bn: "ব্যবহারকারী যাত্রা ও অফলাইন প্রয়োজন চিহ্নিত করা হয়।",
        },
      },
      {
        title: { en: "Strategy", bn: "কৌশল" },
        description: {
          en: "Platform choice and API contract are decided.",
          bn: "প্ল্যাটফর্ম নির্বাচন ও API চুক্তি নির্ধারিত হয়।",
        },
      },
      {
        title: { en: "Design", bn: "নকশা" },
        description: {
          en: "Wireframes, UI and prototype are validated.",
          bn: "ওয়্যারফ্রেম, UI ও প্রোটোটাইপ যাচাই করা হয়।",
        },
      },
      {
        title: { en: "Build", bn: "নির্মাণ" },
        description: {
          en: "Features are shipped in two-week sprints.",
          bn: "ফিচার দুই সপ্তাহের স্প্রিন্টে প্রদান করা হয়।",
        },
      },
      {
        title: { en: "Ship", bn: "প্রকাশ" },
        description: {
          en: "Beta, store submission and post-launch monitoring.",
          bn: "বিটা, স্টোর জমা ও চালু-পরবর্তী মনিটরিং।",
        },
      },
    ],
    faqs: [
      {
        question: {
          en: "Should I choose native or cross-platform?",
          bn: "নেটিভ নাকি ক্রস-প্ল্যাটফর্ম বেছে নেব?",
        },
        answer: {
          en: "For most business apps, cross-platform (React Native/Flutter) is faster and cheaper. We recommend native only for heavy graphics or platform-specific integrations.",
          bn: "বেশিরভাগ বিজনেস অ্যাপের জন্য ক্রস-প্ল্যাটফর্ম (React Native/Flutter) দ্রুত ও সাশ্রয়ী। ভারী গ্রাফিক্স বা প্ল্যাটফর্ম-নির্দিষ্ট সমন্বয়ের জন্যই কেবল নেটিভ সুপারিশ করি।",
        },
      },
      {
        question: {
          en: "Do you handle Play Store and App Store accounts?",
          bn: "আপনারা কি Play Store ও App Store অ্যাকাউন্ট সামলান?",
        },
        answer: {
          en: "We guide account setup and handle submission, but the developer account stays in your name.",
          bn: "আমরা অ্যাকাউন্ট সেটআপে নির্দেশনা দেই ও জমা সামলাই, তবে ডেভেলপার অ্যাকাউন্ট আপনার নামেই থাকে।",
        },
      },
    ],
  },
];

export const getServiceBySlug = (slug: string): Service | undefined =>
  services.find((s) => s.slug === slug);

export const getServiceSlugs = () => services.map((s) => s.slug);
