'use client';

import { useMemo, useState } from 'react';
import { AlertTriangle, BookOpenCheck, Search, X } from 'lucide-react';

type GlossaryCategoryId =
    | 'Pre-Algebra'
    | 'Algebra 1 & 2'
    | 'Geometry'
    | 'Precalculus & AP Calc'
    | 'Word Problems';

type FilterCategory = '전체' | GlossaryCategoryId;

interface GlossaryTerm {
    english: string;
    korean: string;
    note: string;
}

interface GlossarySection {
    id: GlossaryCategoryId;
    heading: string;
    subtitle?: string;
    columns: [string, string, string];
    terms: GlossaryTerm[];
}

const FILTER_CATEGORIES: readonly FilterCategory[] = [
    '전체',
    'Pre-Algebra',
    'Algebra 1 & 2',
    'Geometry',
    'Precalculus & AP Calc',
    'Word Problems',
] as const;

const GLOSSARY_SECTIONS: GlossarySection[] = [
    {
        id: 'Pre-Algebra',
        heading: '1. 수와 연산 (Pre-Algebra & Number Sense)',
        columns: ['English Term', '한국어 뜻', '핵심 예문 / 참고'],
        terms: [
            { english: 'Integer', korean: '정수', note: '..., -2, -1, 0, 1, 2, ...' },
            { english: 'Whole Number', korean: '0과 자연수', note: '0, 1, 2, 3, ... (음수 제외)' },
            {
                english: 'Rational / Irrational Number',
                korean: '유리수 / 무리수',
                note: '분수로 표현 가능(1/2) vs 불가능(√2, π)',
            },
            {
                english: 'Prime / Composite Number',
                korean: '소수 / 합성수',
                note: '2, 3, 5, 7 vs 4, 6, 8, 9',
            },
            {
                english: 'Factor / Multiple',
                korean: '약수(인수) / 배수',
                note: '12의 factors: 1, 2, 3, 4, 6, 12',
            },
            {
                english: 'GCF (Greatest Common Factor)',
                korean: '최대공약수',
                note: 'GCF(12, 18) = 6',
            },
            {
                english: 'LCM (Least Common Multiple)',
                korean: '최소공배수',
                note: 'LCM(12, 18) = 36',
            },
            {
                english: 'Numerator / Denominator',
                korean: '분자 / 분모',
                note: 'numerator / denominator',
            },
            { english: 'Reciprocal', korean: '역수', note: '2/3의 reciprocal은 3/2' },
            { english: 'Absolute Value', korean: '절댓값', note: '|-5| = 5' },
            {
                english: 'Exponent / Power',
                korean: '지수 / 거듭제곱',
                note: '2³에서 3이 exponent, 2가 base(밑)',
            },
            {
                english: 'Square Root / Radical',
                korean: '제곱근 / 근호(√)',
                note: 'Simplify the radical (근호를 간단히 하라)',
            },
            { english: 'Ratio / Proportion', korean: '비 / 비례식', note: 'a/b = c/d' },
        ],
    },
    {
        id: 'Algebra 1 & 2',
        heading: '2. 대수학 (Algebra 1 & 2)',
        columns: ['English Term', '한국어 뜻', '핵심 예문 / 참고'],
        terms: [
            {
                english: 'Variable / Constant',
                korean: '변수 / 상수',
                note: '3x + 5에서 x는 variable, 5는 constant',
            },
            { english: 'Coefficient', korean: '계수', note: '3x²에서 3이 coefficient' },
            {
                english: 'Like Terms',
                korean: '동류항',
                note: 'Combine like terms (동류항끼리 정리하라)',
            },
            {
                english: 'Equation / Inequality',
                korean: '방정식 / 부등식',
                note: '= vs <, >, ≤, ≥',
            },
            {
                english: 'Linear / Quadratic Equation',
                korean: '일차방정식 / 이차방정식',
                note: 'y = mx + b / ax² + bx + c = 0',
            },
            {
                english: 'Slope / Intercept',
                korean: '기울기 / 절편',
                note: 'x-intercept(x절편), y-intercept(y절편)',
            },
            {
                english: 'Slope-Intercept Form',
                korean: '기울기-절편 형태',
                note: 'y = mx + b',
            },
            {
                english: 'System of Equations',
                korean: '연립방정식',
                note: 'Substitution(대입법) / Elimination(가감법)',
            },
            {
                english: 'Polynomial / Monomial',
                korean: '다항식 / 단항식',
                note: 'Degree of a polynomial (다항식의 차수)',
            },
            {
                english: 'Factoring',
                korean: '인수분해',
                note: 'Factor completely (완전히 인수분해하라)',
            },
            {
                english: 'Quadratic Formula',
                korean: '근의 공식',
                note: 'x = (-b ± √(b² - 4ac)) / 2a',
            },
            { english: 'Discriminant', korean: '판별식', note: 'b² - 4ac' },
            {
                english: 'Domain / Range',
                korean: '정의역 / 치역',
                note: '입력값(x)의 범위 vs 출력값(y)의 범위',
            },
            {
                english: 'Function / Inverse Function',
                korean: '함수 / 역함수',
                note: 'f(x) / f⁻¹(x)',
            },
            {
                english: 'Asymptote',
                korean: '점근선',
                note: 'Vertical(수직), Horizontal(수평) asymptote',
            },
            {
                english: 'Logarithm (Log)',
                korean: '로그',
                note: 'log_b(x) = y ⇔ b^y = x',
            },
        ],
    },
    {
        id: 'Geometry',
        heading: '3. 기하학 (Geometry)',
        subtitle:
            '미국 Geometry는 한국 중등 도형보다 증명(Proof)과 용어 암기 비중이 훨씬 높습니다.',
        columns: ['English Term', '한국어 뜻', '핵심 예문 / 참고'],
        terms: [
            {
                english: 'Congruent (≅)',
                korean: '합동',
                note: '모양과 크기가 완전히 같음 (SSS, SAS, ASA)',
            },
            {
                english: 'Similar (~)',
                korean: '닮음',
                note: '모양은 같고 크기 비율이 일정함 (AA, SAS, SSS)',
            },
            {
                english: 'Parallel (∥) / Perpendicular (⊥)',
                korean: '평행 / 수직',
                note: '기울기가 같음 vs 기울기의 곱이 -1',
            },
            {
                english: 'Acute / Obtuse / Right Angle',
                korean: '예각 / 둔각 / 직각',
                note: '<90° / >90° / =90°',
            },
            {
                english: 'Complementary Angles',
                korean: '여각 (합이 90°)',
                note: '두 각을 더해 90°',
            },
            {
                english: 'Supplementary Angles',
                korean: '보각 (합이 180°)',
                note: '두 각을 더해 180° (일직선)',
            },
            { english: 'Vertical Angles', korean: '맞꼭지각', note: '크기가 항상 같음' },
            {
                english: 'Corresponding / Alternate Interior Angles',
                korean: '동위각 / 엇각',
                note: '평행선 성질 증명 단골 용어',
            },
            {
                english: 'Bisector',
                korean: '이등분선',
                note: 'Angle bisector(각의 이등분선), Perpendicular bisector(수직이등분선)',
            },
            {
                english: 'Hypotenuse / Leg',
                korean: '빗변 / 직각을 낀 변',
                note: '직각삼각형(Right triangle)의 구성 요소',
            },
            {
                english: 'Isosceles / Equilateral Triangle',
                korean: '이등변삼각형 / 정삼각형',
                note: 'Scalene triangle은 부등변삼각형',
            },
            {
                english: 'Quadrilateral / Parallelogram',
                korean: '사각형 / 평행사변형',
                note: 'Trapezoid(사다리꼴), Rhombus(마름모)',
            },
            {
                english: 'Perimeter / Circumference',
                korean: '둘레 / 원주(원의 둘레)',
                note: 'C = 2πr',
            },
            {
                english: 'Radius / Diameter / Chord',
                korean: '반지름 / 지름 / 현',
                note: 'Tangent(접선), Secant(할선), Arc(호)',
            },
            {
                english: 'Surface Area / Volume',
                korean: '겉넓이 / 부피',
                note: '입체도형(Prism, Cylinder, Cone, Sphere)',
            },
        ],
    },
    {
        id: 'Precalculus & AP Calc',
        heading: '4. 프리캘큘러스 & 미적분 (Precalculus & AP Calculus)',
        columns: ['English Term', '한국어 뜻', '핵심 예문 / 참고'],
        terms: [
            {
                english: 'Trigonometry (Trig)',
                korean: '삼각법',
                note: 'Sine, Cosine, Tangent (sin, cos, tan)',
            },
            {
                english: 'Radian / Unit Circle',
                korean: '라디안(호도법) / 단위원',
                note: 'π rad = 180°',
            },
            {
                english: 'Amplitude / Period',
                korean: '진폭 / 주기',
                note: '삼각함수 그래프의 핵심 요소',
            },
            {
                english: 'Sequence / Series',
                korean: '수열 / 급수',
                note: 'Arithmetic(등차), Geometric(등비)',
            },
            { english: 'Limit', korean: '극한', note: 'lim(x→c) f(x)' },
            {
                english: 'Continuity / Discontinuity',
                korean: '연속성 / 불연속',
                note: 'Removable discontinuity (제거 가능 불연속/구멍)',
            },
            {
                english: 'Derivative / Differentiation',
                korean: '도함수(미분계수) / 미분',
                note: 'Instantaneous rate of change (순간변화율)',
            },
            {
                english: 'Integral / Integration',
                korean: '적분',
                note: 'Definite(정적분) / Indefinite(부정적분)',
            },
            {
                english: 'Concave Up / Concave Down',
                korean: '아래로 볼록 / 위로 볼록',
                note: 'Inflection point (변곡점)',
            },
        ],
    },
    {
        id: 'Word Problems',
        heading: '5. 서술형(Word Problems) 필수 표현',
        subtitle:
            '단어를 아는데도 식을 잘못 세우는 가장 큰 이유는 영어 어순과 부등호 표현 때문입니다.',
        columns: ['English Phrase', '수학 식 / 의미', '주의할 점'],
        terms: [
            {
                english: '5 less than x',
                korean: 'x - 5',
                note: '5 - x가 아님! 순서가 반대로 감',
            },
            { english: 'At least 10', korean: '≥ 10', note: '"최소 10" (10 포함)' },
            { english: 'At most 10', korean: '≤ 10', note: '"최대 10" (10 포함)' },
            { english: 'No more than 10', korean: '≤ 10', note: '10 이하' },
            { english: 'No less than 10', korean: '≥ 10', note: '10 이상' },
            {
                english: 'Solve for y in terms of x',
                korean: 'y를 x에 관한 식으로 정리하라',
                note: '최종 답 형태: y = ...',
            },
            {
                english: 'Consecutive integers',
                korean: '연속하는 정수',
                note: 'n, n+1, n+2',
            },
        ],
    },
];

