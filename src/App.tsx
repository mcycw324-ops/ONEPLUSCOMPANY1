import { useState } from 'react';
import {
  ArtistBookingCategory,
  InfoTopic,
  PortfolioCase,
  ServiceType,
} from './data/agencyData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { BusinessSection } from './components/BusinessSection';
import { McDjSection } from './components/McDjSection';
import { ArtistSection } from './components/ArtistSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection, InquiryPrefill } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PortfolioModal } from './components/PortfolioModal';
import { InfoModal } from './components/InfoModal';

export default function App() {
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioCase | null>(null);
  const [activeInfoTopic, setActiveInfoTopic] = useState<InfoTopic['id'] | null>(null);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceInquiry = (service: ServiceType) => {
    setInquiryPrefill({
      services: [service],
      timestamp: Date.now(),
    });
    scrollToContact();
  };

  const handleSelectArtistInquiry = (artist: ArtistBookingCategory) => {
    setInquiryPrefill({
      services: ['공연'],
      note: `[공연 섭외 문의] ${artist.name} (${artist.category} / ${artist.genre}) 섭외 가능 여부 및 견적 안내 요청드립니다.`,
      timestamp: Date.now(),
    });
    scrollToContact();
  };

  const handleInquireSimilarPortfolio = (item: PortfolioCase) => {
    setSelectedPortfolio(null);
    setInquiryPrefill({
      scope: item.scope,
      services:
        item.category === 'DJ · 페스티벌' || item.category === '해외 행사'
          ? ['DJ', 'MC']
          : ['MC', '행사기획'],
      note: `[유사 행사 문의] '${item.title}' 이력과 유사한 ${item.scope} 행사 진행 및 섭외 상담을 요청합니다.`,
      timestamp: Date.now(),
    });
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1120]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <BusinessSection onSelectServiceInquiry={handleSelectServiceInquiry} />
        <McDjSection onSelectServiceInquiry={handleSelectServiceInquiry} />
        <ArtistSection onSelectArtistInquiry={handleSelectArtistInquiry} />
        <PortfolioSection onSelectCase={setSelectedPortfolio} />
        <ContactSection prefill={inquiryPrefill} />
      </main>

      <Footer onOpenInfo={setActiveInfoTopic} />

      <PortfolioModal
        item={selectedPortfolio}
        onClose={() => setSelectedPortfolio(null)}
        onInquireSimilar={handleInquireSimilarPortfolio}
      />

      <InfoModal
        topicId={activeInfoTopic}
        onClose={() => setActiveInfoTopic(null)}
      />
    </div>
  );
}
