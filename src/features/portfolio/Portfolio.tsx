import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import {
  ArrowUpRight,
  ArrowRight,
  Sun,
  Moon,
  List,
  X,
  EnvelopeSimple,
  Phone,
  MapPin,
  Stack,
  FlowArrow,
  Database,
  Code,
  PlugsConnected,
  ChatCircleDots,
  House,
  FolderOpen,
  Wrench,
  SquaresFour,
  User,
  Envelope,
  Pause,
  Play,
} from '@phosphor-icons/react';
import { useTheme } from '@/hooks/use-theme';
import { emailHref, navigation, profile, projects, services, stack, principles, type Project } from '@/content/portfolio';
import { ProjectVisual } from './ProjectVisual';
import { SystemDemos } from './SystemDemos';
import { WorkflowSet, WorkflowViewer } from './WorkflowViewer';
import { ScreenGallery } from './ScreenGallery';
import { InquiryForm } from './InquiryForm';
import './portfolio.css';

// icon is optional: tools without a logo file show their name only.
const toolsList: { name: string; icon?: string }[] = [
  { name: 'GoHighLevel', icon: '/images/tools/gohighlevel.png' },
  { name: 'n8n', icon: '/images/tools/n8n.svg' },
  { name: 'Make.com' },
  { name: 'React', icon: '/images/tools/react.svg' },
  { name: 'Node.js', icon: '/images/tools/nodejs.svg' },
  { name: 'Python' },
  { name: 'PostgreSQL', icon: '/images/tools/postgresql.svg' },
  { name: 'Supabase', icon: '/images/tools/supabase.svg' },
  { name: 'Twilio', icon: '/images/tools/twilio.svg' },
  { name: 'Bland AI' },
  { name: 'Webhooks', icon: '/images/tools/webhooks.svg' },
];

const iconMap = {
  ai: ChatCircleDots,
  crm: Stack,
  flow: FlowArrow,
  api: PlugsConnected,
  data: Database,
  web: Code,
};

const navIcons = {
  home: House,
  work: FolderOpen,
  services: Wrench,
  stack: SquaresFour,
  about: User,
  contact: Envelope,
};

const filters = ['All work', 'Automation', 'Full Stack', 'Data'];

let restoreWorkPositionOnBack = false;
let restoreWorkFocusTarget: string | null = null;

function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  const nextLabel = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      className="rail-control-btn theme-control"
      onClick={() => void toggleTheme()}
      aria-label={`Switch to ${nextLabel} mode`}
      title={`Switch to ${nextLabel} mode`}
    >
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      <span className="sr-only">{theme === 'dark' ? 'Light' : 'Dark'} mode</span>
    </button>
  );
}

