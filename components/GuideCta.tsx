import Link from 'next/link';
import { ArrowRight, MessageSquareText } from 'lucide-react';

interface GuideCtaProps {
    title?: string;
    description?: string;
}

const DEFAULT_TITLE =
    '우리 아이의 미국 학군 수학 배치나 귀국 대비 진도 갭(Gap)이 궁금하신가요? Dr. Young Ryu와 1:1로 진단해 보세요.';
const DEFAULT_DESCRIPTION =
    'RRISD · LISD 수학 트랙 배치, CBE 월반 준비, 귀국 대비 커리큘럼까지 한국어로 편하게 상담받으실 수 있습니다.';

export default function GuideCta({
    title = DEFAULT_TITLE,
    description = DEFAULT_DESCRIPTION,
}: GuideCtaProps) {
    return (
        <aside className="mt-16 rounded-2xl bg-slate-50 border border-slate-200/90 p-7 sm:p-9 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2.5 max-w-xl">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-accent-text">
                        <MessageSquareText className="w-3.5 h-3.5" />
                        <span>1:1 Academic Diagnosis</span>
                    </div>
                    <p className="text-base sm:text-lg font-semibold text-primary leading-relaxed break-keep">
                        {title}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed break-keep">
                        {description}
                    </p>
                </div>

                <div className="shrink-0">
                    <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-full bg-primary text-white text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm group"
                    >
                        <span>무료 진단 상담 신청하기</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                </div>
            </div>
        </aside>
    );
}
