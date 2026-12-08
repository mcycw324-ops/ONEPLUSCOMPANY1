import { useMemo, useState } from 'react';
import { ArrowUpRight, Camera, Check } from 'lucide-react';
import {
  DJ_STORY_DATA,
  MC_STORY_DATA,
  PHOTO_ARCHIVE,
  PORTFOLIO_CASES,
  PORTFOLIO_CATEGORIES,
  PortfolioCase,
  PortfolioCategory,
} from '../data/agencyData';
import { StoreImage } from './StoreImage';

interface PortfolioSectionProps {
  onSelectCase: (item: PortfolioCase) => void;
}

type HistoryTab = 'mc-festivals' | 'mc-ceremonies' | 'dj-festivals' | 'dj-special';

export function PortfolioSection({ onSelectCase }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('전체');
  const [activeHistoryTab, setActiveHistoryTab] = useState<HistoryTab>('mc-festivals');
  const [activePhotoTab, setActivePhotoTab] = useState<'mc' | 'dj'>('mc');

  const filteredCases = useMemo(() => {
    if (selectedCategory === '전체') return PORTFOLIO_CASES;
    return PORTFOLIO_CASES.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const historyTabs: { id: HistoryTab; label: string; count: number }[] = [
    { id: 'mc-festivals', label: 'MC STORY · 축제', count: MC_STORY_DATA.festivals.length },
    { id: 'mc-ceremonies', label: 'MC STORY · 기념식·의전', count: MC_STORY_DATA.ceremonies.length },
    { id: 'dj-festivals', label: 'DJ STORY · 국내 축제', count: DJ_STORY_DATA.festivals.length },
    {
      id: 'dj-special',
      label: 'DJ STORY · 특별·해외 행사',
      count: DJ_STORY_DATA.specialEvents.length + DJ_STORY_DATA.overseas.length,
    },
  ];

  const activePhotos =
    activePhotoTab === 'mc' ? PHOTO_ARCHIVE.mcPhotos : PHOTO_ARCHIVE.djPhotos;

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-neutral-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Filterable Portfolio Highlight Cases */}
        <div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88544] mb-3">
                PORTFOLIO · 국내외 실제 활동 이력
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] mb-3">
                대한민국 전국과 해외 무대에서 증명한 현장 실적
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                19년간의 축제, 공식 의전·기념식, 국내 페스티벌 및 베트남·홍콩·마카오·일본·대만 해외 행사 실제 진행 아카이브입니다.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="포트폴리오 카테고리"
            className="flex overflow-x-auto hide-scrollbar gap-2 pb-4 mb-10"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 min-h-[42px] rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1120] ${
                    active
                      ? 'bg-[#0B1120] text-[#D8B878]'
                      : 'bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-400'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col bg-white border border-neutral-200 rounded-sm overflow-hidden hover:border-[#C8A461] transition-colors duration-150"
              >
                <button
                  type="button"
                  onClick={() => onSelectCase(item)}
                  className="text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1120]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-900 relative">
                    <StoreImage
                      src={item.image}
                      alt={item.title}
                      objectPosition={item.position}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute bottom-3 left-3 bg-[#07090E]/85 text-[#D8B878] px-3 py-1 rounded-sm inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums">
                      <Camera className="w-3.5 h-3.5" />
                      <span>현장 사진 {item.galleryImages.length}장</span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500 mb-2">
                        <span className="text-[#A88544] font-semibold">{item.scope}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.period}</span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1120] mb-2 group-hover:underline decoration-1 underline-offset-4">
                        {item.title}
                      </h3>

                      <p className="text-sm text-neutral-600 line-clamp-2 leading-relaxed mb-4">
                        {item.summary}
                      </p>
                    </div>

                    <div className="border-t border-neutral-100 pt-3.5 flex items-center justify-between text-xs text-neutral-500">
                      <span className="truncate pr-2">{item.location}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#0B1120] group-hover:text-[#A88544] shrink-0" />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Part 2: Complete Real Event Ledger (MC STORY & DJ STORY) */}
        <div className="bg-white border border-neutral-200 rounded-sm p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-neutral-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88544] mb-2">
                COMPLETE ARCHIVE · 전체 진행 이력
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
                MC STORY &amp; DJ STORY 공식 레코드
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="전체 진행 이력 구분"
              className="flex flex-wrap gap-2"
            >
              {historyTabs.map((tab) => {
                const active = activeHistoryTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveHistoryTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                      active
                        ? 'bg-[#0B1120] text-[#D8B878]'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
          </div>

          {activeHistoryTab === 'mc-festivals' && (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 text-sm text-neutral-700">
              {MC_STORY_DATA.festivals.map((event) => (
                <li key={event} className="flex items-start gap-2.5 py-1.5 border-b border-neutral-100">
                  <Check className="w-4 h-4 text-[#A88544] shrink-0 mt-0.5" />
                  <span>{event}</span>
                </li>
              ))}
            </ul>
          )}

          {activeHistoryTab === 'mc-ceremonies' && (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-neutral-700">
              {MC_STORY_DATA.ceremonies.map((event) => (
                <li key={event} className="flex items-start gap-2.5 py-1.5 border-b border-neutral-100">
                  <Check className="w-4 h-4 text-[#A88544] shrink-0 mt-0.5" />
                  <span>{event}</span>
                </li>
              ))}
            </ul>
          )}

          {activeHistoryTab === 'dj-festivals' && (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 text-sm text-neutral-700">
              {DJ_STORY_DATA.festivals.map((event) => (
                <li key={event} className="flex items-start gap-2.5 py-1.5 border-b border-neutral-100">
                  <Check className="w-4 h-4 text-[#A88544] shrink-0 mt-0.5" />
                  <span>{event}</span>
                </li>
              ))}
            </ul>
          )}

          {activeHistoryTab === 'dj-special' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-display text-xs font-bold tracking-[0.18em] text-[#A88544] uppercase mb-4">
                  특별 행사 (SPECIAL EVENTS)
                </h4>
                <ul className="space-y-3 text-sm text-neutral-700">
                  {DJ_STORY_DATA.specialEvents.map((event) => (
                    <li
                      key={event}
                      className="flex items-start gap-2.5 py-1.5 border-b border-neutral-100"
                    >
                      <Check className="w-4 h-4 text-[#A88544] shrink-0 mt-0.5" />
                      <span>{event}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-display text-xs font-bold tracking-[0.18em] text-[#A88544] uppercase mb-4">
                  해외 행사 (OVERSEAS EVENTS)
                </h4>
                <ul className="space-y-3 text-sm text-neutral-700">
                  {DJ_STORY_DATA.overseas.map((event) => (
                    <li
                      key={event}
                      className="flex items-start gap-2.5 py-1.5 border-b border-neutral-100"
                    >
                      <Check className="w-4 h-4 text-[#A88544] shrink-0 mt-0.5" />
                      <span>{event}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Part 3: MC PHOTO & DJ PHOTO Visual Gallery */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88544] mb-2">
                PHOTO ARCHIVE
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1120]">
                MC PHOTO · DJ PHOTO 현장 갤러리
              </h3>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActivePhotoTab('mc')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider transition-colors cursor-pointer ${
                  activePhotoTab === 'mc'
                    ? 'bg-[#0B1120] text-[#D8B878]'
                    : 'bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-400'
                }`}
              >
                MC PHOTO ({PHOTO_ARCHIVE.mcPhotos.length})
              </button>
              <button
                type="button"
                onClick={() => setActivePhotoTab('dj')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider transition-colors cursor-pointer ${
                  activePhotoTab === 'dj'
                    ? 'bg-[#0B1120] text-[#D8B878]'
                    : 'bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-400'
                }`}
              >
                DJ PHOTO ({PHOTO_ARCHIVE.djPhotos.length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {activePhotos.map((photo) => (
              <figure
                key={photo.src}
                className="group bg-white border border-neutral-200 rounded-sm overflow-hidden"
              >
                <div className="aspect-[4/3] bg-neutral-900 overflow-hidden">
                  <StoreImage
                    src={photo.src}
                    alt={photo.alt}
                    objectPosition={photo.position || 'center center'}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <figcaption className="px-3.5 py-2.5 text-xs font-medium text-neutral-700 truncate">
                  {photo.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
