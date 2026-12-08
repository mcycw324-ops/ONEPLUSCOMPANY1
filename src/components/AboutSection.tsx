import {
  ABOUT_CAREER,
  AGENCY_IMAGES,
  CORE_VALUES,
  DIRECTOR_PROFILE,
  HISTORY_METRICS,
  KEY_CLIENTS,
} from '../data/agencyData';
import { StoreImage } from './StoreImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start mb-16">
          {/* Left: Real Portrait + Brand Introduction */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88544] mb-3">
                ABOUT US · 회사소개 및 대표 프로필
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0B1120] leading-[1.1] mb-5 text-balance">
                {DIRECTOR_PROFILE.tagline}
              </h2>
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed mb-4">
                {DIRECTOR_PROFILE.statement}
              </p>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                ONE PLUS COMPANY는 대표 MC · DJ ONE(양철원)의 19년 현장 진행 및 음악감독 경력을 중심으로
                대한민국 전국과 해외 행사 무대 기획, 진행, 공연 섭외를 직접 이끄는 전문 이벤트 에이전시입니다.
              </p>
            </div>

            {/* Real Spotlight Portrait + Nameplate */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center border border-neutral-200 bg-[#0B1120] text-white p-5 sm:p-6 rounded-sm">
              <div className="sm:col-span-5 aspect-[4/5] bg-[#07090E] rounded-sm overflow-hidden">
                <StoreImage
                  src={AGENCY_IMAGES.portraitSpotlightSeated}
                  alt="ONE PLUS COMPANY 대표 양철원 (MC · DJ ONE)"
                  objectPosition="center top"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 space-y-3">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#D8B878] uppercase">
                  REPRESENTATIVE · {DIRECTOR_PROFILE.stageTitle}
                </p>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {DIRECTOR_PROFILE.nameKo}
                  </h3>
                  <p className="font-display text-xs tracking-[0.18em] text-neutral-400 uppercase mt-0.5">
                    {DIRECTOR_PROFILE.nameEn}
                  </p>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed border-t border-white/10 pt-3">
                  “{DIRECTOR_PROFILE.closingQuote}”
                </p>
              </div>
            </div>
          </div>

          {/* Right: Verified History Metrics, Official Career & Key Client Sectors */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border border-neutral-200 bg-[#F8FAFC] p-6 sm:p-8 rounded-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1120] mb-5">
                HISTORY · 검증된 현장 실적
              </p>
              <div className="grid grid-cols-3 gap-4 sm:gap-6 pb-6 mb-6 border-b border-neutral-200">
                {HISTORY_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-2xl sm:text-4xl font-bold text-[#0B1120] tabular-nums mb-1">
                      {metric.value}
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-600 font-medium">{metric.label}</p>
                  </div>
                ))}
              </div>

              {/* Exact Career History from Portfolio */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 pb-6 border-b border-neutral-200">
                <div>
                  <p className="text-xs font-bold tracking-wider text-[#A88544] uppercase mb-3">
                    현재 활동 및 소속
                  </p>
                  <ul className="space-y-2 text-sm text-neutral-800">
                    {ABOUT_CAREER.current.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wider text-neutral-500 uppercase mb-3">
                    주요 방송 · 음악감독 이력
                  </p>
                  <ul className="space-y-2 text-sm text-neutral-600">
                    {ABOUT_CAREER.former.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0B1120] mb-4">
                주요 고객 및 수행 분야
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {KEY_CLIENTS.map((client) => (
                  <div
                    key={client.title}
                    className="bg-white border border-neutral-200/80 p-4 rounded-sm"
                  >
                    <h3 className="font-display text-sm font-bold text-[#0B1120] mb-1">
                      {client.title}
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">{client.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Values */}
        <div className="border-t border-neutral-200 pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A88544] mb-2">
                CORE VALUES
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
                ONE PLUS COMPANY 4대 핵심 가치
              </h3>
            </div>
            <span className="text-xs font-medium text-neutral-500">
              대한민국 전국 및 해외 전 지역 수행
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.index}
                className="border border-neutral-200 p-6 rounded-sm bg-white hover:border-[#C8A461] transition-colors duration-150"
              >
                <span className="font-display text-xs font-bold text-[#A88544] tracking-widest tabular-nums block mb-3">
                  {val.index}.
                </span>
                <h4 className="font-display text-xl font-bold text-[#0B1120] mb-1.5">
                  {val.title}
                </h4>
                <p className="text-xs font-semibold text-neutral-500 mb-3">{val.subtitle}</p>
                <p className="text-sm text-neutral-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
