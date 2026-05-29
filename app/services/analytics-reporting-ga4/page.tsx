import { ServicePage } from "@/components/services/ServicePage";
import { getServicePage } from "@/lib/services";
import { buildServiceMetadata } from "../service-metadata";

export const metadata = buildServiceMetadata("analytics-reporting-ga4");

export default function AnalyticsReportingGa4Page() {
  return <ServicePage service={getServicePage("analytics-reporting-ga4")!} />;
}
