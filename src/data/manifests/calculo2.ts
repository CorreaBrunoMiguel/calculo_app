import type { VolumeManifest } from "../types";

export const calculo2Manifest: VolumeManifest = {
  volumeId: "calculo2",
  book: "Guidorizzi",
  chapters: [
    {
      id: "01",
      title: "Funções integráveis",
      order: 1,
      md: () => import("../../content/calculo2/cap1.md?raw")
    },
    {
      id: "02",
      title: "Função dada por integral",
      order: 2,
      md: () => import("../../content/calculo2/cap2.md?raw")
    },
    {
      id: "03",
      title: "Extensão do conceito de integral",
      order: 3,
      md: () => import("../../content/calculo2/cap3.md?raw")
    },
    {
      id: "04",
      title: "Aplicações à estatística",
      order: 4,
      md: () => import("../../content/calculo2/cap4.md?raw")
    },
    {
      id: "05",
      title: "Equações diferenciais lineares de 1º e 2º ordens, com coeficientes constantes",
      order: 5,
      md: () => import("../../content/calculo2/cap5.md?raw")
    },
    {
      id: "06",
      title: "Os espaços Rn",
      order: 6,
      md: () => import("../../content/calculo2/cap6.md?raw")
    },
    {
      id: "07",
      title: "Função de uma variável real a valores em Rn. Curvas",
      order: 7,
      md: () => import("../../content/calculo2/cap7.md?raw")
    },
    {
      id: "08",
      title: "Funções de várias variáveis reais a valores reais",
      order: 8,
      md: () => import("../../content/calculo2/cap8.md?raw")
    },
    {
      id: "09",
      title: "Limite e continuidade",
      order: 9,
      md: () => import("../../content/calculo2/cap9.md?raw")
    },
    {
      id: "10",
      title: "Derivadas parciais",
      order: 10,
      md: () => import("../../content/calculo2/cap10.md?raw")
    },
    {
      id: "11",
      title: "Funções diferenciáveis",
      order: 11,
      md: () => import("../../content/calculo2/cap11.md?raw")
    },
    {
      id: "12",
      title: "Regra da cadeia",
      order: 12,
      md: () => import("../../content/calculo2/cap12.md?raw")
    },
    {
      id: "13",
      title: "Gradiente e derivada direcional",
      order: 13,
      md: () => import("../../content/calculo2/cap13.md?raw")
    },
    {
      id: "14",
      title: "Derivadas parciais de ordens superiores",
      order: 14,
      md: () => import("../../content/calculo2/cap14.md?raw")
    },
    {
      id: "15",
      title: "Teorema do valor médio. Fórmula de Taylor com resto de Lagrange",
      order: 15,
      md: () => import("../../content/calculo2/cap15.md?raw")
    },
    {
      id: "16",
      title: "Máximos e mínimos",
      order: 16,
      md: () => import("../../content/calculo2/cap16.md?raw")
    },
    {
      id: "17",
      title: "Mínimos quadrados: solução LSQ de um sistema linear. Aplicação ao ajuste de curvas",
      order: 17,
      md: () => import("../../content/calculo2/cap17.md?raw")
    }
  ]
};
