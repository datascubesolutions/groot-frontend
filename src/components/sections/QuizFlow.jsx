// @ts-nocheck
"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup";
import { normalizePhone, PHONE_ERROR } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { Label } from "@radix-ui/react-label";
import {
  animate,
  AnimatePresence,
  m as motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  TrendingUp,
} from "lucide-react";
import Link from "@/components/ui/AppLink";
import { useEffect, useRef, useState } from "react";

// Question weights
const WEIGHTS = {
  q1_platform: 0.2,
  q2_reporting: 0.15,
  q3_pipelines: 0.15,
  q4_trust: 0.2,
  q5_ai: 0.15,
  q6_blocker: 0.1,
  q7_timeline: 0.05,
};

// Answer definitions
const QUIZ_DATA = [
  {
    id: "q1",
    question: "What best describes your current data platform?",
    weight: WEIGHTS.q1_platform,
    options: [
      { id: "no_platform", label: "We don't have one yet", points: 0 },
      {
        id: "spreadsheets",
        label: "Spreadsheets and manual processes",
        points: 15,
      },
      {
        id: "basic_cloud",
        label: "Basic cloud setup (Azure/AWS) but fragmented",
        points: 40,
      },
      {
        id: "modern_struggling",
        label: "Modern lakehouse (Fabric/Databricks) but struggling",
        points: 65,
      },
      { id: "mature", label: "Mature, governed platform", points: 100 },
    ],
  },
  {
    id: "q2",
    question:
      "How long does it take to answer a new business question with data?",
    weight: WEIGHTS.q2_reporting,
    options: [
      { id: "cant", label: "We can't — we don't have the data", points: 0 },
      { id: "days_weeks", label: "Days to weeks", points: 25 },
      { id: "hours", label: "Hours", points: 60 },
      { id: "minutes", label: "Minutes (self-service)", points: 100 },
    ],
  },
  {
    id: "q3",
    question:
      "How often do your data pipelines fail or require manual intervention?",
    weight: WEIGHTS.q3_pipelines,
    options: [
      { id: "daily", label: "Daily", points: 10 },
      { id: "weekly", label: "Weekly", points: 35 },
      { id: "monthly", label: "Monthly", points: 70 },
      { id: "rarely", label: "Rarely — they run themselves", points: 100 },
    ],
  },
  {
    id: "q4",
    question: "Does leadership trust your data enough to make decisions on it?",
    weight: WEIGHTS.q4_trust,
    options: [
      { id: "no_gut", label: "No — they still rely on gut feel", points: 0 },
      {
        id: "sometimes",
        label: "Sometimes — depends on the report",
        points: 35,
      },
      { id: "mostly", label: "Mostly — but there are gaps", points: 70 },
      { id: "yes", label: "Yes — data drives all decisions", points: 100 },
    ],
  },
  {
    id: "q5",
    question: "Where are you on your AI journey?",
    weight: WEIGHTS.q5_ai,
    options: [
      { id: "not_started", label: "Haven't started", points: 20 },
      { id: "exploring", label: "Exploring use cases", points: 45 },
      {
        id: "pilots_struggling",
        label: "Running pilots (but struggling)",
        points: 60,
      },
      { id: "production", label: "Some AI in production", points: 100 },
    ],
  },
  {
    id: "q6",
    question: "What's your biggest data challenge right now?",
    weight: WEIGHTS.q6_blocker,
    options: [
      {
        id: "no_platform",
        label: "No platform / starting from scratch",
        points: 10,
      },
      { id: "siloed", label: "Siloed systems (M&A, legacy)", points: 35 },
      {
        id: "quality_trust",
        label: "Data quality and trust issues",
        points: 40,
      },
      {
        id: "ai_stuck",
        label: "AI pilots not reaching production",
        points: 70,
      },
      { id: "no_expertise", label: "Lack of internal expertise", points: 50 },
    ],
  },
  {
    id: "q7",
    question: "How quickly do you need to show results?",
    weight: WEIGHTS.q7_timeline,
    options: [
      { id: "30_days", label: "30 days", points: 50 },
      { id: "90_days", label: "90 days", points: 75 },
      { id: "6_months", label: "6 months", points: 50 },
      { id: "no_timeline", label: "No specific timeline", points: 25 },
    ],
  },
];

