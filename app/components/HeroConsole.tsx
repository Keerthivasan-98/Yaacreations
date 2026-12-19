"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface HeroSolution {
  id: string;
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  kpis: { label: string; value: string; delta: string; percent: number }[];
  nodes: { code: string; name: string; status: string }[];
  stack: string[];
}

const heroSolutions: HeroSolution[] = [
  {
    id: "ai-ml",
    label: "AI & Automation",
    badge: "APPLIED AI ENGINE",
    title: "Intelligent Workflow Automation",
    subtitle: "Custom ML pipelines integrated into real-time enterprise decisions",
    kpis: [
      { label: "Workflow Speed", value: "3.4×", delta: "Automated", percent: 88 },
      { label: "Data Accuracy", value: "99.2%", delta: "Verified", percent: 95 },
      { label: "Ops Coverage", value: "24/7", delta: "Active", percent: 100 },
    ],
    nodes: [
      { code: "01", name: "Ingest & Normalize", status: "Streaming" },
      { code: "02", name: "AI Model Inference", status: "Low Latency" },
      { code: "03", name: "Action & Alerts", status: "Automated" },
    ],
    stack: ["Python", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    id: "healthcare",
    label: "Healthcare",
    badge: "CLINICAL PLATFORM",
    title: "Connected Care & Clinical Ops",
    subtitle: "Unified patient scheduling, records, and telemedicine workflows",
    kpis: [
      { label: "Check-in Time", value: "-62%", delta: "Faster", percent: 84 },
      { label: "Schedule Sync", value: "Live", delta: "Multi-Clinic", percent: 92 },
      { label: "Platform Uptime", value: "99.9%", delta: "Monitored", percent: 99 },
    ],
    nodes: [
      { code: "01", name: "Patient Portal", status: "Mobile + Web" },
      { code: "02", name: "Smart Scheduling", status: "Conflict-Free" },
      { code: "03", name: "Clinical Records", status: "Encrypted" },
    ],
    stack: ["React", "React Native", ".NET", "Azure"],
  },
  {
    id: "fintech",
    label: "Finance & Retail",
    badge: "ENTERPRISE CORE",
    title: "High-Integrity Digital Platforms",
    subtitle: "Scalable banking, investment, and omnichannel commerce engineering",
    kpis: [
      { label: "API Latency", value: "<45ms", delta: "Optimized", percent: 91 },
      { label: "Client Rating", value: "95%", delta: "Satisfaction", percent: 95 },
      { label: "Deployments", value: "100+", delta: "Delivered", percent: 96 },
    ],
    nodes: [
      { code: "01", name: "Zero-Trust Auth", status: "Verified" },
      { code: "02", name: "Core Ledger APIs", status: "Resilient" },
      { code: "03", name: "Live Telemetry", status: "Audited" },
    ],
    stack: ["Angular", "Java", "MongoDB", "Google Cloud"],
  },
];

export function HeroConsole() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(false);
  const current = heroSolutions[activeIndex];
  const total = heroSolutions.length;

  useEffect(() => {
    setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % total;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + total) % total;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    else return;

    e.preventDefault();
    setActiveIndex(next);
    document.getElementById(`hero-tab-${heroSolutions[next].id}`)?.focus();
  };

  return (
    <div
      className={`pl ${paused ? "is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="pl-tabs" role="tablist" aria-label="Solution blueprints">
        {heroSolutions.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.id}
              id={`hero-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="pl-panel"
              tabIndex={selected ? 0 : -1}
              className={`pl-tab ${selected ? "is-active" : ""}`}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
            >
              <span className="pl-tab-badge">{item.badge}</span>
              <strong>{item.label}</strong>
              <small>{item.subtitle}</small>
              {selected && auto && (
                <span className="pl-timer" aria-hidden="true" onAnimationEnd={() => setActiveIndex((activeIndex + 1) % total)} />
              )}
            </button>
          );
        })}
      </div>

      <div className="pl-screen" id="pl-panel" role="tabpanel" aria-labelledby={`hero-tab-${current.id}`}>
        <div className="pl-bar">
          <span className="pl-dots" aria-hidden="true"><i /><i /><i /></span>
          <span>yaa-architecture.studio</span>
          <span className="pl-live"><i aria-hidden="true" /> Live blueprint</span>
        </div>

        <div className="pl-body" key={current.id}>
          <h3 className="pl-title">{current.title}</h3>

          <ol className="pl-flow" aria-label="Architecture pipeline">
            {current.nodes.map((node) => (
              <li className="pl-node" key={node.code}>
                <span className="pl-orb">{node.code}</span>
                <strong>{node.name}</strong>
                <small>{node.status}</small>
              </li>
            ))}
          </ol>

          <div className="pl-kpis">
            {current.kpis.map((kpi) => (
              <div className="pl-kpi" key={kpi.label}>
                <span className="pl-ring" style={{ "--p": kpi.percent } as React.CSSProperties} aria-hidden="true">
                  <b>{kpi.percent}</b>
                </span>
                <span>
                  <strong>{kpi.value}</strong>
                  <small>{kpi.label} · {kpi.delta}</small>
                </span>
              </div>
            ))}
          </div>

          <div className="pl-log" aria-hidden="true">
            {current.nodes.map((node) => (
              <p key={node.code}>
                <span>›</span> {node.name.toLowerCase()} <em>{node.status.toLowerCase()} ✓</em>
              </p>
            ))}
          </div>

          <div className="pl-foot">
            <ul aria-label="Core technologies used">
              {current.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <Link href="/products">
              View products <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
