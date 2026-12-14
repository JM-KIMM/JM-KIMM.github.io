export type WorkType = 'Research' | 'Project'

export type Project = {
  sortKey: string
  slug: string
  type: WorkType
  title: string
  detailTitle: string
  shortTitle: string
  eyebrow: string
  period: string
  cardLine?: string
  role?: string
  ownership: string
  team?: string
  rank?: string
  metric: string
  metricLabel: string
  previewImage: string
  previewAlt: string
  previewLabel: string
  videoId?: string
  github: string
  hasImplementation: boolean
}

const projectEntries: Project[] = [
  {
    "sortKey": "2026-11-25",
    "slug": "legislation-summary",
    "type": "Project",
    "title": "법령 제·개정안 의견조회 요약",
    "detailTitle": "법령 제·개정안 의견조회 요약",
    "shortTitle": "법령안 의견조회 요약",
    "eyebrow": "행정안전부 · DOCUMENT AI · LLM · 법령정보 API",
    "period": "2026년 하반기 · 중간보고",
    "role": "행정안전부 데이터정보화담당관 청년인턴",
    "ownership": "공문·의안원문 분석과 요약표 생성",
    "metric": "하루 50~60건",
    "metricLabel": "의견조회 업무 규모",
    "previewImage": "assets/architectures/legislation-summary.svg",
    "previewAlt": "자료 묶음 읽기 → 항목별 추출·요약 → 담당 부서 추천 → 담당자 검토용 엑셀",
    "previewLabel": "행정안전부 · 행정혁신",
    "github": "https://github.com/JM-KIMM/mois-legal-ai/tree/adf1486731ceffe5a339769b20781db48e783042/law-summary",
    "hasImplementation": true
  },
  {
    "sortKey": "2026-11-25",
    "slug": "regulatory-review",
    "type": "Project",
    "title": "규제심사 AI 도우미",
    "detailTitle": "규제심사 AI 도우미",
    "shortTitle": "규제심사 AI 도우미",
    "eyebrow": "행정안전부 · TEXT CLASSIFICATION · LLM · 규제심사",
    "period": "2026년 하반기 · 중간보고",
    "role": "행정안전부 데이터정보화담당관 청년인턴",
    "ownership": "신구조문 비교와 판단 근거 제시",
    "metric": "대상 · 비대상 · 보류",
    "metricLabel": "검토 결과",
    "previewImage": "assets/architectures/regulatory-review.svg",
    "previewAlt": "신구조문 비교 → 분류 확률 산출 → 변경 방향과 근거 대조 → 심사 의견 및 보류 사유",
    "previewLabel": "행정안전부 · 행정혁신",
    "github": "https://github.com/JM-KIMM/mois-legal-ai/tree/adf1486731ceffe5a339769b20781db48e783042/lawjudge",
    "hasImplementation": true
  },
  {
    "sortKey": "2026-11-25",
    "slug": "local-law-lookup",
    "type": "Project",
    "title": "LAWGO · 자치법규 규제조문 일괄 조회",
    "detailTitle": "LAWGO · 자치법규 규제조문 일괄 조회",
    "shortTitle": "LAWGO · 규제조문 조회",
    "eyebrow": "행정안전부 · LEGAL RETRIEVAL · LLM · 데이터 정비",
    "period": "2026년 하반기 · 중간보고",
    "role": "행정안전부 데이터정보화담당관 청년인턴",
    "ownership": "법령 인용 정규화와 현행 조문 조회",
    "metric": "11,844건",
    "metricLabel": "등록규제 정비 대상",
    "previewImage": "assets/architectures/local-law-lookup.svg",
    "previewAlt": "인용 구조 해석 → 현행 조문 조회 → 후보 본문 검증 → 본문과 검토 사유를 담은 엑셀",
    "previewLabel": "행정안전부 · 행정혁신",
    "github": "https://github.com/JM-KIMM/mois-legal-ai/tree/adf1486731ceffe5a339769b20781db48e783042/lawgo",
    "hasImplementation": true
  },
  {
    sortKey: '2026-08-20',
    slug: 'inha-world-model',
    type: 'Project',
    title: '로봇 미래 행동 영상 생성 · World Model',
    detailTitle: '2026 인하 인공지능 챌린지',
    shortTitle: 'INHA World Model',
    eyebrow: 'WORLD MODEL · VIDEO DIFFUSION · ROBOTICS',
    period: '2026.07.16 — 2026.08.20',
    role: '팀장 · World Model 학습·추론',
    ownership: '학습·추론 및 재현 파이프라인',
    team: '3인 팀',
    rank: '2026 인하 인공지능 챌린지 우수상',
    metric: '0.21395',
    metricLabel: 'Private score · lower is better',
    previewImage: 'assets/project-previews/inha-world-model-flow.svg',
    previewAlt: '초기 로봇 이미지와 16단계 관절 명령을 Cosmos 기반 월드 모델에 입력해 16프레임 액션 조건부 영상을 생성하는 구조',
    previewLabel: 'ACTION · PREDICT · GENERATE',
    github: 'https://github.com/JM-KIMM/inha_worldmodel',
    hasImplementation: true,
  },
  {
    sortKey: '2026-07-16',
    slug: 'cj-logistics-3d-box',
    type: 'Project',
    title: 'CJ대한통운 · CCTV 기반 박스 수량 및 3D 크기 추정',
    detailTitle: 'CJ대한통운 미래기술챌린지 2026',
    shortTitle: 'CJ Logistics',
    eyebrow: 'COMPUTER VISION · GEOMETRY · OFFLINE INFERENCE',
    period: '2026.06.22 — 2026.07.16',
    role: 'CV 파이프라인 담당',
    ownership: '학습 데이터 직접 라벨링 · 학습·추론 파이프라인',
    team: '팀 프로젝트',
    rank: '최종 리더보드 4위',
    metric: '62.3cm',
    metricLabel: 'Rail-based calibration',
    previewImage: 'assets/project-evidence/cj-size-inference.jpg',
    previewAlt: '박스 분할, 컨베이어 레일 보정, 8개 꼭짓점 기반 실제 크기 측정 결과',
    previewLabel: 'SEGMENT · CALIBRATE · MEASURE',
    github: 'https://github.com/JM-KIMM/CJ-Challenge-CCTV',
    hasImplementation: true,
  },
  {
    sortKey: '2025-09-30',
    slug: 'financial-rag',
    type: 'Project',
    title: '금융보안 RAG · BGE 리랭커 기반 질의응답',
    detailTitle: '2025 금융 AI Challenge : 금융 AI 모델 경쟁',
    shortTitle: 'Financial RAG',
    eyebrow: 'RETRIEVAL · RERANKING · LOCAL LLM',
    period: '2025.07 — 2025.09',
    role: '팀장 · 파이프라인 총괄',
    ownership: '데이터 수집 · 검색·리랭킹 파이프라인 총괄',
    team: '4인 팀',
    rank: 'Private 6위 / 283팀',
    metric: '10,913',
    metricLabel: 'Document chunks',
    previewImage: 'assets/project-previews/financial-rag-flow.svg',
    previewAlt: '질문 증강, FAISS 후보 검색, 필터, BGE 재정렬, 답변으로 이어지는 금융 RAG 흐름',
    previewLabel: 'AUGMENT · RETRIEVE · RERANK',
    github: 'https://github.com/JM-KIMM/RAG-based-Financial-Security-LLM',
    hasImplementation: true,
  },
  {
    sortKey: '2026-06-30',
    slug: 'visionchef',
    type: 'Project',
    title: 'VisionChef · Interactive Cooking Copilot',
    detailTitle: 'VisionChef',
    shortTitle: 'VisionChef',
    eyebrow: 'RAG · TOOL-CALLING AGENT · VOICE UX',
    period: '2026.03 — 2026.06',
    role: 'LLM · RAG 담당',
    ownership: '레시피 검색 · 도구 호출 · 음성 응답 흐름 구현',
    team: '4인 팀',
    rank: '인공지능 종합설계 장려상',
    metric: '5 tools',
    metricLabel: 'Bounded agent actions',
    previewImage: 'assets/project-evidence/visionchef-agent-ui-v2.jpg',
    previewAlt: 'VisionChef에서 음성 질문이 YouTube 검색 도구 호출과 화면 응답으로 이어지는 시연',
    previewLabel: 'SEARCH · ACT · RESPOND',
    videoId: 'O-4TdGWXBEg',
    github: 'https://github.com/JM-KIMM/VisionChef',
    hasImplementation: true,
  },
  {
    sortKey: '2026-03-31',
    slug: 'undergraduate-research-smishing',
    type: 'Research',
    title: '한국어 스미싱 탐지 연구',
    detailTitle: 'AIF.Lab 학부연구생',
    shortTitle: 'Smishing Research',
    eyebrow: 'DATASET · NLP · EXPLAINABLE AI',
    period: '2025.06 — 2026.03',
    role: '데이터셋 구축 · 모델 비교 · 논문 작성',
    ownership: '메시지 라벨링 · 모델 벤치마크 · 논문 작성',
    team: '논문 연구 / 후속 서비스 구현 5인 팀',
    metric: '18,270',
    metricLabel: 'Korean messages',
    previewImage: 'assets/project-evidence/smishing-benchmark-v2.jpg',
    previewAlt: 'CNN, FastText, KcELECTRA, EXAONE, Gemini, ChatGPT 모델의 스미싱 탐지 벤치마크 표',
    previewLabel: 'DATASET · BENCHMARK · EXPLANATION',
    videoId: '7vtg7ikFyKc',
    github: 'https://github.com/JM-KIMM/K-smishing_Introduce',
    hasImplementation: false,
  },
  {
    sortKey: '2026-05-31',
    slug: 'seongnam-xai',
    type: 'Project',
    title: '성남 생활상권 성장 잠재력 대시보드 · XAI',
    detailTitle: '2026년 성남시 공공데이터 활용 시각화 경진대회',
    shortTitle: 'Seongnam XAI',
    eyebrow: 'PUBLIC DATA · CLUSTERING · LOCAL LLM',
    period: '2026.03 — 2026.05',
    role: '팀장 · LLM 연동',
    ownership: '분석 구조 · 대시보드 근거 payload · LLM 해설',
    metric: '1,199',
    metricLabel: 'Dong-month observations',
    previewImage: 'assets/project-previews/seongnam-xai.jpg',
    previewAlt: '성남시 행정동별 성장 잠재력 지도, 유형 프로필, A.X 근거 해설 화면',
    previewLabel: '24 MONTHS · 50 DONGS · 5 SIGNALS',
    videoId: 'Kw9XliKYkd4',
    github: 'https://github.com/JM-KIMM/seongnam',
    hasImplementation: true,
  },
  {
    sortKey: '2025-03-31',
    slug: 'hansol-2pass',
    type: 'Project',
    title: '건설 안전 대응 생성 RAG',
    detailTitle: '건설공사 사고 예방 및 대응책 생성 : 한솔데코 시즌3 생성 AI 경진대회',
    shortTitle: 'Construction Safety RAG',
    eyebrow: 'QA RETRIEVAL · CONTEXT COMPRESSION · TWO-LLM',
    period: '2025.02 — 2025.03',
    role: '1인 개발',
    ownership: 'QA 검색 · VARCO 중간 출력 · Qwen 14B 1M 최종 생성',
    rank: 'Private 12위 / 24팀',
    metric: 'Top 3',
    metricLabel: 'Similar QA retrieval',
    previewImage: 'assets/project-previews/hansol-2pass-flow.svg',
    previewAlt: 'VARCO 중간 출력과 사고 입력·RAG 문서를 Qwen 14B 1M에 함께 전달하는 구조',
    previewLabel: 'RETRIEVE · COMPRESS · GENERATE',
    github: 'https://github.com/JM-KIMM/Construction-Safety-AI-2-Pass-Generation',
    hasImplementation: true,
  },
]

