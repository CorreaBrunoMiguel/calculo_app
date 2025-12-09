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
  // Validação leve: só garante que é objeto de objetos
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
    e.target.value = ""; // permite reimportar o mesmo arquivo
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
    <div
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: 12,
        padding: 14,
        display: "flex",
        gap: 8,
        alignItems: "center",
        flexWrap: "wrap"
      }}
    >
      <strong>Backup das notas</strong>

      <button
        onClick={handleExport}
        style={{
          padding: "6px 10px",
          borderRadius: 8,
          border: "1px solid #ddd",
          background: "white",
          cursor: "pointer"
        }}
      >
        Exportar JSON
      </button>

      <button
        onClick={handleImportClick}
        style={{
          padding: "6px 10px",
          borderRadius: 8,
          border: "1px solid #ddd",
          background: "white",
          cursor: "pointer"
        }}
      >
        Importar JSON
      </button>

      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      <span style={{ opacity: 0.6, fontSize: 12 }}>Dica: exporte antes de limpar o navegador.</span>
    </div>
  );
}
