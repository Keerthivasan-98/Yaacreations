import type { Metadata } from "next";
import Image from "next/image";
import { CountUp } from "../components/CountUp";
import { CtaBand } from "../components/CtaBand";
import { PageHero } from "../components/PageHero";
import { pressArticles, pressFigures, publicSectorWork } from "../data/site-content";

export const metadata: Metadata = {
  title: "Achievements | Yaa Creations",
  description: "Press coverage and public-sector work of Yaa Creations.",
};

const figureIcons = [
  "M4 20V10M10 20V4M16 20v-7M22 20H2",
  "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 10a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M18 14a7 7 0 0 1 4 7",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18",
  "M5 5h14v10H5zM2 19h20",
];
const publicIcons = [
  "M3 10 12 5l9 5-9 5Zm4 3v4c3 3 7 3 10 0v-4",
  "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 17v3h-3",
];

// Our own team photos, in the same order as pressArticles. They are not the pictures the publications ran.
const pressPhotos = [
  { src: "/images/gallery/team-office.webp", alt: "The Yaa Creations team standing together in the office", focus: "50% 55%" },
  { src: "/images/gallery/outing.webp", alt: "The Yaa Creations team on an outing", focus: "50% 70%" },
  { src: "/images/gallery/yaaconnect-event.webp", alt: "The Yaa Creations team on stage at a Yaa Connect event", focus: "50% 60%" },
];

// Key points from each description in publicSectorWork, in the same order.
const publicPoints = [
  ["Class 10 and 12", "Results", "Subject preferences", "Higher-education plans"],
  ["QR-code ID", "Patient attendants", "Entry record", "Exit record"],
];
// Decorative only, not a scannable code.
const qrPattern =
  "M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2z" +
  "M9 0h2v2H9zM12 1h1v3h-1zM8 4h3v1H8zM9 6h1v3H9zM0 9h3v1H0zM4 8h2v3H4zM7 10h4v2H7zM12 8h2v2h-2zM15 9h3v1h-3zM19 8h2v3h-2z" +
  "M1 11h2v2H1zM13 12h3v3h-3zM17 11h1v3h-1zM9 13h2v2H9zM8 16h1v5H8zM10 17h3v2h-3zM14 16h2v2h-2zM18 15h3v2h-3zM11 20h4v1h-4zM16 19h2v2h-2zM19 18h2v2h-2z";

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        kicker="ACHIEVEMENTS"
        title={<>Recognised for building <span>from Namakkal.</span></>}
        lead="National and business media have covered how founder Eswaran Arumugam grew YAA Creations from Rasipuram. The figures below are as they reported them in 2026."
        crumbs={[{ label: "Achievements" }]}
      />
      <section className="section av-figures-band">
        <div className="container">
          <dl className="av-figures">
            {pressFigures.map((f, i) => (
              <div key={f.label}>
                <span className="av-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={figureIcons[i % figureIcons.length]} />
                  </svg>
                </span>
                <dt>{f.label}</dt>
                <dd>
                  <CountUp value={f.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">In the news</p>
              <h2>Press coverage <span>and figures.</span></h2>
            </div>
          </div>
          <ol className="av-press">
            {pressArticles.map((a, i) => (
              <li className="av-story" key={a.outlet}>
                <div className="av-shot">
                  <Image
                    src={pressPhotos[i % pressPhotos.length].src}
                    alt={pressPhotos[i % pressPhotos.length].alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 390px"
                    style={{ objectPosition: pressPhotos[i % pressPhotos.length].focus }}
                  />
                  <span className="av-credit">Our team photo</span>
                </div>
                <div className="av-copy">
                  <span className="av-outlet">{a.outlet}</span>
                  <span className="av-date">{a.date}</span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <a href={a.href} target="_blank" rel="noopener noreferrer">
                    Read article <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-kicker">Public sector</p>
              <h2>Public-sector <span>work.</span></h2>
            </div>
          </div>
          <div className="av-public">
            {publicSectorWork.map((w, i) => (
              <article key={w.client}>
                <div className="av-art" aria-hidden="true">
                  {i === 0 ? (
                    <div className="av-chart">
                      {[46, 72, 58, 88, 66, 94].map((h, n) => (
                        <i key={n} style={{ blockSize: `${h}%`, animationDelay: `${n * 0.18}s` }} />
                      ))}
                    </div>
                  ) : (
                    <div className="av-qr">
                      <svg viewBox="0 0 21 21" shapeRendering="crispEdges" fill="currentColor">
                        <path d={qrPattern} fillRule="evenodd" />
                      </svg>
                      <b />
                    </div>
                  )}
                </div>
                <div className="av-work">
                  <span className="av-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d={publicIcons[i % publicIcons.length]} />
                    </svg>
                  </span>
                  <h3>{w.client}</h3>
                  <p>{w.text}</p>
                  <ul>
                    {publicPoints[i % publicPoints.length].map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
