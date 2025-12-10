import type { NotesRepository } from "./notesRepo";
import { loadNotes, saveNotes } from "./notes";

export const notesRepoLocal: NotesRepository = {
  load: () => loadNotes(),
  save: (state) => saveNotes(state)
};
