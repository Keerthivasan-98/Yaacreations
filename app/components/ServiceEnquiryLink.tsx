"use client";

import Link from "next/link";

interface ServiceEnquiryLinkProps {
  serviceTitle: string;
  className?: string;
  children?: React.ReactNode;
}

export function ServiceEnquiryLink({ serviceTitle, className = "service-link", children }: ServiceEnquiryLinkProps) {
  const handleClick = () => {
    try {
      sessionStorage.setItem("yaa:service", serviceTitle);
    } catch {
      /* storage unavailable: the form simply opens without a preselected service */
    }
  };

  return (
    <Link
      className={className}
      href="/contact"
      onClick={handleClick}
      aria-label={`Enquire about ${serviceTitle}`}
    >
      {children ?? (
        <>
          Discuss this service <span aria-hidden="true">↗</span>
        </>
      )}
    </Link>
  );
}
