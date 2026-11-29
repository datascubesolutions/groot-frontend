import { ServiceHub } from "@/components/services/ServiceHub";
import { SERVICE_HUBS } from "@/lib/services/hubs";
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";

const hub = SERVICE_HUBS["build-your-foundation"];

export const metadata = generateRouteMetadata(hub.metaKey);

const breadcrumb = generateBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: hub.name, path: "/services/build-your-foundation" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ServiceHub hub={hub} />
    </>
  );
}
