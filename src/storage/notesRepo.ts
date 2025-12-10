import type { NotesState } from "../domain/notesTypes";

export interface NotesRepository {
  load(): NotesState;
  save(state: NotesState): void;
}