function ProfileSideNav({ activeSection }: { activeSection: string }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const activeIndex = Math.max(
    0,
    navigation.findIndex(([id]) => id === activeSection),
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <aside className="profile-rail">
      <div className="mobile-brand">
        <Link to="/#home" className="brand-link" aria-label="Paul Bongaos, home" onClick={() => setOpen(false)}>
          <img className="brand-avatar" src="/images/paul/profile-small.webp" alt="" width="34" height="34" />
          <span className="brand-name">
            Paul Bongaos<span className="brand-dot">.</span>
          </span>
        </Link>

        <button
          ref={menuRef}
          type="button"
          className="icon-button menu-button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="editorial-navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <List size={22} />}
        </button>
      </div>

      <div className={`rail-content ${open ? 'is-open' : ''}`} id="editorial-navigation">
        <div className="rail-profile">
          <Link to="/#home" className="rail-portrait-link" aria-label="Paul Bongaos, home" onClick={() => setOpen(false)}>
            <img
              className="rail-portrait"
              src="/images/paul/profile-small.webp"
              alt="Paul Benjie Bongaos"
              width="1023"
              height="1537"
              fetchPriority="high"
            />
          </Link>

          <p className="rail-name">
            Paul Benjie
            <br />
            Bongaos<span className="brand-dot">.</span>
          </p>
          <p className="rail-role">
            AI Automation Specialist
            <br />
            GoHighLevel Workflows
            <br />
            Full Stack Developer
          </p>
          <p className="rail-location">
            <MapPin size={14} /> Bohol, Philippines
          </p>

          <div className="rail-controls" aria-label="Quick contact and theme">
            <a
              href={`mailto:${profile.email}`}
              className="rail-control-btn"
              aria-label="Email Paul"
              title="Email Paul"
            >
              <EnvelopeSimple size={18} />
            </a>
            <a
              href={`tel:${profile.phone.replaceAll(' ', '')}`}
              className="rail-control-btn"
              aria-label="Call Paul"
              title="Call Paul"
            >
              <Phone size={18} />
            </a>
            <ThemeButton />
          </div>
        </div>

        <nav
          aria-label="Main navigation"
          className="side-nav"
          style={{ '--active-nav-index': activeIndex } as CSSProperties}
        >
          <span className="side-nav-pill" aria-hidden="true" />
          {navigation.map(([id, label]) => {
            const Icon = navIcons[id];
            const isActive = activeSection === id;
            return (
              <Link
                key={id}
                to={`/#${id}`}
                className="side-nav-link"
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                <Icon className={`side-nav-icon side-nav-icon--${id}`} size={19} weight={isActive ? 'fill' : 'regular'} />
                <span className="side-nav-label">{label}</span>
                <ArrowUpRight className="side-nav-arrow" size={15} />
              </Link>
            );
          })}
        </nav>

        <div className="rail-footer">
          <a className="button button-primary rail-cta" href={emailHref} onClick={() => setOpen(false)}>
            <span>Start a conversation</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </aside>
  );
}

const marqueeItems = [...toolsList, ...toolsList];

