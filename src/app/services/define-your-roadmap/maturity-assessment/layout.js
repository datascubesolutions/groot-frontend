import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";

// Sets canonical, Open Graph and Twitter tags for this route
// (otherwise the root layout's canonical "/" is inherited).
export const metadata = {
  ...generateRouteMetadata("maturityAssessment"),
};

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Define Your Roadmap", path: "/services/define-your-roadmap" },
  {
    name: "Maturity Assessment",
    path: "/services/define-your-roadmap/maturity-assessment",
  },
]);

/** @param {{ children: import("react").ReactNode }} props */
export default function Layout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
