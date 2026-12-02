"use client";

import { ArrowRight, Terminal } from "lucide-react";
import { useState } from "react";
import ApplicationModal from "./ApplicationModal";

export const JOBS = [
  {
    title: "Azure Data Engineer",
    experience: "3+ Years",
    type: "Full-Time",
    location: "Remote",
    desc: "Building data pipelines and infrastructure on Azure and Microsoft Fabric. Data Factory, Lakehouse implementation, source system integrations. 3+ years Azure experience. Strong SQL and Python.",
    subject: "Application: Azure Data Engineer",
    skills: ["Azure Data Factory", "Python", "PySpark", "SQL"],
  },
  {
    title: "Fabric Data Engineer",
    experience: "2+ Years",
    type: "Full-Time",
    location: "Remote",
    desc: "Microsoft Fabric implementations — Lakehouse, notebooks, pipelines, real-time analytics. 2+ years data engineering. Experience with Fabric, Databricks, or Spark environments.",
    subject: "Application: Fabric Data Engineer",
    skills: ["Microsoft Fabric", "OneLake", "Databricks", "Scala"],
  },
  {
    title: "Analytics Engineer",
    experience: "3+ Years",
    type: "Full-Time",
    location: "Remote",
    desc: "The layer between raw data and business consumption. Gold layer datasets, transformation logic, data quality, semantic model design. 3+ years analytics engineering. Strong SQL.",
    subject: "Application: Analytics Engineer",
    skills: ["dbt", "Snowflake", "SQL Server", "Data Modeling"],
  },
  {
    title: "Power BI Developer",
    experience: "3+ Years",
    type: "Full-Time",
    location: "Remote",
    desc: "Semantic models, DAX, reports that executives actually use. 3+ years Power BI. Strong DAX and data modeling fundamentals. Experience building semantic models, not just reports.",
    subject: "Application: Power BI Developer",
    skills: ["Power BI", "DAX", "Power Query", "Tabular Editor"],
  },
];

