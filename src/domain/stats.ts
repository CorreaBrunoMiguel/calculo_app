import type { Chapter } from "../data/types";
import type { ChapterGrade } from "../domain/notesTypes";
import { isValidGradeValue } from "./grades";

export type VolumeStats = {
  total: number;
  done: number;
  currentAvg: number | null;
  maxPossible: number | null;
};

export function computeVolumeStats(
  chapters: Chapter[],
  notesByChapter: Record<string, ChapterGrade> | undefined,
  maxGrade = 10
): VolumeStats {
  const total = chapters.length;
  const grades = chapters.map((ch) => notesByChapter?.[ch.id]?.grade);

  const doneGrades = grades.filter((g): g is number => isValidGradeValue(g, maxGrade));
  const done = doneGrades.length;

  const currentAvg = done > 0 ? doneGrades.reduce((a, b) => a + b, 0) / done : null;

  const remaining = total - done;

  const maxPossible =
    total > 0 ? (doneGrades.reduce((a, b) => a + b, 0) + remaining * maxGrade) / total : null;

  return { total, done, currentAvg, maxPossible };
}
