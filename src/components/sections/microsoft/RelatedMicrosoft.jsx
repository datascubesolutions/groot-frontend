// @ts-nocheck
// src/components/sections/microsoft/RelatedMicrosoft.jsx
import { ArrowRight } from "lucide-react";
import Link from "@/components/ui/AppLink";
import { LOGOS } from "./logos";
import { CARD, CARD_HOVER, CONTAINER, EYEBROW } from "./styles";

const PRODUCTS = {
  fabric: {
    name: "Microsoft Fabric",
    href: "/microsoft/fabric",
    desc: "One governed platform for ingestion, Lakehouse, warehouse and BI.",
  },
  "power-bi": {
    name: "Power BI",
    href: "/microsoft/power-bi",
    desc: "Certified semantic models and dashboards people actually trust.",
  },
  purview: {
    name: "Microsoft Purview",
    href: "/microsoft/purview",
    desc: "Catalog, lineage, classification and access policy in one place.",
  },
  azure: {
    name: "Azure Infrastructure",
    href: "/microsoft/azure",
    desc: "Private networking, identity and cost control, defined as code.",
  },
  copilot: {
    name: "Microsoft Copilot",
    href: "/microsoft/copilot",
    desc: "Copilot and custom agents grounded in your content and permissions.",
  },
  "ai-foundry": {
    name: "Azure AI Foundry",
    href: "/microsoft/ai-foundry",
    desc: "Production AI apps with retrieval, evaluation and monitoring.",
  },
  devops: {
    name: "DataOps & Azure DevOps",
    href: "/microsoft/devops",
    desc: "Version control, CI/CD and automated tests for your data stack.",
  },
};

/** Which pages pair naturally with each product (most relevant first). */
const RELATED = {
  fabric: ["purview", "power-bi", "azure"],
  "power-bi": ["fabric", "purview", "copilot"],
  purview: ["fabric", "power-bi", "azure"],
  azure: ["fabric", "devops", "ai-foundry"],
  copilot: ["ai-foundry", "purview", "power-bi"],
  "ai-foundry": ["copilot", "azure", "fabric"],
  devops: ["fabric", "azure", "power-bi"],
};

/** Cross-links to the Microsoft pages that pair with the current one. */
export function RelatedMicrosoft({ current }) {
  const items = (RELATED[current] || []).map((k) => ({
    ...PRODUCTS[k],
    logo: LOGOS[k]?.src,
  }));
  if (!items.length) return null;

  return (
    <section className="w-full bg-gradient-to-b from-[#EEF3FB] to-[#E7EFF9] pt-16 font-sans md:pt-20 lg:pt-24 lg-short:pt-14">
      <div className={CONTAINER}>
        <p className={EYEBROW}>Works well with</p>
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-slate-900 sm:text-[1.75rem]">
          The rest of your Microsoft data stack
        </h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className={`${CARD} ${CARD_HOVER} group flex h-full flex-col p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0067B8] focus-visible:ring-offset-2`}
              >
                <span className="mb-1.5 flex items-center justify-between gap-3 text-[17px] font-semibold text-slate-900">
                  <span className="flex items-center gap-3">
                    {p.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.logo}
                        alt=""
                        className="h-9 w-9 rounded-lg border border-slate-100 bg-white object-contain p-1.5 shadow-sm"
                      />
                    ) : null}
                    {p.name}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0067B8]/10 text-[#0067B8] transition-colors duration-300 group-hover:bg-[#0067B8] group-hover:text-white">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </span>
                <span className="text-[15px] leading-relaxed text-slate-700">
                  {p.desc}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
