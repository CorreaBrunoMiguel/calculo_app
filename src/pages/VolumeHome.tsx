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

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">{volume.title}</h1>
        <p className="page-subtitle">{volume.subtitle}</p>
      </div>

      <VolumeStatsPanel stats={stats} />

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
