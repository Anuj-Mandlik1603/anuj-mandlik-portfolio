"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface ContactFormProps {
  providerConfigured: boolean;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm({ providerConfigured }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot spam trap

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "unconfigured"
  >("idle");
  const [feedback, setFeedback] = useState("");

  function validateClient(): FieldErrors {
    const next: FieldErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length > 140) {
      next.subject = "Subject must be 140 characters or fewer.";
    }
    if (message.trim().length < 10) {
      next.message = "Please enter a message of at least 10 characters.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validateClient();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setStatus("error");
      setFeedback("Please review the highlighted fields before sending.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website: website.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
        message?: string;
      };

      if (response.status === 503 && data.configured === false) {
        setStatus("unconfigured");
        setFeedback(
          data.error ??
            "Automated email delivery is not configured in this environment yet. Please use the direct email link below."
        );
        return;
      }

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          data.error ??
            "Unable to send your message right now. You can email Anuj directly instead."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Thank you. Your inquiry has been delivered and I will respond shortly."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        "A network error occurred while submitting the form. Please reach out directly via email."
      );
    }
  }

  const mailtoFallbackHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    subject.trim() || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    [
      name.trim() ? `From: ${name.trim()} (${email.trim()})` : "",
      "",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  return (
    <div className="rounded-2xl border border-[#35353B] bg-[#202024] p-6 sm:p-8">
      {!providerConfigured && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-[#FFF0DC]/25 bg-[#111113] p-4 text-xs leading-relaxed text-[#FFF0DC]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#790B13]" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              Direct Email Fallback Mode
            </p>
            <p className="mt-1 text-[#B5B5BD]">
              Server-side email delivery (<code className="font-mono text-[#FFF0DC]">RESEND_API_KEY</code>) is not configured in this environment. Form validation is active, and submitting will display a pre-filled{" "}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="underline decoration-[#790B13] underline-offset-2 hover:text-[#FFF0DC]"
              >
                mailto:
              </a>{" "}
              fallback so no message is silently lost.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-spam field hidden from real users */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#FFF0DC]"
            >
              Name <span className="text-[#790B13]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your name"
              className="mt-2 w-full rounded-lg border border-[#35353B] bg-[#111113] px-4 py-3 text-sm text-[#F5F2EE] placeholder:text-[#B5B5BD]/50 focus:border-[#790B13] focus:outline-none"
            />
            {errors.name && (
              <p
                id="contact-name-error"
                className="mt-1.5 text-xs text-[#FFF0DC]"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#FFF0DC]"
            >
              Email <span className="text-[#790B13]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="you@company.com"
              className="mt-2 w-full rounded-lg border border-[#35353B] bg-[#111113] px-4 py-3 text-sm text-[#F5F2EE] placeholder:text-[#B5B5BD]/50 focus:border-[#790B13] focus:outline-none"
            />
            {errors.email && (
              <p
                id="contact-email-error"
                className="mt-1.5 text-xs text-[#FFF0DC]"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold uppercase tracking-wider text-[#FFF0DC]"
          >
            Subject <span className="text-[#B5B5BD] font-normal">(Optional)</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
            }}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            placeholder="AI/ML role, research collaboration, or project inquiry"
            className="mt-2 w-full rounded-lg border border-[#35353B] bg-[#111113] px-4 py-3 text-sm text-[#F5F2EE] placeholder:text-[#B5B5BD]/50 focus:border-[#790B13] focus:outline-none"
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              className="mt-1.5 text-xs text-[#FFF0DC]"
            >
              {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#FFF0DC]"
          >
            Message <span className="text-[#790B13]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="Share a brief overview of the role, problem, or collaboration..."
            className="mt-2 w-full resize-y rounded-lg border border-[#35353B] bg-[#111113] px-4 py-3 text-sm text-[#F5F2EE] placeholder:text-[#B5B5BD]/50 focus:border-[#790B13] focus:outline-none"
          />
          {errors.message && (
            <p
              id="contact-message-error"
              className="mt-1.5 text-xs text-[#FFF0DC]"
            >
              {errors.message}
            </p>
          )}
        </div>

        {status !== "idle" && feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border p-4 text-xs leading-relaxed ${
              status === "success"
                ? "border-emerald-500/40 bg-emerald-950/30 text-emerald-100"
                : "border-[#790B13] bg-[#790B13]/15 text-[#FFF0DC]"
            }`}
          >
            <div className="flex items-start gap-2.5">
              {status === "success" ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFF0DC]" aria-hidden="true" />
              )}
              <div className="space-y-2">
                <p>{feedback}</p>
                {(status === "unconfigured" || status === "error") && (
                  <a
                    href={mailtoFallbackHref}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#790B13] px-3 py-1.5 font-semibold text-[#FFF0DC] transition-colors hover:bg-[#91121c]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open in Email Client ({PERSONAL_INFO.email})
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <p className="text-xs text-[#B5B5BD]">
            Your details are used solely to reply to your inquiry.
          </p>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 rounded-lg bg-[#790B13] px-5 py-3 text-sm font-semibold text-[#FFF0DC] transition-colors hover:bg-[#91121c] disabled:cursor-not-allowed disabled:opacity-65"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
