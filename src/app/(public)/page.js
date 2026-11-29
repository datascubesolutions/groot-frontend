// @ts-nocheck
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";
import HomePageClient from "./HomePageClient";

// Elite Demo Sections - BACKUP AT /elite-demo
// import TestimonialsSection from "@/components/sections/elite/TestimonialsSection";
// import CultureSection from "@/components/sections/elite/CultureSection";
// import EnterpriseHeroSection from "@/components/sections/elite/EnterpriseHeroSection";

export const metadata = {
  ...generateRouteMetadata("home"),
};
// Static: the server output (metadata + JSON-LD + client shell) never varies.
// CMS content is still fetched fresh in the browser by HomePageClient.

export default async function HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", path: "/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <HomePageClient />
    </>
  );
}
