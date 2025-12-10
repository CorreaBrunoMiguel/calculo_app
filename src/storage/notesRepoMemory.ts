import type { NotesRepository } from "./notesRepo";
import type { NotesState } from "./notes";

export function createNotesRepoMemory(initial?: NotesState): NotesRepository {
  let state = initial ?? ({} as NotesState);

  return {
    load: () => state,
    save: (next) => {
      state = next;
    }
  };
}
