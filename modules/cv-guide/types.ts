export interface CvSectionBlock {
  id: string;
  title: string;
  tag: string;
  guidance: string;
}

export interface AtsRuleItem {
  id: string;
  label: string;
  points: number;
}

export interface AtsScoreCardProps {
  rules: AtsRuleItem[];
  atsScore: number;
  checkedRules: string[];
  onToggleRule: (id: string) => void;
  isBn: boolean;
}
