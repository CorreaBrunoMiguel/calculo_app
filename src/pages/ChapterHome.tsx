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
      <div>
        <div style={{ marginBottom: 12 }}>
          <Link to={`/${volume.id}`}>← Voltar para {volume.title}</Link>
        </div>

        <Card>
          <strong>Acesso bloqueado</strong>
          <div style={{ opacity: 0.7, marginTop: 6 }}>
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
      <div>
        <div style={{ marginBottom: 12 }}>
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
      <div>
        <div style={{ marginBottom: 12 }}>
          <Link to={`/${volume.id}`}>← Voltar para {volume.title}</Link>
        </div>

        <Card>
          <strong>Volume bloqueado</strong>
          <div style={{ opacity: 0.7, marginTop: 6 }}>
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
    setInput(""); // opcional: te força a digitar a nova nota conscientemente
  }

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <Link to={`/${volume.id}`}>← Voltar para {volume.title}</Link>
      </div>

      <h1>
        {volume.title} — {chapter.id} {chapter.title}
      </h1>

      {/* Bloco de nota */}
      <Card
        style={{
          marginTop: 12,
          display: "flex",
          gap: 8,
          alignItems: "center",
          flexWrap: "wrap"
        }}
      >
        <strong>Nota:</strong>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="0 - 10"
          inputMode="decimal"
          disabled={locked}
          style={{
            width: 90,
            padding: "6px 8px",
            borderRadius: 8,
            border: "1px solid #ddd",
            opacity: locked ? 0.6 : 1
          }}
        />

        <Button onClick={handleSave} size="sm" disabled={locked}>
          {locked ? "Nota travada" : "Salvar"}
        </Button>

        <Button onClick={handleRetake} size="sm" variant="ghost" disabled={!existing}>
          Refazer prova
        </Button>

        {existing?.updatedAt && (
          <span style={{ marginLeft: "auto", opacity: 0.6, fontSize: 12 }}>
            Atualizada em {new Date(existing.updatedAt).toLocaleString()}
          </span>
        )}
      </Card>

      {existing?.attempts?.length ? (
        <Section title="Tentativas anteriores">
          <Card>
            <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6 }}>
              {existing.attempts.map((a, idx) => (
                <li key={idx}>
                  <strong>{a.grade.toFixed(1)}</strong>{" "}
                  <span style={{ opacity: 0.6, fontSize: 12 }}>
                    ({new Date(a.at).toLocaleString()})
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </Section>
      ) : null}

      {/* Markdown */}
      <div
        style={{
          border: "1px solid #eaeaea",
          borderRadius: 12,
          padding: 16,
          marginTop: 16
        }}
      >
        {content ? (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
        ) : (
          <div style={{ opacity: 0.6 }}>Carregando conteúdo...</div>
        )}
      </div>
    </div>
  );
}
