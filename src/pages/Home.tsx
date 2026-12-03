import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const Home: React.FC = () => {
  return (
    <div className="font-body-md antialiased bg-[#0C0A0B] text-[#e7e1e2] min-h-screen flex flex-col">
      {/* Fix #12, #14: Shared Navbar with dynamic active state */}
      <Navbar />

      {/* 2. Hero Section */}
      <section className="relative min-h-[100dvh] lg:min-h-[90dvh] flex items-center justify-center hero-pattern overflow-hidden px-5 sm:px-6 lg:px-10 py-12 lg:py-stack-lg">
        <div
          className="absolute inset-0 opacity-20 bg-repeat pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGUiPjxnIGZpbGw9IiM1YzFhMjQiIGZpbGwtb3BhY2l0eT0iMSI+PHBhdGggZD0iTTM2IDM0djIwaDJ2LTIwaC0ydpt6bS0xOCAwVjU0aDJWMzRhLTJ6bTkgMHYyMGgyVjM0aC0yeiIvPjwvZz48L2c+PC9zdmc+\")",
          }}
        />
        <div className="max-w-7xl mx-auto w-full relative z-10 grid md:grid-cols-2 gap-0 md:gap-[24px] items-center">
          <div className="flex flex-col items-start min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-container bg-primary-container/20 text-primary font-label-caps text-label-sm max-w-full">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" aria-hidden="true" />
              <span className="text-left">Working MVP — Pilot Development</span>
            </div>
            <h1 className="font-display-hero text-[clamp(2rem,9vw,3rem)] leading-[1.15] lg:text-[64px] lg:leading-[72px] text-on-background mt-6">
              Intelligent Safety.<br />
              <span className="text-primary">Faster Response.</span>
            </h1>
            <p className="font-glacial text-body-lg text-on-surface-variant max-w-xl mt-6 leading-[1.6]">
              ARIA is an AI-powered real-time incident assistant designed to protect, empower, and support you
              during emergencies, bridging the gap between detection and response.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-8 w-full sm:w-auto">
              <Link
                to="/how-it-works"
                className="w-full max-w-[360px] sm:w-auto min-h-[44px] inline-flex items-center justify-center bg-primary-container hover:bg-inverse-primary text-on-surface px-8 py-3 rounded font-label-caps text-label-caps text-center transition-colors duration-300 shadow-[0_0_20px_rgba(0,0,0,0.4)] focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
              >
                Explore ARIA
              </Link>
              <Link
                to="/partner-with-us"
                className="w-full max-w-[360px] sm:w-auto min-h-[44px] inline-flex items-center justify-center border border-outline-variant hover:border-primary text-on-background hover:text-primary px-8 py-3 rounded font-label-caps text-label-caps text-center transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
              >
                Partner With Us
              </Link>
            </div>
          </div>
          <div className="relative w-full flex flex-col items-center mt-[40px] md:mt-0 min-w-0">
            <img
              alt="ARIA Shield Logo"
              className="block w-[200px] md:w-2/3 md:max-w-none h-auto object-contain drop-shadow-[0_0_40px_rgba(92,26,36,0.5)]"
              src="/images/logo/aria-shield.png"
              width="400"
              height="400"
            />
            <p className="mt-4 md:-mt-12 font-glacial font-semibold italic text-secondary text-xl md:text-[22px] leading-[1.4] text-center max-w-[420px] text-balance">
              "No woman should ever have to ask for help. ARIA asks for her"
            </p>
          </div>
        </div>
      </section>

      {/* 4. What ARIA Does */}
      <section className="bg-surface text-on-background py-[48px] lg:py-[72px] px-5 sm:px-6 lg:px-10 scroll-margin-[76px] sm:scroll-margin-16" id="how-it-works">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center">
            <p className="font-['Poppins',sans-serif] font-semibold text-[12px] md:text-[13px] tracking-[0.12em] text-[#FFB4B4]/80 mb-[12px]">
              WHAT ARIA DOES
            </p>
            <h2 className="font-['Poppins',sans-serif] font-bold leading-[1.15] text-center mb-[16px] text-balance" style={{ fontSize: 'clamp(1.75rem, 4vw, 3.25rem)', color: '#F2EDE9' }}>
              <span className="text-[#FFB4B4]">A</span>utonomous <span className="text-[#FFB4B4]">R</span>esponse and <span className="text-[#FFB4B4]">I</span>ncident <span className="text-[#FFB4B4]">A</span>ssistance
            </h2>
            <p className="font-glacial text-[19px] text-[#D8D3D0] leading-[1.6] max-w-[680px] mx-auto text-balance">
              ARIA monitors in the background, understands what is happening, and helps start the right response, so getting help is possible even when asking for help isn't.
            </p>
            <div className="w-[48px] h-[3px] mx-auto mt-[28px] bg-[#5C1A24]" aria-hidden="true"></div>
          </div>
        </div>
      </section>

      {/* Fix #13: Shared Footer */}
      <Footer />
    </div>
  );
};
