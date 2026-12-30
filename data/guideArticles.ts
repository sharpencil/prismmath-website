export type GuideCategory =
    | '학군/수학 트랙'
    | '진도 비교'
    | '귀국 대비'
    | '미국 입시'
    | '경시대회';

export const GUIDE_CATEGORIES: readonly GuideCategory[] = [
    '학군/수학 트랙',
    '진도 비교',
    '귀국 대비',
    '미국 입시',
    '경시대회',
] as const;

export interface GuideTable {
    headers: string[];
    rows: string[][];
    caption?: string;
    note?: string;
}

export interface GuideCallout {
    title?: string;
    content: string;
}

export interface GuideSubBlock {
    title: string;
    body: string;
}

export interface GuideStageGroup {
    title: string;
    items: string[];
}

export interface GuideNestedBullet {
    text: string;
    subItems?: string[];
}

export interface GuideFaqItem {
    question: string;
    answer: string;
}

export interface GuideSection {
    heading: string;
    body: string[];
    bullets?: string[];
    nestedBullets?: GuideNestedBullet[];
    checklist?: string[];
    stages?: GuideStageGroup[];
    faqs?: GuideFaqItem[];
    subBlock?: GuideSubBlock;
    table?: GuideTable;
    callout?: GuideCallout;
    variant?: 'default' | 'calloutCard' | 'checklistCard';
    showDiagnosticPdf?: boolean;
    showMidCta?: boolean;
}

export interface GuideCtaContent {
    eyebrow?: string;
    title: string;
    description: string;
    buttonText?: string;
    secondaryButton?: {
        text: string;
        href: string;
    };
    showResourceLinks?: boolean;
    prominent?: boolean;
}

export interface GuideArticle {
    slug: string;
    category: GuideCategory;
    tag?: string;
    title: string;
    seoTitle?: string;
    seoDescription?: string;
    summary: string;
    introParagraphs?: string[];
    publishedAt: string;
    readTime: string;
    sections: GuideSection[];
    cta?: GuideCtaContent;
    relatedSlugs?: string[];
}

