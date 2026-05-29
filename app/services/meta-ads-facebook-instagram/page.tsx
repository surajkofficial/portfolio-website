import { ServicePage } from "@/components/services/ServicePage";
import { getServicePage } from "@/lib/services";
import { buildServiceMetadata } from "../service-metadata";

export const metadata = buildServiceMetadata("meta-ads-facebook-instagram");

export default function MetaAdsFacebookInstagramPage() {
  return <ServicePage service={getServicePage("meta-ads-facebook-instagram")!} />;
}
