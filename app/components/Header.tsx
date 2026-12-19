"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Rocket } from "./Rocket";
import { products, services, siteMeta } from "../data/site-content";

type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/about",
    label: "About Us",
    children: [
      { href: "/achievements", label: "Achievements" },
      { href: "/careers", label: "Careers" },
      { href: "/faqs", label: "FAQs" },
    ],
  },
  {
    href: "/services",
    label: "Services",
    children: services.map((svc) => ({ href: `/services/${svc.id}`, label: svc.title })),
  },
  {
    href: "/products",
    label: "Products",
    children: products.map((p) => ({ href: `/products#${p.id}`, label: p.name })),
  },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact Us" },
];

// Phone menu icons, one per entry in navItems.
const navIcons = [
  "M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10",
  "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 10a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M18 14a7 7 0 0 1 4 7",
  "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  "M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10",
  "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9h.01",
  "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2Z",
  "M3 5h18v14H3zM3 6l9 7 9-7",
];

const socialLinks = [
  { name: "Facebook", short: "f", href: "https://www.facebook.com/YaaCreations.2017" },
  { name: "LinkedIn", short: "in", href: "https://www.linkedin.com/company/yaa-creations/about/" },
  { name: "Instagram", short: "ig", href: "https://www.instagram.com/yaacreations.2019/" },
];

export function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setOpen(false);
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
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);

      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    // Start with the section of the current page already open.
    setSection(navItems.find((item) => item.children && (isActive(item.href) || item.children.some((c) => pathname === c.href)))?.label ?? null);
    dialog.showModal();
    setOpen(true);
  };

  const closeMenu = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand-lockup" href="/" aria-label="Yaa Creations home">
            <Image
              src="/yaa-logo.png"
              alt="Yaa Creations — We Make IT Happen"
              width={200}
              height={62}
              priority
              unoptimized
              className="brand-logo-img"
            />
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <ul>
              {navItems.map((item) => (
                <li key={item.label} className={item.children ? "has-dropdown" : undefined}>
                  <Link
                    href={item.href}
                    aria-haspopup={item.children ? "true" : undefined}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={isActive(item.href) ? "is-current" : undefined}
                  >
                    {item.label}
                    {item.children && <span className="nav-caret" aria-hidden="true">▾</span>}
                  </Link>
                  {item.children && (
                    <ul className="nav-dropdown">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link href={child.href}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <div className="header-socials">
              {socialLinks.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  {s.short}
                </a>
              ))}
            </div>
            <a className="header-phone" href={siteMeta.primaryPhoneHref}>
              {siteMeta.primaryPhone}
            </a>
            <Link className="btn btn-primary btn-sm" href="/contact">
              Let&apos;s Talk <span aria-hidden="true">↗</span>
            </Link>
            <button
              type="button"
              className="menu-button"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-nav-dialog"
              onClick={openMenu}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
        <span className="scroll-rocket" aria-hidden="true">
          <Rocket />
        </span>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        className="mobile-dialog"
        aria-labelledby="mobile-nav-title"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="mobile-dialog-panel">
          <div className="mobile-dialog-head">
            <h2 id="mobile-nav-title" className="visually-hidden">
              Yaa Creations Navigation
            </h2>
            <Image
              src="/yaa-logo.png"
              alt="Yaa Creations"
              width={160}
              height={50}
              unoptimized
              className="brand-logo-img mobile-logo-img"
            />
            <button
              type="button"
              className="dialog-close-btn"
              aria-label="Close menu"
              autoFocus
              onClick={closeMenu}
            >
              ✕
            </button>
          </div>

          <nav className="mn-nav" aria-label="Mobile">
            <ul>
              {navItems.map((item, i) => {
                const here = isActive(item.href) || (item.children?.some((c) => pathname === c.href) ?? false);
                const expanded = section === item.label;
                const subId = `mn-sub-${i}`;
                return (
                  <li key={item.label} style={{ "--i": i } as React.CSSProperties}>
                    <div className={`mn-row${here ? " is-here" : ""}`}>
                      <Link href={item.href} onClick={closeMenu} aria-current={pathname === item.href ? "page" : undefined}>
                        <span className="mn-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                            <path d={navIcons[i]} />
                          </svg>
                        </span>
                        {item.label}
                      </Link>
                      {item.children && (
                        <button type="button" aria-label={`${expanded ? "Hide" : "Show"} ${item.label} pages`} aria-expanded={expanded} aria-controls={subId} onClick={() => setSection(expanded ? null : item.label)}>
                          <span aria-hidden="true">▾</span>
                        </button>
                      )}
                    </div>
                    {item.children && (
                      <ul className="mn-sub" id={subId} hidden={!expanded}>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link href={child.href} onClick={closeMenu} aria-current={pathname === child.href ? "page" : undefined}>
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mn-foot">
            <Link className="mn-brief" href="/contact" onClick={closeMenu}>
              Start With a Brief <span aria-hidden="true">↗</span>
            </Link>
            <div className="mn-contact">
              <a href={siteMeta.primaryPhoneHref}>Call us</a>
              <a href={`mailto:${siteMeta.emailGeneral}`}>Email us</a>
            </div>
            <div className="mn-social">
              {socialLinks.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
