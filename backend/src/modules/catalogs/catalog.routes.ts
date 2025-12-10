import type { FastifyInstance } from "fastify";
import { prisma } from "../../db/prisma.js";

export async function catalogRoutes(app: FastifyInstance) {
  // Lista de volumes (resumo)
  app.get("/catalog/volumes", async () => {
    const volumes = await prisma.volume.findMany({
      orderBy: { order: "asc" },
      include: {
        _count: { select: { chapters: true } }
      }
    });

    return volumes.map((v) => ({
      id: v.id,
      title: v.title,
      order: v.order,
      chaptersCount: v._count.chapters
    }));
  });

  // Volume com capítulos
  app.get("/catalog/volumes/:volumeId", async (req, reply) => {
    const { volumeId } = req.params as { volumeId: string };

    const volume = await prisma.volume.findUnique({
      where: { id: volumeId },
      include: {
        chapters: { orderBy: { order: "asc" } }
      }
    });

    if (!volume) return reply.notFound("VOLUME_NOT_FOUND");

    return {
      id: volume.id,
      title: volume.title,
      order: volume.order,
      chapters: volume.chapters.map((c) => ({
        code: c.code,
        title: c.title,
        order: c.order
      }))
    };
  });

  // Capítulo isolado
  app.get("/catalog/chapters/:volumeId/:chapterCode", async (req, reply) => {
    const { volumeId, chapterCode } = req.params as {
      volumeId: string;
      chapterCode: string;
    };

    const chapter = await prisma.chapter.findUnique({
      where: {
        volumeId_code: {
          volumeId,
          code: chapterCode
        }
      }
    });

    if (!chapter) return reply.notFound("CHAPTER_NOT_FOUND");

    return {
      volumeId: chapter.volumeId,
      code: chapter.code,
      title: chapter.title,
      order: chapter.order
    };
  });
}
