import { AIThatShipsPage } from "@/components/services/AIThatShipsPage";
import { SERVICE_HUBS } from "@/lib/services/hubs";
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";

const hub = SERVICE_HUBS["ai-that-ships"];

export const metadata = generateRouteMetadata(hub.metaKey);

const breadcrumb = generateBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: hub.name, path: "/services/ai-that-ships" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <AIThatShipsPage hub={hub} />
    </>
  );
}
