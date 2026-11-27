import type { Metadata } from "next";
import { pageMetadata } from "../lib/seo";
import Link from "next/link";
import { SiteShell } from "../components/SiteChrome";

export const metadata: Metadata = pageMetadata(
  "Red-light Zoom | Business and school management, made clearer",
  "Explore Red-light Zoom, a planned platform for organizing business sales, expenses, inventory and school records in one workspace.",
  "/",
);

const features = [
  {
    number: "01",
    icon: "↗",
    title: "Sales made simple",
    description:
      "Record sales, follow transactions and keep a clearer view of the money coming into your business.",
  },
  {
    number: "02",
    icon: "▦",
    title: "Inventory in view",
    description:
      "Organize products, monitor stock levels and spot items that may need to be reordered.",
  },
  {
    number: "03",
    icon: "◎",
    title: "Know your customers",
    description:
      "Keep customer information together and make it easier to follow up and build lasting relationships.",
  },
  {
    number: "04",
    icon: "⌁",
    title: "Understand your numbers",
    description:
      "Bring sales, expenses and business reports into one place to support better decisions.",
  },
];

const steps = [
  ["01", "Set up your workspace", "Create your business profile and organize the people who need access."],
  ["02", "Keep daily work moving", "Record sales, update stock and keep customer information up to date."],
  ["03", "Review and plan ahead", "Use clear summaries and reports to understand how your business is performing."],
];

