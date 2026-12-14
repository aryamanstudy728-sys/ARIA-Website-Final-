import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { AchievementsSection } from '../components/AchievementsSection';
import { founders } from '../data/founders';

/** Founder quotes, keyed by the founder's first name. */
const quotes: Record<string, string> = {
  Anushka:
    "There's something deeply unsettling about how quickly a few seconds can change someone's entire life. We spend so much time preparing for what could happen, without ever thinking about what happens when preparation isn't enough. Those are the seconds that made ARIA feel worth building.",
  Durgesh:
    "There's a moment when an ordinary situation can turn into an emergency and there's often no time to think twice. I wanted to build something that could understand those moments and help before it's too late. That idea became ARIA.",
  Kaustav:
    "Women's safety is always a primary concern in India, and it was this very concern that sparked the idea of ARIA. We envisioned a technology-driven safety solution that could help women respond to emergencies faster, access timely assistance, and feel safer in their everyday lives.",
  Khushi:
    'I built ARIA because personal safety should not depend on someone noticing a danger at the right moment or knowing what to do during a crisis. I wanted to create something that could actively understand situations, identify potential risks, and help people respond faster when it matters most.',
};

export const TrustAndRecognition: React.FC = () => {
  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex flex-col font-body-md">
      {/* Fix #4, #12, #14: Shared Navbar — no double-background artifact, dynamic active state */}
      <Navbar />

      {/* Main Content Canvas */}
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-cream py-12 lg:py-stack-lg px-5 sm:px-6 lg:px-10 text-center">
          <div className="max-w-3xl mx-auto">
            <span className="font-label-caps text-label-caps text-burgundy tracking-widest uppercase mb-4 block">
              TRUST &amp; RECOGNITION
            </span>
            <h1 className="font-display-hero text-display-hero text-[#0C0A0B] text-balance mb-0">
              Backed by Real Recognition,{' '}
              <span className="text-[#5C1A24] font-[inherit] whitespace-nowrap">Real Results</span>
            </h1>
            <div className="w-[60px] h-[2px] mx-auto my-[24px] rounded-full bg-[#5C1A24]" aria-hidden="true"></div>
            <p className="font-body text-xl md:text-2xl text-[#2C292A] leading-relaxed">
              ARIA has been validated through hackathons, competitions, and builder communities as it progresses
              from concept to pilot.
            </p>
          </div>
        </section>

        {/* Achievements Section — data-driven belt carousel, see src/data/achievements.ts */}
        <AchievementsSection />

        {/* Inspiration Section */}
        <section className="py-12 lg:py-stack-lg border-t border-outline-variant" aria-labelledby="why-building">
          <div className="px-5 sm:px-6 lg:px-10 max-w-[1280px] mx-auto text-center mb-10 md:mb-16">
            <span className="font-label-caps text-label-caps text-secondary tracking-widest uppercase mb-4 block">
              IN THEIR OWN WORDS
            </span>
            <h2 id="why-building" className="font-display-hero text-display-hero text-on-background mb-4 scroll-margin-[76px] sm:scroll-margin-16">
              Why We're Building ARIA
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant italic">
              The founders' own words on what drove them to start ARIA.
            </p>
          </div>

          {founders.map((row) => (
            <div key={row.firstName} className={`${row.quoteBgClass} py-12 lg:py-16 px-5 sm:px-6 lg:px-10`}>
              <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-stack-lg items-center">
                <a
                  href={row.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${row.name} on LinkedIn (opens in a new tab)`}
                  title={`${row.name} on LinkedIn`}
                  className="order-1 block w-full rounded-lg overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-surface-container group cursor-pointer"
                >
                  <div className="w-full aspect-[4/5] md:aspect-auto md:h-[400px] rounded shadow-lg border border-outline-variant transition-all duration-300 group-hover:border-primary group-hover:shadow-xl overflow-hidden bg-[#0C0A0B]">
                    <img
                      src={row.portrait}
                      alt={`Photo of ${row.name}, ARIA co-founder`}
                      width={400}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </a>
                <div className={`order-2 relative flex flex-col ${row.reversed ? 'pr-0 md:pr-8' : 'pl-0 md:pl-8'}`}>
                  <span className="hidden md:inline text-7xl text-primary/15 font-quote leading-none absolute -top-8 -left-4 pointer-events-none select-none" aria-hidden="true">"</span>
                  <p className="order-1 md:order-2 font-label-caps text-label-caps text-primary mb-4 md:mb-0">
                    <a
                      href={row.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${row.name} on LinkedIn (opens in a new tab)`}
                      className="min-h-[44px] inline-flex items-center gap-2 py-2 hover:text-secondary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded cursor-pointer"
                    >
                      — {row.firstName}
                      <span className="material-symbols-outlined !text-[16px] leading-none" aria-hidden="true">open_in_new</span>
                    </a>
                  </p>
                  <p className="order-2 md:order-1 font-quote text-[18px] md:text-[22px] text-on-surface md:mb-6 relative z-10 leading-[1.65] italic">{quotes[row.firstName]}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Fix #7: Removed <br /> spacer, replaced with pt-12 on container */}
          <div className="text-center pt-12 px-5 sm:px-6 lg:px-10">
            <p className="font-headline-lg text-headline-lg text-on-surface">
              Four different reasons. One shared mission.
            </p>
          </div>
        </section>

        {/* Institutional Support */}
        <section className="py-12 lg:py-stack-lg px-5 sm:px-6 lg:px-10 max-w-[1280px] mx-auto border-t border-outline-variant" aria-labelledby="supported-by">
          <h3 id="supported-by" className="font-label-caps text-label-caps text-on-surface-variant tracking-widest uppercase text-center mb-8 scroll-margin-[76px] sm:scroll-margin-16">
            Supported By
          </h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:flex md:flex-wrap md:justify-center md:items-center md:gap-x-10 md:gap-y-8 md:max-w-[880px] md:mx-auto">
            {[
              {
                src: '/images/recognition/manipal-university-jaipur-logo.png',
                alt: 'Manipal University Jaipur',
                maxWidthClass: 'max-w-[148px] md:max-w-[164px]',
              },
              {
                src: '/images/recognition/partner-1.png',
                alt: 'AIC-MUJ — Atal Incubation Centre',
                maxWidthClass: 'max-w-[96px] md:max-w-[112px]',
              },
              {
                src: '/images/recognition/e-cell-muj-logo-dark.png',
                alt: 'E-Cell, Manipal University Jaipur',
                maxWidthClass: 'max-w-[96px] md:max-w-[108px]',
              },
              {
                src: '/images/recognition/partner-2.png',
                alt: 'Code Capital & Coffee',
                maxWidthClass: 'max-w-[96px] md:max-w-[112px]',
              },
              {
                src: '/images/recognition/partner-3.png',
                alt: 'HACKHAZARDS / NAMESPACE',
                maxWidthClass: 'max-w-[140px] md:max-w-[154px]',
              },
              {
                src: '/images/recognition/seva-first-innovation-challenge-logo-dark.png',
                alt: 'Seva First Innovation Challenge 2026',
                maxWidthClass: 'max-w-[140px] md:max-w-[154px]',
              },
              {
                src: '/images/recognition/lifesci-launchpad-logo-dark.png',
                alt: 'LifeSci Launchpad 2026',
                maxWidthClass: 'max-w-[140px] md:max-w-[154px]',
              },
            ].map((logo, index, list) => (
              <div
                key={logo.alt}
                className={`flex items-center justify-center p-1.5 h-14 md:h-16 md:w-[176px] opacity-75 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 ${
                  index === list.length - 1 ? 'col-span-2 justify-self-center w-1/2 md:w-[176px]' : ''
                }`}
              >
                <img
                  alt={logo.alt}
                  className={`h-auto max-h-full w-auto object-contain ${logo.maxWidthClass}`}
                  src={logo.src}
                  width="160"
                  height="56"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#0C0A0B] py-12 lg:py-24 px-5 sm:px-6 lg:px-10 text-center border-t border-outline-variant">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display-hero text-display-hero text-on-surface mb-6">Join the Mission</h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-10 leading-relaxed">
              We are actively seeking partners, mentors, and integration opportunities to scale ARIA's impact.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
              <Link
                to="/partner-with-us"
                className="w-full max-w-[360px] sm:w-auto min-h-[44px] inline-flex items-center justify-center bg-primary-container text-cream font-label-caps text-label-caps px-8 py-4 rounded hover:bg-burgundy-light transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer shadow-md"
              >
                Partner With Us
              </Link>
              <Link
                to="/partner-with-us"
                className="w-full max-w-[360px] sm:w-auto min-h-[44px] inline-flex items-center justify-center font-label-caps text-label-caps text-primary border border-transparent sm:border-0 sm:border-b sm:border-transparent hover:border-primary px-4 py-2 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary rounded cursor-pointer"
              >
                Contact the Team
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Fix #13: Shared Footer */}
      <Footer />
    </div>
  );
};
