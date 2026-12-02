"use client";

import LazyLottie from "@/components/ui/LazyLottie";

/** @param {{ className?: string }} props */
export default function ContactAnimation({ className }) {
  return <LazyLottie src="/lottie/contact.json" className={className} />;
}
