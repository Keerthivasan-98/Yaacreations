import Link from "next/link";
import { CircuitLines } from "./CircuitLines";
import { NeuralBackground } from "./NeuralBackground";

interface PageHeroProps {
  kicker: string;
  title: React.ReactNode;
  lead?: string;
  crumbs?: { label: string; href?: string }[];
  children?: React.ReactNode;
  /** Decorative animation shown beside the heading. */
  visual?: React.ReactNode;
}

export function PageHero({ kicker, title, lead, crumbs = [], children, visual }: PageHeroProps) {
  return (
    <section className="page-hero">
      <CircuitLines />
      <NeuralBackground density={0.55} />
      <div className={`container page-hero-inner${visual ? " has-visual" : ""}`}>
        <div className="ph-text">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <span aria-hidden="true"> / </span>
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <p className="page-hero-kicker">{kicker}</p>
        <h1>{title}</h1>
        {lead && <p className="page-hero-lead">{lead}</p>}
        {children}
        </div>
        {visual && (
          <div className="ph-visual" aria-hidden="true">
            {visual}
          </div>
        )}
      </div>
    </section>
  );
}
