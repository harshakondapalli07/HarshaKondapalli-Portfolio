import { ArrowRight, Code2, Globe, Palette, Zap } from 'lucide-react';
import {
  BUDGET_RANGES,
  BudgetRange,
  SERVICES,
  ServiceItem,
  ServiceName,
} from '../data/siteData';

interface ServicesSectionProps {
  selectedBudget: BudgetRange;
  onSelectBudget: (budget: BudgetRange) => void;
  onDiscussService: (service: ServiceName) => void;
}

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const iconClass = 'w-5 h-5 md:w-6 md:h-6';
  switch (icon) {
    case 'globe':
      return <Globe className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function ServicesSection({
  selectedBudget,
  onSelectBudget,
  onDiscussService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-24 border-t border-border-subtle"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-6 mb-8 md:mb-12">
        <div>
          <span className="font-mono text-mono-xs text-primary block mb-2 md:mb-3">
            CAPABILITIES · WHAT I BUILD
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
            SERVICES
          </h2>
        </div>
        <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
          Focused, transparent engagements built around your launch timeline and product goals.
        </p>
      </div>

      {/* Asymmetric 12-Col Grid (7/5 then 5/7) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-stretch">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            className={`${service.colSpanDesktop} bg-surface-card border border-border-subtle hover:border-primary rounded-DEFAULT p-5 md:p-7 flex flex-col justify-between gap-4 md:gap-6 transition-colors duration-150`}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-10 h-10 md:w-11 md:h-11 bg-surface border border-border-subtle rounded-DEFAULT flex items-center justify-center text-primary shrink-0">
                  <ServiceIcon icon={service.icon} />
                </div>
                <span className="font-mono text-mono-xs text-on-surface-muted">
                  {service.timeline}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-on-surface">
                {service.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted max-w-prose">
                {service.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onDiscussService(service.title)}
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span>Discuss this project</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>

      {/* Interactive Budget Range Selector */}
      <div className="mt-6 md:mt-10 bg-surface-card border border-border-subtle rounded-DEFAULT p-5 md:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 md:gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-mono-xs text-primary">
            TYPICAL INVESTMENT RANGES
          </span>
          <p className="font-body text-body-md text-on-surface-muted">
            Final quote depends on scope. Select a range to pre-fill your enquiry.
          </p>
        </div>

        <div
          className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 md:gap-3"
          role="group"
          aria-label="Budget ranges"
        >
          {BUDGET_RANGES.map((range) => {
            const isSelected = selectedBudget === range;
            return (
              <button
                key={range}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectBudget(range)}
                className={`font-mono text-mono-xs px-3 md:px-4 py-2.5 md:py-2 rounded-full border whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? 'bg-primary/10 border-primary text-primary'
                    : 'bg-surface text-on-surface border-border-subtle hover:border-primary hover:text-primary'
                }`}
              >
                {range}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
