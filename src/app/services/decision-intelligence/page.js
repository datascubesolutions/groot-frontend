import { DecisionIntelligenceHub } from "@/components/services/DecisionIntelligenceHub";
import { SERVICE_HUBS } from "@/lib/services/hubs";
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";

const hub = SERVICE_HUBS["decision-intelligence"];

export const metadata = generateRouteMetadata(hub.metaKey);

const breadcrumb = generateBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: hub.name, path: "/services/decision-intelligence" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <DecisionIntelligenceHub hub={hub} />
    </>
  );
}
