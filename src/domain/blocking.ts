import type { Chapter } from "../data/types";
import type { ChapterGrade } from "../domain/notesTypes";
import { computeVolumeStats } from "./stats";

export const PASS_THRESHOLD = 7;

export function isVolumeBlocked(
  chapters: Chapter[],
  notesByChapter: Record<string, ChapterGrade> | undefined
) {
  const stats = computeVolumeStats(chapters, notesByChapter, 10);

  if (stats.done === 0) return false;
  if (stats.maxPossible == null) return false;

  return stats.maxPossible < PASS_THRESHOLD;
}
