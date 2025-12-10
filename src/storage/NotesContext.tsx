import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { PropsWithChildren } from "react";

import type { NotesState } from "../domain/notesTypes";
import type { NotesRepository } from "./notesRepo";
import { notesRepoLocal } from "./notesRepoLocal";

type NotesContextValue = {
  notes: NotesState;
  setNotes: React.Dispatch<React.SetStateAction<NotesState>>;
};

const NotesContext = createContext<NotesContextValue | null>(null);

type NotesProviderProps = PropsWithChildren<{
  repo?: NotesRepository;
}>;

export function NotesProvider({ children, repo = notesRepoLocal }: NotesProviderProps) {
  const [notes, setNotes] = useState<NotesState>(() => repo.load());

  useEffect(() => {
    repo.save(notes);
  }, [notes, repo]);

  const value = useMemo(() => ({ notes, setNotes }), [notes]);

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used within NotesProvider");
  return ctx;
}
