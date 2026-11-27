"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SubmissionForm from "./SubmissionForm";

const links = [
  { href: "/features", label: "Features" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/solutions", label: "Who it’s for" },
  { href: "/contact", label: "Contact" },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`brand ${footer ? "footer-brand" : ""}`} href="/" aria-label="Red-light Zoom home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      <span>Red-light <b>Zoom</b></span>
    </Link>
  );
}

export function Header() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => setMenuOpen(false), [path]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <div className="announcement"><span className="announcement-dot" aria-hidden="true" />One workspace for the work that keeps your business moving.</div>
      <header className="site-header">
        <Brand />
        <nav className="desktop-nav" id="primary-navigation" aria-label="Main navigation" data-open={menuOpen}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={path === link.href ? "page" : undefined} className={path === link.href ? "active-nav" : ""} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/search" className={`mobile-only-search ${path === "/search" ? "active-nav" : ""}`} aria-current={path === "/search" ? "page" : undefined} onClick={() => setMenuOpen(false)}>Search</Link>
          <Link className={`mobile-only-link ${path === "/login" ? "active-nav" : ""}`} href="/login" aria-current={path === "/login" ? "page" : undefined} onClick={() => setMenuOpen(false)}>Log in</Link>
          <Link className="button mobile-menu-cta" href="/get-started" onClick={() => setMenuOpen(false)}>Get started <span aria-hidden="true">↗</span></Link>
        </nav>
        <div className="header-actions">
          <Link className="search-nav-link" href="/search" aria-label="Search the website" title="Search">⌕</Link>
          <Link className={`login-link ${path === "/login" ? "active-nav" : ""}`} href="/login" aria-current={path === "/login" ? "page" : undefined}>Log in</Link>
          <Link className="button button-small desktop-cta" href="/get-started">Get started <span aria-hidden="true">↗</span></Link>
          <button className="menu-toggle" type="button" aria-controls="primary-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand footer />
        <p>A clearer workspace for managing the everyday work of business.</p>
        <section className="footer-newsletter" aria-labelledby="newsletter-title"><h2 id="newsletter-title">Product updates</h2><p>Get occasional news about Red-light Zoom.</p><SubmissionForm endpoint="/api/newsletter" submitLabel="Subscribe" fields={[{ name: "email", label: "Email address", type: "email", required: true }]} consent="I agree to receive product updates by email." /></section>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/features">Features</Link><Link href="/how-it-works">How it works</Link><Link href="/solutions">For teams</Link><Link href="/contact">Contact</Link><Link href="/booking">Book a consultation</Link><Link href="/search">Search</Link><Link href="/login">Log in</Link>
        </nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Red-light Zoom. All rights reserved.</span><span>Built for clearer business management.</span></div>
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header />{children}<Footer /></>;
}
