import { fetchCareersPageJobs } from "@/lib/jobs-server";
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";
import CareersPageClient from "./CareersPageClient";

export const metadata = {
  ...generateRouteMetadata("careers"),
};

export default async function CareersPage() {
  const jobs = await fetchCareersPageJobs();
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Careers", path: "/about/careers" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CareersPageClient jobs={jobs} />
    </>
  );
}
