import Link from "next/link";
import { CircuitLines } from "./components/CircuitLines";
import { CountUp } from "./components/CountUp";
import { Gear } from "./components/Gear";
import { ScrambleText } from "./components/ScrambleText";
import { CtaBand } from "./components/CtaBand";
import { HeroConsole } from "./components/HeroConsole";
import { InsightsShowcase } from "./components/InsightsShowcase";
import { Marquee } from "./components/Marquee";
import { NeuralBrain } from "./components/NeuralBrain";
import { NeuralBackground } from "./components/NeuralBackground";
import { PressSpotlight } from "./components/PressSpotlight";
import { ProcessTrack } from "./components/ProcessTrack";
import { ProductDeck } from "./components/ProductDeck";
import { QuickEnquiry } from "./components/QuickEnquiry";
import { Rocket } from "./components/Rocket";
import { RotatingWords } from "./components/RotatingWords";
import { ServiceMosaic } from "./components/ServiceMosaic";
import {
  achievements,
  industries,
  techCategories,
  whyChoosePoints,
} from "./data/site-content";

const heroWords = ["Healthcare", "Finance & Banking", "Retail", "Logistics", "Education", "Real Estate"];

const floatChips = [
  { label: "AI / ML", cls: "chip-1" },
  { label: "React", cls: "chip-2" },
  { label: "Cloud", cls: "chip-3" },
  { label: "Flutter", cls: "chip-4" },
  { label: "Python", cls: "chip-5" },
  { label: ".NET", cls: "chip-6" },
];

const industryNames = industries.map((i) => i.name);
const techNames = techCategories.find((c) => c.id === "all")?.items.map((i) => i.name) ?? [];

const whyIcons = [
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-4h.01",
  "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 10a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M18 14a7 7 0 0 1 4 7",
  "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4L15 12l-3-3Z",
  "M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5ZM8 11h8M8 14h5",
  "M4 20V10M10 20V4M16 20v-7M22 20H2",
  "M12 3 4 6v6c0 5 3.5 8 8 9 4.500-1 8-4 8-9V6Zm-3 9 2 2 4-4",
  "M7 12a3 3 0 1 0 0 .01M17 12c-2 4-8 4-10 0s-2-4 0-4c4 0 6 8 10 8a4 4 0 0 0 0-8c-2 0-3 1-4 2",
];

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero-band is-center">
        <NeuralBackground />
        <div className="rocket-fly" aria-hidden="true">
          <span className="rocket-trail" />
          <Rocket />
        </div>
        {floatChips.map((c) => (
          <span key={c.label} className={`float-chip ${c.cls}`} aria-hidden="true">
            {c.label}
          </span>
        ))}
        <div className="container hero-center">
          <p className="hero-kicker hero-stagger hero-stagger-1">
            <span className="eyebrow-pulse" aria-hidden="true" />
            Custom software &amp; AI partner · since 2019
          </p>

          <h1 className="hero-stagger hero-stagger-2">
            Engineering your
            <em>
              <ScrambleText text="Digital Future" replayEvery={7000} />
            </em>
            with AI
          </h1>

          <p className="hero-sub hero-stagger hero-stagger-3">
            Smarter software for <RotatingWords words={heroWords} /> — join the teams we build for.
          </p>

          <p className="hero-ta hero-stagger hero-stagger-3 ta" lang="ta">நாங்க உருவாக்குவோம் — நீங்க வளருங்க!</p>

          <div className="hero-actions hero-stagger hero-stagger-4">
            <Link className="btn btn-gold" href="/contact">
              Start With a Brief <span aria-hidden="true">↗</span>
              <small className="ta" lang="ta">தொடங்குவோம்</small>
            </Link>
            <Link className="btn btn-outline-light btn-pill" href="/services">
              Explore Services
            </Link>
          </div>

          <div className="hero-stagger hero-stagger-5">
            <QuickEnquiry />
          </div>
        </div>
      </section>

      {/* Press */}
      <section className="section pb" aria-labelledby="press-title">
        <div className="container">
          <PressSpotlight />
        </div>
      </section>

      {/* Moving ticker */}
      <section className="mq-band mq-bright" aria-label="Industries and technologies we work with">
        <Marquee items={industryNames} />
        <Marquee items={techNames} reverse />
      </section>

      {/* Counting stats */}
      <section className="achievements-band" aria-label="Company achievements">
        <div className="container achievements-grid">
          {achievements.map((item) => (
            <div className="achievement-item reveal-card" key={item.label}>
              <div className="achievement-value">
                <CountUp value={item.value} />
              </div>
              <div className="achievement-label">{item.label}</div>
              <p className="achievement-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI brain */}
      <NeuralBrain />

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Expertise you can rely on</p>
              <h2>
                End-to-end engineering, <span>built around your goals.</span>
              </h2>
            </div>
            <p className="section-lead">
              From strategy and UI/UX to AI integration and 24/7 support, we build solutions tailored to your workflows. Open any service to see how we work.
            </p>
          </div>
          <ServiceMosaic />
        </div>
      </section>

      {/* Process */}
      <section className="section process-band">
        <Gear teeth={14} className="gear-a" />
        <Gear teeth={10} className="gear-b" />
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">How we work</p>
              <h2>
                From first call to <span>live in production.</span>
              </h2>
            </div>
            <p className="section-lead">
              Fast delivery, flexibility and clear communication at every stage — planning, design, deployment and ongoing support.
            </p>
          </div>
          <ProcessTrack />
        </div>
      </section>

      {/* Live console */}
      <section className="section console-section">
        <CircuitLines />
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">See it in action</p>
              <h2>
                Intelligent pipelines, <span>live.</span>
              </h2>
            </div>
            <p className="section-lead">
              Switch between AI &amp; automation, healthcare and finance to see how our platforms flow from data to decisions.
            </p>
          </div>
          <div className="console-center">
            <HeroConsole />
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section home-products">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Flagship platforms</p>
              <h2>
                Technology products designed <span>to simplify business.</span>
              </h2>
            </div>
          </div>
          <ProductDeck />
        </div>
      </section>

      {/* Why us */}
      <section className="section home-why wy-band">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Why businesses choose us</p>
              <h2>
                A strategic technology partner, <span>not just a vendor.</span>
              </h2>
            </div>
          </div>
          <div className="wy-grid">
            {whyChoosePoints.map((point, idx) => (
              <article className={`wy-card wy-${idx + 1}`} key={point.title}>
                <span className="wy-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={whyIcons[idx % whyIcons.length]} />
                  </svg>
                </span>
                <span className="wy-no" aria-hidden="true">0{idx + 1}</span>
                <h3>{point.title}</h3>
                <p>{point.detail}</p>
                {idx === 0 && (
                  <Link className="wy-cta" href="/contact">
                    Talk to our team <span aria-hidden="true">→</span>
                  </Link>
                )}
              </article>
            ))}
          </div>
          <p className="section-more">
            <Link className="btn btn-ghost" href="/about">
              More about Yaa Creations <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* Insights */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Insights</p>
              <h2>
                Explore ideas. <span>Discover innovation.</span>
              </h2>
            </div>
          </div>
          <InsightsShowcase />
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
