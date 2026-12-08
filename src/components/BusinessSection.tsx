import { ArrowRight, Check } from 'lucide-react';
import { BUSINESS_SERVICES, ServiceType } from '../data/agencyData';

interface BusinessSectionProps {
  onSelectServiceInquiry: (service: ServiceType) => void;
}

export function BusinessSection({ onSelectServiceInquiry }: BusinessSectionProps) {
  return (
    <section
      id="business"
      className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-neutral-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88544] mb-3">
              BUSINESS · 주요 서비스 영역
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] mb-3">
              기획부터 섭외·진행까지, 빈틈없는 원스톱 솔루션
            </h2>
            <p className="text-base text-neutral-600 leading-relaxed">
              기업행사, 지자체 축제, 글로벌 컨퍼런스까지 행사 규모와 목적에 맞춘 최적의 구성을 제안합니다.
            </p>
          </div>
          <a
            href="#contact"
            className="text-sm font-semibold text-[#0B1120] border-b border-[#C8A461] pb-1 hover:text-[#A88544] transition-colors whitespace-nowrap shrink-0"
          >
            맞춤 견적 상담하기
          </a>
        </div>

        {/* Asymmetric bento grid for the 4 core business areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {BUSINESS_SERVICES.map((service) => (
            <div
              key={service.index}
              className={`${
                service.featured ? 'lg:col-span-7' : 'lg:col-span-5'
              } bg-white border border-neutral-200 p-7 sm:p-8 rounded-sm flex flex-col justify-between hover:border-[#0B1120] transition-colors duration-150`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-display text-sm font-bold text-[#A88544] tabular-nums">
                    {service.index}.
                  </span>
                  <span className="text-xs font-medium text-neutral-500">
                    {service.target}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#0B1120] mb-3">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2.5 mb-8 border-t border-neutral-100 pt-5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-neutral-700"
                    >
                      <Check className="w-4 h-4 text-[#A88544] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onSelectServiceInquiry(service.serviceTag)}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#0B1120] hover:text-[#A88544] transition-colors cursor-pointer group"
                >
                  <span>이 분야 상담 신청</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
