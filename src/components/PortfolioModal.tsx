import { useEffect, useState } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import { PortfolioCase } from '../data/agencyData';
import { StoreImage } from './StoreImage';

interface PortfolioModalProps {
  item: PortfolioCase | null;
  onClose: () => void;
  onInquireSimilar: (item: PortfolioCase) => void;
}

export function PortfolioModal({ item, onClose, onInquireSimilar }: PortfolioModalProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  useEffect(() => {
    setActivePhotoIdx(0);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const currentPhoto = item.galleryImages[activePhotoIdx] || {
    src: item.image,
    alt: item.title,
    position: item.position,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#0B1120] w-full max-w-4xl max-h-[90vh] rounded-sm overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
            <span className="text-[#A88544] font-semibold">{item.scope} 행사</span>
            <span aria-hidden="true">·</span>
            <span>{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.period}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="포트폴리오 상세 닫기"
            className="w-10 h-10 -mr-2 flex items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 hover:text-[#0B1120] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm bg-[#0B1120] relative">
              <StoreImage
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                objectPosition={currentPhoto.position || 'center center'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4">
                <p className="text-xs font-medium text-neutral-200">{currentPhoto.alt}</p>
              </div>
            </div>

            {item.galleryImages.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {item.galleryImages.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    aria-label={photo.alt}
                    className={`aspect-[16/9] overflow-hidden rounded-sm cursor-pointer transition-all ${
                      activePhotoIdx === idx
                        ? 'ring-2 ring-[#C8A461] opacity-100'
                        : 'opacity-60 hover:opacity-95'
                    }`}
                  >
                    <StoreImage
                      src={photo.src}
                      alt={photo.alt}
                      objectPosition={photo.position || 'center center'}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2
              id="portfolio-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1120] mb-3"
            >
              {item.title}
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">{item.summary}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-neutral-200 py-4 text-sm">
            <div>
              <p className="text-xs font-semibold text-neutral-500 mb-1">진행 지역</p>
              <p className="font-semibold text-[#0B1120]">{item.location}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-500 mb-1">주최 · 파트너</p>
              <p className="font-semibold text-[#0B1120]">{item.clientOrHost}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-500 mb-1">담당 역할</p>
              <p className="font-semibold text-[#0B1120]">{item.role}</p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#0B1120] mb-3">
              실제 주요 진행 이력
            </h3>
            <ul className="space-y-2">
              {item.credits.map((credit) => (
                <li key={credit} className="flex items-start gap-2.5 text-sm text-neutral-700">
                  <Check className="w-4 h-4 text-[#A88544] shrink-0 mt-0.5" />
                  <span>{credit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-neutral-200 bg-[#F8FAFC] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border border-neutral-300 text-neutral-700 rounded-full text-xs font-semibold hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            목록으로
          </button>
          <button
            type="button"
            onClick={() => onInquireSimilar(item)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0B1120] text-[#D8B878] rounded-full text-xs font-bold tracking-wider hover:bg-[#131D36] transition-colors cursor-pointer"
          >
            <span>이와 유사한 행사 문의하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
