import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-border-subtle">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-[72px] md:h-20 flex items-center justify-between gap-3 md:gap-8">
        {/* Brand Zone */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          className="flex flex-col items-start gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-DEFAULT min-w-0 shrink-0"
        >
          <span className="font-headline text-title-md text-on-surface group-hover:text-primary leading-none truncate transition-colors duration-150 whitespace-nowrap">
            Harsha Kondapalli
          </span>
          <div className="flex items-center gap-1.5 md:gap-2">
            <span className="font-mono text-mono-xs text-primary leading-none whitespace-nowrap">
              Nexora Labs
            </span>
            <span
              className="w-4 h-4 md:w-5 md:h-5 bg-surface-card border border-border-subtle group-hover:border-primary rounded-sm inline-flex items-center justify-center transition-colors duration-150 shrink-0"
              aria-hidden="true"
            >
              <BrandMark size={11} />
            </span>
          </div>
        </a>

        {/* Desktop Nav Zone */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 relative py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm ${
                  isActive
                    ? 'text-on-surface'
                    : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-px bg-primary transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Action Zone */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="inline-flex items-center justify-center gap-1 md:gap-1.5 bg-primary text-on-primary hover:bg-primary-hover px-3.5 md:px-5 py-2 md:py-2.5 rounded-full font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 bg-surface-card border border-border-subtle hover:border-primary rounded-DEFAULT inline-flex items-center justify-center text-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden bg-surface-card border-t border-border-subtle px-4 py-5 flex flex-col gap-2 animate-drawer-enter"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`flex items-center justify-between px-3 py-3 rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-surface-elevated text-on-surface'
                    : 'hover:bg-surface-elevated text-on-surface'
                }`}
              >
                <span className="font-label text-label-lg">{link.label}</span>
                <span className="font-mono text-mono-xs text-primary">{link.index}</span>
              </a>
            );
          })}

          <div className="pt-3 mt-1 border-t border-border-subtle flex flex-col gap-3">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="w-full inline-flex items-center justify-center gap-1.5 bg-primary text-on-primary hover:bg-primary-hover px-5 py-3 rounded-DEFAULT font-label text-label-lg transition-colors duration-150"
            >
              <span>Book a Call</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} aria-hidden="true" />
            </a>
            <span className="font-mono text-mono-xs text-on-surface-muted text-center">
              India (IST) · Your Stack, Our Code
            </span>
          </div>
        </nav>
      )}
    </header>
  );
}
