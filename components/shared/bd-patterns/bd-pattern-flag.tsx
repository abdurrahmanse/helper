export function BdPatternFlag({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden bg-[#006A4E]/85 ${className ?? ""}`}
    >
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
      >
        <circle
          cx="600"
          cy="300"
          r="225"
          fill="#F42A41"
          className="hero-sun-breathe"
        />
      </svg>
    </div>
  );
}
