import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { Prose } from "../components/Prose";
import legal from "../data/legal.json";

export const metadata: Metadata = { title: "Privacy Policy | Yaa Creations" };

export default function Page() {
  const doc = legal["privacy-policy"];
  return (
    <>
      <PageHero kicker="LEGAL" title={doc.title} lead={doc.updated} crumbs={[{ label: doc.title }]} />
      <section className="section">
        <div className="container">
          <Prose body={doc.body} />
        </div>
      </section>
    </>
  );
}
