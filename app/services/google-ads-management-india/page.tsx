import { ServicePage } from "@/components/services/ServicePage";
import { getServicePage } from "@/lib/services";
import { buildServiceMetadata } from "../service-metadata";

export const metadata = buildServiceMetadata("google-ads-management-india");

export default function GoogleAdsManagementIndiaPage() {
  return <ServicePage service={getServicePage("google-ads-management-india")!} />;
}
