"use client";

import { useState, type FormEvent } from "react";

type FormStatus = {
  kind: "success" | "error";
  message: string;
} | null;

export default function InquiryForm() {
  const [status, setStatus] = useState<FormStatus>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      preferredContact: formData.get("preferredContact"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus({
          kind: "error",
          message:
            result.error ??
            "We couldn't send your request. Please email Dr. Cho directly.",
        });
        return;
      }

      form.reset();
      setStatus({
        kind: "success",
        message: "Thank you. Your request has been sent to Dr. Cho's office.",
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "We couldn't connect. Please email Dr. Cho directly at drcho@myeyedocnow.com.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="form-kicker">A note to get started</span>
        <p>Tell us the best way to reach you.</p>
      </div>
      <label>
        Your name
        <input
          autoComplete="name"
          maxLength={100}
          name="name"
          placeholder="Name"
          required
        />
      </label>
      <label>
        Email address
        <input
          autoComplete="email"
          maxLength={254}
          name="email"
          placeholder="you@example.com"
          required
          type="email"
        />
      </label>
      <div className="form-row">
        <label>
          Phone <span className="optional-label">Optional</span>
          <input
            autoComplete="tel"
            maxLength={40}
            name="phone"
            placeholder="(555) 555-0123"
            type="tel"
          />
        </label>
        <label>
          Best way to reach you
          <select defaultValue="email" name="preferredContact">
            <option value="email">Email</option>
            <option value="phone">Phone</option>
          </select>
        </label>
      </div>
      <p className="form-privacy">
        Please don&apos;t include personal health information in this form.
      </p>
      <button className="button button-dark form-submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Request Consultation"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="form-reassurance">
        Our team will reach out within 1 business day to confirm your
        appointment.
      </p>
      <p
        className={`form-status${status ? ` form-status-${status.kind}` : ""}`}
        aria-live="polite"
        role="status"
      >
        {status?.message}
      </p>
    </form>
  );
}
