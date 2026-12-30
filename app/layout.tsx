import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://prismmath.com"),
  title: "PRISMMath Academy | Austin K-12, Competition & Digital SAT Math",
  description:
    "PhD-led K-12 math tutoring, small-group cohorts, Competition Math (AMC 8/10, MOEMS), and Digital SAT Math prep in Northwest Austin, Round Rock, and Cedar Park.",
  verification: {
    other: {
      "naver-site-verification": "690fd716001a3b08634ee7e931ce846aaa82d1eb",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": "https://prismmath.com/#organization",
  "name": "PRISMMath Academy",
  "alternateName": ["PRISM Math", "PRISMath", "PRISMMath"],
  "url": "https://prismmath.com",
  "logo": "https://prismmath.com/icon.png",
  "description":
    "PhD-led math academy in Northwest Austin offering structured K-12 Math, Competition Math (AMC 8/10, MOEMS), Algebra 1 CBE prep, AP Calculus, and Digital SAT Math prep for Round Rock ISD and Leander ISD students.",
  "founder": {
    "@type": "Person",
    "name": "Dr. Young Ryu",
    "honorificSuffix": "PhD",
  },
  "areaServed": [
    "Austin, TX",
    "Round Rock, TX",
    "Cedar Park, TX",
    "Leander, TX",
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Austin",
    "addressRegion": "TX",
    "addressCountry": "US",
  },
  "priceRange": "$$",
  "knowsAbout": [
    "K-12 Math",
    "Singapore Math",
    "Algebra 1 CBE Prep",
    "Competition Math",
    "AMC 8",
    "AMC 10",
    "MOEMS",
    "AP Calculus",
    "Digital SAT Math",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          id="local-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${playfair.variable} antialiased bg-white text-primary`}
      >
        <Script
          id="suppress-extension-errors"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                window.addEventListener('unhandledrejection', function(e) {
                  var stack = (e && e.reason && e.reason.stack) ? String(e.reason.stack) : '';
                  if (stack.indexOf('postUserData') !== -1 || (stack.indexOf('<anonymous>') !== -1 && String(e.reason).indexOf('Failed to fetch') !== -1)) {
                    e.stopImmediatePropagation();
                    e.preventDefault();
                  }
                }, true);
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
