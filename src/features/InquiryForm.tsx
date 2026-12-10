import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function InquiryForm({ studioEmail }: { studioEmail: string }) {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", projectType: "", message: "" });
  function emailDraft() {
    const subject = form.projectType ? `Project inquiry: ${form.projectType}` : "Project inquiry";
    const body = [
      form.message.trim(),
      "",
      form.name.trim(),
      form.email.trim(),
      form.phone.trim(),
    ].join("\n").trim();
    return `mailto:${studioEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return formState === "success" || formState === "error" ? (
    <div className="inquiry-status" role="status">
      <h4>{formState === "success" ? "Message received." : "Your message couldn’t be sent."}</h4>
      {formState === "error" && <p>You can retry or <a href={emailDraft()}>open an email draft</a> with your details.</p>}
      <button className="inquiry-submit" type="button" onClick={() => setFormState("idle")}>
        {formState === "success" ? "Send another inquiry" : "Return to form"}
      </button>
    </div>
  ) : (
    <form
      onSubmit={async e => {
        e.preventDefault();
        if (formState === "submitting") return;
        const name = form.name.trim();
        const email = form.email.trim();
        const message = form.message.trim();
        if (!name || !message) {
          const field = e.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>(
            name ? "#contact-message" : "#contact-name"
          );
          field?.setCustomValidity(name ? "Enter your project details." : "Enter your name.");
          field?.reportValidity();
          return;
        }
        setFormState("submitting");
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, phone: form.phone, projectType: form.projectType || "Not specified", message }),
          });
          const data = await res.json();
          if (res.ok && data.success) {
            setFormState("success");
            setForm({ name: "", email: "", phone: "", projectType: "", message: "" });
          } else {
            setFormState("error");
          }
        } catch {
          setFormState("error");
        }
      }}
      className="inquiry-form"
    >
      <div className="inquiry-fields">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name">
            Your name
          </label>
          <input
            id="contact-name"
            required
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={e => {
            e.target.setCustomValidity("");
            const value = e.target.value;
            setForm(f => ({ ...f, name: value }));
          }}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email">
            Email
          </label>
          <input
            id="contact-email"
            required
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-phone">
            Phone <span className="inquiry-optional">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="project-type">Project type <span className="inquiry-optional">(optional)</span></label>
          <select id="project-type" value={form.projectType}
            onChange={e => setForm(f => ({ ...f, projectType: e.target.value }))}>
            <option value="">Choose a type</option>
            {["Web App / Platform", "AI Agent System", "Automation", "Mobile App", "Other"].map(option => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message">
          Project details
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          placeholder="What are you working on, and where could we help?"
          value={form.message}
          onChange={e => {
            e.target.setCustomValidity("");
            const value = e.target.value;
            setForm(f => ({ ...f, message: value }));
          }}
        />
      </div>

      <button className="inquiry-submit" type="submit" disabled={formState === "submitting"}>
        {formState === "submitting" ? "Sending…" : "Send inquiry"} <ArrowUpRight size={16} aria-hidden />
      </button>
    </form>
  );
}