const STYLES = {
  section:
    "py-20 md:py-32 bg-background relative border-y border-border/50 overflow-hidden lg:flex lg:min-h-[calc(var(--fit-vh)-80px)] lg:flex-col lg:justify-center lg:py-8 lg-short:py-5",
  bgTopRight:
    "absolute top-0 right-0 w-[1200px] h-[1200px] bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.08),transparent_60%)] pointer-events-none",
  bgBottomLeft:
    "absolute bottom-0 left-[-20%] w-[1000px] h-[1000px] bg-[radial-gradient(circle_at_bottom_left,hsl(var(--forest)/0.05),transparent_60%)] pointer-events-none",
  container:
    "container mx-auto container-padding max-w-[90rem] relative z-10 w-full",
  gridOuter: "grid lg:grid-cols-12 lg:gap-8 xl:gap-10 items-center relative",
  stickyColumn: "lg:col-span-4 mb-16 lg:mb-0 hidden lg:flex flex-col",
  stickyCard:
    "relative p-10 rounded-[3rem] bg-card border border-border shadow-2xl overflow-hidden xl:aspect-[4/5] flex flex-col justify-center lg-short:p-8",
  spinnerBg: "absolute inset-0 z-0 opacity-10 flex items-center justify-center",
  spinner1:
    "w-[150%] h-[150%] border border-primary rounded-full animate-[spin_60s_linear_infinite]",
  spinner2:
    "absolute w-[120%] h-[120%] border border-foreground/50 rounded-full animate-[spin_40s_linear_infinite_reverse]",
  spinner3:
    "absolute w-[90%] h-[90%] border border-dashed border-primary/50 rounded-full animate-[spin_30s_linear_infinite]",
  stickyContent: "relative z-10",
  badgeWrapper: "inline-flex items-center gap-3 mb-8",
  badgeLine: "w-10 h-px bg-primary",
  badgeText: "text-primary font-bold uppercase tracking-[0.2em] text-sm",
  heading:
    "text-5xl lg:text-[clamp(3rem,4.4vw,4.5rem)] font-black tracking-tighter mb-6 text-foreground leading-[1] text-balance drop-shadow-sm lg-short:text-[3rem]",
  headingAccent:
    "text-transparent bg-clip-text bg-gradient-to-br from-[hsl(var(--groot-dark-primary))] via-forest to-foreground",
  paragraph:
    "text-xl text-muted-foreground font-medium text-balance leading-relaxed mb-10 lg:text-lg lg:mb-8 lg-short:text-base lg-short:mb-6",
  metricsWrapper: "flex items-center gap-6",
  metricNumber: "text-5xl font-black",
  metricDivider: "h-10 w-px bg-border flex-shrink-0",
  metricLabel:
    "text-sm font-bold text-muted-foreground uppercase tracking-widest",
  listColumn: "lg:col-span-8 grid gap-6 lg:grid-cols-2 lg:gap-4 relative z-10",
  mobileHeader: "lg:hidden mb-6 text-center",
  mobileHeading: "text-5xl font-black tracking-tighter mb-4 text-foreground",
  mobileDesc: "text-lg text-muted-foreground font-medium",
  jobCard:
    "group w-full text-left block relative p-8 md:p-10 lg:p-6 rounded-[2.5rem] bg-card/60 backdrop-blur-md border-[2px] border-border shadow-sm hover:shadow-[12px_12px_0_hsl(var(--forest))] transition-all duration-300 overflow-hidden hover:-translate-y-2 hover:border-forest hover:bg-card flex flex-col h-full focus-within:ring-4 focus-within:ring-forest/20 lg-short:p-5",
  jobCardHoverBg:
    "absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--forest)/0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
  jobCardInner: "flex flex-col justify-between relative z-10 flex-1",
  jobContent: "flex-1 w-full relative flex flex-col",
  pillsWrapper: "flex flex-wrap items-center gap-2",
  pillType:
    "px-5 py-2 lg:px-3 lg:py-1 rounded-full bg-forest text-forest-foreground tracking-[0.1em] uppercase text-xs lg:text-[10px] font-black shadow-sm",
  pillDefault:
    "px-5 py-2 lg:px-3 lg:py-1 rounded-full bg-background border border-border shadow-sm text-foreground tracking-[0.1em] uppercase text-xs lg:text-[10px] font-bold",
  pillExperience:
    "px-5 py-2 lg:px-3 lg:py-1 rounded-full bg-background border border-border shadow-sm text-foreground tracking-[0.1em] uppercase text-xs lg:text-[10px] font-bold flex items-center gap-2",
  pulseDot: "w-1.5 h-1.5 rounded-full bg-forest animate-pulse",
  jobTitle:
    "text-3xl md:text-4xl lg:text-[1.75rem] xl:text-3xl font-black mb-6 text-foreground group-hover:text-forest transition-colors duration-300 tracking-tight leading-[1.05] lg:mb-2 lg-short:text-[1.4rem] lg-short:mb-1.5",
  jobDesc:
    "text-muted-foreground font-medium text-lg lg:text-sm leading-relaxed max-w-2xl relative z-10 group-hover:text-foreground/80 transition-colors duration-300 mb-8 lg:mb-3 lg-short:text-[13px] lg-short:leading-snug lg-short:mb-2.5",
  skillsWrapper:
    "mt-auto pt-6 border-t border-border/50 flex flex-wrap gap-2 lg:gap-1.5 items-center lg:pt-3 lg-short:pt-2.5",
  skillIcon: "text-muted-foreground mr-1 w-4 h-4",
  skillPill:
    "px-3 py-1 lg:px-2 lg:py-0.5 lg:text-[11px] rounded-md bg-primary/5 text-muted-foreground border border-primary/10 text-xs font-semibold tracking-wide",
  cardHeader:
    "mb-8 flex items-start justify-between gap-4 lg:mb-4 lg-short:mb-2.5",
  actionBlock: "relative z-10 flex shrink-0 items-center gap-3",
  // Mouse/touch focus stays invisible; keyboard focus gets the site-wide
  // teal outline (see accessibility.css) so the selected job card is visible.
  stretchedButton:
    "absolute inset-0 z-20 rounded-[2.5rem] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[hsl(var(--groot-dark-primary))]",
  actionText:
    "hidden text-xs font-black text-muted-foreground uppercase tracking-widest group-hover:text-forest transition-colors 2xl:inline",
  actionButton:
    "flex items-center justify-center w-11 h-11 rounded-full bg-background border-[2px] border-border text-foreground group-hover:bg-forest group-hover:border-forest group-hover:text-forest-foreground transition-all duration-300",
  actionIcon: "group-hover:translate-x-1 transition-transform",
};

