import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Toast } from '../components/Toast';
import { AriaWorkflowAnimation } from '../components/AriaWorkflowAnimation';

export const HowItWorks: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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

  return (
    <div className="antialiased bg-background text-on-background min-h-screen flex flex-col font-body-md">
      {/* Fix #12, #14: Shared Navbar with dynamic active state */}
      <Navbar />

      {/* Fix #9: Toast notification */}
      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}

      {/* Page Header */}
      {/* Fix #15: Replaced bg-cream-override (!important) with bg-cream-section (dark-mode-aware) */}
      <section className="bg-cream-section pt-16 pb-16 md:pt-28 md:pb-24 px-container-margin-mobile md:px-container-margin-desktop text-center">
        <div className="max-w-4xl mx-auto">
          <span className="font-label-caps text-label-caps tracking-[0.2em] text-primary-container dark:text-secondary mb-4 md:mb-6 block">
            THE TECHNOLOGY
          </span>
          <h1 className="font-display-hero text-display-hero text-[#0C0A0B] dark:text-on-background mb-6 md:mb-8">
            How ARIA Works
          </h1>
          <p className="font-glacial text-xl md:text-2xl leading-relaxed text-[#2C292A] dark:text-on-surface-variant max-w-3xl mx-auto">
            ARIA continuously reads multiple real-time signals, fuses them into a single risk picture, and decides
            in seconds whether and how to act
          </p>
        </div>
      </section>

      {/* Signal Explainer Cards */}
      <section className="bg-cream-section py-16 md:py-24 px-container-margin-mobile md:px-container-margin-desktop">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { icon: 'graphic_eq', title: 'Voice Analysis', desc: 'Detects stress levels, sudden shouts, and specific keywords to gauge immediate danger.' },
            { icon: 'directions_run', title: 'Motion Detection', desc: 'Identifies abrupt movements, running, or unusual pacing associated with panic or struggle.' },
            { icon: '360', title: 'Rotation Detection', desc: 'Monitors device orientation to identify drops, falls, or sudden physical impacts.' },
            { icon: 'radar', title: 'Contextual Signals', desc: 'Analyzes location changes, time of day, and environmental noise to establish a baseline of safety.' },
            { icon: 'hub', title: 'Risk Fusion', desc: 'Combines all sensory inputs into a cohesive risk matrix in real-time, eliminating false positives.' },
            { icon: 'gavel', title: 'Decision Engine', desc: 'Autonomously determines the appropriate level of intervention, from silent alerts to emergency dispatch.' },
          ].map((card) => (
            <div key={card.title} className="bg-white dark:bg-surface-container p-6 md:p-8 rounded border border-outline/20 shadow-sm hover:shadow-md transition-shadow">
              <span className="material-symbols-outlined text-primary-container dark:text-primary text-4xl mb-4 md:mb-6" aria-hidden="true">{card.icon}</span>
              <h3 className="font-headline-md text-headline-md text-[#0C0A0B] dark:text-on-background mb-3 md:mb-4">{card.title}</h3>
              <p className="font-glacial text-[#2C292A] dark:text-on-surface-variant">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* From Signal to Action Bridge */}
      <section className="bg-cream-section py-16 px-container-margin-mobile md:px-container-margin-desktop border-y border-outline/10">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-headline-lg text-headline-lg text-[#0C0A0B] dark:text-on-background mb-6">
            From Signals to a Decision — In Seconds
          </h2>
          <p className="font-glacial text-lg text-[#2C292A] dark:text-on-surface-variant mb-8 md:mb-12">
            The raw data captured by our sensors undergoes immediate processing through our five-stage intelligent workflow.
          </p>
          {/* Diagram scrolls horizontally on narrow screens so the labels stay legible */}
          <div className="w-full max-w-6xl mx-auto my-8 md:my-12 shadow-xl rounded-2xl overflow-hidden border border-outline-variant/30 bg-surface">
            <div className="overflow-x-auto overscroll-x-contain">
              <AriaWorkflowAnimation />
            </div>
          </div>
          <p className="inline-flex items-center gap-1.5 text-label-sm font-label-sm text-[#544343] dark:text-on-surface-variant mt-3 md:hidden">
            <span className="material-symbols-outlined text-base" aria-hidden="true">swipe</span>
            Swipe the diagram sideways to view the full pipeline.
          </p>
        </div>
      </section>

      {/* Use Cases */}
      <section className="bg-cream-section py-16 md:py-24 px-container-margin-mobile md:px-container-margin-desktop">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-headline-lg text-headline-lg text-[#0C0A0B] dark:text-on-background mb-8 md:mb-12 text-center">
            Built for Every Scenario
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              { icon: 'person', title: 'Personal Safety', desc: 'Empowering individuals walking alone at night or in unfamiliar areas. ARIA acts as an invisible companion, ready to intervene before a threat escalates.' },
              { icon: 'school', title: 'Campus/Institutions', desc: 'Integrating with campus security to provide students with discreet, immediate access to help, streamlining dispatch without the need for blue light boxes.' },
              { icon: 'business', title: 'Organizations', desc: 'Protecting lone workers and staff in high-risk environments. Ensure compliance and rapid response with automated incident reporting.' },
              { icon: 'local_police', title: 'Public Safety Ecosystems', desc: 'Feeding high-fidelity, contextual data directly into 911 dispatch centers to prioritize responses and improve situational awareness for first responders.' },
            ].map((uc) => (
              <div key={uc.title} className="bg-white dark:bg-surface-container p-6 md:p-8 rounded-lg border border-outline/10 shadow-sm flex items-start gap-4 md:gap-6">
                <div className="bg-primary-container/10 dark:bg-primary-container/30 p-3 md:p-4 rounded-full shrink-0">
                  <span className="material-symbols-outlined text-primary-container dark:text-primary text-2xl md:text-3xl" aria-hidden="true">{uc.icon}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-headline-md text-headline-md text-[#0C0A0B] dark:text-on-background mb-3">{uc.title}</h3>
                  <p className="font-glacial text-[#2C292A] dark:text-on-surface-variant">{uc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust/Reassurance Strip */}
      <section className="bg-[#0C0A0B] py-6 px-container-margin-mobile md:px-container-margin-desktop text-center">
        <Link
          className="inline-flex items-center gap-2 py-2 text-cream hover:text-primary transition-colors duration-300 font-label-caps focus:outline-none focus:ring-2 focus:ring-primary rounded underline underline-offset-4 decoration-primary/40 hover:decoration-primary cursor-pointer"
          to="/privacy-and-safety"
        >
          Read our Technical Overview
          <span className="material-symbols-outlined text-sm" aria-hidden="true">arrow_forward</span>
        </Link>
      </section>

      {/* Final CTA */}
      <section className="bg-surface-container-lowest py-16 md:py-24 px-container-margin-mobile md:px-container-margin-desktop text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-container/10 via-background to-background pointer-events-none" aria-hidden="true" />
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="font-headline-lg text-headline-lg text-cream mb-6 md:mb-8">
            Help Us Build the Future of Emergency Response
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 sm:gap-6">
            <Link
              to="/partner-with-us"
              className="bg-primary-container text-cream px-8 py-3 rounded font-label-caps hover:bg-burgundy-light transition-colors duration-300 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              Partner With Us
            </Link>
            <Link
              to="/partner-with-us"
              className="inline-flex items-center justify-center gap-2 py-2.5 text-primary hover:text-cream transition-colors duration-300 font-label-caps border-b border-primary hover:border-cream focus:outline-none focus:ring-2 focus:ring-primary rounded cursor-pointer"
            >
              Contact the Team
            </Link>
          </div>
          {/* Share button */}
          <div className="mt-8">
            <button
              onClick={handleShare}
              title="Share this page"
              aria-label="Share ARIA How It Works page"
              className="inline-flex items-center gap-2 py-2.5 text-on-surface-variant hover:text-primary transition-colors duration-300 font-label-caps text-sm focus:outline-none focus:ring-2 focus:ring-primary rounded px-3 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">share</span>
              Share this page
            </button>
          </div>
        </div>
      </section>

      {/* Fix #13: Shared Footer */}
      <Footer />
    </div>
  );
};
