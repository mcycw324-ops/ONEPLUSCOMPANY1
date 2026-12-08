import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  AGENCY_IMAGES,
  DIRECTOR_PROFILE,
  ServiceType,
} from '../data/agencyData';
import { StoreImage } from './StoreImage';

export interface InquiryPrefill {
  services?: ServiceType[];
  scope?: '국내' | '해외';
  eventType?: string;
  note?: string;
  timestamp: number;
}

interface ContactSectionProps {
  prefill: InquiryPrefill | null;
}

const SERVICE_OPTIONS: { id: ServiceType; label: string; desc: string }[] = [
  { id: 'MC', label: 'MC', desc: '축제 · 기념식 · 공식 의전' },
  { id: 'DJ', label: 'DJ', desc: '페스티벌 · 파티 · 하우스 셋' },
  { id: '공연', label: '공연 섭외', desc: '가수 · 라이브 밴드 · 퍼포먼스' },
  { id: '행사기획', label: '행사기획', desc: '기획 연출 · 음악감독 · 현장 운영' },
];

const EVENT_TYPES = [
  '기업행사 · 송년회',
  '지자체 · 지역축제',
  '공연 · 페스티벌',
  '기념식 · 의전행사',
  '해외 인센티브 · 글로벌 행사',
  '기타 행사',
];

const AUDIENCE_RANGES = [
  '100명 미만',
  '100명 ~ 300명',
  '300명 ~ 1,000명',
  '1,000명 이상',
  '미정 / 협의',
];

const BUDGET_RANGES = [
  '1,000만원 미만',
  '1,000만원 ~ 3,000만원',
  '3,000만원 ~ 5,000만원',
  '5,000만원 이상',
  '예산 협의 후 결정',
];

