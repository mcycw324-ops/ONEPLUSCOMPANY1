import { useEffect } from 'react';
import { X } from 'lucide-react';
import { INFO_TOPICS, InfoTopic } from '../data/agencyData';

interface InfoModalProps {
  topicId: InfoTopic['id'] | null;
  onClose: () => void;
}

export function InfoModal({ topicId, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!topicId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [topicId, onClose]);

  if (!topicId) return null;

  const topic = INFO_TOPICS[topicId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white text-[#0B1120] w-full max-w-xl rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-neutral-200 flex items-start justify-between gap-4">
          <div>
            <h2 id="info-modal-title" className="font-display text-xl font-bold">
              {topic.title}
            </h2>
            <p className="text-sm text-neutral-500 mt-1">{topic.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="창 닫기"
            className="w-10 h-10 -mr-2 -mt-1 flex items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 hover:text-[#0B1120] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {topic.items.map((item) => (
            <div key={item.heading} className="border-b border-neutral-100 pb-5 last:border-b-0 last:pb-0">
              <h3 className="font-display text-sm font-bold tracking-wide text-[#0B1120] mb-2">
                {item.heading}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-[#F8FAFC] border-t border-neutral-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-[#0B1120] text-[#D8B878] text-xs font-bold tracking-wider rounded-full hover:bg-[#131D36] transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
