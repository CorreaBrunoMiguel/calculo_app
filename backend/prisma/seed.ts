import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const VOLUMES = [
  { id: "calculo1", title: "Cálculo I", order: 1, chapters: 17 },
  { id: "calculo2", title: "Cálculo II", order: 2, chapters: 17 },
  { id: "calculo3", title: "Cálculo III", order: 3, chapters: 11 },
  { id: "calculo4", title: "Cálculo IV", order: 4, chapters: 15 }
];

const makeCode = (i: number) => String(i).padStart(2, "0");

async function main() {
  for (const v of VOLUMES) {
    await prisma.volume.upsert({
      where: { id: v.id },
      update: { title: v.title, order: v.order },
      create: { id: v.id, title: v.title, order: v.order }
    });

    for (let i = 1; i <= v.chapters; i++) {
      const code = makeCode(i);

      await prisma.chapter.upsert({
        where: {
          volumeId_code: {
            volumeId: v.id,
            code
          }
        },
        update: {
          title: `Capítulo ${i}`,
          order: i
        },
        create: {
          volumeId: v.id,
          code,
          title: `Capítulo ${i}`,
          order: i
        }
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
