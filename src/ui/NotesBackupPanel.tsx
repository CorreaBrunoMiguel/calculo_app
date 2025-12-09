import { useRef } from "react";
import type { NotesState } from "../storage/notes";

type Props = {
  notes: NotesState;
  setNotes: React.Dispatch<React.SetStateAction<NotesState>>;
};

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
      schema: "studycalc-notes-v1",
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

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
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
          alert("Arquivo inválido para backup de notas.");
          return;
        }

        setNotes(incomingNotes);
        alert("Backup importado com sucesso!");
      } catch {
        alert("Falha ao ler o arquivo de backup.");
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="backup-panel">
      <strong className="backup-panel__title">Backup das notas</strong>

      <button onClick={handleExport} className="btn btn--default btn--sm">
        Exportar JSON
      </button>

      <button onClick={handleImportClick} className="btn btn--default btn--sm">
        Importar JSON
      </button>

      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        onChange={handleFileChange}
        className="is-hidden"
      />

      <span className="backup-panel__hint">Dica: exporte antes de limpar o navegador.</span>
    </div>
  );
}