export const guideArticles: GuideArticle[] = [
    {
        slug: 'austin-math-tracks',
        category: '학군/수학 트랙',
        title: '오스틴 북부 학군(RRISD · LISD) 수학 트랙 완벽 해부',
        summary:
            '라운드락 학군(Westwood·McNeil)과 리앤더 학군(Vandegrift) 진학을 앞둔 가정을 위해 오스틴 중학교 수학 반배치(Accelerated·TAG)부터 수학 월반 시험(CBE/EA) 전략까지 핵심만 정리했습니다.',
        publishedAt: '2026-12-20',
        readTime: '6분',
        sections: [
            {
                heading: '1. 오스틴 북부 학군, 왜 6학년 배치가 고교 4년을 좌우할까?',
                body: [
                    '오스틴 북서부 및 테일러 인근 주재원 가정들이 가장 많이 선호하는 **라운드락 학군**(Round Rock ISD / RRISD: Spicewood Elem → Canyon Vista MS → Westwood HS / Pearson Ranch MS → McNeil HS)과 **리앤더 학군**(Leander ISD / LISD: Vandegrift HS 학군)은 중학교 입학 시점부터 **오스틴 중학교 수학 반배치** 트랙이 세분화됩니다.',
                    '한국과 달리 미국 공립학군은 학년과 무관하게 "어떤 선수 과목(Prerequisite)을 이수했는가"에 따라 고등학교 AP Calculus BC, AP Statistics, 심지어 대학 수준 Multivariable Calculus 수강 가능 여부가 결정됩니다.',
                ],
                callout: {
                    title: '핵심 체크포인트',
                    content:
                        '11학년 전에 AP Calculus AB/BC를 안정적으로 진입하려면 중학교 8학년까지 Algebra 1(이상적으로는 Geometry까지)을 완료하는 것이 라운드락 학군(RRISD)·리앤더 학군(LISD) 상위권 학생들의 표준 로드맵입니다.',
                },
            },
            {
                heading: '2. 라운드락 학군(RRISD) · 리앤더 학군(LISD) 중등~고등 수학 트랙 한눈에 보기',
                body: [
                    '학군마다 명칭은 조금씩 다르지만(Advanced, Accelerated, Compacted 등) 실제 진도 구조는 크게 일반(On-Level), 1년 선행(Advanced/Accelerated), 2년 선행(Double-Accelerated / 수학 월반 시험 활용)의 세 가지 흐름으로 나뉩니다.',
                ],
                table: {
                    caption: 'RRISD · LISD 기준 대표적인 수학 트랙 경로 비교',
                    headers: ['학년', '일반 트랙 (On-Level)', '1년 선행 (Accelerated)', '2년 선행 (최상위 STEM)'],
                    rows: [
                        ['6학년', 'Math 6', 'Advanced Math 6 (6+7 일부)', 'Math 7/8 압축 (CBE 활용)'],
                        ['7학년', 'Math 7', 'Advanced Math 7 (Pre-Algebra)', 'Algebra 1 (고교 학점)'],
                        ['8학년', 'Math 8 (Pre-Algebra)', 'Algebra 1 (고교 학점)', 'Geometry Honors'],
                        ['9학년', 'Algebra 1', 'Geometry Honors', 'Algebra 2 Honors'],
                        ['10학년', 'Geometry', 'Algebra 2 Honors', 'Precalculus Honors'],
                        ['11학년', 'Algebra 2', 'Precalculus Honors', 'AP Calculus BC / AB'],
                        ['12학년', 'Precalculus / Stats', 'AP Calculus AB / BC', 'Multivariable Calc / AP Stats'],
                    ],
                },
                showDiagnosticPdf: true,
            },
            {
                heading: '3. 전입생이 가장 많이 놓치는 변수: 수학 월반 시험 CBE(Credit-by-Exam)',
                body: [
                    '한국에서 오스틴으로 중도에 전입한 초등 고학년~중학생의 경우, 실제 수학 실력은 충분함에도 미국 학교 성적 기록이 없어 On-Level 반에 배치되는 사례가 매우 많습니다.',
                    '이때 활용할 수 있는 공식 제도가 바로 교육청 주관 **수학 월반 시험(Credit-by-Exam / CBE, 리앤더 학군 EA)**입니다. 보통 80점 이상(학군·과목에 따라 무이수 시험 기준 80% 또는 90% 기준 적용)을 통과하면 해당 학년 수학을 건너뛰고 상위 트랙으로 진입할 수 있습니다.',
                ],
                bullets: [
                    '시험 일정: 라운드락 학군(RRISD)·리앤더 학군(LISD) 모두 연 2~4회(주로 여름·가을·봄) 정기 신청 기간을 운영하므로 최소 2~3개월 전 카운슬러 확인이 필수입니다.',
                    '출제 범위: 텍사스 주 교육과정(TEKS) 기반이며, 한국 교과에서는 다루지 않는 금융 수학(Personal Financial Literacy), 박스플롯(Box Plot), 통계적 표본 추출 용어 등이 포함되어 있어 사전 대비가 필요합니다.',
                    '고교 학점 과목 주의: Algebra 1이나 Geometry처럼 고등학교 GPA에 반영되는 과목은 단순 통과보다 "탄탄한 개념 완성 후 90% 이상 고득점"을 목표로 준비해야 이후 Honors 내신에서 흔들리지 않습니다.',
                ],
                callout: {
                    title: 'Dr. Ryu의 조언',
                    content:
                        '무조건 빠른 월반이 정답은 아닙니다. 특히 Westwood나 Vandegrift 고교의 Honors Algebra 2와 Precalculus는 시험 난이도와 증명 요구 수준이 매우 높기 때문에, 속도(Acceleration)보다 대수적 구조 이해(Conceptual Depth)가 먼저 점검되어야 합니다.',
                },
            },
            {
                heading: '4. 자주 묻는 질문 (FAQ): 오스틴 중학교 수학 반배치 & 수학 월반 시험',
                body: [],
                faqs: [
                    {
                        question: '오스틴 중학교 수학 반배치(6학년)는 라운드락 학군과 리앤더 학군이 어떻게 다른가요?',
                        answer: '**라운드락 학군(RRISD)**은 On-Level, Accel 1(1년 선행), TAG Accel 2(2년 선행) 체계로 운영되며 초등 5학년 TAG 이수 여부와 학군 배치 기준을 반영합니다. **리앤더 학군(LISD)**은 Math 5/6~7/8 압축 과정을 중심으로 Pathway 1(표준), Pathway 2(1년 선행), Pathway 3(2년 선행)으로 구분되며 STAAR·MAP 성적과 6학년 진입 전 배치고사를 활용합니다.',
                    },
                    {
                        question: '한국에서 중도에 전입했는데, 수학 월반 시험(CBE/EA)은 언제 신청해야 하나요?',
                        answer: '**수학 월반 시험**은 라운드락 학군에서 CBE(Credit-by-Exam), 리앤더 학군에서 EA(Exam for Acceleration)로 불리며 학기 시작 전 지정된 신청 기간에만 접수할 수 있습니다. 특히 리앤더 학군은 신청 마감(통상 5월 초)이 빠르므로, 전입이 확정되는 즉시 배정 중학교 카운슬러에게 응시 일정을 확인하시는 것이 안전합니다.',
                    },
                    {
                        question: '7학년 Algebra 1(2년 선행)과 8학년 Algebra 1(1년 선행) 중 어떤 트랙이 더 유리할까요?',
                        answer: '8학년에 Algebra 1을 시작하는 1년 선행만으로도 12학년에 AP Calculus AB/BC까지 충분히 이수할 수 있습니다. 7학년 Algebra 1(2년 선행)은 분수·음수 연산, 다단계 일차방정식, 함수 개념을 스스로 설명할 수 있을 만큼 기초가 탄탄한 학생에게 권장되며, 위 트랙 표 아래의 **Algebra 1 무료 자가 진단 PDF**로 먼저 준비도를 확인해 보실 수 있습니다.',
                    },
                ],
            },
        ],
        relatedSlugs: [
            'dsat-math-strategy',
            'lisd-rrisd-middle-school-math-track',
            'lisd-math-pathways',
        ],
    },
    {
        slug: 'korea-vs-us-math',
        category: '진도 비교',
        title: '한국 vs 미국 수학 커리큘럼 한눈에 비교하기 (초등~고등)',
        seoTitle: '미국 수학 교육과정 완벽 가이드 (한국 vs 미국 수학 비교) | PRISMMath',
        seoDescription:
            '오스틴(라운드락 ISD, 리앤더 ISD) 학부모를 위한 한국 vs 미국 수학 교육과정 비교, 미국 수학 월반 시험(CBE), Algebra 1 및 AMC 8 준비 가이드.',
        summary:
            '오스틴(라운드락 ISD 수학 · 리앤더 ISD 수학) 학부모님을 위해 한국(2022 개정)과 미국(TEKS·AP) 수학 교육과정의 핵심 차이를 초등·중등·고등 단계별로 비교했습니다. 미국 수학 월반 시험 (CBE), 미국 Algebra 1 준비, 미국 AMC 8 준비까지 한눈에 확인해 보세요.',
        publishedAt: '2026-12-20',
        readTime: '5분',
        sections: [
            {
                heading: '1. 나선형(Spiral) vs 모듈형(Block): 한국·미국 수학 교육과정의 구조 차이',
                body: [
                    '한국 수학은 중학교 1~3학년 동안 대수·기하·함수·확률통계를 매 학년마다 조금씩 심화하며 반복하는 나선형(Spiral) 구조입니다.',
                    '반면 **라운드락 ISD 수학(RRISD)**과 **리앤더 ISD 수학(LISD)**을 비롯한 미국 중·고등학교 수학은 Algebra 1 → Geometry → Algebra 2 → Precalculus → Calculus처럼 1년 단위로 한 영역을 집중적으로 파고드는 모듈형(Block) 구조를 따릅니다. 오스틴 수학 학원이나 어스틴 수학 과외를 알아보시는 학부모님들께서 전입 직후 "어떤 단원은 너무 쉽고, 어떤 단원은 갑자기 낯선" 이유를 이해하려면 이 구조 차이부터 짚어야 합니다.',
                ],
            },
            {
                heading: '2. 라운드락 ISD · 리앤더 ISD 기준 초등~고등 학년별 진도 매핑표',
                body: [
                    '아래 표는 한국 교육과정과 오스틴 지역 미국 공립학교(라운드락 ISD 수학 · 리앤더 ISD 수학 1년 선행 Accelerated 기준)의 핵심 개념 매핑입니다. **미국 수학 월반 시험 (CBE)**이나 **미국 Algebra 1 준비**를 앞두고 자녀의 현재 학년에서 어느 영역에 공백(Gap)이 생기기 쉬운지 확인해 보세요.',
                ],
                table: {
                    caption: '한국 교과과정 vs 미국(텍사스 TEKS · Honors/AP) 핵심 진도 비교',
                    headers: ['단계', '한국 수학 핵심 영역', '미국 수학 핵심 영역 (Accelerated 기준)', '주요 갭(Gap) 포인트'],
                    rows: [
                        [
                            '초등 (한 4~6 / 미 4~5)',
                            '분수·소수 사칙연산, 비와 비율, 입체도형, 원의 넓이',
                            '정수 연산, 비율·비례식, 기초 좌표평면, 기초 통계(평균·중앙값·사분위수)',
                            '한국은 연산 정확도와 문장제 강점, 미국은 데이터 해석·영문 워드프러블럼 비중 높음',
                        ],
                        [
                            '중등 (한 중1~3 / 미 6~8)',
                            '일차·이차방정식, 연립방정식, 일차·이차함수, 피타고라스·삼각비·원',
                            'Pre-Algebra → Algebra 1 (일차·이차·지수함수 집중 · 2년 선행 시 8학년 Geometry)',
                            '미국 Algebra 1에서 지수함수·다항식 인수분해가 조기 등장; 반대로 평면기하는 Geometry에서 한꺼번에 학습',
                        ],
                        [
                            '고등 (한 고1~3 / 미 9~12)',
                            '공통수학1·2, 대수, 미적분Ⅰ·Ⅱ, 확률과 통계, 기하',
                            'Geometry Honors → Algebra 2 → Precalculus (삼각함수·벡터·극좌표) → AP Calculus AB/BC, AP Stats',
                            '미국 고교는 공학용 계산기(TI-84/Desmos) 활용과 실생활 모델링·서술형 논증(FRQ) 비중이 매우 높음',
                        ],
                    ],
                },
                showMidCta: true,
            },
            {
                heading: '3. 한국 학생들이 미국 Algebra 1 준비 및 고등 심화에서 고전하는 3가지 영역',
                body: [
                    '한국에서 수학 상위권이었던 학생들도 오스틴 명문 학군 Honors 반에 들어가면 첫 학기에 예상치 못한 감점을 겪곤 합니다. 대부분 계산 실력이 아니라 "평가 방식의 차이"에서 비롯됩니다.',
                ],
                bullets: [
                    '기하 증명(Two-Column & Paragraph Proofs): 한국 중등 기하는 각도·길이 계산 비중이 큰 반면, 미국 Geometry Honors는 공리·정리(Postulates & Theorems)를 근거로 단계별 논리 증명을 영어로 서술해야 합니다.',
                    '함수 그래프와 매개변수·극좌표 모델링: Precalculus와 AP Calculus에서는 손계산보다 도함수의 기하학적 의미, 그래프 변화율 해석, 물리·공학 문맥에서의 모델링 해석 능력을 요구합니다.',
                    '수학 용어 및 문장제 독해: 단순 영어 회화 실력과 수학적 어휘(domain, asymptote, rate of change, conditional probability 등)는 별개이므로, 개념을 영문 원어와 논리 구조로 함께 익혀야 합니다.',
                ],
                subBlock: {
                    title: '미국 수학 월반 시험 (CBE) · 미국 AMC 8 준비, 오스틴 수학 학원 선택 기준은?',
                    body: '라운드락 ISD 수학·리앤더 ISD 수학의 상위 트랙(Accelerated / Pathway 3)을 목표로 **미국 수학 월반 시험 (CBE)**과 **미국 Algebra 1 준비**, 그리고 **미국 AMC 8 준비**를 병행할 때는 단순 연산 반복보다 원리 증명과 영문 문장제 해석을 함께 잡아주는 **오스틴 수학 학원** 또는 **어스틴 수학 과외**를 선택하는 것이 중요합니다. 개념의 뿌리를 정확히 다져야 중학교 월반 이후 고교 Algebra 2 Honors와 AP Calculus에서도 흔들리지 않습니다.',
                },
                callout: {
                    title: '가장 이상적인 학습 방향',
                    content:
                        '한국 수학의 강점인 탄탄한 대수 연산력 위에 미국 Honors·AP가 요구하는 "원리 기반 증명(First-Principle Derivation)"과 "그래프·모델링 해석력"을 결합하면, 미국 내신 최상위와 경시대회(AMC 8/10) 모두에서 압도적인 우위를 점할 수 있습니다.',
                },
            },
            {
                heading: '4. 미국 수학 교육과정 자주 묻는 질문 (FAQ)',
                body: [],
                faqs: [
                    {
                        question: '미국 수학 교육과정은 한국과 비교해 진도가 느린 편인가요?',
                        answer: '초등 및 중등 표준(On-Level) 과정은 한국보다 연산 진도가 완만하게 느껴질 수 있습니다. 하지만 오스틴 지역의 **라운드락 학군(RRISD)**과 **리앤더 학군(LISD)**에서는 1~2년 선행 트랙(Accel 1/2 · Pathway 2/3)을 통해 중학교 7~8학년에 Algebra 1과 Geometry를 마치고 고등학교에서 AP Calculus AB/BC·AP Statistics까지 이수하므로, 상위 트랙으로 갈수록 진도 속도와 논증 깊이가 매우 높아집니다.',
                    },
                    {
                        question: '오스틴(RRISD · LISD) 전입 후 미국 수학 교육과정 트랙은 어떻게 배정받나요?',
                        answer: '재학 중에는 STAAR·MAP 성적과 교사 평가로 배치되며, 한국에서 중도 전입하거나 상위 트랙으로 이동할 때는 학군 자체 배치고사 또는 **월반 시험(RRISD CBE · LISD Exam for Acceleration)**을 통해 Algebra 1 등 상위 과목에 진입할 수 있습니다. 학군별 신청 마감(특히 리앤더 학군은 5월 초)이 빠르므로 사전에 준비도를 점검해 두는 것이 안전합니다.',
                    },
                    {
                        question: '한국 수학으로 공부하다 미국 수학 교육과정(Algebra 1 · Geometry)으로 넘어갈 때 가장 먼저 보완할 점은 무엇인가요?',
                        answer: '계산 자체보다 **영문 수학 용어 및 문장제 독해**, 미국 Geometry 특유의 **단계별 연역 증명(Two-Column / Paragraph Proof)**, 그리고 **그래프·함수 모델링(Desmos · TI-84 활용)**을 우선 보완해야 합니다. 한국식 탄탄한 대수 연산력에 원리 중심 증명 훈련을 더하면 Honors와 AP 과정에서도 빠르게 최상위권을 유지할 수 있습니다.',
                    },
                ],
            },
        ],
        cta: {
            title: '우리 아이의 미국 학군 수학 배치, Algebra 1 CBE 월반, AMC 8 준비 방향이 궁금하신가요? Dr. Young Ryu와 1:1로 진단해 보세요.',
            description:
                '라운드락 ISD · 리앤더 ISD 수학 트랙 배치부터 미국 Algebra 1 준비, 귀국 대비 진도 갭(Gap) 점검까지 한국어로 편하게 상담받으실 수 있습니다.',
            showResourceLinks: true,
        },
        relatedSlugs: ['dsat-math-strategy', 'austin-math-tracks'],
    },
    {
        slug: 'return-to-korea-math',
        category: '귀국 대비',
        title: '3~4년 후 한국 귀국 예정 주재원 자녀의 수학 방어선',
        summary:
            '삼성·테일러 및 오스틴 주재원 가정이 3~4년 체류 후 한국으로 복귀할 때, 학년 공백 없이 한국 중·고등 수학에 연착륙하기 위한 현실적인 방어 전략을 안내합니다.',
        publishedAt: '2026-12-20',
        readTime: '6분',
        sections: [
            {
                heading: '1. 귀국 후 가장 흔한 시행착오: "미국에서 A였는데 한국 학원 레벨테스트에서 충격"',
                body: [
                    '오스틴과 테일러 지역 주재원 학부모님들께서 상담 시 가장 많이 걱정하시는 주제입니다. 미국 학교에서 줄곧 95~100점(A)을 받던 학생도, 귀국 후 한국 중·고등 내신, 특목·자사고 대비반, 혹은 3년 특례(재외국민 특별전형) 입시 준비반 시험지를 받아 들면 시간 부족과 문제 유형의 낯섦에 당황하는 경우가 적지 않습니다.',
                    '그 원인은 아이의 머리가 나빠서가 아니라, 미국 공립학교의 표준 진도 속도와 계산 밀도가 한국 입시 수학의 요구 수준과 다르기 때문입니다.',
                ],
                callout: {
                    title: '주재원 가정의 2가지 목표를 동시에 지키는 원칙',
                    content:
                        '체류 기간 동안 미국 학교 GPA(내신)를 최상위로 유지하면서도, 귀국 시점의 한국 학년 진도와 "연산·논리 밀도"가 뒤처지지 않도록 학년별 최소 방어선을 설정해야 합니다.',
                },
            },
            {
                heading: '2. 귀국 시점별 최소 수학 방어선 로드맵',
                body: [
                    '3~4년 뒤 귀국 시 자녀가 한국 학교의 어느 학년으로 편입하게 되는지에 따라, 오스틴 체류 중 반드시 확보해 두어야 할 핵심 마일스톤이 달라집니다.',
                ],
                table: {
                    caption: '귀국 예상 학년별 미국 체류 중 필수 수학 방어선',
                    headers: ['귀국 시 한국 학년', '미국 체류 중 핵심 목표', '한국 복귀 대비 보완 포인트'],
                    rows: [
                        [
                            '초등 5~6학년 귀국',
                            '분수·소수 연산 완성 + 싱가포르 수학(Dimensions 등) 기반 문장제 사고력',
                            '한국 초등 심화(최상위급) 연산 정확도 및 비례식·도형 감각 유지',
                        ],
                        [
                            '중학교 1~2학년 귀국',
                            '미국 Pre-Algebra ~ Algebra 1 완료 (중1~중3 대수 핵심 선행)',
                            '한국 중등 방정식·부등식·일차함수 서술형 및 도형(합동·닮음) 빈틈 보완',
                        ],
                        [
                            '중학교 3학년~고1 귀국',
                            'Algebra 1 · Geometry · Algebra 2까지 구조적 완성',
                            '한국 공통수학(다항식·복소수·이차함수·도형의 방정식) 심화 문제풀이 적응 + 시간 내 연산 훈련',
                        ],
                    ],
                },
            },
            {
                heading: '3. 한국 문제집 "양치기"보다 중요한 3가지 귀국 대비 전략',
                body: [
                    '많은 가정에서 불안감 때문에 한국 개념서와 문제집을 잔뜩 가져와 아이 혼자 풀게 하지만, 원리 이해 없이 기계적으로 문제만 푸는 방식은 미국 학교 공부와 충돌하며 아이의 수학 흥미까지 떨어뜨리기 쉽습니다.',
                ],
                bullets: [
                    '미국 학교 진도와 한국 핵심 단원을 통합 설계하기: 예를 들어 미국에서 Algebra 1을 배울 때, 한국 중3~공통수학1 수준의 인수분해·이차방정식·이차함수 응용까지 한 번에 연결해 깊이를 끌어올리면 이중 부담이 사라집니다.',
                    '계산기 의존도 관리하기: 미국 학교에서는 중등부터 계산기를 허용하는 경우가 많지만, 한국 시험은 100% 손계산과 식 변형 속도를 요구합니다. 주 1회 이상 계산기 없이 대수식 변형과 증명 과정을 끝까지 써 내려가는 훈련이 필수입니다.',
                    '귀국 1년 전 집중 브릿지(Bridge) 플랜 가동: 귀국이 확정되는 1년 전부터는 한국 교육과정의 빈틈 영역(예: 경우의 수·순열과 조합, 원의 성질, 도형의 방정식)을 진단하고 한국어 수학 용어와 킬러 문항 독해에 점진적으로 적응시켜야 합니다.',
                ],
                callout: {
                    title: '이중 언어(Bilingual) 원리 수업의 장점',
                    content:
                        'PRISMMath에서는 영어로 미국 학교 정규 교과와 원리를 완벽히 소화하되, 추상적인 개념과 한국 교과 연계 포인트는 한국어로 정확히 짚어줍니다. 미국 정착과 한국 귀국, 어느 쪽으로 진로가 결정되더라도 흔들리지 않는 "진짜 수학 실력"을 만드는 것이 핵심입니다.',
                },
            },
        ],
    },
    {
        slug: 'lisd-math-pathways',
        category: '학군/수학 트랙',
        tag: '리앤더(LISD) 학군',
        title: '리앤더(LISD) 중·고등 수학 트랙 완벽 가이드: Pathway 2·3, 월반(EA/CBE), 고교 AP·IB 전략',
        summary:
            '시더파크·리앤더·포포인트(Four Points) 지역 학부모님을 위해 LISD만의 독특한 수학 트랙(Math 5/6~7/8) 구조부터 월반 시험(EA) 규정, 그리고 최신 고교 IB 프로그램 통합 변화까지 한눈에 정리했습니다.',
        publishedAt: '2026-12-24',
        readTime: '6분',
        sections: [
            {
                heading: '1. LISD만의 3가지 수학 트랙 (Pathway 1 · 2 · 3) 한눈에 보기',
                body: [
                    '오스틴 인근의 라운드락 학군(RRISD)과 달리, 리앤더 학군(LISD)은 초등 5학년부터 중학교 7학년까지의 수학 과정을 두 학년씩 압축해 연결하는 **Math 5/6 → Math 6/7 → Math 7/8** 체계를 운영합니다. 이름만 봐서는 정확히 어느 학년 진도인지 헷갈리기 쉬워, 중학교 진학 전 전체 로드맵을 미리 파악해 두는 것이 중요합니다.',
                    '특히 2025–26학년도 6학년부터 본격 도입된 **Pathway 3(2년 선행)** 덕분에, 수학적 역량이 충분한 학생들은 별도의 외부 월반 없이도 8학년에 Geometry까지 마칠 수 있는 공식 경로가 열렸습니다.',
                ],
                table: {
                    caption: '리앤더 학군(LISD) Pathway 1 · 2 · 3 학년별 수학 진도 및 진입 기준',
                    headers: ['트랙 구분', '5학년', '6학년', '7학년', '8학년', '주요 진입 기준'],
                    rows: [
                        ['Pathway 1 (표준)', 'Math 5', 'Math 6', 'Math 7', 'Math 8', '학년별 정규 과정'],
                        [
                            'Pathway 2 (1년 선행)',
                            'Math 5/6',
                            'Math 6/7',
                            'Math 7/8',
                            'Algebra 1 Advanced',
                            'STAAR·MAP 상위 40% 자동 배치 (학부모 요청 가능)',
                        ],
                        [
                            'Pathway 3 (2년 선행)',
                            'Math 5/6',
                            'Math 7/8',
                            'Algebra 1 Advanced',
                            'Geometry Advanced',
                            '6학년 진입 전 Math 6/7 배치고사 통과',
                        ],
                    ],
                },
                callout: {
                    title: '중학교에서 듣는 고교 학점(HS Credit) 과목, GPA는 어떻게 될까요?',
                    content:
                        '중학교 7~8학년에 수강하는 Algebra 1 Advanced와 Geometry Advanced는 고등학교 졸업 학점(HS Credit)으로 공식 인정되지만, **고등학교 내신(HS GPA) 산정에는 합산되지 않습니다.** 따라서 중학교 시절에는 단순한 점수 따기보다, 9학년 Algebra 2와 고교 AP 수학에서 흔들리지 않을 대수·기하 원리를 단단히 다지는 데 집중해야 합니다.',
                },
            },
            {
                heading: '2. LISD 월반 시험(Exam for Acceleration / EA) 규정과 현실적인 함정',
                body: [
                    '인근 학군에서 흔히 부르는 CBE(Credit by Exam)를 리앤더 학군에서는 공식적으로 **Exam for Acceleration(EA)**이라고 부릅니다. Pathway 2에서 Pathway 3로 올라가거나 특정 학년 과정을 건너뛰고 싶을 때 활용하는 제도이지만, 아래 3가지 규정을 정확히 확인하셔야 합니다.',
                ],
                bullets: [
                    '엄격한 합격 기준 (각 학기 80점 이상): UT High School 또는 Texas Tech(TTU) 시험을 기준으로 **1학기(A)와 2학기(B) 시험 모두 각각 80점 이상**을 받아야 합니다. 두 학기 평균이 80점을 넘더라도 한 학기가 79점이면 불합격 처리됩니다.',
                    '응시 비용과 재응시 규정: 학군이 지정한 정규 기간 내 첫 응시는 무료입니다. 다만 고교 학점 과목의 경우 불합격 시 카운슬러 승인을 거쳐 최대 2회까지 재응시할 수 있으며, 재응시 비용은 학부모 자비 부담입니다.',
                    '놓치기 쉬운 마감 일정: 통상적으로 월반 시험 신청 마감은 **5월 1일**, 외부 성적 제출 마감은 새 학기 시작 전 **8월 1일**로 매우 빠릅니다. 여름방학에 급하게 준비하기보다 봄 학기부터 일정을 잡아두어야 합니다.',
                ],
                subBlock: {
                    title: '현장에서 자주 보는 월반의 함정',
                    body: '8학년 Geometry Advanced처럼 소수 인원이 듣는 상위 과목은 학생이 배정된 중학교(Canyon Ridge MS, Four Points MS, Cedar Park MS, Stiles MS 등) 캠퍼스에 개설되지 않아, 학부모가 직접 인근 캠퍼스로 픽업해야 하는 경우가 생길 수 있습니다. 또한 80점 턱걸이로 개념을 대충 건너뛴 학생들은 고교 진학 후 Algebra 2에서 급격히 성적이 떨어지는 경우가 많으므로, 월반 전 객관적인 개념 완성도 진단이 필수입니다.',
                },
                showDiagnosticPdf: true,
            },
            {
                heading: '3. 고등학교 진학 후 전략: AP 트랙 vs IB 트랙 (최신 변화 반영)',
                body: [
                    '중학교 8학년까지 Algebra 1 또는 Geometry를 안정적으로 마친 학생들은 Vandegrift HS, Vista Ridge HS, Rouse HS, Cedar Park HS, Leander HS 등 LISD 고등학교에 진학해 본격적인 대학 입시용 수학 로드맵을 밟게 됩니다.',
                ],
                bullets: [
                    'Pathway 2 기준 (8학년 Algebra 1 완료): 9학년 Geometry → 10학년 Algebra 2 → 11학년 Precalculus → 12학년 AP Calculus AB/BC 또는 AP Statistics',
                    'Pathway 3 기준 (8학년 Geometry 완료): 9학년 Algebra 2 → 10학년 Precalculus → 11학년 AP Calculus BC → 12학년 Multivariable Calculus / AP Statistics 등 심화 확장',
                ],
                subBlock: {
                    title: '주목해야 할 LISD 최신 정책 변화: IB 프로그램 통합',
                    body: '그동안 Vandegrift HS와 Leander HS 두 곳에서 운영되던 **IB Diploma 프로그램이 2027년 가을을 기점으로 Leander HS 단일 캠퍼스로 완전 통합**됩니다. Vandegrift HS 등 시더파크·포포인트 지역 고교 진학을 앞둔 가정이라면, 이제 학교 내 IB 수학(AA/AI) 대신 **AP Calculus BC · AP Statistics 중심의 AP 트랙**을 기준으로 중학교 시절부터 선행 속도와 내신 전략을 설계하는 것이 훨씬 현실적입니다.',
                },
            },
            {
                heading: '4. 리앤더·시더파크 학부모들이 자주 묻는 질문과 학습 방향',
                body: [
                    '리앤더(LISD) 중·고교 수학은 계산기(TI-84 등) 활용 비중이 높고, 단순 연산보다 실생활 응용 및 서술형 문제 비중이 큰 편입니다. 문제는 시더파크·리앤더 지역에 이러한 학군 특성을 이해하고 **대수·기하의 본질적인 원리부터 고교 AP까지 체계적으로 잡아줄 수 있는 전문 수학 학원 옵션이 매우 부족**하다는 점입니다.',
                    '이로 인해 초등·중등 저학년 때는 온라인 독학이나 단순 연산 위주의 문제풀이 학원에 의존하다가, Algebra 1과 Algebra 2에 진입하면서 갑자기 개념 구멍이 드러나 당황하는 사례가 적지 않습니다.',
                ],
                callout: {
                    title: '원리 중심 이중 언어(Bilingual) 수업의 힘',
                    content:
                        'PRISMMath에서는 영어로 LISD 정규 교과와 응용 문제를 완벽히 소화하되, 학생들이 막히기 쉬운 추상적 개념과 증명 원리는 한국어로 명확히 짚어줍니다. 단순 공식 암기가 아니라 "왜 이 식이 성립하는가"를 이해하는 진짜 수학 실력을 만들어, 중학교 월반부터 고교 AP Calculus BC까지 흔들리지 않는 기반을 세워드립니다.',
                },
            },
        ],
        cta: {
            title: '우리 아이의 LISD Pathway 배치나 Exam for Acceleration(EA) 준비 여부가 궁금하신가요? Dr. Young Ryu와 1:1로 진단해 보세요.',
            description:
                '리앤더·시더파크에서 차로 15~20분 거리인 Northwest Austin(Spicewood/Westwood 인근)에서 LISD 수학 트랙 배치, 월반 대비, 고교 AP·IB 전략까지 한국어로 편하게 상담받으실 수 있습니다.',
        },
    },
    {
        slug: 'math-competitions-guide',
        category: '경시대회',
        title: '오스틴 초·중등 수학 경시대회(MOEMS · AMC 8/10) 입문 가이드',
        summary:
            '학교 수학을 수월하게 따라가는 학생이라면 언제, 어떤 경시대회부터 시작하는 것이 좋을까요? MOEMS와 AMC 8/10의 출제 성향 차이부터 학년별 교재(Dimensions Math · AoPS) 로드맵, 그리고 경시 준비가 고교 AP 수학에 주는 진짜 이점까지 정리했습니다.',
        publishedAt: '2026-12-24',
        readTime: '6분',
        sections: [
            {
                heading: '1. MOEMS(초등)와 AMC 8/10(중·고등), 무엇이 다를까요?',
                body: [
                    '미국 초·중등 수학 경시대회는 단순히 ‘어려운 계산을 빨리 푸는 시험’이 아닙니다. 학교 교과에서는 다루지 않는 **경우의 수(Counting), 정수론(Number Theory), 논리적 추론**을 통해 낯선 문제를 스스로 돌파하는 힘을 평가합니다. 오스틴 지역 학생들이 가장 많이 도전하는 세 가지 대회의 구조는 다음과 같습니다.',
                ],
                table: {
                    caption: '오스틴 초·중등 주요 수학 경시대회(MOEMS · AMC 8 · AMC 10) 비교',
                    headers: ['대회명', '권장 대상', '문항 수 및 시간', '출제 성향 및 특징'],
                    rows: [
                        [
                            'MOEMS (Div E / Div M)',
                            '초등 4~5학년 (Div E), 중등 6~8학년 (Div M)',
                            '월 1회, 총 5회 (5문항 / 30분)',
                            '단답형 주관식. 11월~3월 매달 치르며, 학교 방과후 클럽(Math Olympiad Club)을 통해 접하는 경우가 많음. 사고력 입문에 최적.',
                        ],
                        [
                            'AMC 8',
                            '8학년 이하 (주로 6~8학년, 심화 초등 5학년)',
                            '25문항 객관식 (40분 / 계산기 금지)',
                            '매년 1월 시행. 미국 공식 중등 경시의 관문. 1~15번은 교과 응용, 16~25번은 창의적 문제 해결력과 시간 배분이 핵심.',
                        ],
                        [
                            'AMC 10',
                            '10학년 이하 (주로 8~10학년)',
                            '25문항 객관식 (75분 / 계산기 금지)',
                            '매년 11월(10A/10B) 시행. 상위권 입상 시 초청 대회인 **AIME** 진출 자격 부여. 대수·기하·조합·정수론의 깊이 있는 통합 사고 요구.',
                        ],
                    ],
                },
                callout: {
                    title: '오스틴 지역 응시 팁 (학교 클럽 vs 외부 응시)',
                    content:
                        'RRISD·LISD 일부 초·중학교는 교내 Math Olympiad(MOEMS)나 AMC 8 클럽을 자체 운영하지만, 학교에 따라 개설되지 않거나 선착순·선발 시험으로 인원을 제한하는 경우가 많습니다. 재학 중인 학교에 시험 일정이 없더라도 지역 테스트 센터나 외부 기관을 통해 AMC 8/10 응시가 가능하므로, 가을 학기 초(9~10월)에 미리 등록 일정을 확인해 두는 것이 안전합니다.',
                },
            },
            {
                heading: '2. 입시 스펙을 넘어, 경시 준비가 학교 심화·AP 수학에 주는 진짜 이점',
                body: [
                    '많은 학부모님이 “꼭 입상하지 못할 거라면 경시대회 준비가 시간 낭비 아닐까?”라고 고민하십니다. 하지만 현장에서 학생들을 지도해 보면, 경시 수학의 진짜 가치는 상장보다 **고교 상위 수학을 버텨내는 문제 해결 체력**에 있습니다.',
                ],
                bullets: [
                    '공식 암기의 한계 돌파: 학교 내신은 배운 유형을 반복 연습하면 A를 받을 수 있지만, 고교 Algebra 2 Honors, Precalculus, AP Calculus BC의 변별력 문항은 처음 보는 조건을 스스로 식으로 세워야 합니다. 경시 훈련을 거친 학생은 낯선 문제를 만나도 당황하지 않고 여러 접근법을 시도합니다.',
                    '계산기 없는 수 감각(Number Sense): MOEMS와 AMC는 모두 계산기 사용이 금지됩니다. 숫자의 구조와 약수·배수, 대칭성을 이용해 계산을 단순화하는 습관이 자연스럽게 길러져 학교 시험에서도 실수가 현저히 줄어듭니다.',
                    '월반(CBE/EA) 및 심화 트랙의 안전장치: RRISD Accelerated나 LISD Pathway 3처럼 빠른 진도를 밟는 학생들에게 경시 수학은 얇게 훑고 지나가기 쉬운 개념에 ‘깊이’를 더해주는 가장 확실한 보완재입니다.',
                ],
            },
            {
                heading: '3. 학년별 추천 시작 시기와 교재(Dimensions Math · AoPS) 가이드',
                body: [
                    '경시 준비는 무조건 일찍 시작하는 것보다 **학교 정규 교과에서 흔들림 없이 A를 유지하고, 수학적 호기심이 살아 있을 때** 단계적으로 진입하는 것이 좋습니다.',
                ],
                stages: [
                    {
                        title: '초등 3~5학년 (사고력 입문기)',
                        items: [
                            '목표: MOEMS Division E 경험, 단순 연산 위주 학습에서 벗어나 시각적 모델링과 논리적 사고력 다지기',
                            '추천 교재: Singapore Dimensions Math (바 모델 기반의 원리·사고력 완성), MOEMS 기출문제집 (Math Olympiad Contest Problems)',
                        ],
                    },
                    {
                        title: '중등 6~7학년 (AMC 8 본격 준비기)',
                        items: [
                            '목표: Pre-Algebra 개념 완성 및 AMC 8 중·상위권(15~20점 이상) 도달',
                            '추천 교재: AoPS Prealgebra, AoPS Introduction to Counting & Probability (중등 과정에서 가장 낯선 경우의 수 영역 보강)',
                        ],
                    },
                    {
                        title: '중등 8학년 ~ 고등 10학년 (AMC 10 & AIME 도전기)',
                        items: [
                            '목표: Algebra 1·Geometry 완료 후 대수·기하·정수론 통합 심화, AMC 10 및 AIME 진출 도전',
                            '추천 교재: AoPS Introduction to Algebra / Geometry / Number Theory, 최근 10개년 AMC 8/10 기출 분석',
                        ],
                    },
                ],
                callout: {
                    title: '심화 교재 독학 시 주의할 점',
                    content:
                        'Singapore Dimensions Math나 AoPS는 최고의 교재이지만, 공식 요약형 문제집이 아니라 학생 스스로 개념을 연결하고 원리를 발견하도록 설계되어 있습니다. 문제당 충분히 고민하는 습관이 잡히지 않은 상태에서 혼자 진도만 빼려다 지쳐 수학 흥미를 잃는 경우도 많으므로, 초반에는 적절한 가이드와 풀이 피드백이 함께 이루어지는 것이 중요합니다.',
                },
            },
            {
                heading: '4. PRISMMath 경시대회 준비반 & Junior Math Lab 안내',
                body: [
                    '경시 수학은 정답을 맞히는 것보다 **“왜 이 접근이 통했는지, 더 우아한 풀이는 없는지”**를 토론하고 정리하는 과정에서 실력이 폭발적으로 늡니다.',
                    'PRISMMath에서는 학년과 준비도에 맞춰 두 가지 심화 트랙을 운영합니다.',
                ],
                bullets: [
                    'Junior Math Lab (초등 고학년 ~ 중등 입문): **Singapore Dimensions Math**를 중심으로 단순 연산 반복에서 벗어나 원리 탐구, 바 모델(Bar Model) 문장제 해석, MOEMS 유형까지 사고력 문제 해결의 즐거움을 키우는 소그룹 랩(Lab) 수업',
                    '경시대회 준비반 (AMC 8 / AMC 10): 정수론·조합·기하·대수 핵심 원리를 체계적으로 정리하고, 기출 변형 문제 풀이와 풀이 과정 첨삭을 통해 실전 감각을 끌어올리는 집중반',
                ],
            },
        ],
        cta: {
            title: '우리 아이가 지금 MOEMS나 AMC 8/10을 시작해도 될 시기인지 궁금하신가요? Dr. Young Ryu와 1:1로 진단해 보세요.',
            description:
                'Northwest Austin(Spicewood/Westwood 인근)에서 학생의 현재 사고력 수준과 학교 트랙을 함께 분석해 가장 무리 없는 심화·경시 로드맵을 설계해 드립니다.',
        },
    },
    {
        slug: 'lisd-rrisd-middle-school-math-track',
        category: '학군/수학 트랙',
        tag: 'RRISD·LISD 중등 트랙',
        title: 'LISD·RRISD 중학교 수학 트랙 완벽 가이드: Advanced, Accel, TAG 무엇이 다를까?',
        seoTitle: '오스틴 중학교 수학 트랙 가이드 (RRISD·LISD): TAG, Accel, Advanced 차이와 선택 시기 | PRISMMath',
        seoDescription:
            '1~2월 수강신청 시즌, RRISD(Accel 1·TAG Accel 2)와 LISD(Pathway 1·2·3) 중학교 수학 트랙 구조, TAG와 Advanced의 차이, 고등학교 AP Calculus 로드맵과 전환 골든타임을 정리합니다.',
        summary:
            '1~2월 수강신청 시즌, RRISD(Accel 1·TAG Accel 2)와 LISD(Pathway 1·2·3) 중학교 수학 트랙 구조, TAG와 Advanced의 차이, 고등학교 AP Calculus 로드맵과 전환 골든타임을 정리합니다.',
        introParagraphs: [
            '매년 1~2월이 되면 오스틴, 시더파크, 라운드락 지역(LISD·RRISD) 학부모님들의 가장 큰 고민은 단연 **다음 학년도 수강신청(Course Selection)**입니다. 특히 중학교(6~8학년) 수학 트랙을 어떻게 선택하느냐에 따라 고등학교 졸업 전 AP Calculus를 들을 수 있을지, 아니면 Precalculus에서 멈출지가 사실상 결정됩니다.',
            '상담을 하다 보면 *"우리 아이가 TAG 반인데 Advanced와 다른가요?"*, *"6학년 때 중학교 과정을 다 끝낸다는데 괜찮을까요?"*처럼 학군별 명칭과 진도 체계를 헷갈려 하시는 경우가 많습니다. 오늘은 **RRISD와 LISD의 실제 공식 트랙 명칭**을 기준으로 3가지 진도 구조를 한눈에 정리하고, 트랙 변경 시 꼭 알아야 할 골든타임을 짚어드립니다.',
        ],
        publishedAt: '2026-12-27',
        readTime: '6분',
        sections: [
            {
                heading: '1. RRISD·LISD 중학교 수학 트랙 한눈에 보기',
                body: [
                    '두 학군 모두 명칭만 다를 뿐, 큰 틀에서는 **"언제 Algebra 1(대수학 1)을 시작하느냐"**에 따라 3가지 트랙으로 나뉩니다.',
                ],
                table: {
                    headers: [
                        '진도 구분',
                        'RRISD 공식 명칭',
                        'LISD 공식 명칭',
                        '6학년',
                        '7학년',
                        '8학년',
                        '고등학교 예상 최종 과정',
                    ],
                    rows: [
                        [
                            '**표준 진도**',
                            'On-Level',
                            'Pathway 1 (On-Level)',
                            'Math 6',
                            'Math 7',
                            'Math 8',
                            '9학년 Algebra 1 → 12학년 **Precalculus / AP Precalculus**',
                        ],
                        [
                            '**1년 선행**',
                            'Accel 1 / TAG Accel 1',
                            'Pathway 2 (Advanced)',
                            'Math 6/7 압축',
                            'Math 7/8 압축',
                            '**Algebra 1**',
                            '9학년 Geometry → 12학년 **AP Calculus AB/BC**',
                        ],
                        [
                            '**2년 선행**',
                            'Accel 2 / TAG Accel 2',
                            'Pathway 3',
                            'Math 7/8 압축',
                            '**Algebra 1**',
                            '**Geometry**',
                            '9학년 Algebra 2 → 11학년 **AP Calculus BC** / 12학년 AP Stats·Multivariable',
                        ],
                    ],
                    note: '*참고: RRISD에서는 초등 5학년 TAG Math에서 이미 6학년 과정을 마치기 때문에, 중학교 진학 시 자연스럽게 6학년에 7·8학년 과정을 끝내는 TAG Accel 2로 배정됩니다. TAG가 아닌 학생도 6학년 수학 월반 시험(CBE/Exam for Acceleration)을 통과하면 동일한 2년 선행 트랙에 합류할 수 있습니다.*',
                },
            },
            {
                heading: '2. 많이 헷갈리는 핵심 개념: TAG vs. Advanced(Accel)',
                variant: 'calloutCard',
                body: ['학부모님들께서 가장 자주 혼동하시는 부분입니다.'],
                nestedBullets: [
                    {
                        text: '**TAG(Talented and Gifted)**는 학군의 **영재 판별 자격**이고, **Accel 1·2(RRISD) / Pathway 2·3(LISD)**는 실제 **수학 진도 트랙**입니다.',
                    },
                    {
                        text: '또한 1년 선행(Accel 1 / Pathway 2)과 2년 선행(Accel 2 / Pathway 3)은 단순히 "어려운 문제를 더 푸는 반"이 아니라 **진도 압축(Compacting)** 반입니다.',
                        subItems: [
                            '**1년 선행:** 중학교 3년 치 과정(6·7·8학년 수학)을 **6~7학년 2년 만에** 끝냅니다.',
                            '**2년 선행:** 6학년 단 1년 만에 중학교 과정을 모두 마무리하고, **7학년에 곧바로 고등학교 과목인 Algebra 1**으로 진입합니다.',
                        ],
                    },
                    {
                        text: '따라서 1년·2년 선행 트랙은 호흡이 매우 빠르며, 학년 초반에 개념 구멍이 생기면 뒤로 갈수록 눈덩이처럼 불어나기 쉽습니다.',
                    },
                ],
            },
            {
                heading: '3. 언제 갈아타야 할까? 트랙 전환 골든타임 3가지',
                body: [],
                stages: [
                    {
                        title: '① On-Level → 1년 선행(Accel 1 / Pathway 2)으로 올리고 싶을 때',
                        items: [
                            '**최적의 시기:** **6학년을 마치고 7학년으로 올라갈 때**가 가장 이상적입니다.',
                            '**주의할 점:** 6학년 On-Level을 듣고 7학년 선행 반으로 바로 점프하면, 선행 반이 6학년 때 이미 끝낸 7학년 일부 단원(비례식 심화, 방정식 기초 등)에 공백이 생깁니다. 반드시 여름방학 동안 **빠진 단원을 채우는 브릿지(Bridge) 학습**을 거쳐야 합니다.',
                            '**7학년 이후라면?** 7학년 On-Level에서 바로 8학년 Algebra 1으로 건너뛰는 것은 8학년 핵심 개념(Pre-Algebra)이 통째로 빠지므로, 여름방학 CBE 준비나 체계적인 보강 없이는 추천하지 않습니다.',
                        ],
                    },
                    {
                        title: '② 선행 트랙에서 On-Level로 내려야 할지 고민될 때',
                        items: [
                            '성적이 B~C대로 떨어졌다고 무조건 내려갈 필요는 없습니다. 먼저 **성적 하락의 원인**을 정확히 구분해야 합니다.',
                            '**단순 계산 실수·어휘 부족(이주 초기 등):** 트랙을 유지하면서 개념 정리와 연습량을 보완하면 충분히 회복됩니다.',
                            '**분수·음수 연산, 일차방정식 원리 자체가 흔들리는 경우:** 무리하게 Algebra 1으로 넘어가면 고등학교 GPA(내신)에 직접 타격을 입습니다. *(주의: 중학교 때 듣는 Algebra 1과 Geometry 성적은 고등학교 성적표에 기록됩니다.)* 이럴 때는 기초를 탄탄히 다지는 편이 장기적으로 훨씬 유리합니다.',
                        ],
                    },
                    {
                        title: '③ 2년 선행(Accel 2 / Pathway 3) 또는 월반(CBE)을 고민할 때',
                        items: [
                            '이공계(STEM) 지망생이라도 **반드시 7학년에 Algebra 1을 들을 필요는 없습니다.** 8학년에 Algebra 1을 시작하는 1년 선행 트랙만으로도 12학년에 AP Calculus BC까지 충분히 마칠 수 있습니다.',
                            '2년 선행은 아이가 현재 학년 수학의 원리를 **스스로 설명할 수 있을 만큼 완벽히 소화**하고 있을 때만 권장합니다. 개념 구멍을 안고 올라간 무리한 월반은 대부분 고등학교 Algebra 2나 Precalculus에서 급격한 성적 하락으로 돌아옵니다.',
                        ],
                    },
                ],
            },
            {
                heading: '4. 수강신청 전, 학부모님이 확인해야 할 3가지 체크리스트',
                variant: 'checklistCard',
                body: [],
                checklist: [
                    '**숙제 소요 시간:** 아이가 학교 수학 숙제를 도움 없이 20~30분 안에 끝내는가, 아니면 매번 1시간 이상 붙잡고 있는가?',
                    '**오답의 성격:** 틀린 문제를 다시 보았을 때 *"아, 부호 실수!"* 하고 고치는가, 아니면 문제의 접근 방향 자체를 모르는가?',
                    '**Algebra 1 준비도:** 분수/음수 사칙연산, 다단계 일차방정식, 비율과 비례식, 좌표평면의 기울기 개념이 흔들림 없이 잡혀 있는가?',
                ],
            },
            {
                heading: "마무리: 진도보다 중요한 것은 '원리(Principle-First)'입니다",
                body: [
                    '미국 중학교 수학 트랙은 한 번 잘못 선택하면 나중에 되돌리거나 메우는 데 배 이상의 시간이 듭니다. 반대로 아이의 현재 실력을 정확히 진단하고 부족한 연결고리만 채워주면, 어떤 트랙에서도 흔들리지 않는 탄탄한 수학 실력을 만들 수 있습니다.',
                ],
            },
        ],
        cta: {
            title: '우리 아이가 내년 선행 트랙(Accel / Advanced)이나 Algebra 1을 감당할 준비가 되었는지 궁금하신가요?',
            description:
                'PRISMMath Academy에서는 오스틴 지역(RRISD·LISD) 커리큘럼에 맞춘 Algebra 1 준비도 진단(한국어 해설 포함) 및 1:1 트랙 상담을 제공하고 있습니다. 수강신청 마감 전에 아이의 현재 위치를 객관적으로 점검해 보세요.',
            buttonText: '무료 레벨 진단 및 수강신청 상담 신청하기',
            prominent: true,
        },
        relatedSlugs: ['austin-math-tracks', 'lisd-math-pathways'],
    },
    {
        slug: 'dsat-math-strategy',
        category: '미국 입시',
        tag: 'SAT / 대입 전략',
        title: '디지털 SAT 수학(DSAT Math) 완벽 공략: 750+ 고득점을 가르는 3가지 핵심 전략',
        seoTitle: '디지털 SAT 수학(DSAT) 완벽 공략 & Desmos 전략 | PRISMMath',
        seoDescription:
            '디지털 SAT 수학 44문항 적응형(Adaptive) 구조부터 70%를 차지하는 대수 영역, Desmos 계산기 활용법과 Module 2 킬러 문항 대비 전략까지 오스틴 학부모님을 위해 정리했습니다.',
        summary:
            '학교 수학 내신은 A인데, 모의고사 SAT 수학 점수가 600점대 후반에서 멈춰 있나요? 디지털 SAT(DSAT) 수학의 적응형(Adaptive) 구조, Desmos 계산기의 진짜 활용법, 그리고 상위권이 반드시 넘어야 할 Module 2 킬러 문항 대비법을 정리했습니다.',
        publishedAt: '2026-12-28',
        readTime: '6분',
        sections: [
            {
                heading: "1. 디지털 SAT 수학, 왜 '문제 풀이 양'보다 '구조 이해'가 먼저일까?",
                body: [
                    '종이 시험에서 완전 디지털(Bluebook)로 전환된 디지털 SAT 수학은 총 44문항, 70분(모듈당 22문항 · 35분)으로 구성됩니다. 문항당 평균 약 95초의 시간이 주어지며, 약 75%는 4지선다 객관식, 약 25%는 주관식(Student-Produced Response)입니다.',
                    '학부모님이 가장 먼저 아셔야 할 핵심은 **모듈 적응형(Section-Adaptive) 채점 구조**입니다.',
                ],
                bullets: [
                    'Module 1의 정확도가 점수의 상한선을 결정합니다: Module 1(22문항)에서 일정 기준 이상(보통 약 16~18문항 이상)을 맞춰야 난이도가 높은 Hard Module 2로 배정됩니다.',
                    'Easy Module 2에 배정되면 고득점이 불가능합니다: 만약 Module 1에서 실수가 잦아 Easy Module 2로 내려가면, 후반부 22문항을 모두 맞히더라도 최종 점수는 대략 600점대 중반에서 상한선(Cap)이 걸리게 됩니다.',
                ],
                callout: {
                    title: '핵심 체크포인트',
                    content:
                        '750~800점 만점을 목표로 한다면 "어려운 문제를 맞히는 연습"보다 **Module 1에서 실수 없이 20문항 이상을 안정적으로 확보하는 정확도 훈련**이 최우선입니다.',
                },
            },
            {
                heading: "2. 출제 영역 한눈에 보기: 사실상 'Algebra 1 + 2'가 70%",
                body: [
                    '디지털 SAT 수학은 총 4개 영역으로 출제됩니다. 표를 보시면 왜 중·고등 대수(Algebra) 기초가 흔들리면 점수가 오르지 않는지 한눈에 알 수 있습니다.',
                ],
                table: {
                    headers: ['출제 영역 (Domain)', '비중', '문항 수 (총 44문항)', '핵심 출제 내용'],
                    rows: [
                        [
                            'Algebra (대수)',
                            '약 35%',
                            '13~15문항',
                            '일차방정식, 부등식, 연립방정식, 일차함수 해석',
                        ],
                        [
                            'Advanced Math (고급 대수)',
                            '약 35%',
                            '13~15문항',
                            '이차함수, 지수·로그(성장/감소), 다항식, 무리·유리식',
                        ],
                        [
                            'Problem-Solving & Data',
                            '약 15%',
                            '5~7문항',
                            '비율, 백분율, 확률, 통계 및 그래프 해석',
                        ],
                        [
                            'Geometry & Trigonometry',
                            '약 15%',
                            '5~7문항',
                            '도형, 원의 방정식, 삼각비(기본 삼각함수)',
                        ],
                    ],
                    note: '**Algebra + Advanced Math = 전체의 약 70%(약 30문항):** 즉, 학교에서 Algebra 1, Geometry, Algebra 2 과정을 탄탄하게 마친 학생이라면 이미 시험 범위의 대부분을 배운 상태입니다. Precalculus나 AP Calculus를 선행하지 않아도 800점 만점이 충분히 가능합니다.',
                },
            },
            {
                heading: '3. Desmos 계산기, 만능일까 함정일까?',
                body: [
                    '디지털 SAT 수학은 전 구간에서 Bluebook 내장 Desmos 그래핑 계산기를 사용할 수 있습니다. 하지만 Desmos를 대하는 학생들의 태도는 크게 두 가지 함정으로 나뉩니다.',
                ],
                bullets: [
                    'Desmos를 전혀 안 쓰는 경우 (시간 부족): 연립방정식의 교점, 이차함수의 꼭짓점, 회귀분석(Regression) 등을 모두 손으로 풀다가 정작 시간이 필요한 마지막 4~5문항을 찍고 끝내는 경우가 많습니다.',
                    'Desmos에만 의존하는 경우 (Module 2 Hard 벽): College Board 역시 학생들이 Desmos를 쓴다는 사실을 잘 알고 있습니다. 그래서 Hard Module 2의 18~22번 문항에서는 숫자 대신 상수(a, b, k, p)가 들어간 기호(Symbolic) 문제를 출제해 Desmos로 그래프를 그릴 수 없도록 원천 차단합니다.',
                ],
                callout: {
                    title: 'Dr. Ryu의 조언',
                    content:
                        '진짜 고득점 전략은 **"Desmos로 10초 만에 끝낼 문제"와 "대수적 원리로 풀어야 할 문제"를 3초 안에 구분하는 눈**을 기르는 것입니다. 앞부분 문제에서 Desmos로 시간을 벌어두고, 확보한 시간을 Module 2 후반부 기호 문제에 집중 투자해야 780~800점이 안정적으로 나옵니다.',
                },
            },
            {
                heading: '4. 자주 묻는 질문 (FAQ)',
                body: [],
                faqs: [
                    {
                        question: '디지털 SAT 수학 준비는 몇 학년부터 시작하는 것이 가장 좋나요?',
                        answer: '가장 이상적인 시기는 **Algebra 2를 수강 중이거나 마친 직후(보통 9학년 여름~10학년)**입니다. 11학년은 AP 과목 내신과 대입 준비로 시간이 절대적으로 부족하므로, 10학년 여름이나 11학년 가을 첫 시험에서 수학 점수를 750+로 먼저 확정 지어 두는 것이 유리합니다.',
                    },
                    {
                        question: '학교 Honors Algebra 2 / Precalculus에서 A를 받는데 왜 SAT 수학 점수가 안 나오나요?',
                        answer: '학교 시험은 최근에 배운 1~2개 단원만 출제되지만, SAT는 중학교 기초부터 Algebra 2까지 전 범위가 섞여 나오며 단위 함정, 가짜 y절편(Fake y-intercept), 해가 없거나 무수히 많은 연립방정식 등 특유의 출제 패턴이 있습니다. 개념 부족이 아니라 **SAT 출제 언어와 함정 패턴에 대한 훈련**이 필요한 경우입니다.',
                    },
                    {
                        question: '실전 감각을 키우려면 어떤 자료로 공부해야 하나요?',
                        answer: '시중 문제집만 무작정 풀기보다, 실제 시험 앱인 **Bluebook 공식 모의고사**로 시간 배분(Module당 35분)과 오답 노트(Error Log)를 병행해야 합니다.',
                    },
                ],
            },
        ],
        cta: {
            eyebrow: '1:1 Academic Diagnosis & 16-Class DSAT Math',
            title: '우리 아이의 현재 SAT 수학 약점 영역과 750+ 달성 로드맵이 궁금하신가요?',
            description:
                '오스틴 북서부(Round Rock · Cedar Park · Leander · Vandegrift · Westwood 학군) 학생들을 위한 PRISMMath 16강 디지털 SAT 수학 집중반에서는 Desmos 실전 테크닉부터 Hard Module 2 킬러 문항까지 체계적으로 완성합니다.',
            buttonText: '무료 진단 상담 신청하기',
            secondaryButton: {
                text: '현재 개설된 DSAT 수학 클래스 보기',
                href: '/current-classes',
            },
            prominent: true,
        },
        relatedSlugs: ['austin-math-tracks', 'korea-vs-us-math'],
    },
];

export function getGuideArticleBySlug(slug: string): GuideArticle | undefined {
    return guideArticles.find((article) => article.slug === slug);
}
