import Link from "next/link";
import { PlaneTakeoff } from "lucide-react";

export function RouteTicketTag({
  href,
  code,
  label,
  tag,
}: {
  href: string;
  code: string;
  label: string;
  tag: string;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex shrink-0 items-center gap-4 px-5 transition-opacity hover:opacity-90"
    >
      <span className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider text-amber-200">
        <PlaneTakeoff className="h-3 w-3 text-emerald-300" />
        BD → {code}
      </span>

      <span className="font-display text-sm font-extrabold tracking-tight text-white sm:text-base">
        {label}
      </span>

      <span className="rounded-full bg-[#F42A41] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
        {tag}
      </span>

      <span
        className="ml-2 h-2 w-2 shrink-0 rounded-full bg-[#F42A41]"
        aria-hidden="true"
      />
    </Link>
  );
}
