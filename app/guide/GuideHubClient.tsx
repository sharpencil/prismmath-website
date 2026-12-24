'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';
import {
    GUIDE_CATEGORIES,
    type GuideArticle,
    type GuideCategory,
} from '@/data/guideArticles';

type FilterOption = '전체' | GuideCategory;

const FILTER_TABS: FilterOption[] = ['전체', ...GUIDE_CATEGORIES];

const categoryBadgeStyles: Record<GuideCategory, string> = {
    '학군/수학 트랙': 'bg-blue-50 text-blue-700 border-blue-100',
    '진도 비교': 'bg-sky-50 text-sky-700 border-sky-100',
    '귀국 대비': 'bg-indigo-50 text-indigo-700 border-indigo-100',
    '미국 입시': 'bg-slate-100 text-slate-700 border-slate-200',
    '경시대회': 'bg-cyan-50 text-cyan-800 border-cyan-100',
};

interface GuideHubClientProps {
    articles: GuideArticle[];
}

export default function GuideHubClient({ articles }: GuideHubClientProps) {
    const [activeCategory, setActiveCategory] = useState<FilterOption>('전체');

    const visibleTabs = FILTER_TABS.filter(
        (category) =>
            category === '전체' || articles.some((article) => article.category === category)
    );

    const filteredArticles =
        activeCategory === '전체'
            ? articles
            : articles.filter((article) => article.category === activeCategory);

    return (
        <section className="py-12 md:py-16 px-6">
            <div className="container mx-auto max-w-6xl">
                {/* Category Filter Tabs */}
                <div
                    role="tablist"
                    aria-label="가이드 카테고리 필터"
                    className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
                >
                    {visibleTabs.map((category) => {
                        const isActive = activeCategory === category;
                        const count =
                            category === '전체'
                                ? articles.length
                                : articles.filter((a) => a.category === category).length;

                        return (
                            <button
                                key={category}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveCategory(category)}
                                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer border ${
                                    isActive
                                        ? 'bg-primary text-white border-primary shadow-sm'
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-primary'
                                }`}
                            >
                                <span>{category}</span>
                                <span
                                    className={`text-xs px-1.5 py-0.5 rounded-full leading-none ${
                                        isActive
                                            ? 'bg-white/15 text-white'
                                            : 'bg-slate-100 text-slate-500'
                                    }`}
                                >
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Article Cards Grid */}
                {filteredArticles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                        {filteredArticles.map((article) => (
                            <Link
                                key={article.slug}
                                href={`/guide/${article.slug}`}
                                className="group flex flex-col justify-between bg-white rounded-2xl border border-slate-200/90 p-7 shadow-2xs hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-200"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-4">
                                        <span
                                            className={`inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-md border ${categoryBadgeStyles[article.category]}`}
                                        >
                                            {article.tag ?? article.category}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span>{article.readTime}</span>
                                        </span>
                                    </div>

                                    <h2 className="text-xl font-bold text-primary group-hover:text-accent-text transition-colors leading-snug mb-3 break-keep">
                                        {article.title}
                                    </h2>

                                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 break-keep">
                                        {article.summary}
                                    </p>
                                </div>

                                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                                    <span className="text-slate-400">
                                        {article.publishedAt.replaceAll('-', '.')}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-accent-text group-hover:gap-1.5 transition-all">
                                        <span>가이드 읽기</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="max-w-lg mx-auto text-center py-16 px-6 bg-slate-50 rounded-2xl border border-slate-200/80">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-accent-text flex items-center justify-center mx-auto mb-4 border border-blue-100">
                            <BookOpen className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-primary mb-2 break-keep">
                            &lsquo;{activeCategory}&rsquo; 가이드 준비 중입니다
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-6 break-keep">
                            오스틴·테일러 한인 학부모님들께 꼭 필요한 실전 정보를 담아 곧 업데이트할 예정입니다.
                        </p>
                        <button
                            type="button"
                            onClick={() => setActiveCategory('전체')}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                        >
                            전체 가이드 보기
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