// Gauge geometry (SVG user units). The arc runs from 0 (left) to 100 (right)
// over the top half of a circle; labels sit outside it so nothing is clipped.
const GAUGE = { cx: 130, cy: 132, r: 92, stroke: 16 };
// Same bands as getRecommendation(): ≤35 Foundation Gap, ≤65 Decision Gap, else AI Ready.
const GAUGE_BANDS = [
  { to: 35, color: "#f43f5e" }, // rose-500
  { to: 65, color: "#f59e0b" }, // amber-500
  { to: 100, color: "hsl(var(--forest))" },
];

const bandColor = (value) =>
  (GAUGE_BANDS.find((b) => value <= b.to) ?? GAUGE_BANDS[2]).color;

/** Point on the gauge arc for a 0–100 value, at radius `radius`. */
const gaugePoint = (value, radius) => {
  const angle = Math.PI * (1 - value / 100); // 180° → 0°
  return [
    GAUGE.cx + radius * Math.cos(angle),
    GAUGE.cy - radius * Math.sin(angle),
  ];
};

const arcPath = (from, to, radius = GAUGE.r) => {
  const [x1, y1] = gaugePoint(from, radius);
  const [x2, y2] = gaugePoint(to, radius);
  return `M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`;
};

const ScoreGauge = ({ score }) => {
  const value = Math.max(0, Math.min(100, Number(score) || 0));
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  // One motion value drives the number, the arc and the needle so they stay in step.
  const arcLength = useTransform(count, (v) => v / 100);
  const needleAngle = useTransform(count, (v) => (v / 100) * 180 - 90);
  const color = bandColor(value);

  useEffect(() => {
    const animation = animate(count, value, {
      duration: 1.6,
      ease: "circOut",
      delay: 0.2,
    });
    return animation.stop;
    // `count` is a stable Framer Motion value; only `value` should restart the animation.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- count is stable motion value
  }, [value]);

  const { cx, cy, r, stroke } = GAUGE;
  const ticks = Array.from({ length: 21 }, (_, i) => i * 5);
  const labels = [0, 25, 50, 75, 100];

  return (
    <div className="mx-auto w-full max-w-[360px] rounded-2xl border border-border bg-card px-4 pb-5 pt-4 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]">
      <svg
        viewBox="0 0 260 158"
        className="block h-auto w-full"
        role="img"
        aria-label={`Readiness score ${value} out of 100`}
      >
        {/* Faint band zones so the reader can see where the score falls */}
        {GAUGE_BANDS.map((band, i) => (
          <path
            key={band.to}
            d={arcPath(i === 0 ? 0 : GAUGE_BANDS[i - 1].to, band.to)}
            fill="none"
            stroke={band.color}
            strokeOpacity="0.14"
            strokeWidth={stroke}
          />
        ))}

        {/* Progress arc, coloured by the band the score lands in */}
        <motion.path
          d={arcPath(0, 100)}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          style={{ pathLength: arcLength }}
        />

        {/* Tick marks just outside the arc */}
        {ticks.map((t) => {
          const major = t % 25 === 0;
          const [x1, y1] = gaugePoint(t, r + stroke / 2 + 3);
          const [x2, y2] = gaugePoint(t, r + stroke / 2 + (major ? 9 : 6));
          return (
            <line
              key={t}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#94a3b8"
              strokeWidth={major ? 1.5 : 1}
              strokeLinecap="round"
            />
          );
        })}

        {/* Scale labels */}
        {labels.map((t) => {
          // 0 and 100 sit under the arc ends; the rest just outside the ticks.
          const [x, y] =
            t === 0 || t === 100
              ? [gaugePoint(t, r)[0], cy + stroke / 2 + 10]
              : gaugePoint(t, r + stroke / 2 + 19);
          return (
            <text
              key={t}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-500 text-[11px] font-semibold tabular-nums"
            >
              {t}
            </text>
          );
        })}

        {/* Needle */}
        {/* The transparent circle centres the group's box on the hub, so
            Framer's default centre origin rotates the needle about the hub. */}
        <motion.g style={{ rotate: needleAngle }}>
          <circle cx={cx} cy={cy} r={r - stroke - 6} fill="none" />
          <path
            d={`M ${cx - 4} ${cy} L ${cx} ${cy - (r - stroke - 6)} L ${cx + 4} ${cy} Z`}
            className="fill-slate-800"
          />
        </motion.g>
        <circle cx={cx} cy={cy} r="9" className="fill-slate-800" />
        <circle cx={cx} cy={cy} r="3.5" className="fill-white" />
      </svg>

      {/* Score */}
      <div className="mt-3 text-center">
        <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Your Readiness Score
        </span>
        <div className="mt-1 flex items-baseline justify-center gap-1">
          <motion.span
            className="text-5xl font-bold tabular-nums leading-none sm:text-6xl"
            style={{ color }}
          >
            {rounded}
          </motion.span>
          <span className="text-lg font-semibold text-muted-foreground">
            /100
          </span>
        </div>
      </div>
    </div>
  );
};