export function ContactSection({ prefill }: ContactSectionProps) {
  const [managerName, setManagerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [regionScope, setRegionScope] = useState<'국내' | '해외'>('국내');
  const [eventDate, setEventDate] = useState('');
  const [eventVenue, setEventVenue] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [audienceSize, setAudienceSize] = useState(AUDIENCE_RANGES[1]);
  const [selectedServices, setSelectedServices] = useState<ServiceType[]>(['MC', '행사기획']);
  const [budget, setBudget] = useState(BUDGET_RANGES[4]);
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setSubmitted(false);
    if (prefill.services && prefill.services.length > 0) {
      setSelectedServices(prefill.services);
    }
    if (prefill.scope) {
      setRegionScope(prefill.scope);
    }
    if (prefill.eventType) {
      setEventType(prefill.eventType);
    }
    if (prefill.note) {
      setDetails(prefill.note);
    }
  }, [prefill]);

  const toggleService = (service: ServiceType) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!managerName.trim() || !phone.trim() || !email.trim()) {
      setError('담당자 성함, 연락처(전화번호), 이메일 주소를 모두 입력해 주세요.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('올바른 이메일 주소를 입력해 주세요.');
      return;
    }
    if (!eventDate.trim() || !eventVenue.trim()) {
      setError('행사 예정 날짜와 행사 장소(도시/베뉴)를 입력해 주세요.');
      return;
    }
    if (selectedServices.length === 0) {
      setError('MC, DJ, 공연 섭외, 행사기획 중 최소 1개 이상의 희망 분야를 선택해 주세요.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setManagerName('');
    setPhone('');
    setEmail('');
    setEventDate('');
    setEventVenue('');
    setDetails('');
    setSubmitted(false);
  };

  const mailtoSubject = encodeURIComponent(
    `[ONE PLUS COMPANY 행사 문의] ${regionScope} · ${eventType} (${eventDate || '일정 협의'})`
  );
  const mailtoBody = encodeURIComponent(
    `담당자: ${managerName}\n연락처: ${phone}\n이메일: ${email}\n국내/해외: ${regionScope}\n일시/장소: ${eventDate} / ${eventVenue}\n행사 종류/예상 인원: ${eventType} / ${audienceSize}\n선택 분야: ${selectedServices.join(', ')}\n예산 범위: ${budget}\n상세 요청사항:\n${details || '-'}`
  );
  const mailtoLink = `mailto:${DIRECTOR_PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-white border-t border-neutral-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Real Contact Details & Studio Portrait */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A88544] mb-3">
                CONTACT · 행사 상담 및 섭외 문의
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1120] mb-4 text-balance">
                후회 없는 선택, 무대에 감성과 영혼을 담아 내겠습니다.
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                ONE PLUS COMPANY 대표 {DIRECTOR_PROFILE.nameKo} ({DIRECTOR_PROFILE.stageTitle})에게
                행사 일정과 구성을 남겨주시거나 아래 공식 연락처로 바로 문의해 주세요.
              </p>
            </div>

            <div className="aspect-[16/10] bg-[#0B1120] rounded-sm overflow-hidden relative">
              <StoreImage
                src={AGENCY_IMAGES.studioSofaShadow}
                alt="ONE PLUS COMPANY 대표 양철원 스튜디오 포트레이트"
                objectPosition="center center"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 text-white">
                <p className="text-xs font-semibold text-[#D8B878] mb-0.5">
                  {DIRECTOR_PROFILE.nameKo} ({DIRECTOR_PROFILE.nameEn}) · {DIRECTOR_PROFILE.stageTitle}
                </p>
                <p className="text-sm font-medium text-neutral-100">
                  대한민국 전국 및 해외 전 지역 행사 진행
                </p>
              </div>
            </div>

            {/* Real Direct Contact Channels from PDF Page 9 */}
            <div className="border border-neutral-200 bg-[#F8FAFC] p-6 rounded-sm space-y-4 text-sm">
              <p className="text-xs font-bold tracking-[0.18em] text-[#0B1120] uppercase">
                직접 상담 연락처 (DIRECT CONTACT)
              </p>

              <a
                href={DIRECTOR_PROFILE.phoneHref}
                className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-3 hover:text-[#A88544] transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-neutral-500">
                  <Phone className="w-4 h-4 text-[#A88544]" />
                  <span>PHONE</span>
                </span>
                <span className="font-bold text-[#0B1120] tabular-nums">
                  {DIRECTOR_PROFILE.phoneDisplay}
                </span>
              </a>

              <a
                href={DIRECTOR_PROFILE.emailHref}
                className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-3 hover:text-[#A88544] transition-colors"
              >
                <span className="inline-flex items-center gap-2 text-neutral-500">
                  <Mail className="w-4 h-4 text-[#A88544]" />
                  <span>E-MAIL</span>
                </span>
                <span className="font-bold text-[#0B1120]">{DIRECTOR_PROFILE.email}</span>
              </a>

              <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-3">
                <span className="inline-flex items-center gap-2 text-neutral-500">
                  <Instagram className="w-4 h-4 text-[#A88544]" />
                  <span>INSTAGRAM</span>
                </span>
                <div className="text-right space-y-1">
                  {DIRECTOR_PROFILE.instagram.map((ig) => (
                    <a
                      key={ig.handle}
                      href={ig.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block font-semibold text-[#0B1120] hover:text-[#A88544] transition-colors"
                    >
                      {ig.handle}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-neutral-500">WEB DOMAIN</span>
                <span className="font-semibold text-[#0B1120]">{DIRECTOR_PROFILE.domain}</span>
              </div>
            </div>
          </div>

          {/* Right: Structured Event Inquiry System Form */}
          <div className="lg:col-span-7 border border-neutral-200 bg-white p-6 sm:p-10 rounded-sm">
            {submitted ? (
              <div className="py-6">
                <div className="flex items-center gap-3 mb-4 text-[#0B1120]">
                  <CheckCircle2 className="w-7 h-7 text-[#A88544] shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[#A88544]">
                      문의 내용 확인 완료
                    </p>
                    <h3 className="font-display text-2xl font-bold">
                      행사 상담 문의가 준비되었습니다
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6">
                  <span className="font-semibold text-[#0B1120]">{managerName}</span> 담당자님의
                  행사 요청서가 정리되었습니다. 아래 버튼으로 이메일 앱을 열어{' '}
                  <span className="font-semibold text-[#0B1120]">{DIRECTOR_PROFILE.email}</span>로 바로 발송하시거나,{' '}
                  <a href={DIRECTOR_PROFILE.phoneHref} className="font-semibold text-[#0B1120] underline">
                    {DIRECTOR_PROFILE.phoneDisplay}
                  </a>
                  로 직접 전화 상담이 가능합니다.
                </p>

                <div className="border-t border-b border-neutral-200 py-4 space-y-2.5 text-sm mb-8 tabular-nums">
                  <div className="flex justify-between gap-4">
                    <span className="text-neutral-500">행사 구분 · 종류</span>
                    <span className="font-semibold text-[#0B1120] text-right">
                      {regionScope} 행사 · {eventType}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-neutral-500">일시 · 장소</span>
                    <span className="font-semibold text-[#0B1120] text-right">
                      {eventDate} · {eventVenue}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-neutral-500">예상 인원 · 예산</span>
                    <span className="font-semibold text-[#0B1120] text-right">
                      {audienceSize} · {budget}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-neutral-500">선택 서비스</span>
                    <span className="font-semibold text-[#A88544] text-right">
                      {selectedServices.join(', ')}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoLink}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C8A461] text-[#07090E] text-xs font-bold tracking-wider rounded-full hover:bg-[#D8B878] transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>이메일로 바로 보내기 ({DIRECTOR_PROFILE.email})</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3.5 bg-[#0B1120] text-[#D8B878] text-xs font-bold tracking-wider rounded-full hover:bg-[#131D36] transition-colors cursor-pointer"
                  >
                    새 문의 작성하기
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="border-b border-neutral-200 pb-4">
                  <h3 className="font-display text-xl font-bold text-[#0B1120]">
                    행사 문의서 작성
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1">
                    담당자, 일정·장소, 희망 분야(MC·DJ·공연·행사기획)를 입력하시면 신속히 일정 확인 및 안내를 드립니다.
                  </p>
                </div>

                {/* 1. 담당자 및 연락처 */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      담당자명 *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={managerName}
                      onChange={(e) => setManagerName(e.target.value)}
                      placeholder="담당자 성함"
                      className="w-full px-3.5 py-2.5 min-h-[42px] border border-neutral-300 rounded-sm text-sm focus:outline-none focus:border-[#0B1120]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      연락처 *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-3.5 py-2.5 min-h-[42px] border border-neutral-300 rounded-sm text-sm tabular-nums focus:outline-none focus:border-[#0B1120]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      이메일 *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 min-h-[42px] border border-neutral-300 rounded-sm text-sm focus:outline-none focus:border-[#0B1120]"
                    />
                  </div>
                </div>

                {/* 2. 국내 / 해외 구분 */}
                <div>
                  <span className="block text-xs font-semibold text-neutral-700 mb-2">
                    국내 / 해외 구분 *
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRegionScope('국내')}
                      className={`flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-sm border text-sm font-semibold transition-colors cursor-pointer ${
                        regionScope === '국내'
                          ? 'bg-[#0B1120] text-[#D8B878] border-[#0B1120]'
                          : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                      <span>국내 행사 (전국)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegionScope('해외')}
                      className={`flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-sm border text-sm font-semibold transition-colors cursor-pointer ${
                        regionScope === '해외'
                          ? 'bg-[#0B1120] text-[#D8B878] border-[#0B1120]'
                          : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-500'
                      }`}
                    >
                      <Globe className="w-4 h-4" />
                      <span>해외 행사 (글로벌)</span>
                    </button>
                  </div>
                </div>

                {/* 3. 행사 날짜 및 장소 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-date"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      행사 예정 날짜 *
                    </label>
                    <input
                      id="inq-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[42px] border border-neutral-300 rounded-sm text-sm tabular-nums focus:outline-none focus:border-[#0B1120]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-venue"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      행사 장소 (지역 · 베뉴) *
                    </label>
                    <input
                      id="inq-venue"
                      type="text"
                      value={eventVenue}
                      onChange={(e) => setEventVenue(e.target.value)}
                      placeholder={
                        regionScope === '국내'
                          ? '예: 광주 · 서울 · 부산 등 행사장'
                          : '예: 베트남 나트랑 · 일본 오키나와 · 대만 타이페이'
                      }
                      className="w-full px-3.5 py-2.5 min-h-[42px] border border-neutral-300 rounded-sm text-sm focus:outline-none focus:border-[#0B1120]"
                    />
                  </div>
                </div>

                {/* 4. 행사 종류 및 예상 인원 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-type"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      행사 종류
                    </label>
                    <select
                      id="inq-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-neutral-300 rounded-sm text-sm focus:outline-none focus:border-[#0B1120]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="inq-audience"
                      className="block text-xs font-semibold text-neutral-700 mb-1.5"
                    >
                      예상 참석 인원
                    </label>
                    <select
                      id="inq-audience"
                      value={audienceSize}
                      onChange={(e) => setAudienceSize(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-neutral-300 rounded-sm text-sm focus:outline-none focus:border-[#0B1120]"
                    >
                      {AUDIENCE_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 5. MC / DJ / 공연 / 행사기획 선택 */}
                <div>
                  <span className="block text-xs font-semibold text-neutral-700 mb-2">
                    희망 서비스 선택 (복수 선택 가능) *
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {SERVICE_OPTIONS.map((opt) => {
                      const active = selectedServices.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleService(opt.id)}
                          aria-pressed={active}
                          className={`p-3 rounded-sm border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0B1120] text-white border-[#0B1120]'
                              : 'bg-white text-neutral-800 border-neutral-300 hover:border-neutral-500'
                          }`}
                        >
                          <span
                            className={`block text-xs font-bold mb-0.5 ${
                              active ? 'text-[#D8B878]' : 'text-[#0B1120]'
                            }`}
                          >
                            {opt.label}
                          </span>
                          <span
                            className={`block text-[11px] leading-snug ${
                              active ? 'text-neutral-300' : 'text-neutral-500'
                            }`}
                          >
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 6. 예산 및 상세 요청사항 */}
                <div>
                  <label
                    htmlFor="inq-budget"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    예상 예산 범위
                  </label>
                  <select
                    id="inq-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[42px] bg-white border border-neutral-300 rounded-sm text-sm focus:outline-none focus:border-[#0B1120]"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-details"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    상세 요청사항 (희망 아티스트, 음향·장비 세팅 등)
                  </label>
                  <textarea
                    id="inq-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="희망하시는 가수·공연팀, MC/DJ 진행 구성, 음향·디제이 장비(Pioneer Opusquad 등) 세팅 관련 사항을 남겨주세요."
                    className="w-full px-3.5 py-3 border border-neutral-300 rounded-sm text-sm focus:outline-none focus:border-[#0B1120] resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs font-semibold text-red-700" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#C8A461] text-[#07090E] py-4 min-h-[48px] rounded-full text-sm font-bold tracking-wider hover:bg-[#D8B878] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1120] focus-visible:ring-offset-2"
                >
                  문의 내용 정리 및 접수하기
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
