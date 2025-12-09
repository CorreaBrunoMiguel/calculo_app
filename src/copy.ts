// src/copy.ts

export const COPY = {
  app: {
    name: "StudyCalc",
    tagline:
      "Trilha de estudos em Cálculo baseada no Guidorizzi, com progressão orientada por desempenho."
  },

  home: {
    title: "StudyCalc — trilha pessoal de Cálculo",
    subtitle:
      "Estruture seus estudos por capítulos, registre suas notas e acompanhe a evolução do seu desempenho com pré-requisitos claros entre os volumes.",
    approvedBadge: "Requisitos de aprovação atendidos ✅",
    requiresApprovalIn: (code: string) => `Requer aprovação em ${code.toUpperCase()}`
  },

  volume: {
    notFound: "Volume não encontrado.",
    trackNotConfigured: "A trilha deste volume ainda não foi configurada.",

    blockedTitle: "Progresso temporariamente bloqueado",
    blockedBody: (threshold: number) =>
      `Com as notas registradas até agora, mesmo obtendo 10 nos capítulos restantes, a média final máxima permaneceria abaixo de ${threshold.toFixed(
        1
      )}. Para liberar a progressão, registre uma nova tentativa em um capítulo já avaliado.`,

    accessBlockedTitle: "Acesso restrito a este volume",
    accessBlockedBody: (prereq?: string) =>
      prereq
        ? `Para acessar este volume, você precisa concluir ${prereq.toUpperCase()} com aprovação.`
        : "Existe um pré-requisito não identificado para este volume.",

    recommendedTitle: "Próximo capítulo sugerido",
    recommendedSubtitle: "Primeiro capítulo ainda sem nota",

    chaptersSectionTitle: (n: number) => `Capítulos (${n})`
  },

  stats: {
    progressLabel: "Progresso:",
    chaptersLabel: "capítulos",
    currentAvgLabel: "Média parcial:",
    maxPossibleLabel: "Média máxima projetada:",
    noGradesYet: "Nenhuma nota registrada até o momento."
  },

  chapterTrack: {
    done: "concluído",
    blocked: "bloqueado",
    lockedTooltip: "Nota consolidada. Para alterar, registre uma nova tentativa no capítulo.",
    clickToGrade: "Clique para registrar a nota"
  },

  chapter: {
    volumeNotFound: "Volume não encontrado.",
    chapterNotFound: "Capítulo não encontrado.",

    backToVolume: (title: string) => `← Voltar para ${title}`,

    accessBlockedTitle: "Acesso bloqueado",
    prereqBody: (prereq?: string) =>
      prereq
        ? `Para continuar, você precisa ser aprovado em ${prereq.toUpperCase()}.`
        : "Este capítulo exige um pré-requisito não identificado.",

    volumeBlockedBody:
      "Este volume está bloqueado pela viabilidade da média. Registre uma nova tentativa em um capítulo já avaliado para continuar.",

    manifestNotFoundBody: "Manifest do volume não encontrado.",

    blockedTitle: "Volume bloqueado",
    blockedBody: (threshold: number) =>
      `Com as notas atuais, não é possível atingir ${threshold.toFixed(
        1
      )} ao final do volume. Para prosseguir, registre uma nova tentativa em um capítulo já avaliado.`,

    gradeLabel: "Nota:",
    gradePlaceholder: "Ex.: 7,5",
    lockedButton: "Nota consolidada",
    saveButton: "Registrar nota",
    retakeButton: "Registrar nova tentativa",

    updatedAt: (dateStr: string) => `Atualizada em ${dateStr}`,
    attemptsTitle: "Histórico de tentativas",
    loadingContent: "Carregando o material do capítulo..."
  },

  backup: {
    title: "Backup das notas",
    exportButton: "Exportar backup",
    importButton: "Importar backup",
    hint: "Recomendado: faça um backup antes de limpar o navegador, trocar de dispositivo ou reinstalar o aplicativo.",
    invalidFile: "Arquivo inválido para backup de notas.",
    importedOk: "Backup importado com sucesso!",
    readFail: "Não foi possível ler o arquivo de backup."
  }
} as const;
