"use client";

import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { cn } from "@/src/lib/utils";

export function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentPropsWithoutRef<typeof OTPInput>) {
  return (
    <OTPInput
      containerClassName={cn("flex items-center gap-2", containerClassName)}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  );
}

export function InputOTPGroup({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center gap-2", className)} {...props} />;
}

export function InputOTPSlot({
  index,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { index: number }) {
  const ctx = React.useContext(OTPInputContext);
  const slot = ctx.slots[index];

  return (
    <div
      className={cn(
        "relative flex h-11 w-11 items-center justify-center rounded-lg border border-input bg-card font-mono text-base font-semibold transition-all",
        slot?.isActive && "ring-2 ring-ring border-primary",
        className
      )}
      {...props}
    >
      {slot?.char}
      {slot?.hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-pulse bg-foreground" />
        </div>
      )}
    </div>
  );
}
