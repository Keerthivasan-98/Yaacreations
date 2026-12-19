import type { Metadata } from "next";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { CoreVisual } from "../components/HeroVisuals";
import { ProcessTrack } from "../components/ProcessTrack";
import Link from "next/link";
import { ServiceMosaic } from "../components/ServiceMosaic";
import { achievements, techCategories } from "../data/site-content";

const goals = [
  { text: "Build an AI-powered product", to: "ai-ml" },
  { text: "Ship a custom software platform", to: "custom-software" },
  { text: "Launch a web app", to: "web-apps" },
  { text: "Get an app on iOS & Android", to: "mobile-apps" },
  { text: "Redesign a confusing product", to: "ui-ux" },
  { text: "Automate manual operations", to: "automation" },
  { text: "Move to the cloud", to: "cloud" },
  { text: "Keep my software healthy", to: "maintenance" },
  { text: "Extend my engineering team", to: "staff-augmentation" },
];
const stack = (techCategories[0]?.items ?? []).map((t) => t.name);

export const metadata: Metadata = {
  title: "Services | Yaa Creations",
  description: "Custom software, AI/ML, web, mobile, UI/UX, maintenance and staff augmentation services.",
};

export default function ServicesPage() {
  return (
    <div className="services-page">
      <PageHero
        kicker="OUR SERVICES"
        title={<>From AI prototype <span>to production platform.</span></>}
        lead="Nine connected services covering strategy, design, engineering and long-term support. Use one, or have a single team handle the whole journey."
        crumbs={[{ label: "Services" }]}
        visual={<CoreVisual />}
      />
      <div className="container">
        <ul className="svx-stats">
          <li><i aria-hidden="true">◈</i><strong>9</strong><span>connected services</span></li>
          {achievements.slice(0, 3).map((a, i) => (
            <li key={a.label}><i aria-hidden="true">{["✓", "★", "⬢"][i]}</i><strong>{a.value}</strong><span>{a.label}</span></li>
          ))}
        </ul>
      </div>
      <section className="section">
        <div className="container">
          <ServiceMosaic />
        </div>
      </section>
      <section className="section svx-goals">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Not sure where to start?</p>
              <h2>
                I want to… <span>pick your goal.</span>
              </h2>
            </div>
            <p className="section-lead">Tell us what you're trying to achieve and jump straight to the service built for it.</p>
          </div>
          <ul className="svx-goal-list">
            {goals.map((g, i) => (
              <li key={g.to} style={{ "--i": i } as React.CSSProperties}>
                <Link href={`/services/${g.to}`}>
                  <span>{g.text}</span>
                  <b aria-hidden="true">↗</b>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="svx-marquee" aria-label="Technologies we work with">
        <div className="svx-marquee-track">
          {[...stack, ...stack].map((n, i) => (
            <span key={n + i}>{n}</span>
          ))}
        </div>
      </div>
      <section className="section process-band">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">How we deliver</p>
              <h2>
                One clear process, <span>every service.</span>
              </h2>
            </div>
            <p className="section-lead">Whichever service you choose, you get the same transparent path from planning to ongoing support.</p>
          </div>
          <ProcessTrack />
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
