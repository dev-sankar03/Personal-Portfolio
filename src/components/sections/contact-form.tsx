"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

/**
 * There is no email backend, so the form composes a mailto: draft rather than
 * pretending to send. The page says so — a form that silently drops messages
 * is worse than no form.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState(false);

  const valid = name.trim().length > 1 && message.trim().length > 9;

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (!valid) return;

    const subject = `Portfolio enquiry from ${name.trim()}`;
    const body = [
      message.trim(),
      "",
      "—",
      name.trim(),
      from.trim() && `Reply to: ${from.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "mt-2 w-full rounded-xl border border-border bg-bg px-4 py-3 text-[0.9375rem] text-fg placeholder:text-muted/70 focus:border-brand focus:outline-none";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <label htmlFor="contact-name" className="label-mono">
          Your name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-describedby={touched && !name.trim() ? "contact-name-error" : undefined}
          className={field}
          placeholder="Jane Doe"
        />
        {touched && name.trim().length < 2 && (
          <p id="contact-name-error" className="mt-2 text-sm text-brand-text">
            Please add your name.
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="label-mono">
          Your email <span className="normal-case">(optional)</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={from}
          onChange={(event) => setFrom(event.target.value)}
          className={field}
          placeholder="jane@company.com"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="label-mono">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-describedby={
            touched && message.trim().length < 10 ? "contact-message-error" : undefined
          }
          className={`${field} resize-y`}
          placeholder="What are you building, and where could I help?"
        />
        {touched && message.trim().length < 10 && (
          <p id="contact-message-error" className="mt-2 text-sm text-brand-text">
            A sentence or two is plenty — just a little more detail.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          <Send aria-hidden strokeWidth={2} className="size-4" />
          Open email draft
        </Button>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
        >
          <Mail aria-hidden strokeWidth={1.75} className="size-4" />
          Or just email me directly
        </a>
      </div>

      <p className="text-sm text-muted">
        This form opens a pre-filled draft in your email app and sends nothing from
        the site, so you keep a copy of whatever you send.
      </p>
    </form>
  );
}
