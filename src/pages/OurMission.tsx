import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const statCards = [
  {
    value: '4,41,534',
    label: 'Crimes against women registered in 2024',
    detail: 'Across India in the 2024 annual record.',
  },
  {
    value: '71 sec',
    label: 'One registered case every 71 seconds',
    detail: 'Reflecting how frequent registered incidents remain.',
  },
  {
    value: '~27%',
    label: 'Cruelty by husband or relatives',
    detail: 'About 27% of registered crimes against women.',
  },
  {
    value: '+17.9%',
    label: 'Cybercrime up 17.9%',
    detail: 'Year-on-year growth in reported cybercrime cases.',
  },
] as const;

const yearlyCases = [
  { year: '2021', count: 428278, formatted: '4,28,278' },
  { year: '2022', count: 444256, formatted: '4,44,256' },
  { year: '2023', count: 448211, formatted: '4,48,211' },
  { year: '2024', count: 441534, formatted: '4,41,534' },
] as const;

const CHART_MAX = 500000;
const yAxisTicks = [
  { value: 500000, label: '5,00,000' },
  { value: 400000, label: '4,00,000' },
  { value: 300000, label: '3,00,000' },
  { value: 200000, label: '2,00,000' },
  { value: 100000, label: '1,00,000' },
  { value: 0, label: '0' },
] as const;

const helpSteps = [
  {
    step: '01',
    icon: 'hearing',
    title: 'Listen',
    desc: 'Uses permitted voice signals and context when enabled, without requiring you to look down at a screen.',
  },
  {
    step: '02',
    icon: 'psychology',
    title: 'Assess',
    desc: 'Evaluates those permitted signals to assess signs of possible distress in the moment.',
  },
  {
    step: '03',
    icon: 'notifications_active',
    title: 'Alert',
    desc: 'Supports sending alerts to trusted contacts and sharing location, where permissions and network allow.',
  },
] as const;

const trustPillars = [
  {
    icon: 'lock',
    title: 'Privacy',
    desc: 'Built around data minimization so only information required for active safety workflows is handled.',
  },
  {
    icon: 'check_circle',
    title: 'Consent',
    desc: 'Users stay in control of microphone, context, location, and notification permissions through device settings.',
  },
  {
    icon: 'verified',
    title: 'Accuracy',
    desc: 'Designed carefully around real-world conditions, recognizing that automated detection has clear limits.',
  },
  {
    icon: 'tune',
    title: 'False-Alarm Prevention',
    desc: 'Combines available signals and check-in steps where appropriate so everyday moments are not misread.',
  },
  {
    icon: 'shield',
    title: 'Responsible Escalation',
    desc: 'Focuses on timely support for trusted contacts without making guarantees or replacing emergency responders.',
  },
] as const;

