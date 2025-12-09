import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { PropsWithChildren } from "react";
import type { NotesState } from "./notes";
import { loadNotes, saveNotes } from "./notes";

type NotesContextValue = {
  notes: NotesState;
  setNotes: React.Dispatch<React.SetStateAction<NotesState>>;
};

const NotesContext = createContext<NotesContextValue | null>(null);

export function NotesProvider({ children }: PropsWithChildren) {
  const [notes, setNotes] = useState<NotesState>(() => loadNotes());

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const value = useMemo(() => ({ notes, setNotes }), [notes]);

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) {
    throw new Error("useNotes must be used within NotesProvider");
  }
  return ctx;
}
