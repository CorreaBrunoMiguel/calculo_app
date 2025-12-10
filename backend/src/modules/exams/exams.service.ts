import { prisma } from "../../db/prisma.js";
import { parseExamMarkdown } from "./exam.parser.js";

type IngestInput = {
  volumeId: string;
  chapterCode: string;
  version: number;
  markdown: string;
};

export async function ingestExam({ volumeId, chapterCode, version, markdown }: IngestInput) {
  const parsed = parseExamMarkdown(markdown);

  // regra do contrato: primeira prova registrada é a oficial
  const existingOfficial = await prisma.exam.findFirst({
    where: { volumeId, chapterCode, isOfficial: true }
  });

  const isOfficial = !existingOfficial;

  const exam = await prisma.exam.create({
    data: {
      volumeId,
      chapterCode,
      version,
      isOfficial,
      rawMarkdown: markdown,
      canonicalJson: parsed.canonicalJson,
      questions: {
        create: parsed.questions.map((q) => ({
          code: q.code,
          domain: q.domain,
          kind: q.kind,
          prompt: q.prompt,
          expected: q.expected,
          tolerance: q.tolerance,
          rubric: q.rubric,
          maxPoints: q.maxPoints
        }))
      }
    },
    include: { questions: true }
  });

  return {
    id: exam.id,
    volumeId: exam.volumeId,
    chapterCode: exam.chapterCode,
    version: exam.version,
    isOfficial: exam.isOfficial,
    questionsCount: exam.questions.length
  };
}

export async function getOfficialExam(volumeId: string, chapterCode: string) {
  const exam = await prisma.exam.findFirst({
    where: { volumeId, chapterCode, isOfficial: true },
    include: { questions: { orderBy: { code: "asc" } } }
  });

  return exam;
}
