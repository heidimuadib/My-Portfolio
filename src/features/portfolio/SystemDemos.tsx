import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, CheckCircle, WarningCircle, WifiHigh, WifiSlash, Play, ArrowsClockwise } from '@phosphor-icons/react';

type DemoTab = 'triage' | 'catalog' | 'sync';

const triageScenarios = [
  {
    id: 'emergency-leak',
    label: 'After-hours burst pipe',
    source: 'Web form · 21:40 AEST',
    urgency: 'Emergency',
    urgent: true,
    pipeline: 'Emergency Triage → Immediate Dispatch',
    sms: 'Hi Sam, we flagged your burst pipe as urgent. A plumber is being dispatched and should arrive within 60 minutes.',
    alertChannel: 'Internal alert · On-call plumber',
    alertMsg: 'URGENT LEAD · Burst pipe · Priority: HIGH · On-call plumber notified.',
    projectSlug: 'emergency-plumber-au',
    projectName: 'Emergency Plumber AU',
  },
  {
    id: 'roof-quote',
    label: 'Regional roof replacement',
    source: 'Quote form · Sydney',
    urgency: 'Standard',
    urgent: false,
    pipeline: '10-Stage Pipeline → Stage 02: Regional Rep Assigned',
    sms: 'Thanks Jordan — your roof inspection request is routed to our North Region estimator.',
    alertChannel: 'Internal alert · Sales estimator',
    alertMsg: 'NEW QUOTE · Tile-to-metal re-roof · Assigned: North estimator · Follow-up sequence armed.',
    projectSlug: 'apex-premium-roofing',
    projectName: 'Apex Premium Roofing',
  },
  {
    id: 'switchboard',
    label: 'Switchboard fault',
    source: 'Service intake · Commercial',
    urgency: 'High priority',
    urgent: true,
    pipeline: 'Lead Capture → Priority Opportunity + Team Alert',
    sms: 'Hi Alex — your commercial switchboard fault is logged. A licensed electrician will call shortly.',
    alertChannel: 'Internal alert · Electrical ops',
    alertMsg: 'PRIORITY FAULT · Commercial switchboard · Opportunity created in GoHighLevel · Team notified.',
    projectSlug: 'sparky-electrical',
    projectName: 'Sparky Electrical',
  },
] as const;

type CatalogItem = {
  sku: string;
  product: string;
  supplier: string;
  images: number;
  shippingRule: string;
  flag: string | null;
};

const initialCatalogRows: CatalogItem[] = [
  {
    sku: 'EVT-4012',
    product: 'Modular Timber Stage Deck (2×1m)',
    supplier: 'Supplier A · Verified',
    images: 4,
    shippingRule: 'NSW / VIC / QLD table',
    flag: null,
  },
  {
    sku: 'EVT-4089',
    product: 'Heavy-Duty Marquee Frame 6×12m',
    supplier: 'Ambiguous duplicate (2 feeds)',
    images: 3,
    shippingRule: 'WA regional freight missing',
    flag: 'Hold: duplicate variant + quote fallback required',
  },
  {
    sku: 'EVT-4104',
    product: 'Acoustic Foldback Wedge Pair',
    supplier: 'Supplier C · Verified',
    images: 2,
    shippingRule: 'All-state parcel rate',
    flag: null,
  },
  {
    sku: 'EVT-4190',
    product: 'Outdoor Festoon String 50m IP65',
    supplier: 'Supplier B · Verified',
    images: 5,
    shippingRule: 'Standard tier confirmed',
    flag: null,
  },
  {
    sku: 'EVT-4227',
    product: 'Ballast Weight Block 250kg Pallet',
    supplier: 'Supplier A · Pending rate',
    images: 2,
    shippingRule: 'Pallet freight unconfirmed',
    flag: 'Hold: manual shipping confirmation required',
  },
];

type SyncRecord = {
  id: string;
  name: string;
  size: string;
  state: 'staged' | 'synced';
};

