import type { Faq } from "@/types";

// General FAQ used on the contact page and home page. Service-specific FAQs
// live inside src/data/services.ts.
export const generalFaqs: Faq[] = [
  {
    question: {
      en: "Where is SPACEGRID based?",
      bn: "স্পেসগ্রিড কোথায় অবস্থিত?",
    },
    answer: {
      en: "We are based in Farmgate, Dhaka, Bangladesh, and work with clients across the country and remotely.",
      bn: "আমরা ফার্মগেট, ঢাকা, বাংলাদেশে অবস্থিত এবং সারা দেশের ও দূরবর্তী গ্রাহকদের সাথে কাজ করি।",
    },
  },
  {
    question: {
      en: "Do you take on projects outside Dhaka?",
      bn: "আপনারা কি ঢাকার বাইরের প্রকল্প নেন?",
    },
    answer: {
      en: "Yes. Architecture projects across Bangladesh are welcome; software and web projects can be delivered fully remotely, anywhere.",
      bn: "হ্যাঁ। বাংলাদেশের সর্বত্র স্থাপত্য প্রকল্প গ্রহণযোগ্য; সফটওয়্যার ও ওয়েব প্রকল্প সম্পূর্ণ দূরবর্তীভাবে যেকোনো স্থানে দেওয়া যায়।",
    },
  },
  {
    question: {
      en: "How do you price projects?",
      bn: "আপনারা প্রকল্পের মূল্য কীভাবে নির্ধারণ করেন?",
    },
    answer: {
      en: "Architecture is typically a fixed fee based on scope; software and web projects are priced per sprint or as a fixed scope. We share an estimate after the first conversation.",
      bn: "স্থাপত্য সাধারণত পরিধি অনুযায়ী নির্দিষ্ট ফি; সফটওয়্যার ও ওয়েব প্রকল্প স্প্রিন্ট অনুযায়ী বা নির্দিষ্ট পরিধিতে মূল্য নির্ধারিত হয়। প্রথম কথোপকথনের পর আমরা একটি অনুমান দেই।",
    },
  },
  {
    question: {
      en: "Can you work with my existing contractor or developer?",
      bn: "আপনারা কি আমার বিদ্যমান ঠিকাদার বা ডেভেলপারের সাথে কাজ করেন?",
    },
    answer: {
      en: "Yes. We are happy to collaborate with your chosen contractor or in-house developer, and to hand over documentation that makes their job easier.",
      bn: "হ্যাঁ। আমরা আপনার নির্বাচিত ঠিকাদার বা অভ্যন্তরীণ ডেভেলপারের সাথে সহযোগিতা করতে এবং তাদের কাজ সহজ করে এমন নথিপত্র হস্তান্তর করতে আগ্রহী।",
    },
  },
  {
    question: {
      en: "Do you sign NDAs?",
      bn: "আপনারা কি NDA স্বাক্ষর করেন?",
    },
    answer: {
      en: "Yes, where a project warrants it. Let us know during the first conversation and we will arrange it before any sensitive detail is shared.",
      bn: "হ্যাঁ, যেখানে প্রকল্প দাবি করে। প্রথম কথোপকথনে জানালে কোনো সংবেদনশীল বিবরণ ভাগের আগেই তা সাজিয়ে নেব।",
    },
  },
  {
    question: {
      en: "What happens after I submit the inquiry form?",
      bn: "অনুসন্ধান ফর্ম জমার পর কী হয়?",
    },
    answer: {
      en: "We reply by email within two working days to schedule a short call or request more detail. No spam, no automated sales funnel — a real person will respond.",
      bn: "আমরা দুই কর্মদিবসের মধ্যে একটি ছোট কথোপকথনের জন্য বা আরও বিস্তারিত চাইতে ইমেইলে উত্তর দেই। কোনো স্প্যাম নয়, কোনো স্বয়ংক্রিয় বিক্রয় ফানেল নয় — একজন প্রকৃত মানুষ উত্তর দেবে।",
    },
  },
];
