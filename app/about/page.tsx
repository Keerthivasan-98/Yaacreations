import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "../components/CountUp";
import { CtaBand } from "../components/CtaBand";
import { GlobalPresence } from "../components/GlobalPresence";
import { PageHero } from "../components/PageHero";
import { BrainVisual } from "../components/HeroVisuals";
import { art } from "../components/ServiceMosaic";
import { TechOrbit } from "../components/TechOrbit";
import { IndustryExplorer } from "../components/IndustryExplorer";
import {
  journey,
  teamRoles,
  values,
  whyChoosePoints,
} from "../data/site-content";

export const metadata: Metadata = {
  title: "About Us | Yaa Creations",
  description: "Yaa Creations is a strategic technology partner building AI-driven custom software since 2019.",
};

const roleIcons = [
  "m8 7-5 5 5 5m8-10 5 5-5 5m-6 3 4-16",
  "M12 19l7-7 3 3-7 7H12v-3ZM18 13l-1.5-7.5L2 2l3.5 14.5L13 18M2 2l7.6 7.6M11 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  "M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18H7Z",
  "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Zm-3 9 2 2 4-4",
  "M8 4h8v3H8zM6 5H4v16h16V5h-2M8 12h8M8 16h5",
  "M4 20V10M10 20V4M16 20v-7M22 20H2",
];

// One per point in whyChoosePoints, in the same order.
const reasonIcons = [
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-4h.01",
  "M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.5-1.5L7 22l5-3 5 3-1.5-9.5",
  "M14 4a2 2 0 0 0-4 0v2H5v5h2a2 2 0 0 1 0 4H5v5h5v-2a2 2 0 0 1 4 0v2h5v-5h-2a2 2 0 0 1 0-4h2V6h-5Z",
  "M21 11a8 8 0 0 1-11.5 7.2L4 20l1.6-4.8A8 8 0 1 1 21 11ZM9 11h.01M13 11h.01M17 11h.01",
  "M3 17l6-6 4 4 8-8M15 7h6v6",
  "M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4M12 15v2",
  "M8 12l3 3a2 2 0 0 0 3 0l6-6M2 9l5-4 5 3 5-3 5 4-6 9-4 3-4-3Z",
];

const dots = (count: number) => Array.from({ length: count }, (_, i) => <i key={i} />);

// A small animated picture for each point in whyChoosePoints, in the same order.
const reasonArt = [
  <span className="wb-target" key="target">{dots(3)}<b /></span>,
  art["staff-augmentation"],
  art["ui-ux"],
  <span className="wb-chat" key="chat">{dots(3)}</span>,
  art.cloud,
  <span className="wb-shield" key="shield"><b>✓</b></span>,
  art.maintenance,
];

const teamPhotos = [
  { file: "team-selfie", alt: "A team selfie in the office" },
  { file: "working-session", alt: "Colleagues working around a table" },
  { file: "stand-up", alt: "The team standing together for a meeting" },
  { file: "outing", alt: "The team on an outing" },
  { file: "team-talk", alt: "A colleague speaking to the team" },
  { file: "conference-room", alt: "A meeting in the conference room" },
  { file: "cake-table", alt: "Colleagues gathered around a cake" },
  { file: "rooftop-meal", alt: "A shared meal on the rooftop" },
];