export default function HomePage() {
  return (
    <SiteShell><main id="main-content">

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span /> BUSINESS MANAGEMENT, WITHOUT THE MESS</div>
          <h1>See your business<br /><em>more clearly.</em></h1>
          <p className="hero-text">
            Red-light Zoom brings your everyday business essentials together.
            Track sales, manage stock, organize customers and understand your
            numbers — all from one place.
          </p>
          <div className="hero-actions" id="get-started">
            <a className="button" href="/contact">Let’s get started <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="/features">Explore the features <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note">
            <span className="avatar-stack" aria-hidden="true"><i>R</i><i>Z</i><i>+</i></span>
            <span>One clearer view of your daily operations</span>
          </div>
        </div>

        <div className="hero-visual" role="img" aria-label="Illustration of a business dashboard showing sample sales, expenses, inventory and reports">
          <div className="visual-glow" />
          <div className="dashboard-window">
            <div className="window-top">
              <div className="window-brand"><span className="mini-mark">R</span> Red-light Zoom</div>
              <div className="window-controls"><span /><span /><span /></div>
            </div>
            <div className="dash-body">
              <aside className="dash-sidebar" aria-hidden="true">
                <div className="side-active">▦ <span>Overview</span></div>
                <div>↗ <span>Sales</span></div>
                <div>▤ <span>Inventory</span></div>
                <div>◎ <span>Customers</span></div>
                <div>⌁ <span>Reports</span></div>
              </aside>
              <div className="dash-content">
                <div className="dash-heading"><div><small>WORKSPACE OVERVIEW</small><h3>Good morning!</h3></div><span className="date-pill">Today ▾</span></div>
                <div className="metric-grid">
                  <div className="metric"><small>SALES</small><strong>$4,280</strong><span className="positive">↗ Sample data</span></div>
                  <div className="metric"><small>EXPENSES</small><strong>$1,120</strong><span className="muted">Sample data</span></div>
                </div>
                <div className="chart-card">
                  <div className="chart-title"><b>Sales overview</b><small>Illustrative chart</small></div>
                  <div className="chart">
                    <div className="chart-lines"><i /><i /><i /><i /></div>
                    <svg viewBox="0 0 420 130" role="img" aria-label="Decorative sample sales trend line">
                      <defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#ff5b49" stopOpacity=".22" /><stop offset="100%" stopColor="#ff5b49" stopOpacity="0" /></linearGradient></defs>
                      <path d="M0 105 C35 96 45 75 82 82 S130 92 165 58 S220 75 252 45 S300 56 330 28 S380 42 420 8 L420 130 L0 130Z" fill="url(#area)" />
                      <path d="M0 105 C35 96 45 75 82 82 S130 92 165 58 S220 75 252 45 S300 56 330 28 S380 42 420 8" fill="none" stroke="#f15a49" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div className="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                </div>
                <div className="dash-bottom"><div><small>RECENT ACTIVITY</small><b>Sales and updates</b></div><span className="activity-tag">Preview</span></div>
              </div>
            </div>
          </div>
          <div className="floating-card stock-card"><span className="float-icon">▦</span><div><small>STOCK STATUS</small><b>Stay in control</b></div><span className="float-check">✓</span></div>
          <div className="floating-card report-card"><span className="float-icon dark">⌁</span><div><small>BUSINESS REPORTS</small><b>Know your numbers</b></div></div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Platform capabilities">
        <span>BUILT FOR EVERYDAY BUSINESS</span>
        <div><b>Sales</b><i /> <b>Inventory</b><i /> <b>Customers</b><i /> <b>Reports</b></div>
      </section>

      <section className="section features-section" id="features">
        <div className="section-heading">
          <div><div className="eyebrow"><span /> YOUR BUSINESS, CONNECTED</div><h2>Less time chasing details.<br /><em>More time moving forward.</em></h2></div>
          <p>Bring the important parts of your operation into one organized workspace, so you can spend less energy switching between records.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-top"><span className="feature-icon">{feature.icon}</span><span className="feature-number">{feature.number}</span></div>
              <h3>{feature.title}</h3><p>{feature.description}</p><Link href="/features" aria-label={`Learn about ${feature.title}`}>Learn more <span aria-hidden="true">↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="workflow-section" id="how-it-works">
        <div className="workflow-inner">
          <div className="workflow-intro">
            <div className="eyebrow light"><span /> A CLEARER WAY TO WORK</div>
            <h2>From daily tasks<br />to the <em>bigger picture.</em></h2>
            <p>Start with the essentials. Build a consistent picture of what is happening across your business, one day at a time.</p>
            <a className="button button-light" href="/contact">Talk about your business <span aria-hidden="true">↗</span></a>
          </div>
          <div className="steps">
            {steps.map(([number, title, description]) => (
              <article className="step" key={number}>
                <span className="step-number">{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
                <span className="step-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section audience-section" id="for-business">
        <div className="audience-copy">
          <div className="eyebrow"><span /> MADE TO WORK TOGETHER</div>
          <h2>Everyone has a role.<br /><em>Everyone stays in sync.</em></h2>
          <p>Give owners, managers, accountants and team members access that matches the work they do. Role-based permissions are part of the planned platform.</p>
          <a className="text-link" href="/contact">Discuss your team’s needs <span aria-hidden="true">↗</span></a>
        </div>
        <div className="role-panel">
          <div className="role-panel-head"><b>One team. Different responsibilities.</b><span>ROLE PREVIEW</span></div>
          {[
            ["O", "Owner", "Business overview and settings"],
            ["M", "Manager", "Daily operations and team activity"],
            ["A", "Accountant", "Expenses and financial reports"],
            ["S", "Sales team", "Sales and customer records"],
          ].map(([initial, role, detail]) => (
            <div className="role-row" key={role}><span className="role-avatar">{initial}</span><div><b>{role}</b><small>{detail}</small></div><span className="role-access">Role-based access</span></div>
          ))}
          <div className="role-foot">Illustrative roles — final permissions are configured during setup.</div>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <div className="cta-orb" />
        <div className="eyebrow light"><span /> READY FOR A CLEARER VIEW?</div>
        <h2>Make room for<br /><em>better business.</em></h2>
        <p>Tell us what your business needs. We’ll help shape a workspace around the way you work.</p>
        <a className="button button-light" href="/contact">Contact Red-light Zoom <span aria-hidden="true">↗</span></a>
        <small className="placeholder-note">Placeholder contact email — replace with your official business email before launch.</small>
      </section>


    </main></SiteShell>
  );
}