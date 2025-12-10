import type { VolumeId } from "../data/volumes";
import type { Attempt, ChapterGrade, NotesState } from "./notesTypes";

/**
 * Regras puras de atualização de notas.
 * Sem localStorage, sem API.
 * Perfeito para ser reaproveitado com backend/mocks.
 */

export function upsertGrade(
  state: NotesState,
  volumeId: VolumeId,
  chapterId: string,
  grade: number
): NotesState {
  const now = new Date().toISOString();
  const volume = state[volumeId] ?? {};
  const existing = (volume as Record<string, ChapterGrade>)[chapterId];

  if (existing?.locked) return state;

  return {
    ...state,
    [volumeId]: {
      ...(volume as Record<string, ChapterGrade>),
      [chapterId]: {
        grade,
        updatedAt: now,
        locked: true,
        attempts: existing?.attempts ?? []
      }
    }
  };
}

export function removeGrade(state: NotesState, volumeId: VolumeId, chapterId: string): NotesState {
  const volume = { ...(state[volumeId] ?? {}) } as Record<string, ChapterGrade>;
  delete volume[chapterId];

  const next: NotesState = { ...state };
  if (Object.keys(volume).length) {
    next[volumeId] = volume;
  } else {
    delete (next as any)[volumeId];
  }

  return next;
}

export function retakeChapter(
  state: NotesState,
  volumeId: VolumeId,
  chapterId: string
): NotesState {
  const now = new Date().toISOString();
  const volume = state[volumeId] ?? {};
  const existing = (volume as Record<string, ChapterGrade>)[chapterId];
  if (!existing) return state;

  const attempts: Attempt[] = [
    ...(existing.attempts ?? []),
    { grade: existing.grade, at: existing.updatedAt }
  ];

  return {
    ...state,
    [volumeId]: {
      ...(volume as Record<string, ChapterGrade>),
      [chapterId]: {
        grade: -1,
        updatedAt: now,
        locked: false,
        attempts
      }
    }
  };
}
