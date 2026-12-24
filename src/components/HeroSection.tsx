import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const handleAnchor = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <section className="max-w-[1280px] mx-auto px-4 md:px-8 pt-8 pb-12 md:pt-20 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-7 flex flex-col items-start gap-5 md:gap-7">
          <div className="inline-flex items-center gap-2 md:gap-2.5 bg-surface-card border border-border-subtle px-3.5 md:px-4 py-2 rounded-full">
            <span className="font-mono text-mono-xs text-primary">
              Contact me to discuss availability
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">
            BUILDING
            <br />
            DIGITAL
            <br />
            EXPERIENCES
            <br />
            THAT <span className="text-primary">MATTER.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-muted max-w-prose text-pretty">
            I design and build fast, modern websites and web apps for startups and small businesses, from first idea to launch.
          </p>

          <div className="w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 md:gap-4 pt-1">
            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, 'contact')}
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-hover px-4 md:px-6 py-3.5 rounded-DEFAULT font-label text-label-lg text-center whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <span>Book a Free Call</span>
            </a>

            <a
              href="#work"
              onClick={(e) => handleAnchor(e, 'work')}
              className="inline-flex items-center justify-center gap-2 bg-surface-card text-on-surface border border-border-subtle hover:border-primary hover:text-primary px-4 md:px-6 py-3.5 rounded-DEFAULT font-label text-label-lg text-center whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>View My Work</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:gap-3 pt-1 md:pt-2">
            <span className="font-mono text-mono-sm text-on-surface-muted">
              India (IST) · Nexora Labs
            </span>
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-mono-sm text-on-surface-muted">
              Your Stack, Our Code
            </span>
          </div>
        </div>

        {/* Right Visual */}
        <div className="lg:col-span-5">
          <div className="relative bg-surface-card border border-border-subtle rounded-DEFAULT p-2.5 md:p-3">
            <SafeImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="NEXORA LABS · ARCHITECTURE"
              className="w-full aspect-square object-cover rounded-sm"
            />
            <div className="mt-2.5 md:mt-3 flex items-center justify-between px-1.5 md:px-2 py-0.5 md:py-1 gap-2">
              <span className="font-mono text-mono-xs text-on-surface-muted">
                NEXT.JS · TYPESCRIPT
              </span>
              <span className="font-mono text-mono-xs text-primary">
                FULL-STACK DELIVERY
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-10 md:mt-16 pt-5 md:pt-6 border-t border-border-subtle flex items-center justify-between gap-4">
        <a
          href="#work"
          onClick={(e) => handleAnchor(e, 'work')}
          className="inline-flex items-center gap-2 font-mono text-mono-xs text-on-surface-muted hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <ArrowDown className="w-3.5 h-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span className="sm:hidden">SCROLL TO EXPLORE WORK</span>
          <span className="hidden sm:inline">SCROLL TO EXPLORE SELECTED WORK</span>
        </a>
        <span className="font-mono text-mono-xs text-on-surface-muted tabular-nums">
          01 / 06
        </span>
      </div>
    </section>
  );
}
