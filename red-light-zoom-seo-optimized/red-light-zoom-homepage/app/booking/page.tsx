import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import { SiteShell } from "../../components/SiteChrome";
import PageIntro from "../../components/PageIntro";
import SubmissionForm from "../../components/SubmissionForm";
export const metadata: Metadata = pageMetadata('Request a Red-light Zoom consultation', 'Request a conversation about your organization’s business or school management needs. Appointment times are confirmed separately.', '/booking', false);
export default function BookingPage() {
  return <SiteShell><main id="main-content"><PageIntro eyebrow="PLAN A CONVERSATION" title="Request a Red-light Zoom consultation." description="Tell us a little about your organization and choose a preferred date. This sends a request, not a confirmed appointment." />
    <section className="content-section booking-layout"><article className="contact-card form-card"><div className="eyebrow"><span /> CONSULTATION REQUEST</div><h2>Choose a preferred date</h2><SubmissionForm endpoint="/api/booking" submitLabel="Send consultation request" intro="We will review your request and contact you to confirm a time." fields={[
      { name: "name", label: "Your name", required: true, maxLength: 100 },
      { name: "email", label: "Email address", type: "email", required: true },
      { name: "organization", label: "Business or school name", maxLength: 120 },
      { name: "organizationType", label: "Organization type", required: true, options: ["Business", "School", "Both", "Other"] },
      { name: "preferredDate", label: "Preferred date", type: "date", required: true },
      { name: "preferredTime", label: "Preferred time", required: true, options: ["Morning", "Afternoon", "No preference"] },
      { name: "notes", label: "What would you like to discuss? (optional)", type: "textarea", maxLength: 1500 },
    ]} /></article>
      <aside className="booking-aside"><h3>What happens next?</h3><ol><li><b>Request received</b><span>Your details are saved as a pending request.</span></li><li><b>Availability checked</b><span>A team member reviews your preferred date.</span></li><li><b>Confirmation</b><span>We contact you to agree on a meeting time.</span></li></ol><p>Submitting this form does not reserve a time automatically.</p></aside>
    </section></main></SiteShell>;
}
