import { useEffect, useState } from "react";
import type { NotesState } from "./notes";
import { loadNotes, saveNotes } from "./notes";

export function useNotes() {
  const [notes, setNotes] = useState<NotesState>(() => loadNotes());

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  return { notes, setNotes };
}
