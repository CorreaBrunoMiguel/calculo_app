import type { VolumeId } from "../data/volumes";

export type Attempt = {
  grade: number;
  at: string;
};

export type ChapterGrade = {
  grade: number; // 0..10
  updatedAt: string; // ISO
  locked: boolean;
  attempts?: Attempt[];
};

export type NotesState = Partial<Record<VolumeId, Record<string, ChapterGrade>>>;
