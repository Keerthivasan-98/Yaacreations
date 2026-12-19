import Link from "next/link";
import { aiCapabilities } from "../data/site-content";
import { HoloBrain } from "./HoloBrain";

const card = (item: (typeof aiCapabilities)[number], index: number) => (
  <li key={item.title} style={{ "--i": index } as React.CSSProperties}>
    <h3>{item.title}</h3>
    <p>{item.detail}</p>
  </li>
);

/** Home page: 3D hologram brain with the AI capabilities around it. */
export function NeuralBrain() {
  return (
    <section className="section nb">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-kicker">Applied intelligence</p>
            <h2>
              The brain behind <span>your software.</span>
            </h2>
          </div>
        </div>

        <div className="nb-layout">
          <ul className="nb-cards is-left">{aiCapabilities.slice(0, 3).map(card)}</ul>

          <div className="nb-stage" aria-hidden="true">
            <HoloBrain />
          </div>

          <ul className="nb-cards is-right">
            {aiCapabilities.slice(3).map((item, i) => card(item, i + 3))}
            <li className="nb-more">
              <Link href="/services/ai-ml">
                Explore AI services <span aria-hidden="true">↗</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
