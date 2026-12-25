export interface FounderMetricItem {
  readonly value: string;
  readonly label: string;
}

export interface FounderMetricsGridProps {
  metrics: readonly FounderMetricItem[];
}

export interface FounderPortraitCollageProps {
  name: string;
  role: string;
  locationBadge: string;
  isBn: boolean;
}

export interface FounderPromiseBannerProps {
  title: string;
  text: string;
  isBn: boolean;
}

export interface HeroMediaCollageProps {
  featuredBadge: string;
  featuredEyebrow: string;
  featuredTitle: string;
  miniCard1Title: string;
  miniCard1Sub: string;
  miniCard2Title: string;
  miniCard2Sub: string;
}

export interface HeroMetricItem {
  readonly value: string;
  readonly label: string;
}

export interface HeroMetricsStripProps {
  metrics: readonly HeroMetricItem[];
}

export interface LegalCommitmentsStripProps {
  doTitle: string;
  doList: readonly string[];
  dontTitle: string;
  dontList: readonly string[];
}

export type LegalPillarIconKey = "shield" | "key" | "lock";

export interface LegalPillarItem {
  iconKey: LegalPillarIconKey;
  tag: string;
  title: string;
  text: string;
}

export interface LegalPillarsGridProps {
  pillars: readonly LegalPillarItem[];
}

export interface LegalPageContent {
  banner: {
    eyebrow: string;
    title: string;
    description: string;
    badge: string;
  };
  pillars: LegalPillarItem[];
  doTitle: string;
  doList: string[];
  dontTitle: string;
  dontList: string[];
}
