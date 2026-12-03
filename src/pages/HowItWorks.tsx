import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Toast } from '../components/Toast';
import { AriaWorkflowAnimation } from '../components/AriaWorkflowAnimation';

interface ExplainerCardProps {
  icon: string;
  title: string;
  tag?: string;
  desc: string;
  variant?: 'input' | 'outcome';
  delay?: number;
}

const ExplainerCard: React.FC<ExplainerCardProps> = React.memo(
  ({ icon, title, tag, desc, variant = 'input', delay = 0 }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mediaQuery.matches) {
        setReducedMotion(true);
        setVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.12 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    const isOutcome = variant === 'outcome';

    return (
      <div
        ref={ref}
        className={`h-full ${
          reducedMotion
            ? 'opacity-100 translate-y-0'
            : `transition-[opacity,transform] duration-[400ms] ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`
        }`}
        style={reducedMotion ? undefined : { transitionDelay: `${delay}ms` }}
      >
        <div
          tabIndex={0}
          className={`h-full rounded-[16px] p-6 transition-[transform,border-color,box-shadow] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151314] ${
            isOutcome
              ? 'bg-[#49131C] border border-[#3A2A2D] border-l-4 border-l-[#FFB4B4] flex flex-col justify-center hover:-translate-y-1 hover:border-[#FFB4B4]/40 hover:border-l-[#FFB4B4] hover:shadow-[0_12px_28px_rgba(92,26,36,0.45)]'
              : 'bg-[#161213] border border-[#3A2A2D] flex flex-col hover:-translate-y-1 hover:border-[#FFB4B4]/40 hover:shadow-[0_12px_28px_rgba(92,26,36,0.35)]'
          }`}
        >
          <div className="flex flex-wrap justify-between items-center gap-2">
            <div className="w-12 h-12 bg-[#5C1A24]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <span
                className="material-symbols-outlined text-[#FFB4B4] !text-[24px] leading-none"
                aria-hidden="true"
              >
                {icon}
              </span>
            </div>
            {tag && (
              <span className="font-['Poppins',sans-serif] font-semibold text-[12px] leading-none whitespace-nowrap px-[10px] py-[4px] rounded-[9999px] bg-[#5C1A24]/25 text-[#FFB4B4] border border-[#FFB4B4]/40">
                {tag}
              </span>
            )}
          </div>
          <h3
            className={`font-['Poppins',sans-serif] font-semibold text-[#F2EDE9] mt-4 tracking-normal leading-snug ${
              isOutcome ? 'text-[22px]' : 'text-[20px]'
            }`}
          >
            {title}
          </h3>
          <p
            className={`font-glacial text-[#D8D3D0] leading-[1.6] mt-2 ${
              isOutcome ? 'text-[17px]' : 'text-[16px]'
            }`}
          >
            {desc}
          </p>
        </div>
      </div>
    );
  }
);

ExplainerCard.displayName = 'ExplainerCard';

const STAGE_CHIPS = ['Detect', 'Understand', 'Assess', 'Alert', 'Assist'] as const;

interface ScenarioCardProps {
  icon: string;
  title: string;
  situation: string;
  designedTo: string;
  number: number;
  variant?: 'personal' | 'neutral';
  delay?: number;
}

const ScenarioCard: React.FC<ScenarioCardProps> = React.memo(
  ({ icon, title, situation, designedTo, number, variant = 'neutral', delay = 0 }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mediaQuery.matches) {
        setReducedMotion(true);
        setVisible(true);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    const isPersonal = variant === 'personal';

    return (
      <div
        ref={ref}
        className={`h-full min-w-0 ${
          reducedMotion
            ? 'opacity-100 translate-y-0'
            : `transition-[opacity,transform] duration-[400ms] ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`
        }`}
        style={reducedMotion ? undefined : { transitionDelay: `${delay}ms` }}
        tabIndex={0}
      >
        <div className={`relative h-full rounded-[16px] p-6 sm:p-[28px] border border-[#3A2A2D] transition-transform duration-400 hover:-translate-y-4 hover:border-[#FFB4B4]/40 hover:shadow-[0_12px_28px_rgba(92,26,36,0.35)] focus-visible:-translate-y-4 focus-visible:border-[#FFB4B4]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24]/40 focus-visible:ring-offset-4 focus-visible:ring-offset-[#161213] ${isPersonal ? 'border-t-3 border-t-[#FFB4B4] bg-[#49131C]/40' : 'bg-[#161213]'}`}>
          <div className="flex items-center justify-between gap-4 mb-3">
            <div className="w-14 h-14 bg-[#5C1A24]/25 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-[#FFB4B4] text-[28px] leading-none" aria-hidden="true">{icon}</span>
            </div>
            <span className="font-['Poppins',sans-serif] font-semibold text-[13px] text-[#FFB4B4]/60 leading-none">{`0${number}`}</span>
          </div>
          <h3 className="font-['Poppins',sans-serif] font-semibold text-[22px] tracking-normal text-[#F2EDE9] mt-[16px] mb-3 leading-snug">{title}</h3>
          <p className="font-['Poppins',sans-serif] font-semibold text-[12px] tracking-[0.12em] uppercase text-[#FFB4B4]/80 mb-2">
            WHO IT'S FOR
          </p>
          <p className="font-glacial text-[17px] text-[#F2EDE9] mb-5 leading-relaxed">{situation}</p>
          <div className="border-t border-[#3A2A2D]/60 my-4" />
          <p className="font-['Poppins',sans-serif] font-semibold text-[12px] tracking-[0.12em] uppercase text-[#FFB4B4]/80 mb-2">
            HOW ARIA IS DESIGNED TO HELP
          </p>
          <p className="font-glacial text-[17px] text-[#D8D3D0] leading-[1.6] mb-0">{designedTo}</p>
        </div>
      </div>
    );
  }
);

