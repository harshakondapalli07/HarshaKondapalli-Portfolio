import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-24 border-t border-border-subtle"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-4">
          <span className="font-mono text-mono-xs text-primary block mb-2 md:mb-3">
            QUESTIONS · CLARITY FIRST
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-surface mb-3 md:mb-4">
            FREQUENTLY ASKED
          </h2>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            Straight answers on pricing, revisions, timelines, payments, and code ownership before we hop on a call.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-3">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={`bg-surface-card border rounded-DEFAULT transition-colors duration-150 ${
                  isOpen ? 'border-primary' : 'border-border-subtle'
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-3 md:gap-4 p-4 md:p-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-DEFAULT"
                >
                  <span className="font-title text-title-md text-on-surface">
                    {item.question}
                  </span>
                  <Plus
                    className={`w-5 h-5 text-primary shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="px-4 md:px-6 pb-4 md:pb-6 pt-0 border-t border-border-subtle"
                  >
                    <p className="font-body text-body-md text-on-surface-muted pt-3 md:pt-4">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
