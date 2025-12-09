import type { VolumeStats } from "../domain/stats";

type Props = {
  stats: VolumeStats;
};

export default function VolumeStatsPanel({ stats }: Props) {
  const { total, done, currentAvg, maxPossible } = stats;

  return (
    <div
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: 12,
        padding: 14,
        display: "grid",
        gap: 8,
        marginTop: 12
      }}
    >
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <strong>Progresso:</strong>
        <span>
          {done}/{total} capítulos
        </span>
      </div>

      {done > 0 ? (
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <div>
            <strong>Média atual:</strong> <span>{currentAvg!.toFixed(2)}</span>
          </div>
          <div>
            <strong>Máximo possível:</strong> <span>{maxPossible!.toFixed(2)}</span>
          </div>
        </div>
      ) : (
        <div style={{ opacity: 0.6 }}>Sem notas ainda.</div>
      )}
    </div>
  );
}
