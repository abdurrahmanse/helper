export type VideoPlatform = "youtube" | "facebook";

export interface VideoGuide {
  id: string;
  title: string;
  platform: VideoPlatform;
  category:
    | "Direct Apply"
    | "CV & Profile"
    | "Work Visa & PR"
    | "Healthcare"
    | "Legal Process"
    | "Manpower Guide";
  duration: string;
  viewsLabel: string;
  publishedLabel: string;
  thumbnail: string;
  summary: string;
  chapters: { time: string; label: string }[];
  keyTakeaways: string[];
  externalUrl: string;
  /** Optional YouTube video ID (e.g. "dQw4w9WgXcQ") to render a live embedded player inside the modal */
  youtubeEmbedId?: string;
}

export interface VideoDetailModalProps {
  video: VideoGuide;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isBn: boolean;
}
