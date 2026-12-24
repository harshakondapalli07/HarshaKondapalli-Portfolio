import { FOUNDER_PHOTO, SKILLS, STATS } from '../data/siteData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-24 border-t border-border-subtle"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Profile Photo in Arched / Offset Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start pr-2.5 pb-2.5 lg:pr-3 lg:pb-3">
          <div className="relative w-full max-w-[280px] lg:max-w-sm">
            <div
              className="absolute inset-0 translate-x-2.5 translate-y-2.5 lg:translate-x-3 lg:translate-y-3 border border-primary rounded-t-full rounded-b-DEFAULT pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative bg-surface-card border border-border-subtle rounded-t-full rounded-b-DEFAULT overflow-hidden p-2">
              <SafeImage
                src={FOUNDER_PHOTO.src}
                alt={FOUNDER_PHOTO.alt}
                fallbackVariant="portrait"
                fallbackTitle="HARSHA KONDAPALLI"
                className="w-full aspect-[3/4] object-cover object-center rounded-t-full rounded-b-sm"
              />
            </div>
          </div>
        </div>

        {/* Right: Bio, College, Tech Strip, 2 Stat Blocks */}
        <div className="lg:col-span-7 flex flex-col gap-5 md:gap-7">
          <div>
            <span className="font-mono text-mono-xs text-primary block mb-2 md:mb-3">
              FOUNDER · NEXORA LABS
            </span>
            <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance">
              A LITTLE ABOUT ME.
            </h2>
          </div>

          <div className="flex flex-col gap-3 md:gap-4">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              I&#39;m Harsha Kondapalli, a freelance web developer building under{' '}
              <span className="text-primary font-semibold">Nexora Labs</span> — where the philosophy is simple:{' '}
              <span className="font-mono text-mono-sm text-on-surface">
                Your Stack, Our Code
              </span>
              .
            </p>
            <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
              Currently an ECE student at Bharat Institute of Engineering and Technology, graduating 2028. I combine engineering discipline with sharp editorial design to ship websites and web apps that help founders and local businesses grow online.
            </p>
          </div>

          {/* Tech Skills Strip */}
          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-mono-xs text-on-surface"
            aria-label="Technical skills"
          >
            {SKILLS.map((skill, index) => (
              <span key={skill} className="inline-flex items-center gap-3">
                {index > 0 && (
                  <span className="text-border-strong" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>{skill}</span>
              </span>
            ))}
          </div>

          {/* Stat Blocks */}
          <div className="grid grid-cols-2 gap-3 md:gap-4 pt-1 md:pt-2">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-surface-card border border-border-subtle rounded-DEFAULT p-4 md:p-5 flex flex-col gap-1"
              >
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {stat.value}
                </span>
                <span className="font-mono text-mono-xs text-on-surface-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
