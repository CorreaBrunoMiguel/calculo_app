import type { VolumeId } from "../data/volumes";
import { getManifest } from "../data/manifests";
import type { NotesState, ChapterGrade } from "../storage/notes";
import { computeVolumeStats } from "./stats";
import { isValidGradeValue } from "./grades";
import { PASS_THRESHOLD } from "./blocking";

const ORDER: VolumeId[] = ["calculo1", "calculo2", "calculo3", "calculo4"];

export function getVolumeOrder() {
  return ORDER;
}

export function isVolumeApproved(volumeId: VolumeId, notes: NotesState) {
  const manifest = getManifest(volumeId);
  if (!manifest) return false;

  const vNotes = notes[volumeId] as Record<string, ChapterGrade> | undefined;
  const stats = computeVolumeStats(manifest.chapters, vNotes);

  // aprovado só com tudo fechado
  if (stats.total === 0) return false;
  if (stats.done !== stats.total) return false;

  return stats.currentAvg != null && stats.currentAvg >= PASS_THRESHOLD;
}

export function getHighestUnlockedVolume(notes: NotesState): VolumeId {
  // Sempre libera o Cálculo I
  let unlocked: VolumeId = "calculo1";

  for (let i = 0; i < ORDER.length - 1; i++) {
    const current = ORDER[i];
    const next = ORDER[i + 1];

    if (isVolumeApproved(current, notes)) {
      unlocked = next;
    } else {
      break;
    }
  }

  return unlocked;
}

export function canAccessVolume(volumeId: VolumeId, notes: NotesState) {
  const idx = ORDER.indexOf(volumeId);
  if (idx <= 0) return true; // calculo1 sempre acessível

  const prev = ORDER[idx - 1];
  return isVolumeApproved(prev, notes);
}

export function getPrerequisite(volumeId: VolumeId): VolumeId | null {
  const idx = ORDER.indexOf(volumeId);
  if (idx <= 0) return null;
  return ORDER[idx - 1];
}

export function getNextVolume(volumeId: VolumeId): VolumeId | null {
  const idx = ORDER.indexOf(volumeId);
  if (idx < 0 || idx >= ORDER.length - 1) return null;
  return ORDER[idx + 1];
}

export function formatPercent(avg: number) {
  return Math.round((avg / 10) * 100);
}
