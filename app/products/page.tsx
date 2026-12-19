import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { CubeVisual } from "../components/HeroVisuals";
import { ProductsSection } from "../components/ProductsSection";

export const metadata: Metadata = {
  title: "Products | Yaa Creations",
  description: "Yaa Connect, DocMotez, Doc DentQ, TurfyLock and AARUDAM AI.",
};

export default function ProductsPage() {
  return (
    <div className="products-page">
      <PageHero
        kicker="OUR PRODUCTS"
        title={<>Software products, <span>ready to deploy.</span></>}
        lead="Software we build under our own names, for HR teams, clinics, sports venues and everyday users."
        crumbs={[{ label: "Products" }]}
        visual={<CubeVisual />}
      />
      <ProductsSection />
      <section className="section launch-band">
        <div className="container launch-grid">
          <figure className="launch-photo reveal-card">
            <Image
              src="/gallery/yaaconnect-launch.webp"
              alt="YaaConnect launch by Mr. Sivasankaran, Aircel founder"
              width={1080}
              height={1080}
              sizes="(max-width: 900px) 100vw, 460px"
            />
          </figure>
          <div className="launch-copy">
            <p className="section-kicker">Product milestone</p>
            <h2 className="section-title">
              YaaConnect <span>launch.</span>
            </h2>
            <p>YaaConnect, our AI-powered HRMS, being launched by Mr. Sivasankaran, Aircel founder, alongside the Yaa Creations team.</p>
            <div className="launch-actions">
              <a className="btn btn-primary" href="https://yaaconnect.com/" target="_blank" rel="noopener noreferrer">
                Visit YaaConnect <span aria-hidden="true">↗</span>
              </a>
              <a className="btn btn-ghost" href="https://docmotez.com/" target="_blank" rel="noopener noreferrer">
                Visit Docmotez <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
