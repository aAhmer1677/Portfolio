export const profile = {
  name: "Abdullah Ahmer",
  title: "Student at Doha College · Computer Science, Mathematics & Engineering",
  school: "Doha College",
  location: "Doha, Qatar",
  schoolEmail: "abahmer@dohacollege.com.qa",
  personalEmail: "abdullahahmer@outlook.com",
  phone: "+974 3380 9704",
  github: "https://github.com/aAhmer_1677",
  codeforces: "https://codeforces.com/profile/Abdullah_Ahmer",
  summary:
    "I’m a student at Doha College with a strong interest in computer science, maths, and electronics. I spend my time building software, practising programming problems, and learning how circuits fit together. I like figuring out how things work, then trying to build them myself.",
};

export const education = [
  {
    institution: "Doha College",
    period: "2024–Present",
    yearGroup: "Years 7–Present",
    subjects: [
      "Mathematics",
      "Further Pure Mathematics",
      "English Language and Literature",
      "Chemistry",
      "Biology",
      "Physics",
      "Computer Science",
      "Geography",
      "French",
    ],
  },
  {
    institution: "Wallington County Grammar School",
    period: "2023–2024",
    yearGroup: "Year 7",
    subjects: [],
  },
];

export const skills = [
  "Programming and algorithmic thinking",
  "Mathematical reasoning",
  "PCB and schematic design (KiCad)",
  "Analytical problem-solving",
  "Independent learning",
  "Collaboration and communication",
];

export const interests = {
  technical: [
    "Software systems and desktop applications",
    "Computer architecture and system monitoring",
    "Embedded electronics",
    "Circuit design and connected devices",
  ],
  academic: [
    "Applied mathematics",
    "Mathematical reasoning",
    "Computational thinking",
    "Algorithmic problem-solving",
  ],
  beyondAcademics: ["Football", "Table tennis"],
};

export const projects = [
  {
    id: "vitals-os",
    number: "01",
    title: "VitalsOS",
    subtitle: "Native Windows Desktop Environment",
    type: "Software systems",
    status: "Built and Shipped",
    description:
      "A native C++20 application for Windows 11, centred on lightweight, glassmorphic desktop widgets.",
    details:
      "Current features include live CPU, memory, GPU, network, and battery monitoring, plus a clock and system-tray workflow. Additional Studio controls remain in development.",
    stack: ["C++20", "Windows 11", "System telemetry"],
    image: "/images/projects/vitalsos-desktop.png" as string | null,
    gallery: [],
    href: null,
  },
  {
    id: "macropad",
    number: "02",
    title: "Custom macropad",
    subtitle: "Compact input hardware",
    type: "Hardware",
    status: "In development",
    description:
      "A compact macropad built as a hands-on hardware project.",
    details:
      "The project brings together a custom PCB layout and CAD models for the enclosure and keycap.",
    stack: ["Macropad", "Input hardware", "Electronics"],
    image: null as string | null,
    gallery: [
      {
        src: "/images/projects/macropad-layout.png",
        alt: "KiCad layout for the custom macropad PCB",
        caption: "PCB layout",
      },
      {
        src: "/images/projects/macropad-models.png",
        alt: "3D models for the macropad keycap, chassis, and switch",
        caption: "Enclosure and component models",
      },
    ],
    href: null,
  },
  {
    id: "smartwatch",
    number: "03",
    title: "Custom smartwatch electronics",
    subtitle: "PCB and schematic design",
    type: "Embedded electronics",
    status: "In development",
    description:
      "Designing a custom smartwatch PCB in KiCad, from schematic capture and component selection through to board design.",
    details:
      "The planned system brings together an ESP32-S3, touch display, motion sensing, power-management circuitry, wireless charging, and physical controls.",
    stack: ["KiCad", "ESP32-S3", "PCB design"],
    image: null as string | null,
    gallery: [
      {
        src: "/images/projects/smartwatch-pcb.png",
        alt: "3D render of the smartwatch printed circuit board",
        caption: "PCB render",
      },
      {
        src: "/images/projects/smartwatch-strap.png",
        alt: "3D render of the smartwatch strap design",
        caption: "Strap concept",
      },
    ],
    href: null,
  },
  {
    id: "competitive-programming",
    number: "04",
    title: "Competitive programming",
    subtitle: "Algorithmic problem-solving",
    type: "Independent practice",
    status: "Regular practice",
    description:
      "Regular problem-solving on Codeforces to develop implementation, reasoning, and debugging skills.",
    details: "Current Codeforces rating: 1478.",
    stack: ["Algorithms", "Problem-solving", "Codeforces"],
    image: null as string | null,
    gallery: [],
    href: "https://codeforces.com/profile/Abdullah_Ahmer",
  },
];

