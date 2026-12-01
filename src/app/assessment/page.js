// @ts-nocheck
"use client";

import { QuizFlow } from "@/components/sections/QuizFlow";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";

export default function AssessmentPage() {
  const [step, setStep] = useState("intro");
  const wide = step === "results";

  return (
    <main className="min-h-screen bg-background pb-6 pt-[72px] md:pt-[88px]">
      <div className="container mx-auto px-2 sm:px-5">
        <div
          className={cn(
            "mx-auto transition-[max-width] duration-500",
            wide ? "max-w-6xl" : "max-w-3xl"
          )}
        >
          {/* Back Button */}
          <div className="mb-3">
            <Link href="/">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Quiz Container */}
          <div className="relative overflow-hidden rounded-none border-[3px] border-foreground bg-card p-4 shadow-[8px_8px_0_0_hsl(var(--forest))] sm:p-6 md:p-8 md:shadow-[12px_12px_0_0_hsl(var(--forest))]">
            <QuizFlow layout="page" onStepChange={setStep} />
          </div>

          {/* Footer Info */}
          <div className="mt-6 text-center text-xs font-medium text-muted-foreground">
            <p>
              © 2026 Groot Analytics. Your data is handled securely according to
              our Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
