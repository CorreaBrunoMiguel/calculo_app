import { z } from "zod";

export const parsedQuestionSchema = z.object({
  code: z.string(),
  domain: z.string(),
  kind: z.enum(["NUMERIC", "OPEN"]),
  prompt: z.string(),
  expected: z.number().optional(),
  tolerance: z.number().optional(),
  rubric: z.string().optional(),
  maxPoints: z.number().default(1)
});

export type ParsedQuestion = z.infer<typeof parsedQuestionSchema>;

export type ParsedExam = {
  questions: ParsedQuestion[];
  canonicalJson: any;
};

/**
 * Formato esperado (exemplo):
 *
 * # Prova Cálculo 1 - Capítulo 01
 *
 * ## Q1 [domain: limites] [type: numeric] [max: 1]
 * prompt: Calcule o limite ...
 * expected: 2
 * tolerance: 0.01
 *
 * ## Q2 [domain: derivadas] [type: open] [max: 1]
 * prompt: Explique o significado ...
 * rubric:
 * - menciona definição formal
 * - apresenta exemplo correto
 *
 * Parser tolerante: se você mudar marcações, a gente ajusta regex depois.
 */
export function parseExamMarkdown(md: string): ParsedExam {
  const blocks = md
    .split(/\n##\s+/)
    .map((b) => b.trim())
    .filter(Boolean);

  const questions: ParsedQuestion[] = [];

  for (const block of blocks) {
    // primeira linha do bloco vira "header" da questão
    const [firstLine, ...restLines] = block.split("\n");

    // header tipo: "Q1 [domain: x] [type: numeric] [max: 1]"
    const header = firstLine.trim();

    const codeMatch = header.match(/^(Q\d+)/i);
    if (!codeMatch) continue;

    const code = codeMatch[1].toUpperCase();

    const domainMatch = header.match(/\[domain:\s*([^\]]+)\]/i);
    const typeMatch = header.match(/\[type:\s*(numeric|open)\]/i);
    const maxMatch = header.match(/\[max:\s*([\d.]+)\]/i);

    const domain = domainMatch?.[1]?.trim() ?? "geral";
    const kindRaw = typeMatch?.[1]?.toLowerCase() ?? "open";
    const kind = kindRaw === "numeric" ? "NUMERIC" : "OPEN";
    const maxPoints = maxMatch ? Number(maxMatch[1]) : 1;

    const body = restLines.join("\n").trim();

    // campos no corpo
    const promptMatch = body.match(/prompt:\s*([\s\S]*?)(?:\n\w+:|$)/i);
    const expectedMatch = body.match(/expected:\s*([-\d.,]+)/i);
    const toleranceMatch = body.match(/tolerance:\s*([-\d.,]+)/i);
    const rubricMatch = body.match(/rubric:\s*([\s\S]*)$/i);

    const prompt = (promptMatch?.[1] ?? "").trim() || body.split("\n")[0]?.trim() || "";

    const expected = expectedMatch ? Number(expectedMatch[1].replace(",", ".")) : undefined;
    const tolerance = toleranceMatch ? Number(toleranceMatch[1].replace(",", ".")) : undefined;
    const rubric = rubricMatch ? rubricMatch[1].trim() : undefined;

    const q = parsedQuestionSchema.parse({
      code,
      domain,
      kind,
      prompt,
      expected,
      tolerance,
      rubric,
      maxPoints
    });

    questions.push(q);
  }

  const canonicalJson = {
    schemaVersion: 1,
    questions: questions.map((q) => ({
      code: q.code,
      domain: q.domain,
      kind: q.kind,
      prompt: q.prompt,
      expected: q.expected,
      tolerance: q.tolerance,
      rubric: q.rubric,
      maxPoints: q.maxPoints
    }))
  };

  return { questions, canonicalJson };
}
