import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { ProjectItem, ServiceName } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscussSimilar: (service: ServiceName, projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onDiscussSimilar,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-surface/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface-card border border-border-strong rounded-DEFAULT p-5 sm:p-7 flex flex-col gap-6 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-mono-xs text-on-surface-muted">
              <span className="text-primary">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.timeline}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-headline text-headline-lg-mobile sm:text-headline-md text-on-surface"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-9 h-9 shrink-0 rounded-DEFAULT bg-surface border border-border-subtle hover:border-primary text-on-surface inline-flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-hidden rounded-sm border border-border-subtle bg-surface">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title.toUpperCase()}
            className="w-full aspect-video object-cover"
          />
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-mono text-mono-xs text-primary">PROJECT OVERVIEW</h4>
          <p className="font-body text-body-md text-on-surface-muted text-pretty">
            {project.overview}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="font-mono text-mono-xs text-primary">KEY DELIVERABLES</h4>
          <ul className="flex flex-col gap-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 font-body text-body-md text-on-surface"
              >
                <CheckCircle2
                  className="w-4 h-4 text-primary shrink-0 mt-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-mono-xs text-on-surface-muted">
          {project.tags.map((tag, idx) => (
            <span key={tag} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{tag}</span>
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-surface text-on-surface border border-border-subtle hover:border-primary hover:text-primary px-4 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-surface text-on-surface border border-border-subtle hover:border-primary hover:text-primary px-4 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onDiscussSimilar(project.recommendedService, project.title)}
            className="inline-flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-hover px-5 py-2.5 rounded-DEFAULT font-label text-label-lg whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>Build something similar</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
