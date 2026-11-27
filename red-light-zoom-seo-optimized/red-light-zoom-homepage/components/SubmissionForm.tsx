"use client";
import { FormEvent, useState } from "react";

type Field = { name: string; label: string; type?: string; required?: boolean; options?: string[]; placeholder?: string; maxLength?: number };
type Props = { endpoint: string; submitLabel: string; fields: Field[]; consent?: string; intro?: string };

export default function SubmissionForm({ endpoint, submitLabel, fields, consent, intro }: Props) {
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload: Record<string, FormDataEntryValue | boolean> = {};
    fields.forEach((field) => { payload[field.name] = data.get(field.name) || ""; });
    payload.website = data.get("website") || "";
    if (consent) payload.consent = data.get("consent") === "on";
    setPending(true); setFeedback(null);
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || "Submission failed.");
      setFeedback({ ok: true, text: result.message || "Your submission was saved." });
      form.reset();
    } catch (error) {
      setFeedback({ ok: false, text: error instanceof Error ? error.message : "Something went wrong. Please try again." });
    } finally { setPending(false); }
  }
  return <form className="interactive-form" onSubmit={submit} aria-busy={pending}>
    {intro && <p className="form-intro">{intro}</p>}
    {fields.map((field) => <div className="form-field" key={field.name}>
      <label htmlFor={field.name}>{field.label}{field.required && <span aria-hidden="true"> *</span>}</label>
      {field.options ? <select id={field.name} name={field.name} required={field.required} defaultValue=""><option value="" disabled>Select an option</option>{field.options.map((option) => <option key={option}>{option}</option>)}</select> : field.type === "textarea" ? <textarea id={field.name} name={field.name} required={field.required} maxLength={field.maxLength} placeholder={field.placeholder} rows={5} /> : <input id={field.name} name={field.name} type={field.type || "text"} required={field.required} maxLength={field.maxLength} min={field.type === "date" ? new Date().toISOString().slice(0, 10) : undefined} placeholder={field.placeholder} />}
    </div>)}
    <div className="form-honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    {consent && <label className="consent-field"><input type="checkbox" name="consent" required /> <span>{consent}</span></label>}
    <button className="button form-submit" type="submit" disabled={pending}>{pending ? "Sending…" : submitLabel} <span aria-hidden="true">↗</span></button>
    <div className={`form-feedback ${feedback ? (feedback.ok ? "success" : "error") : ""}`} role="status" aria-live="polite">{feedback?.text || ""}</div>
  </form>;
}