ScenarioCard.displayName = 'ScenarioCard';

export const HowItWorks: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Fix #9: Replace alert() with non-blocking toast
  const handleShare = useCallback(() => {
    if (navigator.share) {
      navigator.share({
        title: 'ARIA - Intelligent Safety Platform',
        text: 'Learn how ARIA uses AI and signal fusion for emergency response.',
        url: window.location.href,
      }).catch(() => {
        // User cancelled share — no action needed
      });
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setToastMessage('Link copied to clipboard!');
      }).catch(() => {
        setToastMessage('Could not copy link. Please copy it from the address bar.');
      });
    }
  }, []);

  const inputCards = [
    { icon: 'graphic_eq', title: 'Voice Analysis', tag: 'AI/ML', desc: 'An AI/ML module analyzes audio for potential distress signals, SOS phrases, or abnormal vocal patterns.' },
    { icon: 'directions_run', title: 'Motion Detection', tag: 'Rule-based (V1)', desc: 'Uses the phone\'s built-in accelerometer to flag unusual motion, sudden acceleration, or impact-like movement.' },
    { icon: '360', title: 'Rotation Detection', tag: 'Rule-based (V1)', desc: 'Uses the built-in gyroscope to flag sudden rotation or orientation changes.' },
    { icon: 'radar', title: 'Contextual Signals', tag: undefined, desc: 'Considers user interaction, device state, recent sensor activity, and location when permission is granted.' },
  ];

  const fusionCard = { icon: 'hub', title: 'Risk Fusion', desc: 'Combines voice, motion, rotation, and context into one confidence-based risk score, so no single sensor decides alone. This helps reduce false alarms.' };

  const decisionCard = { icon: 'gavel', title: 'Decision Engine', desc: 'Chooses the response: keep monitoring, ask the user \'Are you safe?\', or create an incident and begin alerting.' };

  const scenarios = [
    {
      icon: 'person',
      title: 'Personal Safety',
      situation: 'Walking alone at night or through an unfamiliar area.',
      designedTo: "Monitor voice, motion, and context in the background, and ask 'Are you safe?' before alerting trusted contacts.",
      variant: 'personal',
    },
    {
      icon: 'school',
      title: 'Campus / Institutions',
      situation: 'A student who needs help on a large campus.',
      designedTo: 'Share incident context with authorized campus security where available.',
    },
    {
      icon: 'business',
      title: 'Organizations',
      situation: 'Lone workers or staff in high-risk environments.',
      designedTo: 'Alert designated contacts quickly and keep an incident record for follow-up.',
    },
    {
      icon: 'local_police',
      title: 'Public Safety',
      situation: 'Responders who arrive with little context.',
      designedTo: 'Share incident details with authorized response dashboards where available.',
    },
  ] as const;

  return (
    <div className="antialiased bg-background text-on-background min-h-screen flex flex-col font-body-md">
      {/* Fix #12, #14: Shared Navbar with dynamic active state */}
      <Navbar />

      {/* Fix #9: Toast notification */}
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}

      {/* Page Header */}
      <section className="bg-cream-section relative pt-12 lg:pt-[64px] pb-0 px-5 sm:px-6 lg:px-10 text-center">
        <div className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(circle,_rgba(92,26,36,0.10)_0%_,_transparent_70%)]" aria-hidden="true"></div>
        <div className="max-w-[1200px] mx-auto relative z-10">
          <span className="font-label-caps text-label-caps tracking-[0.2em] text-primary-container dark:text-secondary mb-4 md:mb-6 block">
            THE TECHNOLOGY
          </span>
          <h1 className="font-display-hero text-[clamp(2rem,8vw,3rem)] lg:text-display-hero text-[#0C0A0B] dark:text-on-background mb-6 md:mb-8">
            How ARIA Works
          </h1>
          <p className="font-glacial text-xl md:text-2xl leading-relaxed text-[#2C292A] dark:text-on-surface-variant max-w-3xl mx-auto mb-6">
            ARIA continuously reads multiple real-time signals, fuses them into a single risk picture, and decides
            in seconds whether and how to act
          </p>
          <div className="flex flex-wrap items-center justify-center gap-[12px]">
            {STAGE_CHIPS.map((stage, idx) => (
              <React.Fragment key={stage}>
                <span className="font-['Poppins',sans-serif] font-medium text-[14px] leading-none px-4 py-2 rounded-[9999px] border border-[#7A2B37]/70 bg-[#5C1A24]/20 text-[#F2EDE9]">
                  {stage}
                </span>
                {idx < STAGE_CHIPS.length - 1 && (
                  <svg
                    width="18"
                    height="12"
                    viewBox="0 0 18 12"
                    fill="none"
                    className="hidden md:inline-block text-[#FFB4B4]/80 flex-shrink-0"
                    aria-hidden="true"
                  >
                    <line x1="1" y1="6" x2="15" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M11.5 2.5L15.5 6L11.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Signal Explainer Cards */}
      <section className="bg-cream-section pt-12 pb-12 lg:pt-[56px] lg:pb-[80px] px-5 sm:px-6 lg:px-10">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr_1fr] gap-6 lg:gap-12 items-stretch">
            {/* Inputs Group */}
            <div className="min-w-0 flex flex-col">
              <div className="font-['Poppins',sans-serif] font-semibold text-[13px] tracking-[0.12em] uppercase text-[#FFB4B4]/80 mb-4">
                INPUTS
              </div>
              <div className="relative flex-1 grid grid-cols-1 sm:grid-cols-2 sm:auto-rows-fr gap-4">
                {inputCards.map((card, index) => (
                  <ExplainerCard key={card.title} {...card} variant="input" delay={index * 80} />
                ))}
                {/* Desktop Connector 1 */}
                <div
                  className="hidden lg:flex items-center justify-center absolute -right-12 top-0 bottom-0 w-12 pointer-events-none"
                  aria-hidden="true"
                >
                  <svg width="32" height="16" viewBox="0 0 32 16" fill="none" className="text-[#FFB4B4]/80">
                    <line x1="2" y1="8" x2="24" y2="8" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 3" strokeLinecap="round" />
                    <path d="M22 3L29 8L22 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Mobile Downward Connector 1 */}
            <div className="lg:hidden flex items-center justify-center py-1" aria-hidden="true">
              <svg width="16" height="28" viewBox="0 0 16 28" fill="none" className="text-[#FFB4B4]/80">
                <line x1="8" y1="2" x2="8" y2="20" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 3" strokeLinecap="round" />
                <path d="M3 18L8 25L13 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Fusion Group */}
            <div className="min-w-0 flex flex-col">
              <div className="font-['Poppins',sans-serif] font-semibold text-[13px] tracking-[0.12em] uppercase text-[#FFB4B4]/80 mb-4">
                FUSION
              </div>
              <div className="relative flex-1">
                <ExplainerCard {...fusionCard} variant="outcome" delay={320} />
                {/* Desktop Connector 2 */}
                <div
                  className="hidden lg:flex items-center justify-center absolute -right-12 top-0 bottom-0 w-12 pointer-events-none"
                  aria-hidden="true"
                >
                  <svg width="32" height="16" viewBox="0 0 32 16" fill="none" className="text-[#FFB4B4]/80">
                    <line x1="2" y1="8" x2="24" y2="8" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 3" strokeLinecap="round" />
                    <path d="M22 3L29 8L22 13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Mobile Downward Connector 2 */}
            <div className="lg:hidden flex items-center justify-center py-1" aria-hidden="true">
              <svg width="16" height="28" viewBox="0 0 16 28" fill="none" className="text-[#FFB4B4]/80">
                <line x1="8" y1="2" x2="8" y2="20" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 3" strokeLinecap="round" />
                <path d="M3 18L8 25L13 18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Decision Group */}
            <div className="min-w-0 flex flex-col">
              <div className="font-['Poppins',sans-serif] font-semibold text-[13px] tracking-[0.12em] uppercase text-[#FFB4B4]/80 mb-4">
                DECISION
              </div>
              <div className="flex-1">
                <ExplainerCard {...decisionCard} variant="outcome" delay={400} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From Signal to Action Bridge */}
      <section className="bg-cream-section py-12 lg:py-16 px-5 sm:px-6 lg:px-10 border-y border-outline/10">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-headline-lg text-headline-lg text-[#0C0A0B] dark:text-on-background mb-6">
            From Signals to a Decision — In Seconds
          </h2>
          <p className="font-glacial text-lg text-[#2C292A] dark:text-on-surface-variant mb-8 md:mb-12">
            The raw data captured by our sensors undergoes immediate processing through our five-stage intelligent workflow.
          </p>
          <div className="w-full max-w-[1200px] mx-auto mt-8 md:mt-12 text-left">
            <AriaWorkflowAnimation />
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-cream-section py-12 lg:py-24 px-5 sm:px-6 lg:px-10">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-headline-lg text-headline-lg text-[#0C0A0B] dark:text-on-background mb-2 md:mb-3 text-center">
            Built for Every Scenario
          </h2>
          <p className="font-['Poppins',sans-serif] font-medium text-[14px] text-[#D8D3D0] mb-8 md:mb-12 text-center">
            Designed-for scenarios, not live deployments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {scenarios.map((scenario, index) => (
              <ScenarioCard key={scenario.title} {...scenario} number={index + 1} delay={index * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* Technical Overview Strip */}
      <section className="bg-[#0C0A0B] py-12 lg:py-[56px] border-t border-[#5C1A24]/30 px-5 sm:px-6 lg:px-10 text-center">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col items-center">
            <h2 className="font-['Poppins',sans-serif] font-semibold text-[24px] text-[#F2EDE9] leading-snug text-center">
              Want the technical details?
            </h2>
            <p className="mt-3 font-glacial text-[17px] text-[#D8D3D0] max-w-[640px] leading-relaxed text-center text-balance">
              See the architecture, signal flow, and design decisions behind ARIA.
            </p>
            <Link
              to="/privacy-and-safety"
              className="mt-8 w-full max-w-[360px] sm:w-auto inline-flex items-center justify-center gap-[10px] min-h-[48px] px-[24px] py-[14px] rounded-[9999px] border border-[#F2EDE9]/60 bg-transparent text-[#F2EDE9] font-['Poppins',sans-serif] font-semibold text-[16px] transition-[border-color,color,background-color] duration-200 ease-out hover:border-[#FFB4B4] hover:text-[#FFB4B4] hover:bg-[#5C1A24]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B] cursor-pointer"
            >
              Read our Technical Overview
              <span className={`material-symbols-outlined text-[#F2EDE9] text-[20px] leading-none transition-transform duration-200 ease-out ${reduceMotion ? '' : 'hover:translate-x-[4px]'}`} aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#F2EDE9] text-[#0C0A0B] py-12 lg:py-14 px-5 sm:px-6 lg:px-10 text-center">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-['Poppins',sans-serif] font-bold leading-[1.2] text-center mb-[24px] text-balance" style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)' }}>
            Help Us Build the Future<br />
            <span className="text-[#5C1A24]">of Emergency Response</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/partner-with-us"
              className="w-full max-w-[360px] sm:w-auto bg-[#5C1A24] text-[#F2EDE9] font-['Poppins',sans-serif] font-semibold text-[16px] px-7 min-h-[48px] sm:min-w-[180px] rounded-full inline-flex items-center justify-center hover:bg-[#49131C] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-3 focus-visible:ring-offset-[#F2EDE9] cursor-pointer"
            >
              Partner With Us
            </Link>
            <Link
              to="/partner-with-us"
              className="w-full max-w-[360px] sm:w-auto border border-[#5C1A24] text-[#5C1A24] bg-transparent font-['Poppins',sans-serif] font-semibold text-[16px] px-7 min-h-[48px] sm:min-w-[180px] rounded-full inline-flex items-center justify-center hover:bg-[#5C1A24]/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-3 focus-visible:ring-offset-[#F2EDE9] cursor-pointer"
            >
              Contact the Team
            </Link>
          </div>
          <button
            type="button"
            onClick={handleShare}
            title="Share this page"
            aria-label="Share ARIA How It Works page"
            className="inline-flex items-center justify-center gap-2 mt-6 min-h-[44px] px-[16px] py-[8px] rounded-[9999px] bg-transparent border-transparent font-['Poppins',sans-serif] font-medium text-[15px] leading-none text-[#5A4A4D] hover:bg-[#5C1A24]/8 hover:text-[#5C1A24] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-3 focus-visible:ring-offset-[#F2EDE9] cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="block shrink-0 w-[18px] h-[18px] text-current transition-colors duration-200" aria-hidden="true">
              <path d="M4 12v8c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2v-8"/>
              <polyline points="16 6 12 2 8 6"/>
              <line x1="12" y1="2" x2="12" y2="15"/>
            </svg>
            Share this page
          </button>
        </div>
      </section>

      {/* Fix #13: Shared Footer */}
      <Footer />
    </div>
  );
};
