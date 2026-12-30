import { ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectDetail } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-surface-container-lowest/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-2xl rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 sm:p-6 lg:p-8 flex flex-col gap-6 max-h-[88vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-light-primary dark:text-dark-primary">
                Academic Project · {project.domain}
              </span>
              <span className="rounded-full border border-success/40 bg-success/10 px-2.5 py-1 text-success">
                {project.status}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="font-headline text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface leading-snug text-balance"
            >
              {project.shortTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md shrink-0 bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-sm sm:text-base text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
          {project.overview}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <h4 className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface mb-1.5">
              Problem Statement
            </h4>
            <p className="font-body text-xs sm:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {project.problemStatement}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <h4 className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface mb-1.5">
              System Architecture
            </h4>
            <p className="font-body text-xs sm:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {project.proposedArchitecture}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <h4 className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
            Key Features &amp; Engineering
          </h4>
          <ul className="flex flex-col gap-2">
            {project.capabilities.map((capability) => (
              <li
                key={capability}
                className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant pl-4 relative before:content-['·'] before:absolute before:left-1 before:text-light-primary dark:before:text-dark-primary before:font-bold"
              >
                {capability}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2.5 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <h4 className="font-title text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
            Milestone Roadmap
          </h4>
          <div className="flex flex-col gap-2">
            {project.milestones.map((item) => (
              <div
                key={item.phase}
                className="flex flex-wrap items-baseline justify-between gap-2 text-sm py-1.5 border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40 last:border-b-0"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                    {item.phase}
                  </span>
                  <span className="font-body text-light-on-surface dark:text-dark-on-surface">
                    {item.label}
                  </span>
                </div>
                <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                  {item.state}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.stack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{tech}</span>
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-xs font-medium hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-150"
              >
                Live Demo
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-xs font-medium hover:opacity-90 transition-opacity duration-150"
            >
              Discuss This Project
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
