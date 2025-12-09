import { Link } from "react-router-dom";
import { useState } from "react";

import type { Chapter } from "../data/types";
import type { VolumeId } from "../data/volumes";

import Card from "./primitives/Cards";
import { useNotes } from "../storage/useNotes";
import { upsertGrade } from "../storage/notes";

import { isVolumeBlocked } from "../domain/blocking";
import { isValidGradeValue } from "../domain/grades";
import { canOpenChapter } from "../domain/access";

type Props = {
  volumeId: VolumeId;
  chapters: Chapter[];
};

export default function ChapterTrack({ volumeId, chapters }: Props) {
  const { notes, setNotes } = useNotes();
  const ordered = [...chapters].sort((a, b) => a.order - b.order);
  const volumeNotes = notes[volumeId] ?? {};

  const blocked = isVolumeBlocked(chapters, volumeNotes as any);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<string>("");

  function startEdit(chapterId: string) {
    const existing = volumeNotes[chapterId];
    const locked = existing?.locked === true && isValidGradeValue(existing?.grade);

    if (locked) return;

    setEditingId(chapterId);

    const g = existing?.grade;
    setEditingValue(isValidGradeValue(g) ? String(g) : "");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingValue("");
  }

  function commitEdit(chapterId: string) {
    const n = Number(editingValue.replace(",", "."));
    if (!Number.isFinite(n) || n < 0 || n > 10) return;

    setNotes((prev) => upsertGrade(prev, volumeId, chapterId, n));
    cancelEdit();
  }

  return (
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        margin: 0,
        display: "grid",
        gap: 10
      }}
    >
      {ordered.map((ch) => {
        const existing = volumeNotes[ch.id];
        const g = existing?.grade;

        const done = isValidGradeValue(g);
        const canOpen = canOpenChapter(volumeId, ch.id, notes);

        const titleNode = (
          <>
            <strong style={{ marginRight: 8 }}>{ch.id}</strong>
            {ch.title}
            {done && <span style={{ marginLeft: 8, fontSize: 12, opacity: 0.6 }}>concluído</span>}
            {!canOpen && (
              <span style={{ marginLeft: 8, fontSize: 12, opacity: 0.6 }}>bloqueado</span>
            )}
          </>
        );

        const isEditing = editingId === ch.id;
        const locked = existing?.locked === true && done;

        return (
          <li key={ch.id}>
            <Card
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 12px",
                opacity: canOpen ? 1 : 0.5
              }}
            >
              {canOpen ? (
                <Link
                  to={`/${volumeId}/capitulo/${ch.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {titleNode}
                </Link>
              ) : (
                <span>{titleNode}</span>
              )}

              {/* Área de nota rápida */}
              <span>
                {isEditing ? (
                  <input
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    inputMode="decimal"
                    autoFocus
                    style={{
                      width: 70,
                      padding: "4px 6px",
                      borderRadius: 6,
                      border: "1px solid #ddd"
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commitEdit(ch.id);
                      if (e.key === "Escape") cancelEdit();
                    }}
                    onBlur={cancelEdit}
                  />
                ) : (
                  <strong
                    onClick={() => startEdit(ch.id)}
                    style={{
                      opacity: done ? 1 : 0.5,
                      cursor: locked ? "not-allowed" : "pointer",
                      userSelect: "none"
                    }}
                    title={
                      locked
                        ? "Nota travada. Use 'Refazer prova' no capítulo."
                        : "Clique para registrar nota"
                    }
                  >
                    {done ? g!.toFixed(1) : "-"}
                  </strong>
                )}
              </span>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
