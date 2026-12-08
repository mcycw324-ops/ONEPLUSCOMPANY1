import { DIRECTOR_PROFILE, InfoTopic } from '../data/agencyData';

interface FooterProps {
  onOpenInfo: (topicId: InfoTopic['id']) => void;
}

export function Footer({ onOpenInfo }: FooterProps) {
  return (
    <footer className="bg-[#07090E] text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          <div className="col-span-1 md:col-span-2">
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-tight uppercase inline-block mb-3 text-white"
            >
              {DIRECTOR_PROFILE.companyName}
            </a>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D8B878] mb-4">
              {DIRECTOR_PROFILE.slogan} · {DIRECTOR_PROFILE.subSlogan}
            </p>
            <p className="text-sm text-neutral-400 max-w-md leading-relaxed">
              대표 MC · DJ ONE ({DIRECTOR_PROFILE.nameKo})을 중심으로 행사기획부터 MC·DJ 진행, 가수·공연팀 섭외까지 제공하는 전국 및 해외 행사 전문 회사입니다.
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-widest uppercase mb-5 text-[#D8B878]">
              MENU
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  ABOUT US · 회사소개
                </a>
              </li>
              <li>
                <a href="#business" className="hover:text-white transition-colors">
                  BUSINESS · 사업영역
                </a>
              </li>
              <li>
                <a href="#mc-dj" className="hover:text-white transition-colors">
                  MC &amp; DJ · 대표진행
                </a>
              </li>
              <li>
                <a href="#artist" className="hover:text-white transition-colors">
                  ARTIST · 공연섭외
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  PORTFOLIO · 실적
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-bold tracking-widest uppercase mb-5 text-[#D8B878]">
              DIRECT CONTACT
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                대표: {DIRECTOR_PROFILE.nameKo} ({DIRECTOR_PROFILE.stageTitle})
              </li>
              <li>
                <a
                  href={DIRECTOR_PROFILE.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  TEL: {DIRECTOR_PROFILE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={DIRECTOR_PROFILE.emailHref}
                  className="hover:text-white transition-colors"
                >
                  E-MAIL: {DIRECTOR_PROFILE.email}
                </a>
              </li>
              <li>
                IG:{' '}
                <a
                  href={DIRECTOR_PROFILE.instagram[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {DIRECTOR_PROFILE.instagram[0].handle}
                </a>{' '}
                ·{' '}
                <a
                  href={DIRECTOR_PROFILE.instagram[1].url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {DIRECTOR_PROFILE.instagram[1].handle}
                </a>
              </li>
              <li>WEB: {DIRECTOR_PROFILE.domain}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-neutral-500 gap-4">
          <p>© 2026 ONE PLUS COMPANY ({DIRECTOR_PROFILE.domain}). All rights reserved.</p>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => onOpenInfo('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              개인정보 처리방침
            </button>
            <button
              type="button"
              onClick={() => onOpenInfo('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              이용약관
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
