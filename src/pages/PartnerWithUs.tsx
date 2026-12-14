import React, { useCallback } from 'react';

import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PartnerWithUs: React.FC = () => {
  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md">
      {/* Fix #12, #14: Shared Navbar with dynamic active state and partner CTA scroll behavior */}
      <Navbar onPartnerClick={scrollToContact} />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-[96px] pb-[48px]">
          <div className="absolute inset-0 bg-gradient-to-b from-surface-container-low to-background -z-10 opacity-50 pointer-events-none" aria-hidden="true" />
          <div className="max-w-7xl mx-auto px-5 md:px-6 lg:px-8">
            <div className="max-w-[720px] text-left">
              <p className="font-heading font-semibold text-[12px] md:text-[13px] tracking-[0.12em] uppercase text-[#FFB4B4] mb-3">
                PARTNER WITH US
              </p>
              <h1
                className="font-heading font-semibold text-on-background mb-5"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', lineHeight: 1.15, textWrap: 'balance' }}
              >
                Help us build safer emergency response
              </h1>
              <p
                className="font-body text-on-surface-variant max-w-[58ch] text-[1.05rem] leading-[1.65] mb-0"
                style={{ textWrap: 'pretty' }}
              >
                ARIA is still early and experimental, which is exactly when partners and mentors matter most. If you're an institution, a pilot partner, a mentor or a contributor, we'd like to hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* Partnership Grid */}
        <section className="pt-[64px] pb-[80px] px-5 sm:px-6 lg:px-10 max-w-[1200px] mx-auto">
          <h2 className="font-heading font-semibold leading-[1.2] text-center text-[#F2EDE9] text-balance mb-[40px]" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}>
            Who We're Looking to Connect With
          </h2>
          <div className="flex flex-wrap justify-center gap-6 items-stretch">
            {[
              { icon: 'flight_takeoff', title: 'Pilot Partners', desc: 'Organizations, campuses, or communities interested in piloting ARIA in a real-world setting and helping validate it further.' },
              { icon: 'account_balance', title: 'Institutions', desc: 'Universities, incubators, and safety-focused organizations open to supporting ARIA\'s development and testing.' },
              { icon: 'psychology', title: 'Mentors', desc: 'Experienced builders, founders, or domain experts who can guide ARIA through its next stage of growth.' },
              { icon: 'handshake', title: 'Contributors', desc: 'Engineers, designers, researchers, or students who want to contribute technically or otherwise to ARIA\'s development.' },
              { icon: 'visibility', title: 'Early Users', desc: 'People who want to be part of ARIA\'s early testing and share honest feedback as the product develops.' },
            ].map((card) => (
              <div
                key={card.title}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] min-w-0 h-full p-[28px] bg-[#161213] border border-[#3A2A2D] rounded-[16px] flex flex-col transition-transform duration-300 hover:-translate-y-4 hover:border-[#FFB4B4]/40 hover:shadow-[0_12px_28px_rgba(92,26,36,0.35)] focus-visible:-translate-y-4 focus-visible:border-[#FFB4B4]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161213]"
              >
                <div className="h-[52px] w-[52px] shrink-0 rounded-[12px] bg-[#5C1A24]/25 flex items-center justify-center mb-[16px]">
                  <span className="material-symbols-outlined text-[#FFB4B4] text-[26px] leading-none" aria-hidden="true">{card.icon}</span>
                </div>
                <h3 className="font-heading font-semibold text-[21px] tracking-normal text-[#F2EDE9] mb-[8px] leading-snug">{card.title}</h3>
                <p className="font-body text-[15px] md:text-[17px] text-[#D8D3D0] leading-[1.6] text-pretty mb-0">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="bg-[#0C0A0B] text-[#F2EDE9] pt-[48px] pb-[48px] sm:pt-[72px] sm:pb-[72px] w-full" id="contact">
          <div className="w-full max-w-7xl mx-auto px-5 md:px-6 lg:px-8 text-center">
            <div className="max-w-[720px] text-left">
              <h2 className="font-heading font-bold leading-[1.2] text-left text-[#F2EDE9] mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)' }}>
                Get in Touch
              </h2>
              <p className="font-body text-[15px] md:text-[18px] text-[#D8D3D0] leading-[1.6] max-w-[58ch] text-left mb-[40px]" style={{ textWrap: 'pretty' }}>
                Reach out directly, we respond personally to every message.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px] w-full">
              <a
                href="tel:+919983376352"
                className="flex flex-col items-center justify-center gap-3 p-7 bg-[#161213] border border-[#3A2A2D] rounded-[16px] transition-[transform,border-color,box-shadow] duration-300 hover:border-[#FFB4B4]/40 hover:-translate-y-4 hover:shadow-[0_12px_28px_rgba(92,26,36,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B]"
                aria-label="Call ARIA at +91 99833 76352"
              >
                <div className="h-[48px] w-[48px] rounded-[12px] bg-[#5C1A24]/25 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#FFB4B4] text-[24px] leading-none" aria-hidden="true">call</span>
                </div>
                <span className="font-heading font-semibold text-[12px] text-[#FFB4B4]/80 uppercase tracking-[0.12em] leading-none">Phone</span>
                <span className="mb-[32px] font-heading font-medium break-words text-[#F2EDE9]" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.5rem)' }}>+91 99833 76352</span>
              </a>
              <a
                href="tel:+916296504870"
                className="flex flex-col items-center justify-center gap-3 p-7 bg-[#161213] border border-[#3A2A2D] rounded-[16px] transition-[transform,border-color,box-shadow] duration-300 hover:border-[#FFB4B4]/40 hover:-translate-y-4 hover:shadow-[0_12px_28px_rgba(92,26,36,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B]"
                aria-label="Call ARIA at +91 6296 504 870"
              >
                <div className="h-[48px] w-[48px] rounded-[12px] bg-[#5C1A24]/25 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#FFB4B4] text-[24px] leading-none" aria-hidden="true">call</span>
                </div>
                <span className="font-heading font-semibold text-[12px] text-[#FFB4B4]/80 uppercase tracking-[0.12em] leading-none">Phone</span>
                <span className="mb-[32px] font-heading font-medium break-words text-[#F2EDE9]" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.5rem)' }}>+91 6296 504 870</span>
              </a>
              <a
                href="mailto:aria.safetytech@gmail.com"
                className="flex flex-col items-center justify-center gap-3 p-7 bg-[#161213] border border-[#3A2A2D] rounded-[16px] transition-[transform,border-color,box-shadow] duration-300 hover:border-[#FFB4B4]/40 hover:-translate-y-4 hover:shadow-[0_12px_28px_rgba(92,26,36,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B] sm:col-span-full lg:col-span-1 justify-self-center sm:max-w-[calc((100% - 24px)/2)]"
                aria-label="Email ARIA at aria.safetytech@gmail.com"
              >
                <div className="h-[48px] w-[48px] rounded-[12px] bg-[#5C1A24]/25 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#FFB4B4] text-[24px] leading-none" aria-hidden="true">mail</span>
                </div>
                <span className="font-heading font-semibold text-[12px] text-[#FFB4B4]/80 uppercase tracking-[0.12em] leading-none">Email</span>
                <span className="mb-[32px] font-heading font-medium break-words text-[#F2EDE9]" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.5rem)' }}>aria.safetytech@gmail.com</span>
              </a>
            </div>
            <p className="font-body text-[15px] md:text-[16px] text-[#D8D3D0] leading-[1.6] max-w-[640px] mx-auto text-center text-balance mt-[24px] mb-[40px]">
              Best reached via email for partnership and pilot inquiries; call for anything urgent or time-sensitive.
            </p>
            <div className="w-full max-w-[640px] h-[1px] mx-auto bg-[#3A2A2D] mt-[40px] mb-[40px]"></div>
            <h3 className="font-heading font-semibold text-[24px] text-[#F2EDE9] mb-[8px]">
              Reaching Out?
            </h3>
            <p className="font-body text-[15px] md:text-[17px] text-[#D8D3D0] leading-[1.6] max-w-[640px] mx-auto text-balance mb-0">
              Let us know a bit about who you are and how you're hoping to be involved — pilot partnership,
              mentorship, contribution, or something else. It helps us respond with the right next step.
            </p>
          </div>
        </section>

        {/* Closing Statement */}
        <section className="bg-[#F2EDE9] text-[#0C0A0B] pt-[48px] pb-[48px] sm:pt-[72px] sm:pb-[72px] px-5 sm:px-6 lg:px-10 text-center w-full">
          <div className="max-w-[1000px] mx-auto">
            <p className="font-heading font-bold leading-[1.2] tracking-[-0.02em] text-balance mb-[24px]" style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.75rem)', color: '#0C0A0B' }}>
              Safety technology gets stronger with the <span className="text-[#5C1A24] font-[inherit]">right people around it.</span> We'd like you to be one of them.
            </p>
            <div className="w-[48px] h-[3px] mx-auto rounded-full bg-[#5C1A24]" aria-hidden="true"></div>
          </div>
        </section>
      </main>

      {/* Fix #13: Shared Footer */}
      <Footer />
    </div>
  );
};
