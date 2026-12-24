import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onNavigate: (sectionId: string) => void;
}

export function WorkSection({ onSelectProject, onNavigate }: WorkSectionProps) {
  const featured = PROJECTS[0];
  const secondary = PROJECTS.slice(1);

  return (
    <section
      id="work"
      className="max-w-[1280px] mx-auto px-4 md:px-8 py-12 md:py-24 border-t border-border-subtle"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-6 mb-8 md:mb-12">
        <div>
          <span className="font-mono text-mono-xs text-primary block mb-2 md:mb-3">
            PORTFOLIO · FEATURED BUILDS
          </span>
          <h2 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
            SELECTED WORK
          </h2>
        </div>
        <p className="font-body text-body-md text-on-surface-muted max-w-md text-pretty">
          Production websites and web applications shipped for local businesses and early-stage teams.
        </p>
      </div>

      {/* Asymmetric 7/5 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">
        {/* Featured Project Card */}
        <article className="lg:col-span-7 bg-surface-card border border-border-subtle hover:border-border-strong rounded-DEFAULT p-4 md:p-6 flex flex-col justify-between gap-5 md:gap-6 transition-colors duration-150">
          <div className="flex flex-col gap-4 md:gap-5">
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              className="group block w-full text-left overflow-hidden rounded-sm border border-border-subtle bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`View details for ${featured.title}`}
            >
              <SafeImage
                src={featured.image}
                alt={featured.imageAlt}
                fallbackTitle={featured.title.toUpperCase()}
                className="w-full aspect-video object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </button>

            <header className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3 md:gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(featured)}
                  className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  <h3 className="font-headline text-headline-md text-on-surface hover:text-primary transition-colors duration-150">
                    {featured.title}
                  </h3>
                </button>
                <span className="font-mono text-mono-xs text-primary shrink-0">
                  FEATURED
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                {featured.description}
              </p>
            </header>

            <div className="flex flex-wrap items-center gap-2 font-mono text-mono-xs text-on-surface-muted">
              {featured.tags.map((tag, index) => (
                <span key={tag} className="inline-flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true">·</span>}
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          <footer className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 pt-4 border-t border-border-subtle">
            <a
              href={featured.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-primary text-on-primary hover:bg-primary-hover px-3 md:px-4 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
            </a>
            <a
              href={featured.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 bg-surface text-on-surface border border-border-subtle hover:border-primary hover:text-primary px-3 md:px-4 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onSelectProject(featured)}
              className="col-span-2 sm:col-span-1 sm:ml-auto inline-flex items-center justify-center gap-1.5 font-label text-label-lg text-on-surface-muted hover:text-primary py-1.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span>Case Summary</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            </button>
          </footer>
        </article>

        {/* Secondary Project Cards */}
        <div className="lg:col-span-5 flex flex-col gap-5 md:gap-6">
          {secondary.map((project) => (
            <article
              key={project.id}
              className="flex-1 bg-surface-card border border-border-subtle hover:border-primary rounded-DEFAULT p-4 md:p-5 flex flex-col justify-between gap-4 transition-colors duration-150"
            >
              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group block w-full text-left overflow-hidden rounded-sm border border-border-subtle bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label={`View details for ${project.title}`}
                >
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title.toUpperCase()}
                    className="w-full h-44 md:h-40 object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </button>
                <header className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                    >
                      <h3 className="font-title text-title-md text-on-surface hover:text-primary transition-colors duration-150">
                        {project.title}
                      </h3>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Open ${project.title} details`}
                      className="text-on-surface-muted hover:text-primary transition-colors duration-150 p-1 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {project.description}
                  </p>
                </header>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-mono-xs text-on-surface-muted">
                {project.tags.map((tag, index) => (
                  <span key={tag} className="inline-flex items-center gap-2">
                    {index > 0 && <span aria-hidden="true">·</span>}
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <p className="font-body text-body-md text-on-surface-muted">
          Need a custom website or web app shipped cleanly?
        </p>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
          className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm w-fit"
        >
          <span>Book a Call</span>
          <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
