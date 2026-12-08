import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ARTIST_CATEGORIES,
  ARTIST_ROSTER,
  ArtistBookingCategory,
  ArtistCategory,
} from '../data/agencyData';
import { StoreImage } from './StoreImage';

interface ArtistSectionProps {
  onSelectArtistInquiry: (artist: ArtistBookingCategory) => void;
}

export function ArtistSection({ onSelectArtistInquiry }: ArtistSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ArtistCategory>('전체');

  const filteredArtists = useMemo(() => {
    if (selectedCategory === '전체') return ARTIST_ROSTER;
    return ARTIST_ROSTER.filter((artist) => artist.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="artist" className="py-20 sm:py-24 bg-white border-t border-neutral-200 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88544] mb-3">
              ARTIST · 가수 · 밴드 · 공연팀 섭외
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] mb-3">
              행사 콘셉트와 예산에 맞는 공연팀 섭외
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              행사 규모와 관객층에 맞춰 초청 가수, 라이브 밴드, 댄스 퍼포먼스, 클래식·국악 팀 섭외를
              MC·DJ 진행과 함께 통합으로 연결해 드립니다.
            </p>
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="아티스트 섭외 카테고리"
          className="flex overflow-x-auto hide-scrollbar gap-2 pb-4 mb-10"
        >
          {ARTIST_CATEGORIES.map((category) => {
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
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Balanced 2-Column Booking Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArtists.map((artist) => (
            <article
              key={artist.id}
              className="group border border-neutral-200 rounded-sm overflow-hidden bg-white flex flex-col hover:border-[#C8A461] transition-colors duration-150"
            >
              <div className="aspect-[16/9] bg-neutral-900 overflow-hidden">
                <StoreImage
                  src={artist.image}
                  alt={artist.name}
                  objectPosition={artist.position}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A88544] mb-2">
                    <span>{artist.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-neutral-500">{artist.genre}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1120] mb-2">
                    {artist.name}
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                    {artist.description}
                  </p>
                </div>

                <div className="border-t border-neutral-100 pt-4 mt-2 flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-500 truncate">
                    추천: {artist.recommendedFor}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectArtistInquiry(artist)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1120] hover:text-[#A88544] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>섭외 문의</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
