import Link from 'next/link';
import { Calendar, Download, ArrowRight } from 'lucide-react';

export default function GuideMidCta() {
    return (
        <aside className="my-8 rounded-2xl bg-slate-50 border border-slate-200/90 border-l-4 border-l-accent-text p-6 sm:p-7 shadow-2xs">
            <div className="space-y-4">
                <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 text-[#0284C7] border border-sky-200 text-[11px] font-bold uppercase tracking-wider">
                        <span>ALGEBRA 1 CBE &amp; AMC 8 PATHWAYS</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-primary leading-snug break-keep">
                        우리 아이 학년에 맞는 미국 Algebra 1 준비 &amp; AMC 8 로드맵 점검하기
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed break-keep">
                        오스틴 북서부(RRISD · LISD 인근) 소그룹 클래스(Algebra 1 · Algebra 1 CBE Prep · AMC 8 트랙) 현황을 확인하거나, 무료 Algebra 1 자가 진단 PDF로 현재 준비도를 바로 점검해 보세요.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                    <Link
                        href="/current-classes"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-primary text-white text-sm font-bold hover:bg-blue-800 transition-colors shadow-sm group"
                    >
                        <Calendar className="w-4 h-4 text-accent shrink-0" />
                        <span>현재 클래스 보기 (Algebra 1 CBE · AMC 8)</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </Link>

                    <a
                        href="/downloads/prismmath-algebra1-diagnostic.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent text-primary text-sm font-bold shadow-sm hover:brightness-95 hover:shadow-md transition-all group"
                    >
                        <Download className="w-4 h-4 text-primary group-hover:translate-y-0.5 transition-transform shrink-0" />
                        <span>Algebra 1 무료 진단 PDF 받기</span>
                    </a>
                </div>
            </div>
        </aside>
    );
}
