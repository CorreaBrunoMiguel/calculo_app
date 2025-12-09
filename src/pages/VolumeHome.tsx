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
import { isVolumeBlocked, PASS_THRESHOLD } from "../domain/blocking";
import { canAccessVolume, getPrerequisite } from "../domain/progression";
import { COPY } from "../copy";

const VOLUME_ABOUT: Record<VolumeId, { summary: string; outcomes: string[] }> = {
  calculo1: {
    summary:
      "Fundamentos de funções, limites, continuidade, derivadas e integração. Base essencial para toda a sequência de Cálculo.",
    outcomes: [
      "Modelar problemas com funções reais",
      "Aplicar limites e continuidade em análise local",
      "Dominar técnicas básicas de derivação e integração",
      "Interpretar aplicações geométricas e físicas iniciais"
    ]
  },
  calculo2: {
    summary:
      "Expansão para funções e integrais mais avançadas, com transição para conteúdos de várias variáveis.",
    outcomes: [
      "Aprofundar técnicas de integração",
      "Resolver problemas com EDOs básicas",
      "Introduzir ferramentas de cálculo multivariável"
    ]
  },
  calculo3: {
    summary: "Integrais múltiplas e cálculo vetorial em ênfase operacional e geométrica.",
    outcomes: [
      "Trabalhar com integrais duplas e triplas",
      "Aplicar teoremas fundamentais do cálculo vetorial",
      "Interpretar superfícies e campos em problemas reais"
    ]
  },
  calculo4: {
    summary:
      "Sequências, séries e tópicos finais avançados, consolidando maturidade matemática e técnica.",
    outcomes: [
      "Analisar convergência de sequências e séries",
      "Aplicar critérios clássicos de convergência",
      "Introduzir ferramentas associadas a séries de Fourier",
      "Consolidar a base para disciplinas teóricas e aplicadas"
    ]
  }
};

export default function VolumeHome() {
  const { volumeId } = useParams();
  const { notes } = useNotes();

  const volume = useMemo(() => VOLUMES.find((v) => v.id === volumeId), [volumeId]);

  if (!volume) return <div>{COPY.volume.notFound}</div>;

  const vId = volume.id as VolumeId;
  const manifest = getManifest(vId);

  const allowed = canAccessVolume(vId, notes);
  const prereq = getPrerequisite(vId);

  if (!allowed) {
    return (
      <div className="page">
        <h1 className="page-title">{volume.title}</h1>
        <p className="page-subtitle page-subtitle--tight">{volume.subtitle}</p>

        <Card className="mt-2">
          <strong>{COPY.volume.accessBlockedTitle}</strong>
          <div className="muted mt-1">{COPY.volume.accessBlockedBody(prereq)}</div>
        </Card>
      </div>
    );
  }

  if (!manifest) {
    return (
      <div className="page">
        <h1 className="page-title">{volume.title}</h1>
        <p className="page-subtitle page-subtitle--tight">{volume.subtitle}</p>
        <Card className="card--dashed">{COPY.volume.trackNotConfigured}</Card>
      </div>
    );
  }

  const vNotes = notes[manifest.volumeId];
  const stats = computeVolumeStats(manifest.chapters, vNotes);
  const blocked = isVolumeBlocked(manifest.chapters, vNotes);
  const next = blocked ? null : getNextChapter(manifest.chapters, vNotes);

  const about = VOLUME_ABOUT[manifest.volumeId];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{volume.title}</h1>
        <p className="page-subtitle">{volume.subtitle}</p>
      </div>

      {/* Contexto acadêmico do volume */}
      <Section title="Sobre este volume">
        <Card>
          <div className="muted">{about.summary}</div>
          <ul className="attempts-list mt-2">
            {about.outcomes.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </Card>
      </Section>

      {/* Desempenho */}
      <Section title="Desempenho do volume">
        <VolumeStatsPanel stats={stats} />
      </Section>

      {blocked && (
        <Card className="notice is-warn mt-2">
          <strong>{COPY.volume.blockedTitle}</strong>
          <div className="muted mt-1">{COPY.volume.blockedBody(PASS_THRESHOLD)}</div>
        </Card>
      )}

      {next && (
        <Section title={COPY.volume.recommendedTitle} subtitle={COPY.volume.recommendedSubtitle}>
          <Card>
            <Link to={`/${manifest.volumeId}/capitulo/${next.id}`} className="link-reset">
              <strong>{next.id}</strong> — {next.title}
              <div className="muted mt-1">
                Sugestão baseada no primeiro capítulo sem nota registrada.
              </div>
            </Link>
          </Card>
        </Section>
      )}

      <Section title={COPY.volume.chaptersSectionTitle(manifest.chapters.length)}>
        <ChapterTrack volumeId={manifest.volumeId} chapters={manifest.chapters} />
      </Section>
    </div>
  );
}
