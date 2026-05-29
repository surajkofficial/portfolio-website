import { ServicePage } from "@/components/services/ServicePage";
import { getServicePage } from "@/lib/services";
import { buildServiceMetadata } from "../service-metadata";

export const metadata = buildServiceMetadata("seo-consultant-delhi");

export default function SeoConsultantDelhiPage() {
  return <ServicePage service={getServicePage("seo-consultant-delhi")!} />;
}
