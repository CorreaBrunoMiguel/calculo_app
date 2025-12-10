import { Link } from "react-router-dom";
import { VOLUMES, type VolumeId } from "../data/volumes";
import { getManifest } from "../data/manifests";
import { useNotes } from "../storage/useNotes";
import NotesBackupPanel from "../ui/NotesBackupPanel";
import Card from "../ui/primitives/Cards";
import Section from "../ui/primitives/Sections";
import { canAccessVolume, getPrerequisite, isVolumeApproved } from "../domain/progression";
import { getNextChapter } from "../domain/recomendations";
import { COPY } from "../copy";

type NextSuggestion = {
  volumeId: VolumeId;
  chapterId: string;
  chapterTitle: string;
  volumeTitle: string;
};

export default function Home() {
  const { notes, setNotes } = useNotes();

  const overview = (() => {
    const total = VOLUMES.length;
    const unlocked = VOLUMES.filter((v) => canAccessVolume(v.id, notes)).length;
    const approved = VOLUMES.filter((v) => isVolumeApproved(v.id, notes)).length;
    return { total, unlocked, approved };
  })();

  const nextSuggestion: NextSuggestion | null = (() => {
    for (const v of VOLUMES) {
      const allowed = canAccessVolume(v.id, notes);
      if (!allowed) continue;

      const manifest = getManifest(v.id as VolumeId);
      if (!manifest) continue;

      const vNotes = notes[manifest.volumeId];
      const next = getNextChapter(manifest.chapters, vNotes);
      if (!next) continue;

      return {
        volumeId: manifest.volumeId,
        chapterId: next.id,
        chapterTitle: next.title,
        volumeTitle: v.title
      };
    }
    return null;
  })();

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{COPY.home.title}</h1>
        <p className="page-subtitle">{COPY.home.subtitle}</p>
      </div>

      {/* Painel rápido de orientação */}
      <Card className="mt-2">
        <strong>Visão geral</strong>
        <div className="muted mt-1">
          {overview.approved}/{overview.total} volumes concluídos • {overview.unlocked}/
          {overview.total} volumes disponíveis
        </div>
      </Card>

      {/* Próximo passo */}
      <Section title="Seu próximo passo">
        <Card>
          {nextSuggestion ? (
            <Link
              to={`/${nextSuggestion.volumeId}/capitulo/${nextSuggestion.chapterId}`}
              className="link-reset"
            >
              <strong>{nextSuggestion.volumeTitle}</strong>
              <div className="muted mt-1">
                Capítulo {nextSuggestion.chapterId} — {nextSuggestion.chapterTitle}
              </div>
            </Link>
          ) : (
            <div className="muted">
              Nenhum capítulo sugerido no momento. Você pode revisar capítulos já avaliados ou
              iniciar um novo volume disponível.
            </div>
          )}
        </Card>
      </Section>

      {/* Como usar */}
      <Section title="Como funciona a trilha">
        <Card>
          <ul className="attempts-list">
            <li>
              As notas por capítulo serão calculadas via <strong>provas oficiais</strong>.
            </li>
            <li>
              Seu progresso será sincronizado com sua conta quando o backend estiver disponível.
            </li>
            <li>
              Volumes seguem <strong>pré-requisitos</strong> e podem ser bloqueados pela viabilidade
              da média.
            </li>
          </ul>
        </Card>
      </Section>

      {/* Backup mantém posição de recurso importante */}
      <Section title="Avançado (cache local)">
        <Card className="mb-2">
          <div className="muted">
            Este recurso existe enquanto o backend ainda não está ativo. Ele exporta/importa o{" "}
            <strong>cache local</strong> de progresso.
          </div>
        </Card>
        <NotesBackupPanel notes={notes} setNotes={setNotes} />
      </Section>

      {/* Grid original */}
      <div className="volumes-grid">
        {VOLUMES.map((v) => {
          const allowed = canAccessVolume(v.id, notes);
          const prereq = getPrerequisite(v.id);
          const approved = isVolumeApproved(v.id, notes);

          const cardClass = `volume-card${allowed ? "" : " is-locked"}`;

          return (
            <Card key={v.id} className={cardClass}>
              {allowed ? (
                <Link to={`/${v.id}`} className="link-reset">
                  <div className="volume-title">{v.title}</div>
                  <div className="volume-sub">{v.subtitle}</div>

                  {approved && <div className="volume-sub mt-1">{COPY.home.approvedBadge}</div>}
                </Link>
              ) : (
                <div>
                  <div className="volume-title">{v.title}</div>
                  <div className="volume-sub">{v.subtitle}</div>

                  {prereq && (
                    <div className="volume-sub mt-1">{COPY.home.requiresApprovalIn(prereq)}</div>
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
