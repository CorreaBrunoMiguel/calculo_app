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

export default function ChapterHome() {
  const { volumeId, chapterId } = useParams();
  const [content, setContent] = useState<string>("");
  const [input, setInput] = useState<string>("");

  const { notes, setNotes } = useNotes();

  const volume = useMemo(() => VOLUMES.find((v) => v.id === volumeId), [volumeId]);

  if (!volume) return <div>Volume não encontrado.</div>;

  const vId = volume.id as VolumeId;
  const manifest = getManifest(vId);
  const chapter = manifest?.chapters.find((ch) => ch.id === chapterId);

  const existing = chapterId ? notes[vId]?.[chapterId] : undefined;
  const locked = existing?.locked === true;

  const access = chapterId
    ? getChapterAccess(vId, chapterId, notes)
    : { ok: false as const, reason: "CHAPTER_NOT_FOUND" as const };

  if (!access.ok) {
    const prereq = getPrerequisite(vId);

    return (
      <div className="chapter-page">
        <div className="back-link">
          <Link to={`/${volume.id}`}>← Voltar para {volume.title}</Link>
        </div>

        <Card>
          <strong>Acesso bloqueado</strong>
          <div className="muted mt-1">
            {access.reason === "VOLUME_PREREQ" && (
              <>
                Você precisa ser aprovado em <strong>{prereq?.toUpperCase()}</strong> antes de
                continuar.
              </>
            )}

            {access.reason === "VOLUME_BLOCKED" && (
              <>Volume bloqueado pela viabilidade da média. Refaça uma prova anterior.</>
            )}

            {access.reason === "MANIFEST_NOT_FOUND" && <>Manifest do volume não encontrado.</>}

            {access.reason === "CHAPTER_NOT_FOUND" && <>Capítulo não encontrado.</>}
          </div>
        </Card>
      </div>
    );
  }

  useEffect(() => {
    const g = existing?.grade;
    if (isValidGradeValue(g)) setInput(String(g));
    else setInput("");
  }, [existing?.grade]);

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
        <div className="back-link">
          <Link to={`/${volume.id}`}>← Voltar para {volume.title}</Link>
        </div>
        <div>Capítulo não encontrado.</div>
      </div>
    );
  }

  const blocked = isVolumeBlocked(manifest?.chapters ?? [], notes[vId]);
  const hasValidGrade = isValidGradeValue(existing?.grade);

  if (blocked && !hasValidGrade) {
    return (
      <div className="chapter-page">
        <div className="back-link">
          <Link to={`/${volume.id}`}>← Voltar para {volume.title}</Link>
        </div>

        <Card>
          <strong>Volume bloqueado</strong>
          <div className="muted mt-1">
            Com as notas atuais, não é possível atingir {PASS_THRESHOLD.toFixed(1)} no final do
            volume.
            <br />
            Você precisa refazer uma prova anterior antes de continuar.
          </div>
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
    <div className="chapter-page">
      <div className="back-link">
        <Link to={`/${volume.id}`}>← Voltar para {volume.title}</Link>
      </div>

      <h1>{volume.title}</h1>
      <h2>Capítulo {chapter.id}</h2>

      <Card className="chapter-grade-card">
        <strong>Nota:</strong>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="0 - 10"
          inputMode="decimal"
          disabled={locked}
          className={["chapter-grade-input", locked ? "is-disabled" : ""].join(" ")}
        />

        <Button onClick={handleSave} size="sm" disabled={locked}>
          {locked ? "Nota travada" : "Salvar"}
        </Button>

        <Button onClick={handleRetake} size="sm" variant="ghost" disabled={!existing}>
          Refazer prova
        </Button>

        {existing?.updatedAt && (
          <span className="chapter-grade-updated">
            Atualizada em {new Date(existing.updatedAt).toLocaleString()}
          </span>
        )}
      </Card>

      {existing?.attempts?.length ? (
        <Section title="Tentativas anteriores">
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
          <div className="muted">Carregando conteúdo...</div>
        )}
      </div>
    </div>
  );
}
