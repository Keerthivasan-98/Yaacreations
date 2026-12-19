import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { Prose } from "../components/Prose";
import legal from "../data/legal.json";

export const metadata: Metadata = { title: "Terms and Conditions | Yaa Creations" };

export default function Page() {
  const doc = legal["terms-and-conditions"];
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
