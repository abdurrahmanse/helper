/** Central cache-freshness presets so every query declares intent, not magic numbers. */
export const STALE_TIME = {
  realtime: 0,
  dynamic: 60 * 1000,
  content: 5 * 60 * 1000,
  static: 30 * 60 * 1000,
} as const;

export const GC_TIME = {
  default: 10 * 60 * 1000,
  long: 60 * 60 * 1000,
} as const;
