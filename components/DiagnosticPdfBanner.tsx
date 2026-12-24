import { Download, FileText } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

interface DiagnosticPdfBannerProps {
    className?: string;
}

export default function DiagnosticPdfBanner({ className }: DiagnosticPdfBannerProps) {
    return (
        <aside
            className={twMerge(
                'relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 border-l-4 border-l-primary p-6 sm:p-8 shadow-sm',
                className
            )}
        >
            {/* Subtle top Electric Cyan accent line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-transparent opacity-80" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-2xl">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-sky-50 text-[#0284C7] border border-sky-200 text-[11px] font-bold uppercase tracking-wider">
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>FREE PDF DIAGNOSTIC</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-primary leading-snug tracking-tight break-keep">
                        RRISD·LISD Algebra 1 진입 &amp; 월반(CBE/EA) 자가 진단 10문항
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed break-keep">
                        계산기 없이 20분 만에 우리 아이의 대수 기초와 문장제 실력을 점검해 보세요. (문제지 + 정답 및 Dr. Young Ryu 원장 코멘트 포함)
                    </p>
                </div>

                <div className="shrink-0">
                    <a
                        href="/downloads/prismmath-algebra1-diagnostic.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 w-full md:w-auto px-6 py-3.5 rounded-lg bg-accent text-primary text-sm font-bold shadow-sm hover:brightness-95 hover:shadow-md transition-all group"
                    >
                        <Download className="w-4 h-4 text-primary group-hover:translate-y-0.5 transition-transform shrink-0" />
                        <span>진단 PDF 무료 다운로드</span>
                    </a>
                </div>
            </div>
        </aside>
    );
}
