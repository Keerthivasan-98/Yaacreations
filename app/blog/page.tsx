import type { Metadata } from "next";
import { BlogExplorer } from "../components/BlogExplorer";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "Insights | Yaa Creations",
  description: "Software development trends and insights from the Yaa Creations team.",
};

export default function BlogPage() {
  return (
    <div className="blog-page">
      <PageHero
        kicker="INSIGHTS"
        title={<>Explore ideas. <span>Discover innovation.</span></>}
        lead="Practical notes on AI, software engineering and automation."
        crumbs={[{ label: "Insights" }]}
      />
      <BlogExplorer />
      <CtaBand />
    </div>
  );
}
