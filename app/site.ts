/* Every practice fact lives here, so a change (the name is a working name, the phone is temporary)
   is made once and shows everywhere. Source: RAV's Website Build Handbook, 5 December 2026. */

export const SITE = {
  // working name only; a trademark check is pending
  name: "Watermelon Dental",
  assistant: "Mellie",
  opening: "February 2027",
  address: {
    line1: "7215 New Territory Blvd, Suite 200",
    city: "Sugar Land, TX 77479",
    area: "Serving the Houston area",
    // open item: the listing sheet says 7746 Highway 6, Missouri City; confirm against the lease
    maps: "https://maps.google.com/?q=7215+New+Territory+Blvd+Suite+200,+Sugar+Land,+TX+77479",
    embed: "https://maps.google.com/maps?q=7215%20New%20Territory%20Blvd%2C%20Sugar%20Land%2C%20TX%2077479&z=15&output=embed",
  },
  // Dr. Roy's number for now; replace with a local Houston number before launch
  phone: { display: "(909) 312-9712", tel: "+19093129712" },
  // proposed, not yet confirmed by the doctors
  hours: [
    ["Monday to Thursday", "8am to 5pm"],
    ["Friday", "8am to 2pm"],
    ["Two Saturdays a month", "9am to 1pm"],
  ] as [string, string][],
  languages: ["English", "Español", "தமிழ்", "العربية"],
  patients: "Adults and children",
  insurance:
    "We are joining major PPO networks. Out-of-network benefits and our membership plan are available from day one.",
};

export const DOCTORS = [
  {
    slug: "jude-roy",
    name: "Dr. Jude Roy",
    creds: "BDS, DDS",
    role: "General dentist and co-founder",
    img: "/team/dr-jude-roy.jpg",
    languages: ["English", "Tamil"],
    bio: "Dr. Roy knows the front desk as well as the chair. He practised as a general dentist in India, completed a general dentistry preceptorship at Boston University and spent nearly three years as a treatment coordinator in Toronto before earning his DDS at Loma Linda University. He has completed continuing education in implant dentistry.",
    path: [
      ["India", "Dental degree (BDS); practised as a general dentist"],
      ["Boston University", "General dentistry preceptorship"],
      ["Toronto, Canada", "Treatment coordinator, nearly three years"],
      ["Loma Linda University", "Doctor of Dental Surgery"],
    ],
    instagram: "https://www.instagram.com/drjuderoydds/",
  },
  {
    slug: "karmen-battikha",
    name: "Dr. Karmen Battikha",
    creds: "DDS",
    role: "General dentist and co-founder",
    img: "/team/dr-karmen-battikha.jpg",
    languages: ["English", "Arabic", "Spanish"],
    // full bio still needed; the profile uses the short facts from the handbook
    bio: "Dr. Battikha is a general dentist who earned her DDS at the University of Jordan and again at Loma Linda University in 2024. She sees adults and children, in English, Arabic and Spanish.",
    path: [
      ["University of Jordan", "Doctor of Dental Surgery"],
      ["Loma Linda University", "Doctor of Dental Surgery, 2024"],
    ],
    instagram: "https://www.instagram.com/karmen_battikha_dds/",
  },
];

/* The approved stills (handbook part 05). Drop each file into public/stills/ with these names;
   until then the page shows the listed stand-in so every layout can be seen. */
export const STILLS = {
  hero: { src: "/stills/hero.jpg", fallback: "/hero/1-lady.jpg", alt: "Dr. Roy and Dr. Battikha in the reception" },
  royXray: { src: "/stills/roy-xray.jpg", fallback: "/team/intraoral-scan.jpg", alt: "Dr. Roy beside the 3D X-ray unit" },
  karmenLab: { src: "/stills/karmen-lab.jpg", fallback: "/team/hands-on-course.jpg", alt: "Dr. Battikha in the lab with a crown design" },
  royScan: { src: "/stills/roy-scan.jpg", fallback: "/team/in-the-chair.jpg", alt: "Dr. Roy scanning a patient's teeth" },
  karmenPlan: { src: "/stills/karmen-plan.jpg", fallback: "/team/practice-lobby.jpg", alt: "Dr. Battikha explaining a treatment plan to a patient" },
  karmenChild: { src: "/stills/karmen-child.jpg", fallback: "/team/in-scrubs.jpg", alt: "Dr. Battikha with a young patient and the Mellie plush" },
} as const;

export type ServiceSlug = "general" | "cosmetic" | "restorative" | "emergency" | "children";
