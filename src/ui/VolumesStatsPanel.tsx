import type { VolumeStats } from "../domain/stats";

type Props = {
  stats: VolumeStats;
};

export default function VolumeStatsPanel({ stats }: Props) {
  const { total, done, currentAvg, maxPossible } = stats;

  return (
    <div className="volume-stats">
      <div className="volume-stats__row volume-stats__row--wrap">
        <strong>Progresso:</strong>
        <span>
          {done}/{total} capítulos
        </span>
      </div>

      {done > 0 ? (
        <div className="volume-stats__row volume-stats__row--wrap volume-stats__row--spread">
          <div>
            <strong>Média atual:</strong> <span>{currentAvg!.toFixed(2)}</span>
          </div>
          <div>
            <strong>Máximo possível:</strong> <span>{maxPossible!.toFixed(2)}</span>
          </div>
        </div>
      ) : (
        <div className="volume-stats__muted">Sem notas ainda.</div>
      )}
    </div>
  );
}
