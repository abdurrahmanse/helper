export function BdPatternSunburst({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <rect width="1000" height="500" fill="#006A4E" fillOpacity="0.16" />
      <circle
        cx="840"
        cy="250"
        r="320"
        fill="none"
        stroke="#006A4E"
        strokeWidth="2"
        strokeDasharray="12 10"
      />
      <circle
        cx="840"
        cy="250"
        r="240"
        fill="none"
        stroke="#C48B1C"
        strokeWidth="2"
      />
      <circle cx="840" cy="250" r="155" fill="#F42A41" fillOpacity="0.9" />
      <circle cx="140" cy="440" r="190" fill="#006A4E" fillOpacity="0.45" />
    </svg>
  );
}
