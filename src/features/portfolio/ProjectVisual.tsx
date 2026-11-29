import type { Project } from '@/content/portfolio';

/**
 * Renders real product screenshots in a clean browser/canvas frame, or
 * a tailored, domain-authentic HTML mini-UI fragment for each system.
 * Follows Taste Skill rules: no apology/sample captions under visuals.
 */
export function ProjectVisual({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="project-visual screenshot-visual">
        <div className="browser-crop">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
            <small>{project.imageLabel ?? project.title}</small>
          </div>
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            width="1892"
            height="867"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual ui-fragment-visual" aria-hidden="true">
      {renderFragment(project)}
    </div>
  );
}

function renderFragment(p: Project) {
  switch (p.id) {
    case 'wealthtrack':
      return (
        <div className="frag-logo">
          <img src="/images/projects/wealthtrack-logo.svg" alt="" width="256" height="256" />
        </div>
      );

    case 'apex-premium-roofing':
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>GoHighLevel · 10-Stage Pipeline</span>
            <span className="frag-pill is-accent">Instant route</span>
          </div>
          <div className="frag-lanes">
            <div className="frag-lane">
              <small>01 · Intake</small>
              <strong>Web Lead</strong>
              <span>Region matched</span>
            </div>
            <div className="frag-lane is-highlight">
              <small>04 · Estimate</small>
              <strong>Quote Sent</strong>
              <span>SMS + follow-up</span>
            </div>
            <div className="frag-lane">
              <small>10 · Closeout</small>
              <strong>Warranty</strong>
              <span>Scheduled</span>
            </div>
          </div>
        </div>
      );

    case 'waterworks-management':
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>Calape LGU · Waterworks Billing</span>
            <span className="frag-pill">6,000+ consumers</span>
          </div>
          <div className="frag-ledger">
            <div className="frag-ledger-row is-header">
              <span>Account</span>
              <span>Reading</span>
              <span>Status</span>
            </div>
            <div className="frag-ledger-row">
              <span>Zone 02 · #1048</span>
              <span>24 m³</span>
              <b className="is-accent">Billed</b>
            </div>
            <div className="frag-ledger-row">
              <span>Zone 04 · #2190</span>
              <span>19 m³</span>
              <b className="is-accent">Verified</b>
            </div>
            <div className="frag-ledger-row">
              <span>Zone 01 · #0832</span>
              <span>31 m³</span>
              <b>Posted</b>
            </div>
          </div>
        </div>
      );

    case 'sparky-electrical':
    case 'emergency-plumber-au': {
      const isPlumber = p.id === 'emergency-plumber-au';
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>{isPlumber ? 'Dual-Path Triage' : 'Lead Dispatch'}</span>
            <span className="frag-pill is-urgent">{isPlumber ? 'Urgent path' : 'Slack + SMS'}</span>
          </div>
          <div className="frag-feed">
            <div className="frag-event">
              <span className="frag-dot is-urgent" />
              <div>
                <strong>{isPlumber ? 'Urgency check: Burst pipe' : 'Incoming electrical inquiry'}</strong>
                <small>{isPlumber ? 'Separated from routine quotes' : 'Opportunity created in GHL'}</small>
              </div>
            </div>
            <div className="frag-event">
              <span className="frag-dot is-accent" />
              <div>
                <strong>{isPlumber ? 'Escalated to on-call staff' : 'SMS reply + Slack team alert'}</strong>
                <small>Webhook dispatched · CRM updated</small>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'portfolio-contact-flow':
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>n8n · Single-Trigger Fanout</span>
            <span className="frag-pill">3 channels</span>
          </div>
          <div className="frag-fanout">
            <div className="frag-trigger">Inquiry Webhook</div>
            <div className="frag-branches">
              <span>Airtable log</span>
              <span>Gmail reply</span>
              <span>Telegram alert</span>
            </div>
          </div>
        </div>
      );

    case 'hr-management-system':
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>LGU Personnel &amp; Attendance</span>
            <span className="frag-pill">Role-based</span>
          </div>
          <div className="frag-ledger">
            <div className="frag-ledger-row is-header">
              <span>Department</span>
              <span>Records</span>
              <span>Access</span>
            </div>
            <div className="frag-ledger-row">
              <span>Municipal Admin</span>
              <span>Synced</span>
              <b className="is-accent">HR Lead</b>
            </div>
            <div className="frag-ledger-row">
              <span>Field Operations</span>
              <span>Attendance</span>
              <b>Supervisor</b>
            </div>
            <div className="frag-ledger-row">
              <span>Treasury &amp; Records</span>
              <span>Verified</span>
              <b>Department</b>
            </div>
          </div>
        </div>
      );

    case 'supplier-catalog-shipping':
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>Catalog &amp; Shipping Reconciliation</span>
            <span className="frag-pill is-accent">4,064 items</span>
          </div>
          <div className="frag-ledger">
            <div className="frag-ledger-row">
              <span>Product occurrences</span>
              <span>4,064</span>
              <b>Normalized</b>
            </div>
            <div className="frag-ledger-row">
              <span>Image mappings</span>
              <span>4,171</span>
              <b className="is-accent">Matched</b>
            </div>
            <div className="frag-ledger-row">
              <span>Supplier assignments</span>
              <span>2,821</span>
              <b className="is-accent">Resolved</b>
            </div>
          </div>
        </div>
      );

    case 'multi-business-operations':
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>Shared Operations &amp; AI Calling</span>
            <span className="frag-pill">Multi-unit</span>
          </div>
          <div className="frag-feed">
            <div className="frag-event">
              <span className="frag-dot is-accent" />
              <div>
                <strong>Lead ingested &amp; deduplicated</strong>
                <small>Routed by business unit permissions</small>
              </div>
            </div>
            <div className="frag-event">
              <span className="frag-dot" />
              <div>
                <strong>Bland AI + Twilio transcript logged</strong>
                <small>Queued for human operational review</small>
              </div>
            </div>
          </div>
        </div>
      );

    case 'mobile-product-capture':
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>Offline Capture → Cloud Sync</span>
            <span className="frag-pill is-accent">IndexedDB + RLS</span>
          </div>
          <div className="frag-lanes">
            <div className="frag-lane">
              <small>Local</small>
              <strong>IndexedDB</strong>
              <span>Offline safe</span>
            </div>
            <div className="frag-lane is-highlight">
              <small>Upload</small>
              <strong>Supabase</strong>
              <span>Private RLS</span>
            </div>
            <div className="frag-lane">
              <small>Verify</small>
              <strong>Cleanup</strong>
              <span>Ref retained</span>
            </div>
          </div>
        </div>
      );

    case 'public-records-pipeline':
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>Parcel &amp; Claimant Reconciliation</span>
            <span className="frag-pill">Compliance gate</span>
          </div>
          <div className="frag-ledger is-status-only">
            <div className="frag-ledger-row">
              <span>APN parcel hits</span>
              <span>Audited</span>
            </div>
            <div className="frag-ledger-row">
              <span>Owner-only mismatches</span>
              <span>Held back</span>
            </div>
            <div className="frag-ledger-row">
              <span>Verified current claimants</span>
              <span>CRM ready</span>
            </div>
          </div>
        </div>
      );

    default: {
      const steps = p.visualSteps ?? ['Input', 'Process', 'Review', 'Output'];
      return (
        <div className="frag-window">
          <div className="frag-head">
            <span>{p.eyebrow}</span>
            <span className="frag-pill">{p.category}</span>
          </div>
          <div className="frag-lanes">
            {steps.slice(0, 3).map((step, i) => (
              <div key={step} className={`frag-lane ${i === 1 ? 'is-highlight' : ''}`}>
                <small>0{i + 1}</small>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }
}
