import { ArrowUp, Briefcase, Camera, Code2, User } from 'lucide-react';
import { NAV_LINKS, SOCIAL_LINKS } from '../data/siteData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]['id'] }) {
  const iconClass = 'w-4 h-4';
  switch (id) {
    case 'github':
      return <Code2 className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'linkedin':
      return <Briefcase className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'ig-studio':
      return <Camera className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'ig-personal':
      return <User className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function Footer({ onNavigate, onOpenAdmin }: FooterProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="border-t border-border-subtle bg-surface">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-8 md:py-10 flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
          {/* Top row on mobile: Brand + Social Icons */}
          <div className="flex items-center justify-between md:justify-start gap-4">
            <a
              href="#top"
              onClick={(e) => handleLink(e, 'top')}
              className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-DEFAULT"
            >
              <div className="w-9 h-9 bg-surface-card border border-border-subtle rounded-DEFAULT flex items-center justify-center shrink-0">
                <BrandMark size={18} />
              </div>
              <div>
                <span className="font-headline text-title-md text-on-surface block leading-none">
                  Nexora Labs
                </span>
                <span className="font-mono text-mono-xs text-on-surface-muted block mt-1">
                  Your Stack, Our Code
                </span>
              </div>
            </a>

            <div className="flex md:hidden items-center gap-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  className="w-9 h-9 bg-surface-card border border-border-subtle hover:border-primary hover:text-primary rounded-DEFAULT flex items-center justify-center text-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <SocialIcon id={item.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 md:gap-x-6 gap-y-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLink(e, link.id)}
                className="font-label text-label-lg text-on-surface-muted hover:text-on-surface transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Social Icons */}
          <div className="hidden md:flex items-center gap-2">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.ariaLabel}
                className="w-9 h-9 bg-surface-card border border-border-subtle hover:border-primary hover:text-primary rounded-DEFAULT flex items-center justify-center text-on-surface transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <SocialIcon id={item.id} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-5 md:pt-6 border-t border-border-subtle flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-mono-xs text-on-surface-muted">
            <p>© 2026 Harsha Kondapalli · Nexora Labs</p>
            <span aria-hidden="true" className="text-border-strong">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hover:text-primary transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              Admin
            </button>
          </div>
          <a
            href="#top"
            onClick={(e) => handleLink(e, 'top')}
            className="inline-flex items-center gap-1 md:gap-1.5 font-mono text-mono-xs text-on-surface hover:text-primary shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <span className="sm:hidden">Top</span>
            <span className="hidden sm:inline">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
