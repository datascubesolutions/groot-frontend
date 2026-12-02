"use client";

import { cn } from "@/lib/utils";
import * as React from "react";

const Input = React.forwardRef(
  /**
   * @param {React.ComponentPropsWithoutRef<"input">} props
   * @param {React.ForwardedRef<HTMLInputElement>} ref
   */
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
export default Input;
