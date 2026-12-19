import Image from "next/image";
import Link from "next/link";
import { NeuralBackground } from "./NeuralBackground";
import { legalLinks, services, siteMeta } from "../data/site-content";

const socialIcons: Record<string, string> = {
  LinkedIn: "M5 9v11M5 4.5v.01M10 20V9M10 13a4 4 0 0 1 8 0v7",
  Instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5-9.5v.01",
  Facebook: "M14 21v-8h3l.5-3.5H14V7.5c0-1 .5-2 2-2h2V2.6S16.5 2 15 2c-3 0-4.5 1.8-4.5 5v2.5H8V13h2.5v8",
};

const contacts = [
  { label: "Call us", value: siteMeta.primaryPhone, href: siteMeta.primaryPhoneHref, icon: "M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" },
  { label: "Enquiries", value: siteMeta.emailGeneral, href: `mailto:${siteMeta.emailGeneral}`, icon: "M3 5h18v14H3zM3 6l9 7 9-7" },
  { label: "Sales", value: siteMeta.emailSales, href: `mailto:${siteMeta.emailSales}`, icon: "M3 17l6-6 4 4 8-8M15 7h6v6" },
  { label: "Careers", value: siteMeta.emailCareers, href: `mailto:${siteMeta.emailCareers}`, icon: "M4 8h16v12H4zM9 8V5h6v3M4 13h16" },
];

function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <NeuralBackground density={0.45} />
      <div className="ft-marquee" aria-hidden="true">
        <div className="ft-marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>
              We Make IT Happen <i>✦</i> AI &amp; Software <i>✦</i> Web &amp; Mobile <i>✦</i> Since 2019 <i>✦</i>{" "}
            </span>
          ))}
        </div>
      </div>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="footer-logo-badge" href="/" aria-label="Yaa Creations home">
              <Image
                src="/yaa-logo.png"
                alt="Yaa Creations — We Make IT Happen"
                width={186}
                height={58}
                unoptimized
                className="brand-logo-img"
              />
            </Link>
            <p className="footer-summary">Custom software and AI, engineered since 2019.</p>
            <div className="fp-social">
              {siteMeta.socials.map((social) => (
                <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                  <Glyph d={socialIcons[social.name] ?? socialIcons.LinkedIn} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-list">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/blog">Insights</Link></li>
              <li><Link href="/achievements">Achievements</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Services</h2>
            <ul className="footer-list">
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/services/${s.id}`}>{s.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Connect</h2>
            <ul className="fp-contact">
              {contacts.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>
                    <span aria-hidden="true">
                      <Glyph d={item.icon} />
                    </span>
                    <small>{item.label}</small>
                    <b>{item.value}</b>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Yaa Creations — Custom Software Development Company. All rights reserved.</span>
          <div className="footer-socials">
            {legalLinks.map((l) => (
              <Link key={l.name} href={l.href}>
                {l.name}
              </Link>
            ))}
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
