// @ts-nocheck
"use client";

import { Button } from "@/components/ui/Button";
import { NAV_LINKS, SERVICE_CATEGORIES } from "@/lib/constants/navigation";
import { AnimatePresence, m as motion } from "@/lib/motion";
import {
  ChevronDown,
  Menu,
  X,
  Home,
  Layers,
  Building2,
  AppWindow,
  FileText,
  Users,
  Database,
  PieChart,
  Bot,
  Cpu,
  ShieldCheck,
  Cloud,
  Wrench,
  Briefcase,
  Globe,
} from "lucide-react";
import Image from "next/image";
import Link from "@/components/ui/AppLink";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MegaMenu } from "./MegaMenu";

const MOBILE_ICONS = {
  Home: Home,
  Services: Layers,
  Industries: Building2,
  Microsoft: AppWindow,
  Blog: FileText,
  "About Us": Users,
};

const SUB_ICONS = {
  Fabric: Database,
  "Power BI": PieChart,
  Copilot: Bot,
  "AI Foundry": Cpu,
  Purview: ShieldCheck,
  Azure: Cloud,
  DevOps: Wrench,
  "About Us": Users,
  Careers: Briefcase,
  "Contact Us": Globe,
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [expandedMobileMenus, setExpandedMobileMenus] = useState({});

  const toggleMobileMenu = (label, e) => {
    e.preventDefault();
    setExpandedMobileMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  useEffect(() => {
    // Only touch React state when the 20px threshold is actually crossed,
    // not on every scroll event, so the navbar doesn't re-render while
    // scrolling.
    let scrolled = window.scrollY > 20;
    setIsScrolled(scrolled);
    const handleScroll = () => {
      const next = window.scrollY > 20;
      if (next !== scrolled) {
        scrolled = next;
        setIsScrolled(next);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  const pathname = usePathname();
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // While the mobile menu is open: lock page scroll behind it, flag the root
  // so overlays (cookie banner, floating buttons) step aside, close on Escape,
  // and close if the viewport grows to desktop width (rotation / resize).
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const root = document.documentElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.dataset.mobileMenu = "open";
    const onKey = (e) => e.key === "Escape" && setIsMobileMenuOpen(false);
    const mq = window.matchMedia("(min-width: 960px)");
    const onMq = (e) => e.matches && setIsMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      delete root.dataset.mobileMenu;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [isMobileMenuOpen]);

  const handleMouseEnter = (label) => {
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      // No backdrop-blur here: a blurred fixed header forces the browser to
      // re-blur everything under it on every scroll frame. A near-opaque
      // background looks the same and costs nothing to composite.
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        isMobileMenuOpen
          ? "border-border/50 bg-background"
          : isScrolled || activeDropdown
            ? "border-border/50 bg-background/95 shadow-md"
            : "border-transparent bg-transparent"
      }`}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <nav
          aria-label="Main"
          className="flex h-16 items-center justify-between md:h-20"
        >
          {/* Logo */}
          <Link
            href="/"
            className="z-50 flex items-center gap-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <GrootLogo />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden h-full items-center gap-4 lg:flex xl:gap-7">
            {NAV_LINKS.map((link) => {
              const Icon = MOBILE_ICONS[link.label];
              return (
                <div
                  key={link.label}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => handleMouseEnter(link.label)}
                >
                  <Link
                    href={link.href}
                    className={`group relative flex items-center gap-1.5 whitespace-nowrap py-2 text-sm font-medium transition-colors duration-200 ${activeDropdown === link.label ? "text-forest" : "text-foreground/80 hover:text-forest"}`}
                  >
                    {Icon && (
                      <Icon
                        size={16}
                        className="hidden text-forest/80 transition-colors group-hover:text-forest xl:block"
                      />
                    )}
                    <span>{link.label}</span>
                    {link.hasDropdown && (
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          activeDropdown === link.label ? "rotate-180" : ""
                        }`}
                      />
                    )}
                    <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-forest transition-all duration-300 group-hover:w-full" />
                  </Link>

                  {/* Regular Dropdown for non-MegaMenu links (Microsoft uses MegaMenu like Services) */}
                  {link.hasDropdown &&
                    link.label !== "Services" &&
                    link.label !== "About Us" &&
                    link.label !== "Microsoft" &&
                    activeDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full z-50 w-64 rounded-xl border border-border bg-background py-4 shadow-xl"
                      >
                        {link.subLinks?.map((sub) => {
                          const SubIcon = SUB_ICONS[sub.label];
                          return (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              className="flex items-center gap-3 px-6 py-2.5 text-sm text-foreground/70 transition-all hover:bg-primary/5 hover:text-primary"
                            >
                              {SubIcon && (
                                <SubIcon size={16} className="text-forest/60" />
                              )}
                              <span>{sub.label}</span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden items-center gap-4 lg:flex">
            <Button asChild variant="hero" size="default">
              <Link href="/contact">Let&apos;s Connect</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-forest/5 lg:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mega Menu Dropdown (Services, Microsoft, About Us) */}
      <AnimatePresence>
        {(activeDropdown === "Services" ||
          activeDropdown === "Microsoft" ||
          activeDropdown === "About Us") && (
          <MegaMenu
            isOpen={true}
            onClose={() => setActiveDropdown(null)}
            menuType={activeDropdown}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            // Full-height, opaque panel below the header: nothing from the page
            // shows through, and long submenus scroll inside it.
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto overscroll-contain border-t border-border bg-background md:top-20 lg:hidden"
          >
            <div className="container mx-auto flex flex-col gap-1 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 sm:px-8">
              {NAV_LINKS.map((link) => {
                const Icon = MOBILE_ICONS[link.label];
                return (
                  <div key={link.label} className="flex flex-col">
                    <Link
                      href={link.hasDropdown ? "#" : link.href}
                      onClick={(e) => {
                        if (link.hasDropdown) {
                          toggleMobileMenu(link.label, e);
                        } else {
                          setIsMobileMenuOpen(false);
                        }
                      }}
                      aria-expanded={
                        link.hasDropdown
                          ? !!expandedMobileMenus[link.label]
                          : undefined
                      }
                      className={`flex min-h-[48px] items-center justify-between py-2 text-base font-medium transition-colors ${
                        expandedMobileMenus[link.label]
                          ? "text-forest"
                          : "text-foreground/80 hover:text-forest"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {Icon && <Icon size={18} className="text-forest/80" />}
                        <span>{link.label}</span>
                      </div>
                      {link.hasDropdown && (
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${
                            expandedMobileMenus[link.label] ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </Link>
                    <AnimatePresence>
                      {link.hasDropdown && expandedMobileMenus[link.label] && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mb-1 mt-1 flex flex-col gap-1 overflow-hidden border-l border-border pl-3"
                        >
                          {/* Simplified Services for mobile if needed, or just iterate sublinks */}
                          {/* The original code had a special check for Services to list sub-services differently.
                           However, NAV_LINKS doesn't have subLinks for Services (it has SERVICE_CATEGORIES which are more complex).
                           Navbar currently just shows categories.
                           Wait, NAV_LINKS for 'Services' does NOT have 'subLinks' in my definition?
                           Let's check navigation.js.
                        */}

                          {link.label === "Services" ? (
                            /* Fetching categories from somewhere? No, we should probably add them to NAV_LINKS or handle it here */
                            /* In my previous Navbar code, it hardcoded the list.
                           I should import SERVICE_CATEGORIES here if I want to iterate them,
                           OR rely on subLinks being present if I added them.
                           I did NOT add subLinks to 'Services' in NAV_LINKS in navigation.js.
                           So I need to import SERVICE_CATEGORIES to iterate.
                        */
                            // We will fix this by importing SERVICE_CATEGORIES from constants and iterating
                            <ServicesMobileMenu
                              setIsMobileMenuOpen={setIsMobileMenuOpen}
                            />
                          ) : (
                            link.subLinks?.map((sub) => {
                              const SubIcon = SUB_ICONS[sub.label];
                              return (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="flex min-h-[44px] items-center gap-3 py-2 text-[15px] font-medium text-foreground/80 transition-colors hover:text-forest"
                                >
                                  {SubIcon && (
                                    <SubIcon
                                      size={16}
                                      className="text-forest/60"
                                    />
                                  )}
                                  <span>{sub.label}</span>
                                </Link>
                              );
                            })
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
              <Button asChild variant="hero" size="lg" className="mt-4 w-full">
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Let&apos;s Connect
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

// Helper for mobile services to keep main component clean

const ServicesMobileMenu = ({ setIsMobileMenuOpen }) => {
  return (
    <div className="flex flex-col gap-3 py-2">
      {SERVICE_CATEGORIES.map((category) => {
        const Icon = category.icon;
        return (
          <div key={category.slug} className="flex flex-col gap-1.5">
            <Link
              href={category.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center gap-2 text-[15px] font-bold text-foreground/90 transition-colors hover:text-forest"
            >
              {Icon && <Icon size={16} className="text-forest/80" />}
              <span>{category.title}</span>
            </Link>

            {category.subServices && category.subServices.length > 0 && (
              <div className="ml-2 flex flex-col border-l-2 border-border/50 pl-4">
                {category.subServices.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={
                      sub.slug ? `${category.href}/${sub.slug}` : category.href
                    }
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex min-h-[40px] items-center py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:text-forest"
                  >
                    {sub.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const GrootLogo = () => (
  // Tightly cropped mark (same one the footer uses) so the logo's left edge
  // lines up with the page content instead of floating on built-in padding.
  <Image
    src="/svg/logo-tight.svg"
    alt="Groot Analytics Logo"
    width={126}
    height={50}
    className="block h-8 w-auto object-contain object-left md:h-9"
    priority
  />
);

export default Navbar;
