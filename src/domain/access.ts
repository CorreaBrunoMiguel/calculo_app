import type { VolumeId } from "../data/volumes";
import { getManifest } from "../data/manifests";
import type { NotesState, ChapterGrade } from "../domain/notesTypes";

import { canAccessVolume } from "./progression";
import { isVolumeBlocked } from "./blocking";
import { isValidGradeValue } from "./grades";

export type ChapterAccessResult =
  | { ok: true }
  | {
      ok: false;
      reason:
        | "VOLUME_PREREQ"
        | "VOLUME_BLOCKED"
        | "CHAPTER_PREREQ"
        | "CHAPTER_NOT_FOUND"
        | "MANIFEST_NOT_FOUND";
    };

export function getChapterAccess(
  volumeId: VolumeId,
  chapterId: string,
  notes: NotesState
): ChapterAccessResult {
  // 1) pré-requisito entre volumes
  if (!canAccessVolume(volumeId, notes)) {
    return { ok: false, reason: "VOLUME_PREREQ" };
  }

  const manifest = getManifest(volumeId);
  if (!manifest) return { ok: false, reason: "MANIFEST_NOT_FOUND" };

  const ordered = [...manifest.chapters].sort((a, b) => a.order - b.order);
  const idx = ordered.findIndex((c) => c.id === chapterId);
  if (idx < 0) return { ok: false, reason: "CHAPTER_NOT_FOUND" };

  const vNotes = notes[volumeId] as Record<string, ChapterGrade> | undefined;
  const existing = vNotes?.[chapterId];
  const hasValidGrade = isValidGradeValue(existing?.grade);

  // 2) trilha interna do volume (não pular capítulos)
  if (idx > 0 && !hasValidGrade) {
    const prev = ordered[idx - 1];
    const prevGrade = vNotes?.[prev.id]?.grade;

    // Só exige o capítulo anterior se o atual ainda não foi concluído.
    if (!isValidGradeValue(prevGrade)) {
      return { ok: false, reason: "CHAPTER_PREREQ" };
    }
  }

  // 3) bloqueio matemático do volume
  const blocked = isVolumeBlocked(manifest.chapters, vNotes);

  // regra: se bloqueado, só pode abrir capítulo já concluído
  if (blocked && !hasValidGrade) {
    return { ok: false, reason: "VOLUME_BLOCKED" };
  }

  return { ok: true };
}

export function canOpenChapter(volumeId: VolumeId, chapterId: string, notes: NotesState) {
  return getChapterAccess(volumeId, chapterId, notes).ok;
}
