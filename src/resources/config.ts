export type Person = {
  firstName: string;
  lastName: string;
  name: string;
  role: string;
  avatar: string;
  email: string;
  location: string; // IANA time zone
  languages: string[];
  locale: string;
};

export type Work = {
  title: string;
  desc: string;
  stack: string[];
  icon: string;
  colors: [string, string];
  images?: string[]; // many pictures, changes every 3 seconds
  link?: string;
};

// ✏️ Edit your details here
export const person: Person = {
  firstName: "John Mark",
  lastName: "Aposaga",
  name: `John Mark Aposaga`,
  role: "IT Support, Networking and Web development",
  avatar: "/images/avatar.jpg",
  email: "johnmarkaposaga01@gmail.com",
  location: "Asia/Manila",
  languages: ["English", "Filipino"],
  locale: "en",
};

// ✏️ Your finished works
export const works: Work[] = [
  {
    title: "Networking",
    desc: "Networking cabling, installing and configuration and troubleshooting for an office.",
    stack: ["Cisco"],
    icon: "🖧",
    colors: ["#0ea5e9", "#10b981"],
    images: [
      "/images/networking1.jpg",
      "/images/networking2.jpg",
      "/images/networking3.jpg",
    ],
  },
  {
    title: "IT Support",
    desc: "Helpdesk workflow and device maintenance documentation.",
    stack: ["Windows", "Support"],
    icon: "🛠️",
    colors: ["#f59e0b", "#ef4444"],
    images: [
      "/images/itsupport1.jpg",
      "/images/itsupport2.jpg",
      "/images/itsupport3.jpg",
    ],
  },
  {
    title: "KahaPOS",
    desc: "Universal Point of Sale web app with dark/light mode, barcode scanning, SC/PWD discounts, CSV sales reports, a Gemini AI helper, and a 4-language tutorial guide.",
    stack: ["PHP", "MySQL", "JavaScript", "Gemini API"],
    icon: "💻",
    colors: ["#8b5cf6", "#ec4899"],
    images: [
      "/images/01_kahapos_dashboard_dark.png",
      "/images/02_kahapos_dashboard_light.png",
      "/images/03_kahapos_pos_terminal_dark.png",
      "/images/04_kahapos_products_dark.png",
      "/images/05_kahapos_ai_helper_dark.png",
      "/images/06_kahapos_tutorial_bubble_dark.png",
      "/images/07_kahapos_reports_dark.png",
      "/images/08_kahapos_login_screen.png",
    ],
  },
  {
    title: "SmoothMirror",
    desc: "Screen-captures your Android device in 1080p, 720p, and 360p at up to 60 FPS (depending on TikTok LIVE or OBS Studio FPS limits) for stable, lag-free USB screen mirroring.",
    stack: ["Python", "scrcpy", "ADB"],
    icon: "📱",
    colors: ["#06b6d4", "#3b82f6"],
    images: [
      "/images/SmoothMirror.png",
      "/images/smoothmirror1.png",
      "/images/smoothmirror2.png",
      "/images/smoothmirror3.png",
      "/images/smoothmirror4.png",
      "/images/smoothmirror5.png",
    ],
  },
];