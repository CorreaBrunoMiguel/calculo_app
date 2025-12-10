import { RouterProvider } from "react-router-dom";
import { router } from "./app/routes";
import { NotesProvider } from "./storage/useNotes";
import { notesRepoLocal } from "./storage/notesRepoLocal";

export default function App() {
  return (
    <NotesProvider repo={notesRepoLocal}>
      <RouterProvider router={router} />
    </NotesProvider>
  );
}