function Header({ kicker, children, lead }: { kicker: string; children: React.ReactNode; lead?: string }) {
  return (
    <div className="section-header">
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2>{children}</h2>
      </div>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="about-page">
      <PageHero
        kicker="WHO WE ARE"
        title={<>Strategic technology partner, <span>not just a vendor.</span></>}
        lead="Founded in 2019, Yaa Creations brings together engineers, designers, cloud architects, QA specialists and business analysts to turn complex operational challenges into competitive digital products."
        crumbs={[{ label: "About Us" }]}
        visual={<BrainVisual />}
      />

      {/* 1. Our people */}
      <section className="section">
        <div className="container ab-intro">
          <div className="ab-collage">
            <figure className="ab-shot is-main">
              <Image src="/images/gallery/team-office.webp" alt="The Yaa Creations team in the office" fill priority sizes="(max-width: 900px) 100vw, 640px" />
            </figure>
            <figure className="ab-shot">
              <Image src="/images/gallery/festive-day.webp" alt="Colleagues in festive sarees on the office rooftop" fill sizes="(max-width: 900px) 50vw, 320px" />
            </figure>
            <figure className="ab-shot">
              <Image src="/images/gallery/yaaconnect-event.webp" alt="Team members presenting Yaa Connect on stage" fill sizes="(max-width: 900px) 50vw, 320px" />
            </figure>
            <span className="ab-since">Since 2019</span>
          </div>
          <div className="ab-copy">
            <p className="section-kicker">Our people</p>
            <h2 className="section-title">
              A team of builders, <span>designers &amp; problem-solvers.</span>
            </h2>
            <p>
              Our engineers, designers, cloud experts, QA specialists, project managers and business analysts are chosen for technical skill and a passion for solving complex problems, working together from our Rasipuram development center.
            </p>
            <ul className="ab-stats">
              <li><strong><CountUp value="100+" /></strong><span>Projects delivered</span></li>
              <li><strong><CountUp value="95%" /></strong><span>Client satisfaction</span></li>
              <li><strong><CountUp value="3" /></strong><span>Countries served</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Journey */}
      <section className="section ab-dark">
        <div className="container">
          <Header kicker="History">
            Our <span>journey.</span>
          </Header>
          <ol className="ab-journey">
            {journey.map((j) => (
              <li key={j.when}>
                <span className="ab-node" aria-hidden="true" />
                <strong>{j.when}</strong>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Team */}
      <section className="section tm-band">
        <div className="container">
          <Header kicker="Our team" lead="Multidisciplinary specialists who stay with your project from discovery to support.">
            The people <span>behind the work.</span>
          </Header>
        </div>

        <div className="tm-strip">
          <div className="tm-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {teamPhotos.map((photo) => (
                  <li key={photo.file}>
                    <Image src={`/images/gallery/${photo.file}.webp`} alt={copy === 0 ? photo.alt : ""} fill sizes="300px" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="container">
          <div className="tm-roles">
            {teamRoles.map((r, i) => (
              <article className="tm-role" key={r.title}>
                <span className="tm-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={roleIcons[i % roleIcons.length]} />
                  </svg>
                </span>
                <span className="tm-no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{r.title}</h3>
                <p>{r.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Vision, mission and values */}
      <section className="section about-alt">
        <div className="container">
          <Header kicker="Our purpose">
            Where we are going, <span>and how we get there.</span>
          </Header>
          <div className="ab-purpose">
            <article className="ab-aim">
              <span>Our Vision</span>
              <p>To be the premier technology partner that transforms businesses through intelligent, innovative, and strategic digital solutions.</p>
            </article>
            <article className="ab-aim is-mission">
              <span>Our Mission</span>
              <p>To deliver exceptional software development services that convert business challenges into seamless, efficient digital solutions.</p>
            </article>
          </div>
          <p className="ab-sub">What we hold ourselves to</p>
          <ol className="ab-values">
            {values.map((item, i) => (
              <li key={item.title}>
                <span aria-hidden="true">{i + 1}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Why choose us */}
      <section className="section yw-band">
        <div className="container">
          <Header kicker="Why businesses choose us" lead="Solutions designed to solve real business challenges, delivered fast with clear communication at every stage.">
            Reasons teams <span>stay with us.</span>
          </Header>
          <ol className="wb-grid">
            {whyChoosePoints.map((point, i) => (
              <li className={`wb-tile wb-${i + 1}`} key={point.title}>
                <div className="wb-art" aria-hidden="true">
                  {reasonArt[i % reasonArt.length]}
                </div>
                <div className="wb-text">
                  <span className="wb-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d={reasonIcons[i % reasonIcons.length]} />
                    </svg>
                  </span>
                  <h3>{point.title}</h3>
                  <p>{point.detail}</p>
                </div>
              </li>
            ))}
            <li className="wb-tile wb-talk">
              <p>Have a challenge in mind?</p>
              <Link href="/contact">
                Talk to our team <span aria-hidden="true">→</span>
              </Link>
            </li>
          </ol>
        </div>
      </section>

      {/* 6. Global presence */}
      <section className="section gp-band">
        <div className="container">
          <Header
            kicker="Global presence"
            lead="Operating from our Development Center in Rasipuram and Registered Office in Chennai, India, we serve clients across India, Singapore and Canada with sales representation in North America and APAC."
          >
            Global mindset, <span>local clarity.</span>
          </Header>
          <GlobalPresence />
        </div>
      </section>

      {/* 7. Industries */}
      <section className="section about-alt" id="industries">
        <div className="container">
          <Header
            kicker="Industries we serve"
            lead="Specialized experience in healthcare and finance alongside retail, education, logistics, hospitality and real estate."
          >
            Domain fluency across <span>high-growth sectors.</span>
          </Header>
          <IndustryExplorer />
        </div>
      </section>

      {/* 8. Technology */}
      <section className="section" id="technology">
        <div className="container">
          <Header
            kicker="Technological innovation"
            lead="Proven enterprise frameworks, cloud-native platforms, cross-platform mobile toolkits and modern data stores."
          >
            A versatile, <span>future-ready stack.</span>
          </Header>
          <TechOrbit />
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
