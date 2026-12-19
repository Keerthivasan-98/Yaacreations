import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "../../components/CtaBand";
import { ServiceIcon } from "../../components/Icons";
import { ProcessTrack } from "../../components/ProcessTrack";
import { art } from "../../components/ServiceMosaic";
import { PageHero } from "../../components/PageHero";
import { ServiceEnquiryLink } from "../../components/ServiceEnquiryLink";
import details from "../../data/service-details.json";
import { industries, products, services } from "../../data/site-content";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  return service
    ? { title: `${service.title} | Yaa Creations`, description: service.summary }
    : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();

  const info = details[service.id as keyof typeof details];
  const related = products.filter((p) => (info.products as string[]).includes(p.id));
  const others = services.filter((s) => s.id !== service.id);

  return (
    <>
      <PageHero
        kicker={service.category.toUpperCase()}
        title={service.title}
        lead={service.summary}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.shortTitle }]}
      >
        <div className="page-hero-actions">
          <ServiceEnquiryLink serviceTitle={service.title} className="btn btn-accent">
            Discuss this service <span aria-hidden="true">↗</span>
          </ServiceEnquiryLink>
          <Link className="btn btn-outline-light" href="/services">
            All services
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container sd-intro">
          <div>
            <p className="section-kicker">OVERVIEW</p>
            <h2 className="section-title">
              What is <span>{service.title}?</span>
            </h2>
            <p>{info.what}</p>
            <p className="sd-approach">{info.approach}</p>
          </div>
          <div className="sd-stage" aria-hidden="true">
            <div className="sd-window">{art[service.id]}</div>
            <span className="sd-badge">
              <ServiceIcon id={service.id} />
            </span>
          </div>
        </div>
      </section>

      <section className="section sd-dark">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">What we deliver</p>
              <h2>
                Built for <span>real work.</span>
              </h2>
            </div>
          </div>
          <ol className="sd-deliver">
            {info.deliverables.map((d, i) => (
              <li key={d.title}>
                <span aria-hidden="true">0{i + 1}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ol>

          <div className="sd-stack">
            <h3>Technologies used</h3>
            <ul>
              {info.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
          {related.length > 0 && (
            <div className="sd-stack">
              <h3>Related products</h3>
              <ul>
                {related.map((r) => (
                  <li key={r.id}>
                    <Link href={`/products#${r.id}`}>
                      {r.name} <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container sd-faq">
          <div className="section-header">
            <div>
              <p className="section-kicker">FAQ</p>
              <h2>
                Frequently asked <span>questions.</span>
              </h2>
            </div>
          </div>
          <div className="faq-list">
            {info.faqs.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-band">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">How we deliver</p>
              <h2>
                From plan to <span>ongoing support.</span>
              </h2>
            </div>
          </div>
          <ProcessTrack />
          <div className="industry-chips">
            <span className="industry-chips-label">Industries we apply this in</span>
            <ul>
              {industries.map((i) => (
                <li key={i.name}>{i.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Keep exploring</p>
              <h2>
                Other <span>services.</span>
              </h2>
            </div>
          </div>
          <ul className="sd-others">
            {others.map((s) => (
              <li key={s.id}>
                <Link href={`/services/${s.id}`}>
                  <span aria-hidden="true">
                    <ServiceIcon id={s.id} />
                  </span>
                  <b>{s.title}</b>
                  <i aria-hidden="true">↗</i>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
