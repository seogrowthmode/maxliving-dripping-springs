import type { MetadataRoute } from "next";

const BASE = "https://maxlivingdrippingsprings.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/schedule-appointment", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/new-patient", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/team", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/testimonials", priority: 0.7, changeFrequency: "monthly" as const },
    // Service pages
    { path: "/chiropractic-adjustments-dripping-springs", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/advanced-spinal-correction-dripping-springs", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/prenatal-chiropractic-care-dripping-springs", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/pediatric-chiropractic-care-dripping-springs", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/massage-therapy-dripping-springs", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/nutritional-guidance-dripping-springs", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/personalized-care-plans-dripping-springs", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/x-rays-and-diagnostic-services-dripping-springs", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/corrective-exercises-dripping-springs", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/detoxification-programs-dripping-springs", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${BASE}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
