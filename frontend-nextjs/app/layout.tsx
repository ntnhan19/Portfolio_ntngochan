// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from '@/src/context/LocaleContext';
import { RecruiterModeProvider } from '@/src/context/RecruiterModeContext';

const basePath =
  process.env.NODE_ENV === "production" ? "/Portfolio_ntngochan" : "";

export const metadata: Metadata = {
  title: {
    default: "Han Nguyen — IT Project Manager & Software Engineering",
    template: "%s | Han Nguyen",
  },
  description:
    "Fresher / Junior IT Project Manager with IT PM internship experience at Digityze Asia and a Software Engineering background (HUTECH, 2022–2026).",
  keywords: [
    "IT project manager",
    "junior project manager",
    "fresher project manager",
    "project coordinator",
    "Notion",
    "Kanban",
    "software engineering",
    "React",
    "Node.js",
    "PostgreSQL",
    "Next.js",
    "FastAPI",
    "Ho Chi Minh City",
    "HUTECH",
    "Han Nguyen",
    "portfolio",
  ].join(", "),
  authors: [
    { name: "Han Nguyen", url: "https://github.com/ntnhan19" },
  ],
  creator: "Han Nguyen",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://ntnhan19.github.io/Portfolio_ntngochan/",
    siteName: "Han Nguyen — IT Project Manager",
    title: "Han Nguyen — IT Project Manager",
    description:
      "Fresher / Junior IT Project Manager with Digityze Asia internship experience and Software Engineering foundation.",
    images: [
      {
        url: "https://ntnhan19.github.io/Portfolio_ntngochan/og-image.png",
        width: 1200,
        height: 630,
        alt: "Han Nguyen - Fullstack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Han Nguyen — IT Project Manager",
    description: "Fresher / Junior IT Project Manager · Software Engineering Background",
  },
  robots: { index: true, follow: true },
  category: "technology",
  alternates: {
    canonical: "https://ntnhan19.github.io/Portfolio_ntngochan/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Theme init — runs before first paint to prevent FOUC */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');if(!t){t=window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`
          }}
        />
        {/* Theme color — black cho iOS Safari status bar */}
        <meta name="theme-color" content="#000000" />

        {/* Apple / PWA */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />

        {/* Favicon */}
        <link rel="icon" href={`${basePath}/favicon.ico`} sizes="any" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`${basePath}/favicon-32x32.png`}
        />
        <link
          rel="apple-touch-icon"
          href={`${basePath}/apple-touch-icon.png`}
        />

        {/* Fonts — preconnect trước để giảm LCP */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Structured data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Han Nguyen",
              url: "https://ntnhan19.github.io/Portfolio_ntngochan/",
              sameAs: [
                "https://github.com/ntnhan19",
              ],
              jobTitle: "Fresher / Junior IT Project Manager",
              description:
                "IT Project Management Intern experience at Digityze Asia and Software Engineering student at HUTECH (2022–2026), GPA 3.34/4.0.",
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "HUTECH University",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Ho Chi Minh City",
                  addressCountry: "VN",
                },
              },
              address: {
                "@type": "PostalAddress",
                addressLocality: "Bình Thạnh, Hồ Chí Minh",
                addressCountry: "VN",
              },
              knowsAbout: [
                "PostgreSQL",
                "Express.js",
                "React",
                "Node.js",
                "Next.js",
                "TypeScript",
                "FastAPI",
                "Python",
                "Redis",
                "Docker",
              ],
            }),
          }}
        />
      </head>

      <body className="antialiased">

        <LocaleProvider>
          <RecruiterModeProvider>
            {children}
          </RecruiterModeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}