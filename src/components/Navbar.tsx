import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  /** Optional override for the "Partner With Us" CTA button behavior.
   *  When provided, clicking the button calls this function (e.g., scrollToContact).
   *  When omitted, it renders as a Link to /partner-with-us. */
  onPartnerClick?: () => void;
}

export interface NavLinkItem {
  name: string;
  shortName?: string;
  path: string;
}

export const navLinks: NavLinkItem[] = [
  { name: 'Home', path: '/' },
  { name: 'Our Mission', path: '/our-mission' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'Privacy & Safety', shortName: 'Privacy', path: '/privacy-and-safety' },
  { name: 'Trust & Recognition', shortName: 'Recognition', path: '/trust-and-recognition' },
  { name: 'About Us', path: '/about' },
];

/** Shared top navigation bar used across all pages.
 *  Desktop links appear from `xl` (1280px) up; below that the drawer is used so
 *  links never wrap or crowd on tablets and smaller laptops. */
export const Navbar: React.FC<NavbarProps> = ({ onPartnerClick }) => {
  const { isMobileMenuOpen, toggleMobileMenu } = useApp();

  return (
    <nav
      aria-label="Main Navigation"
      className="sticky top-0 w-full z-50 bg-background border-b border-outline-variant/30 shadow-sm min-h-[76px] sm:min-h-[64px] pt-[env(safe-area-inset-top)]"
    >
        <div className="flex justify-between items-center gap-6 w-full pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 lg:px-8 max-w-7xl mx-auto h-[76px] sm:h-16">
          {/* Brand */}
          <Link className="inline-flex items-center gap-3 shrink-0 h-full py-1 hover:opacity-80 transition-opacity" to="/" aria-label="ARIA Home">
            <img
              alt="ARIA Logo"
              className="w-auto h-10 sm:h-12 shrink-0 object-contain"
              src="/images/logo/aria-logo.png"
              width="160"
              height="40"
            />
            <span className="text-headline-md font-headline-md font-bold tracking-widest text-white sm:text-[26px] md:text-[30px]">ARIA</span>
          </Link>

        {/* Desktop Nav Links */}
        <div className="hidden xl:flex items-center gap-6 xl:gap-8 min-w-0" role="list">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `relative min-h-[44px] inline-flex items-center py-2.5 font-heading text-[15px] font-medium tracking-normal whitespace-nowrap transition-colors duration-300 ${
                  isActive
                    ? 'text-primary'
                    : 'text-white hover:text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.shortName ?? link.name}
                  {isActive && (
                    <span className="absolute bottom-1.5 left-0 w-full h-[2px] bg-primary" aria-hidden="true" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden xl:flex items-center gap-5 shrink-0 ml-4">
          <Link
            to="/how-it-works"
            className="inline-flex items-center min-h-[44px] py-2.5 text-white hover:text-primary transition-colors duration-300 font-heading text-[15px] font-medium tracking-normal whitespace-nowrap"
          >
            Explore ARIA
          </Link>
          {onPartnerClick ? (
            <button
              onClick={onPartnerClick}
              className="bg-primary-container hover:bg-burgundy-light text-on-surface px-4 xl:px-6 min-h-[44px] inline-flex items-center justify-center py-2 rounded font-heading text-[15px] font-medium tracking-normal whitespace-nowrap transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
            >
              Partner With Us
            </button>
          ) : (
            <Link
              to="/partner-with-us"
              className="bg-primary-container hover:bg-burgundy-light text-on-surface px-4 xl:px-6 min-h-[44px] inline-flex items-center justify-center py-2 rounded font-heading text-[15px] font-medium tracking-normal whitespace-nowrap transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
            >
              Partner With Us
            </Link>
          )}
        </div>

        {/* Mobile / tablet menu button */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          className="xl:hidden shrink-0 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-white -mr-1 p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4]"
        >
          <span className="material-symbols-outlined text-3xl leading-none" aria-hidden="true">menu</span>
        </button>
      </div>
    </nav>
  );
};
