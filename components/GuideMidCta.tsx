import Link from 'next/link';
import { Calendar, Download, ArrowRight, GraduationCap } from 'lucide-react';

export default function GuideMidCta() {
    return (
        <aside className="my-8 rounded-2xl bg-slate-50 border border-slate-200/90 border-l-4 border-l-accent-text p-6 sm:p-7 shadow-2xs">
            <div className="space-y-4">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 text-[#0284C7] border border-sky-200 text-[11px] font-bold uppercase tracking-wider">
                        <span>PRISMMATH AUSTIN · RRISD &amp; LISD</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-primary leading-snug break-keep">
                        오스틴 미국 수학 교육과정(RRISD · LISD) 맞춤 소그룹 &amp; 한국어 학원 안내
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed break-keep">
                        한국과 미국 수학의 진도 차이를 정확히 이해하는 Dr. Young Ryu의 PRISMMath 커리큘럼과 현재 개설된 소그룹 클래스(Geometry · Algebra 1 · Prealgebra · Junior Lab) 시간표를 확인해 보세요.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                    <Link
                        href="/korean"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-white text-sm font-bold hover:bg-blue-800 transition-colors shadow-sm group"
                    >
                        <GraduationCap className="w-4 h-4 text-accent shrink-0" />
                        <span>한국어 학원 안내 보기</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>

                    <Link
                        href="/current-classes"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white border border-slate-200 text-primary text-sm font-bold hover:border-blue-300 hover:text-accent-text transition-colors shadow-2xs group"
                    >
                        <Calendar className="w-4 h-4 text-accent-text shrink-0" />
                        <span>현재 클래스 &amp; 시간표 보기</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>

                    <a
                        href="/downloads/prismmath-algebra1-diagnostic.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent text-primary text-sm font-bold shadow-sm hover:brightness-95 hover:shadow-md transition-all group"
                    >
                        <Download className="w-4 h-4 text-primary group-hover:translate-y-0.5 transition-transform shrink-0" />
                        <span>Algebra 1 무료 진단 PDF</span>
                    </a>
                </div>
            </div>
        </aside>
    );
}