export type PortfolioProject = (typeof projects)[number];

export const contributions = [
  {
    title: "NRICH website contributor",
    period: "Three-time contributor",
    description:
      "Created mathematical problem-solving material for learners aged 3–18 for NRICH, the University of Cambridge mathematics education project.",
    href: "https://nrich.maths.org/",
  },
  {
    title: "Christmas Fair volunteer",
    period: "2025–2026",
    description:
      "Volunteered with the event team at the British Council Foundation Qatar Christmas Fair.",
    href: null,
  },
];

type Achievement = {
  title: string;
  period: string;
  category: string;
  description: string;
  result?: string;
  href: string;
};

export const achievements: Achievement[] = [
  {
    title: "Fallen Hack Club",
    period: "2026–2027",
    category: "Hardware",
    description:
      "A hardware-building programme for young makers, focused on developing and presenting an original project.",
    result: "Currently in progress",
    href: "https://fallen.hackclub.com/",
  },
  {
    title: "International Maths Challenge",
    period: "2026",
    category: "Mathematics",
    description:
      "An international mathematics competition recognising mathematical reasoning and problem-solving.",
    href: "https://international-maths-challenge.com/",
  },
  {
    title: "Champion Challenge ME",
    period: "2025–2026",
    category: "Mathematics",
    description:
      "A multi-stage international mathematics competition involving advanced problem-solving rounds.",
    result: "1st in Qatar · Global Top 100",
    href: "https://www.challengememaths.com/",
  },
  {
    title: "Pascal CEMC Waterloo",
    period: "2025–2026",
    category: "Mathematics",
    description:
      "A University of Waterloo mathematics contest assessing problem-solving and mathematical reasoning.",
    result: "Certificate of Distinction",
    href: "https://cemc.uwaterloo.ca/contests/pcf",
  },
  {
    title: "Intermediate Maths Challenge (UKMT)",
    period: "2025–2026",
    category: "Mathematics",
    description:
      "A UK mathematics challenge assessing mathematical reasoning, precision, and problem-solving.",
    result: "Gold Certificate",
    href: "https://ukmt.org.uk/intermediate-challenges/intermediate-mathematical-challenge",
  },
  {
    title: "Perse Coding Team Challenge (PCTC)",
    period: "2024–2025",
    category: "Coding",
    description:
      "A team programming competition involving collaborative solutions to timed coding problems.",
    result: "Full marks · Certificate of Distinction",
    href: "https://ukctchallenges.org/pctc/",
  },
  {
    title: "Gauss CEMC Waterloo",
    period: "2024–2025",
    category: "Mathematics",
    description:
      "A University of Waterloo contest focused on mathematical reasoning.",
    result: "Certificate of Distinction",
    href: "https://cemc.uwaterloo.ca/contests/gauss",
  },
  {
    title: "Junior Maths Challenge (UKMT)",
    period: "2024–2025",
    category: "Mathematics",
    description:
      "A UK mathematics challenge encouraging creative problem-solving.",
    result: "Gold Certificate",
    href: "https://ukmt.org.uk/junior-challenges/junior-mathematical-challenge",
  },
  {
    title: "LanguageNut Competition",
    period: "2024",
    category: "Languages",
    description:
      "A language-learning competition hosted through the LanguageNut platform.",
    result: "Ranked 18th · Top 20",
    href: "https://www.languagenut.com/",
  },
  {
    title: "Gauss CEMC Waterloo",
    period: "2023–2024",
    category: "Mathematics",
    description:
      "A University of Waterloo contest focused on mathematical reasoning.",
    result: "Certificate of Distinction",
    href: "https://cemc.uwaterloo.ca/contests/gauss",
  },
  {
    title: "Junior Maths Challenge (UKMT)",
    period: "2023–2024",
    category: "Mathematics",
    description:
      "A UK mathematics challenge rewarding mathematical reasoning.",
    result: "Gold Certificate",
    href: "https://ukmt.org.uk/junior-challenges/junior-mathematical-challenge",
  },
  {
    title: "Perse Coding Team Challenge (PCTC)",
    period: "2023–2024",
    category: "Coding",
    description:
      "A team-based computational-thinking and coding competition.",
    result: "Full marks · Certificate of Distinction",
    href: "https://ukctchallenges.org/pctc/",
  },
  {
    title: "Bebras UK Computational Thinking Challenge",
    period: "2023",
    category: "Computational thinking",
    description:
      "A UK computational-thinking challenge built around logic and problem-solving.",
    result: "Gold Certificate",
    href: "https://www.bebras.uk/",
  },
];
