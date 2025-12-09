import type { VolumeManifest } from "../types";

export const calculo1Manifest: VolumeManifest = {
  volumeId: "calculo1",
  book: "Guidorizzi",
  chapters: [
    {
      id: "01",
      title: "Números reais",
      order: 1,
      md: () => import("../../content/calculo1/cap1.md?raw")
    },
    {
      id: "02",
      title: "Funções",
      order: 2,
      md: () => import("../../content/calculo1/cap2.md?raw")
    },
    {
      id: "03",
      title: "Limites e continuidade",
      order: 3,
      md: () => import("../../content/calculo1/cap3.md?raw")
    },
    {
      id: "04",
      title: "Extensões do conceito de limite",
      order: 4,
      md: () => import("../../content/calculo1/cap4.md?raw")
    },
    {
      id: "05",
      title: "Teorema do anulamento, do valor intermediário e de Weierstrass",
      order: 5,
      md: () => import("../../content/calculo1/cap5.md?raw")
    },
    {
      id: "06",
      title: "Funções exponenciais e logarítmica",
      order: 6,
      md: () => import("../../content/calculo1/cap6.md?raw")
    },
    {
      id: "07",
      title: "Derivadas",
      order: 7,
      md: () => import("../../content/calculo1/cap7.md?raw")
    },
    {
      id: "08",
      title: "Funções inversas",
      order: 8,
      md: () => import("../../content/calculo1/cap8.md?raw")
    },
    {
      id: "09",
      title: "Estudo da variação das funções",
      order: 9,
      md: () => import("../../content/calculo1/cap9.md?raw")
    },
    {
      id: "10",
      title: "Primitivas",
      order: 10,
      md: () => import("../../content/calculo1/cap10.md?raw")
    },
    {
      id: "11",
      title: "Integral de Riemann",
      order: 11,
      md: () => import("../../content/calculo1/cap11.md?raw")
    },
    {
      id: "12",
      title: "Técnicas de primitivação",
      order: 12,
      md: () => import("../../content/calculo1/cap12.md?raw")
    },
    {
      id: "13",
      title: "Mais algumas aplicações da integral. Coordenadas polares",
      order: 13,
      md: () => import("../../content/calculo1/cap13.md?raw")
    },
    {
      id: "14",
      title: "Equações diferenciais de 1º ordem de variáveis separáveis e lineares",
      order: 14,
      md: () => import("../../content/calculo1/cap14.md?raw")
    },
    {
      id: "15",
      title: "Teorema de Rolle, do valor médio e de Cauchy",
      order: 15,
      md: () => import("../../content/calculo1/cap15.md?raw")
    },
    {
      id: "16",
      title: "Fórmula de Taylor",
      order: 16,
      md: () => import("../../content/calculo1/cap16.md?raw")
    },
    {
      id: "17",
      title: "Arquimedes, Pascal, Fermat e o cálculo de áreas",
      order: 17,
      md: () => import("../../content/calculo1/cap17.md?raw")
    }
  ]
};
