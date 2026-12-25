export function BdPatternHorizon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <path
        d="M0 280 Q 320 210, 620 270 T 1200 220 L 1200 400 L 0 400 Z"
        fill="#006A4E"
        fillOpacity="0.65"
      />
      <circle cx="1000" cy="120" r="82" fill="#F42A41" fillOpacity="0.88" />
    </svg>
  );
}
