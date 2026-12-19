import type { Metadata } from "next";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { faqs } from "../data/site-content";

export const metadata: Metadata = {
  title: "FAQs | Yaa Creations",
  description: "Answers about Yaa Creations, its services and how it works.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        kicker="RESOURCES"
        title={<>Answers <span>before you ask.</span></>}
        lead="The essentials about our company, services and how we work."
        crumbs={[{ label: "FAQs" }]}
      />
      <section className="section">
        <div className="container faq-list is-narrow">
          {faqs.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