const CONFUSING_TERMS = [
    {
        title: '5 less than x vs. 5 is less than x',
        body: (
            <>
                <em className="italic text-slate-600">5 less than x</em>는 식(
                <span className="font-mono font-semibold text-[#07223F]">x - 5</span>)이고,{' '}
                <em className="italic text-slate-600">5 is less than x</em>는 부등식(
                <span className="font-mono font-semibold text-[#07223F]">5 &lt; x</span>)입니다. 동사{' '}
                <em className="italic text-slate-600">is</em> 유무를 반드시 확인해야 합니다.
            </>
        ),
    },
    {
        title: 'Factor(약수/인수) vs. Multiple(배수)',
        body: (
            <>
                한국어로는 구분이 쉬운데 영어로 빠르게 읽다 보면 반대로 적용하는 실수가 매우 잦습니다.{' '}
                <strong className="font-bold text-[#07223F]">Factor</strong>는 원래 수보다 작거나 같고,{' '}
                <strong className="font-bold text-[#07223F]">Multiple</strong>은 크거나 같습니다.
            </>
        ),
    },
    {
        title: 'Complementary(90°) vs. Supplementary(180°)',
        body: (
            <>
                알파벳 순서로 <strong className="font-bold text-[#07223F]">C(90°)</strong>가{' '}
                <strong className="font-bold text-[#07223F]">S(180°)</strong>보다 먼저 온다고 외우면
                절대 헷갈리지 않습니다.
            </>
        ),
    },
    {
        title: 'Rational(유리수) vs. Irrational(무리수)',
        body: (
            <>
                Rational은 &lsquo;이성적인&rsquo;이 아니라{' '}
                <strong className="font-bold text-[#07223F]">Ratio(비율, 분수)</strong>에서 온
                말입니다. 분수로 쓸 수 있으면 Rational입니다.
            </>
        ),
    },
];