export function SystemDemos() {
  const [activeDemo, setActiveDemo] = useState<DemoTab>('triage');

  // Demo 1 state: Lead Triage
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [triageStep, setTriageStep] = useState(4);
  const scenario = triageScenarios[scenarioIndex] ?? triageScenarios[0];

  // Demo 2 state: Catalog Reconciliation
  const [catalogFilter, setCatalogFilter] = useState<'all' | 'review' | 'ready'>('all');
  const [approvedSkus, setApprovedSkus] = useState<string[]>([]);
  const [selectedSku, setSelectedSku] = useState<string>('EVT-4089');

  // Demo 3 state: Offline Mobile Capture
  const [isOnline, setIsOnline] = useState(false);
  const [syncItems, setSyncItems] = useState<SyncRecord[]>([
    { id: 'CAP-101', name: 'Wholesale Carton #101 (3 photos)', size: '14.2 MB raw → 4 KB local ref', state: 'synced' },
    { id: 'CAP-102', name: 'Ceramic Planter Set #102 (4 photos)', size: '18.6 MB staged in IndexedDB', state: 'staged' },
    { id: 'CAP-103', name: 'Brass Pendant #103 (2 photos)', size: '9.1 MB staged in IndexedDB', state: 'staged' },
  ]);

  const visibleCatalogRows = initialCatalogRows.filter((row) => {
    const isResolved = !row.flag || approvedSkus.includes(row.sku);
    if (catalogFilter === 'review') return !isResolved;
    if (catalogFilter === 'ready') return isResolved;
    return true;
  });

  const inspectedRow = initialCatalogRows.find((r) => r.sku === selectedSku) ?? initialCatalogRows[1]!;
  const isInspectedResolved = !inspectedRow.flag || approvedSkus.includes(inspectedRow.sku);

  const toggleApproveSku = (sku: string) => {
    setApprovedSkus((prev) => (prev.includes(sku) ? prev.filter((item) => item !== sku) : [...prev, sku]));
  };

  const addOfflineCapture = () => {
    const nextNum = 101 + syncItems.length;
    const newItem: SyncRecord = {
      id: `CAP-${nextNum}`,
      name: `Warehouse SKU #${nextNum} (3 photos)`,
      size: isOnline ? '12.4 MB → Verified in Supabase RLS' : '12.4 MB staged in IndexedDB',
      state: isOnline ? 'synced' : 'staged',
    };
    setSyncItems((prev) => [newItem, ...prev.slice(0, 4)]);
  };

  const syncStagedToCloud = () => {
    setIsOnline(true);
    setSyncItems((prev) =>
      prev.map((item) =>
        item.state === 'staged'
          ? {
              ...item,
              state: 'synced',
              size: item.size.replace('staged in IndexedDB', 'raw → 4 KB local ref (Cloud verified)'),
            }
          : item,
      ),
    );
  };

  const stagedCount = syncItems.filter((item) => item.state === 'staged').length;

  return (
    <section id="demos" className="editorial-section demos-section" aria-labelledby="demos-heading">
      <div className="section-header-row">
        <div>
          <p className="section-kicker">01 — Interactive product demonstrations</p>
          <h2 id="demos-heading">
            Inspect how the workflows behave.{' '}
            <span className="muted-runon">Click a scenario to test routing, data review, and offline sync.</span>
          </h2>
        </div>
      </div>

      <div className="workbench-frame" data-visual="workbench">
        <div className="workbench-topbar">
          <div className="workbench-tabs" role="tablist" aria-label="System demonstrations">
            <button
              type="button"
              role="tab"
              id="tab-triage"
              aria-selected={activeDemo === 'triage'}
              aria-controls="panel-triage"
              className={`workbench-tab ${activeDemo === 'triage' ? 'is-active' : ''}`}
              onClick={() => setActiveDemo('triage')}
            >
              <img src="/images/tools/gohighlevel.png" alt="" width="16" height="16" />
              <span>Lead triage &amp; dispatch</span>
            </button>
            <button
              type="button"
              role="tab"
              id="tab-catalog"
              aria-selected={activeDemo === 'catalog'}
              aria-controls="panel-catalog"
              className={`workbench-tab ${activeDemo === 'catalog' ? 'is-active' : ''}`}
              onClick={() => setActiveDemo('catalog')}
            >
              <img src="/images/tools/postgresql.svg" alt="" width="16" height="16" />
              <span>Catalog reconciliation</span>
            </button>
            <button
              type="button"
              role="tab"
              id="tab-sync"
              aria-selected={activeDemo === 'sync'}
              aria-controls="panel-sync"
              className={`workbench-tab ${activeDemo === 'sync' ? 'is-active' : ''}`}
              onClick={() => setActiveDemo('sync')}
            >
              <img src="/images/tools/supabase.svg" alt="" width="16" height="16" />
              <span>Offline capture &amp; sync</span>
            </button>
          </div>
          <div className="workbench-meta">
            <span className="workbench-status-dot" aria-hidden="true" />
            <span>Interactive simulation from shipped architectures</span>
          </div>
        </div>

        {activeDemo === 'triage' && (
          <div role="tabpanel" id="panel-triage" aria-labelledby="tab-triage" className="workbench-body workbench-split">
            <div className="workbench-pane workbench-controls">
              <div className="pane-header">
                <span className="pane-label">Incoming webhook payload</span>
                <span className="pane-code">POST /webhooks/lead-intake</span>
              </div>

              <div className="scenario-list" role="group" aria-label="Choose an incoming inquiry">
                {triageScenarios.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`scenario-choice ${scenarioIndex === idx ? 'is-selected' : ''}`}
                    onClick={() => {
                      setScenarioIndex(idx);
                      setTriageStep(4);
                    }}
                  >
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.source}</span>
                    </div>
                    <span className={`demo-badge ${item.urgent ? 'is-urgent' : 'is-ok'}`}>{item.urgency}</span>
                  </button>
                ))}
              </div>

              <div className="step-scrubber">
                <div className="step-scrubber-top">
                  <span className="pane-label">Execution trace ({triageStep} of 4 steps)</span>
                  <button
                    type="button"
                    className="mini-action-btn"
                    onClick={() => setTriageStep((prev) => (prev >= 4 ? 1 : prev + 1))}
                  >
                    <Play size={13} weight="fill" />
                    <span>{triageStep >= 4 ? 'Replay step-by-step' : 'Next step'}</span>
                  </button>
                </div>
                <ol className="trace-steps">
                  {['Capture webhook', 'Evaluate urgency rule', 'Update GoHighLevel CRM', 'Send SMS & internal alert'].map(
                    (label, idx) => {
                      const stepNum = idx + 1;
                      const active = stepNum <= triageStep;
                      return (
                        <li key={label} className={active ? 'is-done' : ''}>
                          <button type="button" onClick={() => setTriageStep(stepNum)}>
                            <span className="trace-index">0{stepNum}</span>
                            <span>{label}</span>
                          </button>
                        </li>
                      );
                    },
                  )}
                </ol>
              </div>
            </div>

            <div className="workbench-pane workbench-output">
              <div className="pane-header">
                <span className="pane-label">Downstream system state</span>
                <Link className="inline-case-link" to={`/work/${scenario.projectSlug}`} state={{ sheet: true, fromTab: 'home' }}>
                  Read {scenario.projectName} case study <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className="output-stack">
                <div className={`output-card ${triageStep >= 2 ? 'is-live' : 'is-muted'}`}>
                  <div className="output-card-head">
                    <span>01 · Urgency &amp; routing decision</span>
                    <span className={`demo-badge ${scenario.urgent ? 'is-urgent' : 'is-ok'}`}>{scenario.urgency}</span>
                  </div>
                  <p className="output-primary">{scenario.pipeline}</p>
                </div>

                <div className={`output-card ${triageStep >= 3 ? 'is-live' : 'is-muted'}`}>
                  <div className="output-card-head">
                    <span>02 · Customer SMS acknowledgement</span>
                    <span className="pane-code">Twilio / GHL SMS</span>
                  </div>
                  <p className="output-message">“{scenario.sms}”</p>
                </div>

                <div className={`output-card ${triageStep >= 4 ? 'is-live' : 'is-muted'}`}>
                  <div className="output-card-head">
                    <span>03 · Team notification</span>
                    <span className="pane-code">{scenario.alertChannel}</span>
                  </div>
                  <p className="output-mono">{scenario.alertMsg}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeDemo === 'catalog' && (
          <div role="tabpanel" id="panel-catalog" aria-labelledby="tab-catalog" className="workbench-body workbench-split">
            <div className="workbench-pane workbench-table-pane">
              <div className="pane-header">
                <div className="filter-pills" role="group" aria-label="Filter catalog records">
                  <button
                    type="button"
                    className={catalogFilter === 'all' ? 'is-selected' : ''}
                    onClick={() => setCatalogFilter('all')}
                  >
                    All rows (5)
                  </button>
                  <button
                    type="button"
                    className={catalogFilter === 'review' ? 'is-selected' : ''}
                    onClick={() => setCatalogFilter('review')}
                  >
                    Needs review ({initialCatalogRows.filter((r) => r.flag && !approvedSkus.includes(r.sku)).length})
                  </button>
                  <button
                    type="button"
                    className={catalogFilter === 'ready' ? 'is-selected' : ''}
                    onClick={() => setCatalogFilter('ready')}
                  >
                    Production ready ({initialCatalogRows.filter((r) => !r.flag || approvedSkus.includes(r.sku)).length})
                  </button>
                </div>
                <span className="pane-code">4,064 occurrences → 2,821 assigned</span>
              </div>

              <div className="demo-table" role="region" aria-label="Sample reconciliation queue">
                {visibleCatalogRows.map((row) => {
                  const resolved = !row.flag || approvedSkus.includes(row.sku);
                  return (
                    <button
                      key={row.sku}
                      type="button"
                      className={`demo-row ${selectedSku === row.sku ? 'is-selected' : ''}`}
                      onClick={() => setSelectedSku(row.sku)}
                    >
                      <span className="demo-sku">{row.sku}</span>
                      <span className="demo-product">
                        <strong>{row.product}</strong>
                        <small>{row.supplier}</small>
                      </span>
                      <span className={`demo-badge ${resolved ? 'is-ok' : 'is-warn'}`}>
                        {resolved ? 'Verified' : 'Needs review'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="workbench-pane workbench-output">
              <div className="pane-header">
                <span className="pane-label">Record inspector · {inspectedRow.sku}</span>
                <Link className="inline-case-link" to="/work/supplier-catalog-shipping" state={{ sheet: true, fromTab: 'home' }}>
                  Read Supplier Catalog case study <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className="inspector-card">
                <h3>{inspectedRow.product}</h3>
                <dl className="inspector-dl">
                  <div>
                    <dt>Supplier attribution</dt>
                    <dd>{inspectedRow.supplier}</dd>
                  </div>
                  <div>
                    <dt>Mapped media</dt>
                    <dd>{inspectedRow.images} verified images (from 4,171 total)</dd>
                  </div>
                  <div>
                    <dt>State shipping rule</dt>
                    <dd>{inspectedRow.shippingRule}</dd>
                  </div>
                  <div>
                    <dt>Gate status</dt>
                    <dd>
                      {isInspectedResolved ? (
                        <span className="inline-status is-ok">
                          <CheckCircle size={16} weight="fill" /> Cleared for Shopify production sync
                        </span>
                      ) : (
                        <span className="inline-status is-warn">
                          <WarningCircle size={16} weight="fill" /> {inspectedRow.flag}
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>

                {inspectedRow.flag && (
                  <button
                    type="button"
                    className="button button-secondary inspector-btn"
                    onClick={() => toggleApproveSku(inspectedRow.sku)}
                  >
                    {approvedSkus.includes(inspectedRow.sku)
                      ? 'Return record to review queue'
                      : 'Approve with quote-fallback shipping'}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {activeDemo === 'sync' && (
          <div role="tabpanel" id="panel-sync" aria-labelledby="tab-sync" className="workbench-body workbench-split">
            <div className="workbench-pane workbench-controls">
              <div className="pane-header">
                <span className="pane-label">Warehouse mobile device state</span>
                <button
                  type="button"
                  className={`demo-badge network-toggle ${isOnline ? 'is-ok' : 'is-warn'}`}
                  onClick={() => setIsOnline((prev) => !prev)}
                >
                  {isOnline ? <WifiHigh size={14} /> : <WifiSlash size={14} />}
                  <span>{isOnline ? 'Connection: Online' : 'Connection: Offline'}</span>
                </button>
              </div>

              <p className="pane-explainer">
                High-volume product capture crashed mobile browsers when full images lived in browser storage. Captures
                now stage in IndexedDB offline, then verify against private Supabase Storage with row-level security
                before local cleanup.
              </p>

              <div className="sync-actions">
                <button type="button" className="button button-secondary" onClick={addOfflineCapture}>
                  Capture product batch
                </button>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={syncStagedToCloud}
                  disabled={stagedCount === 0}
                >
                  <ArrowsClockwise size={16} />
                  <span>{stagedCount > 0 ? `Sync ${stagedCount} staged to cloud` : 'All batches synced'}</span>
                </button>
              </div>
            </div>

            <div className="workbench-pane workbench-output">
              <div className="pane-header">
                <span className="pane-label">IndexedDB &amp; Supabase RLS queue</span>
                <Link className="inline-case-link" to="/work/mobile-product-capture" state={{ sheet: true, fromTab: 'home' }}>
                  Read Mobile Capture case study <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className="output-stack">
                {syncItems.map((item) => (
                  <div key={item.id} className="output-card is-live">
                    <div className="output-card-head">
                      <span className="pane-code">{item.id}</span>
                      <span className={`demo-badge ${item.state === 'synced' ? 'is-ok' : 'is-warn'}`}>
                        {item.state === 'synced' ? 'Cloud verified · Cleaned locally' : 'Staged offline (IndexedDB)'}
                      </span>
                    </div>
                    <p className="output-primary">{item.name}</p>
                    <p className="output-mono">{item.size}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
