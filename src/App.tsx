import {
  ArrowRight,
  ArrowUp,
  Brain,
  Briefcase,
  CalendarClock,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  FileText,
  Globe,
  Layers,
  Mail,
  MapPin,
  Network,
  Send,
  Server,
  TrendingUp,
  User,
  Wrench,
  ExternalLink,
} from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { ApiMonitorPreview } from './components/ApiMonitorPreview';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import {
  ABOUT_PILLARS,
  CREDENTIAL_CATEGORIES,
  EDUCATION_ENTRIES,
  FEATURED_PROJECT,
  NAV_ITEMS,
  PORTFOLIO_PROFILE,
  PROJECT_FILTERS,
  SKILL_DOMAINS,
  type Pillar,
  type ProjectCategory,
  type ProjectDetail,
  type SkillDomain,
} from './data/portfolio';

function PillarIcon({ icon }: { icon: Pillar['icon'] }) {
  const cls = 'w-6 h-6 text-light-primary dark:text-dark-primary';
  switch (icon) {
    case 'architecture':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'ai':
      return <Brain className={cls} aria-hidden="true" />;
    case 'saas':
      return <Layers className={cls} aria-hidden="true" />;
    case 'learning':
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
}

function SkillIcon({ icon }: { icon: SkillDomain['icon'] }) {
  const cls = 'w-5 h-5 text-light-primary dark:text-dark-primary shrink-0';
  switch (icon) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'web':
      return <Globe className={cls} aria-hidden="true" />;
    case 'backend':
      return <Server className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'tools':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'ai':
      return <Network className={cls} aria-hidden="true" />;
  }
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const UPCOMING_CATEGORIES: Exclude<ProjectCategory, 'all'>[] = [
  'web',
  'ai',
  'saas',
];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });
  const [activeSection, setActiveSection] = useState<string>('home');
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const [portraitFailed, setPortraitFailed] = useState<boolean>(false);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(
    null
  );
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<FormState | null>(null);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');

  // Sync theme changes to documentElement and localStorage
  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('piyush_theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  // Rotating hero role ticker (respecting prefers-reduced-motion)
  useEffect(() => {
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO_PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-spy active navigation highlight
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showFeaturedProject =
    FEATURED_PROJECT.visible &&
    (projectFilter === 'all' ||
      FEATURED_PROJECT.categories.includes(projectFilter));

  const showUpcomingCard =
    projectFilter === 'all' || UPCOMING_CATEGORIES.includes(projectFilter);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PORTFOLIO_PROFILE.email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Proceed with visual feedback
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors: FormErrors = {};

    if (!form.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    const trimmedEmail = form.email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) {
      errors.subject = 'Please add a short subject.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please include at least a brief message (10+ characters).';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmittedDraft(null);
      setSubmitStatus('idle');
      return;
    }

    const draft = {
      name: form.name.trim(),
      email: trimmedEmail,
      subject: form.subject.trim(),
      message: form.message.trim(),
    };

    setSubmittedDraft(draft);
    setSubmitStatus('sending');

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) {
        throw new Error('Form access key is not configured.');
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: draft.name,
          email: draft.email,
          subject: draft.subject,
          message: draft.message,
          from_name: PORTFOLIO_PROFILE.name,
          botcheck: '',
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send message.');
      }

      setSubmitStatus('success');
      setForm(INITIAL_FORM);
    } catch {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-200">
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant bg-grid-subtle scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left: Editorial Introduction */}
            <div className="md:col-span-7 flex flex-col gap-4 sm:gap-5 lg:gap-6">
              <div className="flex md:hidden items-center gap-3.5">
                <div className="w-16 h-16 shrink-0 overflow-hidden rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container-lowest">
                  {portraitFailed ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-7 h-7 text-dark-primary" aria-hidden="true" />
                    </div>
                  ) : (
                    <img
                      src={PORTFOLIO_PROFILE.portraitUrl}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  )}
                </div>
                <div className="min-w-0 flex flex-col gap-1 font-mono text-[11px] leading-[1.45]">
                  <span className="font-medium text-light-primary dark:text-dark-primary">
                    {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
                  </span>
                  <span
                    className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    aria-live="polite"
                  >
                    {PORTFOLIO_PROFILE.roles[roleIndex]}
                  </span>
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    B.E. Computer Engineering
                  </span>
                </div>
              </div>

              <div className="hidden md:flex flex-wrap items-center gap-3 font-mono text-xs sm:text-[13px]">
                <span className="text-light-primary dark:text-dark-primary">
                  {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.location}
                </span>
                <span
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  aria-hidden="true"
                >
                  /
                </span>
                <span
                  className="text-light-on-surface-variant dark:text-dark-on-surface-variant transition-opacity duration-200"
                  aria-live="polite"
                >
                  {PORTFOLIO_PROFILE.roles[roleIndex]}
                </span>
              </div>

              <h1 className="font-display text-[22px] leading-[1.35] sm:text-4xl lg:text-[56px] lg:leading-[62px] tracking-[-0.4px] sm:tracking-[-1px] font-semibold text-light-on-surface dark:text-dark-on-surface text-balance">
                {PORTFOLIO_PROFILE.heroHeadline}
              </h1>

              <p className="font-body text-[13px] sm:text-base lg:text-[17px] leading-5 sm:leading-[26px] lg:leading-[28px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                {PORTFOLIO_PROFILE.heroSubheadline}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 pt-1">
                <a
                  href="#projects"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-sm font-medium transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-sm font-medium transition-colors duration-150 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>

              <div className="hidden sm:flex flex-wrap items-center gap-6 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant max-w-md">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {PORTFOLIO_PROFILE.university}
                </span>
              </div>
            </div>

            {/* Right: Refined Portrait Presentation */}
            <div className="hidden md:flex md:col-span-5 justify-center md:justify-end">
              <figure className="w-full max-w-[300px] sm:max-w-xs lg:max-w-sm rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3">
                <div className="relative overflow-hidden rounded-lg bg-dark-surface-container-lowest aspect-[3/4]">
                  {portraitFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-gradient-to-b from-dark-surface-container to-dark-surface-container-lowest text-dark-on-surface">
                      <User className="w-12 h-12 text-dark-primary" aria-hidden="true" />
                      <span className="font-headline text-xl font-semibold">
                        {PORTFOLIO_PROFILE.name}
                      </span>
                      <span className="font-mono text-xs text-dark-on-surface-variant">
                        Computer Engineering
                      </span>
                    </div>
                  ) : (
                    <img
                      src={PORTFOLIO_PROFILE.portraitUrl}
                      alt="Portrait of Piyush, Computer Engineering student and aspiring software developer"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  )}
                </div>
                <figcaption className="pt-3 px-1 flex items-center justify-between gap-2">
                  <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                    {PORTFOLIO_PROFILE.name}
                  </span>
                  <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Computer Engineering
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section
          id="about"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                About Me
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-[-0.5px] leading-[1.2] text-light-on-surface dark:text-dark-on-surface text-balance">
                Grounded in engineering fundamentals, driven by useful products.
              </h2>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                I am pursuing a Bachelor of Computer Engineering at Nepal
                Engineering College under Pokhara University. My focus lies at
                the intersection of reliable backend systems, clean web
                interfaces, and practical AI integration.
              </p>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                When approaching complex problems, I prioritize clarity of
                architecture, measurable system behavior, and continuous
                learning—aiming to build software products that remain
                maintainable as they scale.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {ABOUT_PILLARS.map((pillar) => (
                <article
                  key={pillar.id}
                  className="h-full p-6 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3"
                >
                  <PillarIcon icon={pillar.icon} />
                  <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-[13px] leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education Timeline Section */}
        <section
          id="education"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-16"
        >
          <div className="flex flex-col gap-3 mb-12 max-w-2xl">
            <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
              Education
            </span>
            <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-[-0.5px] leading-[1.2] text-light-on-surface dark:text-dark-on-surface text-balance">
              Academic Foundation
            </h2>
            <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              Formal engineering coursework and academic milestones.
            </p>
          </div>

          <div className="relative pl-8 border-l border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-6">
            {EDUCATION_ENTRIES.map((entry) => (
              <article
                key={entry.id}
                className="relative p-6 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3.5"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-10 top-7 w-4 h-4 rounded-full border-4 border-light-surface dark:border-dark-surface ${
                    entry.active
                      ? 'bg-accent'
                      : 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest'
                  }`}
                />
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3
                      className={`font-title font-semibold text-light-on-surface dark:text-dark-on-surface ${
                        entry.active ? 'text-xl' : 'text-base'
                      }`}
                    >
                      {entry.degree}
                    </h3>
                    <p className="font-body text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {entry.institution}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-xs ${
                      entry.active
                        ? 'text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {entry.status}
                  </span>
                </div>
                {entry.description && (
                  <p className="font-body text-[13px] leading-5 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-3xl">
                    {entry.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills Section */}
        <section
          id="skills"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                Technical Stack
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-[-0.5px] leading-[1.2] text-light-on-surface dark:text-dark-on-surface text-balance">
                Tools &amp; Technologies
              </h2>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Core languages, frameworks, and engineering domains actively
                explored across coursework and personal builds.
              </p>
            </div>
            <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Categorized by domain · No arbitrary skill bars
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SKILL_DOMAINS.map((domain) => (
              <article
                key={domain.id}
                className="h-full p-6 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                  <SkillIcon icon={domain.icon} />
                  <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {domain.title}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {domain.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-light-outline-variant/60 dark:border-dark-outline-variant/60 px-3 py-1 font-mono text-xs text-light-on-surface dark:text-dark-on-surface"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                Selected Work
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-[-0.5px] leading-[1.2] text-light-on-surface dark:text-dark-on-surface text-balance">
                Projects &amp; Engineering Research
              </h2>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Academic systems and upcoming builds—documented transparently
                with current status and architecture goals.
              </p>
            </div>

            {/* Interactive Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-1.5 bg-light-surface-container dark:bg-dark-surface-container p-1 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant"
              role="group"
              aria-label="Filter projects"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = projectFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setProjectFilter(filter.id)}
                    className={`px-3 py-1.5 rounded-md font-label text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {showFeaturedProject && (
              <article
                className={`${
                  showUpcomingCard ? 'lg:col-span-8' : 'lg:col-span-12'
                } rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col justify-between`}
              >
                <div>
                  <ApiMonitorPreview />
                  <div className="p-6 lg:p-8 flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                      <span className="text-light-primary dark:text-dark-primary">
                        {FEATURED_PROJECT.kicker}
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {FEATURED_PROJECT.domain}
                        </span>
                        <span className="rounded-full border border-success/40 bg-success/10 px-2.5 py-1 text-success">
                          {FEATURED_PROJECT.status}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-headline text-2xl font-semibold leading-snug text-light-on-surface dark:text-dark-on-surface text-balance">
                      {FEATURED_PROJECT.title}
                    </h3>
                    <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-3xl">
                      {FEATURED_PROJECT.summary}
                    </p>
                    <p className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
                      {FEATURED_PROJECT.stack.join('  ·  ')}
                    </p>
                  </div>
                </div>

                <div className="px-6 lg:px-8 py-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(FEATURED_PROJECT)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-xs font-medium transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap"
                  >
                    <span>View Details</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <div className="flex flex-wrap items-center gap-4">
                    {FEATURED_PROJECT.demoUrl && (
                      <a
                        href={FEATURED_PROJECT.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-label text-xs font-medium text-light-primary dark:text-dark-primary hover:underline"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {FEATURED_PROJECT.releaseNote}
                    </span>
                  </div>
                </div>
              </article>
            )}

            {showUpcomingCard && (
              <aside
                className={`${
                  showFeaturedProject ? 'lg:col-span-4' : 'lg:col-span-12 max-w-xl'
                } p-6 lg:p-8 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-dashed border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-6`}
              >
                <div className="flex flex-col gap-4">
                  <span className="inline-flex w-10 h-10 items-center justify-center rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-dark-primary">
                    <CalendarClock className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-light-primary dark:text-dark-primary">
                    Coming Soon
                  </span>
                  <h3 className="font-title text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Upcoming Builds &amp; Research
                  </h3>
                  <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    Additional web applications, AI experiments, and academic
                    coursework will be published here with source repositories
                    and live deployments once verified.
                  </p>
                </div>
                <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 font-label text-sm font-medium text-light-primary dark:text-dark-primary hover:underline"
                  >
                    <span>Collaborate on a project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </aside>
            )}
          </div>
        </section>

        {/* Experience & Credentials Split Row */}
        <section
          id="experience"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Experience */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                  Experience
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-[-0.5px] leading-[1.2] text-light-on-surface dark:text-dark-on-surface">
                  Professional Journey
                </h2>
              </div>
              <div className="flex-1 p-6 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Seeking Software Engineering Internships
                  </h3>
                  <span className="font-mono text-xs text-light-primary dark:text-dark-primary">
                    Early Career
                  </span>
                </div>
                <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Currently focused on academic engineering projects and
                  independent software development. Verified internships,
                  hackathons, and open-source contributions will be logged here
                  chronologically.
                </p>
              </div>
            </div>

            {/* Credentials */}
            <div id="credentials" className="lg:col-span-6 flex flex-col gap-6 scroll-mt-24">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                  Credentials
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-[-0.5px] leading-[1.2] text-light-on-surface dark:text-dark-on-surface">
                  Certifications &amp; Awards
                </h2>
              </div>
              <div className="flex-1 p-6 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
                <p className="font-mono text-xs text-light-primary dark:text-dark-primary">
                  {CREDENTIAL_CATEGORIES.join('  ·  ')}
                </p>
                <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Credential gallery ready for verified certificates, issuing
                  organizations, credential IDs, and direct verification links.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Resume Preview Section */}
        <section
          id="resume"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant scroll-mt-16"
        >
          <div className="p-8 lg:p-10 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                Curriculum Vitae
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-[-0.5px] leading-[1.2] text-light-on-surface dark:text-dark-on-surface">
                Resume Summary
              </h2>
              <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                A concise overview of academic background at Nepal Engineering
                College, technical stack across Python/Django and React/Next.js,
                and ongoing API monitoring research.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-sm font-medium transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF Resume</span>
              </button>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 scroll-mt-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs font-medium text-light-primary dark:text-dark-primary">
                  Contact
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl font-semibold tracking-[-0.5px] leading-[1.2] text-light-on-surface dark:text-dark-on-surface text-balance">
                  Let&apos;s build something meaningful.
                </h2>
                <p className="font-body text-[15px] leading-6 text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Open to software engineering internships, technical
                  collaborations, and conversations around AI and developer
                  tools.
                </p>
              </div>

              <div className="flex flex-col gap-4 pt-2">
                <div className="flex items-center justify-between gap-3 p-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail
                      className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs sm:text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                      {PORTFOLIO_PROFILE.email}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-150 shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 px-4 py-1 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <MapPin
                    className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-body text-sm">
                    {PORTFOLIO_PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleFormSubmit}
              noValidate
              className="lg:col-span-7 p-6 lg:p-8 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-5"
            >
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                    Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (formErrors.name) {
                        setFormErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 font-body text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  {formErrors.name && (
                    <span className="font-body text-xs text-light-primary dark:text-dark-primary">
                      {formErrors.name}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                    Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (formErrors.email) {
                        setFormErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 font-body text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                  {formErrors.email && (
                    <span className="font-body text-xs text-light-primary dark:text-dark-primary">
                      {formErrors.email}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  Subject
                </span>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (formErrors.subject) {
                      setFormErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                  placeholder="Project collaboration or internship inquiry"
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 font-body text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
                {formErrors.subject && (
                  <span className="font-body text-xs text-light-primary dark:text-dark-primary">
                    {formErrors.subject}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-xs font-medium text-light-on-surface dark:text-dark-on-surface">
                  Message
                </span>
                <textarea
                  rows={4}
                  name="message"
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (formErrors.message) {
                      setFormErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Share details about your project or opportunity..."
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 font-body text-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent resize-y"
                />
                {formErrors.message && (
                  <span className="font-body text-xs text-light-primary dark:text-dark-primary">
                    {formErrors.message}
                  </span>
                )}
              </label>

              {submitStatus === 'success' && submittedDraft && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <p className="font-body text-xs sm:text-sm text-light-on-surface dark:text-dark-on-surface">
                    Thank you, <strong>{submittedDraft.name}</strong>. Your
                    message was sent successfully.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div role="alert" className="p-4 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant">
                  <p className="font-body text-xs sm:text-sm text-light-on-surface dark:text-dark-on-surface">
                    Unable to send your message. Please try again or email{' '}
                    {PORTFOLIO_PROFILE.email}.
                  </p>
                </div>
              )}

              <div className="flex items-center justify-end gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitStatus === 'sending'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-sm font-medium transition-opacity duration-150 hover:opacity-90 cursor-pointer whitespace-nowrap"
                >
                  <span>{submitStatus === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 items-center sm:items-start">
            <span className="font-mono text-xs font-medium tracking-wider text-light-on-surface dark:text-dark-on-surface">
              <span>PIYUSH</span>
              <span className="text-light-primary dark:text-dark-primary">.</span>
              <span>DEO</span>
            </span>
            <p className="font-body text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {PORTFOLIO_PROFILE.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="#about"
              className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
            >
              About
            </a>
            <a
              href="#projects"
              className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="font-label text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-150"
            >
              Contact
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1 font-mono text-xs text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
