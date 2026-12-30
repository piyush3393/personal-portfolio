import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  buildResumeHtmlDocument,
  buildResumePlainText,
  EDUCATION_ENTRIES,
  FEATURED_PROJECT,
  PORTFOLIO_PROFILE,
  SKILL_DOMAINS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="resume-print-sheet"
      className="fixed inset-0 z-50 bg-dark-surface-container-lowest/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-3xl rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col max-h-[90vh] overflow-hidden">
        {/* Toolbar */}
        <div className="px-4 sm:px-6 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div>
            <h3
              id="resume-modal-title"
              className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Curriculum Vitae Preview
            </h3>
            <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Print to PDF or download a clean copy
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-xs font-medium hover:opacity-90 transition-opacity duration-150 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={() =>
                triggerFileDownload(
                  'Piyush_Resume.html',
                  buildResumeHtmlDocument(),
                  'text/html;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-xs font-medium hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-150 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>HTML</span>
            </button>
            <button
              type="button"
              onClick={() =>
                triggerFileDownload(
                  'Piyush_Resume.txt',
                  buildResumePlainText(),
                  'text/plain;charset=utf-8'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-xs font-medium hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-150 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>TXT</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-150 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Sheet Content */}
        <div className="p-6 sm:p-10 overflow-y-auto flex flex-col gap-7 text-light-on-surface dark:text-dark-on-surface">
          <div className="pb-5 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <h4 className="font-headline text-3xl font-semibold">
              {PORTFOLIO_PROFILE.name}
            </h4>
            <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Software Developer &amp; Computer Engineering Student
            </p>
            <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-2">
              {PORTFOLIO_PROFILE.location} · {PORTFOLIO_PROFILE.email} ·{' '}
              {PORTFOLIO_PROFILE.university}
            </p>
          </div>

          <section className="flex flex-col gap-2">
            <h5 className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
              Summary
            </h5>
            <p className="font-body text-sm leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Bachelor of Computer Engineering student at Nepal Engineering College
              (Pokhara University) focusing on reliable backend systems, clean web
              interfaces, and practical AI integration. Seeking software
              engineering internships and product-focused collaborations.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h5 className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
              Education
            </h5>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <strong className="font-title text-sm font-semibold">
                  {EDUCATION_ENTRIES[0].degree}
                </strong>
                <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {EDUCATION_ENTRIES[0].status}
                </span>
              </div>
              <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {EDUCATION_ENTRIES[0].institution}
              </p>
              <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 leading-relaxed">
                {EDUCATION_ENTRIES[0].description}
              </p>
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h5 className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
              Technical Skills
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {SKILL_DOMAINS.map((domain) => (
                <div key={domain.id} className="leading-relaxed">
                  <strong className="font-title text-xs font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {domain.title}:{' '}
                  </strong>
                  <span className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {domain.skills.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-2">
            <h5 className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
              Academic Project
            </h5>
            <strong className="font-title text-sm font-semibold">
              {FEATURED_PROJECT.title}
            </strong>
            <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {FEATURED_PROJECT.kicker} · {FEATURED_PROJECT.stack.join(' / ')}
            </p>
            <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {FEATURED_PROJECT.summary}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