export const projects = [...projectEntries].sort((a, b) => b.sortKey.localeCompare(a.sortKey))
export const ministryCases = [
  { slug: 'legislation-summary', icon: 'files', name: '법령안 의견조회 요약', question: '누가, 언제까지, 무엇을 검토해야 할까?', input: '공문과 의안원문', output: '법령안별 요약표', example: '법무부 입법예고 2건의 개정 취지를 각각 요약하고, 두 안건에 적용되는 제출기한을 연결했습니다.' },
  { slug: 'regulatory-review', icon: 'scale', name: '규제심사 AI 도우미', question: '이번 개정이 권리나 의무를 어떻게 바꿀까?', input: '신구조문대비표', output: '판단 근거와 보류 사유', example: '구제신청 기한을 3개월에서 1개월로 줄인 가상 개정안에서 권리 행사 기간의 단축을 짚고 심사 대상 의견을 제시했습니다.' },
  { slug: 'local-law-lookup', icon: 'book-open', name: 'LAWGO · 자치법규 조문 조회', question: '목록에 적힌 번호는 어떤 현행 조문을 가리킬까?', input: '지자체 등록규제 목록', output: '현행 본문을 채운 엑셀', example: '동두천시 조례의 ‘제25조 1’을 제25조 제1항으로 해석하고 감사 요청에 관한 본문을 기존 양식에 채웠습니다.' },
]

export const ministryCollection: Project = {
  slug: 'mois', type: 'Project', sortKey: '2026-11-25',
  title: '행정안전부 인턴 · AI·데이터 기반 행정혁신',
  detailTitle: 'AI·데이터 기반 행정혁신', shortTitle: '행정안전부 · 법령 업무 자동화',
  eyebrow: '행정안전부 데이터정보화담당관', period: '2026년 하반기',
  ownership: '법령 문서 분석 · 규제심사 지원 · 조문 검색',
  cardLine: '의견조회 공문, 신구조문대비표, 등록규제 목록을 담당자가 바로 검토할 수 있는 표와 근거로 정리하는 세 과제입니다.',
  metric: '3개 과제', metricLabel: '인턴 프로젝트',
  previewImage: 'assets/mois/cover.svg', previewAlt: '의견조회, 규제심사, 조문 조회를 나타내는 세 장의 문서',
  previewLabel: '행정안전부 청년인턴', github: 'https://github.com/JM-KIMM/mois-legal-ai', hasImplementation: true,
}
export const portfolioProjects = [ministryCollection, ...projects.filter(p => !ministryCases.some(task => task.slug === p.slug))]
export const codeProjects = portfolioProjects
