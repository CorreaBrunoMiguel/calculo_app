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
      "Estruture seus estudos por capítulos e acompanhe sua evolução com pré-requisitos claros entre os volumes. As notas serão consolidadas por avaliações quando o backend estiver ativo.",
    approvedBadge: "Requisitos de aprovação atendidos ✅",
    requiresApprovalIn: (code: string) => `Requer aprovação em ${code.toUpperCase()}`
  },

  volume: {
    notFound: "Volume não encontrado.",
    trackNotConfigured: "A trilha deste volume ainda não foi configurada.",

    blockedTitle: "Progresso temporariamente bloqueado",
    blockedBody: (threshold: number) =>
      `Com os resultados atuais, mesmo obtendo 10 nos capítulos restantes, a média final máxima permaneceria abaixo de ${threshold.toFixed(
        1
      )}. Para liberar a progressão, registre uma nova tentativa por avaliação em um capítulo já concluído.`,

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
    noGradesYet: "Nenhuma avaliação registrada até o momento."
  },

  chapterTrack: {
    done: "concluído",
    blocked: "bloqueado",
    lockedTooltip: "Resultado consolidado. Novas tentativas serão registradas por avaliação.",
    clickToGrade: "Avaliação será registrada pela prova"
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

    gradeLabel: "Resultado:",
    gradePlaceholder: "Gerado pela avaliação",
    lockedButton: "Resultado consolidado",
    saveButton: "Aguardar avaliação",
    retakeButton: "Registrar nova tentativa",

    updatedAt: (dateStr: string) => `Atualizada em ${dateStr}`,
    attemptsTitle: "Histórico de tentativas",
    loadingContent: "Carregando o material do capítulo..."
  },
  backup: {
    title: "Backup do cache local",
    exportButton: "Exportar cache",
    importButton: "Importar cache",
    hint: "Recurso temporário enquanto o backend não está ativo. Use para migrar ou restaurar seu progresso local.",
    invalidFile: "Arquivo inválido para backup do cache.",
    importedOk: "Cache importado com sucesso!",
    readFail: "Não foi possível ler o arquivo de backup."
  }
} as const;
