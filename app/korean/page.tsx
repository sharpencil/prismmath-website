import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KoreanClient from "./KoreanClient";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "PRISMMath Academy | 어스틴(Austin) 미국 수학 · Digital SAT 수학 전문 학원",
    description:
        "텍사스 어스틴·라운드락 한인 학부모님을 위한 미국 수학 교육과정(Pre-Algebra~AP Calculus), Digital SAT 수학, AMC 8 경시대회 전문 클래스 안내.",
    alternates: {
        canonical: "https://prismmath.com/korean",
        languages: {
            "ko-KR": "https://prismmath.com/korean",
            "en-US": "https://prismmath.com/",
            "x-default": "https://prismmath.com/",
        },
    },
    openGraph: {
        title: "PRISMMath Academy | 어스틴(Austin) 미국 수학 · Digital SAT 수학 전문 학원",
        description:
            "텍사스 어스틴·라운드락 한인 학부모님을 위한 미국 수학 교육과정(Pre-Algebra~AP Calculus), Digital SAT 수학, AMC 8 경시대회 전문 클래스 안내.",
        url: "https://prismmath.com/korean",
        siteName: "PRISMMath Academy",
        locale: "ko_KR",
        alternateLocale: ["en_US"],
        type: "website",
        images: [
            {
                url: "/hero-prism-white.png",
                width: 1200,
                height: 630,
                alt: "PRISMMath Academy | 어스틴(Austin) 미국 수학 · Digital SAT 수학 전문 학원",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "PRISMMath Academy | 어스틴(Austin) 미국 수학 · Digital SAT 수학 전문 학원",
        description:
            "텍사스 어스틴·라운드락 한인 학부모님을 위한 미국 수학 교육과정(Pre-Algebra~AP Calculus), Digital SAT 수학, AMC 8 경시대회 전문 클래스 안내.",
        images: ["/hero-prism-white.png"],
    },
};

export default function KoreanPage() {
    return (
        <main lang="ko" className="min-h-screen relative overflow-hidden bg-white selection:bg-accent/30 selection:text-primary pt-24">
            <Navbar />
            <KoreanClient />
            <Footer />
        </main>
    );
}
