import { SolutionsContent } from "@/components/solutions/SolutionsContent";
import { generateBreadcrumbSchema, generateRouteMetadata } from "@/lib/seo";
import { SOLUTION_FAQS } from "@/lib/solutions/data";

export const metadata = generateRouteMetadata("solutions", {
  title: "Data & AI Solutions on Microsoft Fabric and Power BI",
  description:
    "Faster financial close, board-ready reporting, acquisition integration, governed self-service and production AI — solutions on the Microsoft data stack, backed by published client results.",
});

const breadcrumb = generateBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Solutions", path: "/solutions" },
]);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SOLUTION_FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function SolutionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SolutionsContent />
    </>
  );
}
