import { Link } from "react-router-dom";
import { VOLUMES } from "../data/volumes";
import { useNotes } from "../storage/useNotes";
import NotesBackupPanel from "../ui/NotesBackupPanel";
import Card from "../ui/primitives/Cards";

// Regras de progressão entre volumes
import { canAccessVolume, getPrerequisite, isVolumeApproved } from "../domain/progression";

export default function Home() {
  const { notes, setNotes } = useNotes();

  return (
    <div>
      <h1 style={{ marginBottom: 8 }}>Seu curso pessoal de Cálculo</h1>
      <p style={{ marginTop: 0, opacity: 0.7 }}>4 volumes, trilha por capítulos, notas e médias.</p>

      <div style={{ marginTop: 16 }}>
        <NotesBackupPanel notes={notes} setNotes={setNotes} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
          marginTop: 24
        }}
      >
        {VOLUMES.map((v) => {
          const allowed = canAccessVolume(v.id, notes);
          const prereq = getPrerequisite(v.id);
          const approved = isVolumeApproved(v.id, notes);

          return (
            <Card
              key={v.id}
              style={{
                padding: 16,
                opacity: allowed ? 1 : 0.5
              }}
            >
              {allowed ? (
                <Link to={`/${v.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{v.title}</div>
                  <div style={{ opacity: 0.6 }}>{v.subtitle}</div>

                  {approved && (
                    <div style={{ marginTop: 8, fontSize: 12, opacity: 0.7 }}>Aprovado ✅</div>
                  )}
                </Link>
              ) : (
                <div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{v.title}</div>
                  <div style={{ opacity: 0.6 }}>{v.subtitle}</div>

                  {prereq && (
                    <div style={{ marginTop: 8, fontSize: 12, opacity: 0.7 }}>
                      Requer aprovação em {prereq.toUpperCase()}
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
