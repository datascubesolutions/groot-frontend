// @ts-nocheck
"use client";

import { siteConfig } from "@/config/site.config";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FOOTER_LINKS } from "@/lib/constants/navigation";
import {
  Linkedin,
  Mail,
  TrendingUp,
  Database,
  BarChart,
  Brain,
  Users,
  Briefcase,
  Globe,
  Building2,
  Lightbulb,
  FileText,
} from "lucide-react";
import { XLogo } from "@/components/icons/XLogo";
import Image from "next/image";
import Link from "@/components/ui/AppLink";

const FOOTER_ICONS = {
  "Define Your Roadmap": TrendingUp,
  "Build Your Foundation": Database,
  "Decision Intelligence": BarChart,
  "AI That Ships": Brain,
  "About Us": Users,
  Careers: Briefcase,
  "Contact Us": Globe,
  Industries: Building2,
  Solutions: Lightbulb,
  Blog: FileText,
};

export function Footer() {
  return (
    <footer className="bg-charcoal py-12 text-birch md:py-16">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12 grid items-start gap-12 md:mb-16 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-16">
          {/* Brand — top-aligned with Services / Company / Resources headings */}
          <div className="min-w-0">
            <ScrollReveal>
              <div className="mb-5 flex items-start">
                <GrootLogoLight />
              </div>
              <p className="mb-6 max-w-sm text-birch/70 md:mb-8">
                Turning messy data into intelligent decisions. Modern data
                platforms, advanced analytics, and AI-powered solutions.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/company/groot-analytics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-birch/10 transition-colors hover:bg-primary/20"
                  aria-label="Follow Groot Analytics on LinkedIn"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="https://twitter.com/grootanalytics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-birch/10 transition-colors hover:bg-primary/20"
                  aria-label="Follow Groot Analytics on X"
                >
                  <XLogo className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="mailto:hello@grootanalytics.com"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-birch/10 transition-colors hover:bg-primary/20"
                  aria-label="Email Groot Analytics at hello@grootanalytics.com"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Links — one container, one gap, so spacing between columns is equal */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:w-fit sm:grid-cols-3 sm:gap-x-16 xl:gap-x-20">
            <div className="col-span-2 min-w-0 sm:col-span-1">
              <ScrollReveal delay={0.1}>
                <h2 className="mb-4 font-semibold md:mb-5">Services</h2>
                <ul className="space-y-3">
                  {FOOTER_LINKS.services.map((link) => {
                    const Icon = FOOTER_ICONS[link.label];
                    return (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group flex items-start gap-2 text-birch/70 transition-all hover:translate-x-1 hover:text-primary-bright sm:whitespace-nowrap"
                        >
                          {Icon && (
                            <Icon
                              size={16}
                              className="mt-1 shrink-0 text-primary-bright/70 transition-colors group-hover:text-primary-bright"
                            />
                          )}
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </ScrollReveal>
            </div>

            <div className="min-w-0">
              <ScrollReveal delay={0.2}>
                <h2 className="mb-4 font-semibold md:mb-5">Company</h2>
                <ul className="space-y-3">
                  {FOOTER_LINKS.company.map((link) => {
                    const Icon = FOOTER_ICONS[link.label];
                    return (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group flex items-start gap-2 text-birch/70 transition-all hover:translate-x-1 hover:text-primary-bright sm:whitespace-nowrap"
                        >
                          {Icon && (
                            <Icon
                              size={16}
                              className="mt-1 shrink-0 text-primary-bright/70 transition-colors group-hover:text-primary-bright"
                            />
                          )}
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </ScrollReveal>
            </div>

            <div className="min-w-0">
              <ScrollReveal delay={0.3}>
                <h2 className="mb-4 font-semibold md:mb-5">Resources</h2>
                <ul className="space-y-3">
                  {FOOTER_LINKS.resources.map((link) => {
                    const Icon = FOOTER_ICONS[link.label];
                    return (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group flex items-start gap-2 text-birch/70 transition-all hover:translate-x-1 hover:text-primary-bright sm:whitespace-nowrap"
                        >
                          {Icon && (
                            <Icon
                              size={16}
                              className="mt-1 shrink-0 text-primary-bright/70 transition-colors group-hover:text-primary-bright"
                            />
                          )}
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <ScrollReveal delay={0.4}>
          <div className="flex flex-col items-center justify-between gap-4 border-t border-birch/10 pt-8 md:flex-row md:gap-6 md:pt-10">
            <p className="text-sm text-birch/60">
              © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
              {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-birch/60">
              <Link
                href="/privacy"
                className="inline-flex items-center transition-colors hover:text-primary-bright"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="inline-flex items-center transition-colors hover:text-primary-bright"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}

/** Footer mark: uses a tightly cropped copy of the logo so its left edge lines up with the footer text (the original SVG has ~33% blank padding on the left). */
const GrootLogoLight = () => (
  <Image
    src="/svg/logo-tight.svg"
    alt="Groot Analytics Logo"
    width={126}
    height={50}
    className="block h-9 w-auto object-contain object-left brightness-0 invert md:h-10"
  />
);

export default Footer;
