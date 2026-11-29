// @ts-nocheck
import { IndustriesHub } from "@/components/industries/IndustriesHub";
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";

export const metadata = {
  ...generateRouteMetadata("industries"),
};

export default function IndustriesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <IndustriesHub />
    </>
  );
}
