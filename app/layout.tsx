import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = "https://revcah.vercel.app";
const title = "REVCAH — Muhamad Reva Cahyadi | Full-Stack Developer";
const description =
  "Portfolio of Muhamad Reva Cahyadi (Revcah), a Full-Stack Developer from Jakarta building responsive websites and web applications with Next.js, React, and Supabase. KMIPN VIII 2026 national finalist, open for internships.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Muhamad Reva Cahyadi", "Revcah", "Full-Stack Developer", "Jakarta",
    "Next.js", "React", "React Native", "Supabase", "portfolio", "KMIPN",
  ],
  authors: [{ name: "Muhamad Reva Cahyadi", url: siteUrl }],
  creator: "Muhamad Reva Cahyadi",
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: siteUrl,
    title,
    description,
    siteName: "REVCAH",
    images: [{ url: `${siteUrl}/og.jpg`, width: 1200, height: 630, alt: "REVCAH — Muhamad Reva Cahyadi, Full-Stack Developer, Jakarta" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${siteUrl}/og.jpg`],
  },
};

export const viewport: Viewport = {
  themeColor: "#7cc4f2",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Muhamad Reva Cahyadi",
  alternateName: "Revcah",
  url: siteUrl,
  image: `${siteUrl}/og.jpg`,
  jobTitle: "Full-Stack Developer",
  email: "mailto:revchyd@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Jakarta", addressCountry: "ID" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Politeknik LP3I Jakarta" },
  knowsAbout: ["Next.js", "React", "React Native", "TypeScript", "Supabase"],
  sameAs: [
    "https://www.linkedin.com/in/muhamad-reva-cahyadi-353440439/",
    "https://github.com/Revcah",
    "https://instagram.com/mhmdrvc",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${mono.variable}`}>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
