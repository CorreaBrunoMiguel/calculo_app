import { Link } from "react-router-dom";
import { useState } from "react";

import type { Chapter } from "../data/types";
import type { VolumeId } from "../data/volumes";

import Card from "./primitives/Cards";
import { useNotes } from "../storage/useNotes";
import { upsertGrade } from "../domain/notesOps";

import { isValidGradeValue } from "../domain/grades";
import { canOpenChapter } from "../domain/access";

import { COPY } from "../copy";

type Props = {
  volumeId: VolumeId;
  chapters: Chapter[];
};

export default function ChapterTrack({ volumeId, chapters }: Props) {
  const { notes, setNotes } = useNotes();
  const ordered = [...chapters].sort((a, b) => a.order - b.order);
  const volumeNotes = notes[volumeId] ?? {};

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
    <ul className="chapter-track">
      {ordered.map((ch) => {
        const existing = volumeNotes[ch.id];
        const g = existing?.grade;

        const done = isValidGradeValue(g);
        const canOpen = canOpenChapter(volumeId, ch.id, notes);

        const isEditing = editingId === ch.id;
        const locked = existing?.locked === true && done;

        const titleNode = (
          <span className="chapter-card__title">
            <strong className="chapter-id">{ch.id}</strong>
            <span>{ch.title}</span>

            {done && <span className="chapter-meta">{COPY.chapterTrack.done}</span>}
            {!done && canOpen && <span className="chapter-meta">pendente</span>}
            {!canOpen && <span className="chapter-meta">{COPY.chapterTrack.blocked}</span>}
          </span>
        );

        return (
          <li key={ch.id} className="chapter-track__item">
            <Card
              className={["chapter-card", !canOpen ? "chapter-card--locked" : ""]
                .filter(Boolean)
                .join(" ")}
            >
              {canOpen ? (
                <Link to={`/${volumeId}/capitulo/${ch.id}`} className="chapter-link">
                  {titleNode}
                </Link>
              ) : (
                <span>{titleNode}</span>
              )}

              <span className="quick-grade">
                {isEditing ? (
                  <input
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    inputMode="decimal"
                    autoFocus
                    className="quick-grade__input"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commitEdit(ch.id);
                      if (e.key === "Escape") cancelEdit();
                    }}
                    onBlur={cancelEdit}
                  />
                ) : (
                  <strong
                    onClick={() => startEdit(ch.id)}
                    className={[
                      "quick-grade__value",
                      !done ? "quick-grade__value--pending" : "",
                      locked ? "quick-grade__value--locked" : ""
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    title={
                      locked ? COPY.chapterTrack.lockedTooltip : COPY.chapterTrack.clickToGrade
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
