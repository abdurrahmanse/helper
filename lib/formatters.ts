import { format, addMonths } from "date-fns";

export function formatCurrencyUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCurrencyBDT(amount: number): string {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function estimateTargetDeparture(monthsFromNow: number): string {
  return format(addMonths(new Date(), monthsFromNow), "MMMM yyyy");
}

export function formatDisplayDate(date: Date): string {
  return format(date, "dd MMM yyyy");
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}
