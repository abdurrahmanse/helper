"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ActionButtonProps extends Omit<ButtonProps, "asChild"> {
  href?: string;
  external?: boolean;
  loading?: boolean;
  loadingText?: string;
  showArrow?: boolean;
  pill?: boolean;
}

export function ActionButton({
  href,
  external = false,
  loading = false,
  loadingText,
  showArrow = false,
  pill = true,
  className,
  children,
  disabled,
  ...props
}: ActionButtonProps) {
  const classes = cn(pill && "rounded-full px-5", className);

  if (href) {
    if (external) {
      return (
        <Button asChild className={classes} {...props}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
            {showArrow && <ArrowUpRight className="h-4 w-4" />}
          </a>
        </Button>
      );
    }
    return (
      <Button asChild className={classes} {...props}>
        <Link href={href}>
          {children}
          {showArrow && <ArrowUpRight className="h-4 w-4" />}
        </Link>
      </Button>
    );
  }

  return (
    <Button
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          {loadingText ?? children}
        </>
      ) : (
        <>
          {children}
          {showArrow && <ArrowUpRight className="h-4 w-4" />}
        </>
      )}
    </Button>
  );
}
