import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/studioData';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', target: '#features' },
  { label: 'Work', target: '#showcase' },
  { label: 'Benefits', target: '#benefits' }, 
  { label: 'Pricing', target: '#pricing' },
  { label: 'Contact', target: SOCIAL_LINKS.whatsapp },
  { label: 'FAQ', target: '#faq' },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    setMobileOpen(false);
    if (target.startsWith('#')) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  const renderNavAnchor = (
    link: { label: string; target: string },
    className: string
  ) => {
    const isExternalWeb = link.target.startsWith('http');
    return (
      <a
        href={link.target}
        target={isExternalWeb ? '_blank' : undefined}
        rel={isExternalWeb ? 'noopener noreferrer' : undefined}
        onClick={(e) => handleLinkClick(e, link.target)}
        className={className}
      >
        {link.label}
      </a>
    );
  };

  return (
    <header id="navbar" className="fixed top-3 md:top-4 inset-x-0 z-50 px-4 md:px-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto max-w-7xl mx-auto rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 backdrop-blur-md px-4 md:px-6 py-2 flex items-center justify-between gap-4 md:gap-8 transition-colors duration-150"
      >
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
        >
          <span className="w-8 h-8 rounded-[6px] bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-mono text-[11px] font-semibold tracking-wider shrink-0">
            DC
          </span>
          <span className="font-headline text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface tracking-tight whitespace-nowrap">
            Dhiman Codes
          </span>
        </a>

        {/* Zone 2: 5 Single-Line Nav Links */}
        <ul className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.target}>
              {renderNavAnchor(
                link,
                'font-label text-[14px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm'
              )}
            </li>
          ))}
        </ul>

        {/* Zone 3: Theme Toggle, Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
          </button>

          <a
            href="#cta"
            onClick={(e) => handleLinkClick(e, '#cta')}
            className="hidden sm:inline-flex items-center justify-center h-10 px-4 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity duration-150 font-label text-[14px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Get Started
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {mobileOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto max-w-7xl mx-auto mt-2 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container p-4 md:hidden shadow-lg">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.target}>
                {renderNavAnchor(
                  link,
                  'block py-2.5 px-2 rounded-md font-label text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors'
                )}
              </li>
            ))}
            <li className="pt-2 mt-1 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <a
                href="#cta"
                onClick={(e) => handleLinkClick(e, '#cta')}
                className="inline-flex w-full items-center justify-center px-4 py-3 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold"
              >
                Get Started
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};