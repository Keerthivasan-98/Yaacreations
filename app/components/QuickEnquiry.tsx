"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { services } from "../data/site-content";

/** Hero shortcut: pick a service, land on the contact form with it preselected. */
export function QuickEnquiry() {
  const router = useRouter();
  const [service, setService] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (service) sessionStorage.setItem("yaa:service", service);
    } catch {
      /* ignore */
    }
    router.push("/contact");
  };

  return (
    <form className="quick-enquiry" onSubmit={submit}>
      <label className="visually-hidden" htmlFor="qe-service">
        What do you need?
      </label>
      <select id="qe-service" value={service} onChange={(e) => setService(e.target.value)}>
        <option value="">What do you need built?</option>
        {services.map((s) => (
          <option key={s.id} value={s.title}>
            {s.title}
          </option>
        ))}
      </select>
      <button type="submit" className="btn btn-gold">
        Get a free consultation <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
