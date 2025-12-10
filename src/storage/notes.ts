import type { Attempt, ChapterGrade, NotesState } from "../domain/notesTypes";

export type { Attempt, ChapterGrade, NotesState };

const STORAGE_KEY = "studycalc-notes-v1";

/**
 * Infra local temporária.
 * Quando o backend chegar, isto vira:
 * - cache local
 * - ou pode ser removido se não existir modo offline.
 */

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
