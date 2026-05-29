import { ServicePage } from "@/components/services/ServicePage";
import { getServicePage } from "@/lib/services";
import { buildServiceMetadata } from "../service-metadata";

export const metadata = buildServiceMetadata("content-strategy-seo");

export default function ContentStrategySeoPage() {
  return <ServicePage service={getServicePage("content-strategy-seo")!} />;
}
