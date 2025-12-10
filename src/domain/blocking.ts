import type { Chapter } from "../data/types";
import type { ChapterGrade } from "../domain/notesTypes";
import { computeVolumeStats } from "./stats";
import { isValidGradeValue } from "./grades";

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

// Novo: quando bloqueado, sugere a prova/nota mais baixa já registrada
export function getLowestGradedChapter(
  chapters: Chapter[],
  notesByChapter: Record<string, ChapterGrade> | undefined
): Chapter | null {
  if (!notesByChapter) return null;

  const ordered = [...chapters].sort((a, b) => a.order - b.order);

  let worst: { ch: Chapter; grade: number } | null = null;

  for (const ch of ordered) {
    const g = notesByChapter[ch.id]?.grade;
    if (!isValidGradeValue(g)) continue;

    if (!worst || g < worst.grade) {
      worst = { ch, grade: g };
    }
  }

  return worst?.ch ?? null;
}
