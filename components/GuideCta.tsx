import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Compass, Download, GraduationCap, MessageSquareText } from 'lucide-react';

interface GuideCtaProps {
    eyebrow?: string;
    title?: string;
    description?: string;
    buttonText?: string;
    buttonHref?: string;
    secondaryButton?: {
        text: string;
        href: string;
    };
    trackLinks?: {
        label: string;
        href: string;
    }[];
    showResourceLinks?: boolean;
    prominent?: boolean;
}

const DEFAULT_EYEBROW = '1:1 Academic Diagnosis';
const DEFAULT_TITLE =
    '우리 아이의 미국 학군 수학 배치나 귀국 대비 진도 갭(Gap)이 궁금하신가요? Dr. Young Ryu와 1:1로 진단해 보세요.';
const DEFAULT_DESCRIPTION =
    'RRISD · LISD 수학 트랙 배치, CBE 월반 준비, 귀국 대비 커리큘럼까지 한국어로 편하게 상담받으실 수 있습니다.';
const DEFAULT_BUTTON_TEXT = '무료 진단 상담 신청하기';

export default function GuideCta({
    eyebrow = DEFAULT_EYEBROW,
    title = DEFAULT_TITLE,
    description = DEFAULT_DESCRIPTION,
    buttonText = DEFAULT_BUTTON_TEXT,
    buttonHref = '/contact',
    secondaryButton,
    trackLinks,
    showResourceLinks = false,
    prominent = false,
}: GuideCtaProps) {
    if (prominent) {
        return (
            <aside className="mt-16 relative overflow-hidden rounded-2xl bg-[#07223F] text-white p-7 sm:p-10 shadow-lg border border-[#07223F]">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#63DDF4] via-accent to-[#63DDF4]/40" />
                <div className="space-y-6">
                    <div className="space-y-3">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#63DDF4]/30 text-xs font-bold tracking-wider uppercase text-[#63DDF4]">
                            <MessageSquareText className="w-3.5 h-3.5" />
                            <span>{eyebrow}</span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug break-keep">
                            {title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-200 leading-relaxed break-keep">
                            {description}
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                        <Link
                            href={buttonHref}
                            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#63DDF4] text-[#07223F] text-sm sm:text-base font-bold hover:brightness-105 transition-all shadow-md group"
                        >
                            <span>{buttonText}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
                        </Link>
                        {secondaryButton && (
                            <Link
                                href={secondaryButton.href}
                                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 border border-white/25 text-white text-sm sm:text-base font-bold hover:bg-white/20 transition-all group"
                            >
                                <Calendar className="w-4 h-4 text-[#63DDF4] shrink-0" />
                                <span>{secondaryButton.text}</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
                            </Link>
                        )}
                    </div>

                    {showResourceLinks && (
                        <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
                            <Link
                                href="/programs"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-semibold hover:bg-white/20 transition-colors"
                            >
                                <BookOpen className="w-4 h-4 text-[#63DDF4] shrink-0" />
                                <span>Explore PRISMMath Programs / 커리큘럼 보기</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#63DDF4] shrink-0" />
                            </Link>
                            <Link
                                href="/korean"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-semibold hover:bg-white/20 transition-colors"
                            >
                                <GraduationCap className="w-4 h-4 text-[#63DDF4] shrink-0" />
                                <span>어스틴 한인 학부모 안내 페이지</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#63DDF4] shrink-0" />
                            </Link>
                            <Link
                                href="/guide/lisd-rrisd-middle-school-math-track"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-semibold hover:bg-white/20 transition-colors"
                            >
                                <Compass className="w-4 h-4 text-[#63DDF4] shrink-0" />
                                <span>RRISD &amp; LISD Middle School Math Tracks</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#63DDF4] shrink-0" />
                            </Link>
                        </div>
                    )}
                </div>
            </aside>
        );
    }

    return (
        <aside className="mt-16 rounded-2xl bg-slate-50 border border-slate-200/90 p-7 sm:p-9 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-xl">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-accent-text">
                        <MessageSquareText className="w-3.5 h-3.5" />
                        <span>{eyebrow}</span>
                    </div>
                    <p className="text-base sm:text-lg font-semibold text-primary leading-relaxed break-keep">
                        {title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed break-keep">
                        {description}
                    </p>
                </div>

                <div className="shrink-0 flex flex-col gap-2.5">
                    <Link
                        href={buttonHref}
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-full bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm group"
                    >
                        <span>{buttonText}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                    {secondaryButton && (
                        <Link
                            href={secondaryButton.href}
                            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-full bg-white border border-slate-200 text-primary text-xs sm:text-sm font-bold hover:border-blue-300 hover:text-accent-text transition-colors shadow-2xs group"
                        >
                            <Calendar className="w-4 h-4 text-accent-text shrink-0" />
                            <span>{secondaryButton.text}</span>
                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                        </Link>
                    )}
                </div>
            </div>

            {trackLinks && trackLinks.length > 0 && (
                <div className="mt-6 pt-5 border-t border-slate-200/80 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Related Tracks · 관련 프로그램 안내
                    </div>
                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                        {trackLinks.map((track, idx) => (
                            <Link
                                key={idx}
                                href={track.href}
                                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-primary text-xs sm:text-sm font-bold hover:border-blue-300 hover:text-accent-text transition-colors shadow-2xs group"
                            >
                                <BookOpen className="w-4 h-4 text-accent-text shrink-0" />
                                <span>{track.label}</span>
                                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {showResourceLinks && (
                <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                    <Link
                        href="/programs"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-primary text-xs sm:text-sm font-bold hover:border-blue-300 hover:text-accent-text transition-colors shadow-2xs"
                    >
                        <BookOpen className="w-4 h-4 text-accent-text shrink-0" />
                        <span>Explore PRISMMath Programs / 커리큘럼 보기</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    <Link
                        href="/korean"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-primary text-xs sm:text-sm font-bold hover:border-blue-300 hover:text-accent-text transition-colors shadow-2xs"
                    >
                        <GraduationCap className="w-4 h-4 text-accent-text shrink-0" />
                        <span>어스틴 한인 학부모 안내 페이지</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    <Link
                        href="/guide/lisd-rrisd-middle-school-math-track"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-primary text-xs sm:text-sm font-bold hover:border-blue-300 hover:text-accent-text transition-colors shadow-2xs"
                    >
                        <Compass className="w-4 h-4 text-accent-text shrink-0" />
                        <span>RRISD &amp; LISD Middle School Math Tracks</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    <Link
                        href="/current-classes"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-primary text-xs sm:text-sm font-bold hover:border-blue-300 hover:text-accent-text transition-colors shadow-2xs"
                    >
                        <Calendar className="w-4 h-4 text-accent-text shrink-0" />
                        <span>현재 클래스 &amp; 시간표 보기</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    <a
                        href="/downloads/prismmath-algebra1-diagnostic.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-primary text-xs sm:text-sm font-bold shadow-sm hover:brightness-95 hover:shadow-md transition-all"
                    >
                        <Download className="w-4 h-4 text-primary shrink-0" />
                        <span>Algebra 1 자가 진단 PDF</span>
                    </a>
                </div>
            )}
        </aside>
    );
}
