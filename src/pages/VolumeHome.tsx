import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { VOLUMES, type VolumeId } from "../data/volumes";
import { getManifest } from "../data/manifests";
import ChapterTrack from "../ui/ChapterTrack";
import { useNotes } from "../storage/useNotes";
import { computeVolumeStats } from "../domain/stats";
import VolumeStatsPanel from "../ui/VolumesStatsPanel";
import { getNextChapter } from "../domain/recomendations";
import Card from "../ui/primitives/Cards";
import Section from "../ui/primitives/Sections";
import { isVolumeBlocked } from "../domain/blocking";
import { canAccessVolume, getPrerequisite } from "../domain/progression";

export default function VolumeHome() {
  const { volumeId } = useParams();
  const { notes } = useNotes();

  const volume = useMemo(() => VOLUMES.find((v) => v.id === volumeId), [volumeId]);

  if (!volume) return <div>Volume não encontrado.</div>;

  const vId = volume.id as VolumeId;
  const manifest = getManifest(vId);

  const allowed = canAccessVolume(vId, notes);
  const prereq = getPrerequisite(vId);

  if (!allowed) {
    return (
      <div>
        <h1>{volume.title}</h1>
        <p style={{ opacity: 0.7, marginTop: 0 }}>{volume.subtitle}</p>

        <Card style={{ marginTop: 12 }}>
          <strong>Volume bloqueado</strong>
          <div style={{ opacity: 0.7, marginTop: 6 }}>
            Você precisa concluir e ser aprovado em <strong>{prereq?.toUpperCase()}</strong> antes
            de acessar este volume.
          </div>
        </Card>
      </div>
    );
  }

  if (!manifest) {
    return (
      <div>
        <h1>{volume.title}</h1>
        <p style={{ opacity: 0.7, marginTop: 0 }}>{volume.subtitle}</p>
        <Card style={{ borderStyle: "dashed" }}>
          Trilha ainda não configurada para este volume.
        </Card>
      </div>
    );
  }

  const vNotes = notes[manifest.volumeId];
  const stats = computeVolumeStats(manifest.chapters, vNotes);
  const blocked = isVolumeBlocked(manifest.chapters, vNotes);
  const next = blocked ? null : getNextChapter(manifest.chapters, vNotes);

  return (
    <div>
      <h1>{volume.title}</h1>
      <p style={{ opacity: 0.7, marginTop: 0 }}>{volume.subtitle}</p>

      <VolumeStatsPanel stats={stats} />

      {blocked && (
        <Card style={{ marginTop: 12, borderColor: "#ddd" }}>
          <strong>Volume bloqueado</strong>
          <div style={{ opacity: 0.7, marginTop: 6 }}>
            Com as notas atuais, mesmo tirando 10 nos capítulos restantes, sua média final máxima
            fica abaixo de <strong>{PASS_THRESHOLD.toFixed(1)}</strong>.
            <br />
            Você precisa refazer uma prova já realizada antes de continuar.
          </div>
        </Card>
      )}

      {next && (
        <Section title="Capítulo recomendado" subtitle="primeiro ainda sem nota">
          <Card>
            <Link
              to={`/${manifest.volumeId}/capitulo/${next.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <strong>{next.id}</strong> — {next.title}
            </Link>
          </Card>
        </Section>
      )}

      <Section title={`Capítulos (${manifest.chapters.length})`}>
        <ChapterTrack volumeId={manifest.volumeId} chapters={manifest.chapters} notes={notes} />
      </Section>
    </div>
  );
}
