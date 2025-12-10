import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { VOLUMES, type VolumeId } from "../data/volumes";
import { getManifest } from "../data/manifests";
import { useNotes } from "../storage/useNotes";

import Card from "../ui/primitives/Cards";
import Section from "../ui/primitives/Sections";
import { isValidGradeValue } from "../domain/grades";
import { isVolumeBlocked, PASS_THRESHOLD } from "../domain/blocking";

import { getChapterAccess } from "../domain/access";
import { getPrerequisite } from "../domain/progression";

import { COPY } from "../copy";

export default function ChapterHome() {
  const { volumeId, chapterId } = useParams();
  const [content, setContent] = useState<string>("");

  const { notes } = useNotes();

  const volume = useMemo(() => VOLUMES.find((v) => v.id === volumeId), [volumeId]);

  if (!volume) return <div>{COPY.chapter.volumeNotFound}</div>;

  const vId = volume.id as VolumeId;
  const manifest = getManifest(vId);
  const chapter = manifest?.chapters.find((ch) => ch.id === chapterId);

  const existing = chapterId ? notes[vId]?.[chapterId] : undefined;

  const access = chapterId
    ? getChapterAccess(vId, chapterId, notes)
    : { ok: false as const, reason: "CHAPTER_NOT_FOUND" as const };

  const backLabel = COPY.chapter.backToVolume(volume.title);

  if (!access.ok) {
    const prereq = getPrerequisite(vId);

    return (
      <div className="chapter-page">
        <div className="backlink">
          <Link to={`/${volume.id}`}>{backLabel}</Link>
        </div>

        <Card>
          <strong>{COPY.chapter.accessBlockedTitle}</strong>
          <div className="muted mt-1">
            {access.reason === "VOLUME_PREREQ" && <>{COPY.chapter.prereqBody(prereq)}</>}

            {access.reason === "VOLUME_BLOCKED" && <>{COPY.chapter.volumeBlockedBody}</>}

            {access.reason === "MANIFEST_NOT_FOUND" && <>{COPY.chapter.manifestNotFoundBody}</>}

            {access.reason === "CHAPTER_NOT_FOUND" && <>{COPY.chapter.chapterNotFound}</>}
          </div>
        </Card>
      </div>
    );
  }

  useEffect(() => {
    let alive = true;
    async function load() {
      if (!chapter) return;
      const mod = await chapter.md();
      if (alive) setContent(mod.default);
    }
    load();
    return () => {
      alive = false;
    };
  }, [chapter]);

  if (!manifest || !chapter) {
    return (
      <div className="chapter-page">
        <div className="backlink">
          <Link to={`/${volume.id}`}>{backLabel}</Link>
        </div>
        <div>{COPY.chapter.chapterNotFound}</div>
      </div>
    );
  }

  const blocked = isVolumeBlocked(manifest?.chapters ?? [], notes[vId]);
  const hasValidGrade = isValidGradeValue(existing?.grade);

  if (blocked && !hasValidGrade) {
    return (
      <div className="chapter-page">
        <div className="backlink">
          <Link to={`/${volume.id}`}>{backLabel}</Link>
        </div>

        <Card>
          <strong>{COPY.chapter.blockedTitle}</strong>
          <div className="muted mt-1">{COPY.chapter.blockedBody(PASS_THRESHOLD)}</div>
        </Card>
      </div>
    );
  }

  return (
    <div className="chapter-page">
      <div className="backlink">
        <Link to={`/${volume.id}`}>{backLabel}</Link>
      </div>

      <h1>{volume.title}</h1>
      <h2>Capítulo {chapter.id}</h2>

      {/* NOVA FASE: área de resultado read-only */}
      <Card className="chapter-grade-card">
        <strong>{COPY.chapter.gradeLabel}</strong>

        {hasValidGrade ? (
          <div className="muted mt-1">
            Nota registrada: <strong>{existing!.grade.toFixed(1)}</strong>
          </div>
        ) : (
          <div className="muted mt-1">
            Avaliação deste capítulo será feita por <strong>prova</strong> quando o backend estiver
            ativo.
          </div>
        )}

        {existing?.updatedAt && (
          <span className="chapter-grade-updated">
            {COPY.chapter.updatedAt(new Date(existing.updatedAt).toLocaleString())}
          </span>
        )}
      </Card>

      {/* Mantém histórico apenas como visualização local atual */}
      {existing?.attempts?.length ? (
        <Section title={COPY.chapter.attemptsTitle}>
          <Card>
            <ul className="attempts-list">
              {existing.attempts.map((a, idx) => (
                <li key={idx}>
                  <strong>{a.grade.toFixed(1)}</strong>{" "}
                  <span className="attempts-date">({new Date(a.at).toLocaleString()})</span>
                </li>
              ))}
            </ul>
          </Card>
        </Section>
      ) : null}

      <div className="markdown-box">
        {content ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        ) : (
          <div className="muted">{COPY.chapter.loadingContent}</div>
        )}
      </div>
    </div>
  );
}
