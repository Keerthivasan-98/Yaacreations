import type { Metadata } from "next";
import { ContactForm } from "../components/ContactForm";
import { PageHero } from "../components/PageHero";
import { offices, siteMeta, processSteps } from "../data/site-content";

export const metadata: Metadata = {
  title: "Contact Us | Yaa Creations",
  description: "Talk to the Yaa Creations engineering and product team.",
};

const svgProps = {
  viewBox: "0 0 24 24",
  width: 22,
  height: 22,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const quick = [
  {
    label: "Call us",
    value: siteMeta.primaryPhone,
    href: siteMeta.primaryPhoneHref,
    icon: <svg {...svgProps}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>,
  },
  {
    label: "Email us",
    value: siteMeta.emailGeneral,
    href: `mailto:${siteMeta.emailGeneral}`,
    icon: <svg {...svgProps}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
  },
  {
    label: "Sales enquiries",
    value: siteMeta.emailSales,
    href: `mailto:${siteMeta.emailSales}`,
    icon: <svg {...svgProps}><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-6" /></svg>,
  },
  {
    label: "Careers",
    value: siteMeta.emailCareers,
    href: `mailto:${siteMeta.emailCareers}`,
    icon: <svg {...svgProps}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M17 11h5M19.5 8.5v5" /></svg>,
  },
];

export default function ContactPage() {
  return (
    <div className="contact-anim">
      <PageHero
        kicker="LET'S BUILD IT YOUR WAY"
        title={<>Ready to solve your next <span>digital challenge?</span></>}
        lead="Share your goals with our engineering and product team. Whether you need custom AI software, a mobile platform, or a product walkthrough, we'll help map your next step."
        crumbs={[{ label: "Contact Us" }]}
      />

      <div className="container ta-strip">
        <span className="ta" lang="ta">நாங்க இருக்கோம் — உங்கள் யோசனையை சொல்லுங்கள்!</span>
        <span className="ta" lang="ta">உங்கள் கனவு திட்டம், எங்கள் பொறுப்பு.</span>
        <span className="ta" lang="ta">வாங்க, சேர்ந்து உருவாக்கலாம்!</span>
      </div>

      <section className="quick-contact">
        <div className="container quick-grid">
          {quick.map((q) => (
            <a className="quick-card reveal-card" href={q.href} key={q.label}>
              <span className="quick-icon">{q.icon}</span>
              <span>
                <small>{q.label}</small>
                <strong>{q.value}</strong>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="section contact-band contact-page">
        <div className="container contact-layout">
          <div className="of">
            <h2 className="contact-offices-title">Our offices</h2>
            <ul className="of-list">
              {offices.map((office) => (
                <li className="of-item" key={office.region}>
                  <span className="of-pin" aria-hidden="true">
                    {office.region.startsWith("Singapore") ? "SG" : office.region.slice(0, 2).toUpperCase()}
                  </span>
                  <div>
                    <h3>{office.region}</h3>
                    <p className="of-role">{office.role}</p>
                    {office.address && <p className="of-address">{office.address}</p>}
                    <div className="of-links">
                      <a href={office.phoneHref}>{office.phone}</a>
                      <a href={`mailto:${office.email}`}>{office.email}</a>
                      {office.address && (
                        <a
                          className="of-map"
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Get directions ↗
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <p className="of-sub">How we start</p>
            <ol className="of-steps">
              {processSteps.slice(0, 3).map((step, i) => (
                <li key={step.title}>
                  <b>{i + 1}</b>
                  {step.title}
                </li>
              ))}
            </ol>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
