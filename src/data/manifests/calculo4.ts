import type { VolumeManifest } from "../types";

export const calculo4Manifest: VolumeManifest = {
  volumeId: "calculo4",
  book: "Guidorizzi",
  chapters: [
    {
      id: "01",
      title: "Sequências numéricas",
      order: 1,
      md: () => import("../../content/calculo4/cap1.md?raw")
    },
    {
      id: "02",
      title: "Séries numéricas",
      order: 2,
      md: () => import("../../content/calculo4/cap2.md?raw")
    },
    {
      id: "03",
      title: "Critérios de convergência e divergência para série de termos positivos",
      order: 3,
      md: () => import("../../content/calculo4/cap3.md?raw")
    },
    {
      id: "04",
      title: "Séries absolutamente convergentes. Critério da razão para séries de termos quaisquer",
      order: 4,
      md: () => import("../../content/calculo4/cap4.md?raw")
    },
    {
      id: "05",
      title: "Critérios de Cauchy e de Dirichlet",
      order: 5,
      md: () => import("../../content/calculo4/cap5.md?raw")
    },
    {
      id: "06",
      title: "Sequências de funções",
      order: 6,
      md: () => import("../../content/calculo4/cap6.md?raw")
    },
    {
      id: "07",
      title: "Séries e funções",
      order: 7,
      md: () => import("../../content/calculo4/cap7.md?raw")
    },
    {
      id: "08",
      title: "Séries e potências",
      order: 8,
      md: () => import("../../content/calculo4/cap8.md?raw")
    },
    {
      id: "09",
      title: "Introdução às séries de Fourier",
      order: 9,
      md: () => import("../../content/calculo4/cap9.md?raw")
    },
    {
      id: "10",
      title: "Equações diferenciais de 1º ordem",
      order: 10,
      md: () => import("../../content/calculo4/cap10.md?raw")
    },
    {
      id: "11",
      title: "Equações diferenciais lineares de orem n, com coeficientes constantes",
      order: 11,
      md: () => import("../../content/calculo4/cap11.md?raw")
    },
    {
      id: "12",
      title:
        "Sistemas de duas e três equações diferenciais lineares de 1º ordem e com coeficientes constantes",
      order: 12,
      md: () => import("../../content/calculo4/cap12.md?raw")
    },
    {
      id: "13",
      title: "Equações diferenciais lineares de 2º ordem, com coeficientes variáveis",
      order: 13,
      md: () => import("../../content/calculo4/cap13.md?raw")
    },
    {
      id: "14",
      title:
        "Teoremas de existência e unicidade de soluções para equações diferenciais de 1º e 2º ordens",
      order: 14,
      md: () => import("../../content/calculo4/cap14.md?raw")
    },
    {
      id: "15",
      title: "Tipos especiais de equações",
      order: 15,
      md: () => import("../../content/calculo4/cap15.md?raw")
    }
  ]
};
