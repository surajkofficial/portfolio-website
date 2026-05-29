import { ServicePage } from "@/components/services/ServicePage";
import { getServicePage } from "@/lib/services";
import { buildServiceMetadata } from "../service-metadata";

export const metadata = buildServiceMetadata("social-media-marketing");

export default function SocialMediaMarketingPage() {
  return <ServicePage service={getServicePage("social-media-marketing")!} />;
}