export function QuizFlow({ onComplete, layout = "modal", onStepChange }) {
  const IntroHeading = layout === "page" ? "h1" : "h2";
  const [step, setStep] = useState("intro"); // intro, questions, results
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [reportStatus, setReportStatus] = useState("idle"); // idle, sent, error, invalid-phone
  const [score, setScore] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showNextStep, setShowNextStep] = useState(false);
  const advanceTimeoutRef = useRef(null);

  useEffect(
    () => () => {
      if (advanceTimeoutRef.current) clearTimeout(advanceTimeoutRef.current);
    },
    []
  );

  useEffect(() => {
    onStepChange?.(step);
  }, [step, onStepChange]);

  // Clamp so a stray double-advance can never index past the last question.
  const safeQIndex = Math.min(Math.max(currentQIndex, 0), QUIZ_DATA.length - 1);
  const currentQuestion = QUIZ_DATA[safeQIndex];
  const progress = ((safeQIndex + 1) / QUIZ_DATA.length) * 100;

  const cancelPendingAdvance = () => {
    if (advanceTimeoutRef.current) {
      clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
  };

  /** Go to the question after `fromIndex`, or straight to the score after the last. */
  const advanceFrom = (fromIndex) => {
    const next = fromIndex + 1;
    if (next >= QUIZ_DATA.length) {
      // Read the latest answers: the final one was set in the same tick.
      setAnswers((latest) => {
        setScore(calculateScore(latest));
        return latest;
      });
      setStep("results");
    } else {
      setCurrentQIndex(next);
    }
  };

  const handleNext = () => {
    cancelPendingAdvance();
    setShowNextStep(false);
    advanceFrom(safeQIndex);
  };

  const handleAnswerSelect = (val) => {
    cancelPendingAdvance();
    setShowNextStep(false);
    // Capture the question being answered: the exiting card stays clickable
    // during its animation, so a relative "+1" could skip past the end.
    const answeredIndex = safeQIndex;
    setAnswers((prev) => ({ ...prev, [QUIZ_DATA[answeredIndex].id]: val }));
    advanceTimeoutRef.current = setTimeout(() => {
      advanceTimeoutRef.current = null;
      advanceFrom(answeredIndex);
    }, 500);
  };

  const handleBack = () => {
    cancelPendingAdvance();
    if (safeQIndex > 0) {
      setShowNextStep(true);
      setCurrentQIndex(safeQIndex - 1);
    } else {
      setStep("intro");
    }
  };

  const calculateScore = (finalAnswers) => {
    let totalScore = 0;
    QUIZ_DATA.forEach((q) => {
      const selectedOptionId = finalAnswers[q.id];
      const option = q.options.find((o) => o.id === selectedOptionId);
      if (option) {
        totalScore += option.points * q.weight;
      }
    });
    return Math.round(totalScore);
  };

  /**
   * Optional, after the score is shown: record the visitor's email and result
   * as a lead (same endpoint as the contact form) so the team can follow up
   * with the full report.
   */
  const handleReportRequest = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    // The backend rejects leads without a valid phone number.
    const normalizedPhone = normalizePhone(phone);
    if (!normalizedPhone) {
      setReportStatus("invalid-phone");
      document.getElementById("quiz-phone")?.focus();
      return;
    }
    const mailbox = email.split("@")[0];
    setIsSubmitting(true);
    const rec = getRecommendation(score);
    const answerLines = QUIZ_DATA.map((q) => {
      const option = q.options.find((o) => o.id === answers[q.id]);
      return `- ${q.question}: ${option?.label ?? "-"}`;
    }).join("\n");
    try {
      const response = await fetch(
        "https://us-central1-datascube-2b74e.cloudfunctions.net/contact_create",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              // The backend needs a name of at least 2 characters.
              name: mailbox.length >= 2 ? mailbox : email,
              email,
              phone: normalizedPhone,
              company: "",
              subject: "Data Readiness Assessment",
              message: `Requested the full Data Readiness report.\nScore: ${score}/100 (${rec.stage})\nRecommended: ${rec.bucket}\n\n${answerLines}`,
              source: "assessment",
            },
          }),
        }
      );
      if (!response.ok) throw new Error("Request failed");
      setReportStatus("sent");
    } catch {
      setReportStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderIntro = () => (
    <motion.div
      className="py-4 text-center sm:py-6"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="relative mx-auto max-w-xl overflow-hidden rounded-3xl border border-border/70 bg-card/95 px-5 py-7 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:px-8 sm:py-9">
        <div className="pointer-events-none absolute -left-20 -top-16 h-44 w-44 rounded-full bg-forest/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-16 h-52 w-52 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative z-10">
          <motion.span
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mb-4 inline-flex items-center rounded-full border border-forest/20 bg-forest/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-forest"
          >
            Free Maturity Check
          </motion.span>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-4"
          >
            {/* The page's main heading on /assessment; a section heading in the modal. */}
            <IntroHeading className="mb-2 text-[2rem] font-extrabold tracking-tight text-foreground sm:text-4xl md:text-[2.75rem]">
              Get Your <span className="text-forest">Data Readiness Score</span>
            </IntroHeading>
          </motion.div>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mb-8 max-w-xl text-base font-medium leading-relaxed text-muted-foreground sm:text-lg"
          >
            Answer 7 quick questions to find out:
          </motion.p>

          <ul className="mx-auto mb-9 max-w-md space-y-3.5 text-left sm:mb-10">
            {[
              "Where you stand on data maturity",
              "Your recommended starting point",
              "A personalized roadmap",
            ].map((text, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-3.5 rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/20 bg-forest/10 text-forest">
                  <CheckCircle2
                    className="h-[18px] w-[18px]"
                    strokeWidth={2.5}
                  />
                </div>
                <span className="text-base font-medium text-foreground/85 sm:text-lg">
                  {text}
                </span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-7 flex items-center justify-center gap-2 text-sm font-semibold text-muted-foreground sm:mb-8"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest/80 opacity-70"></span>
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-forest"></span>
            </span>
            Takes about 2 minutes
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              onClick={() => setStep("questions")}
              size="lg"
              className="group relative isolate w-full overflow-hidden rounded-xl bg-forest px-7 py-4 text-base font-bold text-white shadow-[0_12px_30px_-10px_rgba(6,95,70,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest/90 hover:shadow-[0_18px_35px_-12px_rgba(6,95,70,0.6)] sm:w-auto sm:min-w-[260px] sm:px-10 sm:py-6 sm:text-lg"
            >
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_40%,rgba(255,255,255,0.22),transparent_55%)]"
                animate={{ opacity: [0.35, 0.6, 0.35] }}
                transition={{
                  duration: 2.2,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
              />
              <span className="relative z-10 inline-flex items-center justify-center gap-2">
                <span>Start Assessment</span>
                <motion.span
                  className="inline-flex"
                  animate={{ x: [0, 2.5, 0] }}
                  transition={{
                    duration: 1.6,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                >
                  <ArrowRight className="h-5 w-5" />
                </motion.span>
              </span>
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );

  const renderQuestion = () => (
    <div className="px-0 py-2 sm:px-2 sm:py-4">
      <div className="mb-4 flex items-center justify-between sm:mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground/70">
          Question {safeQIndex + 1} of {QUIZ_DATA.length}
        </span>
      </div>

      <h3 className="mb-8 min-h-[4rem] text-2xl font-semibold leading-snug tracking-tight text-foreground md:text-[2rem]">
        {currentQuestion.question}
      </h3>

      <RadioGroup
        value={answers[currentQuestion.id]}
        onValueChange={handleAnswerSelect}
        className="mb-12 space-y-4"
      >
        {currentQuestion.options.map((option, index) => {
          const isSelected = answers[currentQuestion.id] === option.id;
          const letter = String.fromCharCode(65 + index);

          return (
            <div key={option.id}>
              <RadioGroupItem
                value={option.id}
                id={option.id}
                className="peer sr-only"
              />
              <Label
                htmlFor={option.id}
                className={cn(
                  "group relative flex cursor-pointer items-center justify-between overflow-hidden rounded-2xl border p-3 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] transition-all duration-300 sm:p-5 sm:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] md:p-6",
                  "peer-data-[state=checked]:-translate-y-1 peer-data-[state=checked]:border-forest peer-data-[state=checked]:bg-forest/5 peer-data-[state=checked]:shadow-[0_18px_40px_-20px_hsl(var(--forest)/0.45)]",
                  "hover:-translate-y-1 hover:border-border hover:bg-muted/50 hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] sm:hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)]",
                  "border-border bg-card"
                )}
              >
                <div className="relative z-10 flex w-full min-w-0 items-center gap-2 pr-2 sm:gap-4 sm:pr-8">
                  {/* Letter Key Box */}
                  <div
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-xl border-[2px] border-border text-xs font-bold transition-colors duration-300 sm:h-8 sm:w-8 sm:text-sm",
                      isSelected
                        ? "border-forest bg-forest text-white shadow-sm"
                        : "bg-muted text-muted-foreground group-hover:bg-foreground/10 group-hover:text-foreground/80"
                    )}
                  >
                    {letter}
                  </div>

                  {/* Option Label */}
                  <span
                    className={cn(
                      "w-full whitespace-normal break-words text-sm font-semibold leading-snug transition-colors duration-300 sm:text-lg",
                      isSelected
                        ? "text-forest"
                        : "text-foreground/80 group-hover:text-foreground"
                    )}
                  >
                    {option.label}
                  </span>
                </div>

                {/* Animated Checkmark */}
                <div
                  className={cn(
                    "relative z-10 ml-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-xl border-[2px] transition-all duration-300 sm:ml-0 sm:h-6 sm:w-6 sm:border",
                    isSelected
                      ? "border-forest bg-forest shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]"
                      : "border-border group-hover:border-forest"
                  )}
                >
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 25,
                        }}
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-white"
                          strokeWidth={3}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Subtle Background Interaction (Pulse on active) */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-forest/0 via-forest/5 to-forest/0 mix-blend-multiply"
                      initial={{ opacity: 0, x: "-100%" }}
                      animate={{ opacity: 1, x: "100%" }}
                      transition={{
                        duration: 1.5,
                        ease: "easeInOut",
                        repeat: Infinity,
                      }}
                    />
                  )}
                </AnimatePresence>
              </Label>
            </div>
          );
        })}
      </RadioGroup>

      <div className="flex items-center justify-between border-t border-slate-50 pt-6">
        <Button
          variant="ghost"
          onClick={handleBack}
          size="sm"
          className="px-4 text-muted-foreground/70 hover:bg-muted/50 hover:text-muted-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>
    </div>
  );

  const getRecommendation = (score) => {
    if (score <= 35) {
      return {
        stage: "Foundation Gap",
        bucket: "Fabric-Ready Foundation",
        href: "/microsoft/fabric",
        description:
          "Your data platform needs work before you can drive reliable insights or enable AI. You're not alone — most companies we work with start here.",
        issues: [
          "Platform fragmentation",
          "Pipeline reliability",
          "Data governance gaps",
        ],
        solution:
          "We deploy Azure + Fabric + Purview to give you a governed, production-grade data platform.",
        color: "text-rose-600",
        bgColor: "bg-card",
        borderColor: "border-border",
        progressColor: "bg-rose-500",
      };
    } else if (score <= 65) {
      return {
        stage: "Decision Gap",
        bucket: "Decision Intelligence Engine",
        href: "/microsoft/power-bi",
        description:
          "You have a foundation, but you're not getting the insights and trust you need from your data. Leadership is still making decisions on gut feel.",
        issues: [
          "Dashboards not trusted",
          "Self-service gaps",
          "Data quality concerns",
        ],
        solution:
          "We build Power BI dashboards on a semantic layer your leadership will actually trust.",
        color: "text-amber-600",
        bgColor: "bg-card",
        borderColor: "border-border",
        progressColor: "bg-amber-500",
      };
    } else {
      return {
        stage: "AI Ready",
        bucket: "Production-Grade AI Foundry",
        href: "/microsoft/ai-foundry",
        description:
          "Your foundation is solid — you're ahead of most. Now it's time to accelerate AI initiatives and get pilots into production.",
        issues: [
          "AI pilots not reaching production",
          "MLOps gaps",
          "Copilot readiness",
        ],
        solution:
          "We architect AI Foundry and Copilot on your governed data so pilots actually ship to production.",
        color: "text-forest",
        bgColor: "bg-forest/5",
        borderColor: "border-forest/20",
        progressColor: "bg-forest",
      };
    }
  };

  const renderResults = () => {
    const rec = getRecommendation(score);
    // On the full page there's room to lay the results out side by side so
    // they fit one screen; in the popup they stay stacked.
    const wide = layout === "page";
    return (
      <div
        className={cn(
          "grid gap-6 py-1",
          wide && "lg:grid-cols-[280px_1fr] lg:items-center lg:gap-10"
        )}
      >
        {/* Score column */}
        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-full max-w-[280px]">
            <ScoreGauge score={score} />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-4"
          >
            <div
              className={cn(
                "inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm font-bold tracking-wide",
                rec.bgColor,
                rec.color
              )}
            >
              <span
                className={cn("h-2.5 w-2.5 rounded-full", rec.progressColor)}
              />
              {rec.stage}
            </div>
          </motion.div>
          {reportStatus === "sent" ? (
            <p className="mt-4 text-sm text-muted-foreground" role="status">
              Thanks! We&apos;ll email your full report to{" "}
              <span className="break-all font-semibold text-foreground">
                {email}
              </span>
              .
            </p>
          ) : (
            <form
              onSubmit={handleReportRequest}
              className="mt-5 w-full max-w-[300px] text-left"
            >
              <Label
                htmlFor="quiz-email"
                className="mb-1.5 block text-sm font-semibold text-foreground"
              >
                Email me the full report
              </Label>
              <Input
                id="quiz-email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mb-2 h-11 w-full rounded-xl"
              />
              <div className="flex gap-2">
                <Input
                  id="quiz-phone"
                  type="tel"
                  autoComplete="tel"
                  aria-label="Phone number"
                  placeholder="Phone number"
                  required
                  aria-invalid={reportStatus === "invalid-phone"}
                  aria-describedby="quiz-report-hint"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (reportStatus === "invalid-phone")
                      setReportStatus("idle");
                  }}
                  className="h-11 min-w-0 flex-1 rounded-xl"
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  aria-label="Send report"
                  className="h-11 shrink-0 rounded-xl bg-forest px-4 text-white hover:bg-forest/90"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <p
                id="quiz-report-hint"
                className={cn(
                  "mt-1.5 text-xs",
                  reportStatus !== "idle"
                    ? "text-destructive"
                    : "text-muted-foreground"
                )}
                role={reportStatus !== "idle" ? "alert" : undefined}
              >
                {reportStatus === "error"
                  ? "Couldn't send right now. Please try again."
                  : reportStatus === "invalid-phone"
                    ? PHONE_ERROR
                    : "Optional. One email with your results, no spam."}
              </p>
            </form>
          )}
        </motion.div>

        {/* Details column */}
        <div className="flex min-w-0 flex-col gap-4">
          {/* Overview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-border bg-card p-4 sm:p-5"
          >
            <h4 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground">
              <span className="inline-block h-4 w-1 bg-forest" />
              Overview
            </h4>
            <p className="text-[15px] font-medium leading-relaxed text-foreground/80">
              {rec.description}
            </p>
            <div className="mt-4 border-t border-foreground/10 pt-3">
              <h5 className="mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Key improvements required
              </h5>
              <ul className="grid gap-2 sm:grid-cols-3">
                {rec.issues.map((issue) => (
                  <li
                    key={issue}
                    className="flex items-start gap-2 text-sm font-semibold leading-snug text-foreground/85"
                  >
                    <CheckCircle2
                      className={cn("mt-0.5 h-4 w-4 shrink-0", rec.color)}
                    />
                    {issue}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Recommendation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="rounded-2xl relative overflow-hidden border border-border bg-gradient-to-br from-slate-900 via-forest to-slate-900 p-4 text-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] sm:p-5"
          >
            <TrendingUp
              size={110}
              className="pointer-events-none absolute -right-3 -top-3 opacity-10"
            />
            <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <h4 className="mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Recommended starting point
                </h4>
                <h3 className="mb-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {rec.bucket}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {rec.solution}
                </p>
              </div>
              <Link
                href={rec.href}
                className="rounded-2xl inline-flex shrink-0 items-center justify-center gap-2 border border-white/20 bg-white px-5 py-3 text-sm font-bold text-forest transition-transform hover:-translate-y-0.5"
              >
                Explore solution
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            className="grid gap-3 sm:grid-cols-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <a
              href="/ai-roadmap.pdf"
              download="Groot_Data_AI_Roadmap.pdf"
              className="rounded-2xl flex items-center justify-center gap-2 border border-border bg-forest px-4 py-3 text-sm font-bold text-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] sm:text-base"
            >
              <Download className="h-5 w-5 shrink-0" />
              Download AI Roadmap
            </a>
            <Link
              href="/contact"
              className="rounded-2xl flex items-center justify-center gap-2 border border-border bg-card px-4 py-3 text-sm font-bold text-foreground shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] sm:text-base"
            >
              <Calendar className="h-5 w-5 shrink-0" />
              Book a 30-min call
            </Link>
          </motion.div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={cn(
        "mx-auto",
        layout === "page" && step === "results" ? "max-w-none" : "max-w-3xl"
      )}
    >
      {/* Top-Mounted Premium Progress Bar */}
      {step === "questions" && (
        <div className="fixed left-0 right-0 top-0 z-50 h-[3px] bg-muted">
          <motion.div
            className="h-full bg-forest"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: "circOut" }}
          />
        </div>
      )}
      <AnimatePresence mode="wait">
        <motion.div
          key={step === "questions" ? `${step}-${safeQIndex}` : step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {step === "intro" && renderIntro()}
          {step === "questions" && renderQuestion()}
          {step === "results" && renderResults()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
