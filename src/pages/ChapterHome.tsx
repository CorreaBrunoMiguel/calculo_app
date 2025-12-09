import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { VOLUMES, type VolumeId } from "../data/volumes";
import { getManifest } from "../data/manifests";
import { useNotes } from "../storage/useNotes";
import { upsertGrade, retakeChapter } from "../storage/notes";

import Button from "../ui/primitives/Button";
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
  const [input, setInput] = useState<string>("");

  const { notes, setNotes } = useNotes();

  const volume = useMemo(() => VOLUMES.find((v) => v.id === volumeId), [volumeId]);

  if (!volume) {
    return (
      <div className="page">
        <Card>{COPY.chapter.volumeNotFound}</Card>
      </div>
    );
  }

  const vId = volume.id as VolumeId;
  const manifest = getManifest(vId);
  const chapter = manifest?.chapters.find((ch) => ch.id === chapterId);

  const existing = chapterId ? notes[vId]?.[chapterId] : undefined;
  const locked = existing?.locked === true;

  const access = chapterId
    ? getChapterAccess(vId, chapterId, notes)
    : { ok: false as const, reason: "CHAPTER_NOT_FOUND" as const };

  const backLabel = COPY.chapter.backToVolume(volume.title);

  // --------- acesso negado ao capítulo ----------
  if (!access.ok) {
    const prereq = getPrerequisite(vId);

    return (
      <div className="page">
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

  // --------- sincroniza input com nota existente ----------
  useEffect(() => {
    const g = existing?.grade;
    if (isValidGradeValue(g)) setInput(String(g));
    else setInput("");
  }, [existing?.grade]);

  // --------- carrega markdown do capítulo ----------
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
      <div className="page">
        <div className="backlink">
          <Link to={`/${volume.id}`}>{backLabel}</Link>
        </div>
        <Card>{COPY.chapter.chapterNotFound}</Card>
      </div>
    );
  }

  // --------- bloqueio por viabilidade de média ----------
  const blocked = isVolumeBlocked(manifest.chapters ?? [], notes[vId]);
  const hasValidGrade = isValidGradeValue(existing?.grade);

  if (blocked && !hasValidGrade) {
    return (
      <div className="page">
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

  function handleSave() {
    if (locked) return;

    const n = Number(input.replace(",", "."));
    if (!Number.isFinite(n)) return;
    if (n < 0 || n > 10) return;

    setNotes((prev) => upsertGrade(prev, vId, chapter.id, n));
  }

  function handleRetake() {
    if (!existing) return;
    setNotes((prev) => retakeChapter(prev, vId, chapter.id));
    setInput("");
  }

  return (
    <div className="page">
      <div className="backlink">
        <Link to={`/${volume.id}`}>{backLabel}</Link>
      </div>

      <div className="page-header">
        <h1 className="page-title">{volume.title}</h1>
        <p className="page-subtitle">
          {chapter.id}. {chapter.title}
        </p>
      </div>

      <Card className="chapter-grade-card">
        <strong>{COPY.chapter.gradeLabel}</strong>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={COPY.chapter.gradePlaceholder}
          inputMode="decimal"
          disabled={locked}
          className="grade-input"
        />

        <Button onClick={handleSave} size="sm" disabled={locked}>
          {locked ? COPY.chapter.lockedButton : COPY.chapter.saveButton}
        </Button>

        <Button onClick={handleRetake} size="sm" variant="ghost" disabled={!existing}>
          {COPY.chapter.retakeButton}
        </Button>

        {existing?.updatedAt && (
          <span className="chapter-grade-updated">
            {COPY.chapter.updatedAt(new Date(existing.updatedAt).toLocaleString())}
          </span>
        )}
      </Card>

      {existing?.attempts?.length ? (
        <Section title={COPY.chapter.attemptsTitle}>
          <Card variant="tight">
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
