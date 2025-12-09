import { Link } from "react-router-dom";
import type { Chapter } from "../data/types";
import type { VolumeId } from "../data/volumes";
import type { NotesState } from "../storage/notes";
import Card from "./primitives/Cards";

import { isVolumeBlocked } from "../domain/blocking";
import type { ChapterGrade } from "../storage/notes";
import { isValidGradeValue } from "../domain/grades";

type Props = {
  volumeId: VolumeId;
  chapters: Chapter[];
  notes: NotesState;
};

export default function ChapterTrack({ volumeId, chapters, notes }: Props) {
  const ordered = [...chapters].sort((a, b) => a.order - b.order);
  const volumeNotes = notes[volumeId] ?? {};

  const blocked = isVolumeBlocked(chapters, volumeNotes as Record<string, ChapterGrade>);

  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
      {ordered.map((ch) => {
        const g = volumeNotes[ch.id]?.grade;
        const done = isValidGradeValue(g);

        const canOpen = !blocked || done;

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

              <strong style={{ opacity: done ? 1 : 0.5 }}>{done ? g!.toFixed(1) : "-"}</strong>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
