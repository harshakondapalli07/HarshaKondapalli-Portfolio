import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-24 border-t border-border-subtle"
    >
      <div className="mb-8 md:mb-12">
        <span className="font-mono text-mono-xs text-primary block mb-2 md:mb-3">
          HOW WE WORK · 4 STEPS
        </span>
        <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
          PROCESS
        </h2>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 items-stretch">
        {PROCESS_STEPS.map((step) => (
          <li
            key={step.number}
            className="bg-surface-card border border-border-subtle rounded-DEFAULT p-5 md:p-6 flex flex-col justify-between gap-4 md:gap-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-mono-sm text-primary tabular-nums">
                {step.number}
              </span>
              {step.completed ? (
                <CheckCircle2
                  className="w-4 h-4 text-primary shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              ) : (
                <span className="h-px flex-1 bg-border-subtle ml-4" aria-hidden="true" />
              )}
            </div>
            <div className="flex flex-col gap-1.5 md:gap-2">
              <h3 className="font-title text-title-md text-on-surface">
                {step.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
