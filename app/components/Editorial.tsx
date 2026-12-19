import type { CSSProperties } from "react";
import Link from "next/link";
import { blogPosts } from "../data/site-content";

/* Editorial article layout shared by the home page and the Insights page. */
type Post = (typeof blogPosts)[number];

export function EditorialLead({ post, as: Title = "h2" }: { post: Post; as?: "h2" | "h3" }) {
  return (
    <Link className="ed-lead" href={`/blog/${post.slug}`}>
      <span className="ed-meta">
        <b>Featured</b>
        <span>{post.category}</span>
        <span>{post.date}</span>
      </span>
      <Title className="ed-title">
        {post.title.split(" ").map((word, i) => (
          <span key={i} style={{ "--w": i } as CSSProperties}>
            {word}{" "}
          </span>
        ))}
      </Title>
      <span className="ed-badge" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <path id="ed-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" fill="none" />
          <text>
            <textPath href="#ed-circle" textLength="286">READ THE FEATURE • READ THE FEATURE •</textPath>
          </text>
        </svg>
        <i>→</i>
      </span>
      <span className="ed-lead-foot">
        <span className="ed-sum">{post.summary}</span>
        <span className="ed-read">
          Read article <span aria-hidden="true">→</span>
        </span>
      </span>
    </Link>
  );
}

export function EditorialRows({ posts }: { posts: Post[] }) {
  return (
    <ul className="ed-list">
      {posts.map((post, i) => (
        <li key={post.slug} style={{ animationDelay: `${i * 50}ms` }}>
          <Link className="ed-row" href={`/blog/${post.slug}`}>
            <span className="ed-when">
              <span>{post.category}</span>
              <small>{post.date}</small>
            </span>
            <span className="ed-text">
              <h3>{post.title}</h3>
              <span className="ed-sum">{post.summary}</span>
            </span>
            <span className="ed-arrow" aria-hidden="true">→</span>
            <span className="ed-rule" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
