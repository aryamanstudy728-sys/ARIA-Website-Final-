import React from 'react';
import { Link } from 'react-router-dom';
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
  { name: 'Partner With Us', path: '/partner-with-us' },
  { name: 'Privacy Policy', path: '/privacy-and-safety' },
  { name: 'Terms of Service', path: '/terms-of-service' },
];

/** Shared footer used across all pages. */
export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/20 w-full">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-10 sm:py-12 flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <span className="text-headline-md font-headline-md font-bold text-on-background">ARIA</span>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">
            © 2026 ARIA Safety Platform. Empowering Security through AI.
          </p>
          <div className="mt-1">
            <span className="block text-label-caps font-label-caps text-on-surface uppercase tracking-wider mb-2">
              Follow ARIA
            </span>
            <SocialLinks />
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-8 sm:gap-12 md:gap-16 w-full md:w-auto">
          <div className="flex flex-col gap-2">
            <span className="text-label-caps font-label-caps text-on-surface uppercase tracking-wider mb-1">Product</span>
            {primaryLinks.map((link) => (
              <Link
                key={link.path}
                className="inline-block py-2.5 lg:py-0 text-label-caps font-label-caps text-on-surface-variant hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                to={link.path}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-label-caps font-label-caps text-on-surface uppercase tracking-wider mb-1">Company</span>
            {secondaryLinks.map((link) => (
              <Link
                key={link.path}
                className="inline-block py-2.5 lg:py-0 text-label-caps font-label-caps text-on-surface-variant hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded"
                to={link.path}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
