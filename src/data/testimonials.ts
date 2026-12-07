import type { Testimonial } from "@/types";

// SAMPLE testimonials — clearly marked in the UI. Replace with verified
// client testimonials before launch.
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: { en: "Sample Client A", bn: "নমুনা গ্রাহক এ" },
    role: {
      en: "Homeowner, Dhanmondi",
      bn: "গৃহকর্তা, ধানমন্ডি",
    },
    quote: {
      en: "They turned a vague wish into a home that actually fits how our family lives. The drawings were clear enough that our contractor barely had questions.",
      bn: "তারা একটি অস্পষ্ট ইচ্ছাকে এমন বাসায় রূপ দিল যা আমাদের পরিবারের জীবনযাত্রার সাথে মানে। অঙ্কনগুলো এত স্পষ্ট ছিল যে আমাদের ঠিকাদারের কদাচিৎ প্রশ্ন ছিল।",
    },
    isSample: true,
  },
  {
    id: "t2",
    name: { en: "Sample Client B", bn: "নমুনা গ্রাহক বি" },
    role: {
      en: "Operations Lead, Sample Logistics",
      bn: "পরিচালনা প্রধান, নমুনা লজিস্টিকস",
    },
    quote: {
      en: "The dashboard replaced three tools we were stitching together by hand. Dispatch finally has one screen to look at in the morning.",
      bn: "ড্যাশবোর্ডটি হাতে জোড়া লাগানো তিনটি টুলের বদল হয়েছে। ডিসপ্যাচ সকালে এখন একটি স্ক্রিন দেখে।",
    },
    isSample: true,
  },
  {
    id: "t3",
    name: { en: "Sample Client C", bn: "নমুনা গ্রাহক সি" },
    role: {
      en: "Café Owner, Banani",
      bn: "ক্যাফে মালিক, বনানী",
    },
    quote: {
      en: "They understood that a café is a product before it is a room. The lighting scenes alone changed how the place feels after sunset.",
      bn: "তারা বুঝেছিল যে একটি ক্যাফে ঘর হওয়ার আগে একটি পণ্য। শুধু আলোর দৃশ্যগুলোই সূর্যাস্তের পর জায়গার অনুভূতি বদলে দিয়েছে।",
    },
    isSample: true,
  },
];
