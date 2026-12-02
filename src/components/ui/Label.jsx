"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "@/lib/utils";

const Label = React.forwardRef(
  /**
   * @param {React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>} props
   * @param {React.ForwardedRef<React.ElementRef<typeof LabelPrimitive.Root>>} ref
   */
  ({ className, ...props }, ref) => (
    <LabelPrimitive.Root
      ref={ref}
      className={cn(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    />
  )
);
Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
export default Label;
