import { useRef, type ChangeEvent, type Dispatch, type SetStateAction } from "react";
import type { NotesState } from "../domain/notesTypes";
import Button from "./primitives/Button";
import { COPY } from "../copy";

type Props = {
  notes: NotesState;
  setNotes: Dispatch<SetStateAction<NotesState>>;
};

const SCHEMA = "studycalc-notes-v1";

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function isProbablyNotesState(v: unknown): v is NotesState {
  if (!isPlainObject(v)) return false;

  for (const vol of Object.values(v)) {
    if (vol == null) continue;
    if (!isPlainObject(vol)) return false;

    for (const ch of Object.values(vol)) {
      if (ch == null) continue;
      if (!isPlainObject(ch)) return false;

      const grade = (ch as any).grade;
      const updatedAt = (ch as any).updatedAt;

      if (typeof grade !== "number") return false;
      if (typeof updatedAt !== "string") return false;
    }
  }
  return true;
}

export default function NotesBackupPanel({ notes, setNotes }: Props) {
  const fileRef = useRef<HTMLInputElement | null>(null);

  function handleExport() {
    const payload = {
      schema: SCHEMA,
      exportedAt: new Date().toISOString(),
      notes
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json"
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;

    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    a.download = `studycalc-backup-${stamp}.json`;

    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleImportClick() {
    fileRef.current?.click();
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const raw = String(reader.result ?? "");
        const data = JSON.parse(raw);

        const incomingNotes = data?.notes && isPlainObject(data) ? data.notes : data;

        if (!isProbablyNotesState(incomingNotes)) {
          alert(COPY.backup.invalidFile);
          return;
        }

        setNotes(incomingNotes);
        alert(COPY.backup.importedOk);
      } catch {
        alert(COPY.backup.readFail);
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="backup-panel">
      <strong className="backup-panel__title">{COPY.backup.title}</strong>

      <Button onClick={handleExport} size="sm">
        {COPY.backup.exportButton}
      </Button>

      <Button onClick={handleImportClick} size="sm">
        {COPY.backup.importButton}
      </Button>

      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        onChange={handleFileChange}
        className="is-hidden"
      />

      <span className="backup-panel__hint">{COPY.backup.hint}</span>
    </div>
  );
}