function formatMathNotation(text: string) {
    if (text === 'log_b(x) = y ⇔ b^y = x') {
        return (
            <span>
                log<sub className="text-[0.75em]">b</sub>(x) = y ⇔ b
                <sup className="text-[0.75em]">y</sup> = x
            </span>
        );
    }
    return text;
}

const TOTAL_TERM_COUNT = GLOSSARY_SECTIONS.reduce(
    (sum, section) => sum + section.terms.length,
    0
);

export default function MathTermsGlossary() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<FilterCategory>('전체');

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredSections = useMemo(() => {
        return GLOSSARY_SECTIONS.filter(
            (section) => activeCategory === '전체' || section.id === activeCategory
        )
            .map((section) => {
                if (!normalizedQuery) return section;
                const matchedTerms = section.terms.filter(
                    (term) =>
                        term.english.toLowerCase().includes(normalizedQuery) ||
                        term.korean.toLowerCase().includes(normalizedQuery) ||
                        term.note.toLowerCase().includes(normalizedQuery)
                );
                return { ...section, terms: matchedTerms };
            })
            .filter((section) => section.terms.length > 0);
    }, [activeCategory, normalizedQuery]);

    const visibleTermCount = filteredSections.reduce(
        (sum, section) => sum + section.terms.length,
        0
    );

    return (
        <div className="space-y-12">
            {/* Quick Search & Category Filter Bar */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-4">
                <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                        <BookOpenCheck className="w-4 h-4 shrink-0" />
                        <span>빠른 용어 검색 &amp; 분야별 필터</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">
                        총 <strong className="text-[#07223F]">{visibleTermCount}</strong> /{' '}
                        {TOTAL_TERM_COUNT}개 용어
                    </span>
                </div>

                {/* Search Input */}
                <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="영어 또는 한국어 용어 검색 (예: integer, 합동, 기울기)..."
                        aria-label="영어 또는 한국어 수학 용어 검색"
                        className="w-full rounded-xl bg-white border border-slate-200 pl-11 pr-10 py-3 text-sm sm:text-[15px] text-[#07223F] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#63DDF4] focus:border-[#0284C7] transition-all"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="검색어 지우기"
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-[#07223F] hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Category Filter Pills */}
                <div
                    role="tablist"
                    aria-label="수학 용어 카테고리 필터"
                    className="flex flex-wrap items-center gap-2"
                >
                    {FILTER_CATEGORIES.map((category) => {
                        const isActive = activeCategory === category;
                        const count =
                            category === '전체'
                                ? TOTAL_TERM_COUNT
                                : GLOSSARY_SECTIONS.find((s) => s.id === category)?.terms.length ??
                                  0;

                        return (
                            <button
                                key={category}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveCategory(category)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                                    isActive
                                        ? 'bg-[#07223F] text-white border-[#07223F] shadow-2xs'
                                        : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-[#07223F]'
                                }`}
                            >
                                <span>{category}</span>
                                <span
                                    className={`text-[11px] px-1.5 py-0.5 rounded-full leading-none ${
                                        isActive
                                            ? 'bg-white/15 text-[#63DDF4]'
                                            : 'bg-slate-100 text-slate-500'
                                    }`}
                                >
                                    {count}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Glossary Sections */}
            {filteredSections.length > 0 ? (
                <div className="space-y-12">
                    {filteredSections.map((section) => (
                        <section key={section.id} className="space-y-4">
                            <div className="space-y-2">
                                <h2 className="text-xl sm:text-2xl font-bold text-[#07223F] leading-snug tracking-tight break-keep flex items-start gap-3">
                                    <span className="w-1.5 h-6 sm:h-7 rounded-full bg-[#63DDF4] shrink-0 mt-1" />
                                    <span>{section.heading}</span>
                                </h2>
                                {section.subtitle && (
                                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed break-keep pl-4">
                                        {section.subtitle}
                                    </p>
                                )}
                            </div>

                            {/* Desktop & Tablet Styled Table */}
                            <div className="hidden sm:block overflow-hidden rounded-xl border border-slate-200 shadow-2xs">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="bg-[#07223F] text-white">
                                                {section.columns.map((col, cIdx) => (
                                                    <th
                                                        key={col}
                                                        className={`py-3.5 px-4 text-xs sm:text-sm font-bold tracking-tight border-r border-white/10 last:border-r-0 ${
                                                            cIdx === 0
                                                                ? 'w-[34%]'
                                                                : cIdx === 1
                                                                  ? 'w-[28%]'
                                                                  : 'w-[38%]'
                                                        }`}
                                                    >
                                                        {col}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-200 bg-white">
                                            {section.terms.map((term) => (
                                                <tr
                                                    key={term.english}
                                                    className="odd:bg-white even:bg-slate-50/70 hover:bg-sky-50/50 transition-colors"
                                                >
                                                    <td className="py-3.5 px-4 text-sm font-bold text-[#07223F] align-top border-r border-slate-100 break-words">
                                                        {term.english}
                                                    </td>
                                                    <td className="py-3.5 px-4 text-sm font-semibold text-slate-800 align-top border-r border-slate-100 break-keep">
                                                        {term.korean}
                                                    </td>
                                                    <td className="py-3.5 px-4 text-sm text-slate-600 align-top leading-relaxed break-keep">
                                                        {formatMathNotation(term.note)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Mobile Stacked Cards */}
                            <div className="sm:hidden space-y-2.5">
                                {section.terms.map((term) => (
                                    <div
                                        key={term.english}
                                        className="rounded-xl bg-white border border-slate-200/90 p-4 shadow-2xs space-y-1.5"
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <span className="text-sm font-bold text-[#07223F] leading-snug">
                                                {term.english}
                                            </span>
                                            <span className="text-xs font-bold text-[#0284C7] bg-sky-50 border border-sky-100 px-2 py-0.5 rounded-md shrink-0">
                                                {term.korean}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-600 leading-relaxed break-keep">
                                            {formatMathNotation(term.note)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-10 text-center space-y-3">
                    <p className="text-base font-bold text-[#07223F] break-keep">
                        &lsquo;{searchQuery}&rsquo;에 해당하는 수학 용어를 찾지 못했습니다.
                    </p>
                    <p className="text-sm text-slate-600 break-keep">
                        철자를 확인하거나 카테고리를 &lsquo;전체&rsquo;로 전환해 다시 검색해 보세요.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setSearchQuery('');
                            setActiveCategory('전체');
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#07223F] text-white text-xs font-bold hover:bg-blue-800 transition-colors cursor-pointer"
                    >
                        검색 초기화
                    </button>
                </div>
            )}

            {/* Distinct Highlight Callout: Top 4 Confusing Terms */}
            <section className="rounded-2xl bg-gradient-to-br from-sky-50/90 via-blue-50/60 to-white border border-sky-200/90 border-l-4 border-l-[#07223F] p-6 sm:p-8 shadow-xs space-y-5">
                <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-sky-200 text-[#0284C7] text-[11px] font-bold uppercase tracking-wider">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>Top 4 Confusing Terms</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#07223F] leading-snug tracking-tight break-keep">
                        한국 학생들이 가장 자주 헷갈리는 함정 용어 Top 4
                    </h2>
                </div>

                <ol className="space-y-3.5">
                    {CONFUSING_TERMS.map((item, idx) => (
                        <li
                            key={item.title}
                            className="flex items-start gap-3.5 rounded-xl bg-white/95 border border-slate-200/80 p-4 sm:p-5 shadow-2xs"
                        >
                            <span className="w-7 h-7 rounded-lg bg-[#07223F] text-[#63DDF4] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {idx + 1}
                            </span>
                            <div className="space-y-1 text-sm sm:text-[15px] text-slate-700 leading-[1.8] break-keep">
                                <div className="font-bold text-[#07223F]">{item.title}</div>
                                <p>{item.body}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        </div>
    );
}
