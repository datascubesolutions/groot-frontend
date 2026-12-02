import { fetchHomepageContent } from "@/lib/cms/homepage";
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";
import HomePageClient from "./HomePageClient";

export const metadata = {
  ...generateRouteMetadata("home"),
};

// CMS content is fetched on the server and cached (see fetchHomepageContent),
// so the first paint already contains the published content.
export const revalidate = 60;

export default async function HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
  ]);
  const content = await fetchHomepageContent();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <HomePageClient content={content} />
    </>
  );
}
