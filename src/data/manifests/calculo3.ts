import type { VolumeManifest } from "../types";

export const calculo3Manifest: VolumeManifest = {
  volumeId: "calculo3",
  book: "Guidorizzi",
  chapters: [
    {
      id: "01",
      title: "Funções de várias variáveis reais a valores vetoriais",
      order: 1,
      md: () => import("../../content/calculo3/cap1.md?raw")
    },
    {
      id: "02",
      title: "Integrais duplas",
      order: 2,
      md: () => import("../../content/calculo3/cap2.md?raw")
    },
    {
      id: "03",
      title: "Cálculo de integral dupla. Teorema de Fubini",
      order: 3,
      md: () => import("../../content/calculo3/cap3.md?raw")
    },
    {
      id: "04",
      title: "Mudança de variáveis na integral dupla",
      order: 4,
      md: () => import("../../content/calculo3/cap4.md?raw")
    },
    {
      id: "05",
      title: "Integrais triplas",
      order: 5,
      md: () => import("../../content/calculo3/cap5.md?raw")
    },
    {
      id: "06",
      title: "Integrais de linha",
      order: 6,
      md: () => import("../../content/calculo3/cap6.md?raw")
    },
    {
      id: "07",
      title: "Campos conservativos",
      order: 7,
      md: () => import("../../content/calculo3/cap7.md?raw")
    },
    {
      id: "08",
      title: "Teorema de Green",
      order: 8,
      md: () => import("../../content/calculo3/cap8.md?raw")
    },
    {
      id: "09",
      title: "Área e integral de superfície",
      order: 9,
      md: () => import("../../content/calculo3/cap9.md?raw")
    },
    {
      id: "10",
      title: "Fluxo de um campo vetorial. Teorema da divergência ou de Gauss",
      order: 10,
      md: () => import("../../content/calculo3/cap10.md?raw")
    },
    {
      id: "11",
      title: "Teorema de Stokes no espaço",
      order: 11,
      md: () => import("../../content/calculo3/cap11.md?raw")
    }
  ]
};
