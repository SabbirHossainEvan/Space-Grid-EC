import type { TeamMember } from "@/types";

// Placeholder team. We do not publish fabricated names or faces. Each entry
// is clearly labelled "Team to be updated" in the UI. Replace with real team
// members (with consent) before launch.
export const team: TeamMember[] = [
  {
    id: "m1",
    initials: "SG",
    role: { en: "Principal Architect", bn: "প্রধান স্থপতি" },
    department: { en: "Architecture & Design", bn: "স্থাপত্য ও নকশা" },
    isPlaceholder: true,
  },
  {
    id: "m2",
    initials: "SD",
    role: { en: "Design Lead", bn: "নকশা প্রধান" },
    department: { en: "Interior & Exterior", bn: "অন্তঃস্থল ও বহিঃস্থল" },
    isPlaceholder: true,
  },
  {
    id: "m3",
    initials: "TL",
    role: { en: "Engineering Lead", bn: "প্রকৌশল প্রধান" },
    department: { en: "Software & Technology", bn: "সফটওয়্যার ও প্রযুক্তি" },
    isPlaceholder: true,
  },
  {
    id: "m4",
    initials: "PM",
    role: { en: "Product Lead", bn: "পণ্য প্রধান" },
    department: { en: "Digital Products", bn: "ডিজিটাল পণ্য" },
    isPlaceholder: true,
  },
];
