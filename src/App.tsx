import { RouterProvider } from "react-router-dom";
import { router } from "./app/routes";
import { NotesProvider } from "./storage/useNotes";

export default function App() {
  return (
    <NotesProvider>
      <RouterProvider router={router} />
    </NotesProvider>
  );
}
