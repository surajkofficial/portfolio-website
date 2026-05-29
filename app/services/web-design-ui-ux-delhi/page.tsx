import { ServicePage } from "@/components/services/ServicePage";
import { getServicePage } from "@/lib/services";
import { buildServiceMetadata } from "../service-metadata";

export const metadata = buildServiceMetadata("web-design-ui-ux-delhi");

export default function WebDesignUiUxDelhiPage() {
  return <ServicePage service={getServicePage("web-design-ui-ux-delhi")!} />;
}
