// @ts-nocheck
"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/RadioGroup";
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
  Lock,
  Mail,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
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

const ScoreGauge = ({ score }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, score, { duration: 2, ease: "circOut" });
    return animation.stop;
    // `count` is a stable Framer Motion value; only `score` should restart the animation.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- count is stable motion value
  }, [score]);

  const needleRotation = (score / 100) * 180 - 90; // -90 to 90 degrees

  return (
    <div className="mx-auto flex w-full max-w-[360px] flex-col items-center gap-6">
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]">
        {/* Glow Effect */}
        <div className="pointer-events-none absolute inset-x-6 bottom-0 h-32 bg-forest/5 blur-3xl" />

        {/* SVG Arc */}
        <div className="absolute inset-x-6 bottom-4 top-4">
          <svg viewBox="0 0 200 110" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient
                id="gaugeGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#ef4444" /> {/* Red */}
                <stop offset="25%" stopColor="#f97316" /> {/* Orange */}
                <stop offset="50%" stopColor="#eab308" /> {/* Yellow */}
                <stop offset="75%" stopColor="#84cc16" /> {/* Lime */}
                <stop offset="100%" stopColor="#10b981" /> {/* Emerald */}
              </linearGradient>

              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Background Track */}
            <path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="18"
              strokeLinecap="round"
            />

            {/* Colored Arc */}
            <motion.path
              d="M 20 100 A 80 80 0 0 1 180 100"
              fill="none"
              stroke="url(#gaugeGradient)"
              strokeWidth="18"
              strokeLinecap="round"
              filter="url(#glow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: "circOut", delay: 0.1 }}
            />

            {/* Ticks/Decorations */}
            <g className="fill-slate-400 text-xs font-semibold opacity-70">
              <text x="20" y="118" textAnchor="middle">
                0
              </text>
              <text x="100" y="20" textAnchor="middle">
                50
              </text>
              <text x="180" y="118" textAnchor="middle">
                100
              </text>
            </g>
          </svg>

          {/* Needle */}
          <motion.div
            className="absolute bottom-[6%] left-1/2 z-20 h-[48%] w-1.5 origin-bottom rounded-full bg-slate-900 shadow-lg shadow-foreground/20"
            style={{ translateX: "-50%" }}
            initial={{ rotate: -90 }}
            animate={{ rotate: needleRotation }}
            transition={{
              type: "spring",
              stiffness: 55,
              damping: 14,
              delay: 0.3,
            }}
          >
            <div className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-card bg-slate-900 shadow-sm" />
            <div className="absolute bottom-0 left-1/2 z-10 h-9 w-9 -translate-x-1/2 translate-y-1/2 rounded-full border border-slate-700/60 bg-slate-900 shadow-md" />
          </motion.div>
        </div>
      </div>

      {/* Score Text */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
          Your Readiness Score
        </span>
        <div className="flex items-baseline justify-center gap-1.5">
          <motion.span className="text-5xl font-bold tabular-nums leading-none text-foreground sm:text-6xl">
            {rounded}
          </motion.span>
          <span className="text-xl font-semibold text-muted-foreground/70">
            /100
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export function QuizFlow({ onComplete, layout = "modal", onStepChange }) {
  const IntroHeading = layout === "page" ? "h1" : "h2";
  const [step, setStep] = useState("intro"); // intro, questions, email, results
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [email, setEmail] = useState("");
  const [sendPdf, setSendPdf] = useState(true);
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

  /** Go to the question after `fromIndex`, or to the email step after the last. */
  const advanceFrom = (fromIndex) => {
    const next = fromIndex + 1;
    if (next >= QUIZ_DATA.length) {
      setStep("email");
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

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const finalScore = calculateScore(answers);
    setScore(finalScore);
    setStep("results");
    setIsSubmitting(false);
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
                  "peer-data-[state=checked]:-translate-y-1 peer-data-[state=checked]:border-forest peer-data-[state=checked]:bg-forest/5 peer-data-[state=checked]:shadow-[4px_4px_0_0_hsl(var(--forest))] sm:peer-data-[state=checked]:shadow-[8px_8px_0_0_hsl(var(--forest))]",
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

  const handleBackFromEmail = () => {
    cancelPendingAdvance();
    setShowNextStep(true);
    setCurrentQIndex(QUIZ_DATA.length - 1);
    setStep("questions");
  };

  const renderEmailCapture = () => (
    <div className="py-1">
      {/* Top bar: back + progress */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBackFromEmail}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold uppercase tracking-widest text-forest">
            {QUIZ_DATA.length}/{QUIZ_DATA.length} done
          </span>
          <div className="flex gap-1" aria-hidden>
            {QUIZ_DATA.map((q, i) => (
              <motion.span
                key={q.id}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.04 * i }}
                className="h-2 w-3 border-[1.5px] border-border bg-forest sm:w-4"
              />
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5"
      >
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Almost there!
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
          Your score is ready. Tell us where to send it, with a roadmap built on
          your answers.
        </p>
      </motion.div>

      <div className="grid gap-5 sm:grid-cols-[0.9fr_1.1fr] sm:items-stretch">
        {/* Locked score teaser */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="rounded-2xl flex flex-col border border-border bg-card p-4 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Readiness score
            </span>
            <span className="inline-flex items-center gap-1 border border-border bg-muted px-1.5 py-0.5 text-xs font-bold uppercase text-foreground">
              <Lock className="h-3 w-3" /> Locked
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span
              aria-hidden
              className="select-none text-4xl font-bold tabular-nums leading-none text-foreground blur-[6px]"
            >
              72
            </span>
            <span className="text-base font-semibold text-muted-foreground">
              /100
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full border border-border bg-muted">
            <div className="h-full w-2/3 bg-forest/60 blur-[2px]" />
          </div>
          <ul className="mt-4 hidden space-y-2 sm:block">
            {[
              "Your maturity stage",
              "The 3 gaps holding you back",
              "Where to start first",
            ].map((t) => (
              <li
                key={t}
                className="flex items-start gap-2 text-[13px] font-medium leading-snug text-foreground/85"
              >
                <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                {t}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          onSubmit={handleEmailSubmit}
          className="flex flex-col gap-3.5"
        >
          <div>
            <Label
              htmlFor="quiz-email"
              className="mb-1.5 block text-sm font-bold text-foreground"
            >
              Work email
            </Label>
            <div className="group relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-forest" />
              <Input
                id="quiz-email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-2xl border border-border bg-card pl-11 text-base text-foreground caret-forest shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] transition-all placeholder:text-muted-foreground/80 focus-visible:border-forest focus-visible:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] focus-visible:ring-0"
              />
            </div>
          </div>

          <label
            htmlFor="sendPdf"
            className={cn(
              "flex cursor-pointer select-none items-center gap-3 border px-3 py-2.5 transition-colors",
              sendPdf
                ? "border-forest bg-forest/5"
                : "border-foreground/30 bg-card hover:border-border"
            )}
          >
            <input
              type="checkbox"
              id="sendPdf"
              checked={sendPdf}
              onChange={(e) => setSendPdf(e.target.checked)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-forest peer-focus-visible:ring-offset-2",
                sendPdf ? "border-forest bg-forest" : "border-border bg-card"
              )}
            >
              {sendPdf && (
                <CheckCircle2
                  className="h-3.5 w-3.5 text-white"
                  strokeWidth={3}
                />
              )}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold leading-tight text-foreground">
                Also send the AI Roadmap PDF
              </span>
              <span className="block text-xs text-muted-foreground">
                Includes our 2026 data strategy guide
              </span>
            </span>
          </label>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="mt-auto h-12 w-full rounded-2xl border border-border bg-forest text-base font-bold text-white shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] transition-all hover:-translate-y-0.5 hover:bg-forest hover:shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] active:translate-y-0 active:shadow-[0_18px_40px_-24px_rgba(15,23,42,0.28)] disabled:opacity-80"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Calculating score…
              </>
            ) : (
              <>
                Reveal my score
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="h-3 w-3" /> No spam. One email with your results.
          </p>
        </motion.form>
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
                "inline-flex items-center gap-2 border border-border px-4 py-1.5 text-sm font-bold tracking-wide",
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
          <p className="mt-4 text-xs text-muted-foreground">
            Full analysis sent to{" "}
            <span className="break-all font-bold text-foreground">{email}</span>
          </p>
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
          {step === "email" && renderEmailCapture()}
          {step === "results" && renderResults()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
