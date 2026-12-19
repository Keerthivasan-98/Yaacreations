export function getServiceBentoClass(index: number): string {
  if (index === 0) return "bento-span-6 is-featured-dark";
  if (index === 1) return "bento-span-6 is-featured-warm";
  if (index >= 2 && index <= 4) return "bento-span-4";
  return "bento-span-6";
}

export function getIndustryBentoClass(index: number): string {
  if (index <= 2) return "bento-span-4 is-core";
  return "bento-span-3";
}

