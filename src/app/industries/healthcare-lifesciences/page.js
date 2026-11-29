// @ts-nocheck
import { IndustryPage } from "@/components/industries/IndustrySections";
import { getIndustry } from "@/lib/industries/data";
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";

const SLUG = "healthcare-lifesciences";

export const metadata = {
  ...generateRouteMetadata(`industry:${SLUG}`),
};

export default function Page() {
  const industry = getIndustry(SLUG);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name: industry.name, path: `/industries/${SLUG}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <IndustryPage slug={SLUG} />
    </>
  );
}
