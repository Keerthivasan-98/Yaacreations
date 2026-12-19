"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { products, type ProductItem } from "../data/site-content";

export function ProductsSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [notes, setNotes] = useState("");
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const product = products[active];

  const select = (i: number) => {
    setActive(i);
    setShowAll(false);
  };

  // Header links such as /products#docmotez open the matching product.
  useEffect(() => {
    const fromId = (hash: string) => {
      const i = products.findIndex((p) => `#${p.id}` === hash);
      if (i < 0) return;
      setActive(i);
      setShowAll(false);
      setAuto(false);
    };
    const onHash = () => fromId(window.location.hash);
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href*="#"]');
      if (link) fromId(link.hash);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + products.length) % products.length;
    setAuto(false);
    select(next);
    document.getElementById(`pv-tab-${products[next].id}`)?.focus();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  const openDemoModal = (product: ProductItem) => {
    setSelectedProduct(product);
    setStatus("idle");
    setFeedback("");
    dialogRef.current?.showModal();
  };

  const closeDemoModal = () => {
    dialogRef.current?.close();
  };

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
        body: JSON.stringify({
          name,
          email,
          company: organization,
          product: selectedProduct?.name,
          message:
            notes.trim() ||
            `Requesting a live walkthrough demo of ${selectedProduct?.name ?? "Yaa Creations product"}.`,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Unable to submit request. Please email sales@yaacreations.com.");
        return;
      }

      setStatus("success");
      setFeedback(
        `Demo request noted for ${selectedProduct?.name}. Our team will follow up at ${email}.`,
      );
      setName("");
      setEmail("");
      setOrganization("");
      setNotes("");
    } catch {
      setStatus("error");
      setFeedback("Network issue submitting form. Please email sales@yaacreations.com directly.");
    }
  };

  return (
    <section className="section products-section" id="products">
      <div className="container">
        {products.map((p) => (
          <span className="pv-anchor" id={p.id} key={p.id} />
        ))}

        <div className={`pv pv-theme-${active + 1}`}>
          <div className="pv-tabs" role="tablist" aria-label="Products">
            {products.map((p, i) => (
              <button
                type="button"
                role="tab"
                id={`pv-tab-${p.id}`}
                aria-selected={i === active}
                aria-controls="pv-panel"
                tabIndex={i === active ? 0 : -1}
                className={`pv-tab ${i === active ? "is-active" : ""}`}
                key={p.id}
                onClick={() => {
                  setAuto(false);
                  select(i);
                }}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                <em className="pv-tab-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</em>
                <strong>{p.name}</strong>
                <small>{p.category}</small>
                {i === active && auto && (
                  <span className="pv-progress" aria-hidden="true" onAnimationEnd={() => select((active + 1) % products.length)} />
                )}
              </button>
            ))}
          </div>

          <div className="pv-stage" role="tabpanel" id="pv-panel" aria-labelledby={`pv-tab-${product.id}`}>
            <div className="pv-counter" aria-hidden="true"><b>{String(active + 1).padStart(2, "0")}</b> / {String(products.length).padStart(2, "0")}</div>
            <button type="button" className="pv-nav is-prev" aria-label="Previous product" onClick={() => { setAuto(false); select((active - 1 + products.length) % products.length); }}>‹</button>
            <button type="button" className="pv-nav is-next" aria-label="Next product" onClick={() => { setAuto(false); select((active + 1) % products.length); }}>›</button>
            <div className="pv-panel" key={product.id}>
              <div className="pv-copy">
                <p className="pv-category">{product.category}</p>
                <h2>{product.name}</h2>
                <p className="pv-subtitle">{product.subtitle}</p>
                <p className="pv-desc">{product.description}</p>

                <ul className="pv-benefits">
                  {product.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="pv-actions">
                  <button type="button" className="btn btn-gold" onClick={() => openDemoModal(product)}>
                    Request a demo <span aria-hidden="true">↗</span>
                  </button>
                  <a className="btn btn-outline-light" href={product.website} target="_blank" rel="noopener noreferrer">
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <p className="pv-availability">Available on: {product.availability}</p>
                <ul className="pv-platforms" aria-hidden="true">
                  {product.availability.split(/,|&| and /).map((a) => a.trim()).filter(Boolean).map((a) => (<li key={a}>{a}</li>))}
                </ul>
                {product.stores.length > 0 && (
                  <ul className="pv-stores">
                    {product.stores.map((st) => (
                      <li key={st.href}>
                        <a href={st.href} target="_blank" rel="noopener noreferrer">{st.label} ↗</a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pv-visual">
                <span className="pv-ring" aria-hidden="true" />
                <span className="pv-ring is-inner" aria-hidden="true" />
                <div className="pv-window">
                  <div className="pv-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{product.website.replace("https://", "").replace(/\/$/, "")}</span>
                  </div>
                  <Image
                    src={product.image.src}
                    alt={product.image.alt}
                    width={product.image.w}
                    height={product.image.h}
                    sizes="(max-width: 900px) 100vw, 520px"
                  />
                </div>
                {product.features.slice(0, 3).map((f, i) => (
                  <span className={`pv-chip pv-chip-${i + 1}`} aria-hidden="true" key={f.title}>{f.title}</span>
                ))}
              </div>
            </div>
          </div>

          <button type="button" className="pv-pause" onClick={() => setAuto((v) => !v)}>
            {auto ? "❚❚ Pause slideshow" : "▶ Play slideshow"}
          </button>

          <div className="pv-features-block" key={`f-${product.id}`}>
            <p className="pv-features-kicker">Key capabilities · {product.features.length}</p>
            <h3>What {product.name} does</h3>
            <ul className="pv-features">
              {(showAll ? product.features : product.features.slice(0, 6)).map((f, i) => (
                <li key={f.title} style={{ animationDelay: `${i * 60}ms` }}>
                  <span aria-hidden="true">{i + 1}</span>
                  <strong>{f.title}</strong>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn-outline-light btn-sm" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
              {showAll ? "Show fewer" : `Show all ${product.features.length} features`}
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="demo-dialog"
        aria-labelledby="demo-dialog-title"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="demo-dialog-card">
          <div className="demo-dialog-head">
            <div>
              <p className="section-kicker">LIVE PRODUCT WALKTHROUGH</p>
              <h1 id="demo-dialog-title" className="demo-dialog-title">
                {selectedProduct ? `Request Demo: ${selectedProduct.name}` : "Request Product Demo"}
              </h1>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              aria-label="Close demo request modal"
              onClick={closeDemoModal}
            >
              ✕
            </button>
          </div>

          <form className="modal-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="demo-name">
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="demo-name"
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                autoFocus
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="demo-email">
                Work Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="demo-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="demo-org">Company / Clinic Name</label>
              <input
                id="demo-org"
                name="organization"
                type="text"
                autoComplete="organization"
                placeholder="Organization name"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="demo-notes">Team Size or Goals</label>
              <textarea
                id="demo-notes"
                name="notes"
                rows={3}
                placeholder="Tell us about your current workflow or number of users..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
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

            <div className="modal-form-actions">
              <button type="button" className="btn btn-ghost" onClick={closeDemoModal}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
                {status === "submitting" ? "Sending..." : "Confirm Demo Request"}{" "}
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </section>
  );
}
