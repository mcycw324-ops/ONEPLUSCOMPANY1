import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'ABOUT US', href: '#about' },
    { label: 'BUSINESS', href: '#business' },
    { label: 'MC & DJ', href: '#mc-dj' },
    { label: 'ARTIST', href: '#artist' },
    { label: 'PORTFOLIO', href: '#portfolio' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#07090E]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-display text-base sm:text-lg font-bold tracking-tight uppercase text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A461] rounded-sm"
        >
          ONE PLUS COMPANY
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-wider uppercase text-neutral-300"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#D8B878] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C8A461] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A461] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Always visible on mobile & desktop) + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 sm:px-5 py-2 min-h-[40px] bg-[#C8A461] text-[#07090E] text-xs font-bold tracking-wider rounded-full hover:bg-[#D8B878] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B878] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07090E]"
          >
            문의하기
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-neutral-200 hover:bg-white/10 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A461]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B1120] px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="모바일 메뉴">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 px-3 text-sm font-semibold tracking-wider text-neutral-200 hover:bg-white/5 hover:text-[#D8B878] rounded-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 py-3 px-3 text-sm font-bold tracking-wider text-[#07090E] bg-[#C8A461] rounded-sm text-center"
            >
              CONTACT · 행사 상담 문의
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
