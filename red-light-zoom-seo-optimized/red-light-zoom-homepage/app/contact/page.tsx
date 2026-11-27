import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import Link from "next/link";
import { SiteShell } from "../../components/SiteChrome";
import PageIntro from "../../components/PageIntro";
import SubmissionForm from "../../components/SubmissionForm";
export const metadata: Metadata = pageMetadata('Contact Red-light Zoom', 'Send Red-light Zoom an enquiry about organizing your business or school records, workflows and team requirements.', '/contact', false);
export default function ContactPage() {
  return <SiteShell><main id="main-content"><PageIntro eyebrow="LET’S TALK" title="Tell us what you need to keep organized." description="Share a little about your business or school and the records you want to manage. We'll save your enquiry securely so the team can follow up." />
    <section className="content-section contact-layout">
      <article className="contact-card form-card"><div className="eyebrow"><span /> SEND AN ENQUIRY</div><h2>How can we help?</h2><SubmissionForm endpoint="/api/contact" submitLabel="Send message" fields={[
        { name: "name", label: "Your name", required: true, maxLength: 100 },
        { name: "email", label: "Email address", type: "email", required: true },
        { name: "organization", label: "Business or school (optional)", maxLength: 120 },
        { name: "topic", label: "What is this about?", required: true, options: ["General enquiry", "Business management", "School management", "Partnership", "Other"] },
        { name: "message", label: "Your message", type: "textarea", required: true, maxLength: 3000, placeholder: "Tell us what you are looking to manage…" },
      ]} />
      <p className="form-footnote">Your message is stored for follow-up. Email notifications are not configured yet.</p></article>
      <article className="contact-card contact-side"><h3>Prefer to plan a conversation?</h3><p>Request a consultation and suggest a date that works for you. The team will contact you to confirm availability.</p><Link className="button" href="/booking">Request a consultation <span>↗</span></Link><h3 className="contact-subhead">Helpful details to include</h3><ul><li>Whether you manage a business, school or both</li><li>The records you currently track</li><li>Which team roles need access</li><li>Any reports or exports you need</li></ul></article>
    </section></main></SiteShell>;
}
