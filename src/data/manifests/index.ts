import type { VolumeId } from "../volumes";
import type { VolumeManifest } from "../types";
import { calculo1Manifest } from "./calculo1";
import { calculo2Manifest } from "./calculo2";
import { calculo3Manifest } from "./calculo3";
import { calculo4Manifest } from "./calculo4";

const REGISTRY: Partial<Record<VolumeId, VolumeManifest>> = {
  calculo1: calculo1Manifest,
  calculo2: calculo2Manifest,
  calculo3: calculo3Manifest,
  calculo4: calculo4Manifest
};

export function getManifest(volumeId: VolumeId): VolumeManifest | null {
  return REGISTRY[volumeId] ?? null;
}
