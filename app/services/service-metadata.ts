import type { Metadata } from "next";
import { canonicalUrl, languageAlternates, seoDefaults } from "@/lib/seo";
import { getServicePage } from "@/lib/services";

export function buildServiceMetadata(slug: string): Metadata {
  const service = getServicePage(slug);
  if (!service) return {};
  const path = `/services/${service.slug}`;

  return {
    title: { absolute: service.title },
    description: service.description,
    alternates: {
      canonical: canonicalUrl(path),
      languages: languageAlternates(path)
    },
    openGraph: {
      type: "website",
      url: canonicalUrl(path),
      title: service.title,
      description: service.description,
      images: [{ url: seoDefaults.defaultImage, width: 1200, height: 630, alt: service.h1 }]
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.description,
      images: [seoDefaults.defaultImage]
    }
  };
}
