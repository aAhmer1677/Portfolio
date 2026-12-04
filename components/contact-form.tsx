"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/lib/portfolio";

export default function ContactForm() {
  const [ready, setReady] = useState(false);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = `${message}\n\nFrom: ${name}\nEmail: ${email}`;
    window.location.href = `mailto:${profile.personalEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setReady(true);
  }

  return (
    <form className="contact-form" onSubmit={prepareEmail}>
      <div className="form-row">
        <label>
          Your name
          <input autoComplete="name" name="name" placeholder="Jane Smith" required />
        </label>
        <label>
          Email address
          <input
            autoComplete="email"
            name="email"
            placeholder="jane@example.com"
            required
            type="email"
          />
        </label>
      </div>
      <label>
        Subject
        <input name="subject" placeholder="What would you like to talk about?" required />
      </label>
      <label>
        Message
        <textarea
          name="message"
          placeholder="A little context goes a long way..."
          required
          rows={5}
        />
      </label>
      <div className="form-submit-row">
        <button className="button button-primary" type="submit">
          Open email app <span aria-hidden="true">↗</span>
        </button>
        {ready ? (
          <span aria-live="polite" className="form-note">
            Your email app should open with the message ready to send.
          </span>
        ) : (
          <span className="form-note">Your message stays in your email app.</span>
        )}
      </div>
    </form>
  );
}
