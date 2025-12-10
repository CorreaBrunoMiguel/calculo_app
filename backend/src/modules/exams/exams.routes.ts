import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { ingestExam, getOfficialExam } from "./exams.service.js";

const ingestSchema = z.object({
  volumeId: z.string().min(1),
  chapterCode: z.string().min(1),
  version: z.number().int().min(1),
  markdown: z.string().min(10)
});

export async function examsRoutes(app: FastifyInstance) {
  // Ingestão (protegida)
  app.post("/exams/ingest", async (req, reply) => {
    try {
      await req.jwtVerify();
    } catch {
      return reply.unauthorized();
    }

    const parsed = ingestSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.badRequest({ code: "INVALID_BODY", issues: parsed.error.issues });
    }

    const result = await ingestExam(parsed.data);
    return reply.send(result);
  });

  // Prova oficial do capítulo
  app.get("/volumes/:volumeId/chapters/:chapterCode/exam", async (req, reply) => {
    const { volumeId, chapterCode } = req.params as {
      volumeId: string;
      chapterCode: string;
    };

    const exam = await getOfficialExam(volumeId, chapterCode);
    if (!exam) return reply.notFound("EXAM_NOT_FOUND");

    return {
      id: exam.id,
      volumeId: exam.volumeId,
      chapterCode: exam.chapterCode,
      version: exam.version,
      canonicalJson: exam.canonicalJson
    };
  });
}
