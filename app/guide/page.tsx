import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GuideCta from '@/components/GuideCta';
import DiagnosticPdfBanner from '@/components/DiagnosticPdfBanner';
import GuideHubClient from './GuideHubClient';
import { guideArticles } from '@/data/guideArticles';
import { BookOpen } from 'lucide-react';

const PAGE_TITLE = '오스틴 주재원 교육 가이드 | PRISMMath Academy';
const PAGE_DESCRIPTION =
    '오스틴·테일러 한인 가정을 위한 미국 학군(RRISD·LISD) 수학 트랙, 한·미 진도 비교 및 귀국 대비 로드맵.';

export const metadata: Metadata = {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    alternates: {
        canonical: '/guide',
        languages: {
            'ko-KR': 'https://prismmath.com/guide',
            'x-default': 'https://prismmath.com/guide',
        },
    },
    openGraph: {
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        url: 'https://prismmath.com/guide',
        siteName: 'PRISMMath Academy',
        locale: 'ko_KR',
        type: 'website',
        images: [
            {
                url: '/hero-prism-white.png',
                width: 1200,
                height: 630,
                alt: 'PRISMMath Academy 오스틴 주재원 교육 가이드',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        images: ['/hero-prism-white.png'],
    },
};

export default function GuidePage() {
    return (
        <main lang="ko" className="min-h-screen relative overflow-hidden bg-white selection:bg-accent/30 selection:text-primary pt-24">
            <Navbar />

            {/* Header Section */}
            <section className="relative py-16 md:py-20 px-6 bg-gradient-to-b from-slate-50/90 to-white border-b border-slate-100">
                <div className="container mx-auto max-w-4xl text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-accent-text font-bold text-xs tracking-wider mb-6">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Austin &amp; Taylor Korean Parents Guide</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-5 tracking-tight leading-tight break-keep">
                        오스틴 주재원 교육 가이드
                    </h1>

                    <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed break-keep">
                        오스틴·테일러 한인 가정을 위한 미국 학군 수학 트랙 및 귀국 대비 로드맵
                    </p>
                </div>
            </section>

            {/* Free Diagnostic PDF Banner */}
            <section className="pt-10 px-6">
                <div className="container mx-auto max-w-6xl">
                    <DiagnosticPdfBanner />
                </div>
            </section>

            {/* Filterable Article Grid */}
            <GuideHubClient articles={guideArticles} />

            {/* Bottom Consultation CTA */}
            <section className="pb-20 px-6">
                <div className="container mx-auto max-w-5xl">
                    <GuideCta />
                </div>
            </section>

            <Footer />
        </main>
    );
}