export default function OpenPositions() {
  const [selectedJob, setSelectedJob] = useState(
    /** @type {Record<string, any> | null} */ (null)
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  /** @param {Record<string, any>} job */
  const handleApply = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  return (
    <>
      <section className={STYLES.section}>
        <div className={STYLES.bgTopRight} aria-hidden="true" />
        <div className={STYLES.bgBottomLeft} aria-hidden="true" />

        <div className={STYLES.container}>
          <div className={STYLES.gridOuter}>
            <div className={STYLES.stickyColumn}>
              <div className={STYLES.stickyCard}>
                <div className={STYLES.spinnerBg} aria-hidden="true">
                  <div className={STYLES.spinner1} />
                  <div className={STYLES.spinner2} />
                  <div className={STYLES.spinner3} />
                </div>

                <div className={STYLES.stickyContent}>
                  <div className={STYLES.badgeWrapper}>
                    <span className={STYLES.badgeLine} aria-hidden="true" />
                    <span className={STYLES.badgeText}>Now Hiring</span>
                  </div>
                  <h2 className={STYLES.heading}>
                    Open <br aria-hidden="true" />
                    <span className={STYLES.headingAccent}>Positions.</span>
                  </h2>
                  <p className={STYLES.paragraph}>
                    Join an elite engineering culture building the world&apos;s
                    most robust data platforms on the Microsoft stack.
                  </p>

                  <div className={STYLES.metricsWrapper}>
                    <div className="text-foreground">
                      <span className={STYLES.metricNumber}>{JOBS.length}</span>
                    </div>
                    <div className={STYLES.metricDivider} aria-hidden="true" />
                    <p className={STYLES.metricLabel}>
                      Active Roles <br aria-hidden="true" /> Available Now
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className={STYLES.listColumn}>
              <div className={STYLES.mobileHeader}>
                <h2 className={STYLES.mobileHeading}>Open Positions</h2>
                <p className={STYLES.mobileDesc}>
                  Join an elite engineering culture.
                </p>
              </div>

              {JOBS.map((job) => (
                <article key={job.title} className={STYLES.jobCard}>
                  <div className={STYLES.jobCardHoverBg} aria-hidden="true" />

                  <div className={STYLES.jobCardInner}>
                    <div className={STYLES.jobContent}>
                      <div className={STYLES.cardHeader}>
                        <div className={STYLES.pillsWrapper}>
                          <span className={STYLES.pillType}>{job.type}</span>
                          <span className={STYLES.pillDefault}>
                            {job.location}
                          </span>
                          <span className={STYLES.pillExperience}>
                            <span
                              className={STYLES.pulseDot}
                              aria-hidden="true"
                            />{" "}
                            {job.experience}
                          </span>
                        </div>
                        <div className={STYLES.actionBlock} aria-hidden="true">
                          <span className={STYLES.actionText}>Apply Now</span>
                          <span className={STYLES.actionButton}>
                            <ArrowRight
                              size={20}
                              strokeWidth={2.5}
                              className={STYLES.actionIcon}
                            />
                          </span>
                        </div>
                      </div>

                      <h3 className={STYLES.jobTitle}>{job.title}</h3>

                      <p className={STYLES.jobDesc}>{job.desc}</p>

                      <div className={STYLES.skillsWrapper}>
                        <Terminal
                          className={STYLES.skillIcon}
                          aria-hidden="true"
                        />
                        {job.skills.map((skill) => (
                          <span key={skill} className={STYLES.skillPill}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* One full-card button keeps the whole card clickable
                      without nesting headings inside a <button>. */}
                  <button
                    type="button"
                    onClick={() => handleApply(job)}
                    className={STYLES.stretchedButton}
                  >
                    <span className="sr-only">
                      Apply for the {job.title} position
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        job={selectedJob}
      />
    </>
  );
}
