import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import Link from "next/link";
import {SiteShell} from "../../components/SiteChrome";
import PageIntro from "../../components/PageIntro";
export const metadata: Metadata = pageMetadata('Business and school management features', 'Explore planned Red-light Zoom features for sales, expenses, inventory, customer records, school administration, exams and reporting.', '/features', false);
const groups=[
["01","Sales and transactions","Record sales, review transaction history and keep a clearer picture of incoming revenue.","Sales records · Recent transactions · Payment tracking"],
["02","Expenses and purchases","Organize operating costs and purchases so you can understand where money is going.","Expense records · Purchase records · Debts and payments"],
["03","Products and inventory","Maintain product records, follow stock levels and identify items that need attention.","Product catalogue · Stock updates · Inventory search"],
["04","Customers and employees","Keep useful customer and employee records together in one organized workspace.","Customer profiles · Employee records · Team access"],
["05","Reports and analytics","Review daily, weekly and monthly summaries to support informed business decisions.","Sales summaries · Expense reports · Profit overview"],
["06","School management","Support school administration with student, teacher, class, attendance and fee records.","Students · Teachers · Attendance · Fees"],
["07","Exams and grade entry","Organize assessment records and calculate totals and grades from entered scores.","Test · Assignment · Exam · Results · Report cards"],
["08","Exports and notifications","Make records easier to share and follow up with planned export and notification tools.","PDF and Excel exports · Notifications · Backup planning"],
];
export default function FeaturesPage(){return <SiteShell><main id="main-content"><PageIntro eyebrow="ONE CONNECTED WORKSPACE" title="The tools behind a clearer day." description="Red-light Zoom is being shaped around the records and routines that keep businesses and schools organized. Explore the planned capabilities below."/><section className="content-section"><div className="feature-detail-grid">{groups.map(([n,t,d,tags])=><article className="detail-card" key={n}><span className="detail-number">{n}</span><h2>{t}</h2><p>{d}</p><small>{tags}</small></article>)}</div><p className="status-note">Feature note: this website is currently a front-end prototype. These descriptions explain the intended product; live data, authentication, exports and school workflows still need backend implementation.</p></section><section className="mini-cta"><h2>Have a workflow we should understand?</h2><p>Tell us what your team needs to manage each day.</p><Link className="button button-light" href="/contact">Contact us <span>↗</span></Link></section></main></SiteShell>}
