/* 관련 콘텐츠와 커리큘럼 초안 재료. 모두 paulnmark.com에 이미 있는 콘텐츠와 기본 제안서 PDF에서 가져옴. */
window.PNM_CONTENT = {
  topics: [
    { id: 'lead', label: '리더십', kw: /리더|리더십|팀장|관리자|매니저|승진|승급|임원|바이킹|의사결정/i },
    { id: 'culture', label: '조직문화', kw: /조직문화|문화|소통|커뮤니케이션|팀워크|팀빌딩|협업|칭찬|비전|핵심가치|조직개발|아이스브레이킹|화합/i },
    { id: 'teach', label: '교수법', kw: /교수법|강의법|사내강사|강사 양성|TTT|퍼실리테이|교사|수업|교육 설계|교수설계/i },
    { id: 'plan', label: '기획력', kw: /기획|보고|보고서|문서|PPT|장표|문제해결|프레젠테이션|발표|스피치|스토리텔링|시간관리|목표/i },
    { id: 'dt', label: '디자인씽킹', kw: /디자인\s?씽킹|디자인\s?싱킹|Design Thinking|창의|아이디어|혁신/i },
    { id: 'ai', label: 'AI', kw: /AI|인공지능|에이전트|생성형|챗GPT|GPT|디지털|DX|AX|자동화/i },
    { id: 'coach', label: '코칭', kw: /코칭|코치|피드백|면담|질문|마인드셋|성장|갈등|멘토|스트레스/i },
    { id: '4mat', label: '4MAT', kw: /4MAT|포맷|4맷|학습 유형|학습유형/i }
  ],
  /* 강사 카드 분야 태그와 주제 연결 (사이트 태그 기준) */
  fieldMap: { ai: ['AI'], dt: ['디자인씽킹', '창의력', '교육혁신'], '4mat': ['교수법', '기획력', '러닝퍼실리테이션', '경험학습'], plan: ['기획력', '디자인씽킹', '문제해결 전략적 사고', '스피치', '스토리텔링', '프리젠테이션'], teach: ['교수법', '러닝퍼실리테이션', '경험학습', '교육혁신'], lead: ['리더십'], coach: ['코칭', '스트레스매니지먼트', '강점코치', '동기부여', '회복탄력성'], culture: ['커뮤니케이션', '팀빌딩', '조직문화', '마켓플레이스', '칭찬의 언어', '창의력'] },
  pdf: {
    ai: ['AI 기본 제안서: AI 에이전트와 일하는 법', 'https://en.paulnmark.com/assets/proposals/paulnmark-proposal-ai.pdf'],
    plan: ['기획력 기본 제안서: 4MAT 기획력', 'https://en.paulnmark.com/assets/proposals/paulnmark-proposal-plan.pdf'],
    teach: ['교수법 기본 제안서: 4MAT 교수법', 'https://en.paulnmark.com/assets/proposals/paulnmark-proposal-teach.pdf'],
    lead: ['리더십 기본 제안서: Viking Leadership', 'https://en.paulnmark.com/assets/proposals/paulnmark-proposal-lead.pdf'],
    coach: ['코칭 기본 제안서: 퍼포먼스 코칭', 'https://en.paulnmark.com/assets/proposals/paulnmark-proposal-coach.pdf'],
    culture: ['조직문화 기본 제안서: 장기 조직문화 프로젝트', 'https://en.paulnmark.com/assets/proposals/paulnmark-proposal-culture.pdf']
  },
  insights: [
    { t: 'AI시대, 조직문화의 새로운 문화 만들기에 도전하다', d: '기술의 발전이 만들어낼 새로운 사일로, 조직문화에 대한 고민', h: 'https://paulnmark.com/new-insight-008', topics: ['ai', 'culture'] },
    { t: 'SK 아이젠(SK AIGEN), 4MAT과 함께합니다', d: '대학 교육의 미래는 결국 교수설계에서 시작된다', h: 'https://paulnmark.com/new-insight-009', topics: ['ai', 'teach'], orgs: ['univ'] },
    { t: '촉법소년 기준 13세로 하향 추진, 교육적으로 어떤 의미일까?', d: '세바시 청소년 캠프 현장', h: 'https://paulnmark.com/new-insight-010', topics: [], orgs: ['school'] },
    { t: '같은 표결, 두 개의 이야기', d: '여러분은 지금 생각하고 있나요, 아니면 믿고 싶은 것을 믿고 있나요?', h: 'https://paulnmark.com/new-insight-007', topics: ['plan'] }
  ],
  books: [
    { t: '『기획의 정석』', d: '박신영 지음 · 세종서적 · 폴앤마크 이야기 수록', h: 'https://www.millie.co.kr/v4/book/66dfbb46d5004cda', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/b87ba8aa4f4aa.jpg', topics: ['plan'] },
    { t: '『누구나 강연할 수 있다』', d: '최재웅 지음 · 헬로월드', h: 'https://ridibooks.com/author/27421', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/7e0670a5ffdf5.jpg', topics: ['plan', 'teach'] },
    { t: '『강의력: 비전을 실현하는 힘』', d: '최재웅 지음', h: 'https://paulnmark.com/22/?idx=73', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/745e3f735102b.jpg', topics: ['teach'] },
    { t: '『수업의 신』', d: '최재웅 지음', h: 'https://paulnmark.com/22/?idx=74', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/467e229b7e745.jpg', topics: ['teach'] },
    { t: '『4MAT 강의법』', d: '버니스 매카시 지음 · 최재웅 옮김', h: 'https://paulnmark.com/22/?idx=20', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/a3e19717c293b.jpg', topics: ['teach'] },
    { t: '『학습을 바꾸는 4MAT』', d: '버니스 매카시·최재웅 공저', h: 'https://paulnmark.com/22/?idx=22', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/5fef1f4590cbe.jpg', topics: ['teach'] },
    { t: '『Next Culture 넥스트 컬처』', d: '최재웅 지음 · 폴앤마크', h: 'https://paulnmark.com/22/?idx=81', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/1e139f7425057.jpg', topics: ['lead', 'culture'] },
    { t: '『상담의 기술』', d: '최재웅·우명훈 지음 · 헬로월드', h: 'https://ridibooks.com/author/27421', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/028eab0b770bb.jpg', topics: ['coach'] },
    { t: '『행복한 교실을 만드는 5가지 사랑의 언어』', d: '게리 채프먼·D. M. 프리드 지음 · 최재웅 옮김', h: 'https://product.kyobobook.co.kr/detail/S000000411979', img: 'https://cdn.imweb.me/upload/S20240521fcd935dfddbd5/f3540181257ac.jpg', topics: ['teach'], orgs: ['school'] }
  ],
  /* 커리큘럼 초안 재료: 기본 제안서 PDF의 모듈 이름과 4MAT 단계 */
  modules: {
    ai: { title: 'AI 에이전트와 일하는 법', why: ['분신(AGENT) 만나기', '나를 어디까지 열 것인가'], what: ['업무 분석: 내 업무를 4분면으로 나누기'], how: ['분신 훈련: 시킨다 → 찾는다 → 한 줄로 → 다시 시킨다 → 확인한다'], if: ['루틴 만들기', '분신 발표'] },
    plan: { title: '4MAT 기획력', why: ['기획력이란?', '기획의 필수 전제: Who vs Why'], what: ['4MAT System: Head Smart vs Heart Smart, Natural Cycle'], how: ['4MAT 기획 실습: Why · What · How · If'], if: ['발표와 피드백'] },
    teach: { title: '4MAT 교수법', why: ['교수법 소개: 학습자 중심 교수법'], what: ['학습·사고 스타일 진단', '4MAT 강의 설계: Why · What · How · If'], how: ['강의를 풍성하게 만드는 기법: 동선, 활동, Debrief'], if: ['실습과 그룹 코칭: 강의 시뮬레이션'] },
    lead: { title: 'Viking Leadership', why: ['Viking Leadership이란?'], what: ['4MAT 리더십 행동진단 LBI'], how: ['Leadership Game THE COMPANY', 'Well Functioning Group', '우리를 성장시키는 언어와 두뇌의 힘'], if: ['그래서, 무엇을 할 것인가?'] },
    coach: { title: '퍼포먼스 코칭', why: ['왜 리더는 긍정적 영향력을 끼쳐야 하는가', '리더의 역할 인식'], what: ['퍼포먼스 코칭과 Essential Question', 'Real Why 탐색'], how: ['신뢰를 만드는 소통 습관', 'Planning Mapping'], if: ['Review와 Debrief'] },
    culture: { title: '조직문화', why: ['POCA 진단으로 우리 문화 보기'], what: ['일을 잘한다는 건 뭘까? (Expectation)', '우리가 일하는 방식 정하기 (Well-Functioning Group)'], how: ['문제 선택과 문제 정의 (Payoff-Effort Matrix)', '사와바 코칭 대화'], if: ['팀별 조직문화 개선 캠페인', 'Feedback Workshop'] }
  }
};
