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
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Seu curso pessoal de Cálculo</h1>
        <p className="page-subtitle">4 volumes, trilha por capítulos, notas e médias.</p>
      </div>

      <NotesBackupPanel notes={notes} setNotes={setNotes} />

      <div className="volumes-grid">
        {VOLUMES.map((v) => {
          const allowed = canAccessVolume(v.id, notes);
          const prereq = getPrerequisite(v.id);
          const approved = isVolumeApproved(v.id, notes);

          return (
            <Card key={v.id} className={`volume-card ${allowed ? "" : "is-locked"}`}>
              {allowed ? (
                <Link to={`/${v.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                  <div className="volume-title">{v.title}</div>
                  <div className="volume-sub">{v.subtitle}</div>
                  {approved && (
                    <div className="volume-sub" style={{ marginTop: 8 }}>
                      Aprovado ✅
                    </div>
                  )}
                </Link>
              ) : (
                <div>
                  <div className="volume-title">{v.title}</div>
                  <div className="volume-sub">{v.subtitle}</div>
                  {prereq && (
                    <div className="volume-sub" style={{ marginTop: 8 }}>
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