export const OurMission: React.FC = () => {
  return (
    <div className="bg-background text-on-background antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col font-body-md">
      <Navbar />

      <main className="w-full flex-grow">
        {/* 1. Hero + Late-Night Story */}
        <header className="w-full bg-cream text-surface pt-12 pb-12 lg:pt-[72px] lg:pb-[80px] relative overflow-hidden">
          <div
            className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(circle,_rgba(92,26,36,0.05)_0%,_transparent_70%)]"
            aria-hidden="true"
          />
          {/* Decorative Hero Watermark */}
          <div
            className="pointer-events-none select-none absolute bottom-0 right-0 w-[72%] max-w-[280px] md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:w-[45%] lg:w-[46%] md:max-w-none aspect-[520/301] z-0 overflow-hidden"
            aria-hidden="true"
            style={{
              maskImage: 'radial-gradient(ellipse 85% 50% at 82% 50%, #000 28%, rgba(0, 0, 0, 0.5) 58%, transparent 96%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 85% 50% at 82% 50%, #000 28%, rgba(0, 0, 0, 0.5) 58%, transparent 96%)',
            }}
          >
            <img
              src="/images/mission-hero-watermark.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-right grayscale mix-blend-multiply opacity-[0.11] md:opacity-[0.20]"
            />
          </div>

          <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 relative z-10">
            <div className="md:max-w-[52%] lg:max-w-[53%]">
              <p className="text-burgundy font-heading font-semibold text-[12px] md:text-[13px] uppercase tracking-[0.12em] mb-4">
                OUR MISSION
              </p>
              <h1
                className="font-heading font-bold text-[#0C0A0B] mb-6 tracking-[-0.025em] leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 6vw, 3.25rem)' }}
              >
                Not every emergency gives someone time to ask for help.
              </h1>
              <div className="w-[48px] h-[3px] mt-5 mb-6 rounded-full bg-[#5C1A24]" aria-hidden="true" />
              <div className="bg-[#FFFFFF]/65 border border-[#5C1A24]/15 rounded-[16px] p-5 sm:p-7">
                <p className="font-heading font-semibold text-[12px] uppercase tracking-[0.12em] text-burgundy mb-2">
                  9:47 PM — WALKING BACK TO THE HOSTEL
                </p>
                <p className="font-body text-[15px] md:text-[18px] text-[#2C292A] leading-[1.65] mb-0">
                  It is 9:47 PM. A young woman walking back to her hostel notices someone following her.
                  In a moment like that, every second feels heavy—and even stopping to unlock her phone feels difficult.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          {/* 2. The Numbers */}
          <section
            className="relative overflow-hidden py-12 lg:py-[72px] border-b border-outline-variant/30"
            aria-labelledby="the-numbers-heading"
          >
            {/* Decorative Watermark centered behind chart */}
            <div
              className="pointer-events-none select-none absolute inset-x-0 bottom-[6%] md:bottom-[5%] h-[52%] max-h-[380px] md:h-[72%] md:max-h-none flex justify-center items-center z-0"
              aria-hidden="true"
            >
              <div
                className="h-full aspect-[4/7] max-w-[85vw] overflow-hidden"
                style={{
                  maskImage: 'radial-gradient(ellipse 70% 72% at 50% 50%, #000 32%, transparent 74%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 70% 72% at 50% 50%, #000 32%, transparent 74%)',
                }}
              >
                <img
                  src="/images/mission-watermark.png"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[36%_50%] grayscale opacity-[0.05] md:opacity-[0.08]"
                />
              </div>
            </div>

            <div className="w-full relative z-10">
              <p className="font-heading font-semibold text-[12px] md:text-[13px] tracking-[0.12em] uppercase text-bronze mb-3">
                THE NUMBERS
              </p>
              <h2
                id="the-numbers-heading"
                className="font-heading font-semibold leading-[1.2] text-left text-[#F2EDE9] text-balance mb-3 scroll-margin-[76px] sm:scroll-margin-16"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}
              >
                Persistently high across India
              </h2>
              <p className="font-body text-[15px] md:text-[18px] text-bronze-soft leading-[1.6] max-w-[72ch] mb-8">
                According to the National Crime Records Bureau&apos;s Crime in India 2024 report (released May 2026),
                registered crimes against women remain persistently high year after year.
              </p>

              {/* 4 Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
                {statCards.map((stat) => (
                  <div
                    key={stat.label}
                    className="min-w-0 flex flex-col h-full p-6 bg-[#161213] border border-[#3A2A2D] rounded-[16px]"
                  >
                    <p
                      className="font-heading font-bold text-bronze leading-[1.15] mb-2 tabular-nums"
                      style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2rem)' }}
                    >
                      {stat.value}
                    </p>
                    <h3 className="font-heading font-semibold text-[16px] md:text-[17px] text-[#F2EDE9] leading-snug mb-2">
                      {stat.label}
                    </h3>
                    <p className="font-body text-[15px] text-bronze-soft leading-[1.55] mt-auto mb-0">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Zero-Baseline Bar Chart (2021-2024) */}
              <figure
                className="p-4 sm:p-6 md:p-8 bg-[#161213]/45 border border-[#3A2A2D] rounded-[16px] mb-6"
                aria-labelledby="ncrb-chart-title"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
                  <figcaption
                    id="ncrb-chart-title"
                    className="font-heading font-semibold text-[18px] md:text-[20px] text-[#F2EDE9] leading-snug"
                  >
                    Registered Crimes Against Women (2021–2024)
                  </figcaption>
                  <span className="font-heading font-medium text-[12px] md:text-[13px] text-bronze-soft">
                    Y-axis starts at 0
                  </span>
                </div>

                {/* Plot Area */}
                <div className="flex items-stretch gap-2 sm:gap-4">
                  {/* Y-axis Labels */}
                  <div
                    className="w-14 sm:w-20 shrink-0 h-[220px] sm:h-[260px] flex flex-col justify-between text-right pr-1 sm:pr-2 select-none"
                    aria-hidden="true"
                  >
                    {yAxisTicks.map((tick) => (
                      <span
                        key={tick.value}
                        className="font-heading text-[11px] sm:text-[12px] leading-none text-bronze-soft tabular-nums -translate-y-1/2 first:translate-y-0 last:translate-y-1/2"
                      >
                        {tick.label}
                      </span>
                    ))}
                  </div>

                  {/* Gridlines + 4 Bars */}
                  <div className="relative flex-1 min-w-0 h-[220px] sm:h-[260px] border-l border-b border-[#3A2A2D]">
                    {/* Horizontal gridlines at 100k intervals */}
                    <div className="absolute inset-0 flex flex-col justify-between pointer-events-none" aria-hidden="true">
                      {yAxisTicks.map((tick) => (
                        <div
                          key={tick.value}
                          className={`w-full ${
                            tick.value === 0 ? 'border-b-0' : 'border-t border-[#3A2A2D]/70'
                          }`}
                        />
                      ))}
                    </div>

                    {/* Bars anchored cleanly to zero baseline */}
                    <div className="relative z-10 h-full grid grid-cols-4 gap-2 sm:gap-6 px-1.5 sm:px-6 items-end">
                      {yearlyCases.map((entry) => {
                        const heightPct = (entry.count / CHART_MAX) * 100;
                        const isLatest = entry.year === '2024';
                        return (
                          <div key={entry.year} className="h-full flex flex-col justify-end items-center min-w-0">
                            <span
                              className={`font-heading font-semibold text-[11px] min-[400px]:text-[12px] sm:text-[13px] tabular-nums whitespace-nowrap mb-1.5 ${
                                isLatest ? 'text-[#FFB4B4]' : 'text-[#F2EDE9]'
                              }`}
                            >
                              {entry.formatted}
                            </span>
                            <div
                              className={`w-full max-w-[64px] rounded-t-[6px] transition-opacity ${
                                isLatest
                                  ? 'bg-[#FFB4B4] border border-[#FFB4B4]'
                                  : 'bg-[#5C1A24] border border-[#FFB4B4]/45'
                              }`}
                              style={{ height: `${heightPct}%` }}
                              role="img"
                              aria-label={`${entry.year}: ${entry.formatted} registered cases`}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* X-axis Year Labels */}
                <div className="flex items-center gap-2 sm:gap-4 mt-2.5">
                  <div className="w-14 sm:w-20 shrink-0" aria-hidden="true" />
                  <div className="flex-1 grid grid-cols-4 gap-2 sm:gap-6 px-1.5 sm:px-6 text-center">
                    {yearlyCases.map((entry) => (
                      <span
                        key={entry.year}
                        className={`font-heading font-semibold text-[13px] sm:text-[14px] ${
                          entry.year === '2024' ? 'text-[#FFB4B4]' : 'text-[#F2EDE9]'
                        }`}
                      >
                        {entry.year}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="font-body text-[14px] md:text-[15px] text-bronze-soft leading-[1.6] mt-5 mb-0">
                  Registered cases stood at 4,28,278 in 2021, 4,44,256 in 2022, and 4,48,211 in 2023,
                  with a slight dip to 4,41,534 in 2024—remaining persistently high overall.
                </p>
              </figure>

              {/* Context Note & NCRB Source */}
              <div className="space-y-2">
                <p className="font-body text-[14px] md:text-[15px] text-bronze-soft leading-[1.6] max-w-[78ch]">
                  The BNS replaced the IPC in July 2024, so comparisons across years need care. Figures cover registered cases only; many incidents go unreported.
                </p>
                <p className="font-body text-[14px] md:text-[15px] text-bronze-soft leading-[1.6]">
                  Source:{' '}
                  <a
                    href="https://ncrb.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="National Crime Records Bureau, Crime in India 2024 (external site)"
                    className="group text-bronze hover:text-[#F2EDE9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] rounded"
                  >
                    <span className="underline underline-offset-4 decoration-1 decoration-[color:color-mix(in_srgb,var(--bronze)_50%,transparent)] group-hover:decoration-[#F2EDE9]">
                      National Crime Records Bureau, Crime in India
                    </span>
                    {' '}
                    <span className="whitespace-nowrap">
                      <span className="underline underline-offset-4 decoration-1 decoration-[color:color-mix(in_srgb,var(--bronze)_50%,transparent)] group-hover:decoration-[#F2EDE9]">
                        2024
                      </span>
                      <span
                        className="material-symbols-outlined !text-[0.9em] leading-none ml-1.5 align-middle"
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </span>
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* 3. The Gap */}
          <section className="py-12 lg:py-[64px] border-b border-outline-variant/30" aria-labelledby="the-gap-heading">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-12 items-center">
              <div className="min-w-0">
                <p className="font-heading font-semibold text-[12px] md:text-[13px] tracking-[0.12em] uppercase text-bronze mb-3">
                  THE GAP
                </p>
                <h2
                  id="the-gap-heading"
                  className="font-heading font-semibold leading-[1.2] text-[#F2EDE9] mb-4 scroll-margin-[76px] sm:scroll-margin-16"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}
                >
                  Most tools still wait for an SOS tap
                </h2>
                <p className="font-body text-[15px] md:text-[18px] text-bronze-soft leading-[1.65] mb-4 max-w-[65ch]">
                  Most personal safety apps assume the person in distress can reach their phone, unlock the screen,
                  open an app, and press an SOS button.
                </p>
                <p className="font-body text-[15px] md:text-[18px] text-bronze-soft leading-[1.65] mb-0 max-w-[65ch]">
                  In real emergencies—when someone is startled, physically restricted, running, or simply unable to reach their device—that single manual step can be the hardest one to complete.
                </p>
              </div>
              <div className="bg-[#49131C]/45 border-l-4 border-l-[#FFB4B4] rounded-[16px] p-6 sm:p-7">
                <span className="material-symbols-outlined text-bronze text-[26px] leading-none mb-3 block" aria-hidden="true">
                  touch_app
                </span>
                <p className="font-body text-[15px] md:text-[18px] text-bronze-soft-maroon leading-[1.6] mb-0">
                  Safety technology should offer support when pressing a button isn&apos;t possible—not only after someone manages to unlock their phone.
                </p>
              </div>
            </div>
          </section>

          {/* 4. How ARIA Helps (Listen, Assess, Alert) */}
          <section className="py-12 lg:py-[72px] border-b border-outline-variant/30" aria-labelledby="how-aria-helps-heading">
            <div className="w-full">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                <div>
                  <p className="font-heading font-semibold text-[12px] md:text-[13px] tracking-[0.12em] uppercase text-bronze mb-3">
                    HOW ARIA HELPS
                  </p>
                  <h2
                    id="how-aria-helps-heading"
                    className="font-heading font-semibold leading-[1.2] text-[#F2EDE9] mb-0 scroll-margin-[76px] sm:scroll-margin-16"
                    style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}
                  >
                    Listen, Assess, Alert
                  </h2>
                </div>
                <span className="self-start md:self-auto font-heading font-semibold text-[12px] leading-none whitespace-nowrap px-3 py-1.5 rounded-full bg-[#5C1A24]/30 text-bronze border border-[color:color-mix(in_srgb,var(--bronze)_40%,transparent)]">
                  In Development
                </span>
              </div>

              <p className="font-body text-[15px] md:text-[18px] text-bronze-soft leading-[1.6] max-w-[72ch] mb-8">
                ARIA is currently in development as an assistance layer. Using permitted voice signals and context,
                it assesses possible distress and supports alerts to trusted contacts and location sharing, where permissions and network allow.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {helpSteps.map((item) => (
                  <div
                    key={item.title}
                    className="min-w-0 flex flex-col h-full p-6 bg-[#161213] border border-[#3A2A2D] rounded-[16px]"
                  >
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-[12px] bg-[#5C1A24]/25 flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-bronze !text-[24px] leading-none" aria-hidden="true">
                          {item.icon}
                        </span>
                      </div>
                      <span className="font-heading font-semibold text-[13px] text-bronze leading-none">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-[20px] text-[#F2EDE9] leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-[15px] md:text-[17px] text-bronze-soft leading-[1.6] mb-0">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Trust and Responsibility */}
          <section className="py-12 lg:py-[72px] border-b border-outline-variant/30" aria-labelledby="trust-responsibility-heading">
            <div className="w-full">
              <p className="font-heading font-semibold text-[12px] md:text-[13px] tracking-[0.12em] uppercase text-bronze mb-3">
                TRUST &amp; RESPONSIBILITY
              </p>
              <h2
                id="trust-responsibility-heading"
                className="font-heading font-semibold leading-[1.2] text-[#F2EDE9] mb-3 scroll-margin-[76px] sm:scroll-margin-16"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}
              >
                Safety tools only work when people can trust them
              </h2>
              <p className="font-body text-[15px] md:text-[18px] text-bronze-soft leading-[1.6] max-w-[72ch] mb-8">
                Every design decision in ARIA is shaped by privacy, user consent, accuracy, false-alarm prevention, and responsible escalation.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 md:auto-rows-fr gap-5">
                {trustPillars.map((pillar, index) => {
                  const placementClass =
                    index === 3
                      ? 'md:col-span-2 lg:col-span-2 lg:col-start-2'
                      : index === 4
                        ? 'md:col-span-2 md:col-start-2 lg:col-span-2 lg:col-start-4'
                        : 'md:col-span-2 lg:col-span-2';
                  return (
                    <div
                      key={pillar.title}
                      className={`min-w-0 flex flex-col h-full p-6 bg-[#161213] border border-[#3A2A2D] rounded-[16px] ${placementClass}`}
                    >
                      <div className="h-11 w-11 shrink-0 rounded-[12px] bg-[#5C1A24]/25 flex items-center justify-center mb-4">
                        <span className="material-symbols-outlined text-bronze text-[22px] leading-none" aria-hidden="true">
                          {pillar.icon}
                        </span>
                      </div>
                      <h3 className="font-heading font-semibold text-[18px] md:text-[19px] text-[#F2EDE9] leading-snug mb-2">
                        {pillar.title}
                      </h3>
                      <p className="font-body text-[15px] md:text-[16px] text-bronze-soft leading-[1.6] mb-0">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 6. Disclaimer */}
          <section className="py-12" aria-labelledby="mission-disclaimer-heading">
            <div className="w-full bg-[#49131C] rounded-xl p-6 md:p-10 border-l-[4px] border-[#ffb2b8]/70">
              <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#5C1A24] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-bronze text-[22px]" aria-hidden="true">
                    warning
                  </span>
                </div>
                <div>
                  <h2
                    id="mission-disclaimer-heading"
                    className="font-heading font-semibold text-[20px] sm:text-[22px] text-[#F2EDE9] leading-[1.3] mb-2 scroll-margin-[76px] sm:scroll-margin-16"
                  >
                    Emergency Services Notice
                  </h2>
                  <p className="font-body text-[15px] md:text-[18px] leading-[1.6] text-bronze-soft-maroon max-w-[75ch] mb-0">
                    ARIA is not a replacement for emergency services. In an emergency, call 112 (national emergency number) or 181 (Women Helpline).
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* 7. Closing Call to Action */}
        <section className="w-full bg-cream text-[#0C0A0B] py-12 lg:py-16 px-5 sm:px-6 lg:px-10 text-center">
          <div className="max-w-[1000px] mx-auto">
            <p className="font-quote italic text-[20px] sm:text-[24px] md:text-[28px] text-[#5C1A24] leading-[1.4] mb-4">
              Your voice. Your alert. Your safety.
            </p>
            <h2
              className="font-heading font-bold text-[#0C0A0B] leading-[1.2] mb-6 text-balance"
              style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)' }}
            >
              Help us build safer, more responsive technology.
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                to="/partner-with-us"
                className="w-full max-w-[360px] sm:w-auto bg-[#5C1A24] text-[#F2EDE9] font-heading font-semibold text-[16px] px-7 min-h-[48px] sm:min-w-[180px] rounded-full inline-flex items-center justify-center hover:bg-[#49131C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-3 focus-visible:ring-offset-[#F2EDE9] cursor-pointer"
              >
                Partner With Us
              </Link>
              <Link
                to="/privacy-and-safety"
                className="w-full max-w-[360px] sm:w-auto border border-[#5C1A24] text-[#5C1A24] bg-transparent font-heading font-semibold text-[16px] px-7 min-h-[48px] sm:min-w-[180px] rounded-full inline-flex items-center justify-center gap-2 hover:bg-[#5C1A24]/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-3 focus-visible:ring-offset-[#F2EDE9] cursor-pointer"
              >
                Read Privacy &amp; Safety
                <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default OurMission;