function CoreStackMarquee() {
  const [paused, setPaused] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [manualPlay, setManualPlay] = useState(false);

  const toggleMarquee = () => {
    setPaused((prev) => {
      const nextPaused = !prev;
      setManualPlay(!nextPaused);
      return nextPaused;
    });
  };

  return (
    <div className="hero-toolbelt" aria-label="Core platforms and languages">
      <span className="toolbelt-label">Core stack</span>

      <div className="marquee-viewport">
        <div
          className={`marquee-track ${paused ? 'is-paused' : ''} ${manualPlay ? 'is-manual-play' : ''}`}
        >
          <ul className="marquee-group">
            {marqueeItems.map((tool, index) => (
              <li key={`${tool.name}-${index}`} className="marquee-pill" aria-hidden={index >= toolsList.length || undefined}>
                {tool.icon && <img src={tool.icon} alt="" width="16" height="16" />}
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
          <ul className="marquee-group" aria-hidden="true">
            {marqueeItems.map((tool, index) => (
              <li key={`${tool.name}-dup-${index}`} className="marquee-pill">
                {tool.icon && <img src={tool.icon} alt="" width="16" height="16" />}
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="marquee-toggle"
        onClick={toggleMarquee}
        aria-pressed={paused}
        aria-label={paused ? 'Play core stack marquee' : 'Pause core stack marquee'}
      >
        {paused ? <Play size={12} weight="fill" /> : <Pause size={12} weight="fill" />}
        <span>{paused ? 'Play' : 'Pause'}</span>
      </button>
    </div>
  );
}

// The top three: shown on Home.
const featuredProjectIds = ['wealthtrack', 'property-search-skip-trace', 'unforgettable-times-usa'];
// Selected Work starts with these, in this order, so the two tax projects sit side by side.
const workLeadIds = ['wealthtrack', 'tax-season-reactivation', 'tax-document-follow-up', 'unforgettable-times-usa'];
const workRank = (project: Project) => {
  const index = workLeadIds.indexOf(project.id);
  return index === -1 ? workLeadIds.length : index;
};
const featuredProjects = featuredProjectIds
  .map((id) => projects.find((p) => p.id === id))
  .filter((p): p is Project => Boolean(p));

function HomeTabView() {
  return (
    <div className="tab-view home-tab-view">
      <section id="home" className="hero-section" data-enter>
        <div className="wrap">
          <div className="hero-dateline">
            <span className="dateline-location">
              <MapPin size={15} /> Calape, Bohol, Philippines
            </span>
            <span className="dateline-sep" aria-hidden="true">·</span>
            <span>Full-Stack &amp; Automation Engineer</span>
          </div>

          <CoreStackMarquee />

          <div className="hero-grid">
            <div className="hero-main">
              <h1>
                Automation and full-stack software for teams running real operations.
              </h1>
              <p className="hero-lead">
                I'm Paul Benjie Bongaos. I build GoHighLevel CRM pipelines, n8n and Make.com workflows, and
                PostgreSQL/Supabase web apps, so customer inquiries get answered fast, supplier catalogs reconcile cleanly,
                and teams stop copying data between tools.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href={emailHref}>
                  <span>Start a conversation</span>
                  <ArrowUpRight size={18} />
                </a>
                <Link className="button button-secondary" to="/#work">
                  <span>Browse all {projects.length} projects</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <aside className="hero-dossier" aria-label="Verified project scope">
              <p className="dossier-heading">Documented scope</p>

              <dl className="dossier-facts">
                <div>
                  <dt>Public-sector &amp; clinic software</dt>
                  <dd>Browser billing and meter records serving 6,000+ municipal consumers in Calape, plus multi-role clinic POS.</dd>
                </div>
                <div>
                  <dt>Catalog &amp; lead data pipelines</dt>
                  <dd>4,064 supplier product occurrences reconciled and 2,821 assignments mapped with explicit review gates.</dd>
                </div>
                <div>
                  <dt>CRM &amp; AI voice dispatch</dt>
                  <dd>GoHighLevel lead routing with urgency-based SMS and team alerts, plus Bland AI + Twilio call workflows with transcripts saved for review.</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="home-featured-band" aria-labelledby="home-featured-heading">
        <div className="wrap">
          <div className="home-featured-header">
            <div>
              <p className="section-kicker">Featured work — Top 3</p>
              <h2 id="home-featured-heading">Flagship systems &amp; automations.</h2>
            </div>
            <Link className="button button-secondary" to="/#work">
              <span>View all {projects.length} projects</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="editorial-work-grid">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.id} project={p} spanClass="span-4" fromTab="home" />
            ))}
          </div>
        </div>
      </section>

      <div className="band-subtle">
        <div className="wrap">
          <SystemDemos />
        </div>
      </div>
    </div>
  );
}

function getCardSpanClass(index: number, total: number, isAllWork: boolean): string {
  if (isAllWork) {
    // 14 projects arranged so every row fills 12 columns cleanly:
    // [0,1,2] -> 4+4+4 (the top three) | [3,4] -> 6+6 | then three rows of 4+4+4
    if (index === 3 || index === 4) {
      return 'span-6 is-feature';
    }
    return 'span-4';
  }

  // Filtered layouts: guarantee every row fills 12 columns cleanly
  if (total === 1) return 'span-12 is-split';
  if (total === 2 || total === 4) return 'span-6';
  if (total === 3 || total === 6) return 'span-4';
  if (total === 5) return index < 2 ? 'span-6' : 'span-4';
  return 'span-4';
}

function ProjectCard({
  project: p,
  spanClass,
  fromTab = 'work',
}: {
  project: Project;
  spanClass: string;
  fromTab?: string;
}) {
  const navigate = useNavigate();

  return (
    <article className={`project-card ${spanClass}`} data-project-id={p.id}>
      <ProjectVisual project={p} />
      <div className="project-copy">
        <div className="project-meta">
          <span>{p.eyebrow}</span>
          <span className="project-classification">{p.classification}</span>
        </div>

        <h3 className="project-title">
          <Link
            className="project-case-link"
            id={`project-${p.id}`}
            to={`/work/${p.id}`}
            state={{ sheet: true, fromTab }}
            preventScrollReset
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              navigate(`/work/${p.id}`, {
                state: { sheet: true, fromTab, returnScrollY: window.scrollY, returnProjectId: p.id },
                preventScrollReset: true,
              });
            }}
            aria-label={`View ${p.title} case study`}
          >
            {p.title}
          </Link>
          <ArrowUpRight className="card-arrow" size={19} />
        </h3>

        <p className="project-description">{p.description}</p>

        {p.caseStudy?.metrics && (
          <ul className="project-proof" aria-label="Verified project figures">
            {p.caseStudy.metrics.slice(0, 2).map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        )}

        <div className="project-footer">
          <div className="project-tags">
            {p.tools.slice(0, 4).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {p.workflowDiagram && <span className="case-badge">View workflow diagram</span>}
          {p.caseStudy && <span className="case-badge">Full case study</span>}
        </div>
        {p.liveLink && (
          <a className="project-live-link" href={p.liveLink} target="_blank" rel="noreferrer" aria-label={`Visit ${p.title} website`}>
            Visit website <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function WorkSection() {
  const [filter, setFilter] = useState('All work');
  const ordered = [...projects].sort((a, b) => workRank(a) - workRank(b) || a.number.localeCompare(b.number));
  const shown = ordered.filter((p) => filter === 'All work' || p.category === filter);
  const isAllWork = filter === 'All work';

  return (
    <section id="work" className="editorial-section work-section" aria-labelledby="work-heading">
      <div className="wrap">
        <header className="section-header-split">
          <div>
            <p className="section-kicker">02 — Selected work</p>
            <h2 id="work-heading">Systems made for real operations.</h2>
          </div>
        </header>

        <div className="work-toolbar">
          <div className="work-filters" role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f}
              </button>
            ))}
          </div>
          <span className="work-count" aria-live="polite">
            {String(shown.length).padStart(2, '0')} {shown.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        <div className="editorial-work-grid">
          {shown.map((p, idx) => (
            <ProjectCard key={p.id} project={p} spanClass={getCardSpanClass(idx, shown.length, isAllWork)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseStudy({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const returnState = useRef(location.state);

  const close = () => {
    if (location.state?.sheet) {
      restoreWorkPositionOnBack = true;
      restoreWorkFocusTarget =
        typeof location.state.returnProjectId === 'string' ? `project-${location.state.returnProjectId}` : null;
      navigate(-1);
    } else {
      navigate('/#work', { replace: true, preventScrollReset: true });
    }
  };

  useEffect(() => {
    const el = dialog.current;
    const previous = document.activeElement as HTMLElement | null;
    const returnLocationState = returnState.current;
    el?.showModal();
    const oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      el?.close();
      document.documentElement.style.overflow = oldOverflow;
      if (returnLocationState?.sheet && typeof returnLocationState.returnScrollY === 'number') {
        const scrollY = returnLocationState.returnScrollY;
        const projectId = returnLocationState.returnProjectId;
        const opener = typeof projectId === 'string' ? document.getElementById(`project-${projectId}`) : null;
        if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
        requestAnimationFrame(() => {
          window.scrollTo({ top: scrollY, behavior: 'instant' });
        });
      } else {
        previous?.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="case-dialog"
      aria-labelledby="case-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="case-topbar">
        <span className="case-kicker">
          Case study {project.number} · {project.category}
        </span>
        <button type="button" className="icon-button" onClick={close} aria-label="Close case study" autoFocus>
          <X size={22} />
        </button>
      </div>

      <article className="case-body">
        <p className="case-classification">
          {project.classification} · {project.eyebrow}
        </p>
        <h2 id="case-title">{project.title}</h2>
        <p className="case-intro">{project.description}</p>

        {/* Without a written case study the diagram is the whole page; with one, CaseDetails shows both. */}
        {project.workflowDiagram && !project.caseStudy ? (
          <>
            <div className="workflow-summary-actions">
              <div className="project-tags" role="group" aria-label="Technologies used">
                {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
              </div>
              {project.liveLink && (
                <a className="button button-primary" href={project.liveLink} target="_blank" rel="noreferrer">
                  Visit website <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
            <WorkflowViewer key={project.id} diagram={project.workflowDiagram} />
          </>
        ) : <CaseDetails project={project} />}
      </article>
    </dialog>
  );
}

function CaseDetails({ project }: { project: Project }) {
  const c = project.caseStudy;
  const sections = [
    { title: 'Overview', text: c?.intro ?? project.description },
    ...(c
      ? [
          { title: 'The challenge', text: c.problem },
          { title: 'My role', text: c.role },
        ]
      : []),
  ];

  return (
    <>
        {project.screens ? (
          <ScreenGallery title={project.title} screens={project.screens} />
        ) : project.workflowDiagram ? (
          <>
            {project.imageLabel && <p className="case-tagline">{project.imageLabel}</p>}
            {project.diagramSet
              ? <WorkflowSet key={project.id} items={project.diagramSet} prompt={project.rawPrompt} />
              : <WorkflowViewer key={project.id} diagram={project.workflowDiagram} />}
          </>
        ) : (
          <ProjectVisual project={project} />
        )}

        {sections.map((s, i) => (
          <section className="case-section" key={s.title}>
            <h3>
              <span>0{i + 1}</span>
              {s.title}
            </h3>
            <p>{s.text}</p>
          </section>
        ))}

        {c && (
          <>
            <section className="case-section">
              <h3>
                <span>04</span>System architecture
              </h3>
              <ol className="case-flow">
                {c.workflow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
            <section className="case-section">
              <h3>
                <span>05</span>Implementation highlights
              </h3>
              <ul className="case-list">
                {c.implementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="case-section">
              <h3>
                <span>06</span>Challenges &amp; decisions
              </h3>
              <p>{c.challenges}</p>
            </section>
            <section className="case-section">
              <h3>
                <span>07</span>Documented outcome
              </h3>
              <p>{c.outcome}</p>
              {c.metrics && (
                <ul className="case-metrics">
                  {c.metrics.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}

        {project.groupedProjects && (
          <section className="case-section">
            <h3>Workflow implementations</h3>
            {project.groupedProjects.map((p) => (
              <div className="grouped-project" key={p.title}>
                <h4>{p.title}</h4>
                <p>{p.copy}</p>
              </div>
            ))}
          </section>
        )}

        {!c && (
          <section className="case-section">
            <h3>
              <span>02</span>Project scope
            </h3>
            <p>{project.detail}</p>
          </section>
        )}

        <section className="case-section">
          <h3>Technologies used</h3>
          <div className="project-tags">
            {project.tools.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </section>

        {project.liveLink && (
          <a className="button button-primary case-live-btn" href={project.liveLink} target="_blank" rel="noreferrer">
            <span>Visit live system</span>
            <ArrowUpRight size={18} />
          </a>
        )}

        <div className="case-end">
          <div>
            <strong>Working through a similar bottleneck?</strong>
            <p>Send a short note about the tools and workflow you want to connect.</p>
          </div>
          <a className="button button-secondary" href={emailHref}>
            <span>Email Paul</span>
            <ArrowUpRight size={17} />
          </a>
        </div>
    </>
  );
}

export function Portfolio({ notFound = false }: { notFound?: boolean }) {
  const { chapter } = useParams();
  const location = useLocation();
  const project = projects.find((p) => p.id === chapter);
  const missing = notFound || (!!chapter && !project);

  const rawHash = location.hash.replace(/^#/, '');
  const validTabs = ['home', 'work', 'services', 'stack', 'about', 'contact'];
  const stateFromTab =
    typeof location.state === 'object' &&
    location.state !== null &&
    'fromTab' in location.state &&
    typeof (location.state as { fromTab?: unknown }).fromTab === 'string'
      ? (location.state as { fromTab: string }).fromTab
      : null;

  const activeTab = chapter
    ? stateFromTab && validTabs.includes(stateFromTab)
      ? stateFromTab
      : 'work'
    : validTabs.includes(rawHash)
      ? rawHash
      : 'home';

  useEffect(() => {
    if (chapter || missing) return;
    if (restoreWorkPositionOnBack) {
      restoreWorkPositionOnBack = false;
      const focusTarget = restoreWorkFocusTarget;
      restoreWorkFocusTarget = null;
      if (focusTarget) {
        requestAnimationFrame(() => document.getElementById(focusTarget)?.focus({ preventScroll: true }));
      }
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab, chapter, missing]);

  const tabTitles: Record<string, string> = {
    home: `${profile.name} | AI Automation & Full Stack Development`,
    work: `Selected Work | ${profile.name}`,
    services: `Services | ${profile.name}`,
    stack: `Tech Stack | ${profile.name}`,
    about: `About | ${profile.name}`,
    contact: `Contact | ${profile.name}`,
  };

  const title = missing
    ? `Page not found | ${profile.name}`
    : project
      ? `${project.title} | ${profile.name}`
      : (tabTitles[activeTab] ?? tabTitles.home);

  return (
    <div className="portfolio">
      <title>{title}</title>
      <meta name="description" content={project?.description ?? profile.description} />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <ProfileSideNav activeSection={activeTab} />

      <main id="main" tabIndex={-1}>
        {missing ? (
          <section className="not-found wrap">
            <p className="section-kicker">404 — Page not found</p>
            <h1>This page isn’t here.</h1>
            <p>The case study or section may have moved. Head back to the main portfolio to browse all systems.</p>
            <Link className="button button-primary" to="/#home">
              <span>Back to the portfolio</span>
              <ArrowRight size={18} />
            </Link>
          </section>
        ) : (
          <>
            {activeTab === 'home' && <HomeTabView />}

            {activeTab === 'work' && <WorkSection />}

            {activeTab === 'services' && (
              <section id="services" className="editorial-section tab-section wrap" aria-labelledby="services-heading">
                <header className="section-header-split">
                  <div>
                    <p className="section-kicker">02 / How I can help</p>
                    <h2 id="services-heading">Less friction. More flow.</h2>
                  </div>
                  <p className="section-lead">
                    From one disconnected process to the application your operation runs on.
                  </p>
                </header>

                <div className="services-intro-banner">
                  <div>
                    <p className="section-kicker">The work, organized</p>
                    <h3>From the first conversation to the system that runs it.</h3>
                  </div>
                  <p>
                    Choose the kind of system you need. Each service connects strategy, implementation, and the tools your
                    team already uses.
                  </p>
                </div>

                <div className="services-grid">
                  {services.map((s, i) => {
                    const Icon = iconMap[s.icon as keyof typeof iconMap];
                    return (
                      <article className="service-card" key={s.title}>
                        <div className="service-card-top">
                          <span className="service-icon">
                            <Icon size={22} weight="regular" />
                          </span>
                          <span className="service-index">0{i + 1} / 06</span>
                        </div>
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                        <p className="service-tools">{s.tools}</p>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {activeTab === 'stack' && (
              <section id="stack" className="editorial-section tab-section wrap" aria-labelledby="stack-heading">
                <header className="section-header-split">
                  <div>
                    <p className="section-kicker">03 / The toolkit</p>
                    <h2 id="stack-heading">The right tools for the system.</h2>
                  </div>
                  <p className="section-lead">
                    Chosen for the problem, the team, and what needs to keep working.
                  </p>
                </header>

                <div className="stack-ledger">
                  {stack.map((group, i) => (
                    <div className="stack-row" key={group.name}>
                      <h3>
                        <span>0{i + 1}</span>
                        {group.name}
                      </h3>
                      <ul>
                        {group.tools.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <p className="stack-note">
                  AI development assistants support my build process; application engineering, validation, and QA remain
                  part of the work.
                </p>
              </section>
            )}

            {activeTab === 'about' && (
              <section id="about" className="editorial-section tab-section wrap" aria-labelledby="about-heading">
                <header className="section-header-split">
                  <div>
                    <p className="section-kicker">04 / A little about me</p>
                    <h2 id="about-heading">Close to the code. Closer to the operation.</h2>
                  </div>
                </header>

                <div className="about-grid">
                  <div className="about-portrait-frame">
                    <img
                      src="/images/paul/profile-avatar.webp"
                      alt="Paul Benjie Bongaos, developer based in Bohol"
                      width="1023"
                      height="1537"
                      loading="lazy"
                    />
                  </div>

                  <div className="about-narrative">
                    <p className="about-lead">
                      I’m Paul, a developer based in Bohol, Philippines, working with teams building automation-heavy
                      business software.
                    </p>
                    <p>
                      My work sits between full stack development, automation, backend systems, and data operations. I help
                      turn disconnected tools and repetitive manual work into clearer end-to-end workflows.
                    </p>
                    <p className="about-second-p">
                      That can mean improving a shared operations platform, building a CRM workflow, or making an offline
                      capture tool reliable on a phone. The starting point is always how the system will be used.
                    </p>

                    <div className="principles-list">
                      {principles.map((p, i) => (
                        <div className="principle-item" key={p.title}>
                          <span className="principle-num">0{i + 1}</span>
                          <div>
                            <h3>{p.title}</h3>
                            <p>{p.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeTab === 'contact' && (
              <section id="contact" className="editorial-section tab-section wrap" aria-labelledby="contact-heading">
                <div className="editorial-contact-card">
                  <div className="editorial-contact-grid">
                    <div className="editorial-contact-main">
                      <p className="section-kicker">05 / Let’s build something useful</p>
                      <h2 id="contact-heading">
                        Your next system,
                        <br />
                        <em>better connected.</em>
                      </h2>
                      <p className="editorial-contact-lead">
                        Tell me what’s slowing your team down. Let’s find a practical way forward.
                      </p>
                    </div>

                    <InquiryForm />

                    <div className="editorial-contact-channels" aria-label="Direct contact details">
                      <a className="contact-channel-item" href={`mailto:${profile.email}`}>
                        <span className="contact-channel-icon">
                          <EnvelopeSimple size={20} />
                        </span>
                        <span className="contact-channel-body">
                          <small>Email</small>
                          <strong>{profile.email}</strong>
                        </span>
                        <ArrowUpRight className="contact-channel-arrow" size={17} />
                      </a>

                      <a className="contact-channel-item" href="tel:+639944714053">
                        <span className="contact-channel-icon">
                          <Phone size={20} />
                        </span>
                        <span className="contact-channel-body">
                          <small>Phone</small>
                          <strong>{profile.phone}</strong>
                        </span>
                        <ArrowUpRight className="contact-channel-arrow" size={17} />
                      </a>

                      <div className="contact-channel-item is-static">
                        <span className="contact-channel-icon">
                          <MapPin size={20} />
                        </span>
                        <span className="contact-channel-body">
                          <small>Location</small>
                          <strong>{profile.location}</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-left">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span className="footer-sep" aria-hidden="true">·</span>
            <span>Product names and logos are trademarks of their owners.</span>
          </div>
          <button
            type="button"
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top ↑
          </button>
        </div>
      </footer>

      {project && <CaseStudy key={project.id} project={project} />}
    </div>
  );
}
