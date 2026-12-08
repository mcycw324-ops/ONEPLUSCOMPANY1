import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  const indexLinks = [
    { index: '01.', label: 'ABOUT US · 회사소개', href: '#about' },
    { index: '02.', label: 'BUSINESS · 행사기획', href: '#business' },
    { index: '03.', label: 'MC & DJ · 대표 진행', href: '#mc-dj' },
    { index: '04.', label: 'PORTFOLIO · 국내외 실적', href: '#portfolio' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-[84vh] bg-gradient-to-b from-[#07090E] via-[#0B1120] to-[#0B1120] text-white flex flex-col justify-between pt-20 pb-0 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle architectural grid & champagne gold ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(200,164,97,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(200,164,97,0.05)_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#C8A461] opacity-[0.06] blur-[130px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-12 text-center flex flex-col items-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8B878] mb-6">
          ONE PLUS COMPANY · 전국 및 해외 행사 전문
        </p>

        <h1 className="font-display text-[clamp(3.1rem,8vw,7.25rem)] font-bold tracking-tight uppercase mb-6 text-white leading-[0.9] text-balance max-w-5xl">
          ONE EVENT,{' '}
          <span className="block text-transparent [-webkit-text-stroke:1.5px_rgba(216,184,120,0.85)] hover:[-webkit-text-stroke:1.5px_#D8B878] transition-all duration-300">
            PLUS VALUE.
          </span>
        </h1>

        <p className="text-base sm:text-xl text-neutral-200 mb-3 font-medium">
          행사의 가치를 더하다.
        </p>

        <p className="text-sm sm:text-lg text-neutral-400 mb-10 font-normal leading-relaxed max-w-2xl mx-auto">
          전문 MC와 DJ의 현장 경험을 중심으로 기업행사, 축제, 공연 기획부터 가수 및 공연팀 섭외까지
          대한민국 전국과 해외 현장을 책임지는 종합 이벤트 에이전시입니다.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 bg-[#C8A461] text-[#07090E] px-8 py-4 min-h-[48px] rounded-full text-sm font-bold tracking-wider hover:bg-[#D8B878] transition-colors duration-150 w-full sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B878] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
          >
            <span>행사 상담 문의</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center gap-3 bg-transparent text-white border border-white/25 px-8 py-4 min-h-[48px] rounded-full text-sm font-semibold tracking-wider hover:bg-white/10 hover:border-[#C8A461]/60 transition-colors duration-150 w-full sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
          >
            포트폴리오 보기
          </a>
        </div>
      </div>

      {/* Bottom editorial navigation index */}
      <div className="relative z-10 border-t border-white/10 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 bg-[#07090E]/50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          {indexLinks.map((item) => (
            <a
              key={item.index}
              href={item.href}
              className="py-4 px-3 sm:px-6 flex items-center justify-between text-xs font-medium tracking-wider text-neutral-300 hover:text-[#D8B878] hover:bg-white/[0.03] transition-colors duration-150"
            >
              <span className="truncate">
                <span className="text-[#C8A461] mr-2 tabular-nums font-semibold">
                  {item.index}
                </span>
                {item.label}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
