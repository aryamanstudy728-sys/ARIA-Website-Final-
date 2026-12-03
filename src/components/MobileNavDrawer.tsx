import React, { useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { navLinks } from './Navbar';

/** Slide-in navigation for phones and portrait tablets (below the `lg` breakpoint). */
export const MobileNavDrawer: React.FC = () => {
  const { isMobileMenuOpen, closeMobileMenu } = useApp();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Accessibility: Lock background scroll, manage focus, and close on Escape key
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      returnFocusRef.current?.focus();
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  if (!isMobileMenuOpen) return null;

  return (
    <div
      id="mobile-nav-drawer"
      className="fixed inset-0 z-[100] lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 w-full sm:w-4/5 sm:max-w-sm bg-surface-container-low border-l border-outline-variant/30 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 flex flex-col justify-between overflow-y-auto shadow-2xl z-10">
        <div>
          {/* Header */}
          <div className="flex justify-between items-center pb-4 border-b border-outline-variant/20">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] rounded"
              aria-label="ARIA Home"
            >
              <img
                src="/images/logo/aria-logo.png"
                alt="ARIA Logo"
                className="h-8 w-auto"
                width="80"
                height="32"
              />
              <span className="font-headline-md text-headline-md font-bold text-white tracking-widest">ARIA</span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-on-surface-variant hover:text-white p-2 -mr-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4]"
            >
              <span className="material-symbols-outlined leading-none" aria-hidden="true">close</span>
            </button>
          </div>

          {/* Links — Uses NavLink for dynamic active state */}
          <nav className="flex flex-col gap-2 mt-5" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `font-label-caps text-label-caps uppercase tracking-wider min-h-[44px] flex items-center py-2.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4] rounded-r ${
                    isActive
                      ? 'text-[#FFB4B4] font-bold border-l-2 border-[#FFB4B4] pl-3'
                      : 'text-white hover:text-[#FFB4B4] pl-3'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 mt-6 border-t border-outline-variant/20 flex flex-col gap-3">
          <Link
            to="/how-it-works"
            onClick={closeMobileMenu}
            className="min-h-[44px] flex items-center justify-center text-center border border-outline-variant hover:border-[#FFB4B4] text-on-background py-3 px-6 rounded font-label-caps text-label-caps transition-all w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4]"
          >
            Explore ARIA
          </Link>
          <Link
            to="/partner-with-us"
            onClick={closeMobileMenu}
            className="min-h-[44px] flex items-center justify-center text-center bg-primary-container text-on-surface py-3 px-6 rounded font-label-caps text-label-caps hover:opacity-90 transition-all w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB4B4]"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </div>
  );
};
