export function BdPatternRivers({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <rect width="1200" height="500" fill="#006A4E" fillOpacity="0.18" />
      <circle cx="960" cy="140" r="105" fill="#F42A41" fillOpacity="0.85" />
      <path
        d="M0 320 C 240 240, 420 400, 680 310 C 900 235, 1050 360, 1200 290 L 1200 500 L 0 500 Z"
        fill="#006A4E"
        fillOpacity="0.55"
      />
      <path
        d="M0 390 C 260 320, 480 460, 760 385 C 960 330, 1090 430, 1200 375 L 1200 500 L 0 500 Z"
        fill="#006A4E"
        fillOpacity="0.85"
      />
      <path
        d="M0 280 C 260 205, 440 355, 700 270 C 920 198, 1060 310, 1200 248"
        fill="none"
        stroke="#C48B1C"
        strokeWidth="3"
        strokeDasharray="10 10"
        strokeOpacity="0.8"
      />
    </svg>
  );
}
