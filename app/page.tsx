"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/* ============================== data ============================== */

const NAV = ["home", "about", "education", "project", "certifications", "contact"] as const;
type Lang = "en" | "id";

const LINKS = {
  email: "revchyd@gmail.com",
  linkedin: "https://www.linkedin.com/in/muhamad-reva-cahyadi-353440439/",
  github: "https://github.com/Revcah",
  instagram: "https://instagram.com/mhmdrvc",
  whatsapp: "https://wa.me/6287886456002",
  cv: "/Muhamad-Reva-Cahyadi-CV.pdf",
} as const;

function BrandIcon({ name }: { name: "email"|"linkedin"|"github"|"instagram"|"whatsapp"|"location"|"download"|"copy" }) {
  const common = { viewBox: "0 0 24 24", width: 21, height: 21, "aria-hidden": true } as const;
  if (name === "email") return (<svg {...common} fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>);
  if (name === "linkedin") return (<svg {...common} fill="currentColor"><path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.06 3.77-2.06C20.65 8.64 21 11.3 21 14.75V21h-4v-5.54c0-1.32-.03-3.02-1.84-3.02-1.84 0-2.12 1.44-2.12 2.92V21H9z"/></svg>);
  if (name === "github") return (<svg {...common} fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>);
  if (name === "instagram") return (<svg {...common} fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none"/></svg>);
  if (name === "whatsapp") return (<svg {...common} fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2Z"/></svg>);
  if (name === "location") return (<svg {...common} fill="none" stroke="currentColor" strokeWidth="1.9"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>);
  if (name === "copy") return (<svg {...common} fill="none" stroke="currentColor" strokeWidth="1.9"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>);
  return (<svg {...common} fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 19h16"/></svg>);
}

const T = {
  en: {
    nav: { home: "Home", about: "About", education: "Education", project: "Project", certifications: "Certifications", contact: "Contact" },
    sectionsAria: "Sections", switchToId: "Switch language to Indonesian", switchToEn: "Switch language to English",
    introTag: "The wind is picking up…", introSkip: "Click or press any key to skip",
    menuOpen: "Open menu", menuClose: "Close menu", skipContent: "Skip to content", muteWind: "Turn wind sound off", unmuteWind: "Turn wind sound on", cornerTop: "Back to top", cornerWind: "Stir the wind",
    heroStamp: "Jakarta, Indonesia", heroOpen: "Open for internships", hello: "Hi, everyone",
    role: "Full-Stack Developer",
    lead: "I build responsive websites and web applications that help teams manage their work and stay connected.",
    seeWork: "See my work",
    about: "About", aboutTitle1: "Building for the web,", aboutTitle2: "learning every day",
    aboutBody: "I'm Muhamad Reva Cahyadi, a Full-Stack Developer and Manajemen Informatika student at Politeknik LP3I Jakarta. I build responsive websites and web applications with Next.js, React, and Supabase — focused on clean interfaces, useful features, and experiences people enjoy using. And competed as a national finalist at KMIPN VIII 2026 with Team Fortunexus.",
    basedIn: "Based in", jakarta: "Jakarta, Indonesia", studying: "Studying", studyingVal: "Manajemen Informatika, LP3I",
    focus: "Focus", focusVal: "Web & Mobile Apps", status: "Status", statusVal: "Open for internships",
    galaxyAria: "Tilted spiral galaxy of the tech stack: small labelled technology logos orbit a glowing core on elliptical rings, and a UFO occasionally steals one label",
    galaxyHint: "Hover to pause the orbit · chase the UFO if it steals", galaxyChaseHint: "Click the UFO to chase it away!",
    galaxyChasedHint: "Chased away! The label is back in orbit.", ufoAria: "Chase away the label-stealing UFO",
    borrow: (n: string) => `Can I borrow ${n} for a bit?`, caught: "Oops, caught! 🏃", thanks: "Thanks for the loan! 👋", clickChase: "Click to chase it away",
    education: "Education", eduTitle1: "Jakarta, Banten,", eduTitle2: "Jakarta again",
    mapCaption: "Jakarta — Banten — Jakarta", skipFlight: "Skip the flight",
    mapAlt: "Illustrated map of western Indonesia showing the education route from Jakarta to Banten and back to Jakarta",
    mapAria: "Education stops in Jakarta and Banten",
    project: "Project", projectTitle: "Things I've built", filterAria: "Filter projects", all: "All", game: "Game", mobile: "Mobile", web: "Web",
    openDetails: "Open details", openDetailsFor: (n: string) => `Open details — ${n}`,
    certifications: "Certifications", certTitle: "Proof, not promises", certificate: "Certificate",
    certZoomHint: "Click the frame to zoom", certIndexAria: "Choose a certificate",
    certs: [
      { img: "/cert-kmipn.webp", indexTitle: "KMIPN VIII 2026", indexSub: "National Finalist · Game Application",
        zoomAria: "Zoom KMIPN VIII 2026 finalist certificate", alt: "KMIPN VIII 2026 finalist certificate — Muhamad Reva Cahyadi",
        plaque: "Finalist — KMIPN VIII 2026", plaqueSub: "Kompetisi Mahasiswa Informatika Politeknik Nasional · Team Fortunexus",
        place: "Ujung Pandang — 2026", no: "No. 438/SRT-KMIPN/FNL/IX/2026",
        lead: "Awarded for reaching the national final in the game application development category (Pengembangan Aplikasi Permainan), held 9–11 September 2026 at Politeknik Negeri Ujung Pandang.",
        facts: [["Category", "Game Application"], ["Team", "Fortunexus"], ["Result", "National Finalist"], ["Year", "2026"]],
        bg: "FINALIST", stamp1: "National", stamp2: "Finalist", enlargedAria: "KMIPN certificate enlarged",
        caption: "Finalist — KMIPN VIII 2026 · Team Fortunexus" },
      { img: "/cert-icbests.webp", indexTitle: "IC-BESTS 2026", indexSub: "Member of Presenter · International Conference",
        zoomAria: "Zoom IC-BESTS 2026 Member of Presenter certificate", alt: "IC-BESTS 2026 Member of Presenter e-certificate — Muhamad Reva Cahyadi",
        plaque: "Member of Presenter — IC-BESTS 2026", plaqueSub: "International Conference on Business, Economics, Technology, and Social",
        place: "Jakarta — 2026", no: "IC-BESTS 2026",
        lead: "Awarded for participating as a Member of Presenter at the International Conference on Business, Economics, Technology, and Social (IC-BESTS) 2026, held by Politeknik LP3I Jakarta.",
        facts: [["Role", "Member of Presenter"], ["Held by", "Politeknik LP3I Jakarta"], ["Signed", "Jakarta, 23 July 2026"], ["Year", "2026"]],
        bg: "PRESENTER", stamp1: "Member of", stamp2: "Presenter", enlargedAria: "IC-BESTS certificate enlarged",
        caption: "Member of Presenter — IC-BESTS 2026 · Politeknik LP3I Jakarta" },
    ],
    contact: "Contact", contactTitle: "Let's connect", contactBg: "LET'S CONNECT",
    contactNote1: "Closing chapter — Jakarta, open for internships.", contactNote2: "Pick a topic, write it plainly, send it with the wind.",
    email: "Email", linkedin: "LinkedIn", github: "GitHub", instagram: "Instagram", whatsapp: "WhatsApp", location: "Location", copy: "Copy", open: "Open ↗", downloadCv: "Download CV", cvNote: "PDF · Muhamad Reva Cahyadi",
    socialAria: "Social links", contactStatus: "Open for internships & collaborations", sendMessage: "Send a message", topicAria: "Message topic",
    yourName: "Your name", namePh: "Your name", yourEmail: "Your email", message: "Message",
    flying: "Flying…", send: "Send message", demoNote: "Opens your email app — ready to send.",
    demoToast: "Opening your email app with the message ready…",
    copied: (n: string) => `${n} copied ✓`,
    backTop: "Back to top ↑", close: "Close",
    cardAria: "Revcah ID card. Drag it anywhere and let go to swing it. Arrow keys to pull, Enter to flip.",
    portfolio: "Portfolio", idCard: "ID Card", cardFinalist: "KMIPN VIII 2026 Finalist",
    topics: { hiring: "Hiring / Internship", project: "Project", collaboration: "Collaboration", other: "Other" },
    topicHints: {
      hiring: "Tell me about the role, the team, and the timeline…",
      project: "What are we building? Scope, deadline, anything you already have…",
      collaboration: "What do you have in mind? Let's figure it out together…",
      other: "Say hello — anything goes.",
    },
  },
  id: {
    nav: { home: "Beranda", about: "Tentang", education: "Pendidikan", project: "Proyek", certifications: "Sertifikasi", contact: "Kontak" },
    sectionsAria: "Bagian", switchToId: "Ganti bahasa ke Bahasa Indonesia", switchToEn: "Ganti bahasa ke Bahasa Inggris",
    introTag: "Anginnya mulai bertiup…", introSkip: "Klik atau tekan tombol apa pun untuk melewati",
    menuOpen: "Buka menu", menuClose: "Tutup menu", skipContent: "Lewati ke konten", muteWind: "Matikan suara angin", unmuteWind: "Nyalakan suara angin", cornerTop: "Kembali ke atas", cornerWind: "Aduk anginnya",
    heroStamp: "Jakarta, Indonesia", heroOpen: "Terbuka untuk magang", hello: "Halo, semuanya",
    role: "Full-Stack Developer",
    lead: "Saya membangun website dan aplikasi web responsif yang membantu tim mengelola pekerjaan dan tetap terhubung.",
    seeWork: "Lihat karya saya",
    about: "Tentang", aboutTitle1: "Membangun untuk web,", aboutTitle2: "belajar setiap hari",
    aboutBody: "Saya Muhamad Reva Cahyadi, seorang Full-Stack Developer dan mahasiswa Manajemen Informatika di Politeknik LP3I Jakarta. Saya membangun website dan aplikasi web responsif dengan Next.js, React, dan Supabase — berfokus pada antarmuka yang bersih, fitur yang berguna, dan pengalaman yang menyenangkan digunakan. Dan berkompetisi sebagai finalis nasional di KMIPN VIII 2026 bersama Tim Fortunexus.",
    basedIn: "Berbasis di", jakarta: "Jakarta, Indonesia", studying: "Kuliah", studyingVal: "Manajemen Informatika, LP3I",
    focus: "Fokus", focusVal: "Aplikasi Web & Mobile", status: "Status", statusVal: "Terbuka untuk magang",
    galaxyAria: "Galaksi spiral miring tech stack: label kecil berlogo teknologi mengorbit inti bercahaya pada ring elips, UFO sesekali mencuri satu label",
    galaxyHint: "Arahkan kursor buat jeda orbit · usir UFO-nya kalau nyolong", galaxyChaseHint: "Klik UFO-nya buat mengusir!",
    galaxyChasedHint: "Berhasil diusir! Labelnya balik ke orbit.", ufoAria: "Usir UFO pencuri label",
    borrow: (n: string) => `Pinjam ${n} sebentar, ya?`, caught: "Yah, ketahuan! 🏃", thanks: "Makasih pinjamannya! 👋", clickChase: "Klik untuk mengusirnya",
    education: "Pendidikan", eduTitle1: "Jakarta, Banten,", eduTitle2: "kembali ke Jakarta",
    mapCaption: "Jakarta — Banten — Jakarta", skipFlight: "Lewati penerbangannya",
    mapAlt: "Peta ilustrasi Indonesia bagian barat yang menunjukkan rute pendidikan dari Jakarta ke Banten lalu kembali ke Jakarta",
    mapAria: "Titik pendidikan di Jakarta dan Banten",
    project: "Proyek", projectTitle: "Karya yang saya buat", filterAria: "Saring proyek", all: "Semua", game: "Game", mobile: "Mobile", web: "Web",
    openDetails: "Buka detail", openDetailsFor: (n: string) => `Buka detail — ${n}`,
    certifications: "Sertifikasi", certTitle: "Bukti, bukan janji", certificate: "Sertifikat",
    certZoomHint: "Klik bingkainya untuk memperbesar", certIndexAria: "Pilih sertifikat",
    certs: [
      { img: "/cert-kmipn.webp", indexTitle: "KMIPN VIII 2026", indexSub: "Finalis Nasional · Aplikasi Permainan",
        zoomAria: "Perbesar sertifikat finalis KMIPN VIII 2026", alt: "Sertifikat finalis KMIPN VIII 2026 — Muhamad Reva Cahyadi",
        plaque: "Finalis — KMIPN VIII 2026", plaqueSub: "Kompetisi Mahasiswa Informatika Politeknik Nasional · Tim Fortunexus",
        place: "Ujung Pandang — 2026", no: "No. 438/SRT-KMIPN/FNL/IX/2026",
        lead: "Diberikan atas pencapaian sebagai finalis nasional kategori Pengembangan Aplikasi Permainan, yang diselenggarakan 9–11 September 2026 di Politeknik Negeri Ujung Pandang.",
        facts: [["Kategori", "Pengembangan Aplikasi Permainan"], ["Tim", "Fortunexus"], ["Hasil", "Finalis Nasional"], ["Tahun", "2026"]],
        bg: "FINALIS", stamp1: "Finalis", stamp2: "Nasional", enlargedAria: "Sertifikat KMIPN diperbesar",
        caption: "Finalis — KMIPN VIII 2026 · Tim Fortunexus" },
      { img: "/cert-icbests.webp", indexTitle: "IC-BESTS 2026", indexSub: "Anggota Presenter · Konferensi Internasional",
        zoomAria: "Perbesar sertifikat Anggota Presenter IC-BESTS 2026", alt: "E-sertifikat Anggota Presenter IC-BESTS 2026 — Muhamad Reva Cahyadi",
        plaque: "Anggota Presenter — IC-BESTS 2026", plaqueSub: "International Conference on Business, Economics, Technology, and Social",
        place: "Jakarta — 2026", no: "IC-BESTS 2026",
        lead: "Diberikan atas partisipasi sebagai Anggota Presenter (Member of Presenter) pada International Conference on Business, Economics, Technology, and Social (IC-BESTS) 2026 yang diselenggarakan oleh Politeknik LP3I Jakarta.",
        facts: [["Peran", "Anggota Presenter"], ["Penyelenggara", "Politeknik LP3I Jakarta"], ["Ditandatangani", "Jakarta, 23 Juli 2026"], ["Tahun", "2026"]],
        bg: "PRESENTER", stamp1: "Anggota", stamp2: "Presenter", enlargedAria: "Sertifikat IC-BESTS diperbesar",
        caption: "Anggota Presenter — IC-BESTS 2026 · Politeknik LP3I Jakarta" },
    ],
    contact: "Kontak", contactTitle: "Mari terhubung", contactBg: "MARI TERHUBUNG",
    contactNote1: "Bab penutup — Jakarta, terbuka untuk magang.", contactNote2: "Pilih topik, tulis dengan jelas, kirim bersama angin.",
    email: "Email", linkedin: "LinkedIn", github: "GitHub", instagram: "Instagram", whatsapp: "WhatsApp", location: "Lokasi", copy: "Salin", open: "Buka ↗", downloadCv: "Unduh CV", cvNote: "PDF · Muhamad Reva Cahyadi",
    socialAria: "Tautan media sosial", contactStatus: "Terbuka untuk magang & kolaborasi", sendMessage: "Kirim pesan", topicAria: "Topik pesan",
    yourName: "Nama kamu", namePh: "Nama kamu", yourEmail: "Email kamu", message: "Pesan",
    flying: "Terbang…", send: "Kirim pesan", demoNote: "Membuka aplikasi email kamu — siap terkirim.",
    demoToast: "Membuka aplikasi email dengan pesan yang sudah siap…",
    copied: (n: string) => `${n} tersalin ✓`,
    backTop: "Kembali ke atas ↑", close: "Tutup",
    cardAria: "Kartu ID Revcah. Tarik ke mana pun lalu lepas untuk mengayunkannya. Tombol panah untuk menarik, Enter untuk membalik.",
    portfolio: "Portofolio", idCard: "Kartu ID", cardFinalist: "Finalis KMIPN VIII 2026",
    topics: { hiring: "Rekrutmen / Magang", project: "Proyek", collaboration: "Kolaborasi", other: "Lainnya" },
    topicHints: {
      hiring: "Ceritakan tentang posisi, tim, dan jadwalnya…",
      project: "Kita akan membuat apa? Ruang lingkup, tenggat, dan bahan yang sudah ada…",
      collaboration: "Apa yang kamu bayangkan? Ayo kita pikirkan bersama…",
      other: "Sapa saja — bebas.",
    },
  },
} as const;

const STACK: { name: string; logo?: string; badge?: string }[] = [
  { name: "Next.js", logo: "/logos/nextjs.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "TypeScript", logo: "/logos/typescript.svg" },
  { name: "Tailwind", logo: "/logos/tailwind.svg" },
  { name: "React Native", logo: "/logos/react.svg" },
  { name: "Expo", logo: "/logos/expo.svg" },
  { name: "Redux Toolkit", logo: "/logos/redux.svg" },
  { name: "Supabase", logo: "/logos/supabase.svg" },
  { name: "Node.js", logo: "/logos/nodejs.svg" },
  { name: "Git", logo: "/logos/git.svg" },
  { name: "GitHub", logo: "/logos/github.svg" },
  { name: "Figma", logo: "/logos/figma.svg" },
  { name: "Digital Indo", badge: "DI" },
  { name: "Coretax", badge: "C" },
  { name: "Excel", badge: "ME" },
  { name: "GSAP", badge: "G" },
];

type Project = {
  id: string; cat: "Game" | "Mobile" | "Web"; tag: string; title: string;
  badge?: string; desc: string; detail: string; stack: string[];
  meta: string; highlights: [string, string][];
  visual: "shot" | "phone-shot"; image: string; alt: string; caption: string;
};
const PROJECTS: Project[] = [
  {
    id: "fortunexus", cat: "Game", tag: "GAME APPLICATION", badge: "FINALIST",
    title: "Fortunexus — Kampung Mekar",
    desc: "A story-driven village adventure where players help residents clean the neighbourhood, care for its waterways, and build green facilities — one mission at a time.",
    detail: "Built with Team Fortunexus for KMIPN VIII 2026 in the Pengembangan Aplikasi Permainan (game application development) category, and finished as a national finalist at Politeknik Negeri Ujung Pandang. The lobby sets the scene: a village hall, a hand-drawn map of Kampung Mekar, daily volunteer missions, points, and rewards that keep players coming back.",
    stack: ["Game Application", "Story Missions", "Team Fortunexus"],
    meta: "2026 · Ujung Pandang",
    highlights: [["Result", "National finalist"], ["Category", "Pengembangan Aplikasi Permainan"], ["Team", "Fortunexus"], ["When", "9–11 September 2026"]],
    visual: "shot", image: "/project-fortunexus.webp",
    alt: "Fortunexus game lobby — Kampung Mekar story mode with volunteer missions",
    caption: "Fortunexus lobby — Kampung Mekar",
  },
  {
    id: "rasakita", cat: "Mobile", tag: "MOBILE APP",
    title: "RasaKita",
    desc: "A warm, friendly recipe app that helps people decide what to cook today — search a dish, browse by mealtime, and start from a daily recommendation.",
    detail: "RasaKita opens with a personal greeting and a search bar that invites cravings — \u201cCari nasi goreng, ayam, dessert…\u201d — then a \u201cMasak enak tanpa ribet\u201d recommendation card and mealtime categories from breakfast to snacks. Deep green, cream, and rounded shapes keep it feeling like a kitchen companion, not a database.",
    stack: ["React Native", "Expo", "Supabase"],
    meta: "Mobile · Recipe app",
    highlights: [["Focus", "Recipe discovery"], ["Home", "Greeting & daily pick"], ["Search", "Dishes & desserts"], ["Browse", "By mealtime"]],
    visual: "phone-shot", image: "/project-rasakita.webp",
    alt: "RasaKita mobile app home screen with recipe search and daily recommendation",
    caption: "RasaKita — home screen",
  },
  {
    id: "portfolio", cat: "Web", tag: "WEB",
    title: "This Portfolio",
    desc: "The site you are looking at — a light-blue Jakarta sky where the wind moves clouds and leaves, an ID card swings on its lanyard, and a galaxy of tools orbits in About.",
    detail: "Built with Next.js, GSAP ScrollTrigger and Lenis, and revised section by section: an editorial project index, a scrollable education flight map from Jakarta to Banten and back, a framed certificate exhibit, and a navy closing chapter with a paper plane. Move your mouse to stir the wind — and pull the ID card.",
    stack: ["Next.js", "GSAP", "Lenis", "TypeScript"],
    meta: "Web · Next.js",
    highlights: [["Motion", "GSAP ScrollTrigger + Lenis"], ["Signature", "Wind, clouds & leaves"], ["Education", "Scrollable flight map"], ["Stack", "Next.js · TypeScript"]],
    visual: "shot", image: "/project-portfolio.webp",
    alt: "This portfolio hero — REVCAH headline beside a swinging ID card under a light-blue sky",
    caption: "Portfolio hero — REVCAH",
  },
];

type Stop = {
  id: string; where: string; years: string; name: string; sub: string;
  desc: string; facts: string[];
  pin: { x: number; y: number; label: string };
  cam: { x: number; y: number; s: number };
};
const STOPS: Stop[] = [
  {
    id: "tk", where: "North Jakarta — where it started", years: "Early years",
    name: "TK Islam Baitussalam", sub: "Taman Kanak-Kanak · Jakarta Utara",
    desc: "My earliest classroom was in North Jakarta — a small beginning in the city that still feels like home.",
    facts: ["Kota Jakarta Utara", "D.K.I. Jakarta", "Kindergarten"],
    pin: { x: 758, y: 918, label: "Jakarta Utara" }, cam: { x: 0.39, y: 0.62, s: 1.85 },
  },
  {
    id: "sd", where: "North Jakarta — growing up", years: "Elementary",
    name: "SDS Yappenda", sub: "Sekolah Dasar · Jakarta Utara",
    desc: "Elementary school stayed in North Jakarta — the same neighbourhood sky, a few steps further from home.",
    facts: ["Kota Jakarta Utara", "D.K.I. Jakarta", "Elementary school"],
    pin: { x: 782, y: 936, label: "SDS Yappenda" }, cam: { x: 0.395, y: 0.63, s: 1.92 },
  },
  {
    id: "smp", where: "Banten — the move west", years: "Junior high",
    name: "SMP Pondok Pesantren La Tansa", sub: "Sekolah Menengah Pertama · Lebak, Banten",
    desc: "From Jakarta, the journey moved west to La Tansa in Lebak, Banten — learning away from home, in the quiet of Parakansantri.",
    facts: ["Parakansantri", "Lebakgedong, Lebak", "Banten"],
    pin: { x: 575, y: 885, label: "La Tansa · SMP" }, cam: { x: 0.355, y: 0.62, s: 1.88 },
  },
  {
    id: "sma", where: "Banten — the next chapter", years: "Senior high",
    name: "SMA Pondok Pesantren La Tansa", sub: "Sekolah Menengah Atas · Lebak, Banten",
    desc: "Senior high continued at La Tansa — the same place, a new chapter, and a steadier step toward what came next.",
    facts: ["Parakansantri", "Lebakgedong, Lebak", "Banten"],
    pin: { x: 598, y: 908, label: "La Tansa · SMA" }, cam: { x: 0.365, y: 0.625, s: 1.95 },
  },
  {
    id: "lp3i", where: "Jakarta — back home, leveling up", years: "Now",
    name: "Politeknik LP3I Jakarta", sub: "D3 Manajemen Informatika · Jakarta",
    desc: "Back in Jakarta for a D3 in Manajemen Informatika — class leader, building web & mobile apps, and a KMIPN VIII 2026 national finalist along the way.",
    facts: ["D3 Manajemen Informatika", "Class leader", "KMIPN VIII finalist"],
    pin: { x: 812, y: 892, label: "LP3I Jakarta" }, cam: { x: 0.40, y: 0.62, s: 1.95 },
  },
];


const TOPICS = ["hiring", "project", "collaboration", "other"] as const;


/* Terjemahan data: nama tempat/project tetap, teks deskriptif berganti. */
const PROJECTS_ID: Record<string, Partial<Project>> = {
  fortunexus: {
    tag: "APLIKASI PERMAINAN", badge: "FINALIS",
    desc: "Petualangan kampung berbasis cerita di mana pemain membantu warga membersihkan lingkungan, merawat saluran air, dan membangun fasilitas hijau — satu misi setiap kalinya.",
    detail: "Dibuat bersama Tim Fortunexus untuk KMIPN VIII 2026 kategori Pengembangan Aplikasi Permainan, dan finis sebagai finalis nasional di Politeknik Negeri Ujung Pandang. Lobby-nya membuka suasana: balai kampung, peta gambar tangan Kampung Mekar, misi relawan harian, poin, dan hadiah yang membuat pemain kembali lagi.",
    stack: ["Aplikasi Permainan", "Misi Cerita", "Tim Fortunexus"], meta: "2026 · Ujung Pandang",
    highlights: [["Hasil", "Finalis nasional"], ["Kategori", "Pengembangan Aplikasi Permainan"], ["Tim", "Fortunexus"], ["Waktu", "9–11 September 2026"]],
    alt: "Lobby game Fortunexus — mode cerita Kampung Mekar dengan misi relawan", caption: "Lobby Fortunexus — Kampung Mekar",
  },
  rasakita: {
    tag: "APLIKASI MOBILE",
    desc: "Aplikasi resep yang hangat dan ramah untuk membantu orang menentukan masakan hari ini — cari hidangan, jelajahi berdasarkan waktu makan, dan mulai dari rekomendasi harian.",
    detail: "RasaKita dibuka dengan sapaan personal dan kolom pencarian yang mengundang selera — “Cari nasi goreng, ayam, dessert…” — lalu kartu rekomendasi “Masak enak tanpa ribet” dan kategori waktu makan dari sarapan sampai camilan. Hijau tua, krem, dan bentuk membulat membuatnya terasa seperti teman di dapur, bukan basis data.",
    meta: "Mobile · Aplikasi resep",
    highlights: [["Fokus", "Menemukan resep"], ["Beranda", "Sapaan & pilihan harian"], ["Pencarian", "Hidangan & dessert"], ["Jelajah", "Berdasarkan waktu makan"]],
    alt: "Layar beranda aplikasi mobile RasaKita dengan pencarian resep dan rekomendasi harian", caption: "RasaKita — layar beranda",
  },
  portfolio: {
    title: "Portofolio Ini",
    desc: "Situs yang sedang kamu lihat — langit Jakarta biru muda tempat angin menggerakkan awan dan daun, kartu ID berayun di talinya, dan galaksi alat mengorbit di bagian Tentang.",
    detail: "Dibuat dengan Next.js, GSAP ScrollTrigger, dan Lenis, lalu direvisi bagian demi bagian: indeks proyek editorial, peta penerbangan pendidikan yang bisa digulir dari Jakarta ke Banten lalu kembali, pameran sertifikat berbingkai, dan bab penutup navy dengan pesawat kertas. Gerakkan mouse untuk mengaduk angin — dan tarik kartu ID-nya.",
    meta: "Web · Next.js",
    highlights: [["Gerak", "GSAP ScrollTrigger + Lenis"], ["Ciri khas", "Angin, awan & daun"], ["Pendidikan", "Peta penerbangan yang digulir"], ["Stack", "Next.js · TypeScript"]],
    alt: "Hero portofolio ini — judul REVCAH di samping kartu ID berayun di bawah langit biru muda", caption: "Hero portofolio — REVCAH",
  },
};
const STOPS_ID: Record<string, Partial<Stop>> = {
  tk: { where: "Jakarta Utara — awal mula", years: "Masa kecil", desc: "Ruang kelas pertamaku ada di Jakarta Utara — awal kecil di kota yang masih terasa seperti rumah.", facts: ["Kota Jakarta Utara", "D.K.I. Jakarta", "Taman Kanak-Kanak"] },
  sd: { where: "Jakarta Utara — bertumbuh", years: "Sekolah dasar", desc: "Sekolah dasar tetap di Jakarta Utara — langit lingkungan yang sama, beberapa langkah lebih jauh dari rumah.", facts: ["Kota Jakarta Utara", "D.K.I. Jakarta", "Sekolah Dasar"] },
  smp: { where: "Banten — pindah ke barat", years: "Sekolah menengah pertama", desc: "Dari Jakarta, perjalanan bergerak ke barat menuju La Tansa di Lebak, Banten — belajar jauh dari rumah, dalam ketenangan Parakansantri." },
  sma: { where: "Banten — bab berikutnya", years: "Sekolah menengah atas", desc: "Sekolah menengah atas berlanjut di La Tansa — tempat yang sama, bab baru, dan langkah yang lebih mantap menuju tahap berikutnya." },
  lp3i: { where: "Jakarta — pulang, naik level", years: "Sekarang", desc: "Kembali ke Jakarta untuk D3 Manajemen Informatika — ketua kelas, membangun aplikasi web & mobile, dan menjadi finalis nasional KMIPN VIII 2026 di sepanjang perjalanan.", facts: ["D3 Manajemen Informatika", "Ketua kelas", "Finalis KMIPN VIII"] },
};
const localizeProjects = (lang: Lang): Project[] =>
  lang === "en" ? PROJECTS : PROJECTS.map((p) => ({ ...p, ...PROJECTS_ID[p.id] }));
const localizeStops = (lang: Lang): Stop[] =>
  lang === "en" ? STOPS : STOPS.map((st) => ({ ...st, ...STOPS_ID[st.id] }));

/* ============================== helpers ============================== */

/* Tilt 3D di-lerp per frame (frame-rate independent) — tidak menyentak
   mengikuti gerakan mouse, dan balik ke datar dengan redaman halus. */
const tiltState = new WeakMap<HTMLElement, {
  tx: number; ty: number; cx: number; cy: number; raf: number; last: number; hovering: boolean;
}>();
function tiltProps() {
  const kick = (el: HTMLElement) => {
    let st = tiltState.get(el);
    if (!st) {
      st = { tx: 0.5, ty: 0.5, cx: 0.5, cy: 0.5, raf: 0, last: 0, hovering: false };
      tiltState.set(el, st);
    }
    if (st.raf) return;
    st.last = performance.now();
    const frame = (now: number) => {
      const cur = tiltState.get(el); if (!cur) return;
      cur.raf = 0;
      const dt = Math.min((now - cur.last) / 1000, 0.05); cur.last = now;
      const k = 1 - Math.exp(-dt * (cur.hovering ? 14 : 7));
      cur.cx += (cur.tx - cur.cx) * k;
      cur.cy += (cur.ty - cur.cy) * k;
      el.style.setProperty("--mx", `${(cur.cx * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(cur.cy * 100).toFixed(1)}%`);
      el.style.transform =
        `perspective(950px) rotateX(${((0.5 - cur.cy) * 7.5).toFixed(2)}deg) ` +
        `rotateY(${((cur.cx - 0.5) * 8.5).toFixed(2)}deg) translateY(${cur.hovering ? -5 : 0}px)`;
      if (cur.hovering || Math.abs(cur.tx - cur.cx) > 0.001 || Math.abs(cur.ty - cur.cy) > 0.001) {
        cur.raf = requestAnimationFrame(frame);
      } else {
        el.style.transform = "";
      }
    };
    st.raf = requestAnimationFrame(frame);
  };
  return {
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = e.currentTarget; const r = el.getBoundingClientRect();
      kick(el);
      const st = tiltState.get(el); if (!st) return;
      st.tx = (e.clientX - r.left) / r.width;
      st.ty = (e.clientY - r.top) / r.height;
      st.hovering = true;
    },
    onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
      const el = e.currentTarget;
      const st = tiltState.get(el); if (!st) return;
      st.hovering = false; st.tx = 0.5; st.ty = 0.5;
      kick(el);
    },
  };
}

/* ============================== wind canvas ============================== */
/* Daun hijau asli tertiup angin: bentuk runcing asimetris + tangkai + urat,
   hanya gradasi hijau. Gerak menyamping mengikuti arah angin, mengepak
   (flutter), berputar pelan, dengan hembusan alami yang mengencang lalu reda. */

type Leaf = {
  x: number; y: number; vx: number; vy: number; s: number; rot: number; spin: number;
  phase: number; flutter: number; flutterSpeed: number; depth: number; alpha: number;
  light: string; fill: string; dark: string; life: number;
};
/* palet hijau saja: [terang, utama, gelap/urat] */
const GREENS: [string, string, string][] = [
  ["#8fd6a4", "#3fae62", "#1e7a4a"],
  ["#a8e063", "#57b93e", "#2f7d32"],
  ["#7ed3a4", "#2e9e63", "#17603c"],
  ["#b5e48c", "#6abe30", "#3d7a1e"],
  ["#95d5b2", "#40916c", "#1b4332"],
  ["#c7e89a", "#84c441", "#4a7c2f"],
];

function WindCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let W = 0, H = 0, raf = 0;
    const leaves: Leaf[] = [];
    const streaks: { x: number; y: number; len: number; v: number; a: number }[] = [];
    let gust = 0, scrollVel = 0, lastY = window.scrollY;
    let mouseVX = 0, lastMouseX: number | null = null;
    /* hembusan alami: sesekali mengencang beberapa detik, lalu reda */
    let gustStart = 0, gustDur = 0, gustAmp = 0, nextGust = 2600 + Math.random() * 3000;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (anywhere = false, x?: number, y?: number, burst = false): Leaf => {
      const g = GREENS[Math.floor(Math.random() * GREENS.length)];
      const depth = 0.5 + Math.random() * 0.45; // jauh = kecil, lambat, pudar
      return {
        x: x ?? (anywhere ? Math.random() * W : -46),
        y: y ?? Math.random() * H,
        vx: burst ? (Math.random() - 0.2) * 6 : 0,
        vy: burst ? (Math.random() - 0.75) * 5 : 0,
        s: (5 + Math.random() * 4.5) * depth,
        rot: (Math.random() - 0.5) * 1.1,
        spin: (Math.random() - 0.5) * (burst ? 0.16 : 0.035),
        phase: Math.random() * Math.PI * 2,
        flutter: Math.random() * Math.PI * 2,
        flutterSpeed: 0.05 + Math.random() * 0.09,
        depth, alpha: 0.42 + depth * 0.34,
        light: g[0], fill: g[1], dark: g[2],
        life: burst ? 260 + Math.random() * 160 : Infinity,
      };
    };
    const COUNT = window.innerWidth < 700 ? 7 : 12;
    for (let i = 0; i < COUNT; i++) leaves.push(spawn(true));

    const onMouse = (e: MouseEvent) => {
      if (lastMouseX !== null) mouseVX = mouseVX * 0.55 + (e.clientX - lastMouseX) * 0.45;
      lastMouseX = e.clientX;
      // daun di dekat kursor terdorong angin tangan
      for (const l of leaves) {
        const ddx = l.x - e.clientX, ddy = l.y - e.clientY;
        const dist = Math.hypot(ddx, ddy);
        if (dist < 135 && dist > 1) {
          const force = (135 - dist) / 135;
          l.vx += (ddx / dist) * force * 0.6 + mouseVX * 0.005 * force;
          l.vy += (ddy / dist) * force * 0.45;
          l.spin += force * 0.012;
        }
      }
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,textarea,select,.ly-card-wrap")) return;
      for (let i = 0; i < 6; i++) leaves.push(spawn(false, e.clientX, e.clientY, true));
      if (leaves.length > 26) leaves.splice(0, leaves.length - 26);
      gust = Math.min(gust + 1.6, 6);
    };
    const onScroll = () => { scrollVel = window.scrollY - lastY; lastY = window.scrollY; };
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });

    const drawLeaf = (l: Leaf) => {
      const s = l.s;
      const flip = Math.cos(l.flutter);
      const squash = 0.45 + Math.abs(flip) * 0.55;
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.scale(flip < 0 ? -squash : squash, 1);
      ctx.globalAlpha = l.alpha;
      // tangkai pendek
      ctx.strokeStyle = l.dark;
      ctx.lineWidth = Math.max(0.8, s * 0.08);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-s * 0.85, 0);
      ctx.quadraticCurveTo(-s * 1.02, s * 0.08, -s * 1.14, s * 0.22);
      ctx.stroke();
      // badan daun pendek & lebar (bukan memanjang): pangkal bulat, ujung runcing
      const grad = ctx.createLinearGradient(-s, -s * 0.5, s, s * 0.5);
      grad.addColorStop(0, l.light);
      grad.addColorStop(0.55, l.fill);
      grad.addColorStop(1, l.dark);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-s * 0.88, 0);
      ctx.bezierCurveTo(-s * 0.55, -s * 0.78, s * 0.30, -s * 0.72, s, 0);
      ctx.bezierCurveTo(s * 0.30, s * 0.62, -s * 0.55, s * 0.68, -s * 0.88, 0);
      ctx.closePath();
      ctx.fill();
      // satu urat tengah tipis saja
      ctx.strokeStyle = l.dark;
      ctx.globalAlpha = l.alpha * 0.55;
      ctx.lineWidth = Math.max(0.7, s * 0.06);
      ctx.beginPath();
      ctx.moveTo(-s * 0.82, 0);
      ctx.quadraticCurveTo(0, -s * 0.08, s * 0.9, 0);
      ctx.stroke();
      ctx.restore();
    };

    const naturalGust = (t: number) => {
      if (t > nextGust && gustDur === 0) {
        gustStart = t;
        gustDur = 2400 + Math.random() * 1800;
        gustAmp = 1.5 + Math.random() * 1.7;
      }
      if (gustDur > 0) {
        const p = (t - gustStart) / gustDur;
        if (p >= 1) { gustDur = 0; nextGust = t + 5200 + Math.random() * 5200; return 0; }
        return Math.sin(p * Math.PI) * gustAmp;
      }
      return 0;
    };

    let smoothWind = 0.9, lastFrameT = 0;
    const frame = (t: number) => {
      if (document.hidden) { lastFrameT = t; raf = requestAnimationFrame(frame); return; }
      // step = 1 pada 60fps; fisika sama di layar 60/120Hz
      const step = lastFrameT ? Math.min(Math.max((t - lastFrameT) / 16.667, 0.25), 3) : 1;
      lastFrameT = t;
      ctx.clearRect(0, 0, W, H);
      scrollVel *= Math.pow(0.92, step); gust *= Math.pow(0.985, step); mouseVX *= Math.pow(0.9, step);
      const breeze = 0.85 + Math.sin(t / 3400) * 0.30 + Math.sin(t / 1250 + 1.7) * 0.16;
      const windTarget = breeze + naturalGust(t) + gust
        + Math.min(Math.abs(scrollVel) / 30, 1.8)
        + Math.min(Math.abs(mouseVX) / 70, 1.3);
      smoothWind += (windTarget - smoothWind) * (1 - Math.exp(-step * 0.045));
      const wind = smoothWind;

      // garis angin hanya muncul saat hembusan kencang
      if (wind > 2.55 && Math.random() < 0.20 * step) {
        streaks.push({ x: -160, y: Math.random() * H, len: 46 + Math.random() * 60, v: 10 + wind * 3.2, a: 0.14 + Math.random() * 0.18 });
      }
      ctx.lineCap = "round";
      for (let i = streaks.length - 1; i >= 0; i--) {
        const st = streaks[i];
        st.x += st.v * step;
        if (st.x - st.len > W + 60) { streaks.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(255,255,255,${st.a})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x - st.len, st.y);
        ctx.quadraticCurveTo(st.x - st.len / 2, st.y - 9, st.x, st.y);
        ctx.stroke();
      }

      for (let i = leaves.length - 1; i >= 0; i--) {
        const l = leaves[i];
        // menyamping mengikuti angin; vertikal hanya melayang naik-turun
        const targetVx = wind * 1.9 * l.depth;
        l.vx += (targetVx - l.vx) * (1 - Math.pow(1 - 0.022, step));
        const lift = Math.sin(t / 780 + l.phase) * 0.42 - Math.max(0, wind - 1.6) * 0.16;
        l.vy += (lift - l.vy) * (1 - Math.pow(1 - 0.03, step));
        l.x += l.vx * step;
        l.y += (l.vy + Math.sin(t / 640 + l.phase * 2) * 0.28) * step;
        const heading = Math.atan2(l.vy * 0.9, Math.max(1.2, l.vx))
          + Math.sin(t / 900 + l.phase) * 0.55;
        const diff = Math.atan2(Math.sin(heading - l.rot), Math.cos(heading - l.rot));
        l.rot += diff * (1 - Math.pow(1 - 0.035, step)) + l.spin * (0.6 + wind * 0.55) * step;
        l.spin *= Math.pow(0.985, step);
        l.flutter += l.flutterSpeed * (0.7 + wind * 0.75) * step;
        if (l.life !== Infinity) { l.life -= step; if (l.life <= 0) { leaves.splice(i, 1); continue; } }
        if (l.x > W + 56 || l.y > H + 70 || l.y < -80 || l.x < -110) {
          leaves[i] = spawn(false);
          continue;
        }
        drawLeaf(l);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return <canvas ref={ref} className="wind-canvas" aria-hidden="true" />;
}

/* ============================== education map ============================== */

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (p: number) => { const t = clamp01(p); return t * t * t * (t * (t * 6 - 15) + 10); };

/* ============================== galaxy tech stack ============================== */

const GALAXY_STACK = STACK.slice(0, 12); // Next.js … Figma
const GALAXY_EXTRA = STACK.slice(12); // data tools, shown as a caption row

type OrbitChip = { ring: number; angle: number };
// Dua ring saja: chip sempit di dalam, chip lebar di luar. Sudut awal rata
// persis dan SEMUA chip berputar dengan kecepatan sudut yang sama, jadi
// jarak antar-chip tidak pernah berubah — tidak ada lagi yang numpuk.
const ORBIT_INNER = ["React", "Git", "Expo", "Figma", "Node.js"];
const ORBIT_OUTER = ["Next.js", "TypeScript", "Tailwind", "React Native", "Redux Toolkit", "Supabase", "GitHub"];
const ORBIT_SPEED = 0.15; // rad/detik, sama untuk semua label & searah spiral

// Label kecil (titik + logo + nama) duduk DI ATAS ring orbit di dalam
// galaksi, seperti titik-titik bintang berlabel di referensi.

function GalaxyStack({ lang }: { lang: Lang }) {
  const t = T[lang];
  const langRef = useRef(lang);
  useEffect(() => { langRef.current = lang; }, [lang]);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const coreCanvasRef = useRef<HTMLCanvasElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ufoRef = useRef<HTMLButtonElement>(null);
  const speechRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const chaseRef = useRef<(() => void) | null>(null);
  const speechValRef = useRef<string | null>(null);
  const [speech, setSpeech] = useState<string | null>(null);
  const [hintKey, setHintKey] = useState<"galaxyHint" | "galaxyChaseHint" | "galaxyChasedHint">("galaxyHint");

  useEffect(() => {
    const box = boxRef.current, canvas = canvasRef.current, coreCanvas = coreCanvasRef.current;
    if (!box || !canvas || !coreCanvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const coreCtx = coreCanvas.getContext("2d"); if (!coreCtx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const chips: OrbitChip[] = GALAXY_STACK.map((s) => {
      const ring = ORBIT_INNER.includes(s.name) ? 0 : 1;
      const list = ring === 0 ? ORBIT_INNER : ORBIT_OUTER;
      const slot = list.indexOf(s.name);
      const offset = ring === 0 ? -Math.PI / 2 : -Math.PI / 2 + Math.PI / list.length + 0.38;
      return { ring, angle: offset + (slot / list.length) * Math.PI * 2 };
    });

    // starfield (3D-ish: depth drives size/twinkle/parallax)
    const stars = Array.from({ length: 220 }, () => ({
      x: Math.random(), y: Math.random(), z: 0.25 + Math.random() * 0.75,
      r: 0.5 + Math.random() * 1.6, tw: Math.random() * Math.PI * 2,
    }));
    // Debu bintang halus di dua lengan spiral: titik kecil rapat mengikuti
    // lengan, tanpa halo besar (halo besar = cincin gelembung).
    const gauss = () => (Math.random() + Math.random() + Math.random()) / 1.5 - 1;
    const dust = Array.from({ length: 800 }, (_, i) => {
      const arm = i % 2;
      const t = Math.pow(Math.random(), 0.62);
      const inArm = Math.random() < 0.88;
      return {
        arm, t,
        off: gauss() * (inArm ? 0.24 * (1.1 - t * 0.5) : 0.7),
        r: 0.45 + Math.random() * 1.05 * (1.1 - t * 0.55),
        bright: Math.random() < 0.035,
        tw: Math.random() * Math.PI * 2,
        c: t < 0.26 ? "#ffffff" : t < 0.55 ? "#e0e7ff" : Math.random() < 0.55 ? "#c7d2fe" : Math.random() < 0.5 ? "#fae8ff" : "#99f6e4",
      };
    });
    // gas nebula tipis & berbulu di sepanjang lengan (alpha rendah, tanpa tepi)
    const NEBULA = ["199,210,254", "224,231,255", "186,230,253", "237,233,254", "204,251,241"];
    const nebula = Array.from({ length: 20 }, (_, i) => {
      const t = Math.pow(Math.random(), 0.75);
      return {
        arm: i % 2, t: 0.10 + t * 0.88, off: gauss() * 0.30,
        size: 0.22 + Math.random() * 0.34,
        c: NEBULA[Math.floor(Math.random() * NEBULA.length)],
        alpha: 0.22 + Math.random() * 0.20,
      };
    });

    let W = 0, H = 0, raf = 0, last = performance.now(), rot = 0;
    let mouseX = 0, mouseY = 0, tiltX = 0, tiltY = 0, hoverPause = false;
    let orbitSpeed = 1, ufoBank = 0;

    type Phase = "wait" | "enter" | "steal" | "hold" | "flee" | "return";
    let phase: Phase = "wait";
    let phaseT = reduced ? Infinity : 1.4; // first theft soon after load
    let target = 1; // React first, like the reference
    let ufo = { x: -140, y: 40 };
    let stolen = -1;
    let returnFrom = { x: 0, y: 0 };
    let returnT = 0;

    // Canvas digambar lebih besar dari kotaknya (padding di semua sisi)
    // supaya nebula/debu memudar habis SEBELUM menyentuh tepi canvas —
    // tidak ada lagi garis persegi bekas potongan canvas.
    const PAD_X = 110, PAD_Y = 90;
    const resize = () => {
      const r = box.getBoundingClientRect();
      W = Math.max(300, r.width); H = Math.max(340, r.height);
      const dpr = Math.min(1.25, window.devicePixelRatio || 1);
      canvas.width = (W + PAD_X * 2) * dpr; canvas.height = (H + PAD_Y * 2) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, PAD_X * dpr, PAD_Y * dpr);
      coreCanvas.width = (W + PAD_X * 2) * dpr; coreCanvas.height = (H + PAD_Y * 2) * dpr;
      coreCtx.setTransform(dpr, 0, 0, dpr, PAD_X * dpr, PAD_Y * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(box);

    // Galaksi spiral dilihat miring (tilt 3D): cakram elips ~2.2:1,
    // diputar sedikit, label mengorbit di ring elips yang sama.
    const TILT = -0.21; // rad, kemiringan sumbu galaksi
    const SQUASH = 0.45; // ry/rx cakram
    const geom = () => {
      const rx = Math.max(110, Math.min(W / 2 - (W < 520 ? 40 : 34), (H / 2 - 46) / SQUASH));
      return { cx: W / 2 + tiltX * 8, cy: H / 2 + 8 + tiltY * 6, rx, squash: SQUASH, tilt: TILT };
    };
    const chipPos = (i: number) => {
      const c = chips[i], g = geom();
      const rx = c.ring === 0 ? g.rx * 0.54 : g.rx * 0.80;
      const ex = Math.cos(c.angle) * rx, ey = Math.sin(c.angle) * rx * g.squash;
      const x = g.cx + ex * Math.cos(g.tilt) - ey * Math.sin(g.tilt);
      const y = g.cy + ex * Math.sin(g.tilt) + ey * Math.cos(g.tilt);
      const depth = (Math.sin(c.angle) + 1) / 2; // 0 belakang, 1 depan
      return { x, y, depth };
    };

    const setSpeechBoth = (s: string | null) => { speechValRef.current = s; setSpeech(s); };

    chaseRef.current = () => {
      if (phase === "hold" || phase === "steal") {
        phase = "flee"; phaseT = 0;
        setSpeechBoth(T[langRef.current].caught);
        setHintKey("galaxyChasedHint");
      }
    };

    let galaxyVisible = true, lastDraw = 0;
    const galaxyIO = new IntersectionObserver(([e]) => { galaxyVisible = e.isIntersecting; }, { rootMargin: "160px" });
    galaxyIO.observe(box);
    const draw = (now: number) => {
      if (!galaxyVisible || document.hidden) { last = now; raf = requestAnimationFrame(draw); return; }
      if (!reduced && now - lastDraw < 33) { raf = requestAnimationFrame(draw); return; }
      lastDraw = now;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!reduced) {
        const tiltK = 1 - Math.exp(-dt * 4.2);
        tiltX += (mouseX - tiltX) * tiltK;
        tiltY += (mouseY - tiltY) * tiltK;
        // hover melambatkan orbit secara bertahap, bukan berhenti mendadak
        orbitSpeed += ((hoverPause ? 0.12 : 1) - orbitSpeed) * (1 - Math.exp(-dt * 3.2));
        rot += dt * ORBIT_SPEED * orbitSpeed;
        for (const c of chips) c.angle += ORBIT_SPEED * dt * orbitSpeed;
      }

      /* ---- galaksi seperti referensi: cakram ruang gelap melingkar,
              inti putih terang, nebula biru, bintang rapat, ring orbit tipis.
              Diadaptasi terkandung di kolom kanan di atas langit biru muda. ---- */
      ctx.clearRect(-PAD_X, -PAD_Y, W + PAD_X * 2, H + PAD_Y * 2);
      coreCtx.clearRect(-PAD_X, -PAD_Y, W + PAD_X * 2, H + PAD_Y * 2);
      const { cx, cy, rx: R, squash, tilt } = geom();
      const WIND = 5.1; // seberapa rapat lengan spiral melilit inti

      // percik bintang samar di luar galaksi (kedalaman ruang)
      for (let si = 0; si < 90; si++) { const st = stars[si];
        const tw = reduced ? 0.7 : 0.4 + 0.6 * Math.abs(Math.sin(now / 1100 + st.tw));
        ctx.globalAlpha = tw * 0.35 * st.z;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(st.x * W, st.y * H, st.r * st.z * 0.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);

      // ketebalan cakram: lapisan gelap bergeser ke bawah = tepi depan galaksi
      for (const [dy, alpha] of [[16, 0.10], [11, 0.14], [6, 0.18]] as const) {
        ctx.save();
        ctx.translate(0, dy);
        ctx.scale(1, squash);
        const edge = ctx.createRadialGradient(0, 0, R * 0.3, 0, 0, R);
        edge.addColorStop(0, `rgba(199,210,254,${alpha})`);
        edge.addColorStop(0.85, `rgba(186,230,253,${alpha})`);
        edge.addColorStop(1, "rgba(186,230,253,0)");
        ctx.fillStyle = edge;
        ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      // ruang cakram: koordinat lingkaran, dipipihkan squash -> elips miring.
      // Tanpa clip keras: semua lapisan memudar ke tepi (feathered).
      ctx.save();
      ctx.scale(1, squash);

      const disc = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
      disc.addColorStop(0, "rgba(99,102,241,.58)");
      disc.addColorStop(0.45, "rgba(129,140,248,.48)");
      disc.addColorStop(0.72, "rgba(165,180,252,.34)");
      disc.addColorStop(0.88, "rgba(224,242,254,.08)");
      disc.addColorStop(1, "rgba(186,230,253,0)");
      ctx.fillStyle = disc;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

      // nebula gas berbulu mengikuti lengan spiral
      for (const nb of nebula) {
        const a = rot * 0.85 + nb.arm * Math.PI + nb.t * WIND + nb.off;
        const nx = Math.cos(a) * nb.t * R, ny = Math.sin(a) * nb.t * R;
        const rad = nb.size * R;
        const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, rad);
        ng.addColorStop(0, `rgba(${nb.c},${(Math.min(0.5, nb.alpha * 1.35) * Math.pow(Math.max(0, 1 - nb.t), 0.7)).toFixed(3)})`);
        ng.addColorStop(1, `rgba(${nb.c},0)`);
        ctx.fillStyle = ng;
        ctx.beginPath(); ctx.arc(nx, ny, rad, 0, Math.PI * 2); ctx.fill();
      }

      // cahaya lengan spiral: sapuan lembut mengikuti lilitan lengan
      ctx.lineCap = "round";
      for (let arm = 0; arm < 2; arm++) {
        for (let t = 0.07; t < 0.99; t += 0.025) {
          const a1 = rot + arm * Math.PI + t * WIND;
          const a2 = rot + arm * Math.PI + (t + 0.03) * WIND;
          ctx.strokeStyle = t < 0.4 ? "rgba(255,255,255,.28)" : "rgba(199,210,254,.22)";
          ctx.lineWidth = (1 - t) * R * 0.11 + 5;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a1) * t * R, Math.sin(a1) * t * R);
          ctx.lineTo(Math.cos(a2) * (t + 0.03) * R, Math.sin(a2) * (t + 0.03) * R);
          ctx.stroke();
        }
        // jalur debu gelap di sisi dalam lengan (dust lane)
        for (let t = 0.16; t < 0.96; t += 0.025) {
          const a1 = rot + arm * Math.PI + t * WIND - 0.34;
          const a2 = rot + arm * Math.PI + (t + 0.03) * WIND - 0.34;
          ctx.strokeStyle = "rgba(165,180,252,.08)";
          ctx.lineWidth = (1 - t) * R * 0.045 + 2.5;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a1) * t * R, Math.sin(a1) * t * R);
          ctx.lineTo(Math.cos(a2) * (t + 0.03) * R, Math.sin(a2) * (t + 0.03) * R);
          ctx.stroke();
        }
      }

      // bintang latar di dalam cakram, memudar ke tepi
      for (const st of stars) {
        const sx = (st.x - 0.5) * 2 * R, sy = (st.y - 0.5) * 2 * R;
        const rr = Math.hypot(sx, sy) / R;
        if (rr > 1) continue;
        const tw = reduced ? 0.85 : 0.55 + 0.45 * Math.sin(now / 900 + st.tw);
        ctx.globalAlpha = tw * (0.35 + st.z * 0.65) * Math.pow(1 - rr, 0.45);
        ctx.fillStyle = st.z > 0.55 ? "#ffffff" : "#c7d2fe";
        ctx.beginPath(); ctx.arc(sx, sy, st.r * st.z * 0.85, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // debu bintang lengan spiral melilit inti
      for (const d of dust) {
        const a = rot + d.arm * Math.PI + d.t * WIND + d.off;
        const x = Math.cos(a) * d.t * R, y = Math.sin(a) * d.t * R;
        const fade = Math.pow(Math.max(0, 1 - d.t), 0.5);
        const tw = reduced ? 1 : 0.88 + 0.12 * Math.sin(now / 800 + d.tw);
        if (d.bright) {
          ctx.globalAlpha = 0.28 * fade * tw;
          ctx.fillStyle = d.c;
          ctx.beginPath(); ctx.arc(x, y, d.r * 3.4, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = Math.min(1, (0.20 + 0.55 * fade) * tw);
        ctx.fillStyle = d.c;
        ctx.beginPath(); ctx.arc(x, y, d.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // tonjolan inti (bulge) terang, elips mengikuti cakram
      const pulse = 1 + (reduced ? 0 : Math.sin(now / 1600) * 0.03);
      const core = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.46 * pulse);
      core.addColorStop(0, "rgba(255,255,255,1)");
      core.addColorStop(0.16, "rgba(255,255,255,.96)");
      core.addColorStop(0.36, "rgba(219,234,254,.70)");
      core.addColorStop(0.66, "rgba(147,197,253,.20)");
      core.addColorStop(1, "rgba(147,197,253,0)");
      ctx.fillStyle = core;
      ctx.beginPath(); ctx.arc(0, 0, R * 0.46 * pulse, 0, Math.PI * 2); ctx.fill();
      ctx.restore(); // lepas squash

      // ring orbit elips tipis — label duduk di ring 0.54R & 0.80R
      for (const [rr, style, lw] of [
        [0.54, "rgba(255,255,255,.80)", 1.3],
        [0.67, "rgba(224,231,255,.35)", 1],
        [0.80, "rgba(224,231,255,.55)", 1.1],
      ] as const) {
        ctx.beginPath();
        ctx.ellipse(0, 0, R * rr, R * rr * squash, 0, 0, Math.PI * 2);
        ctx.strokeStyle = style; ctx.lineWidth = lw; ctx.stroke();
      }
      ctx.restore();

      /* Lapisan depan di canvas overlay (z di antara label belakang &
         depan): inti + debu lengan sisi depan menutupi label yang sedang
         lewat di belakang galaksi. */
      coreCtx.save();
      coreCtx.translate(cx, cy);
      coreCtx.rotate(tilt);
      coreCtx.scale(1, squash);
      const coreTop = coreCtx.createRadialGradient(0, 0, 0, 0, 0, R * 0.40 * pulse);
      coreTop.addColorStop(0, "rgba(255,255,255,.98)");
      coreTop.addColorStop(0.22, "rgba(255,255,255,.88)");
      coreTop.addColorStop(0.5, "rgba(219,234,254,.42)");
      coreTop.addColorStop(1, "rgba(219,234,254,0)");
      coreCtx.fillStyle = coreTop;
      coreCtx.beginPath(); coreCtx.arc(0, 0, R * 0.40 * pulse, 0, Math.PI * 2); coreCtx.fill();
      for (const d of dust) {
        const a = rot + d.arm * Math.PI + d.t * WIND + d.off;
        if (Math.sin(a) < 0.15 || d.t < 0.18) continue; // sisi depan saja
        const fade = Math.pow(Math.max(0, 1 - d.t), 0.5);
        coreCtx.globalAlpha = 0.35 * fade;
        coreCtx.fillStyle = d.c;
        coreCtx.beginPath();
        coreCtx.arc(Math.cos(a) * d.t * R, Math.sin(a) * d.t * R, d.r, 0, Math.PI * 2);
        coreCtx.fill();
      }
      coreCtx.globalAlpha = 1;
      coreCtx.restore();

      /* ---- UFO state machine ---- */
      if (!reduced) {
        phaseT -= dt;
        const tp = chipPos(target);
        if (phase === "wait" && phaseT <= 0) { phase = "enter"; }
        else if (phase === "enter") {
          const tx = Math.max(76, Math.min(W - 76, tp.x));
          ufo.x += (tx - ufo.x) * Math.min(1, dt * 1.7);
          ufo.y += (tp.y - 74 - ufo.y) * Math.min(1, dt * 1.7);
          if (Math.hypot(tx - ufo.x, tp.y - 74 - ufo.y) < 14) {
            phase = "steal"; phaseT = 0.9; stolen = target;
            setSpeechBoth(T[langRef.current].borrow(GALAXY_STACK[target].name));
          }
        } else if (phase === "steal" && phaseT <= 0) {
          phase = "hold"; phaseT = 7;
          setHintKey("galaxyChaseHint");
        } else if (phase === "hold") {
          ufo.y += Math.sin(now / 380) * 0.35;
          ufo.x += Math.sin(now / 900) * 0.22;
          if (phaseT <= 0) { phase = "flee"; setSpeechBoth(T[langRef.current].thanks); }
        } else if (phase === "flee") {
          phaseT += dt;
          const fleeV = 240 + Math.min(phaseT, 1) * 620; // kabur makin kencang
          ufo.x += dt * fleeV; ufo.y -= dt * fleeV * 0.34;
          if (ufo.x > W + 160) {
            // label drops back into orbit
            phase = "return"; returnT = 0;
            returnFrom = { x: Math.min(ufo.x, W - 70), y: Math.max(50, ufo.y + 66) };
            setSpeechBoth(null);
            ufo = { x: -140, y: 40 };
          }
        } else if (phase === "return") {
          returnT += dt / 0.85;
          if (returnT >= 1) {
            stolen = -1; phase = "wait"; phaseT = 8 + Math.random() * 5;
            target = Math.floor(Math.random() * GALAXY_STACK.length);
            setHintKey("galaxyHint");
          }
        }
      } else {
        // reduced motion: UFO parked by the core with its speech, chips static
        stolen = -1; ufo = { x: W * 0.30, y: H * 0.24 };
        if (!speechValRef.current) setSpeechBoth(T[langRef.current].borrow("React"));
      }

      /* ---- position labels on their rings (depth halus saja) ---- */
      for (let i = 0; i < chips.length; i++) {
        const el = chipRefs.current[i]; if (!el) continue;
        let { x, y, depth } = chipPos(i);
        const depthE = depth * depth * (3 - 2 * depth);
        let scale = 0.84 + depthE * 0.36;
        let opacity = 0.58 + depthE * 0.42;
        if (i === stolen && (phase === "steal" || phase === "hold" || phase === "flee")) {
          const lift = phase === "steal" ? ease(1 - Math.max(0, phaseT) / 0.9) : 1;
          x = lerp(x, ufo.x, lift);
          y = lerp(y, ufo.y + 58, lift);
          scale = lerp(scale, 1, lift); opacity = 1;
          depth = 2;
        } else if (i === stolen && phase === "return") {
          const p = ease(Math.min(1, returnT));
          x = lerp(returnFrom.x, x, p);
          y = lerp(returnFrom.y, y, p) - Math.sin(p * Math.PI) * 46;
          scale = 1; opacity = 1; depth = 2;
        }
        el.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        el.style.opacity = String(opacity);
        el.style.filter = depth >= 2 ? "none" : `brightness(${(0.82 + depthE * 0.23).toFixed(3)})`;
        el.style.zIndex = String(10 + Math.round(depth * 20));
        el.classList.toggle("stolen", i === stolen && phase !== "return");
      }

      /* ---- position UFO + speech + beam ---- */
      const ufoEl = ufoRef.current, spEl = speechRef.current, beamEl = beamRef.current;
      const ufoVisible = reduced || phase !== "wait" && phase !== "return";
      if (ufoEl) {
        const bankTarget = phase === "flee" ? 14 : Math.sin(now / 700) * 3;
        ufoBank += (bankTarget - ufoBank) * (reduced ? 1 : 1 - Math.exp(-dt * 6));
        ufoEl.style.transform = `translate(-50%,-50%) translate(${ufo.x.toFixed(1)}px,${(ufo.y + (reduced ? 0 : Math.sin(now / 420) * 4)).toFixed(1)}px) rotate(${ufoBank.toFixed(1)}deg)`;
        ufoEl.style.opacity = ufoVisible ? "1" : "0";
        ufoEl.style.pointerEvents = phase === "hold" || phase === "steal" ? "auto" : "none";
      }
      if (spEl) {
        const sx = Math.max(122, Math.min(W - 122, ufo.x));
        spEl.style.transform = `translate(-50%,-100%) translate(${sx}px,${ufo.y - 46}px)`;
        spEl.style.opacity = speechValRef.current && ufoVisible ? "1" : "0";
      }
      if (beamEl) {
        const on = phase === "steal" || phase === "hold";
        beamEl.style.opacity = on ? "0.85" : "0";
        beamEl.style.transform = `translate(-50%,0) translate(${ufo.x}px,${ufo.y + 16}px)`;
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const onMouse = (e: MouseEvent) => {
      const r = box.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onEnter = () => { hoverPause = true; };
    const onLeave = () => { hoverPause = false; mouseX = 0; mouseY = 0; };
    box.addEventListener("mousemove", onMouse);
    box.addEventListener("mouseenter", onEnter);
    box.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); galaxyIO.disconnect();
      box.removeEventListener("mousemove", onMouse);
      box.removeEventListener("mouseenter", onEnter);
      box.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="galaxy-wrap">
      <div className="galaxy" ref={boxRef} role="img"
        aria-label={t.galaxyAria}>
        <canvas ref={canvasRef} className="galaxy-canvas" />
        <canvas ref={coreCanvasRef} className="galaxy-core-canvas" aria-hidden="true" />
        <div className="galaxy-beam" ref={beamRef} aria-hidden="true" />
        {GALAXY_STACK.map((s, i) => (
          <div key={s.name} className="orbit-label"
            ref={(el) => { chipRefs.current[i] = el; }}>
            <span className="orbit-dot" aria-hidden="true" />
            {s.logo
              ? /* eslint-disable-next-line @next/next/no-img-element */
                <img src={s.logo} alt="" loading="lazy" />
              : <span className="mono-badge">{s.badge}</span>}
            <span>{s.name === "Redux Toolkit" ? "Redux" : s.name}</span>
          </div>
        ))}
        <div className="ufo-speech" ref={speechRef} aria-live="polite">
          {speech}
          {speech && (speech.startsWith("Pinjam") || speech.startsWith("Can I borrow")) && <small>{t.clickChase}</small>}
        </div>
        <button type="button" className="ufo" ref={ufoRef}
          aria-label={t.ufoAria}
          onClick={() => chaseRef.current?.()}>
          <svg viewBox="0 0 160 92" width="96" height="55" aria-hidden="true">
            <ellipse cx="80" cy="70" rx="72" ry="17" fill="#7dd3fc" />
            <ellipse cx="80" cy="64" rx="72" ry="17" fill="#e0f2fe" />
            <ellipse cx="80" cy="62" rx="46" ry="12" fill="#bae6fd" />
            <path d="M48 60a32 34 0 0 1 64 0z" fill="rgba(186,230,253,.55)" stroke="#e0f2fe" strokeWidth="2.5" />
            <circle cx="80" cy="42" r="13" fill="#34d399" />
            <circle cx="75" cy="40" r="2.6" fill="#064e3b" />
            <circle cx="85" cy="40" r="2.6" fill="#064e3b" />
            <path d="M74 49q6 4 12 0" stroke="#064e3b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M80 29v-8" stroke="#34d399" strokeWidth="3" strokeLinecap="round" />
            <circle cx="80" cy="18" r="4" fill="#fbbf24" />
            {[26, 52, 80, 108, 134].map((x) => (
              <circle key={x} cx={x} cy={x === 80 ? 72 : 68} r="4.4" fill="#fbbf24" />
            ))}
          </svg>
        </button>
      </div>
      <div className="galaxy-foot">
        <span className="galaxy-hint">{t[hintKey]}</span>
        <span className="galaxy-extra">
          + {GALAXY_EXTRA.map((s) => s.name).join(" · ")}
        </span>
      </div>
    </div>
  );
}

function EducationMap({ progress, active, onPin, lang, stops }: { progress: number; active: number; onPin: (i: number) => void; lang: Lang; stops: Stop[] }) {
  const t = T[lang];
  // Clean illustrated map artwork (1792x1344, no baked pins/route) with an SVG
  // overlay in the same coordinate space: pins, route and plane stay aligned
  // while the camera pans/zooms between stops.
  const routeD = `M ${stops[0].pin.x} ${stops[0].pin.y} Q 786 896 ${stops[1].pin.x} ${stops[1].pin.y} Q 682 812 ${stops[2].pin.x} ${stops[2].pin.y} Q 558 934 ${stops[3].pin.x} ${stops[3].pin.y} Q 706 792 ${stops[4].pin.x} ${stops[4].pin.y}`;
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<SVGGElement>(null);
  const targetRef = useRef(progress);
  useEffect(() => { targetRef.current = progress; }, [progress]);

  useEffect(() => {
    const cams = [{ x: 0.40, y: 0.60, s: 1.15 }, ...STOPS.map((s) => s.cam)];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let cur = targetRef.current;
    let lastT = 0, planeAngle: number | null = null;
    let mapVisible = true;
    const mapIO = stageRef.current ? new IntersectionObserver(([e]) => { mapVisible = e.isIntersecting; }, { rootMargin: "160px" }) : null;
    if (stageRef.current && mapIO) mapIO.observe(stageRef.current);
    const tick = (now: number) => {
      if (!mapVisible) { lastT = now; raf = requestAnimationFrame(tick); return; }
      const target = targetRef.current;
      const dt = lastT ? Math.min((now - lastT) / 1000, 0.1) : 0.016;
      lastT = now;
      // lerp eksponensial: kamera sama halusnya di 60Hz maupun 120Hz
      cur = reduced ? target : cur + (target - cur) * (1 - Math.exp(-dt * 5.4));
      if (Math.abs(target - cur) < 0.0004) cur = target;
      const seg = clamp01(cur) * (cams.length - 1);
      const i = Math.min(cams.length - 2, Math.floor(seg));
      const p = ease(seg - i);
      const fx = lerp(cams[i].x, cams[i + 1].x, p);
      const fy = lerp(cams[i].y, cams[i + 1].y, p);
      const sc = lerp(cams[i].s, cams[i + 1].s, p);
      const stage = stageRef.current;
      if (stage) {
        stage.style.transformOrigin = `${fx * 100}% ${fy * 100}%`;
        stage.style.transform = `scale(${sc})`;
      }
      const path = pathRef.current;
      if (path) {
        const L = path.getTotalLength();
        path.style.strokeDasharray = `${L}`;
        path.style.strokeDashoffset = `${L * (1 - clamp01(cur))}`;
        const at = clamp01(cur) * L;
        const pt = path.getPointAtLength(at);
        const pt2 = path.getPointAtLength(Math.min(L, at + 3));
        const pt1 = path.getPointAtLength(Math.max(0, at - 3));
        const rawA = Math.atan2(pt2.y - pt1.y, pt2.x - pt1.x);
        if (planeAngle === null || reduced) planeAngle = rawA;
        else {
          const diff = Math.atan2(Math.sin(rawA - planeAngle), Math.cos(rawA - planeAngle));
          planeAngle += diff * (1 - Math.exp(-dt * 7));
        }
        const bob = reduced ? 0 : Math.sin(now / 460) * 3.2;
        const roll = reduced ? 0 : Math.sin(now / 640) * 3.2;
        const a = (planeAngle * 180) / Math.PI + roll;
        // counter-scale so the plane keeps a constant screen size while zooming
        planeRef.current?.setAttribute("transform",
          `translate(${(pt.x - Math.sin(planeAngle) * bob).toFixed(1)} ${(pt.y + Math.cos(planeAngle) * bob).toFixed(1)}) rotate(${a.toFixed(1)}) scale(${(1.05 / sc).toFixed(3)})`);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); mapIO?.disconnect(); };
  }, []);

  return (
    <div className="map-stage" ref={stageRef}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/education-map.webp" loading="lazy" decoding="async" alt={t.mapAlt} draggable={false} width={1400} height={1050} />
      <svg viewBox="0 0 1792 1344" preserveAspectRatio="xMidYMid slice" role="img"
        aria-label={t.mapAria}>
        <defs>
          <linearGradient id="route-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#075a9e" />
            <stop offset="62%" stopColor="#0e7fd6" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <path d={routeD} fill="none" stroke="rgba(7,38,63,.34)" strokeWidth="3" strokeDasharray="1.5 11" strokeLinecap="round" />
        <path ref={pathRef} d={routeD} fill="none" stroke="url(#route-grad)" strokeWidth="4" strokeLinecap="round" />
        {stops.map((s, idx) => (
          <g key={s.id} className={`pin ${idx === active ? "active" : ""}`} onClick={() => onPin(idx)}
            transform={`translate(${s.pin.x} ${s.pin.y})`}>
            {idx === active && <circle className="pulse" r="13" />}
            <circle r="36" fill="transparent" />
            <circle className="core" r="9" />
            <circle r="3.4" fill={idx === active ? "#f59e0b" : "#075a9e"} />
            <g className="pin-label-wrap">
              <line x1="0" y1="-12" x2="14" y2="-28" stroke="#07263f" strokeWidth="1.8" />
              <text textAnchor="start" x="18" y="-34" fontSize="20" letterSpacing="2">{s.pin.label.toUpperCase()}</text>
            </g>
          </g>
        ))}
        <g ref={planeRef} className="map-plane">
          <path d="M34,0 L8,-5 L-17,-26 L-24,-25 L-15,-4 L-30,-4 L-34,-13 L-40,-13 L-38,0 L-40,13 L-34,13 L-30,4 L-15,4 L-24,25 L-17,26 L8,5 Z"
            fill="#ffffff" stroke="#07263f" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M-38,0 L-40,-13 L-34,-13 L-30,-4 L-30,4 L-34,13 L-40,13 Z" fill="#f59e0b" />
          <circle cx="16" cy="0" r="3.2" fill="#075a9e" />
          <circle cx="7" cy="0" r="2.1" fill="#7cc4f2" />
          <circle cx="-2" cy="0" r="2.1" fill="#7cc4f2" />
        </g>
      </svg>
    </div>
  );
}


/* ============================== lanyard ID ============================== */
/* Kartu ID gantung dari tali lebar bertuliskan REVCAH + klip besi. Titik
   klip disimulasikan sebagai massa di ujung tali elastis (pegas ke angkar
   di atas layar + gravitasi + redaman): ditarik ke mana pun talinya
   menegang diagonal, dilepas kartunya ngayun seperti pendulum sambil
   flip 3D menunjukkan sisi belakang, lalu diam menghadap depan lagi. */
function LanyardCard({ lang }: { lang: Lang }) {
  const t = T[lang];
  const zoneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const strapRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const zone = zoneRef.current, card = cardRef.current;
    const strap = strapRef.current, shadow = shadowRef.current;
    if (!zone || !card || !strap) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ANCHOR_Y = -132;
    let W = 0, H = 0, restX = 0, restY = 0, L0 = 282;
    let px = 0, py = 0, vx = 0, vy = 0;
    let flip = 0, flipVel = 0, tiltX = 0;
    let dragging = false, grabDX = 0, grabDY = 0, targetX = 0, targetY = 0;
    let samples: { x: number; y: number; t: number }[] = [];
    const measure = () => {
      W = zone.clientWidth; H = zone.clientHeight;
      restX = W / 2;
      restY = card.offsetTop - 34;
      L0 = restY - ANCHOR_Y - 16;
    };
    measure();
    window.addEventListener("resize", measure);
    const clampTarget = (x: number, y: number) => {
      const dx = x - restX, dy = y - ANCHOR_Y;
      const d = Math.hypot(dx, dy), max = L0 * 1.62;
      if (d > max) {
        const soft = max + (d - max) * 0.32;
        x = restX + (dx / d) * soft; y = ANCHOR_Y + (dy / d) * soft;
      }
      return { x: Math.max(84, Math.min(W - 84, x)), y: Math.max(-64, Math.min(H - 190, y)) };
    };
    const render = () => {
      const cx = restX + px, cy = restY + py;
      const dx = cx - restX, dy = cy - ANCHOR_Y;
      const len = Math.hypot(dx, dy);
      const ang = (Math.atan2(dx, dy) * 180) / Math.PI;
      const stretch = Math.max(0, len / L0 - 1);
      strap.style.height = `${len.toFixed(1)}px`;
      strap.style.width = `${Math.max(34, 46 - stretch * 26).toFixed(1)}px`;
      strap.style.transform = `translateX(-50%) rotate(${(-ang).toFixed(2)}deg)`;
      card.style.transform =
        `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) ` +
        `rotateZ(${Math.max(-27, Math.min(27, -ang * 0.55)).toFixed(2)}deg) rotateY(${flip.toFixed(1)}deg) ` +
        `rotateX(${tiltX.toFixed(2)}deg)`;
      if (shadow) {
        const lift = Math.max(0, -py) / 220;
        shadow.style.transform =
          `translateX(calc(-50% + ${(px * 0.55).toFixed(1)}px)) scale(${Math.max(0.55, 1 - lift * 0.4).toFixed(2)})`;
        shadow.style.opacity = Math.max(0.35, 1 - lift * 0.55).toFixed(2);
      }
    };
    let raf = 0, lastT = 0, cardVisible = true;
    const cardIO = new IntersectionObserver(([e]) => { cardVisible = e.isIntersecting; }, { rootMargin: "160px" });
    cardIO.observe(zone);
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!cardVisible) { lastT = now; return; }
      const dt = lastT ? Math.min((now - lastT) / 1000, 0.1) : 0.016;
      lastT = now;
      if (reduced) { px = py = vx = vy = flip = flipVel = tiltX = 0; render(); return; }
      const steps = Math.max(3, Math.ceil(dt / 0.008));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        if (dragging) {
          vx += ((targetX - restX - px) * 210 - vx * 17) * h;
          vy += ((targetY - restY - py) * 210 - vy * 17) * h;
        } else {
          const dx = px, dy = restY + py - ANCHOR_Y;
          const d = Math.max(1, Math.hypot(dx, dy));
          const k = d > L0 ? 150 : 34;
          const ax = (-k * (d - L0) * dx) / d + Math.sin(now / 2100) * 26;
          const ay = (-k * (d - L0) * dy) / d + 2400;
          vx += ax * h; vy += ay * h;
          const damp = Math.exp(-0.58 * h);
          vx *= damp; vy *= damp;
        }
        px += vx * h; py += vy * h;
        const nearest = Math.round(flip / 360) * 360;
        const settle = Math.max(0, 1 - Math.abs(flipVel) / 260);
        flipVel += (-(flip - nearest) * 30 * settle - flipVel * (0.5 + settle * 4.6)) * h;
        flip += flipVel * h;
        if (Math.abs(flipVel) < 2 && Math.abs(flip - nearest) < 0.4) { flip = nearest % 360; flipVel = 0; }
      }
      const targetTilt = Math.max(-13, Math.min(13, -vy * 0.011));
      tiltX += (targetTilt - tiltX) * (1 - Math.exp(-dt * 7));
      render();
    };
    raf = requestAnimationFrame(frame);
    const zonePoint = (e: PointerEvent) => {
      const r = zone.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onDown = (e: PointerEvent) => {
      if (reduced) return;
      e.preventDefault();
      dragging = true;
      card.classList.add("dragging");
      const p = zonePoint(e);
      grabDX = p.x - (restX + px); grabDY = p.y - (restY + py);
      targetX = restX + px; targetY = restY + py;
      samples = [{ x: p.x, y: p.y, t: performance.now() }];
      try { card.setPointerCapture(e.pointerId); } catch { /* noop */ }
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const p = zonePoint(e);
      const c = clampTarget(p.x - grabDX, p.y - grabDY);
      targetX = c.x; targetY = c.y;
      samples.push({ x: p.x, y: p.y, t: performance.now() });
      if (samples.length > 6) samples.shift();
      flipVel += Math.max(-90, Math.min(90, vx * 0.02));
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      card.classList.remove("dragging");
      const now = performance.now();
      let old = samples[0];
      for (let i = samples.length - 1; i >= 0; i--) {
        if (now - samples[i].t > 90) { old = samples[i]; break; }
      }
      const last = samples[samples.length - 1];
      if (old && last && last.t > old.t && now - last.t < 140) {
        vx = Math.max(-950, Math.min(950, ((last.x - old.x) / (last.t - old.t)) * 1000));
        vy = Math.max(-950, Math.min(950, ((last.y - old.y) / (last.t - old.t)) * 1000));
      }
      let toss = Math.max(-780, Math.min(780, vx * 1.05 + px * 2.1));
      if (Math.abs(px) > 84 && Math.abs(toss) < 430) toss = (px > 0 ? 1 : -1) * 430;
      flipVel += toss;
    };
    const onKey = (e: KeyboardEvent) => {
      if (reduced) return;
      if (e.key === "ArrowLeft") { vx -= 150; flipVel -= 160; }
      else if (e.key === "ArrowRight") { vx += 150; flipVel += 160; }
      else if (e.key === "ArrowUp") { vy -= 260; }
      else if (e.key === "ArrowDown") { vy += 200; }
      else if (e.key === "Enter" || e.key === " ") { flipVel += 620; vx += 190; }
      else return;
      e.preventDefault();
    };
    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointercancel", onUp);
    card.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf); cardIO.disconnect();
      window.removeEventListener("resize", measure);
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onUp);
      card.removeEventListener("pointercancel", onUp);
      card.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="ly-zone" ref={zoneRef}>
      <div className="ly-shadow" ref={shadowRef} aria-hidden="true" />
      <div className="ly-strap" ref={strapRef} aria-hidden="true">
        <span className="ly-strap-text">
          REVCAH <i>•</i> REVCAH <i>•</i> REVCAH <i>•</i> REVCAH <i>•</i> REVCAH
        </span>
      </div>
      <div className="ly-card-wrap" ref={cardRef} tabIndex={0} role="button"
        aria-label={t.cardAria}>
        <div className="ly-clip" aria-hidden="true"><span className="ring" /><span className="clasp" /></div>
        <div className="ly-card">
          <div className="ly-face ly-front">
            <span className="ly-slot" aria-hidden="true" />
            <div className="ly-head"><b>REVCAH</b><span>ID · Jakarta</span></div>
            <div className="ly-photo">
              <span className="ly-cloud" style={{ width: 74, height: 20, top: 16, left: 14 }} />
              <span className="ly-cloud" style={{ width: 52, height: 15, top: 44, right: 16, opacity: 0.8 }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/person.webp" alt="Muhamad Reva Cahyadi (Revcah)" draggable={false} fetchPriority="high" decoding="async" width={400} height={719} />
            </div>
            <div className="ly-idbody">
              <p className="ly-name">Muhamad Reva Cahyadi</p>
              <p>{t.role}</p>
            </div>
            <div className="ly-idfoot">
              <div className="ly-tags"><span>{t.portfolio}</span></div>
              <div className="ly-barcode" aria-hidden="true" />
            </div>
          </div>
          <div className="ly-face ly-back" aria-hidden="true">
            <span className="ly-slot" />
            <p className="ly-back-mark">{t.idCard}</p>
            <p className="ly-back-name">REVCAH</p>
            <p className="ly-back-role">{t.role}</p>
            <p className="ly-back-sub">LP3I Jakarta · Manajemen Informatika<br />{t.cardFinalist}</p>
            <div className="ly-barcode" />
            <small>revcah — jakarta, id</small>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================== project visual ============================== */

function ProjectVisual({ p }: { p: Project }) {
  if (p.visual === "phone-shot") {
    return (
      <div className="pv pv-phone-shot">
        <div className="pv-phone-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} loading="lazy" decoding="async" alt={p.alt} width={1200} height={644} />
        </div>
        <span className="pv-orbit pv-orbit-a" aria-hidden="true" />
        <span className="pv-orbit pv-orbit-b" aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className={`pv pv-shot pv-shot-${p.id}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.image} loading="lazy" decoding="async" alt={p.alt} width={1200} height={644} />
      {p.badge ? <span className="pv-stamp">{p.badge}</span> : null}
    </div>
  );
}


/* ================= wind sound: WebAudio-generated, zero audio files =================
   Breeze = looped pink-ish noise through a slowly wandering bandpass.
   Hover = soft whoosh, click = stronger gust. Browsers block autoplay,
   so the context is only created/resumed on the first user gesture. */
type WindAudio = { ctx: AudioContext; master: GainNode; breeze: GainNode; white: AudioBuffer };
let windAudio: WindAudio | null = null;
let windEnabled = true;
let lastWhoosh = 0;

function windEnsure(): WindAudio | null {
  if (typeof window === "undefined" || !windEnabled) return null;
  try {
    if (!windAudio) {
      const AC = window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      const ctx = new AC();
      const master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);
      const len = Math.floor(ctx.sampleRate * 2.5);
      const pink = ctx.createBuffer(1, len, ctx.sampleRate);
      const white = ctx.createBuffer(1, len, ctx.sampleRate);
      const pd = pink.getChannelData(0);
      const wd = white.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        wd[i] = w * 0.6;
        last = (last + 0.02 * w) / 1.02;
        pd[i] = last * 3.4;
      }
      const src = ctx.createBufferSource();
      src.buffer = pink; src.loop = true;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass"; bp.frequency.value = 520; bp.Q.value = 0.55;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = 1500;
      const breeze = ctx.createGain();
      breeze.gain.value = 0;
      src.connect(bp); bp.connect(lp); lp.connect(breeze); breeze.connect(master);
      src.start();
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
      const lfoGain = ctx.createGain(); lfoGain.gain.value = 270;
      lfo.connect(lfoGain); lfoGain.connect(bp.frequency); lfo.start();
      const lfo2 = ctx.createOscillator(); lfo2.frequency.value = 0.045;
      const lfo2Gain = ctx.createGain(); lfo2Gain.gain.value = 0.016;
      lfo2.connect(lfo2Gain); lfo2Gain.connect(breeze.gain); lfo2.start();
      windAudio = { ctx, master, breeze, white };
    }
    if (windAudio.ctx.state === "suspended") void windAudio.ctx.resume();
    const { ctx, breeze } = windAudio;
    breeze.gain.cancelScheduledValues(ctx.currentTime);
    breeze.gain.setTargetAtTime(0.052, ctx.currentTime, 1.1);
    return windAudio;
  } catch { return null; }
}
function windSetEnabled(on: boolean) {
  windEnabled = on;
  if (on) { windEnsure(); return; }
  if (windAudio) {
    const { ctx, breeze } = windAudio;
    breeze.gain.cancelScheduledValues(ctx.currentTime);
    breeze.gain.setTargetAtTime(0, ctx.currentTime, 0.22);
  }
}
function windBurst(dur: number, peak: number, f0: number, f1: number) {
  if (!windEnabled || !windAudio || windAudio.ctx.state !== "running") return;
  const { ctx, master, white } = windAudio;
  const now = ctx.currentTime;
  const src = ctx.createBufferSource();
  src.buffer = white; src.loop = true;
  src.playbackRate.value = 0.9 + Math.random() * 0.25;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass"; bp.Q.value = 1.05;
  bp.frequency.setValueAtTime(f0, now);
  bp.frequency.exponentialRampToValueAtTime(f1, now + dur * 0.45);
  bp.frequency.exponentialRampToValueAtTime(Math.max(220, f0 * 0.8), now + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(peak, now + dur * 0.32);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  src.connect(bp); bp.connect(g); g.connect(master);
  src.start(now, Math.random() * 1.5);
  src.stop(now + dur + 0.05);
}
function windWhoosh() {
  const n = performance.now();
  if (n - lastWhoosh < 150) return;
  lastWhoosh = n;
  windBurst(0.38, 0.055, 420 + Math.random() * 240, 1500 + Math.random() * 700);
}
function windGust() { windBurst(0.78, 0.13, 290, 2150); }

/* ================= corner motifs: swirl / compass / leaf sprig / route ================= */
function CornerMotif({ kind }: { kind: "swirl" | "compass" | "leaf" | "route" }) {
  if (kind === "compass") return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 5" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".55" />
      <path d="M50 8v10M50 82v10M8 50h10M82 50h10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <g className="motif-needle">
        <polygon points="50,20 56,50 44,50" fill="var(--sun)" />
        <polygon points="50,80 56,50 44,50" fill="currentColor" opacity=".75" />
      </g>
      <circle cx="50" cy="50" r="4" fill="currentColor" />
      <text x="50" y="17" textAnchor="middle" fontSize="11" fontWeight="800" fill="currentColor" fontFamily="var(--font-mono),monospace">N</text>
    </svg>
  );
  if (kind === "leaf") return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path className="motif-stem" d="M18 88 C34 62 58 36 86 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {([[34, 66, -38], [48, 50, -30], [62, 36, -22]] as const).map(([x, y, r], i) => (
        <path key={i} className="motif-leaf" transform={`translate(${x} ${y}) rotate(${r})`}
          d="M0 0 C10 -12 24 -13 32 -4 C24 7 9 8 0 0 Z" fill="currentColor" opacity={0.55 + i * 0.18} />
      ))}
      {([[42, 58, 128], [56, 42, 136]] as const).map(([x, y, r], i) => (
        <path key={i} className="motif-leaf" transform={`translate(${x} ${y}) rotate(${r})`}
          d="M0 0 C9 -10 20 -11 27 -3 C20 6 8 7 0 0 Z" fill="var(--leaf)" opacity=".8" />
      ))}
    </svg>
  );
  if (kind === "route") return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path className="motif-route" d="M10 84 C34 30 62 22 88 34" fill="none" stroke="currentColor"
        strokeWidth="2.2" strokeDasharray="1 7" strokeLinecap="round" />
      <circle cx="10" cy="84" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="10" cy="84" r="1.8" fill="var(--sun)" />
      <g className="motif-plane">
        <polygon points="88,34 70,30 78,40 74,50" fill="currentColor" />
        <polygon points="88,34 78,40 84,46" fill="var(--sun)" />
      </g>
    </svg>
  );
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path className="motif-swirl" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"
        d="M50 50 m-5 0 a5 5 0 1 1 5 5 a11 11 0 1 1 -11 -11 a18 18 0 1 1 18 18 a27 27 0 1 1 -27 -27 a38 38 0 1 1 38 38" />
      <circle cx="50" cy="50" r="3" fill="var(--sun)" />
      <path d="M6 22h26M2 34h18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

/* ================= intro loading: Jakarta dawn =================
   Cinematic, transform/opacity only (no particle morph to get stuck):
   dawn sky, sun rises, soft translucent clouds drift along the edges,
   a light Jakarta skyline lifts, REVCAH letters stagger-rise, a paper
   plane draws its dashed route across, leaves burst, then it lifts away. */
function JakartaSkyline() {
  return (
    <svg className="intro-skyline" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" d="M0 240V168h54v-34h34v34h40V96h16V74h30v22h14v72h44v-50h38v50h42V84h18V60h28v24h16v84h48v-38h36v38h40V110h20V88h30v22h16v58h46v-44h40v44h38V92h18V70h30v22h16v76h44v-52h36v52h42V104h20V82h28v22h16v64h46v-40h38v40h40V96h16V76h28v20h14v72h46v-46h38v46h42V108h18V86h30v22h14v60h44v-36h36v36h40V90h18V68h28v22h16v78h44v-48h38v48h40V112h20V90h28v22h16v56h46v-42h38v42h42V98h16V78h30v20h14v70h44v-50h36v50h40V106h18V84h28v22h16v62h42v72Z" />
      {/* Monas-like monument */}
      <path fill="currentColor" d="M694 240l10-118h8l-2-14h20l-2 14h8l10 118Z" />
      <path fill="var(--sun)" d="M720 62c7 10 7 18 0 26-7-8-7-16 0-26Z" />
      <g fill="rgba(255,209,102,.9)">
        {Array.from({ length: 42 }).map((_, i) => (
          <rect key={i} x={36 + ((i * 97) % 1360)} y={118 + ((i * 37) % 92)} width="5" height="7" rx="1" opacity={0.35 + (i % 4) * 0.16} />
        ))}
      </g>
    </svg>
  );
}

function IntroLoader({ lang, leaving, onSkip, onWindCue }: {
  lang: Lang; leaving: boolean; onSkip: () => void;
  onWindCue: (kind: "cloud" | "letters") => void;
}) {
  const t = T[lang];
  const [pct, setPct] = useState(0);
  useEffect(() => {
    if (leaving) return;
    let raf = 0;
    let elapsed = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed += Math.min(now - last, 50);
      last = now;
      const p = Math.min(elapsed / 2250, 1);
      setPct(Math.round((1 - Math.pow(1 - p, 2.2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [leaving]);
  /* sound cues synced to the picture: soft clouds drift, then letters land */
  useEffect(() => {
    const a = setTimeout(() => onWindCue("cloud"), 520);
    const b = setTimeout(() => onWindCue("letters"), 1180);
    return () => { clearTimeout(a); clearTimeout(b); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const shownPct = leaving ? 100 : pct;
  return (
    <div className={`intro ${leaving ? "leaving" : ""}`} role="status"
      aria-label={`REVCAH — ${t.introTag}`} onClick={onSkip}>
      <span className="intro-dawn" aria-hidden="true" />
      <span className="intro-sun" aria-hidden="true"><i /></span>
      <JakartaSkyline />
      <span className="intro-soft-clouds" aria-hidden="true">
        <i className="soft-cloud sc1" /><i className="soft-cloud sc2" /><i className="soft-cloud sc3" />
        <i className="soft-cloud sc4" /><i className="soft-cloud sc5" /><i className="soft-cloud sc6" />
      </span>
      <svg className="intro-route" viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 330 C 240 120, 520 60, 760 150 S 960 250, 1030 120" fill="none"
          stroke="rgba(255,255,255,.85)" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" />
      </svg>
      <svg className="intro-flyplane" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12 L22 3 L14 21 L10.5 14.5 Z" fill="#fff" />
        <path d="M10.5 14.5 L22 3 L14 21 Z" fill="var(--sun)" opacity=".85" />
      </svg>
      <span className="intro-corner ic-tl"><CornerMotif kind="swirl" /></span>
      <span className="intro-corner ic-tr"><CornerMotif kind="compass" /></span>
      <span className="intro-corner ic-bl"><CornerMotif kind="leaf" /></span>
      <span className="intro-corner ic-br"><CornerMotif kind="route" /></span>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span key={i} className="intro-streak" aria-hidden="true"
          style={{ top: `${14 + i * 14}%`, animationDelay: `${0.55 + i * 0.22}s` }} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <span key={i} className="intro-burst-leaf" aria-hidden="true"
          style={{ "--a": `${i * 36 + (i % 3) * 9}deg`, "--d": `${150 + (i % 4) * 55}px`, animationDelay: `${1.08 + (i % 5) * 0.05}s` } as React.CSSProperties} />
      ))}
      <div className="intro-center">
        <p className="intro-kicker mono">{t.heroStamp} — {t.role}</p>
        <p className="intro-name" aria-hidden="true">
          {"REVCAH".split("").map((ch, i) => (
            <span key={i} className={`intro-letter ${i < 3 ? "" : "outline"}`}
              style={{ "--i": i } as React.CSSProperties}>{ch}</span>
          ))}
          <span className="intro-dot" aria-hidden="true">.</span>
        </p>
        <p className="intro-tag">{t.introTag}</p>
        <div className="intro-progress" aria-hidden="true">
          <span className="intro-track"><i style={{ transform: `scaleX(${shownPct / 100})` }} /></span>
          <span className="intro-pct mono">{shownPct}%</span>
        </div>
        <p className="intro-skip mono">{t.introSkip}</p>
      </div>
    </div>
  );
}

/* ============================== page ============================== */


export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [switchingTo, setSwitchingTo] = useState<Lang | null>(null);
  const [intro, setIntro] = useState<"show" | "leaving" | "done">("show");
  const introTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [soundOn, setSoundOn] = useState(true);
  const soundOnRef = useRef(true);
  const switchTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const t = T[lang];
  const projects = localizeProjects(lang);
  const stops = localizeStops(lang);
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [eduProgress, setEduProgress] = useState(0);
  const [filter, setFilter] = useState<"All" | Project["cat"]>("All");
  const [previewProject, setPreviewProject] = useState(0);
  const [projInView, setProjInView] = useState(false);
  const projRef = useRef<HTMLElement>(null);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const [activeCert, setActiveCert] = useState(0);
  const cert = t.certs[activeCert];
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("hiring");
  const [toast, setToast] = useState("");
  const [flying, setFlying] = useState(false);
  const contactRef = useRef<HTMLElement>(null);
  const sendRef = useRef<HTMLButtonElement>(null);
  const eduRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("revcah-lang");
    if (saved === "id" || saved === "en") requestAnimationFrame(() => setLang(saved));
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "id" ? "id" : "en";
    document.title = lang === "id" ? "Revcah — Full-Stack Developer" : "Revcah — Full-Stack Developer";
    window.localStorage.setItem("revcah-lang", lang);
  }, [lang]);
  useEffect(() => () => { switchTimers.current.forEach(clearTimeout); }, []);
  const skipIntro = useCallback(() => {
    if (soundOnRef.current) { windEnsure(); setTimeout(windGust, 120); }
    setIntro((cur) => {
      if (cur === "done") return cur;
      introTimers.current.forEach(clearTimeout);
      introTimers.current = [setTimeout(() => setIntro("done"), cur === "leaving" ? 60 : 580)];
      return "leaving";
    });
  }, []);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    introTimers.current.push(setTimeout(() => setIntro((c) => (c === "show" ? "leaving" : c)), reduced ? 500 : 2400));
    introTimers.current.push(setTimeout(() => setIntro("done"), reduced ? 900 : 3020));
    return () => { introTimers.current.forEach(clearTimeout); };
  }, []);
  useEffect(() => {
    if (intro === "done") return;
    const onKey = () => skipIntro();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [intro, skipIntro]);
  useEffect(() => {
    if (intro === "done") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    return () => { document.body.style.overflow = prev; };
  }, [intro]);
  useEffect(() => {
    if (window.localStorage.getItem("revcah-sound") === "off") {
      soundOnRef.current = false;
      windSetEnabled(false);
      requestAnimationFrame(() => setSoundOn(false));
    }
  }, []);
  const toggleSound = useCallback(() => {
    setSoundOn((cur) => {
      const next = !cur;
      soundOnRef.current = next;
      window.localStorage.setItem("revcah-sound", next ? "on" : "off");
      windSetEnabled(next);
      if (next) setTimeout(windGust, 90);
      return next;
    });
  }, []);
  /* Suara angin: mulai setelah gestur pertama (autoplay diblokir browser),
     hover tombol = whoosh lembut, klik = hembusan lebih kencang. */
  useEffect(() => {
    let lastEl: Element | null = null;
    const interactive = (e: Event) =>
      (e.target as Element | null)?.closest?.("button,a,[role='switch']") ?? null;
    const onPointerDown = (e: PointerEvent) => {
      if (!soundOnRef.current) return;
      const wasRunning = windAudio?.ctx.state === "running";
      windEnsure();
      if (interactive(e)) {
        if (wasRunning) windGust();
        else setTimeout(windGust, 140);
      }
    };
    const onKeyDown = () => { if (soundOnRef.current) windEnsure(); };
    const onMouseOver = (e: MouseEvent) => {
      if (!soundOnRef.current) return;
      const el = interactive(e);
      if (el && el !== lastEl) windWhoosh();
      lastEl = el;
    };
    const onVisibility = () => {
      if (!windAudio) return;
      if (document.hidden) void windAudio.ctx.suspend();
      else if (soundOnRef.current) windEnsure();
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  const switchLanguage = useCallback(() => {
    if (switchingTo) return;
    const next: Lang = lang === "en" ? "id" : "en";
    setSwitchingTo(next);
    switchTimers.current.push(setTimeout(() => setLang(next), 470));
    switchTimers.current.push(setTimeout(() => setSwitchingTo(null), 980));
  }, [lang, switchingTo]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: id === "education" ? 0 : -70, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const eduActive = Math.min(stops.length - 1, Math.floor(clamp01(eduProgress) * stops.length + 0.0001));
  const goToStop = useCallback((i: number) => {
    const sec = eduRef.current; if (!sec) return;
    const top = sec.offsetTop + (sec.offsetHeight - window.innerHeight) * ((i + 0.55) / stops.length);
    if (lenisRef.current) lenisRef.current.scrollTo(top, { duration: 1.5 });
    else window.scrollTo({ top, behavior: "smooth" });
  }, [stops.length]);

  useEffect(() => {
    if (intro !== "done") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.088, smoothWheel: true, wheelMultiplier: 0.96 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      (lenis as unknown as { _raf: typeof raf })._raf = raf;
    } else {
      document.body.classList.add("no-anim");
    }

    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el, i) => {
          gsap.fromTo(el,
            { opacity: 0, x: 18, y: 34, rotate: -1.1, scale: 0.985 },
            {
              opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 0.92,
              delay: (i % 3) * 0.07, ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%" },
            });
        });
        gsap.fromTo(".hero h1 .letter",
          { y: 70, opacity: 0, rotate: () => gsap.utils.random(-14, 14) },
          { y: 0, opacity: 1, rotate: 0, duration: 0.92, stagger: 0.055, ease: "back.out(1.55)", delay: 0.15 });
      }
    });

    const skyLayers = document.querySelectorAll<HTMLElement>(".clouds,.sun");
    const onScroll = () => {
      const shift = `${Math.min(window.scrollY * 0.045, 90).toFixed(1)}px`;
      skyLayers.forEach((el) => el.style.setProperty("--sky-shift", shift));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      // education progress
      const sec = eduRef.current;
      if (sec) {
        const r = sec.getBoundingClientRect();
        const total = sec.offsetHeight - window.innerHeight;
        setEduProgress(clamp01(-r.top / total));
      }
      // scrollspy
      const mid = window.scrollY + window.innerHeight * 0.42;
      let current = "home";
      for (const id of NAV) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) current = id;
      }
      setActiveNav(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpenProject(null); setLightbox(false); }
      if (e.key === "ArrowRight") setOpenProject((v) => (v === null ? v : (v + 1) % PROJECTS.length));
      if (e.key === "ArrowLeft") setOpenProject((v) => (v === null ? v : (v - 1 + PROJECTS.length) % PROJECTS.length));
    };
    window.addEventListener("keydown", onKey);

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      if (lenis) {
        gsap.ticker.remove((lenis as unknown as { _raf: (t: number) => void })._raf);
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [intro]);

  // project index rows animate in once the section enters the viewport
  useEffect(() => {
    const el = projRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setProjInView(true); io.disconnect(); } },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // lock page scroll while the project modal is open
  useEffect(() => {
    if (openProject === null) return;
    lenisRef.current?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      lenisRef.current?.start();
    };
  }, [openProject]);

  const copy = async (text: string, label: string) => {
    try { await navigator.clipboard.writeText(text); showToast(t.copied(label)); }
    catch { showToast(text); }
  };

  /* Contact: parallax pesawat kertas mengikuti mouse (CSS vars) */
  const onContactMove = (e: React.MouseEvent) => {
    const el = contactRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--cmx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--cmy", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  /* Tombol kirim magnetik: tertarik ke kursor, balik dengan pegas */
  const onSendMove = (e: React.MouseEvent) => {
    const b = sendRef.current; if (!b) return;
    const r = b.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    b.style.transition = "transform .18s ease-out";
    b.style.transform = `translate(${(x * 0.32).toFixed(1)}px, ${(y * 0.42).toFixed(1)}px)`;
  };
  const onSendLeave = () => {
    const b = sendRef.current; if (!b) return;
    b.style.transition = "transform .65s cubic-bezier(.22,1.45,.36,1)";
    b.style.transform = "translate(0,0)";
  };
  /* Orb sosial magnetik: logo tertarik halus ke kursor + miring 3D */
  const onOrbMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / r.width;
    const y = (e.clientY - (r.top + r.height / 2)) / r.height;
    el.style.setProperty("--mx", `${(x * 14).toFixed(1)}px`);
    el.style.setProperty("--my", `${(y * 14).toFixed(1)}px`);
    el.style.setProperty("--rx", `${(-y * 14).toFixed(1)}deg`);
    el.style.setProperty("--ry", `${(x * 16).toFixed(1)}deg`);
  };
  const onOrbLeave = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--mx", "0px");
    el.style.setProperty("--my", "0px");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  const onSendSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (flying) return;
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();
    const subject = `[${T[lang].topics[topic]}] ${name} — via REVCAH portfolio`;
    const body = `${message}\n\n— ${name} (${email})`;
    setFlying(true);
    window.setTimeout(() => {
      showToast(T[lang].demoToast);
      window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.setTimeout(() => setFlying(false), 1200);
    }, 1100);
  };

  const visible = projects.filter((p) => filter === "All" || p.cat === filter);
  const stop = stops[eduActive];

  return (
    <>
      <div className="sun" aria-hidden="true" />
      <div className="clouds" aria-hidden="true">
        {[
          { top: "7%", w: 150, h: 42, d: 74, delay: -18 },
          { top: "16%", w: 105, h: 32, d: 96, delay: -55 },
          { top: "38%", w: 180, h: 48, d: 118, delay: -80 },
          { top: "58%", w: 120, h: 34, d: 88, delay: -30 },
          { top: "78%", w: 160, h: 44, d: 108, delay: -64 },
          { top: "90%", w: 95, h: 28, d: 82, delay: -8 },
        ].map((c, i) => (
          <div key={i} className="cloud" style={{
            top: c.top, width: c.w, height: c.h,
            animationDuration: `${c.d}s`, animationDelay: `${c.delay}s`,
          }} />
        ))}
      </div>
      <WindCanvas />
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />

      <header className="topbar">
        <a className="logo" href="#home" onClick={(e) => { e.preventDefault(); scrollToId("home"); }}>
          REVCAH
        </a>
        <nav className="navlinks" aria-label={t.sectionsAria}>
          {NAV.map((id) => (
            <a key={id} href={`#${id}`} className={activeNav === id ? "active" : ""}
              onClick={(e) => { e.preventDefault(); scrollToId(id); }}>{t.nav[id]}</a>
          ))}
        </nav>
        <button type="button" className={`menu-btn ${menuOpen ? "open" : ""}`}
          aria-expanded={menuOpen} aria-controls="mobile-menu"
          aria-label={menuOpen ? t.menuClose : t.menuOpen}
          onClick={() => setMenuOpen((v) => !v)}>
          <span /><span /><span />
        </button>
        <div className="lang-switch-wrap">
          <span className={`lang-code ${lang === "en" ? "on" : ""}`} aria-hidden="true">EN</span>
          <button type="button" role="switch" aria-checked={lang === "id"}
            aria-label={lang === "en" ? t.switchToId : t.switchToEn}
            className={`lang-switch ${lang === "id" ? "is-id" : "is-en"}`}
            onClick={switchLanguage}>
            <span className="lang-flag flag-uk" aria-hidden="true">
              <svg viewBox="0 0 60 40" preserveAspectRatio="none">
                <rect width="60" height="40" fill="#012169" />
                <path d="M0 0L60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
                <path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="2.6" />
                <path d="M30 0V40M0 20H60" stroke="#fff" strokeWidth="13" />
                <path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="7.5" />
              </svg>
            </span>
            <span className="lang-flag flag-id" aria-hidden="true" />
            <span className="lang-knob" aria-hidden="true" />
          </button>
          <span className={`lang-code ${lang === "id" ? "on" : ""}`} aria-hidden="true">ID</span>
        </div>
        <button type="button" className={`sound-toggle ${soundOn ? "on" : "off"}`}
          aria-pressed={soundOn} aria-label={soundOn ? t.muteWind : t.unmuteWind}
          title={soundOn ? t.muteWind : t.unmuteWind} onClick={toggleSound}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" stroke="none" />
            <path className="sound-arc arc1" d="M16 9.5a4 4 0 0 1 0 5" />
            <path className="sound-arc arc2" d="M18.5 7a7.5 7.5 0 0 1 0 10" />
            <path className="sound-slash" d="M3 3l18 18" />
          </svg>
        </button>
      </header>
      {menuOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label={t.sectionsAria}>
          {NAV.map((id, i) => (
            <a key={id} href={`#${id}`} className={activeNav === id ? "active" : ""}
              onClick={(e) => { e.preventDefault(); setMenuOpen(false); scrollToId(id); }}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>{t.nav[id]}
            </a>
          ))}
        </nav>
      )}

      <a className="skip-content" href="#about" onClick={(e) => { e.preventDefault(); scrollToId("about"); }}>{t.skipContent}</a>
      <main id="main">
        {/* ================= HOME ================= */}
        <section id="home" className="hero">
          <div className="wind-lines" aria-hidden="true">
            {[12, 30, 52, 74].map((top, i) => (
              <div key={i} className="wind-line" style={{
                top: `${top}%`, width: 180 + i * 60,
                animationDuration: `${5.5 + i * 1.7}s`, animationDelay: `${i * 1.3}s`,
              }} />
            ))}
          </div>
          <div className="wrap hero-grid">
            <div>
              <p className="hero-kicker">
                <span className="stamp">{t.heroStamp}</span>
                <span className="kicker-line" aria-hidden="true" />
                <span>{t.heroOpen}</span>
              </p>
              <p className="hero-hello">{t.hello}</p>
              <h1 aria-label="REVCAH">
                <span className="name-line" aria-hidden="true">
                  {"REV".split("").map((ch, i) => (
                    <span key={i} className="letter" style={{ display: "inline-block" }}>{ch}</span>
                  ))}
                </span>
                <span className="name-line outline" aria-hidden="true">
                  {"CAH".split("").map((ch, i) => (
                    <span key={i} className="letter" style={{ display: "inline-block" }}>{ch}</span>
                  ))}
                  <span className="dot">.</span>
                </span>
              </h1>
              <div className="role">
                <span>{t.role}</span>
              </div>
              <p className="lead" style={{ marginTop: 18 }}>{t.lead}</p>
              <div className="hero-cta">
                <button className="hero-action hero-action-work" onClick={() => scrollToId("project")}>
                  <span className="hero-action-label">{t.seeWork}</span>
                  <span className="hero-action-arrow" aria-hidden="true">→</span>
                  <span className="hero-action-wind" aria-hidden="true"><i /><i /><i /></span>
                </button>
                <a className="hero-action hero-action-cv" href={LINKS.cv} download="Muhamad-Reva-Cahyadi-CV.pdf">
                  <span className="hero-cv-icon"><BrandIcon name="download" /></span>
                  <span className="hero-cv-text"><b>{t.downloadCv}</b><small>{t.cvNote}</small></span>
                </a>
              </div>
            </div>
            <LanyardCard lang={lang} />
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about">
          <div className="wrap">
            <div className="eyebrow reveal">02 / {t.about}</div>
            <h2 className="reveal">{t.aboutTitle1}<br />{t.aboutTitle2}<span className="dot">.</span></h2>
            <div className="about-grid">
              <div className="about-free reveal">
                <p>{t.aboutBody}</p>
                <div className="facts">
                  <div className="fact"><span>{t.basedIn}</span><b>{t.jakarta}</b></div>
                  <div className="fact"><span>{t.studying}</span><b>{t.studyingVal}</b></div>
                  <div className="fact"><span>{t.focus}</span><b>{t.focusVal}</b></div>
                  <div className="fact"><span>{t.status}</span><b>{t.statusVal}</b></div>
                </div>
              </div>
              <div className="galaxy-free reveal">
                <GalaxyStack lang={lang} />
              </div>
            </div>
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section id="education" className="edu-scroll" ref={eduRef}>
          <div className="edu-sticky">
            <div className="wrap edu-wrap">
              <div className="edu-head">
                <div>
                  <div className="eyebrow">03 / {t.education}</div>
                  <h2 style={{ marginBottom: 0 }}>{t.eduTitle1}<br />{t.eduTitle2}<span className="dot">.</span></h2>
                </div>
              </div>
              <div className="edu-grid">
                <article className="edu-ledger" key={stop.id}>
                  <div className="edu-top">
                    <span className="edu-num" aria-hidden="true">{String(eduActive + 1).padStart(2, "0")}</span>
                    <div className="edu-meta">
                      <span className="where">{stop.where}</span>
                      <span className="years">{stop.years}</span>
                    </div>
                  </div>
                  <h3>{stop.name}</h3>
                  <div className="sub">{stop.sub}</div>
                  <p>{stop.desc}</p>
                  <ul className="edu-facts">
                    {stop.facts.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <div className="edu-progress" aria-hidden="true">
                    <i style={{ width: `${Math.round(clamp01(eduProgress) * 100)}%` }} />
                  </div>
                </article>
                <div className="map-frame">
                  <div className="map-feather">
                    <EducationMap progress={eduProgress} active={eduActive} onPin={goToStop} lang={lang} stops={stops} />
                  </div>
                  <span className="map-caption" aria-hidden="true">{t.mapCaption}</span>
                  <button className="skip-link" onClick={() => scrollToId("project")}>
                    {t.skipFlight} <span aria-hidden="true">↓</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROJECT ================= */}
        <section id="project" ref={projRef}>
          <div className="wrap">
            <div className="proj-head">
              <div>
                <div className="eyebrow reveal">04 / {t.project}</div>
                <h2 className="reveal">{t.projectTitle}<span className="dot">.</span></h2>
              </div>
            </div>

            <div className="proj-filters reveal" role="group" aria-label={t.filterAria}>
              {(["All", "Game", "Mobile", "Web"] as const).map((f) => (
                <button key={f} type="button"
                  className={`proj-filter ${filter === f ? "on" : ""}`}
                  aria-pressed={filter === f}
                  onClick={() => {
                    setFilter(f);
                    const first = projects.findIndex((x) => f === "All" || x.cat === f);
                    if (first >= 0) setPreviewProject(first);
                  }}>
                  {f === "All" ? t.all : f === "Game" ? t.game : f === "Mobile" ? t.mobile : t.web}<sup>{f === "All" ? projects.length : projects.filter((x) => x.cat === f).length}</sup>
                </button>
              ))}
              <span className="proj-count mono" aria-hidden="true">
                {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <div className={`proj-showcase ${projInView ? "inview" : ""}`}>
              <ol className="proj-index-list" key={filter}>
                {visible.map((p, i) => {
                  const idx = projects.indexOf(p);
                  const active = previewProject === idx;
                  return (
                    <li key={p.id} style={{ "--i": i } as React.CSSProperties}>
                      <button type="button"
                        className={`proj-row ${active ? "active" : ""}`}
                        onMouseEnter={() => setPreviewProject(idx)}
                        onFocus={() => setPreviewProject(idx)}
                        onClick={() => setOpenProject(idx)}
                        aria-label={t.openDetailsFor(p.title)}>
                        <span className="proj-row-num" aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>
                        <span className="proj-row-main">
                          <span className="proj-row-meta mono">
                            {p.tag}{p.badge ? ` · ${p.badge}` : ""} — {p.meta}
                          </span>
                          <span className="proj-row-title">{p.title}</span>
                          <span className="proj-row-desc">{p.desc}</span>
                          <span className="proj-row-stack">{p.stack.join("  ·  ")}</span>
                        </span>
                        <span className="proj-row-open">
                          <span>{t.openDetails}</span>
                          <span className="proj-row-arrow" aria-hidden="true">↗</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <aside className="proj-preview" aria-hidden="true">
                <div className="proj-preview-frame" key={previewProject}>
                  <ProjectVisual p={projects[previewProject]} />
                </div>
                <div className="proj-preview-cap" key={`cap-${previewProject}`}>
                  <span className="mono">{String(previewProject + 1).padStart(2, "0")} — {projects[previewProject].tag}</span>
                  <span>{projects[previewProject].caption}</span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ================= CERTIFICATIONS ================= */}
        <section id="certifications" className="cert-exhibit">
          <div className="cert-bgword" key={`bg-${activeCert}-${lang}`} aria-hidden="true">{cert.bg}</div>
          <div className="wrap">
            <div className="cert-head">
              <div>
                <div className="eyebrow reveal">05 / {t.certifications}</div>
                <h2 className="reveal">{t.certTitle}<span className="dot">.</span></h2>
              </div>
              <p className="cert-head-note mono reveal">{t.certZoomHint}</p>
            </div>
            <div className="cert-index reveal" role="tablist" aria-label={t.certIndexAria}>
              {t.certs.map((c, i) => (
                <button key={c.img} role="tab" aria-selected={i === activeCert}
                  className={`cert-index-item ${i === activeCert ? "is-active" : ""}`}
                  onClick={() => setActiveCert(i)}>
                  <span className="cert-index-no">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cert-index-text"><b>{c.indexTitle}</b><small className="mono">{c.indexSub}</small></span>
                  <span className="cert-index-arrow" aria-hidden="true">↗</span>
                </button>
              ))}
              <span className="cert-index-count mono">{String(activeCert + 1).padStart(2, "0")} / {String(t.certs.length).padStart(2, "0")}</span>
            </div>
            <div className="cert-grid">
              <div className="cert-hang reveal">
                <span className="cert-nail" aria-hidden="true" />
                <span className="cert-wire cert-wire-l" aria-hidden="true" />
                <span className="cert-wire cert-wire-r" aria-hidden="true" />
                <div className="cert-swap" key={`frame-${activeCert}-${lang}`}>
                  <figure className="cert-frame tilt" {...tiltProps()} style={{ margin: 0 }}
                    onClick={() => setLightbox(true)} role="button" tabIndex={0}
                    aria-label={cert.zoomAria}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setLightbox(true); } }}>
                    <span className="cert-mat">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={cert.img} loading="lazy" decoding="async" alt={cert.alt} width={1200} height={849} />
                      <span className="cert-glass" aria-hidden="true" />
                    </span>
                  </figure>
                  <div className="cert-plaque">
                    <b>{cert.plaque}</b>
                    <span className="mono">{cert.plaqueSub}</span>
                  </div>
                </div>
              </div>
              <div className="cert-ledger reveal">
                <div className="cert-swap" key={`ledger-${activeCert}-${lang}`}>
                  <div className="cert-ledger-top mono">
                    <span>{t.certificate} {String(activeCert + 1).padStart(2, "0")}</span><span>{cert.place}</span>
                  </div>
                  <p className="cert-no mono">{cert.no}</p>
                  <p className="cert-lead">{cert.lead}</p>
                  <dl className="cert-facts">
                    {cert.facts.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                  <div className="cert-stamp mono" aria-hidden="true">{cert.stamp1}<br />{cert.stamp2}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="contact-dark" ref={contactRef} onMouseMove={onContactMove}>
          <div className="contact-bgword" aria-hidden="true">{t.contactBg}</div>
          <div className="contact-stars" aria-hidden="true" />

          {/* pesawat kertas 3D + jejak angin */}
          <div className={`plane-scene ${flying ? "is-flying" : ""}`} aria-hidden="true">
            <svg className="plane-trail" viewBox="0 0 560 300" fill="none">
              <path d="M8 268 C 140 300, 210 120, 330 150 S 500 60, 548 34" />
            </svg>
            <div className="plane-float">
              <svg className="paper-plane" viewBox="0 0 220 170">
                <polygon points="6,84 214,10 96,104" fill="#ffffff" />
                <polygon points="214,10 96,104 128,158" fill="#b3ddfb" />
                <polygon points="6,84 96,104 62,142" fill="#7cc4f2" />
                <polygon points="96,104 214,10 84,92" fill="#e8f5ff" />
                <polyline points="6,84 96,104 214,10" fill="none" stroke="rgba(7,58,102,.35)" strokeWidth="2" />
              </svg>
              <span className="plane-shadow" />
            </div>
            <span className="plane-dot d1" /><span className="plane-dot d2" /><span className="plane-dot d3" />
          </div>

          <div className="wrap contact-wrap">
            <div className="contact-head">
              <div>
                <div className="eyebrow contact-eyebrow reveal">06 / {t.contact}</div>
                <h2 className="contact-title reveal">{t.contactTitle}<span className="dot">.</span></h2>
              </div>
              <p className="contact-note mono reveal">
                {t.contactNote1}<br />{t.contactNote2}
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-socials reveal">
                <ul className="social-orbit" aria-label={t.socialAria}>
                  <li className="orbit-ring ring-a" aria-hidden="true" />
                  <li className="orbit-ring ring-b" aria-hidden="true" />
                  <li className="orbit-core" aria-hidden="true" />
                  {([
                    { icon: "linkedin", label: t.linkedin, value: "muhamad-reva-cahyadi", href: LINKS.linkedin, copyText: LINKS.linkedin, external: true, tip: "tip-below tip-start" },
                    { icon: "github", label: t.github, value: "github.com/Revcah", href: LINKS.github, copyText: LINKS.github, external: true, tip: "tip-below tip-end" },
                    { icon: "email", label: t.email, value: LINKS.email, href: `mailto:${LINKS.email}`, copyText: LINKS.email, external: false, tip: "" },
                    { icon: "instagram", label: t.instagram, value: "@mhmdrvc", href: LINKS.instagram, copyText: LINKS.instagram, external: true, tip: "tip-start" },
                    { icon: "whatsapp", label: t.whatsapp, value: "+62 878-8645-6002", href: LINKS.whatsapp, copyText: LINKS.whatsapp, external: true, tip: "tip-end" },
                  ] as const).map((row) => (
                    <li className={`social-orb-wrap brand-${row.icon}`} key={row.icon}
                      onMouseMove={onOrbMove} onMouseLeave={onOrbLeave}>
                      <a className="social-orb" href={row.href}
                        {...(row.external ? { target: "_blank", rel: "noreferrer" } : {})}
                        aria-label={`${t.open.replace(" ↗", "")} ${row.label}: ${row.value}`}>
                        <BrandIcon name={row.icon} />
                        <span className={`social-tip ${row.tip}`} aria-hidden="true">
                          <b>{row.label}<i>↗</i></b>
                          <small>{row.value}</small>
                        </span>
                      </a>
                      <button type="button" className="social-copy"
                        aria-label={`${t.copy} ${row.label}`} title={`${t.copy} ${row.label}`}
                        onClick={() => copy(row.copyText, row.label)}>
                        <BrandIcon name="copy" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="contact-meta-row">
                  <span className="contact-location">
                    <BrandIcon name="location" />
                    <span>{t.jakarta}</span>
                  </span>
                  <a className="contact-cv" href={LINKS.cv} download="Muhamad-Reva-Cahyadi-CV.pdf">
                    <span className="contact-cv-icon" aria-hidden="true"><BrandIcon name="download" /></span>
                    <span><b>{t.downloadCv}</b><small className="mono">{t.cvNote}</small></span>
                    <span className="contact-cv-arrow" aria-hidden="true">↓</span>
                  </a>
                </div>
                <p className="contact-status mono">
                  <span className="status-dot" aria-hidden="true" />
                  {t.contactStatus}
                </p>
              </div>

              <form className="contact-form reveal" onSubmit={onSendSubmit}>
                <div className="contact-form-head">
                  <span className="mono">{t.sendMessage}</span>
                  <span className="mono contact-form-count">{t.topics[topic]}</span>
                </div>
                <div className="topics" role="group" aria-label={t.topicAria}>
                  {TOPICS.map((t) => (
                    <button type="button" key={t} aria-pressed={topic === t}
                      className={`topic-link ${topic === t ? "on" : ""}`}
                      onClick={() => setTopic(t)}>{T[lang].topics[t]}</button>
                  ))}
                </div>
                <div className="field">
                  <label htmlFor="cname">{t.yourName}</label>
                  <input id="cname" name="name" required placeholder={t.namePh} autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="cemail">{t.yourEmail}</label>
                  <input id="cemail" name="email" type="email" required placeholder="you@example.com" autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="cmsg">{t.message} — {t.topics[topic]}</label>
                  <textarea id="cmsg" name="message" rows={4} required placeholder={t.topicHints[topic]} />
                </div>
                <div className="contact-send-row">
                  <button ref={sendRef} className="send-btn" type="submit"
                    onMouseMove={onSendMove} onMouseLeave={onSendLeave} disabled={flying}>
                    <span>{flying ? t.flying : t.send}</span>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                      <path d="M2 12 L22 3 L14 21 L10.5 14.5 Z" fill="currentColor" />
                    </svg>
                  </button>
                  <p className="contact-demo mono">{t.demoNote}</p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-in">
          <span>© {new Date().getFullYear()} Muhamad Reva Cahyadi — Jakarta</span>
          <span>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToId("about"); }}>{t.about}</a>
            <a href="#project" onClick={(e) => { e.preventDefault(); scrollToId("project"); }}>{t.project}</a>
            <a href={`mailto:${LINKS.email}`}>{t.email}</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">{t.linkedin}</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer">{t.github}</a>
            <a href={LINKS.instagram} target="_blank" rel="noreferrer">{t.instagram}</a>
            <a href={LINKS.whatsapp} target="_blank" rel="noreferrer">{t.whatsapp}</a>
            <a href={LINKS.cv} download="Muhamad-Reva-Cahyadi-CV.pdf">{t.downloadCv}</a>
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToId("home"); }}>{t.backTop}</a>
          </span>
        </div>
      </footer>

      {/* project modal */}
      {openProject !== null && (
        <div className="overlay" onClick={() => setOpenProject(null)} role="dialog" aria-modal="true"
          aria-label={projects[openProject].title}>
          <div className="modal proj-modal" key={openProject} onClick={(e) => e.stopPropagation()}>
            <div className="proj-modal-visual">
              <ProjectVisual p={projects[openProject]} />
              <span className="proj-modal-visual-cap mono">{projects[openProject].caption}</span>
              <button className="close" autoFocus aria-label={t.close} onClick={() => setOpenProject(null)}>✕</button>
            </div>
            <div className="proj-modal-body">
              <div className="proj-modal-meta mono">
                <span>{String(openProject + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                <span>{projects[openProject].tag}{projects[openProject].badge ? ` · ${projects[openProject].badge}` : ""}</span>
                <span>{projects[openProject].meta}</span>
              </div>
              <h3>{projects[openProject].title}</h3>
              <p className="proj-modal-lead">{projects[openProject].desc}</p>
              <p className="proj-modal-detail">{projects[openProject].detail}</p>
              <dl className="proj-modal-facts">
                {projects[openProject].highlights.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <div className="proj-modal-stack mono">{projects[openProject].stack.join("  ·  ")}</div>
              <div className="modal-nav">
                <button type="button" className="proj-nav-link"
                  onClick={() => setOpenProject((openProject - 1 + projects.length) % projects.length)}>
                  ← {projects[(openProject - 1 + projects.length) % projects.length].title}
                </button>
                <button type="button" className="proj-nav-link proj-nav-next"
                  onClick={() => setOpenProject((openProject + 1) % projects.length)}>
                  {projects[(openProject + 1) % projects.length].title} →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* cert lightbox */}
      {lightbox && (
        <div className="overlay lightbox" onClick={() => setLightbox(false)} role="dialog" aria-modal="true"
          aria-label={cert.enlargedAria}>
          <figure className="lightbox-fig" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cert.img} loading="lazy" decoding="async" alt={cert.alt} width={1200} height={849} />
            <figcaption className="mono">
              <span>{cert.caption}</span>
              <span>{cert.no}</span>
            </figcaption>
            <button className="close lightbox-close" autoFocus aria-label={t.close} onClick={() => setLightbox(false)}>✕</button>
          </figure>
        </div>
      )}

      {switchingTo && (
        <div className="lang-loading" role="status" aria-live="polite"
          aria-label={switchingTo === "id" ? "Mengganti bahasa" : "Switching language"}>
          <span className="lang-cloud lc1" aria-hidden="true" />
          <span className="lang-cloud lc2" aria-hidden="true" />
          <span className="lang-cloud lc3" aria-hidden="true" />
          <span className="lang-leaf ll1" aria-hidden="true" />
          <span className="lang-leaf ll2" aria-hidden="true" />
          <span className="lang-leaf ll3" aria-hidden="true" />
          <div className="lang-loading-card">
            <svg className="lang-plane" viewBox="0 0 220 170" aria-hidden="true">
              <polygon points="6,84 214,10 96,104" fill="#ffffff" />
              <polygon points="214,10 96,104 128,158" fill="#b3ddfb" />
              <polygon points="6,84 96,104 62,142" fill="#7cc4f2" />
              <polyline points="6,84 96,104 214,10" fill="none" stroke="rgba(7,58,102,.35)" strokeWidth="2" />
            </svg>
            <p className="lang-loading-title">
              {switchingTo === "id" ? "Mengganti bahasa" : "Switching language"}
              <span className="lang-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span>
            </p>
            <p className="lang-loading-sub mono">
              {switchingTo === "id" ? "EN → ID · Bahasa Indonesia" : "ID → EN · English"}
            </p>
            <span className="lang-progress" aria-hidden="true"><i /></span>
          </div>
        </div>
      )}

      {intro === "done" && (
        <>
          <button type="button" className="site-corner corner-bl" aria-label={t.cornerWind}
            title={t.cornerWind} onClick={() => { if (soundOnRef.current) { windEnsure(); windGust(); } }}>
            <CornerMotif kind="swirl" />
          </button>
          <button type="button" className="site-corner corner-br" aria-label={t.cornerTop}
            title={t.cornerTop} onClick={() => scrollToId("home")}>
            <CornerMotif kind="compass" />
          </button>
        </>
      )}

      {intro !== "done" && (
        <IntroLoader lang={lang} leaving={intro === "leaving"} onSkip={skipIntro}
          onWindCue={(kind) => { if (!soundOnRef.current) return; if (kind === "cloud") windWhoosh(); else windGust(); }} />
      )}

      <div className={`toast ${toast ? "show" : ""}`} role="status">{toast}</div>
    </>
  );
}
