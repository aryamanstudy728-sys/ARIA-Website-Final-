import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SocialLinks } from './SocialLinks';

/** Every page in the app, so each page is reachable from any other one. */
const primaryLinks = [
  { name: 'Home', path: '/' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'Privacy & Safety', path: '/privacy-and-safety' },
  { name: 'Trust & Recognition', path: '/trust-and-recognition' },
  { name: 'About Us', path: '/about' },
];

const secondaryLinks = [
  { name: 'Our Mission', path: '/our-mission' },
  { name: 'Partner With Us', path: '/partner-with-us' },
];

/** Shared footer used across all pages. */
export const Footer: React.FC = () => {
  const location = useLocation();

  const isCurrent = (path: string) => location.pathname === path;

  return (
    <footer className="bg-[#0C0A0B] text-[#F2EDE9] pt-[48px] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pt-[64px] sm:pb-[32px] w-full">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Top section */}
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.5fr] gap-8 sm:gap-10 lg:gap-[48px] items-start mb-[24px]">
          {/* Brand */}
          <div className="flex flex-col gap-4 min-[480px]:col-span-2 lg:col-span-1 min-w-0">
            <span className="font-heading font-bold text-[32px] text-[#F2EDE9] tracking-normal leading-none">
              ARIA
            </span>
            <p className="mt-[16px] font-body text-[15px] md:text-[16px] text-[#D8D3D0] leading-relaxed max-w-[260px] text-balance">
              Autonomous Response and Incident Assistance
            </p>
            <div className="mt-[28px] flex flex-col gap-[16px]">
              <span className="font-heading font-semibold text-[13px] text-[#F2EDE9] uppercase tracking-[0.12em] leading-none block">
                FOLLOW ARIA
              </span>
              <SocialLinks />
            </div>
          </div>

          {/* Product */}
          <div className="flex flex-col items-start min-w-0">
            <span className="font-heading font-semibold text-[13px] text-[#F2EDE9] uppercase tracking-[0.12em] leading-none">
              Product
            </span>
            <div className="mt-4 space-y-3">
              {primaryLinks.map((link) => (
                <Link
                  key={link.path}
                  className={`font-body text-[15px] md:text-[16px] leading-normal py-2 min-h-[44px] flex items-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B] ${isCurrent(link.path) ? 'text-[#FFB4B4] focus-visible:ring-[#FFB4B4]' : 'text-[#D8D3D0] hover:text-[#FFB4B4] hover:underline underline-offset-[1px] focus-visible:ring-[#FFB4B4]'}`}
                  to={link.path}
                  aria-current={isCurrent(link.path) ? 'page' : undefined}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="flex flex-col items-start min-w-0">
            <span className="font-heading font-semibold text-[13px] text-[#F2EDE9] uppercase tracking-[0.12em] leading-none">
              Company
            </span>
            <div className="mt-4 space-y-3">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.path}
                  className={`font-body text-[15px] md:text-[16px] leading-normal py-2 min-h-[44px] flex items-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B] ${isCurrent(link.path) ? 'text-[#FFB4B4] focus-visible:ring-[#FFB4B4]' : 'text-[#D8D3D0] hover:text-[#FFB4B4] hover:underline underline-offset-[1px] focus-visible:ring-[#FFB4B4]'}`}
                  to={link.path}
                  aria-current={isCurrent(link.path) ? 'page' : undefined}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-start min-[480px]:col-span-2 lg:col-span-1 min-w-0">
            <span className="font-heading font-semibold text-[13px] text-[#F2EDE9] uppercase tracking-[0.12em] leading-none">
              Contact
            </span>
            <div className="mt-4 space-y-3">
              <a
                href="mailto:aria.safetytech@gmail.com"
                className={`flex items-center gap-3 font-body text-[15px] md:text-[16px] text-[#D8D3D0] leading-normal hover:text-[#FFB4B4] hover:underline underline-offset-[1px] transition-colors duration-200 py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B] md:whitespace-nowrap`}
              >
                <span className="material-symbols-outlined text-[#D8D3D0] hover:text-[#FFB4B4] text-[18px] shrink-0 leading-none" aria-hidden="true">email</span>
                <span className="md:whitespace-nowrap">aria.safetytech@gmail.com</span>
              </a>
              <div className="flex flex-col gap-1">
                <a
                  href="tel:+919983376352"
                  className="flex items-center gap-3 font-body text-[15px] md:text-[16px] text-[#D8D3D0] leading-normal hover:text-[#FFB4B4] hover:underline underline-offset-[1px] transition-colors duration-200 py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B]"
                >
                  <span className="material-symbols-outlined text-[#D8D3D0] hover:text-[#FFB4B4] text-[18px] shrink-0 leading-none" aria-hidden="true">phone</span>
                  +91 99833 76352
                </a>
                <a
                  href="tel:+916296504870"
                  className="flex items-center gap-3 font-body text-[15px] md:text-[16px] text-[#D8D3D0] leading-normal hover:text-[#FFB4B4] hover:underline underline-offset-[1px] transition-colors duration-200 py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B]"
                >
                  <span className="material-symbols-outlined text-[#D8D3D0] hover:text-[#FFB4B4] text-[18px] shrink-0 leading-none" aria-hidden="true">phone</span>
                  +91 6296 504 870
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#3A2A2D] mb-[24px]"></div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between sm:text-left gap-[12px]">
          <p className="font-body text-[14px] text-[#B8B0AD] leading-none">
            © 2026 ARIA. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center gap-2 font-body text-[14px] text-[#B8B0AD] hover:text-[#FFB4B4] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] focus-visible:ring-offset-3 focus-visible:ring-offset-[#0C0A0B]"
          >
            <span className="material-symbols-outlined text-[#B8B0AD] hover:text-[#FFB4B4] !text-[14px] shrink-0 leading-none" aria-hidden="true">keyboard_arrow_up</span>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
};
