import type { Content } from "./en";

// Korean copy — revised from the 117-row Korean review workbook (DandeMo_Website_Korean_Review_correct.xlsx,
// sheet "Korean changes", 2026-12-25). Natural, warm Korean with polite -세요/-가요? endings on CTAs and questions.
// Brand, program and people names stay in English.
export const ko: Content = {
  common: {
    langGroupLabel: "언어 선택",
    menuToggleOpen: "메뉴 열기",
    menuToggleClose: "메뉴 닫기",
    close: "닫기",
  },
  nav: {
    links: [
      { label: "지원 방식", href: "#services" },
      { label: "기업·기관", href: "#corporate" },
      { label: "여성 프로그램", href: "#programs" },
      { label: "인사이트", href: "#resources" },
      { label: "소개", href: "#about" },
    ],
    cta: "파트너십 문의",
  },
  hero: {
    titleLines: ["다시 일어서는 힘,"],
    titleEm: "새로운 기회로.",
    lede1: "모든 여정은 다시 일어서는 힘에서 시작됩니다.",
    lede2:
      "DandeMo는 다문화 포용을 사명으로 하는 컨설팅 회사입니다. 인재 개발과 파트너십을 통해 다문화 여성이 삶과 일에서 역량을 펼치도록 돕고, 기업·기관과 함께 포용, 마음 건강, 커리어 성장의 지속 가능한 기회를 만듭니다.",
    ctaPrimary: "파트너십 문의",
    ctaSecondary: "여성 지원 알아보기",
    highlights: [
      {
        title: "다문화 전문성",
        label: "결혼이주 여성, 다문화 가정, 국제 전문 인력",
      },
      {
        title: "맞춤형 로드맵",
        label: "여정의 모든 단계에 맞춘 개인별 지원",
      },
      {
        title: "통합 지원",
        label: "삶과 마음 건강, 커리어를 아우르는 통합 지원",
      },
    ],
    foundedPrefix: "서울에서 시작한 DandeMo | 지원 언어: ",
    imageAlt: "노을 진 물가에서 서로 어깨를 감싸 안은 네 여성",
    quote:
      "\"모든 여성은 저마다의 경험과 회복탄력성, 그리고 가능성을 품고 있습니다. 그 가능성이 활짝 피어날 수 있는 기회를 함께 만들어 갑니다.\"",
    quoteSub: "- 다문화 여성의 역량을 키우고, 포용적인 일터와 지역사회를 함께 만듭니다. -",
  },
  services: {
    eyebrow: "DandeMo의 지원 방식",
    titleLine: "세 가지 영역을 잇는",
    titleEm: "통합 지원.",
    intro:
      "여성마다 삶의 이야기가 다르고, 나아가는 길도 저마다 다릅니다. DandeMo는 정착 지원, 마음 건강, 경력 역량 강화를 하나로 연결해 개인의 삶과 커리어에서 지속 가능한 성장을 돕습니다. 또한 기업·기관과의 파트너십을 통해 이러한 통합 지원을 더 포용적인 일터와 지역사회로 넓혀 갑니다.",
    items: [
      {
        label: "정착 지원",
        tagline: "서로 다른 문화 속에서 소속감 키우기",
        body:
          "다문화 여성이 문화·사회·직장 환경에 더 자신 있게 적응하도록 돕습니다. 또한 기업과 지역사회가 누구나 함께 참여하고 소속감을 느끼는 환경을 만들도록 함께합니다.",
        detail: "한국 문화 이해 · 언어 소통 자신감 · 관계 형성 · 정체성 확립",
      },
      {
        label: "마음 건강",
        tagline: "마음 건강과 회복탄력성 키우기",
        body:
          "문화적 배경을 세심하게 고려한 지원으로 정서적 안정, 회복탄력성, 심리적 안전감을 높입니다. 개인의 성장이 건강한 일터와 지역사회로 이어지도록 돕습니다.",
        detail: "고립감 완화 지원 · 문화 적응 스트레스 관리 · 마인드셋 코칭 · 회복탄력성 강화",
      },
      {
        label: "경력 개발 및 역량 강화",
        tagline: "잠재력을 기회로 바꾸기",
        body:
          "다문화 여성이 강점을 발견하고 커리어를 설계해 일에서 의미 있게 성장하도록 돕습니다. 기업·기관에는 다문화 인재를 키우고 경제 참여를 넓힐 수 있도록 지원합니다.",
        detail: "경력 전환 · 리더십 코칭 · 직장 내 소통 및 적응 · 협상 역량 강화",
      },
    ],
    closingLead: "모든 여정은 용기에서, 모든 기회는 첫걸음에서 시작됩니다.",
    closingLink: "DandeMo와 함께 첫걸음을 내디뎌 보세요.",
  },
  about: {
    eyebrow: "우리의 이야기",
    titleLine: "삶의 경험에서",
    titleEm: "시작된 DandeMo",
    leadStrong: "다시 일어서는 힘에서 시작해, 지속적인 성장으로.",
    paragraphs: [
      "한국에서 새로운 삶을 꾸려 가는 다문화·이주 여성들이 겪는 어려움을 가까이에서 지켜보며 서울에서 DandeMo를 시작했습니다. 저는 회복탄력성이 단순히 어려움을 견디는 힘에 그치지 않는다고 믿습니다. 적절한 지원이 더해지면 자신감을 되찾고 의미 있는 경력을 쌓으며, 개인을 넘어 긍정적인 변화를 만들어 갈 수 있습니다.",
      "DandeMo는 팀과 협력 전문가 네트워크를 통해 문화 간 심리, 상담, 코칭, 경력 개발, 조직 컨설팅의 전문성을 연결합니다. 서로 다른 문화 속에서 살아가고 일하는 데 필요한 지원이 무엇인지 잘 이해하고 있습니다.",
      "이러한 믿음은 기업·기관과의 협력에도 이어집니다. 다양한 배경을 가진 인재가 단순히 환영받는 것을 넘어 자신의 역량을 발휘하고 성장할 수 있는 일터를 함께 만들어 갑니다.",
    ],
    signature: "— Lina Lam, 창립자",
    experienceEyebrow: "DandeMo를 이루는 경험",
    experienceLead: "DandeMo는 다양한 분야의 전문성과 문화적 경험을 결합합니다.",
    dimensions: [
      { label: "조직·인재 전문성", items: "조직 전략 · 인재 개발" },
      { label: "융합 전문성", items: "정착·통합 · 마음 건강 · 경력 개발" },
      { label: "다문화 경험", items: "한국 현장 이해 · 아시아태평양 전문성 · 삶의 경험" },
    ],
    teamHeading: "함께하는 사람들",
    teamTagline: "다양한 배경과 전문성, 하나의 목표.",
    teamIntro:
      "DandeMo 팀과 협력 전문가들은 서로 다른 문화적 경험과 전문성을 바탕으로 개인과 조직의 성장을 지원합니다.",
    languagesLabel: "사용 언어: ",
    linkedinAria: "{name}의 LinkedIn 프로필",
    team: [
      {
        name: "Lina Lam",
        title: "창립자 · 대표 컨설턴트",
        bio: [
          "조직·인사 관리 및\n문화 간 리더십 컨설팅",
          "공인 비즈니스 리더십 코치",
          "다문화 심리상담사",
          "상담교육학 석사",
        ],
        languages: "영어 · 한국어 · 중국어 · 광둥어",
      },
      {
        name: "Cathy Wei (대만)",
        title: "수석 컨설턴트",
        bio: [
          "커리어 개발 컨설팅",
          "공인 비즈니스·임원 웰니스 코치",
          "대만 공인 상담심리사",
          "상담교육학 석사",
        ],
        languages: "중국어",
      },
      {
        name: "Aveline Teh (말레이시아)",
        title: "수석 컨설턴트",
        bio: [
          "인사 관리 컨설팅",
          "마스터 퍼포먼스 코치",
          "말레이시아 등록·공인 상담사",
          "교육학 석사 (상담 및 지도)",
        ],
        languages: "영어 · 중국어",
      },
    ],
  },
  programs: {
    eyebrow: "여성 프로그램",
    heading: "어떤 도움이 필요하신가요?",
    introQuote:
      "\"한국에 오기 전부터 쌓아 온 소중한 삶과 경험이 있습니다. 그 가치를 잃지 않고 새로운 삶을 만들어 갈 수 있도록 DandeMo가 함께합니다.\"",
    introSub: "다문화·이주 여성을 위한 코칭·상담·경력 개발 통합 지원",
    items: [
      {
        name: "Compass",
        duration: "4주",
        format: "주 1회 1:1 전문 상담 또는 경력 코칭",
        description:
          "한국 생활을 막 시작했거나 삶의 전환점을 맞은 여성을 위한 4주 집중 프로그램입니다. 나에게 중요한 가치와 현재의 어려움을 살펴보고, 한국에서의 다음 목표와 실천 방향을 함께 정리합니다.",
      },
      {
        name: "Horizon",
        duration: "6개월",
        format: "2주에 1회 1:1 전문 상담 또는 경력 코칭 · 개인 특성 진단 · 그룹 코칭",
        description:
          "한국에 거주하는 다문화 여성들과 함께 정착과 마음 건강을 돌보고 경력 개발을 준비하는 6개월 성장 프로그램입니다.",
      },
      {
        name: "Roots",
        duration: "3개월",
        format: "2주에 1회 1:1 전문 상담 또는 경력 코칭 · 개인 특성 진단",
        description:
          "서로 다른 문화 속에서 가정생활과 자신의 정체성, 경력에 대해 고민하는 여성을 위한 3개월 정착·마음 건강 통합 프로그램입니다.",
      },
    ],
    enquire: "문의하기",
    groupNoteLead: "기업·기관 및 커뮤니티 대상 그룹 프로그램도 필요에 맞게 구성할 수 있습니다. ",
    groupNoteLink: "문의하기",
    certEyebrow: "경력 개발 교육 과정",
    certTitleLine: "다문화 여성",
    certTitleEm: "경력 개발 과정",
    certDesc:
      "한국에서 경력을 쌓고자 하는 다문화 여성을 위한 체계적인 교육 과정입니다. 직업 정체성, 한국 직장 문화, 경력 전환, 리더십 및 협상의 4개 교육 모듈을 모두 이수하면 DandeMo 명의의 디지털 수료증을 받을 수 있습니다.",
    certMeta: ["모듈 4개", "약 8시간", "디지털 수료증"],
    certCta: "교육 과정 알아보기",
  },
  membership: {
    eyebrow: "NURI Circle",
    titleLine: "한 걸음 한 걸음,",
    titleEm: "곁에서 이어지는 지원",
    intro:
      "일회성 프로그램보다 꾸준한 안내와 커뮤니티, 코칭을 원하는 여성을 위한 모임입니다. 언제든 해지할 수 있습니다.",
    monthly: "월간",
    annual: "연간 · 17% 절약",
    recommended: "추천",
    billedAnnually: "연간 일시불 결제",
    period: "/월",
    tiers: [
      {
        name: "Connect",
        price: "₩9,900",
        tagline: "내 자리를 찾아가고 있는 여성을 위해",
        description:
          "커뮤니티와 기본 자료가 함께해 외롭지 않게, 더 많은 것을 알고 나아갈 수 있도록 돕습니다.",
        features: [
          "매월 온라인 라이브 그룹 Q&A",
          "웰컴 정착 가이드",
          "매월 뉴스레터",
          "채용·커리어 정보",
          "멤버 전용 자료실",
        ],
        cta: "관심 등록하기",
      },
      {
        name: "Grow",
        price: "₩39,000",
        tagline: "자신에게 투자할 준비가 된 여성을 위해",
        description:
          "정기적인 전문가 세션과 맞춤형 지원으로 세 가지 기둥 전반에서 성장의 탄력을 얻으시도록 돕습니다.",
        features: [
          "Connect의 모든 혜택 포함",
          "월 1회 그룹 코칭 세션",
          "월 1회 마음 건강·셀프케어 세션",
          "커리어·마음 건강 자료 툴킷",
          "워크숍·이벤트 우선 신청 및 멤버 할인",
        ],
        cta: "관심 등록하기",
      },
      {
        name: "Thrive",
        price: "₩69,000",
        tagline: "더 큰 무언가를 만들어 가는 여성을 위해",
        description:
          "개인 코칭, 리더십 개발, 깊이 있는 커뮤니티를 결합한 촘촘한 월간 지원입니다.",
        features: [
          "Grow의 모든 혜택 포함",
          "개인 성장 체크인 (30분)",
          "맞춤형 커리어 개발 플랜",
          "이력서·CV 및 LinkedIn 프로필 리뷰",
          "개인 상담·코칭·이미지 컨설팅 우대 요금",
          "전용 네트워킹 이벤트 및 연간 리트리트 초대",
        ],
        cta: "관심 등록하기",
      },
    ],
    onboardingLead:
      "모든 NURI Circle 플랜에는 무료 20분 온보딩 상담이 포함되어 있습니다.",
    onboardingLink: "궁금한 점이 있으십니까? 편하게 알려 주시기 바랍니다",
  },
  community: {
    eyebrow: "함께 성장하기",
    titleLine: "나만의 여정,",
    titleEm: "새로운 가능성.",
    intro:
      "여성마다 삶의 이야기와 목표는 다릅니다. 한국 생활에 적응하는 중이거나 삶의 전환점을 맞았거나 새로운 경력을 준비하고 있다면, DandeMo가 여러분의 성장을 응원합니다.",
    itemsLead: "함께 성장할 수 있는 기회를 만나 보세요.",
    items: [
      { title: "Nuri Circle", description: "함께 만나 경험을 나누고 관계를 만들어 가는 커뮤니티" },
      { title: "워크숍", description: "생활과 성장에 도움이 되는 실용적인 배움" },
      { title: "상담 및 코칭", description: "삶과 경력의 전환기를 위한 맞춤형 지원" },
      { title: "자기 이해 도구", description: "나의 강점과 문화 적응력 알아보기" },
      { title: "경력 개발", description: "새로운 경력 목표와 도전을 위한 준비" },
    ],
    closing: "나만의 속도로 다음 걸음을 내디뎌 보세요.",
    ctas: [
      { label: "커뮤니티 참여하기", href: "https://tools.dandemo.page/community-hub/" },
      { label: "자료 살펴보기", href: "#resources" },
      { label: "문의하기", href: "#contact" },
    ],
  },
  mission: {
    eyebrow: "우리의 미션",
    titleLine: "분명한 사명,",
    titleEm: "실질적인 변화.",
    body:
      "DandeMo는 회복탄력성을 기회로 바꿉니다. 한국에 사는 다문화·이주 여성을 위해 정착 지원, 마음 건강, 커리어 역량 강화를 하나의 과정으로 연결하고, 기업·기관이 진정으로 포용적인 일터를 만들 수 있도록 함께합니다. 모든 파트너십은 UN 지속가능발전목표(SDGs)와 연계해, 분명하고 측정 가능한 성과를 내도록 설계합니다.",
    sdgs: [
      { num: "SDG 3", label: "건강과 웰빙", color: "#4C9F38" },
      { num: "SDG 4", label: "양질의 교육", color: "#C5192D" },
      { num: "SDG 5", label: "성평등", color: "#FF3A21" },
      { num: "SDG 8", label: "양질의 일자리와 경제 성장", color: "#A21942" },
      { num: "SDG 10", label: "불평등 감소", color: "#DD1367" },
      { num: "SDG 16", label: "평화, 정의, 강력한 제도", color: "#00689D" },
      { num: "SDG 17", label: "목표 달성을 위한 파트너십", color: "#19486A" },
    ],
    impactNote:
      "DandeMo의 모든 서비스는 이 중 하나 이상의 목표에 기여하도록 설계했습니다. 앞으로 활동을 넓혀 가며 성과를 꾸준히 확인하고, 그 결과를 매년 파트너, 후원 기관, 함께하는 여성들과 나누겠습니다.",
  },
  corporate: {
    eyebrow: "기업·기관 서비스",
    titleLine: "포용은 소속감에서 시작됩니다.",
    titleEm: "사람은 소속감을 느끼는 일터에 머뭅니다.",
    intro:
      "한국의 일터가 점차 다양해지면서 기업에는 새로운 기회가 열리는 동시에 인사관리 과제도 커지고 있습니다. DandeMo는 다문화 인재의 확보, 조직 적응, 역량 개발, 장기 근속을 지원하는 실질적인 HR 솔루션을 제공합니다.",
    familiarHeading: "이런 인사 과제로 고민하고 계신가요?",
    familiarLead:
      "다문화 인재를 채용하고 함께 일하는 과정에서 많은 기업이 비슷한 어려움을 겪습니다.",
    familiarItems: [
      "조직에 필요한 다문화 인재를 찾기 어렵습니다.",
      "외국인 신입 직원의 초기 적응과 소속감 형성을 지원할 방법이 필요합니다.",
      "관리자가 다양한 문화적 배경의 직원과 소통하고 팀을 이끄는 데 어려움을 겪습니다.",
      "다문화 인재의 육성과 장기 근속을 위해 무엇부터 해야 할지 막막합니다.",
    ],
    connectedHeading: "이 과제들은 서로 연결되어 있습니다.",
    connectedLine:
      "DandeMo는 인재 확보부터 조직 적응, 역량 개발, 장기 근속까지 전 과정을 지원합니다.",
    offers: [
      {
        icon: "01",
        title: "인재 확보 — 다문화 인재 발굴",
        body:
          "다문화·다언어 역량을 갖춘 여성 인재에 대한 이해를 높이고, 관련 커뮤니티와의 접점을 마련할 수 있도록 지원합니다. 채용과 인재 확보 전략에 필요한 다양한 관점과 정보를 제공합니다.",
        tags: "다문화 인재 정보 · 커뮤니티 연계 · 포용적 인재 확보 전략",
      },
      {
        icon: "02",
        title: "조직 적응 — 포용적인 일터 조성",
        body:
          "다문화 직원과 팀이 문화적 차이를 이해하고 원활하게 소통하며 업무 환경에 적응할 수 있도록 지원합니다. 인사팀 및 리더와 함께 조직 특성에 맞는 포용 및 적응 지원 방안을 설계합니다.",
        tags: "다문화 직원 온보딩 · 포용적 리더십 교육 · 팀 워크숍",
        featuredLabel: "대표 프로그램",
        featuredProgram: "다문화 팀을 이끄는 리더십 (Leading Across Cultures)",
      },
      {
        icon: "03",
        title: "인재 육성 — 다문화 인재 역량 개발",
        body:
          "다문화 인재가 조직에서 역량을 발휘하고 지속적으로 성장할 수 있도록 돕습니다. 직원의 경력 개발과 관리자·리더의 다문화 협업 역량을 높이는 실무 중심 프로그램을 제공합니다.",
        tags: "경력 개발 · 코칭 · 멘토링 · 다문화 리더십",
        featuredLabel: "대표 프로그램",
        featuredProgram: "다문화 인재의 직무·경력 준비 (Multicultural Talent Readiness)",
      },
      {
        icon: "04",
        title: "인재 유지 — 마음 건강과 소속감 강화",
        body:
          "다문화 직원이 조직의 지원을 체감하고 소속감을 바탕으로 성장할 수 있도록 돕습니다. 문화적 배경을 고려한 마음 건강 및 심리·정서 지원을 통해 직원이 지속적으로 일하고 싶은 환경을 조성하도록 기업과 협력합니다.",
        tags: "직원 마음 건강 · 심리·정서 지원 · 문화 적응 · 경력 개발 지원",
        featuredLabel: "대표 프로그램",
        featuredProgram: "소속감 및 회복탄력성 강화 (Building Belonging & Resilience)",
      },
    ],
    measureHeading: "성과로 확인하는 포용",
    measureLine1: "포용에 대한 의지를 측정 가능한 성과로 연결합니다.",
    measurePara1:
      "DandeMo는 직원 경험, 마음 건강, 소속감, 역량 개발을 파악하고 조직문화 개선 활동의 성과를 확인할 수 있도록 돕습니다. 필요한 경우 지속가능발전목표(SDGs)와 연계한 성과 측정도 지원합니다.",
    measureLine2: "조직에 맞춘 유연한 협업",
    measurePara2:
      "단회 워크숍부터 장기 협업까지, 조직의 필요에 맞춰 지원 방식과 범위를 설계합니다. 사전 미팅을 통해 조직의 과제를 파악하고 적합한 프로그램과 진행 범위를 함께 논의합니다.",
    measureTags: "성과 평가 · 직원 경험 분석 · 포용 지표 · SDGs 연계",
    ctaLead:
      "우리 조직에 필요한 지원이 궁금하신가요? DandeMo와 함께 적합한 해결 방안과 파일럿 프로그램을 논의해 보세요.",
    ctaLink: "기업·기관 문의하기",
    gateway: {
      eyebrow: "기업·기관 서비스",
      title: "포용을 기회로, 함께 만들어 갑니다.",
      intro:
        "DandeMo는 기업, 공공기관, 지역사회 단체와 협력해 다문화 인재를 위한 지속 가능한 기회를 만들고, 더 포용적인 일터와 지역사회를 함께 만들어 갑니다.",
      corporate: {
        title: "기업 솔루션",
        body:
          "다양한 배경의 인재를 육성하고 다문화 협업 역량을 높여, 누구나 소속감을 느끼는 일터를 만듭니다.",
        cta: "기업 솔루션 살펴보기",
      },
      partnerships: {
        title: "기관 파트너십",
        body:
          "다문화 여성의 역량을 키우고, 사회적 포용·마음 건강·경제 참여를 높이는 프로그램을 함께 만듭니다.",
        cta: "파트너십 기회 살펴보기",
      },
      viewingCorporate: "기업 솔루션 접기",
      viewingPartnerships: "파트너십 기회 접기",
    },
    partnerships: {
      eyebrow: "기관 파트너십",
      heading: "개인의 힘을 키워, 더",
      headingEm: "단단한 지역사회로.",
      intro:
        "공공기관, 대학, 비영리단체, 지역사회 단체와 협력해 다문화 여성을 위한 지속 가능하고 성과가 분명한 프로그램을 설계합니다.",
      challengesHeading: "더 큰 변화가 필요한 영역",
      challengesLead:
        "포용적인 사회를 만들기 위해서는 의미 있는 참여와 성장을 가로막는 장벽을 함께 해소해야 합니다.",
      challengesItems: [
        "다문화 여성은 사회에 적응하고 참여하는 과정에서 여러 장벽에 부딪힙니다.",
        "마음의 어려움은 잘 드러나지 않아, 충분한 지원을 받지 못하는 경우가 많습니다.",
        "가진 역량을 제대로 인정받지 못하고, 원하는 일자리로 이어지는 길도 제한적입니다.",
        "사회적 성과를 측정할 수 있는 지속 가능한 프로그램을 만드는 일은 여전히 과제입니다.",
      ],
      connectedHeading: "지속적인 변화는 함께하는 실천에서 시작됩니다.",
      connectedLine:
        "DandeMo는 기관과 협력해, 포용을 향한 의지가 지속 가능한 사회 변화로 이어지도록 합니다.",
      focusCards: [
        {
          num: "01",
          title: "사회 통합 및 지역사회 개발",
          body: "문화 적응, 지역사회 교류, 상호문화 이해 증진, 사회 참여 확대",
        },
        {
          num: "02",
          title: "마음 건강 및 회복탄력성",
          body: "마음건강 워크숍, 문화적 배경을 고려한 심리사회적 지원, 회복탄력성 강화 프로그램",
        },
        {
          num: "03",
          title: "경력 역량 강화 및 경제 참여",
          body: "취업 준비, 경력단절 여성 재취업 프로그램, 맞춤형 코칭, 직무·커리어 개발",
        },
        {
          num: "04",
          title: "연구 및 사회적 임팩트 자문",
          body: "지역사회 수요 조사, 프로그램 설계, 성과 평가, SDGs 연계 임팩트 측정",
        },
      ],
      outcomesHeading: "오래 이어지는 변화를 만듭니다.",
      outcomesLine1: "개인의 역량 강화에서 의미 있는 사회적 변화로",
      outcomesPara1:
        "DandeMo는 다문화 여성의 사회 통합, 마음 건강, 경제 참여를 높이는 프로그램을 기관과 함께 설계하고 평가합니다. 포용 활동이 측정 가능한 지역사회 성과와 SDGs 달성으로 이어지도록 돕습니다.",
      outcomesLine2: "공동의 목표를 중심으로 설계하는 협력 파트너십",
      outcomesPara2:
        "파일럿 워크숍과 커뮤니티 기반 활동부터 지원 사업, 장기 파트너십까지 지역사회의 필요와 기관의 목표에 맞는 솔루션을 함께 설계하고 운영하며 평가합니다.",
      outcomesTags: "수요 조사 · 프로그램 개발 · 공동 운영 · 임팩트 평가 · SDGs 연계",
      ctaLead: "프로그램 공동 기획이나 파일럿 협업을 논의하고 싶으신가요?",
      ctaLink: "파트너십 문의하기",
    },
  },
  resources: {
    eyebrow: "인사이트",
    titleLine: "인사이트를",
    titleEm: "변화로.",
    intro:
      "다문화 포용, 마음 건강, 경력 개발에 관한 새로운 시선과 실용적인 지식, 엄선된 자료를 만나 보세요. 개인과 기업·기관이 의미 있는 변화를 만들 수 있도록 돕습니다.",
    tabs: {
      newsletter: "뉴스레터",
      assessment: "자가 진단 도구",
      certificate: "경력 개발 과정",
      links: "외부 자료",
    },
    newsletter: {
      eyebrow: "월간 뉴스레터",
      title: "Inclusion in Motion",
      subtitle: "사람, 일터, 그리고 더 포용적인 한국에 관한 시선.",
      body: "다문화 포용, 인재 개발, 지속 가능한 사회적 임팩트 분야의 최신 흐름과 현실적인 과제, 그리고 새로운 기회를 함께 살펴봅니다.",
      cta: "LinkedIn에서 구독하기",
      href: "https://www.linkedin.com/newsletters/inclusion-in-motion-7541677336216162304",
    },
    assessment1Label: "자가 진단 1",
    resilienceTitle: "회복탄력성",
    assessment2Label: "자가 진단 2",
    adaptabilityTitle: "문화 적응력",
    assessmentScopeNote: "본 자가점검은 자기 이해를 돕기 위한 것이며, 의학적 진단이 아닙니다.",
    rateInstruction:
      "각 문항이 현재 나에게 얼마나 해당하는지 선택해 주세요. 1점: 전혀 그렇지 않다 · 5점: 매우 그렇다",
    resilienceQuestions: [
      "큰 어려움을 겪어도 대체로 지나치게 오래 걸리지 않고 회복하는 편입니다.",
      "힘들 때 마음을 기댈 수 있는 사람이 있습니다.",
      "예상치 못한 어려움도 헤쳐 나갈 내면의 힘이 있다고 믿습니다.",
      "스트레스를 받을 때 나에게 도움이 되는 대처 방법을 세 가지 이상 알고 있습니다.",
      "한국 생활이 벅차게 느껴질 때도 내가 중요하게 생각하는 삶의 방향과 목표를 잃지 않습니다.",
    ],
    adaptabilityQuestions: [
      "은행, 의료기관, 행정 서비스 등 한국의 일상생활에 필요한 서비스를 비교적 편하게 이용할 수 있습니다.",
      "한국어로 필요한 것을 전달할 수 있거나, 언어 소통이 어려울 때 활용할 방법을 알고 있습니다.",
      "한국에 온 이후 의미 있는 인간관계를 어느 정도 형성했습니다.",
      "한국 생활에 적응하면서도 나의 문화적 정체성을 지킬 수 있다고 느낍니다.",
      "내가 사는 지역에서 대체로 안전함과 안정감을 느낍니다.",
    ],
    submit: "결과 보기",
    answeredTemplate: "{n}/{m} 문항 응답",
    resultLabelStrong: "양호",
    resultLabelDeveloping: "성장 단계",
    resultLabelNeedsSupport: "집중 지원 권장",
    resultResilience: "회복탄력성",
    resultAdaptability: "문화 적응력",
    resultStrong:
      "{title} 점수는 든든한 강점을 보여 주고 있습니다. DandeMo가 다음 목표를 향해 나아가실 수 있도록 그 힘을 함께 키워 드리겠습니다.",
    resultDeveloping:
      "이미 기반이 잡혀 있습니다. {title} 영역에 맞는 지원을 더하면 성장 속도를 한층 높일 수 있습니다.",
    resultNeeds:
      "이 영역은 한 번 더 세심한 관심을 기울이시면 좋습니다. DandeMo의 {title} 프로그램은 바로 이 단계를 위해 마련되었습니다.",
    discussLink: "컨설턴트와 이야기해 보시기 바랍니다",
    availableLead: "영어·",
    availableMid: "·",
    availableTail: "로 이용할 수 있습니다.",
    toolsLink: "다국어 자가 진단 도구 바로가기",
    certHeading: "다문화 여성 경력 개발 과정",
    certIntro:
      "한국에서 경력을 쌓거나 다시 시작하려는 다문화 여성을 위한 4개 교육 모듈의 체계적인 과정입니다. 모든 모듈을 이수하면 DandeMo 명의의 디지털 수료증을 받을 수 있습니다.",
    certMeta: "모듈 4개 · 약 8시간 · 디지털 수료증",
    certModules: [
      {
        code: "CE-01",
        title: "새로운 문화 속에서 나의 직업 정체성 찾기",
        desc:
          "글로벌 경험을 한국 취업 시장에서 경쟁력 있는 강점으로 바라보는 시각을 기릅니다. 문화적 맥락에 맞게 나의 가치를 표현하는 방법도 함께 익힙니다.",
        duration: "1.5시간",
        level: "기초",
      },
      {
        code: "CE-02",
        title: "한국의 직장 문화 이해하기",
        desc:
          "위계질서, 소통 방식, 말하지 않아도 통하는 기대치를 이해합니다. 첫날부터 제 역할을 다할 자신감을 키웁니다.",
        duration: "2시간",
        level: "중급",
      },
      {
        code: "CE-03",
        title: "다문화 여성을 위한 경력 전환 전략",
        desc:
          "다양한 분야에 활용할 수 있는 핵심 역량을 찾고, 새로운 커리어 경로를 그리고, 낯선 시장에서 커리어 전환을 실행하는 실질적인 틀을 배웁니다.",
        duration: "2.5시간",
        level: "중급",
      },
      {
        code: "CE-04",
        title: "다문화 환경에서의 리더십과 협상",
        desc:
          "문화마다 다르게 작동하는 힘의 흐름을 분명히 이해하고 자신 있게 대처하는 법을 익히며, 나만의 리더십 목소리와 협상 방식을 키워 나갑니다.",
        duration: "2시간",
        level: "고급",
      },
    ],
    moduleEnroll: "이 모듈 수강 신청",
    moduleQuestion: "질문하기",
    certCompleteHeading: "4개 교육 모듈을 모두 이수하면",
    certCompleteText:
      "DandeMo 명의의 디지털 수료증을 받을 수 있습니다.",
    startFull: "교육 과정 문의하기",
    linksHeading: "유용한 외부 지원 정보",
    linksIntro:
      "한국에 거주하는 다문화·이주 여성을 위해 정부 서비스, 지원 기관, 커뮤니티 관련 정보를 정리했습니다. 이용 전 각 기관의 최신 안내를 확인해 주세요.",
    externalCategories: [
      {
        icon: "⚖️",
        category: "법률·체류",
        links: [
          {
            label: "하이코리아(HiKorea)",
            url: "https://www.hikorea.go.kr",
            desc: "비자·체류 자격, 체류 관련 민원, 귀화 관련 안내",
          },
          {
            label: "대한법률구조공단",
            url: "https://www.klac.or.kr",
            desc: "가족·노동 문제 등 법률 상담 및 법률구조 안내",
          },
          {
            label: "다문화가족지원센터·가족센터 찾기",
            url: "https://www.liveinkorea.kr",
            desc: "가까운 가족센터와 다문화가족 지원 서비스를 확인할 수 있습니다.",
          },
        ],
      },
      {
        icon: "🧠",
        category: "마음 건강·상담",
        links: [
          {
            label: "서울외국인주민센터 (Seoul Foreign Resident Center)",
            url: "https://www.facebook.com/SeoulForeignResidentCenter",
            desc: "외국인 주민을 위한 다양한 정보와 지원 서비스",
          },
          {
            label: "서울이주여성상담센터",
            url: "https://mcfamily.or.kr/en/guide/center/family",
            desc: "이주여성을 위한 다국어 상담 및 지원 안내",
          },
          {
            label: "한국에 사는 외국인의 마음 건강과 힐링 — Dandelion Mindeulle",
            url: "https://www.instagram.com/dandelion.mindeulle/",
            desc: "한국 생활 속 마음 돌봄과 자기 성찰을 위한 콘텐츠",
          },
        ],
      },
      {
        icon: "💼",
        category: "경력 개발·취업",
        links: [
          {
            label: "한국고용정보원 (Korea Employment Information Service)",
            url: "https://www.work.go.kr",
            desc: "채용 정보, 진로 상담 및 직업훈련 관련 정보",
          },
          {
            label: "KOWORK — 외국인을 위한 한국 취업 정보",
            url: "https://kowork.kr/",
            desc: "한국 내 외국인 대상 채용 정보",
          },
          {
            label: "외국계 기업 채용 (PeopleNJob)",
            url: "https://www.peoplenjob.com/",
            desc: "외국계 기업의 채용 공고",
          },
        ],
      },
      {
        icon: "🤝",
        category: "커뮤니티·정착",
        links: [
          {
            label: "Seoul International Women's Association (SIWA)",
            url: "https://siwakorea.com/",
            desc: "다양한 국적의 여성을 위한 교류, 봉사 및 권익 증진 활동",
          },
          {
            label: "서울 외국인 포털 (Seoul Foreigner Portal)",
            url: "https://global.seoul.go.kr",
            desc: "서울에 거주하는 외국인을 위한 생활 정보와 지원 서비스 안내",
          },
          {
            label: "사회통합정보망 (Socinet)",
            url: "https://www.socinet.go.kr/",
            desc: "한국 사회통합 프로그램",
          },
        ],
      },
    ],
    suggestLead:
      "함께 나누면 좋을 지원 기관이나 자료가 있으신가요? 유용한 정보를 제안해 주세요.",
    suggestLink: "자료 제안하기",
  },
  stories: {
    eyebrow: "DandeMo를 만든 이야기들",
    titleLine: "모든 여정은",
    titleEm: "저마다 다릅니다",
    intro:
      "이야기들은 DandeMo의 접근 방식에 바탕이 된 개별 코칭과 상담 경험을 담고 있습니다.",
    testimonials: [
      {
        quote:
          "한국 생활이 자꾸만 서툴게 느껴졌던 제가, DandeMo를 만나 그동안 이뤄 온 것들을 비로소 바라볼 수 있었습니다. 든든한 커뮤니티와 방향, 그리고 나 자신까지 되찾았습니다.",
        name: "Maria C.",
        role: "두 아이를 둔 다문화 엄마, 서울",
      },
      {
        quote:
          "가족의 이주를 위해 몇 년 동안 커리어를 멈췄지만, DandeMo와 함께하며 낯선 나라에서도 제 방식대로 다시 시작할 수 있는 자신감과 방법을 얻었습니다.",
        name: "Aisha T.",
        role: "운영 매니저, 부산",
      },
      {
        quote:
          "코칭이 이렇게 마음에 깊이 닿을 줄은 몰랐습니다. 결혼으로 한국에 정착했지만 외국 출신이라는 정체성도 소중한 저의 삶을 온전히 이해해 주고, 두 모습을 모두 존중할 수 있도록 이끌어 주었습니다.",
        name: "Elena V.",
        role: "교육자 겸 사업가, 인천",
      },
    ],
    closingHeading: "한 사람의 경험에서 조직의 임팩트로.",
    closingText:
      "알맞은 인재를 찾는 일부터 사람이 성장하고 머물 수 있도록 돕는 일까지, DandeMo는 다문화 직원의 여정 전체를 함께합니다.",
  },
  contact: {
    eyebrow: "문의하기",
    titleLine: "함께",
    titleEm: "이야기를 시작해요",
    paragraphs: [
      "새로운 시작은 대화에서부터입니다.",
      "개인의 성장과 경력 개발, 직원의 마음 건강, 기업·기관 협력에 대해 궁금한 점이 있으시면 편하게 문의해 주세요.",
      "현재의 고민과 필요한 지원을 함께 살펴보고 적합한 방향을 논의합니다.",
    ],
    connectHeading: "문의 방법",
    card1: {
      title: "사전 상담 신청",
      description:
        "프로그램이나 협력에 대해 궁금한 점이 있으신가요? 필요한 지원이나 문의 내용을 간단히 알려 주세요.",
      label: "무료 20분 사전 상담 신청",
      href: "/consult/?lang=ko",
    },
    card2: {
      title: "카카오톡으로 문의하기",
      description: "카카오톡으로도 편하게 문의하실 수 있습니다.",
      label: "카카오톡 1:1 문의",
      href: "http://pf.kakao.com/_xfDVxmX/chat",
    },
    metaLabels: { email: "이메일", basedIn: "활동 지역", languages: "지원 언어" },
    basedInValue: "대한민국 서울을 기반으로 활동",
    languagesValue: ["English", "한국어", "中文", "Tiếng Việt"],
  },
  faq: {
    eyebrow: "FAQ",
    heading: "자주 묻는 질문",
    items: [
      {
        q: "DandeMo는 어떤 일을 하나요?",
        a: "DandeMo는 한국에서 통합 인재 개발, 조직 컨설팅, 기관 파트너십을 통해 다문화 포용을 실현하는 컨설팅입니다.",
      },
      {
        q: "DandeMo는 정부 기관과도 협력하나요?",
        a: "네. 정부 기관, 다문화가족지원센터, 대학, 지역사회 단체와 함께 다문화 포용과 역량 강화를 위한 프로그램을 만들어 가고 있습니다.",
      },
      {
        q: "다문화 일터를 위한 교육도 제공하나요?",
        a: "네. 문화 간 소통, 포용적 리더십, 구성원 적응·통합, 다문화 인재 개발을 주제로 한 맞춤형 교육, 코칭, 컨설팅을 제공합니다.",
      },
      {
        q: "다문화 여성은 어떻게 지원하나요?",
        a: "맞춤형 지원과 협력 프로그램을 통해 문화적 정착·통합, 마음 건강, 경력 개발 및 역량 강화를 하나로 잇는 통합적 접근으로 함께합니다.",
      },
      {
        q: "기업이나 기관이 다문화 여성 대상 프로그램을 후원할 수 있나요?",
        a: "네. 예비 파트너와 함께 후원 워크숍, 경력 개발 이니셔티브, 마음 건강 프로그램, 소셜 임팩트 파트너십을 논의하고 추진합니다.",
      },
      {
        q: "어떤 언어로 지원하나요?",
        a: "DandeMo 전문 네트워크는 영어, 한국어, 중국어를 지원합니다. 프로그램 필요에 따라 추가 언어 지원도 논의할 수 있습니다.",
      },
    ],
  },
  footer: {
    tagline: "다시 일어서는 힘, 새로운 기회로",
    description:
      "다문화·이주 여성의 역량을 키우고, 포용적인 일터를 조성하며, 한국에서 의미 있는 기회를 만들어 가는 소셜 임팩트 이니셔티브입니다.",
    columns: [
      {
        heading: "서비스",
        links: [
          { label: "정착 지원", href: "#services" },
          { label: "마음 건강", href: "#services" },
          { label: "경력 개발 및 역량 강화", href: "#services" },
          { label: "조직 파트너십", href: "#corporate" },
        ],
      },
      {
        heading: "둘러보기",
        links: [
          { label: "DandeMo 소개", href: "#about" },
          { label: "커뮤니티", href: "#community" },
          { label: "인사이트", href: "#resources" },
          { label: "자주 묻는 질문", href: "#faq" },
        ],
      },
      {
        heading: "소통하기",
        links: [
          { label: "LinkedIn", href: "https://www.linkedin.com/company/dandemo" },
          { label: "Facebook", href: "https://www.facebook.com/dandemo.official" },
          { label: "Instagram", href: "https://www.instagram.com/dandemo.official/" },
          { label: "KakaoTalk", href: "http://pf.kakao.com/_xfDVxmX" },
        ],
      },
    ],
    copyrightLine1:
      "Copyright © 2026. 이 웹사이트와 모든 콘텐츠의 저작권은 DandeMo에 있습니다. All rights reserved.",
    copyrightLine2:
      "DandeMo의 서면 허가 없이 콘텐츠의 전부 또는 일부를 어떠한 형태로든 재배포하거나 복제할 수 없습니다.",
    privacyPolicy: "개인정보 처리방침",
    disclaimer: "면책 고지",
    termsOfUse: "이용약관",
    modals: {
      privacy: {
        eyebrow: "개인정보 처리방침",
        heading: "개인정보 처리 방법",
        items: [
          {
            title: "수집하는 정보",
            body:
              "웹사이트를 통해 문의하시면 성함, 이메일 주소, 메시지에 남겨 주신 내용을 수집합니다. 관심 분야나 희망 언어를 선택하셨다면 그 정보도 함께 수집합니다.",
          },
          {
            title: "개인정보 이용 목적",
            body:
              "수집한 정보는 문의에 답변하고 요청하신 서비스를 제공하기 위한 목적으로만 이용합니다. 마케팅 목적으로 개인정보를 제3자에게 판매, 대여, 공유하지 않습니다.",
          },
          {
            title: "개인정보 보관",
            body:
              "개인정보는 안전하게 보관하며, 수집 목적을 달성하는 데 필요한 기간 또는 관련 법령이 요구하는 기간 동안만 보유합니다.",
          },
          {
            title: "이용자의 권리",
            body:
              "이용자는 언제든지 본인의 개인정보를 조회, 정정하거나 삭제를 요청할 권리가 있습니다. 권리를 행사하려면 hello@dandemo.page로 연락해 주시기 바랍니다.",
          },
          {
            title: "문의",
            body:
              "개인정보 처리방침에 대해 궁금한 점이 있으시면 hello@dandemo.page로 문의해 주시기 바랍니다.",
          },
        ],
        updated: "최종 업데이트: 2026년 9월",
      },
      disclaimer: {
        eyebrow: "면책 고지",
        heading: "중요 안내",
        items: [
          {
            title: "일반 정보 제공 목적",
            body:
              "이 웹사이트의 콘텐츠는 일반적인 정보 제공을 목적으로 합니다. 전문적인 법률, 재무, 의료 또는 심리 상담 조언을 의미하지 않습니다. DandeMo는 이 사이트에 담긴 정보의 완전성, 정확성, 적합성에 대해 명시적이든 묵시적이든 어떠한 보증도 하지 않습니다.",
          },
          {
            title: "전문적 관계의 성립 없음",
            body:
              "이 웹사이트를 방문하거나 문의를 남기신다고 해서 이용자와 DandeMo 사이에 전문적 또는 계약적 관계가 생기는 것은 아닙니다. 공식적인 협업은 서비스 계약을 체결한 시점부터 시작됩니다.",
          },
          {
            title: "외부 링크",
            body:
              "이 웹사이트에는 이용자의 편의를 위해 제3자 웹사이트로의 링크가 포함될 수 있습니다. DandeMo는 외부 사이트의 콘텐츠, 개인정보 처리 방식, 정확성을 보증하거나 책임지지 않습니다.",
          },
          {
            title: "책임의 제한",
            body:
              "법이 허용하는 최대한의 범위에서, DandeMo는 이 웹사이트의 이용 또는 여기에 담긴 정보의 신뢰로 발생하는 어떤 손실이나 손해에 대해서도 책임을 지지 않습니다.",
          },
          {
            title: "면책 고지의 변경",
            body:
              "DandeMo는 언제든지 이 면책 고지를 업데이트할 권리가 있습니다. 변경 후에도 웹사이트를 계속 이용하시면 개정된 내용에 동의하신 것으로 봅니다.",
          },
        ],
        updated: "최종 업데이트: 2026년 9월",
      },
      terms: {
        eyebrow: "이용약관",
        heading: "이용약관",
        items: [
          {
            title: "약관의 동의",
            body:
              "이 웹사이트에 접속하고 이용하시면 본 이용약관에 동의하신 것으로 봅니다. 동의하지 않으시면 웹사이트를 이용하지 말아 주시기 바랍니다.",
          },
          {
            title: "콘텐츠의 이용",
            body:
              "이 웹사이트의 모든 콘텐츠(텍스트, 이미지, 그래픽, 디자인 포함)는 DandeMo의 자산이며 관련 저작권법의 보호를 받습니다. DandeMo의 사전 서면 허가 없이 어떤 콘텐츠도 복제, 배포하거나 이용할 수 없습니다.",
          },
          {
            title: "허용되는 이용",
            body:
              "이 웹사이트는 개인적이고 비상업적인 용도로만 이용할 수 있습니다. 불법적인 목적으로 이용하거나, 웹사이트를 손상·중단·저해하거나 다른 이용자의 접속을 방해하는 방식으로 이용하지 않기로 동의합니다.",
          },
          {
            title: "지식재산권",
            body:
              "DandeMo의 이름, 로고 및 관련 모든 표지는 DandeMo의 지식재산입니다. 명시적인 서면 동의 없이 이러한 표지를 사용할 수 있는 권한은 이 웹사이트 어디에도 부여되어 있지 않습니다.",
          },
          {
            title: "문의 및 커뮤니케이션",
            body:
              "문의 양식을 통해 제출된 정보는 문의에 답변하기 위한 목적으로만 이용됩니다. 개인정보 처리에 대한 자세한 내용은 개인정보 처리방침을 참고해 주시기 바랍니다.",
          },
          {
            title: "준거법",
            body:
              "본 이용약관은 대한민국 법률을 준거법으로 합니다. 웹사이트 이용과 관련하여 발생하는 분쟁은 대한민국 법원의 관할에 따라 해결됩니다.",
          },
          {
            title: "약관의 변경",
            body:
              "DandeMo는 언제든지 본 이용약관을 업데이트할 권리가 있습니다. 변경 후에도 웹사이트를 계속 이용하시면 개정된 약관에 동의하신 것으로 봅니다.",
          },
        ],
        updated: "최종 업데이트: 2026년 9월",
      },
    },
  },
};
