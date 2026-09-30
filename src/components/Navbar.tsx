import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  /** Optional override for the "Partner With Us" CTA button behavior.
   *  When provided, clicking the button calls this function (e.g., scrollToContact).
   *  When omitted, it renders as a Link to /partner-with-us. */
  onPartnerClick?: () => void;
}

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'Privacy & Safety', path: '/privacy-and-safety' },
  { name: 'Trust & Recognition', path: '/trust-and-recognition' },
  { name: 'About Us', path: '/about' },
];

/** Shared top navigation bar used across all pages.
 *  Desktop links appear from `lg` up (below that the drawer is used) so the bar
 *  never wraps or overflows on phones and portrait tablets. */
export const Navbar: React.FC<NavbarProps> = ({ onPartnerClick }) => {
  const { isMobileMenuOpen, toggleMobileMenu } = useApp();

  return (
    <nav
      aria-label="Main Navigation"
      className="sticky top-0 w-full z-50 bg-background border-b border-outline-variant/30 shadow-sm"
    >
      <div className="flex justify-between items-center gap-3 w-full px-4 sm:px-6 lg:px-10 py-3 sm:py-4 max-w-7xl mx-auto">
        {/* Brand */}
        <Link className="flex items-center gap-2 shrink-0 py-1 hover:opacity-80 transition-opacity" to="/" aria-label="ARIA Home">
          <img
            alt="ARIA Logo"
            className="w-auto h-8 sm:h-10"
            src="/images/logo/aria-logo.png"
            width="160"
            height="40"
          />
          <span className="text-headline-md font-headline-md font-bold tracking-widest text-white">ARIA</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-8 min-w-0" role="list">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `font-label-caps whitespace-nowrap text-[12px] xl:text-label-caps transition-colors duration-300 ${
                  isActive
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-white hover:text-primary'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <Link
            to="/how-it-works"
            className="hidden xl:inline text-white hover:text-primary transition-colors duration-300 font-label-caps text-label-caps"
          >
            Explore ARIA
          </Link>
          {onPartnerClick ? (
            <button
              onClick={onPartnerClick}
              className="bg-primary-container text-on-surface px-4 xl:px-6 py-2 rounded font-label-caps text-[12px] xl:text-label-caps whitespace-nowrap hover:opacity-90 transition-all duration-300"
            >
              Partner With Us
            </button>
          ) : (
            <Link
              to="/partner-with-us"
              className="bg-primary-container text-on-surface px-4 xl:px-6 py-2 rounded font-label-caps text-[12px] xl:text-label-caps whitespace-nowrap hover:opacity-90 transition-all duration-300"
            >
              Partner With Us
            </Link>
          )}
        </div>

        {/* Mobile / tablet menu button */}
        <button
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileMenuOpen}
          className="lg:hidden shrink-0 text-white -mr-1 p-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <span className="material-symbols-outlined text-3xl">menu</span>
        </button>
      </div>
    </nav>
  );
};
