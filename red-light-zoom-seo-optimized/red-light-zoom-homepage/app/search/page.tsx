import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import Link from "next/link";
import { SiteShell } from "../../components/SiteChrome";

export const metadata: Metadata = pageMetadata('Search Red-light Zoom', 'Search public Red-light Zoom pages for information about business management, school administration and product plans.', '/search', true);
const pages = [
  { title: "Business management features", href: "/features", text: "Track sales, expenses, inventory, customers, payments, employees and reports." },
  { title: "School management features", href: "/features", text: "Plan student records, teachers, classes, attendance, fees, exams and grade entry." },
  { title: "How Red-light Zoom works", href: "/how-it-works", text: "A practical workflow for setting up a workspace, adding records and reviewing reports." },
  { title: "Who Red-light Zoom is for", href: "/solutions", text: "Business owners, managers, accountants, school administrators and teachers." },
  { title: "Contact the team", href: "/contact", text: "Send an enquiry about your organization and management needs." },
  { title: "Request a consultation", href: "/booking", text: "Suggest a preferred date for a conversation about your setup." },
];
type Props = { searchParams: Promise<{ q?: string }> };

function Result({ item }: { item: (typeof pages)[number] }) {
  return <article className="search-result"><div><h3>{item.title}</h3><p>{item.text}</p></div><Link className="text-link" href={item.href}>Open page <span>↗</span></Link></article>;
}

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const term = q.trim().slice(0, 100);
  const results = term ? pages.filter((page) => `${page.title} ${page.text}`.toLowerCase().includes(term.toLowerCase())) : [];
  return (
    <SiteShell>
      <main id="main-content">
        <section className="page-intro">
          <div className="eyebrow"><span /> FIND YOUR WAY</div>
          <h1>Search <em>Red-light Zoom.</em></h1>
          <p>Find information about business management, school operations and getting started.</p>
          <form className="search-form" action="/search" method="get">
            <label htmlFor="site-search">Search this website</label>
            <div><input id="site-search" type="search" name="q" defaultValue={term} placeholder="Try inventory, grades or reports" /><button className="button" type="submit">Search <span aria-hidden="true">↗</span></button></div>
          </form>
        </section>
        <section className="content-section search-results" aria-live="polite">
          {term ? <>
            <h2>{results.length} {results.length === 1 ? "result" : "results"} for “{term}”</h2>
            {results.length ? results.map((item) => <Result key={item.title} item={item} />) : <p>No matching pages found. Try a broader term or <Link href="/contact">contact us</Link>.</p>}
          </> : <>
            <h2>Popular destinations</h2>
            {pages.slice(0, 4).map((item) => <Result key={item.title} item={item} />)}
          </>}
        </section>
      </main>
    </SiteShell>
  );
}
