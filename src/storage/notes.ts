import type { VolumeId } from "../data/volumes";
import type { Attempt, ChapterGrade, NotesState } from "../domain/notesTypes";

export type { Attempt, ChapterGrade, NotesState };

const STORAGE_KEY = "studycalc-notes-v1";

export function loadNotes(): NotesState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as NotesState) : {};
  } catch {
    return {};
  }
}

export function saveNotes(state: NotesState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function upsertGrade(
  state: NotesState,
  volumeId: VolumeId,
  chapterId: string,
  grade: number
): NotesState {
  const now = new Date().toISOString();
  const volume = state[volumeId] ?? {};
  const existing = volume[chapterId];

  if (existing?.locked) return state;

  return {
    ...state,
    [volumeId]: {
      ...volume,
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
  const volume = { ...(state[volumeId] ?? {}) };
  delete volume[chapterId];

  return {
    ...state,
    [volumeId]: Object.keys(volume).length ? volume : undefined
  };
}

export function retakeChapter(
  state: NotesState,
  volumeId: VolumeId,
  chapterId: string
): NotesState {
  const now = new Date().toISOString();
  const volume = state[volumeId] ?? {};
  const existing = volume[chapterId];
  if (!existing) return state;

  const attempts: Attempt[] = [
    ...(existing.attempts ?? []),
    { grade: existing.grade, at: existing.updatedAt }
  ];

  return {
    ...state,
    [volumeId]: {
      ...volume,
      [chapterId]: {
        grade: -1, // pendente
        updatedAt: now,
        locked: false,
        attempts
      }
    }
  };
}
