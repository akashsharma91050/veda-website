"use client";

import { Check, Copy, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useToast } from "@/components/layout/Toast";
import { siteConfig } from "@/config/site";

const topics = [
  "Say hello",
  "Report a bug",
  "Plugin or feature idea",
  "Contribute (code, design, translation)",
  "Press or partnership",
] as const;

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Accessible contact form. When a contact email is configured it opens a
 * pre-filled mail draft; otherwise it prepares the note for copying — and is
 * always honest about what happened.
 */
export function ContactForm() {
  const { notify } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(topics[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [stage, setStage] = useState<"form" | "ready" | "mailto">("form");
  const [copied, setCopied] = useState(false);

  const buildNote = () =>
    [`From: ${name.trim()} <${email.trim()}>`, `Topic: ${topic}`, "", message.trim()].join("\n");

  const contactEmail = siteConfig.links.email;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = "Please tell us what to call you.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Add an email address so we can reply.";
    }
    if (message.trim().length < 12) {
      nextErrors.message = "A little more detail helps — at least 12 characters.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notify("Please check the highlighted fields.");
      return;
    }

    if (contactEmail) {
      const subject = encodeURIComponent(`[Veda] ${topic}`);
      const body = encodeURIComponent(buildNote());
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      setStage("mailto");
      notify("Opening your email app with the note ready to send", "success");
    } else {
      setStage("ready");
      notify("Your note is ready to copy and send", "success");
    }
  };

  const copyNote = async () => {
    try {
      await navigator.clipboard.writeText(buildNote());
      setCopied(true);
      notify("Note copied to clipboard", "success");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      notify("Couldn't copy automatically — select the note and copy it manually.");
    }
  };

  if (stage !== "form") {
    return (
      <div className="card contact-card contact-ready">
        <span className="contact-ready-icon" aria-hidden="true">
          <Check size={22} />
        </span>
        <h3>{stage === "mailto" ? "Your email draft is ready" : "Your note is ready to send"}</h3>
        <p>
          {stage === "mailto"
            ? `Your email app should have opened with everything filled in. If it did not, copy the note and send it to ${contactEmail}.`
            : "This preview is not connected to an inbox yet, so nothing was sent automatically. Copy your note below and send it from your own mail app."}
        </p>
        <pre className="contact-ready-note" tabIndex={0}>
          {buildNote()}
        </pre>
        <div className="contact-ready-actions">
          <button type="button" className="btn btn-primary" onClick={copyNote}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? "Copied" : "Copy note"}
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setStage("form");
              setCopied(false);
            }}
          >
            Edit note
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="card contact-card" onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title">
      <div className="contact-card-head">
        <h3 id="contact-form-title">Send a message</h3>
        <p>Bug reports, plugin ideas, kind words or a question — we read everything.</p>
      </div>

      <div className="contact-row">
        <div className="contact-field">
          <label htmlFor="contact-name">Your name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Aarav"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            required
          />
          {errors.name ? (
            <span className="contact-error" id="contact-name-error" role="alert">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            required
          />
          {errors.email ? (
            <span className="contact-error" id="contact-email-error" role="alert">
              {errors.email}
            </span>
          ) : null}
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-topic">What is it about?</label>
        <select
          id="contact-topic"
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
        >
          {topics.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell us what happened, what you love or what you would like to see next…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
          required
        />
        {errors.message ? (
          <span className="contact-error" id="contact-message-error" role="alert">
            {errors.message}
          </span>
        ) : (
          <span className="contact-hint" id="contact-message-hint">
            For bugs, include your device, app version and the exact steps — it gets fixes out faster.
          </span>
        )}
      </div>

      <div className="contact-submit">
        <button type="submit" className="btn btn-primary btn-lg">
          <Send size={16} aria-hidden="true" />
          {contactEmail ? "Prepare email" : "Prepare my note"}
        </button>
        <span className="contact-privacy">
          No newsletters, no tracking. Your note is only used to reply to you.
        </span>
      </div>
    </form>
  );
}
