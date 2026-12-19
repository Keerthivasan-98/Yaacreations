import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "../../components/CtaBand";
import { PageHero } from "../../components/PageHero";
import { Prose } from "../../components/Prose";
import { blogPosts } from "../../data/site-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return post ? { title: `${post.title} | Yaa Creations`, description: post.summary } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        kicker={post.category.toUpperCase()}
        title={post.title}
        lead={post.summary}
        crumbs={[{ label: "Insights", href: "/blog" }, { label: post.category }]}
      />
      <section className="section">
        <div className="container">
          <p className="article-date">Published {post.date} · YAA Creations</p>
          <Prose body={post.body} />
        </div>
      </section>
      <section className="section about-alt">
        <div className="container">
          <h2 className="section-title">Related <span>articles.</span></h2>
          <div className="teaser-grid">
            {related.map((r) => (
              <article className="teaser-card reveal-card" key={r.slug}>
                <span className="product-badge">{r.category}</span>
                <h3>{r.title}</h3>
                <p>{r.summary}</p>
                <Link className="service-link" href={`/blog/${r.slug}`}>
                  Read article <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
