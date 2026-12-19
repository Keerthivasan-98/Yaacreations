import Link from "next/link";
import { services } from "../data/site-content";
import { getServiceBentoClass } from "./bento";
import { ServiceIcon } from "./Icons";

export function ServiceCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`services-bento ${compact ? "is-compact" : ""}`}>
      {services.map((service, index) => (
        <div className={`service-card-wrap reveal-card ${getServiceBentoClass(index)}`} key={service.id}>
          <article className="service-card">
            <div className="service-card-top">
              <div className="service-icon-badge">
                <span className="service-icon">
                  <ServiceIcon id={service.id} />
                </span>
                <span className="service-no">{service.no}</span>
              </div>
              <span className="service-cat">{service.category}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
            <ul className="service-highlights">
              {service.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Link className="service-link" href={`/services/${service.id}`}>
              Learn more <span aria-hidden="true">↗</span>
            </Link>
          </article>
        </div>
      ))}
    </div>
  );
}
