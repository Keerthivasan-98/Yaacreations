"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import Link from "next/link";
import { blogPosts } from "../data/site-content";
import { Marquee } from "./Marquee";
import { art } from "./ServiceMosaic";

type Post = (typeof blogPosts)[number];

/** Which home-page animation and colours suit an article. */
export function lookFor({ title, category }: Post) {
  const t = title.toLowerCase();
  if (category === "AI") return { art: "ai-ml", tone: "is-violet" };
  if (/bank/.test(t)) return { art: "mobile-apps", tone: "is-blue" };
  if (/ux|design/.test(t)) return { art: "ui-ux", tone: "is-pink" };
  if (/retail|omnichannel/.test(t)) return { art: "web-apps", tone: "is-orange" };
  if (/team|augmentation/.test(t)) return { art: "staff-augmentation", tone: "is-violet" };
  if (/maintenance|support/.test(t)) return { art: "custom-software", tone: "is-teal" };
  if (category === "Healthcare") return { art: "maintenance", tone: "is-red" };
  return { art: "automation", tone: "is-teal" };
}

/** Insights page: rotating cover stories, a topic ticker and an animated article grid. */
export function BlogExplorer() {
  const covers = blogPosts.slice(0, 3);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");

  const topics = ["All", ...new Set(blogPosts.map((p) => p.category))];
  const q = query.trim().toLowerCase();
  const shown = blogPosts.filter((p) => (topic === "All" || p.category === topic) && `${p.title} ${p.summary}`.toLowerCase().includes(q));
  const story = covers[active];

  return (
    <>
      <div className="bi-stage">
        <div className="container">
          <div
            className={`cv bi-cover${paused ? " is-paused" : ""}`}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="cv-hero">
              <div className="cv-copy">
                <p className="cv-kicker">Latest reads</p>
                <div className="cv-story" key={story.slug}>
                  <span className="cv-source">
                    {story.category} <small>{story.date}</small>
                  </span>
                  <h3>
                    {story.title.split(" ").map((word, i) => (
                      <span key={i} style={{ "--w": i } as CSSProperties}>
                        {word}{" "}
                      </span>
                    ))}
                  </h3>
                  <p>{story.summary}</p>
                </div>
                <div className="cv-actions">
                  <Link className="cv-read" href={`/blog/${story.slug}`}>
                    Read article <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
              <div className={`bi-visual ${lookFor(story).tone}`} key={`${story.slug}-art`} aria-hidden="true">
                {art[lookFor(story).art]}
              </div>
            </div>
            <div className="cv-tabs">
              {covers.map((post, i) => (
                <button type="button" className={`cv-tab${i === active ? " is-on" : ""}`} aria-pressed={i === active} key={post.slug} onClick={() => setActive(i)}>
                  {post.category}
                  {i === active ? <span className="cv-timer" onAnimationEnd={() => setActive((i + 1) % covers.length)} /> : null}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mq-band mq-bright">
        <Marquee items={topics.slice(1)} />
        <Marquee items={blogPosts.map((p) => p.title)} reverse />
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">All articles</p>
              <h2>
                Pick a topic, <span>start reading.</span>
              </h2>
            </div>
          </div>

          <div className="bi-bar">
            <div className="bi-chips" role="group" aria-label="Filter articles by topic">
              {topics.map((t) => (
                <button type="button" key={t} className="bi-chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                  {t}
                  <span>{t === "All" ? blogPosts.length : blogPosts.filter((p) => p.category === t).length}</span>
                </button>
              ))}
            </div>
            <input type="search" className="bi-search" placeholder="Search articles" aria-label="Search articles" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <p className="bi-status" role="status">
            {shown.length ? "" : "No articles match. Try another topic or search."}
          </p>

          <div className={`bi-grid${topic === "All" && !q ? " is-all" : ""}`}>
            {shown.map((post, i) => {
              const look = lookFor(post);
              return (
                <Link className={`bi-card ${look.tone}`} href={`/blog/${post.slug}`} key={post.slug} style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="sm-art" aria-hidden="true">
                    {art[look.art]}
                  </span>
                  <span className="bi-body">
                    <span className="bi-meta">
                      <b>{post.category}</b>
                      <small>{post.date}</small>
                    </span>
                    <h3>{post.title}</h3>
                    <span className="bi-sum">{post.summary}</span>
                    <span className="bi-more">
                      Read article <i aria-hidden="true">→</i>
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
