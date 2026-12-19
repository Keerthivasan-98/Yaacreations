import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "../components/PageHero";
import { siteMeta } from "../data/site-content";

export const metadata: Metadata = {
  title: "Careers | Yaa Creations",
  description: "Join the Yaa Creations team of engineers, designers, testers, analysts and project managers.",
};

const roles = ["Software development", "UI/UX design", "Quality assurance", "Cloud & infrastructure", "Business analysis", "Project management"];

export default function CareersPage() {
  return (
    <>
      <PageHero
        kicker="CAREERS"
        title={<>Build <span>with us.</span></>}
        lead="We are always glad to hear from engineers, designers, testers, analysts and project managers."
        crumbs={[{ label: "Careers" }]}
      >
        <div className="page-hero-actions">
          <a className="btn btn-accent" href={`mailto:${siteMeta.emailCareers}?subject=Job%20application`}>
            Email your resume <span aria-hidden="true">↗</span>
          </a>
        </div>
      </PageHero>
      <section className="section">
        <div className="container split-grid">
          <div>
            <p className="section-kicker">Open to</p>
            <h2 className="section-title">How to <span>apply.</span></h2>
            <p className="detail-text">
              Send your resume, the role you are interested in and links to your work to{" "}
              <a href={`mailto:${siteMeta.emailCareers}`}>{siteMeta.emailCareers}</a>.
            </p>
            <ul className="team-badges">
              {roles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <Image className="teaser-shot" src="/images/team/team-office.webp" alt="The YAA Creations team at the office" width={1400} height={1050} sizes="(max-width: 900px) 100vw, 560px" />
        </div>
      </section>
    </>
  );
}
