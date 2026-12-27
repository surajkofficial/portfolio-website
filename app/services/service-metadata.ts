import type { Metadata } from "next";
import { canonicalUrl, seoDefaults } from "@/lib/seo";
import { getServicePage } from "@/lib/services";

export function buildServiceMetadata(slug: string): Metadata {
  const service = getServicePage(slug);
  if (!service) return {};
  const path = `/services/${service.slug}`;

  return {
    title: { absolute: service.title },
    description: service.description,
    alternates: {
      canonical: canonicalUrl(path)
    },
    openGraph: {
      type: "website",
      url: canonicalUrl(path),
      title: service.title,
      description: service.description,
      images: [{ url: service.image, width: 1200, height: 800, alt: service.imageAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
      images: [service.image]
    }
  };
}
