// @ts-nocheck
"use client";

import { QuizFlow } from "@/components/sections/QuizFlow";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "@/components/ui/AppLink";
import { useState } from "react";

export default function AssessmentPage() {
  const [step, setStep] = useState("intro");
  const wide = step === "results";

  return (
    <div className="min-h-screen bg-background pb-6 pt-[72px] md:pt-[88px]">
      <div className="container mx-auto px-2 sm:px-5">
        <div
          className={cn(
            "mx-auto transition-[max-width] duration-500",
            wide ? "max-w-6xl" : "max-w-3xl"
          )}
        >
          {/* Back Button */}
          <div className="mb-3">
            <Button
              asChild
              variant="ghost"
              className="min-h-[44px] px-2 text-muted-foreground hover:text-foreground"
            >
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>

          {/* Quiz Container */}
          <div className="relative">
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
    </div>
  );
}
