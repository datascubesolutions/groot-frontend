import Link from "@/components/ui/AppLink";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";

export const metadata = {
  title: "Not Found",
};

/** Where most visitors are headed; offered instead of a dead end. */
const POPULAR = [
  {
    href: "/services/build-your-foundation",
    title: "Build Your Foundation",
    text: "Microsoft Fabric data platforms",
  },
  {
    href: "/services/decision-intelligence",
    title: "Decision Intelligence",
    text: "Power BI and executive analytics",
  },
  {
    href: "/services/ai-that-ships",
    title: "AI That Ships",
    text: "Production AI on Azure",
  },
  {
    href: "/industries",
    title: "Industries",
    text: "Client results by sector",
  },
  { href: "/blog", title: "Blog", text: "Guides and insights" },
  {
    href: "/assessment",
    title: "Data Readiness Score",
    text: "2-minute check",
  },
];

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-24">
      <div className="w-full max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-text">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          The link may be old or mistyped. Here are the pages people look for
          most.
        </p>

        <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] transition-all hover:-translate-y-0.5"
              >
                <span>
                  <span className="block font-semibold text-foreground">
                    {p.title}
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {p.text}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-primary-text transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={ROUTES.PUBLIC.HOME}
            className="inline-flex h-12 items-center justify-center rounded-full bg-forest px-8 text-sm font-semibold text-white shadow-md transition-colors hover:bg-forest/90"
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-8 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Book a call
          </Link>
        </div>
      </div>
    </div>
  );
}
