import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GuideCta from '@/components/GuideCta';
import GuideMidCta from '@/components/GuideMidCta';
import DiagnosticPdfBanner from '@/components/DiagnosticPdfBanner';
import {
    guideArticles,
    getGuideArticleBySlug,
    type GuideCategory,
} from '@/data/guideArticles';
import { ArrowLeft, Calendar, Clock, Lightbulb, ArrowRight } from 'lucide-react';

const categoryBadgeStyles: Record<GuideCategory, string> = {
    '학군/수학 트랙': 'bg-blue-50 text-blue-700 border-blue-100',
    '진도 비교': 'bg-sky-50 text-sky-700 border-sky-100',
    '귀국 대비': 'bg-indigo-50 text-indigo-700 border-indigo-100',
    '미국 입시': 'bg-slate-100 text-slate-700 border-slate-200',
    '경시대회': 'bg-cyan-50 text-cyan-800 border-cyan-100',
};

function renderInlineText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={index} className="font-bold text-primary">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        return part;
    });
}

interface GuideArticlePageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return guideArticles.map((article) => ({
        slug: article.slug,
    }));
}

export async function generateMetadata({
    params,
}: GuideArticlePageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = getGuideArticleBySlug(slug);

    if (!article) {
        return {
            title: '가이드를 찾을 수 없습니다 | PRISMMath Academy',
        };
    }

    const articleUrl = `https://prismmath.com/guide/${article.slug}`;
    const fullTitle = article.seoTitle ?? `${article.title} | PRISMMath 오스틴 교육 가이드`;
    const metaDescription = article.seoDescription ?? article.summary;
    const ogTitle = article.seoTitle ?? article.title;

    return {
        title: fullTitle,
        description: metaDescription,
        alternates: {
            canonical: `/guide/${article.slug}`,
        },
        openGraph: {
            title: ogTitle,
            description: metaDescription,
            url: articleUrl,
            siteName: 'PRISMMath Academy',
            locale: 'ko_KR',
            type: 'article',
            publishedTime: article.publishedAt,
            authors: ['Dr. Young Ryu'],
            section: article.tag ?? article.category,
            images: [
                {
                    url: '/hero-prism-white.png',
                    width: 1200,
                    height: 630,
                    alt: ogTitle,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: ogTitle,
            description: metaDescription,
            images: ['/hero-prism-white.png'],
        },
    };
}

export default async function GuideArticlePage({ params }: GuideArticlePageProps) {
    const { slug } = await params;
    const article = getGuideArticleBySlug(slug);

    if (!article) {
        notFound();
    }

    const relatedArticles = guideArticles
        .filter((item) => item.slug !== article.slug)
        .slice(0, 2);

    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.summary,
        datePublished: article.publishedAt,
        inLanguage: 'ko-KR',
        author: {
            '@type': 'Person',
            name: 'Dr. Young Ryu',
        },
        publisher: {
            '@type': 'EducationalOrganization',
            name: 'PRISMMath Academy',
            url: 'https://prismmath.com',
        },
        mainEntityOfPage: `https://prismmath.com/guide/${article.slug}`,
    };

    return (
        <main className="min-h-screen relative overflow-hidden bg-white selection:bg-accent/30 selection:text-primary pt-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
            />
            <Navbar />

            <article className="py-12 md:py-16 px-6">
                <div className="container mx-auto max-w-3xl">
                    {/* Back Link */}
                    <div className="mb-8">
                        <Link
                            href="/guide"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-accent-text transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                            <span>가이드 목록으로</span>
                        </Link>
                    </div>

                    {/* Article Header */}
                    <header className="pb-8 mb-10 border-b border-slate-200/90">
                        <div className="mb-4">
                            <span
                                className={`inline-flex items-center text-xs font-bold px-3 py-1 rounded-md border ${categoryBadgeStyles[article.category]}`}
                            >
                                {article.tag ?? article.category}
                            </span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary leading-tight tracking-tight mb-5 break-keep">
                            {article.title}
                        </h1>

                        <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 break-keep">
                            {article.summary}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-500 font-medium">
                            <span className="inline-flex items-center gap-1.5">
                                <Calendar className="w-4 h-4 text-slate-400" />
                                <span>{article.publishedAt.replaceAll('-', '.')}</span>
                            </span>
                            <span className="text-slate-300">·</span>
                            <span className="inline-flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-slate-400" />
                                <span>읽기 약 {article.readTime}</span>
                            </span>
                            <span className="text-slate-300">·</span>
                            <span>Dr. Young Ryu, PhD</span>
                        </div>
                    </header>

                    {/* Article Body Sections */}
                    <div className="space-y-12">
                        {article.sections.map((section, idx) => (
                            <section key={idx} className="space-y-5">
                                <h2 className="text-xl sm:text-2xl font-bold text-primary leading-snug tracking-tight pt-2 break-keep">
                                    {section.heading}
                                </h2>

                                {/* Body Paragraphs */}
                                <div className="space-y-4">
                                    {section.body.map((paragraph, pIdx) => (
                                        <p
                                            key={pIdx}
                                            className="text-base sm:text-[17px] text-slate-700 leading-[1.85] break-keep"
                                        >
                                            {renderInlineText(paragraph)}
                                        </p>
                                    ))}
                                </div>

                                {/* Bullet List */}
                                {section.bullets && section.bullets.length > 0 && (
                                    <ul className="space-y-3.5 pt-1 pl-1">
                                        {section.bullets.map((bullet, bIdx) => {
                                            const colonIndex = bullet.indexOf(':');
                                            const hasLead = colonIndex > 0 && colonIndex < 45;
                                            const lead = hasLead ? bullet.slice(0, colonIndex + 1) : null;
                                            const rest = hasLead ? bullet.slice(colonIndex + 1) : bullet;

                                            return (
                                                <li
                                                    key={bIdx}
                                                    className="flex items-start gap-3 text-base text-slate-700 leading-[1.8] break-keep"
                                                >
                                                    <span className="w-1.5 h-1.5 rounded-full bg-accent-text shrink-0 mt-3" />
                                                    <span>
                                                        {lead && (
                                                            <strong className="font-bold text-primary">
                                                                {lead}
                                                            </strong>
                                                        )}
                                                        {renderInlineText(rest)}
                                                    </span>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}

                                {/* Stage Roadmap Groups (Grade-level nested bullets) */}
                                {section.stages && section.stages.length > 0 && (
                                    <div className="space-y-4 pt-1">
                                        {section.stages.map((stage, stIdx) => (
                                            <div
                                                key={stIdx}
                                                className="rounded-xl bg-slate-50/90 border border-slate-200/80 p-5 space-y-2.5"
                                            >
                                                <h3 className="text-base font-bold text-primary leading-snug break-keep">
                                                    {stage.title}
                                                </h3>
                                                <ul className="space-y-2 pl-1">
                                                    {stage.items.map((item, iIdx) => {
                                                        const colonIndex = item.indexOf(':');
                                                        const hasLead = colonIndex > 0 && colonIndex < 20;
                                                        const lead = hasLead ? item.slice(0, colonIndex + 1) : null;
                                                        const rest = hasLead ? item.slice(colonIndex + 1) : item;

                                                        return (
                                                            <li
                                                                key={iIdx}
                                                                className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-700 leading-[1.8] break-keep"
                                                            >
                                                                <span className="w-1.5 h-1.5 rounded-full bg-accent-text shrink-0 mt-2.5" />
                                                                <span>
                                                                    {lead && (
                                                                        <strong className="font-bold text-primary">
                                                                            {lead}
                                                                        </strong>
                                                                    )}
                                                                    {renderInlineText(rest)}
                                                                </span>
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Sub-heading Note Block */}
                                {section.subBlock && (
                                    <div className="pt-2 space-y-2.5">
                                        <h3 className="text-base sm:text-lg font-bold text-primary leading-snug break-keep">
                                            {section.subBlock.title}
                                        </h3>
                                        <p className="text-base sm:text-[17px] text-slate-700 leading-[1.85] break-keep">
                                            {renderInlineText(section.subBlock.body)}
                                        </p>
                                    </div>
                                )}

                                {/* Comparison Table */}
                                {section.table && (
                                    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 shadow-2xs">
                                        <div className="overflow-x-auto">
                                            <table className="w-full text-left border-collapse min-w-[600px]">
                                                <thead>
                                                    <tr className="bg-primary text-white">
                                                        {section.table.headers.map((header, hIdx) => (
                                                            <th
                                                                key={hIdx}
                                                                className="py-3.5 px-4 text-xs sm:text-sm font-bold tracking-tight border-r border-white/10 last:border-r-0"
                                                            >
                                                                {header}
                                                            </th>
                                                        ))}
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-slate-200 bg-white">
                                                    {section.table.rows.map((row, rIdx) => (
                                                        <tr
                                                            key={rIdx}
                                                            className="odd:bg-white even:bg-slate-50/70"
                                                        >
                                                            {row.map((cell, cIdx) => (
                                                                <td
                                                                    key={cIdx}
                                                                    className={`py-3.5 px-4 text-xs sm:text-sm leading-relaxed align-top border-r border-slate-100 last:border-r-0 break-keep ${
                                                                        cIdx === 0
                                                                            ? 'font-bold text-primary whitespace-nowrap'
                                                                            : 'text-slate-700'
                                                                    }`}
                                                                >
                                                                    {renderInlineText(cell)}
                                                                </td>
                                                            ))}
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                        {section.table.caption && (
                                            <div className="bg-slate-50 px-4 py-2.5 text-xs text-slate-500 border-t border-slate-200">
                                                * {section.table.caption}
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Callout Box */}
                                {section.callout && (
                                    <div className="my-6 rounded-xl bg-blue-50/70 border border-blue-100 border-l-4 border-l-accent-text p-5 sm:p-6">
                                        {section.callout.title && (
                                            <div className="flex items-center gap-2 text-sm font-bold text-primary mb-2">
                                                <Lightbulb className="w-4 h-4 text-accent-text shrink-0" />
                                                <span>{section.callout.title}</span>
                                            </div>
                                        )}
                                        <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.8] break-keep">
                                            {renderInlineText(section.callout.content)}
                                        </p>
                                    </div>
                                )}

                                {/* Mid-Article CTA Box (links to /current-classes & diagnostic PDF) */}
                                {section.showMidCta && <GuideMidCta />}

                                {/* Free Diagnostic PDF Banner (shown right after CBE/EA sections) */}
                                {section.showDiagnosticPdf && (
                                    <DiagnosticPdfBanner className="mt-8" />
                                )}
                            </section>
                        ))}
                    </div>

                    {/* Consultation CTA Box */}
                    <GuideCta
                        title={article.cta?.title}
                        description={article.cta?.description}
                        showResourceLinks={article.cta?.showResourceLinks}
                    />

                    {/* Related Articles */}
                    {relatedArticles.length > 0 && (
                        <div className="mt-14 pt-10 border-t border-slate-200">
                            <h3 className="text-base font-bold text-primary mb-5">
                                함께 읽어보면 좋은 가이드
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {relatedArticles.map((rel) => (
                                    <Link
                                        key={rel.slug}
                                        href={`/guide/${rel.slug}`}
                                        className="group p-5 rounded-xl border border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm transition-all flex flex-col justify-between gap-3"
                                    >
                                        <div>
                                            <span
                                                className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded border mb-2 ${categoryBadgeStyles[rel.category]}`}
                                            >
                                                {rel.tag ?? rel.category}
                                            </span>
                                            <h4 className="text-sm sm:text-base font-bold text-primary group-hover:text-accent-text transition-colors leading-snug break-keep">
                                                {rel.title}
                                            </h4>
                                        </div>
                                        <div className="inline-flex items-center gap-1 text-xs font-semibold text-accent-text">
                                            <span>자세히 보기</span>
                                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </article>

            <Footer />
        </main>
    );
}
