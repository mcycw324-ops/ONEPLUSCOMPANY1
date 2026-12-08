import { useState } from 'react';
import { ArrowRight, Mic, Disc3, Sliders, Check } from 'lucide-react';
import {
  DIRECTOR_PROFILE,
  DJ_TECH_RIDER,
  MC_DJ_GALLERY,
  ServiceType,
} from '../data/agencyData';
import { StoreImage } from './StoreImage';

interface McDjSectionProps {
  onSelectServiceInquiry: (service: ServiceType) => void;
}

export function McDjSection({ onSelectServiceInquiry }: McDjSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeFrame = MC_DJ_GALLERY[activeIndex];

  return (
    <section id="mc-dj" className="bg-[#0B1120] text-white py-20 sm:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Interactive MC & DJ Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Representative MC & DJ Profile */}
          <div className="order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B878] mb-4">
              MC &amp; DJ · {DIRECTOR_PROFILE.nameKo} ({DIRECTOR_PROFILE.nameEn})
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-6 leading-[1.08] text-balance">
              관객과 호흡하는 MC,
              <br />
              무대를 움직이는 DJ.
            </h2>
            <p className="text-base sm:text-lg text-neutral-300 mb-8 max-w-xl leading-relaxed">
              {DIRECTOR_PROFILE.statement}
            </p>

            {/* Dual Specialty Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="border border-white/15 bg-white/[0.03] p-5 rounded-sm">
                <div className="flex items-center gap-2.5 text-[#D8B878] mb-2">
                  <Mic className="w-4 h-4" />
                  <h3 className="font-display text-sm font-bold tracking-wider uppercase">
                    THE VOICE OF THE MIC
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  전국 대표 축제 21건 이상, 국제대회 · 장관회의 · 미스코리아 등 공식 기념식 및 의전행사 아나운서 · MC 진행
                </p>
              </div>

              <div className="border border-white/15 bg-white/[0.03] p-5 rounded-sm">
                <div className="flex items-center gap-2.5 text-[#D8B878] mb-2">
                  <Disc3 className="w-4 h-4" />
                  <h3 className="font-display text-sm font-bold tracking-wider uppercase">
                    ENERGY OF STAGE
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  국내 대형 워터·비어·미디어아트 페스티벌과 홍콩·일본·대만·베트남 해외 행사 Festival EDM DJ &amp; PRODUCER
                </p>
              </div>
            </div>

            {/* Active photo metadata */}
            <div className="border-t border-white/10 pt-6 mb-8">
              <div className="flex items-center justify-between gap-4 mb-1.5">
                <p className="text-xs font-semibold text-[#D8B878] tracking-wider">
                  {activeFrame.role}
                </p>
                <span className="text-xs font-semibold text-neutral-400 tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(MC_DJ_GALLERY.length).padStart(2, '0')}
                </span>
              </div>
              <h4 className="font-display text-lg font-bold text-white mb-1.5">
                {activeFrame.title}
              </h4>
              <p className="text-sm text-neutral-400 leading-relaxed">{activeFrame.caption}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => onSelectServiceInquiry('MC')}
                className="inline-flex items-center justify-center gap-2.5 bg-[#C8A461] text-[#07090E] px-7 py-4 min-h-[48px] rounded-full text-sm font-bold tracking-wider hover:bg-[#D8B878] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>MC · DJ 섭외 문의</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onSelectServiceInquiry('DJ')}
                className="inline-flex items-center justify-center gap-2 bg-transparent text-white border border-white/25 px-7 py-4 min-h-[48px] rounded-full text-sm font-semibold tracking-wider hover:bg-white/10 hover:border-[#C8A461] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                DJ 페스티벌 · 파티 문의
              </button>
            </div>
          </div>

          {/* Right: Real Stage Activity Photo Switcher */}
          <div className="order-1 lg:order-2 space-y-4">
            <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#07090E] relative border border-white/10">
              <StoreImage
                src={activeFrame.image}
                alt={activeFrame.title}
                objectPosition={activeFrame.position}
                className="w-full h-full object-cover transition-all duration-500"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5">
                <p className="text-xs font-semibold text-[#D8B878] mb-0.5">
                  {activeFrame.role}
                </p>
                <p className="text-sm font-bold text-white">{activeFrame.title}</p>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-2.5">
              {MC_DJ_GALLERY.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${thumb.title} 사진 보기`}
                  className={`aspect-square overflow-hidden rounded-sm cursor-pointer transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B878] ${
                    activeIndex === idx
                      ? 'ring-2 ring-[#C8A461] opacity-100'
                      : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <StoreImage
                    src={thumb.image}
                    alt={thumb.title}
                    objectPosition={thumb.position}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* DJ ONE Technical Rider (Exact PDF Page 8 Specification) */}
        <div className="border-t border-white/10 pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B878] mb-2">
                <Sliders className="w-4 h-4" />
                <span>TECHNICAL SPECIFICATION</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {DJ_TECH_RIDER.title}
              </h3>
            </div>
            <p className="text-sm text-neutral-400">
              행사장 무대 세팅 시 아래 장비 및 음향 연결 사양을 기준으로 조율합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Set List + 현장 필요사항 */}
            <div className="lg:col-span-5 border border-white/15 bg-white/[0.03] p-6 sm:p-7 rounded-sm flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-[#D8B878] uppercase mb-2">
                  {DJ_TECH_RIDER.setList.heading}
                </p>
                <p className="text-base font-medium text-white leading-relaxed">
                  {DJ_TECH_RIDER.setList.detail}
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <p className="text-xs font-bold tracking-[0.18em] text-[#D8B878] uppercase mb-3">
                  현장 필요사항 (TECH MEMO)
                </p>
                <ul className="space-y-2.5">
                  {DJ_TECH_RIDER.siteRequirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 text-sm text-neutral-200"
                    >
                      <Check className="w-4 h-4 text-[#D8B878] shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Real Pioneer Equipment Cutouts */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DJ_TECH_RIDER.equipment.map((gear) => (
                <div
                  key={gear.name}
                  className="border border-white/15 bg-[#07090E] p-6 rounded-sm flex flex-col justify-between"
                >
                  <div className="aspect-[16/9] flex items-center justify-center mb-5 bg-[#0B1120] rounded-sm p-4">
                    <img
                      src={gear.image}
                      alt={gear.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#D8B878] mb-1">DJ SYSTEM SPEC</p>
                    <h4 className="font-display text-lg font-bold text-white">{gear.name}</h4>
                    <p className="text-xs text-neutral-400 mt-1">{gear.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
