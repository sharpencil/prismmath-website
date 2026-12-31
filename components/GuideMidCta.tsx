import Link from 'next/link';
import { ArrowRight, BookOpen, Compass, GraduationCap } from 'lucide-react';

export default function GuideMidCta() {
    return (
        <aside className="my-8 rounded-2xl bg-slate-50 border border-slate-200/90 border-l-4 border-l-[#07223F] p-6 sm:p-7 shadow-2xs">
            <div className="space-y-4">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 text-[#0284C7] border border-sky-200 text-[11px] font-bold uppercase tracking-wider">
                        <span>PRISMMATH AUSTIN · QUICK ROADMAP</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#07223F] leading-snug break-keep">
                        오스틴(RRISD · LISD · AISD) 수학 커리큘럼 및 학군 트랙 바로가기
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed break-keep">
                        우리 아이 학년에 맞는 PRISMMath 정규·경시·DSAT 커리큘럼과 한인 학부모 안내, 오스틴 중학교 수학 트랙 비교 가이드를 바로 확인해 보세요.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    <Link
                        href="/programs"
                        className="group flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#07223F] text-white text-xs sm:text-sm font-bold hover:bg-blue-900 transition-colors shadow-sm"
                    >
                        <span className="inline-flex items-center gap-2 min-w-0">
                            <BookOpen className="w-4 h-4 text-[#63DDF4] shrink-0" />
                            <span className="leading-snug break-keep">
                                Explore PRISMMath Programs / 커리큘럼 보기
                            </span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#63DDF4] group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>

                    <Link
                        href="/korean"
                        className="group flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 text-[#07223F] text-xs sm:text-sm font-bold hover:border-[#63DDF4] hover:text-accent-text transition-colors shadow-2xs"
                    >
                        <span className="inline-flex items-center gap-2 min-w-0">
                            <GraduationCap className="w-4 h-4 text-accent-text shrink-0" />
                            <span className="leading-snug break-keep">
                                어스틴 한인 학부모 안내 페이지
                            </span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-accent-text group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>

                    <Link
                        href="/guide/lisd-rrisd-middle-school-math-track"
                        className="group flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white border border-slate-200 text-[#07223F] text-xs sm:text-sm font-bold hover:border-[#63DDF4] hover:text-accent-text transition-colors shadow-2xs"
                    >
                        <span className="inline-flex items-center gap-2 min-w-0">
                            <Compass className="w-4 h-4 text-accent-text shrink-0" />
                            <span className="leading-snug break-keep">
                                RRISD &amp; LISD Middle School Math Tracks
                            </span>
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-accent-text group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>
                </div>
            </div>
        </aside>
    );
}
