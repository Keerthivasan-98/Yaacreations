import Link from "next/link";
import { CircuitLines } from "./CircuitLines";
import { Rocket } from "./Rocket";
import { NeuralBackground } from "./NeuralBackground";
import { siteMeta } from "../data/site-content";

export function CtaBand({
  title = "Ready to solve your next digital challenge?",
  text = "Share your goals with our engineering and product team and we'll help map your next step.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band">
      <CircuitLines />
      <NeuralBackground density={0.5} />
      <div className="rocket-launch" aria-hidden="true">
        <span className="rocket-trail" />
        <Rocket />
      </div>
      <div className="container cta-inner">
        <div>
          <span className="ta-chip"><span className="ta" lang="ta">வாங்க, பேசலாம்!</span><small>Let's talk</small></span>
          <h2>{title}</h2>
          <p>{text}</p>
          <p className="ta ta-line" lang="ta">உங்கள் கனவு, எங்கள் தொழில்நுட்பம்.</p>
        </div>
        <div className="cta-actions">
          <Link className="btn btn-accent" href="/contact">
            Start With a Brief <span aria-hidden="true">↗</span>
            <small className="ta" lang="ta">தொடங்குவோம்</small>
          </Link>
          <Link className="btn btn-outline-light" href="/services">
            Explore Services
          </Link>
          <a className="cta-call" href={siteMeta.primaryPhoneHref}>
            <span className="ta" lang="ta">இப்போதே அழையுங்கள்</span>
            <strong>{siteMeta.primaryPhone}</strong>
          </a>
        </div>
      </div>
    </section>
  );
}
