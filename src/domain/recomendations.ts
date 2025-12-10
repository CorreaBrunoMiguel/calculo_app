import type { Chapter } from "../data/types";
import type { ChapterGrade } from "../domain/notesTypes";
import { isValidGradeValue } from "./grades";

export function getNextChapter(
  chapters: Chapter[],
  notesByChapter: Record<string, ChapterGrade> | undefined
): Chapter | null {
  const ordered = [...chapters].sort((a, b) => a.order - b.order);

  for (const ch of ordered) {
    const g = notesByChapter?.[ch.id]?.grade;
    if (!isValidGradeValue(g)) return ch;
  }

  return ordered[ordered.length - 1] ?? null;
}
