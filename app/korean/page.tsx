import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KoreanClient from "./KoreanClient";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "PRISMMath Academy 한국어 안내 | 오스틴·라운드락·시더파크 수학 학원",
    description:
        "오스틴 북서부·라운드락(RRISD)·리앤더(LISD) 한인 가정을 위한 PhD 직강 수학 아카데미. 초·중·고 내신, Algebra 1 CBE 월반, AMC 8/10, AP Calculus, 디지털 SAT 수학 소그룹 및 1:1 멘토링.",
    alternates: {
        canonical: "/korean",
        languages: {
            "ko-KR": "https://prismmath.com/korean",
            "en-US": "https://prismmath.com/",
            "x-default": "https://prismmath.com/",
        },
    },
    openGraph: {
        title: "PRISMMath Academy 한국어 안내 | 오스틴·라운드락·시더파크 수학 학원",
        description:
            "오스틴 북서부·라운드락(RRISD)·리앤더(LISD) 한인 가정을 위한 PhD 직강 수학 아카데미. 초·중·고 내신, Algebra 1 CBE 월반, AMC 8/10, AP Calculus, 디지털 SAT 수학 소그룹 및 1:1 멘토링.",
        url: "https://prismmath.com/korean",
        siteName: "PRISMMath Academy",
        locale: "ko_KR",
        alternateLocale: ["en_US"],
        type: "website",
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
