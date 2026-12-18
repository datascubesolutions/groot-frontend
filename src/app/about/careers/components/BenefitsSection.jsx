"use client";

import { m, useReducedMotion } from "framer-motion";
import {
  HeartHandshake,
  MonitorSmartphone,
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const BENEFITS = [
  {
    icon: HeartHandshake,
    title: "Top-Tier Compensation",
    desc: "We offer highly competitive base salaries and performance-based bonuses. We believe in rewarding elite talent with elite compensation packages.",
    perks: [
      "Competitive Base Salary",
      "Annual Performance Bonuses",
      "Transparent Pay Scales",
    ],
  },
  {
    icon: MonitorSmartphone,
    title: "Remote-First Environment",
    desc: "Work from anywhere in the world. We provide a comprehensive home office stipend, top-of-the-line equipment, and flexible hours to suit your lifestyle.",
    perks: [
      "Home Office Stipend",
      "Flexible Working Hours",
      "Top-Tier Hardware Provided",
    ],
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    desc: "Your growth is our growth. Enjoy an annual learning budget, Microsoft certification sponsorships, and dedicated time for skill development.",
    perks: [
      "Annual Learning Budget",
      "Paid Certifications",
      "Dedicated R&D Time",
    ],
  },
  {
    icon: Sparkles,
    title: "Sustainable Engineering",
    desc: "We do hard work, but we don't celebrate burnout. We enforce generous PTO, respect offline hours, and scope projects realistically.",
    perks: [
      "Generous Paid Time Off",
      "Respected Offline Hours",
      "Realistic Project Scoping",
    ],
  },
];

const STYLES = {
  section:
    "py-16 md:py-20 lg:py-24 bg-background relative overflow-hidden lg:flex lg:flex-col lg:justify-center",
  ambientLight:
    "absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none",
  container: "container mx-auto container-padding w-full",
  headerWrapper: "text-center mb-20 max-w-3xl mx-auto lg:mb-8 lg-short:mb-5",
  badgeWrapper:
    "inline-flex items-center gap-3 mb-8 mx-auto lg:mb-4 lg-short:mb-3",
  badgeText: "text-primary font-bold uppercase tracking-[0.2em] text-sm",
  badgeLine: "w-12 h-px bg-primary/60",
  heading:
    "text-4xl md:text-5xl lg:text-[clamp(2.75rem,4vw,3.75rem)] font-black tracking-tighter mb-6 text-foreground lg:mb-3 lg-short:text-[2.6rem]",
  subheading: "text-xl text-muted-foreground font-medium lg:text-lg",
  grid: "grid md:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-6 xl:gap-5 max-w-6xl xl:max-w-none mx-auto",
  card: "p-8 lg:p-10 xl:p-7 lg-short:p-6 rounded-[2.5rem] bg-card border border-border shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-primary/30 transition-all duration-500 flex flex-col group relative overflow-hidden text-center",
  cardHoverBg:
    "absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none",
  cardHeader:
    "flex flex-col items-center gap-6 mb-8 xl:gap-4 xl:mb-4",
  iconWrapper:
    "w-16 h-16 xl:w-12 xl:h-12 shrink-0 rounded-2xl bg-background border border-border/80 flex items-center justify-center text-primary shadow-sm group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-500 z-10 relative",
  cardTitle:
    "font-bold text-2xl lg:text-3xl xl:text-xl text-foreground tracking-tight group-hover:text-primary transition-colors",
  cardDesc:
    "text-muted-foreground font-medium leading-relaxed text-lg mb-8 relative z-10 flex-grow xl:text-[15px] xl:mb-4 lg-short:text-sm",
  perksList:
    "relative z-10 mt-auto pt-8 border-t border-border/50 xl:pt-4",
  perksInner: "mx-auto w-fit space-y-4 text-left xl:space-y-2",
  perkItem: "flex items-start gap-3 text-foreground/80 font-medium xl:text-sm",
  perkIcon: "w-5 h-5 text-forest shrink-0 mt-0.5",
};

export default function BenefitsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className={STYLES.section}>
      <div className={STYLES.ambientLight} aria-hidden="true" />

      <div className={STYLES.container}>
        <div className={STYLES.headerWrapper}>
          <div className={STYLES.badgeWrapper}>
            <span className={STYLES.badgeText}>Our Commitments</span>
            <span className={STYLES.badgeLine} aria-hidden="true" />
          </div>
          <h2 className={STYLES.heading}>What We Offer</h2>
          <p className={STYLES.subheading}>
            Equipping our team to deliver the highest tier of engineering
            without the burnout.
          </p>
        </div>

        <div className={STYLES.grid}>
          {BENEFITS.map((benefit, idx) => (
            <m.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: shouldReduceMotion ? 0 : idx * 0.1,
                duration: shouldReduceMotion ? 0.3 : 0.5,
              }}
              key={idx}
              className={STYLES.card}
            >
              <div className={STYLES.cardHoverBg} aria-hidden="true" />

              <div className={STYLES.cardHeader}>
                <div className={STYLES.iconWrapper} aria-hidden="true">
                  <benefit.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className={STYLES.cardTitle}>{benefit.title}</h3>
              </div>

              <p className={STYLES.cardDesc}>{benefit.desc}</p>

              <div className={STYLES.perksList}>
                <div className={STYLES.perksInner}>
                  {benefit.perks.map((perk, i) => (
                    <div key={i} className={STYLES.perkItem}>
                      <CheckCircle2 className={STYLES.perkIcon} />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
