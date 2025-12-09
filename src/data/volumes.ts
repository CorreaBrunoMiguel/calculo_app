export type VolumeId = "calculo1" | "calculo2" | "calculo3" | "calculo4";

export type VolumeMeta = {
  id: VolumeId;
  title: string;
  subtitle: string;
};

export const VOLUMES: VolumeMeta[] = [
  { id: "calculo1", title: "Cálculo I", subtitle: "Guidorizzi" },
  { id: "calculo2", title: "Cálculo II", subtitle: "Guidorizzi" },
  { id: "calculo3", title: "Cálculo III", subtitle: "Guidorizzi" },
  { id: "calculo4", title: "Cálculo IV", subtitle: "Guidorizzi" }
];
