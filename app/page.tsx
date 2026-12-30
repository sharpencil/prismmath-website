import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "PRISMMath Academy | Austin K-12, Competition & Digital SAT Math",
  description:
    "PhD-led K-12 math tutoring, small-group cohorts, Competition Math (AMC 8/10, MOEMS), and Digital SAT Math prep in Northwest Austin, Round Rock, and Cedar Park.",
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "https://prismmath.com/",
      "ko-KR": "https://prismmath.com/korean",
      "x-default": "https://prismmath.com/",
    },
  },
  openGraph: {
    title: "PRISMMath Academy | Austin K-12, Competition & Digital SAT Math",
    description:
      "PhD-led K-12 math tutoring, small-group cohorts, Competition Math (AMC 8/10, MOEMS), and Digital SAT Math prep in Northwest Austin, Round Rock, and Cedar Park.",
    url: "https://prismmath.com/",
    siteName: "PRISMMath Academy",
    locale: "en_US",
    alternateLocale: ["ko_KR"],
    type: "website",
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
