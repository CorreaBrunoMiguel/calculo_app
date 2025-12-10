-- CreateEnum
CREATE TYPE "QuestionKind" AS ENUM ('NUMERIC', 'OPEN');

-- CreateTable
CREATE TABLE "Exam" (
    "id" TEXT NOT NULL,
    "volumeId" TEXT NOT NULL,
    "chapterCode" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "isOfficial" BOOLEAN NOT NULL DEFAULT false,
    "rawMarkdown" TEXT NOT NULL,
    "canonicalJson" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Exam_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Question" (
    "id" TEXT NOT NULL,
    "examId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "kind" "QuestionKind" NOT NULL,
    "prompt" TEXT NOT NULL,
    "expected" DOUBLE PRECISION,
    "tolerance" DOUBLE PRECISION,
    "rubric" TEXT,
    "maxPoints" DOUBLE PRECISION NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Question_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Exam_volumeId_chapterCode_isOfficial_idx" ON "Exam"("volumeId", "chapterCode", "isOfficial");

-- CreateIndex
CREATE UNIQUE INDEX "Exam_volumeId_chapterCode_version_key" ON "Exam"("volumeId", "chapterCode", "version");

-- CreateIndex
CREATE INDEX "Question_domain_kind_idx" ON "Question"("domain", "kind");

-- CreateIndex
CREATE UNIQUE INDEX "Question_examId_code_key" ON "Question"("examId", "code");

-- AddForeignKey
ALTER TABLE "Exam" ADD CONSTRAINT "Exam_volumeId_chapterCode_fkey" FOREIGN KEY ("volumeId", "chapterCode") REFERENCES "Chapter"("volumeId", "code") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Question" ADD CONSTRAINT "Question_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE CASCADE ON UPDATE CASCADE;
