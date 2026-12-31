import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "PRISMMath Academy | K–12, Digital SAT & Competition Math in Austin, TX",
  description:
    "PRISMMath Academy offers structured K–12 math, Digital SAT Math prep, and AMC 8 / MOEMS competition coaching in Northwest Austin, Round Rock, and Cedar Park.",
  alternates: {
    canonical: "https://prismmath.com/",
    languages: {
      "en-US": "https://prismmath.com/",
      "ko-KR": "https://prismmath.com/korean",
      "x-default": "https://prismmath.com/",
    },
  },
  openGraph: {
    title: "PRISMMath Academy | K–12, Digital SAT & Competition Math in Austin, TX",
    description:
      "PRISMMath Academy offers structured K–12 math, Digital SAT Math prep, and AMC 8 / MOEMS competition coaching in Northwest Austin, Round Rock, and Cedar Park.",
    url: "https://prismmath.com/",
    siteName: "PRISMMath Academy",
    locale: "en_US",
    alternateLocale: ["ko_KR"],
    type: "website",
    images: [
      {
        url: "/hero-prism-white.png",
        width: 1200,
        height: 630,
        alt: "PRISMMath Academy | K–12, Digital SAT & Competition Math in Austin, TX",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PRISMMath Academy | K–12, Digital SAT & Competition Math in Austin, TX",
    description:
      "PRISMMath Academy offers structured K–12 math, Digital SAT Math prep, and AMC 8 / MOEMS competition coaching in Northwest Austin, Round Rock, and Cedar Park.",
    images: ["/hero-prism-white.png"],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-white selection:bg-accent/30 selection:text-primary">
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </main>
  );
}
