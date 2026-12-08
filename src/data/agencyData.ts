export type ServiceType = 'MC' | 'DJ' | '공연' | '행사기획';

export type ArtistCategory =
  | '전체'
  | '가수 · 보컬'
  | '라이브 밴드'
  | '퍼포먼스 · 댄스'
  | '클래식 · 국악';

export type PortfolioCategory =
  | '전체'
  | 'MC · 축제'
  | 'MC · 기념식·의전'
  | 'DJ · 페스티벌'
  | '해외 행사';

export interface CoreValue {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface BusinessService {
  index: string;
  title: string;
  serviceTag: ServiceType;
  target: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export interface McDjPhotoItem {
  id: string;
  track: 'MC' | 'DJ';
  role: string;
  title: string;
  caption: string;
  image: string;
  position: string;
}

export interface ArtistBookingCategory {
  id: string;
  name: string;
  category: Exclude<ArtistCategory, '전체'>;
  genre: string;
  recommendedFor: string;
  description: string;
  image: string;
  position: string;
}

export interface PortfolioCase {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, '전체'>;
  scope: '국내' | '해외';
  location: string;
  period: string;
  clientOrHost: string;
  role: string;
  summary: string;
  credits: string[];
  galleryImages: { src: string; alt: string; position?: string }[];
  image: string;
  position: string;
}

export interface InfoTopic {
  id: 'privacy' | 'terms';
  title: string;
  subtitle: string;
  items: { heading: string; detail: string }[];
}

export const AGENCY_IMAGES = {
  portraitSuitCutout: '/src/assets/portfolio/portrait_suit_cutout.png',
  portraitSpotlightSeated: '/src/assets/portfolio/portrait_spotlight_seated.png',
  mcVoiceDarkPortrait: '/src/assets/portfolio/mc_voice_dark_portrait.jpg',
  mcBwEditorial: '/src/assets/portfolio/mc_bw_editorial.jpg',
  mcSpotlightSunglasses: '/src/assets/portfolio/mc_spotlight_sunglasses.jpg',
  mcSeatedChairFull: '/src/assets/portfolio/mc_seated_chair_full.jpg',
  mcGokseongRoseStage: '/src/assets/portfolio/mc_gokseong_rose_stage.jpg',
  mcWarmStageMic: '/src/assets/portfolio/mc_warm_stage_mic.jpg',
  mcOrangeOutdoor: '/src/assets/portfolio/mc_orange_outdoor.jpg',
  mcCheckSuitMic: '/src/assets/portfolio/mc_check_suit_mic.jpg',
  mcGoldenRoseStage: '/src/assets/portfolio/mc_golden_rose_stage.jpg',
  mcWorkshopLecture: '/src/assets/portfolio/mc_workshop_lecture.jpg',
  mcOutdoorDayStage: '/src/assets/portfolio/mc_outdoor_day_stage.jpg',
  artistAcousticBandStage: '/src/assets/portfolio/artist_acoustic_band_stage.jpg',
  artistConcertStage: '/src/assets/portfolio/artist_concert_stage.jpg',
  artistDancePerformanceStage: '/src/assets/portfolio/artist_dance_performance_stage.jpg',
  djTaiwanMainstage: '/src/assets/portfolio/dj_taiwan_mainstage.jpg',
  djNeonDecksBlue: '/src/assets/portfolio/dj_neon_decks_blue.jpg',
  djNightCrowdWide: '/src/assets/portfolio/dj_night_crowd_wide.jpg',
  djCrowdCloseup: '/src/assets/portfolio/dj_crowd_closeup.jpg',
  djSmokeFestival: '/src/assets/portfolio/dj_smoke_festival.jpg',
  djNightCheers: '/src/assets/portfolio/dj_night_cheers.jpg',
  djWaterBeachCrowd: '/src/assets/portfolio/dj_water_beach_crowd.jpg',
  studioSofaShadow: '/src/assets/portfolio/studio_sofa_shadow.jpg',
  studioSofaCloseup: '/src/assets/portfolio/studio_sofa_closeup.jpg',
  djPortraitWhite52: '/src/assets/portfolio/dj_portrait_white52.jpg',
  djPortraitCamo: '/src/assets/portfolio/dj_portrait_camo.jpg',
  gearOpusQuad: '/src/assets/portfolio/gear_pioneer_opusquad.png',
  gearOmnisDuo: '/src/assets/portfolio/gear_pioneer_omnisduo.png',
};

export const DIRECTOR_PROFILE = {
  companyName: 'ONE PLUS COMPANY',
  slogan: 'ONE EVENT, PLUS VALUE.',
  subSlogan: '행사의 가치를 더하다.',
  domain: 'basedjs.com',
  nameKo: '양철원',
  nameEn: 'YANG CHEOLWON',
  stageTitle: 'MC · DJ ONE',
  tagline: '관객과 호흡하는 MC · 무대를 움직이는 DJ',
  statement:
    '현장을 읽는 센스 있는 진행, 언제나 무대에서 관객과 함께 소통해왔습니다. 함께한 무대에서 검증된 실력으로 행사의 품격을 올려드립니다.',
  closingQuote: '후회 없는 선택, 무대에 감성과 영혼을 담아 내겠습니다.',
  phoneDisplay: '010-5804-9396',
  phoneHref: 'tel:01058049396',
  email: 'ycw0324@naver.com',
  emailHref: 'mailto:ycw0324@naver.com',
  instagram: [
    {
      handle: '@mcdj.one',
      label: 'MC · DJ 공식',
      url: 'https://www.instagram.com/mcdj.one',
    },
    {
      handle: '@djone.official',
      label: 'DJ ONE 공식',
      url: 'https://www.instagram.com/djone.official',
    },
  ],
};

export const HISTORY_METRICS = [
  { value: '19년', label: '진행 경력' },
  { value: '15,000+', label: '진행한 무대' },
  { value: '10,000+', label: '함께한 고객' },
];

export const ABOUT_CAREER = {
  current: [
    '현) 프리랜서 전문 MC',
    '현) Festival EDM DJ & PRODUCER',
    '현) 전국 이벤트 MC협회 정회원',
    '현) 광주 MC Family 회장',
  ],
  former: [
    '전) KBC · MBC 전문 방송 리포터',
    "전) TBN 광주교통방송 'tbn 차차차' DJ 게스트",
    '전) 2018 명량 대첩 축제 강강술래 BAM 음악 연출',
    '전) 2019 제1회 해남 미남축제 음악감독',
  ],
};

export const CORE_VALUES: CoreValue[] = [
  {
    index: '01',
    title: '전문성',
    subtitle: '19년 현장 경력 · 방송 리포터 출신',
    description:
      'KBC·MBC 전문 방송 리포터와 음악감독 이력을 갖춘 MC·DJ ONE이 직접 무대 구성, 음향 큐, 진행 템포를 디렉팅합니다.',
  },
  {
    index: '02',
    title: '신뢰감',
    subtitle: '15,000+ 무대 · 10,000+ 고객',
    description:
      '국제 대회 아나운싱과 지자체 대표 축제, 글로벌 기업 행사까지 다년간 현장에서 검증된 진행 신뢰도를 바탕으로 소통합니다.',
  },
  {
    index: '03',
    title: '책임감',
    subtitle: '음악 연출 · 테크니컬 체크',
    description:
      '장비 스펙과 현장 음향 라인 점검부터 오프닝·클로징까지 직접 책임지는 운영으로 주최 측의 현장 부담을 덜어드립니다.',
  },
  {
    index: '04',
    title: '차별화된 연출',
    subtitle: '관객과 호흡하는 MC × EDM DJ',
    description:
      '격식 있는 공식 의전·기념식 진행과 페스티벌형 라이브 DJ 퍼포먼스를 한 팀 안에서 유기적으로 연결합니다.',
  },
];

export const KEY_CLIENTS = [
  {
    title: '기업 및 글로벌 인센티브 행사',
    detail:
      '홍콩·마카오(MetLife), 일본 오키나와·이시가키(라이나), 대만 타이페이(AIA APP·라이나), 베트남 나트랑(유니시티 코리아·굿리치), 한국 야쿠르트 hy대회 등',
  },
  {
    title: '지자체 및 지역 대표 축제',
    detail:
      '추억의 7080 충장 축제, 함평 나비 대축제, 곡성 세계 장미 축제, 장흥 물축제, 군산 시간여행 축제 등 전국 다수 축제',
  },
  {
    title: '국가·국제·공공 의전 행사',
    detail:
      '광주 하계유니버시아드, 한국-남아시아 문화 장관 회의, 부산 국제영화제 특별전시관, 미스코리아 본선·예선 아나운싱',
  },
  {
    title: '공연 및 이벤트 기획사 협력',
    detail:
      '전문 MC·DJ 파견, 가수·공연팀 섭외 연계, 페스티벌 및 기업 행사 무대 현장 진행',
  },
];

export const BUSINESS_SERVICES: BusinessService[] = [
  {
    index: '01',
    title: '행사기획 및 현장 운영',
    serviceTag: '행사기획',
    target: '기업행사 · 공공기관 · 지자체 축제',
    description:
      '19년간 축적한 축제 음악감독 및 현장 진행 경험을 바탕으로 타임테이블 구성, 무대 연출, 현장 음향·진행 동선을 일관되게 조율합니다.',
    deliverables: [
      '공식 행사 · 축제 타임테이블 및 진행 연출',
      '음악 연출 · 테크니컬 음향 라이더 조율',
      '대한민국 전국 및 해외 현장 직접 출장 수행',
    ],
    featured: true,
  },
  {
    index: '02',
    title: '전문 MC 및 DJ 진행',
    serviceTag: 'MC',
    target: 'MC · DJ ONE (대표 양철원 직접 진행)',
    description:
      '공식 의전, 개막식 아나운싱, 축제 무대 MC부터 하우스(House) 중심의 Festival EDM DJ 퍼포먼스까지 행사 분위기에 맞춰 직접 진행합니다.',
    deliverables: [
      '축제 · 기념식 · 국제회의 공식 아나운서 및 MC 진행',
      'Festival EDM · 하우스 장르 중심 라이브 DJ 셋',
      'Pioneer Opusquad / Omnis duo 기반 전문 세팅',
    ],
  },
  {
    index: '03',
    title: '가수 및 공연팀 섭외',
    serviceTag: '공연',
    target: '가수 · 라이브 밴드 · 댄스 · 퍼포먼스',
    description:
      '행사 성격과 예산 범위에 맞추어 초청 가수, 라이브 밴드, 댄스 퍼포먼스 팀, 클래식·국악 공연팀 섭외를 행사 진행과 함께 원스톱으로 연계합니다.',
    deliverables: [
      '가수 · 보컬 · 밴드 · 퍼포먼스 팀 맞춤형 섭외 제안',
      '공연팀 무대 전환 및 MC 소개 코멘트 유기적 연동',
      '현장 마이크·모니터·음향 체크 협업',
    ],
  },
  {
    index: '04',
    title: '국내외 기업행사 및 페스티벌',
    serviceTag: 'DJ',
    target: '대한민국 전국 · 홍콩 · 일본 · 대만 · 베트남',
    description:
      '국내 대형 지역 축제와 스포츠 응원전은 물론, 홍콩·마카오·일본·대만·베트남 등 해외 기업 인센티브 행사와 비치 페스티벌 무대를 다수 수행해왔습니다.',
    deliverables: [
      '해외 인센티브 투어 및 글로벌 브랜드 갈라/파티 진행',
      '야외 대형 워터 · 비어 · 미디어아트 페스티벌 DJ 셋',
      '일정·장소·예산에 맞춘 유연한 해외 출장 대응',
    ],
    featured: true,
  },
];

export const MC_STORY_DATA = {
  festivals: [
    '2019 속초 실향민 역사문화 축제',
    '2023 고창 문화도시 치유문화축제',
    '2023 빛가람 페스티벌',
    '2023 서창 억새 축제',
    '2023 화순 고인돌 가을꽃 축제',
    '제6~16회 추억의 7080 충장 축제',
    '제12회 부산 차이나타운 특구 축제',
    '제5 · 7회 조선대학교 장미 축제',
    '제12~18회 함평 나비 대축제',
    '제13회 구례 산수유 꽃 축제',
    '제8~10회 나주 영산포 홍어 축제',
    '제15회 곡성 세계 장미 축제',
    '제40회 강진 청자 축제',
    '제19 · 25회 남도 음식문화 큰 잔치',
    "제13 · 19회 곡성 심청 '효'문화 대축제 개막식 아나운서 및 진행",
    '제15회 장성 홍길동 축제',
    '제15회 서편제 보성 소리 축제',
    '제47회 여수 거북선 축제(진남제) 통제영 길놀이',
    '제19회 2010 남아공 월드컵 응원전 MC(영광군 · 고흥군 · 통합 창원시)',
    '2014 · 2017 완주 와일드푸드 축제',
    '2014 · 2022 장수 한우랑 사과랑 축제 등 다수',
  ],
  ceremonies: [
    '2023 광주 청년 주간',
    '2011 미스코리아 선발대회 지역예선 아나운서',
    '2021 미스코리아 경기 · 인천 본선 아나운서',
    "제20회 부산 국제영화제 '스타워즈' 특별전시관",
    'ACE Fair 2010 "ACE Content Award" 아나운서',
    '제1회 광주교육대학교 성년의 날 기념행사 MC',
    '제33회 흰 지팡이의 날 기념식',
    '제16회 전라남도 여성대회 아나운서',
    '제28회 광주 하계유니버시아드 성화봉송 아나운서',
    '제28회 광주 하계유니버시아드 축구 장내 아나운서',
    '제2회 한국-남아시아 문화 장관 회의 오찬 진행',
  ],
};

export const DJ_STORY_DATA = {
  festivals: [
    '2019 전주 가맥 축제',
    '2022 · 2023 · 2025 · 2026 군산 시간여행 축제',
    '2022 광주 비어페스티벌',
    '2023 광주 미디어아트 페스티벌',
    '2023 순천 푸드아트 페스티벌',
    '2023 대전 0시축제 월드디제이 페스티벌',
    '2024 여수 UFO 페스티벌',
    '2024 · 2025 장흥 물축제 글로벌 워터월드',
    '2024 전남 캠핑관광 박람회',
    '2024 원주 맥주 페스티벌',
    '2025 논산 양촌 곶감 축제',
    '2025 홍의 장군 축제',
    '2026 곡성 장미축제 퍼레이드',
  ],
  specialEvents: [
    '2019 FIFA U-20 남자월드컵 응원전',
    '2022 터프머더 코리아 in 보령',
    '2025 G-Artience 커넥팅 위크',
    '한국 야쿠르트 hy대회',
  ],
  overseas: [
    '2024 베트남 나트랑 비치 페스티벌',
    '홍콩 · 마카오 (MetLife)',
    '일본 오키나와 · 이시가키 (라이나)',
    '대만 타이페이 (AIA APP · 라이나)',
    '베트남 나트랑 (유니시티 코리아 · 굿리치) 등 다수',
  ],
};

export const DJ_TECH_RIDER = {
  title: 'DJ ONE TECH RIDER',
  setList: {
    heading: 'SET LIST',
    detail: '타임 테이블에 맞춰 진행 곡 수 약 50~60곡, 하우스(House) 장르 중심',
  },
  equipment: [
    {
      name: 'Pioneer Opusquad',
      note: '메인 프로페셔널 DJ 시스템',
      image: AGENCY_IMAGES.gearOpusQuad,
    },
    {
      name: 'Pioneer Omnis duo',
      note: '모바일 · 포터블 DJ 시스템',
      image: AGENCY_IMAGES.gearOmnisDuo,
    },
  ],
  siteRequirements: [
    '연결라인 캐논잭(XLR) 2개',
    '전원선 1개',
    '디제이 장비 주변 모니터 스피커 (상황에 따라 필요)',
    'MIC 1개 필요',
  ],
};

export const MC_DJ_GALLERY: McDjPhotoItem[] = [
  {
    id: 'mc-rose-festival',
    track: 'MC',
    role: 'MC PHOTO · 대표 축제',
    title: '제15회 곡성 세계장미축제 메인 스테이지',
    caption: '현장을 읽는 센스 있는 진행, 관객과 직접 호흡하는 야외 축제 메인 MC 무대',
    image: AGENCY_IMAGES.mcGokseongRoseStage,
    position: 'center 20%',
  },
  {
    id: 'mc-voice-mic',
    track: 'MC',
    role: 'THE VOICE OF THE MIC',
    title: '공식 행사 · 의전 아나운싱 프로필',
    caption: '기념식, 국제 회의, 아나운싱 등 격식과 안정감이 요구되는 공식 행사 진행',
    image: AGENCY_IMAGES.mcVoiceDarkPortrait,
    position: 'center top',
  },
  {
    id: 'mc-ceremony-suit',
    track: 'MC',
    role: 'MC PHOTO · 공식 행사',
    title: '기념식 · 기업행사 공식 MC 진행',
    caption: '행사 큐시트와 현장 분위기에 맞춰 완급을 조절하는 포멀 스테이지 진행',
    image: AGENCY_IMAGES.mcCheckSuitMic,
    position: 'center top',
  },
  {
    id: 'dj-taiwan-stage',
    track: 'DJ',
    role: 'DJ PHOTO · 해외 · 페스티벌',
    title: 'DJ ONE 해외 · 대형 스테이지 라이브',
    caption: '대만 타이페이, 베트남 나트랑 비치 페스티벌, 국내 주요 페스티벌 메인 무대',
    image: AGENCY_IMAGES.djTaiwanMainstage,
    position: 'center 25%',
  },
  {
    id: 'dj-neon-decks',
    track: 'DJ',
    role: 'ENERGY OF STAGE',
    title: '라이브 믹싱 & 하우스 셋 퍼포먼스',
    caption: '타임 테이블에 맞춘 하우스(House) 중심 선곡과 현장 에너지 빌드업',
    image: AGENCY_IMAGES.djNeonDecksBlue,
    position: 'center 20%',
  },
  {
    id: 'dj-festival-crowd',
    track: 'DJ',
    role: 'DJ PHOTO · 페스티벌 현장',
    title: '관객과 하나 되는 야외 페스티벌 피날레',
    caption: '장흥 물축제, 군산 시간여행 축제 등 대규모 야외 페스티벌 현장 호흡',
    image: AGENCY_IMAGES.djNightCrowdWide,
    position: 'center center',
  },
];

export const ARTIST_CATEGORIES: ArtistCategory[] = [
  '전체',
  '가수 · 보컬',
  '라이브 밴드',
  '퍼포먼스 · 댄스',
  '클래식 · 국악',
];

export const ARTIST_ROSTER: ArtistBookingCategory[] = [
  {
    id: 'booking-vocal',
    name: '초청 가수 · 보컬 섭외',
    category: '가수 · 보컬',
    genre: '대중가요 · 발라드 · 힙합 · 트로트',
    recommendedFor: '지자체 축제 메인 무대 · 기업 기념식 축하공연',
    description:
      '행사 성격, 관객 연령층, 예산 규모에 가장 잘 어울리는 대중 가수 및 보컬 아티스트 라인업을 제안하고 섭외를 대행합니다.',
    image: AGENCY_IMAGES.artistConcertStage,
    position: 'center 30%',
  },
  {
    id: 'booking-band',
    name: '라이브 밴드 · 어쿠스틱 팀 섭외',
    category: '라이브 밴드',
    genre: '어쿠스틱 · 풀 밴드 · 재즈',
    recommendedFor: '야외 페스티벌 · 가든 파티 · 기업 패밀리데이',
    description:
      '야외 문화 축제나 기업 행사 무대에 생동감을 더하는 어쿠스틱 앙상블 및 라이브 밴드 구성을 행사 일정에 맞춰 매칭해 드립니다.',
    image: AGENCY_IMAGES.artistAcousticBandStage,
    position: 'center 25%',
  },
  {
    id: 'booking-dance',
    name: '댄스 · 퍼포먼스 크루 섭외',
    category: '퍼포먼스 · 댄스',
    genre: 'K-POP 댄스 · 오프닝 퍼포먼스 · 넌버벌',
    recommendedFor: '행사 오프닝 세리머니 · 축제 밤 무대 · EDM 콜라보',
    description:
      '시선을 집중시키는 역동적인 안무와 무대 연출로 오프닝 세리머니나 DJ ONE 라이브 무대와의 시너지 공연을 구성합니다.',
    image: AGENCY_IMAGES.artistDancePerformanceStage,
    position: 'center 30%',
  },
  {
    id: 'booking-classic',
    name: '클래식 · 퓨전 국악 공연팀 섭외',
    category: '클래식 · 국악',
    genre: '현악 앙상블 · 성악 · 퓨전 국악',
    recommendedFor: '국제 회의 오찬 · 시상식 · 의전 리셉션',
    description:
      '한국-남아시아 문화 장관 회의 등 공식 의전·만찬 자리의 품격을 높이는 클래식 앙상블과 전통·퓨전 국악 공연팀을 연결해 드립니다.',
    image: AGENCY_IMAGES.mcGoldenRoseStage,
    position: 'center 25%',
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  '전체',
  'MC · 축제',
  'MC · 기념식·의전',
  'DJ · 페스티벌',
  '해외 행사',
];

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: 'pf-gokseong-rose',
    title: '제15회 곡성 세계 장미 축제 · 메인 스테이지 MC',
    category: 'MC · 축제',
    scope: '국내',
    location: '전남 곡성',
    period: '지역 대표 축제',
    clientOrHost: '곡성 세계 장미 축제 / 심청 효문화 대축제 외',
    role: '메인 무대 MC · 개막식 아나운서',
    summary:
      '제15회 곡성 세계 장미 축제를 비롯해 제13·19회 곡성 심청 효문화 대축제 개막식 아나운서 등 전남·전국 주요 지역 축제의 메인 무대를 진행했습니다.',
    credits: [
      '제15회 곡성 세계 장미 축제 / 2026 곡성 장미축제 퍼레이드',
      '제6~16회 추억의 7080 충장 축제',
      '제12~18회 함평 나비 대축제',
      '제13·19회 곡성 심청 효문화 대축제 개막식 아나운서 및 진행',
    ],
    galleryImages: [
      { src: AGENCY_IMAGES.mcGokseongRoseStage, alt: '제15회 곡성 세계장미축제 MC 현장', position: 'center 20%' },
      { src: AGENCY_IMAGES.mcGoldenRoseStage, alt: '장미축제 무대 진행 모습', position: 'center 20%' },
      { src: AGENCY_IMAGES.mcOutdoorDayStage, alt: '야외 축제 무대 마이크 진행', position: 'center top' },
    ],
    image: AGENCY_IMAGES.mcGokseongRoseStage,
    position: 'center 20%',
  },
  {
    id: 'pf-overseas-dj-tour',
    title: '아시아 4개국 해외 기업행사 & 나트랑 비치 페스티벌',
    category: '해외 행사',
    scope: '해외',
    location: '베트남 · 홍콩 · 마카오 · 일본 · 대만',
    period: '해외 투어 아카이브',
    clientOrHost: 'MetLife · 라이나 · AIA APP · 유니시티 코리아 · 굿리치 등',
    role: '초청 DJ ONE 라이브 퍼포먼스 & 현장 진행',
    summary:
      '2024 베트남 나트랑 비치 페스티벌과 홍콩·마카오·일본·대만·베트남에서 열린 글로벌 기업 행사 무대에 올라 현지 관객 및 임직원과 호흡했습니다.',
    credits: [
      '2024 베트남 나트랑 비치 페스티벌',
      '홍콩 · 마카오 (MetLife)',
      '일본 오키나와 · 이시가키 (라이나)',
      '대만 타이페이 (AIA APP · 라이나)',
      '베트남 나트랑 (유니시티 코리아 · 굿리치)',
    ],
    galleryImages: [
      { src: AGENCY_IMAGES.djTaiwanMainstage, alt: '해외 무대 DJ ONE 라이브', position: 'center 20%' },
      { src: AGENCY_IMAGES.djWaterBeachCrowd, alt: '비치 페스티벌 관객 호흡 현장', position: 'center center' },
      { src: AGENCY_IMAGES.djNightCheers, alt: '해외 페스티벌 야간 무대', position: 'center center' },
    ],
    image: AGENCY_IMAGES.djTaiwanMainstage,
    position: 'center 20%',
  },
  {
    id: 'pf-dj-water-festival',
    title: '장흥 물축제 글로벌 워터월드 & 전국 페스티벌 DJ',
    category: 'DJ · 페스티벌',
    scope: '국내',
    location: '장흥 · 군산 · 대전 · 전주 · 광주 · 여수 · 원주',
    period: '국내 페스티벌',
    clientOrHost: '지자체 페스티벌 및 대규모 야외 축제',
    role: 'Festival EDM DJ & PRODUCER',
    summary:
      '장흥 물축제 글로벌 워터월드, 대전 0시축제 월드디제이 페스티벌, 군산 시간여행 축제, 전주 가맥 축제 등 전국 대표 페스티벌 무대에서 하우스 장르 중심의 에너지 넘치는 셋을 선보였습니다.',
    credits: [
      '2024 · 2025 장흥 물축제 글로벌 워터월드',
      '2022 · 2023 · 2025 · 2026 군산 시간여행 축제',
      '2023 대전 0시축제 월드디제이 페스티벌',
      '2019 전주 가맥 축제 / 2022 광주 비어페스티벌 / 2024 원주 맥주 페스티벌',
    ],
    galleryImages: [
      { src: AGENCY_IMAGES.djNightCrowdWide, alt: '야외 페스티벌 DJ ONE 무대', position: 'center center' },
      { src: AGENCY_IMAGES.djSmokeFestival, alt: '특수효과와 함께하는 야외 디제잉', position: 'center center' },
      { src: AGENCY_IMAGES.djCrowdCloseup, alt: '관객과 함께하는 페스티벌 현장', position: 'center center' },
    ],
    image: AGENCY_IMAGES.djNightCrowdWide,
    position: 'center center',
  },
  {
    id: 'pf-ceremony-protocol',
    title: '국제 스포츠 · 장관 회의 및 미스코리아 공식 아나운서',
    category: 'MC · 기념식·의전',
    scope: '국내',
    location: '광주 · 부산 · 경기/인천',
    period: '기념식 및 의전행사',
    clientOrHost: '광주 하계유니버시아드 · 부산 국제영화제 · 정부/공공기관',
    role: '공식 아나운서 · 의전 및 오찬 진행 MC',
    summary:
      '제28회 광주 하계유니버시아드 성화봉송·축구 장내 아나운서, 제2회 한국-남아시아 문화 장관 회의 오찬 진행, 미스코리아 본선·예선 아나운싱 등 공신력 있는 의전 무대를 맡았습니다.',
    credits: [
      '제28회 광주 하계유니버시아드 성화봉송 및 축구 장내 아나운서',
      '제2회 한국-남아시아 문화 장관 회의 오찬 진행',
      '2011 미스코리아 지역예선 / 2021 미스코리아 경기·인천 본선 아나운서',
      "제20회 부산 국제영화제 '스타워즈' 특별전시관 / ACE Fair 2010 아나운서",
    ],
    galleryImages: [
      { src: AGENCY_IMAGES.mcCheckSuitMic, alt: '공식 의전 행사 아나운싱', position: 'center top' },
      { src: AGENCY_IMAGES.mcWarmStageMic, alt: '기념식 무대 마이크 진행', position: 'center top' },
      { src: AGENCY_IMAGES.mcWorkshopLecture, alt: '포럼 및 강연 진행', position: 'center top' },
    ],
    image: AGENCY_IMAGES.mcCheckSuitMic,
    position: 'center top',
  },
  {
    id: 'pf-regional-festivals',
    title: '충장 축제 · 함평 나비 대축제 등 전국 지역 대표 축제 MC',
    category: 'MC · 축제',
    scope: '국내',
    location: '속초 · 부산 · 광주 · 여수 · 보성 · 완주 · 장수 등',
    period: '전국 문화관광축제',
    clientOrHost: '전국 지자체 및 지역 축제위원회',
    role: '축제 현장 MC · 음악 연출 · 음악감독',
    summary:
      '추억의 7080 충장 축제(6~16회), 함평 나비 대축제(12~18회), 여수 거북선 축제, 강진 청자 축제, 보성 소리 축제 등 전국 각지 대표 축제 현장을 지켰습니다.',
    credits: [
      '2019 속초 실향민 역사문화 축제 / 제12회 부산 차이나타운 특구 축제',
      '제40회 강진 청자 축제 / 제15회 서편제 보성 소리 축제',
      '2014·2017 완주 와일드푸드 축제 / 2014·2022 장수 한우랑 사과랑 축제',
      '2018 명량 대첩 축제 강강술래 BAM 음악 연출 / 2019 해남 미남축제 음악감독',
    ],
    galleryImages: [
      { src: AGENCY_IMAGES.mcOrangeOutdoor, alt: '지역 축제 현장 MC 양철원', position: 'center top' },
      { src: AGENCY_IMAGES.mcWarmStageMic, alt: '축제 관객 소통 진행', position: 'center top' },
      { src: AGENCY_IMAGES.artistAcousticBandStage, alt: '축제 라이브 무대 진행', position: 'center top' },
    ],
    image: AGENCY_IMAGES.mcOrangeOutdoor,
    position: 'center top',
  },
  {
    id: 'pf-special-corporate',
    title: 'FIFA U-20 응원전 · 터프머더 코리아 & 기업 특별행사',
    category: 'DJ · 페스티벌',
    scope: '국내',
    location: '보령 · 전국 주요 행사장',
    period: '특별 · 기업 행사',
    clientOrHost: '한국 야쿠르트 · G-Artience · 글로벌 스포츠 이벤트',
    role: '특별행사 DJ & 현장 분위기 리딩',
    summary:
      '2019 FIFA U-20 남자월드컵 응원전, 2022 터프머더 코리아 in 보령, 2025 G-Artience 커넥팅 위크, 한국 야쿠르트 hy대회 등 스포츠·과학예술·기업 대형 특별행사에 참여했습니다.',
    credits: [
      '2019 FIFA U-20 남자월드컵 응원전',
      '2022 터프머더 코리아 in 보령',
      '2025 G-Artience 커넥팅 위크',
      '한국 야쿠르트 hy대회',
    ],
    galleryImages: [
      { src: AGENCY_IMAGES.djNeonDecksBlue, alt: 'DJ ONE 라이브 디제잉 현장', position: 'center 20%' },
      { src: AGENCY_IMAGES.artistDancePerformanceStage, alt: '특별행사 공연 스테이지', position: 'center center' },
      { src: AGENCY_IMAGES.djNightCheers, alt: '관객 환호 현장', position: 'center center' },
    ],
    image: AGENCY_IMAGES.djNeonDecksBlue,
    position: 'center 20%',
  },
];

export const PHOTO_ARCHIVE = {
  mcPhotos: [
    { src: AGENCY_IMAGES.mcGokseongRoseStage, alt: '제15회 곡성 세계장미축제 MC', position: 'center 20%' },
    { src: AGENCY_IMAGES.mcWarmStageMic, alt: '야외 무대 MC 마이크 진행', position: 'center top' },
    { src: AGENCY_IMAGES.mcOrangeOutdoor, alt: '현장 진행 중인 MC 양철원', position: 'center top' },
    { src: AGENCY_IMAGES.mcCheckSuitMic, alt: '수트 공식 행사 진행', position: 'center top' },
    { src: AGENCY_IMAGES.mcGoldenRoseStage, alt: '장미축제 무대 MC', position: 'center 20%' },
    { src: AGENCY_IMAGES.mcOutdoorDayStage, alt: '주간 야외무대 진행', position: 'center top' },
    { src: AGENCY_IMAGES.mcWorkshopLecture, alt: '컨퍼런스 및 워크숍 진행', position: 'center top' },
    { src: AGENCY_IMAGES.mcSpotlightSunglasses, alt: 'MC · DJ ONE 스튜디오 포트레이트', position: 'center top' },
  ],
  djPhotos: [
    { src: AGENCY_IMAGES.djTaiwanMainstage, alt: '대만/해외 메인스테이지 DJ ONE', position: 'center 20%' },
    { src: AGENCY_IMAGES.djNeonDecksBlue, alt: '페스티벌 DJ 부스 믹싱', position: 'center 20%' },
    { src: AGENCY_IMAGES.djNightCrowdWide, alt: '야간 페스티벌 관객 호응', position: 'center center' },
    { src: AGENCY_IMAGES.djWaterBeachCrowd, alt: '물축제 · 비치 페스티벌 현장', position: 'center center' },
    { src: AGENCY_IMAGES.djSmokeFestival, alt: '야외 페스티벌 특수효과 무대', position: 'center center' },
    { src: AGENCY_IMAGES.djNightCheers, alt: '관객과 소통하는 DJ ONE', position: 'center center' },
    { src: AGENCY_IMAGES.djCrowdCloseup, alt: '무대 앞 관객 열기', position: 'center center' },
    { src: AGENCY_IMAGES.artistDancePerformanceStage, alt: '공연 스테이지 협업 무대', position: 'center center' },
  ],
};

export const INFO_TOPICS: Record<InfoTopic['id'], InfoTopic> = {
  privacy: {
    id: 'privacy',
    title: '개인정보 처리방침',
    subtitle: 'ONE PLUS COMPANY 행사 상담 및 섭외 문의 정보 보호 안내입니다.',
    items: [
      {
        heading: '수집 항목 및 이용 목적',
        detail:
          '행사 상담 및 섭외 견적 안내를 위해 담당자 성함, 연락처, 이메일, 행사 일시 및 장소 정보를 확인하며, 상담 안내 및 계약 진행 외의 목적으로 사용하지 않습니다.',
      },
      {
        heading: '직접 상담 및 문의',
        detail:
          '전화(010-5804-9396) 또는 이메일(ycw0324@naver.com)을 통해서도 행사 일정 확인 및 맞춤 견적 상담이 가능합니다.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: '이용약관',
    subtitle: 'ONE PLUS COMPANY 공식 웹사이트(basedjs.com) 이용 안내입니다.',
    items: [
      {
        heading: '섭외 및 기획 계약 안내',
        detail:
          '웹사이트를 통한 문의 접수는 사전 일정·구성 상담 단계이며, 최종 진행 및 섭외 확정은 일정 가능 여부 확인 및 개별 협의를 통해 결정됩니다.',
      },
      {
        heading: '포트폴리오 콘텐츠 보호',
        detail:
          '본 사이트에 게시된 MC · DJ ONE(양철원)의 프로필 사진, 행사 현장 사진 및 경력 자료의 무단 복제 및 도용을 금합니다.',
      },
    ],
  },
};
