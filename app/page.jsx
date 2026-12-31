import {
  Activity, ArrowDownRight, ArrowUpRight, Boxes, Building2,
  CalendarDays, ClipboardList, Factory, Gauge, Layers3,
  PackageCheck, Settings2, ShieldCheck, TrendingUp
} from "lucide-react";

const metrics = [
  { label: "Active factories", value: "03", note: "Across the organization", icon: Building2 },
  { label: "Production lines", value: "78", note: "Configured lines", icon: Factory },
  { label: "Active orders", value: "126", note: "Across all factories", icon: ClipboardList },
  { label: "Planned today", value: "48,500", note: "Pieces", icon: Boxes },
];

const factories = [
  { name: "Factory A", location: "Main site", lines: 32, orders: 48, status: "On track", pct: 86 },
  { name: "Factory B", location: "North site", lines: 24, orders: 39, status: "Needs review", pct: 71 },
  { name: "Factory C", location: "South site", lines: 22, orders: 39, status: "On track", pct: 93 },
];

const nav = [
  ["Overview", Activity],
  ["Factories & Lines", Factory],
  ["Production Orders", ClipboardList],
  ["Ramp-up Plans", TrendingUp],
  ["Production Schedule", CalendarDays],
  ["Actual Imports", PackageCheck],
  ["Reports", Gauge],
  ["Settings", Settings2],
];

export default function HomePage() {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><Layers3 size={21} /></div>
          <div><strong>RampUp</strong><span>PRODUCTION CONTROL</span></div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-switch"><Building2 size={16}/><span>All factories</span><span className="chevron">⌄</span></div>
        <nav className="nav-list">
          {nav.map(([label, Icon], index) => (
            <div className={`nav-item ${index === 0 ? "active" : ""}`} key={label}>
              <Icon size={17}/><span>{label}</span>
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-note"><ShieldCheck size={17}/><span>Multi-factory workspace<br/><small>Access-controlled planning</small></span></div>
          <div className="user-row"><div className="avatar">P</div><div><strong>PPC Administrator</strong><small>System workspace</small></div></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div><div className="eyebrow">PRODUCTION PLANNING / OVERVIEW</div><h1>Good afternoon</h1><p>Here is your production planning workspace.</p></div>
          <div className="top-actions"><span className="today">30 December 2026</span><button className="primary-button">＋ New ramp-up plan</button></div>
        </header>

        <section className="welcome-panel">
          <div className="welcome-copy">
            <div className="welcome-tag"><span className="pulse"></span> SYSTEM FOUNDATION</div>
            <h2>Plan with clarity.<br/><em>Ramp up with confidence.</em></h2>
            <p>One workspace for factories, production orders, line allocations and daily ramp-up performance.</p>
            <div className="welcome-actions"><button className="light-button">Explore planning modules <span>→</span></button><span className="welcome-caption">Phase 1 · Foundation preview</span></div>
          </div>
          <div className="visual-orbit" aria-hidden="true">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="orbit-core"><TrendingUp size={34}/><b>RAMP</b><small>UP ENGINE</small></div>
            <div className="orbit-node node-a"><Factory size={17}/></div>
            <div className="orbit-node node-b"><Boxes size={17}/></div>
            <div className="orbit-node node-c"><Activity size={17}/></div>
          </div>
        </section>

        <div className="section-heading"><div><h2>Organization snapshot</h2><p>High-level view across all factories</p></div><button className="text-button">View reports <span>→</span></button></div>
        <section className="metric-grid">
          {metrics.map(({label,value,note,icon:Icon}, i) => (
            <article className="metric-card" key={label}>
              <div className={`metric-icon metric-${i}`}><Icon size={19}/></div>
              <div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className="metric-note">{note}</div>
            </article>
          ))}
        </section>

        <section className="lower-grid">
          <article className="content-card factory-card">
            <div className="card-heading"><div><h2>Factory overview</h2><p>Illustrative workspace data</p></div><button className="icon-button">•••</button></div>
            <div className="factory-list">
              {factories.map((factory) => (
                <div className="factory-row" key={factory.name}>
                  <div className="factory-symbol"><Factory size={19}/></div>
                  <div className="factory-info"><strong>{factory.name}</strong><small>{factory.location} · {factory.lines} lines · {factory.orders} orders</small><div className="progress-track"><div style={{width:`${factory.pct}%`}}/></div></div>
                  <div className={`status ${factory.status === "On track" ? "good" : "warning"}`}>{factory.status}</div>
                </div>
              ))}
            </div>
          </article>
          <article className="content-card readiness-card">
            <div className="card-heading"><div><h2>Phase 1 readiness</h2><p>Foundation implementation checklist</p></div><span className="phase-pill">IN PROGRESS</span></div>
            <div className="readiness-score"><strong>01</strong><span>of 05 foundation areas</span></div>
            <div className="readiness-track"><div/></div>
            <ul className="check-list">
              <li className="complete"><span>✓</span><div><b>Application structure</b><small>Next.js App Router foundation</small></div></li>
              <li><span>2</span><div><b>Database connection</b><small>MongoDB environment and connection</small></div></li>
              <li><span>3</span><div><b>Core master-data models</b><small>Factory and production line</small></div></li>
              <li><span>4</span><div><b>Authentication & access</b><small>Roles and factory-level permissions</small></div></li>
            </ul>
          </article>
        </section>
        <footer>RAMPUP <span>·</span> PRODUCTION PLANNING PLATFORM <span className="footer-right">Foundation preview · Sample data only</span></footer>
      </section>
    </main>
  );
}
