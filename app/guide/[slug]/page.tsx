import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GuideCta from '@/components/GuideCta';
import GuideMidCta from '@/components/GuideMidCta';
import DiagnosticPdfBanner from '@/components/DiagnosticPdfBanner';
import MathTermsGlossary from '@/components/MathTermsGlossary';
import {
    guideArticles,
    getGuideArticleBySlug,
    type GuideCategory,
} from '@/data/guideArticles';
import { ArrowLeft, Calendar, Clock, Lightbulb, ArrowRight, CheckCircle2, Info } from 'lucide-react';

const categoryBadgeStyles: Record<GuideCategory, string> = {
    '학군/수학 트랙': 'bg-blue-50 text-blue-700 border-blue-100',
    '진도 비교': 'bg-sky-50 text-sky-700 border-sky-100',
    '귀국 대비': 'bg-indigo-50 text-indigo-700 border-indigo-100',
    '미국 입시': 'bg-slate-100 text-slate-700 border-slate-200',
    '경시대회': 'bg-cyan-50 text-cyan-800 border-cyan-100',
};

function renderInlineText(text: string) {
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={index} className="font-bold text-[#07223F]">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
            return (
                <em key={index} className="italic text-slate-600">
                    {part.slice(1, -1)}
                </em>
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
            languages: {
                'ko-KR': articleUrl,
                'x-default': articleUrl,
            },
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

    const relatedArticles = article.relatedSlugs
        ? article.relatedSlugs
              .map((relSlug) => getGuideArticleBySlug(relSlug))
              .filter((item): item is NonNullable<typeof item> => Boolean(item))
        : guideArticles.filter((item) => item.slug !== article.slug).slice(0, 2);

    const articleUrl = `https://prismmath.com/guide/${article.slug}`;
    const articleTitle = article.seoTitle ?? article.title;
    const articleDescription = article.seoDescription ?? article.summary;

    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: articleTitle,
        description: articleDescription,
        url: articleUrl,
        image: 'https://prismmath.com/hero-prism-white.png',
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        inLanguage: 'ko-KR',
        author: {
            '@type': 'Person',
            name: 'Dr. Young Ryu',
        },
        publisher: {
            '@type': 'EducationalOrganization',
            name: 'PRISMMath Academy',
            url: 'https://prismmath.com',
            logo: {
                '@type': 'ImageObject',
                url: 'https://prismmath.com/icon.png',
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': articleUrl,
        },
    };

    const faqItems =
        article.faqSchemaOverride ??
        article.sections.flatMap((section) => section.faqs ?? []);
    const faqJsonLd =
        faqItems.length > 0
            ? {
                  '@context': 'https://schema.org',
                  '@type': 'FAQPage',
                  inLanguage: 'ko-KR',
                  mainEntity: faqItems.map((faq) => ({
                      '@type': 'Question',
                      name: faq.question,
                      acceptedAnswer: {
                          '@type': 'Answer',
                          text: faq.answer.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1'),
                      },
                  })),
              }
            : null;

    return (
        <main lang="ko" className="min-h-screen relative overflow-hidden bg-white selection:bg-accent/30 selection:text-primary pt-24">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
                }}
            />
            {faqJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
                    }}
                />
            )}
            <Navbar />

            <article lang="ko" className="py-12 md:py-16 px-6">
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

                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#07223F] leading-tight tracking-tight mb-5 break-keep">
                            {article.title}
                        </h1>

                        {!article.introParagraphs && (
                            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6 break-keep">
                                {article.summary}
                            </p>
                        )}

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

                    {/* Optional Multi-Paragraph Intro */}
                    {article.introParagraphs && article.introParagraphs.length > 0 && (
                        <div className="space-y-4 mb-12">
                            {article.introParagraphs.map((paragraph, iIdx) => (
                                <p
                                    key={iIdx}
                                    className="text-base sm:text-[17px] text-slate-700 leading-[1.85] break-keep"
                                >
                                    {renderInlineText(paragraph)}
                                </p>
                            ))}
                        </div>
                    )}

                    {/* Optional Custom Interactive Guide Body */}
                    {article.customComponent === 'math-terms-glossary' && (
                        <MathTermsGlossary />
                    )}

                    {/* Article Body Sections */}
                    {article.sections.length > 0 && (
                    <div className="space-y-12">
                        {article.sections.map((section, idx) => {
                            const isCalloutCard = section.variant === 'calloutCard';
                            const isChecklistCard = section.variant === 'checklistCard';

                            const sectionWrapperClass = isCalloutCard
                                ? 'rounded-2xl bg-slate-50/90 border border-slate-200/90 border-l-4 border-l-[#07223F] p-6 sm:p-8 shadow-2xs space-y-5'
                                : isChecklistCard
                                  ? 'rounded-2xl bg-white border border-slate-200/90 border-t-4 border-t-[#63DDF4] p-6 sm:p-8 shadow-sm space-y-5'
                                  : 'space-y-5';

                            return (
                            <section key={idx} className={sectionWrapperClass}>
                                <h2 className="text-xl sm:text-2xl font-bold text-[#07223F] leading-snug tracking-tight pt-1 break-keep flex items-start gap-2.5">
                                    {isCalloutCard && (
                                        <Info className="w-5 h-5 text-[#0284C7] shrink-0 mt-1" />
                                    )}
                                    {isChecklistCard && (
                                        <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-1" />
                                    )}
                                    <span>{section.heading}</span>
                                </h2>

                                {/* Body Paragraphs */}
                                {section.body.length > 0 && (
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
                                )}

                                {/* Bullet List */}
                                {section.bullets && section.bullets.length > 0 && (
                                    <ul className="space-y-3.5 pt-1 pl-1">
                                        {section.bullets.map((bullet, bIdx) => {
                                            const colonIndex = bullet.indexOf(':');
                                            const hasLead =
                                                !bullet.includes('**') &&
                                                colonIndex > 0 &&
                                                colonIndex < 45;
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
                                                            <strong className="font-bold text-[#07223F]">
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

                                {/* Nested Bullet List */}
                                {section.nestedBullets && section.nestedBullets.length > 0 && (
                                    <ul className="space-y-4 pt-1 pl-1">
                                        {section.nestedBullets.map((item, nbIdx) => (
                                            <li key={nbIdx} className="space-y-2.5">
                                                <div className="flex items-start gap-3 text-base text-slate-700 leading-[1.8] break-keep">
                                                    <span className="w-2 h-2 rounded-full bg-[#63DDF4] ring-2 ring-[#07223F]/15 shrink-0 mt-2.5" />
                                                    <span>{renderInlineText(item.text)}</span>
                                                </div>
                                                {item.subItems && item.subItems.length > 0 && (
                                                    <ul className="ml-6 pl-4 border-l-2 border-[#63DDF4]/60 space-y-2">
                                                        {item.subItems.map((sub, sIdx) => (
                                                            <li
                                                                key={sIdx}
                                                                className="text-sm sm:text-[15px] text-slate-700 leading-[1.8] break-keep"
                                                            >
                                                                {renderInlineText(sub)}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {/* Numbered Checklist Items */}
                                {section.checklist && section.checklist.length > 0 && (
                                    <ol className="space-y-3.5 pt-1">
                                        {section.checklist.map((item, cIdx) => (
                                            <li
                                                key={cIdx}
                                                className="flex items-start gap-3.5 rounded-xl bg-slate-50/90 border border-slate-200/80 p-4 text-base text-slate-700 leading-[1.8] break-keep"
                                            >
                                                <span className="w-7 h-7 rounded-lg bg-[#07223F] text-[#63DDF4] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                                    {cIdx + 1}
                                                </span>
                                                <span>{renderInlineText(item)}</span>
                                            </li>
                                        ))}
                                    </ol>
                                )}

                                {/* Stage Roadmap Groups (Grade-level nested bullets) */}
                                {section.stages && section.stages.length > 0 && (
                                    <div className="space-y-4 pt-1">
                                        {section.stages.map((stage, stIdx) => (
                                            <div
                                                key={stIdx}
                                                className="rounded-xl bg-slate-50/90 border border-slate-200/80 p-5 sm:p-6 space-y-3"
                                            >
                                                <h3 className="text-base sm:text-lg font-bold text-[#07223F] leading-snug break-keep">
                                                    {stage.title}
                                                </h3>
                                                <ul className="space-y-2.5 pl-1">
                                                    {stage.items.map((item, iIdx) => {
                                                        const colonIndex = item.indexOf(':');
                                                        const hasLead =
                                                            !item.includes('**') &&
                                                            colonIndex > 0 &&
                                                            colonIndex < 20;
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
                                                                        <strong className="font-bold text-[#07223F]">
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

                                {/* FAQ List (Server-rendered for Google & Naver SEO) */}
                                {section.faqs && section.faqs.length > 0 && (
                                    <div className="space-y-4 pt-1">
                                        {section.faqs.map((faq, fIdx) => (
                                            <div
                                                key={fIdx}
                                                className="rounded-xl bg-slate-50/90 border border-slate-200/80 p-5 sm:p-6 space-y-2.5"
                                            >
                                                <h3 className="text-base font-bold text-[#07223F] leading-snug break-keep flex items-start gap-2.5">
                                                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#07223F] text-[#63DDF4] text-xs font-bold shrink-0 mt-0.5">
                                                        Q{fIdx + 1}
                                                    </span>
                                                    <span>{faq.question}</span>
                                                </h3>
                                                <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.85] break-keep pl-0 sm:pl-9">
                                                    {renderInlineText(faq.answer)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Sub-heading Note Block */}
                                {section.subBlock && (
                                    <div className="pt-2 space-y-2.5">
                                        <h3 className="text-base sm:text-lg font-bold text-[#07223F] leading-snug break-keep">
                                            {section.subBlock.title}
                                        </h3>
                                        <p className="text-base sm:text-[17px] text-slate-700 leading-[1.85] break-keep">
                                            {renderInlineText(section.subBlock.body)}
                                        </p>
                                    </div>
                                )}

                                {/* Comparison Table */}
                                {section.table && (
                                    <div className="my-6 space-y-3">
                                        <div className="overflow-hidden rounded-xl border border-slate-200 shadow-2xs">
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-left border-collapse min-w-[680px]">
                                                    <thead>
                                                        <tr className="bg-[#07223F] text-white">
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
                                                                {row.map((cell, cIdx) => {
                                                                    const lines = cell.split('\n');
                                                                    const isMultiline = lines.length > 1;
                                                                    return (
                                                                        <td
                                                                            key={cIdx}
                                                                            className={`py-3.5 px-4 text-xs sm:text-sm leading-relaxed align-top border-r border-slate-100 last:border-r-0 break-keep ${
                                                                                cIdx === 0
                                                                                    ? isMultiline
                                                                                        ? 'font-bold text-[#07223F] min-w-[140px]'
                                                                                        : 'font-bold text-[#07223F] whitespace-nowrap'
                                                                                    : 'text-slate-700'
                                                                            }`}
                                                                        >
                                                                            {isMultiline ? (
                                                                                <div className="space-y-1.5">
                                                                                    {lines.map((line, lIdx) => (
                                                                                        <div
                                                                                            key={lIdx}
                                                                                            className={
                                                                                                cIdx === 0 && lIdx > 0
                                                                                                    ? 'text-xs font-medium text-slate-500'
                                                                                                    : undefined
                                                                                            }
                                                                                        >
                                                                                            {renderInlineText(line)}
                                                                                        </div>
                                                                                    ))}
                                                                                </div>
                                                                            ) : (
                                                                                renderInlineText(cell)
                                                                            )}
                                                                        </td>
                                                                    );
                                                                })}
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
                                        {section.table.note && (
                                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed px-1 break-keep">
                                                {renderInlineText(section.table.note)}
                                            </p>
                                        )}
                                    </div>
                                )}

                                {/* Closing Body Paragraphs (rendered after bullets/tables) */}
                                {section.closingBody && section.closingBody.length > 0 && (
                                    <div className="space-y-4 pt-1">
                                        {section.closingBody.map((paragraph, cpIdx) => (
                                            <p
                                                key={cpIdx}
                                                className="text-base sm:text-[17px] text-slate-700 leading-[1.85] break-keep"
                                            >
                                                {renderInlineText(paragraph)}
                                            </p>
                                        ))}
                                    </div>
                                )}

                                {/* Callout Box */}
                                {section.callout && (
                                    <div className="my-6 rounded-xl bg-blue-50/70 border border-blue-100 border-l-4 border-l-accent-text p-5 sm:p-6">
                                        {section.callout.title && (
                                            <div className="flex items-center gap-2 text-sm font-bold text-[#07223F] mb-2">
                                                <Lightbulb className="w-4 h-4 text-accent-text shrink-0" />
                                                <span>{section.callout.title}</span>
                                            </div>
                                        )}
                                        <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.8] break-keep">
                                            {renderInlineText(section.callout.content)}
                                        </p>
                                    </div>
                                )}

                                {/* Inline See-More Internal Link */}
                                {section.seeMoreLink && (
                                    <div className="pt-1">
                                        <Link
                                            href={section.seeMoreLink.href}
                                            className="group inline-flex items-center gap-2 rounded-xl bg-sky-50/80 border border-sky-200/80 px-4 py-3 text-sm font-bold text-[#07223F] hover:border-[#63DDF4] hover:bg-sky-50 transition-all break-keep"
                                        >
                                            <span className="text-[#0284C7] shrink-0">→ 더 자세히 보기:</span>
                                            <span className="underline decoration-[#63DDF4]/80 underline-offset-4 group-hover:text-[#0284C7] transition-colors">
                                                {section.seeMoreLink.label}
                                            </span>
                                            <ArrowRight className="w-4 h-4 text-[#0284C7] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                                        </Link>
                                    </div>
                                )}

                                {/* Mid-Article CTA Box (links to /current-classes & diagnostic PDF) */}
                                {section.showMidCta && <GuideMidCta />}

                                {/* Free Diagnostic PDF Banner (shown right after CBE/EA sections) */}
                                {section.showDiagnosticPdf && (
                                    <DiagnosticPdfBanner className="mt-8" />
                                )}
                            </section>
                            );
                        })}
                    </div>
                    )}

                    {/* Consultation CTA Box */}
                    <GuideCta
                        eyebrow={article.cta?.eyebrow}
                        title={article.cta?.title}
                        description={article.cta?.description}
                        buttonText={article.cta?.buttonText}
                        buttonHref={article.cta?.buttonHref}
                        secondaryButton={article.cta?.secondaryButton}
                        trackLinks={article.cta?.trackLinks}
                        showResourceLinks={article.cta?.showResourceLinks}
                        prominent={article.cta?.prominent}
                    />

                    {/* Related Articles */}
                    {relatedArticles.length > 0 && (
                        <div className="mt-14 pt-10 border-t border-slate-200">
                            <h3 className="text-base font-bold text-primary mb-5">
                                함께 읽어보면 좋은 가이드
                            </h3>
                            <div
                                className={`grid grid-cols-1 gap-4 ${
                                    relatedArticles.length === 3
                                        ? 'md:grid-cols-3'
                                        : 'sm:grid-cols-2'
                                }`}
                            >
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
