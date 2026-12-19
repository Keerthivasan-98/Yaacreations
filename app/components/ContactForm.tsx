"use client";

import { useEffect, useRef, useState } from "react";
import { products, services, siteMeta } from "../data/site-content";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem("yaa:service");
      if (stored) {
        setService(stored);
        sessionStorage.removeItem("yaa:service");
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setService(customEvent.detail);
      }
    };
    window.addEventListener("yaa:select-service", onSelectService);
    return () => window.removeEventListener("yaa:select-service", onSelectService);
  }, []);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const baseIds = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) baseIds.push(errorId);
      if (baseIds.length > 0) el.setAttribute("aria-describedby", baseIds.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncAria = (el: EventTarget | null, announce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) {
        return;
      }
      const isInvalid = el.matches(":user-invalid");
      if (isInvalid) {
        if (announce && !announced.has(el)) {
          announced.add(el);
          const errorEl = el.dataset.error ? document.getElementById(el.dataset.error) : null;
          if (errorEl) {
            clearTimeout(timer);
            const msg = errorEl.textContent?.trim() ?? "";
            timer = setTimeout(() => setLiveAnnouncement(msg), 350);
          }
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
      }
    };

    form.querySelectorAll("input, select, textarea").forEach((el) => syncAria(el));

    const onBlur = (e: FocusEvent) => syncAria(e.target, true);
    const onInput = (e: Event) => {
      if (e.target instanceof HTMLElement && e.target.hasAttribute("aria-invalid")) {
        syncAria(e.target, false);
      }
    };
    const onChange = (e: Event) => syncAria(e.target, true);
    const onInvalid = (e: Event) => {
      if (e.target instanceof HTMLElement) announced.add(e.target);
      syncAria(e.target, false);
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange, true);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      clearTimeout(timer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange, true);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  // how many of the three required fields are filled in correctly
  const done = [name.trim().length >= 2, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), message.trim().length >= 10].filter(Boolean).length;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, service, message, phone, company, budget }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Please check your details and try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        `Thank you, ${name.trim()}. Your project brief has been received — our team will reply to ${email.trim()}.`,
      );
      setName("");
      setEmail("");
      setService("");
      setMessage("");
      setPhone("");
      setCompany("");
      setBudget("");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback(`Connection error. You can also write directly to ${siteMeta.emailGeneral}.`);
    }
  };

  return (
    <form ref={formRef} className="contact-form-card cf" onSubmit={handleSubmit}>
      <div className="visually-hidden" aria-live="polite">
        {liveAnnouncement}
      </div>

      <div className="cf-head">
        <div>
          <h2>Tell us about your project</h2>
          <p lang="ta">உங்கள் யோசனையை சொல்லுங்கள்</p>
        </div>
        <span className="cf-count">{done}/3</span>
        <span className="cf-progress" role="progressbar" aria-label="Required fields completed" aria-valuemin={0} aria-valuemax={3} aria-valuenow={done}>
          <i style={{ inlineSize: `${(done / 3) * 100}%` }} />
        </span>
      </div>

      <p className="cf-step">
        <b>1</b> About you
      </p>

      <div className="form-row-two">
        <div className="form-field">
          <label htmlFor="contact-name">
            Your Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            enterKeyHint="next"
            placeholder="Eswaran Arumugam"
            data-error="contact-name-error"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <p id="contact-name-error" className="field-error">
            <span role="img" aria-label="Error">
              ⚠
            </span>{" "}
            Please enter at least 2 characters for your name.
          </p>
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">
            Email Address <span aria-hidden="true">*</span>
          </label>
          <span id="contact-email-hint" className="field-hint">
            Format: you@company.com
          </span>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-describedby="contact-email-hint"
            data-error="contact-email-error"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p id="contact-email-error" className="field-error">
            <span role="img" aria-label="Error">
              ⚠
            </span>{" "}
            Enter a valid email address such as you@company.com.
          </p>
        </div>
      </div>

      <div className="form-row-two">
        <div className="form-field">
          <label htmlFor="contact-phone">Phone number</label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div className="form-field">
          <label htmlFor="contact-company">Company</label>
          <input id="contact-company" name="company" type="text" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>
      </div>

      <p className="cf-step">
        <b>2</b> Your project
      </p>

      <fieldset className="cf-budget">
        <legend>Project budget (optional)</legend>
        {["Not sure yet", "Under US$5,000", "US$5,000 – 20,000", "US$20,000 – 50,000", "Over US$50,000"].map((b) => (
          <label key={b}>
            <input type="radio" name="budget" value={b} checked={budget === b} onChange={() => setBudget(b)} />
            <span>{b}</span>
          </label>
        ))}
      </fieldset>

      <div className="form-field">
        <label htmlFor="contact-service">Service Needed</label>
        <select
          id="contact-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="">Select a capability (optional)</option>
          {services.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
          {products.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name} (product)
            </option>
          ))}
          <option value="Something else">Something else</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">
          Project Scope or Goals <span aria-hidden="true">*</span>
        </label>
        <span id="contact-message-hint" className="field-hint">
          Share your domain, timeline, or challenges (min. 10 characters).
        </span>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          minLength={10}
          aria-describedby="contact-message-hint"
          data-error="contact-message-error"
          placeholder="Tell us what you're building or automating..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <p id="contact-message-error" className="field-error">
          <span role="img" aria-label="Error">
            ⚠
          </span>{" "}
          Please describe your project in at least 10 characters.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`form-status ${status === "error" ? "is-error" : "is-success"}`}
        >
          {feedback}
        </div>
      )}

      <div className="contact-submit-row">
        <button type="submit" className="btn btn-accent" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending Brief..." : "Start With a Brief"}{" "}
          <span aria-hidden="true">↗</span>
        </button>
        <span className="submit-meta">
          Or email{" "}
          <a href={`mailto:${siteMeta.emailSales}`}>{siteMeta.emailSales}</a> /{" "}
          <a href={`mailto:${siteMeta.emailGeneral}`}>{siteMeta.emailGeneral}</a>
        </span>
      </div>
    </form>
  );
}
