import type { VolumeId } from "./volumes";

export type Chapter = {
  id: string; // "01", "02"...
  title: string;
  order: number;
  md: () => Promise<{ default: string }>;
};

export type VolumeManifest = {
  volumeId: VolumeId;
  book: "Guidorizzi";
  chapters: Chapter[];
};
