import type { VolumeStats } from "../domain/stats";
import { COPY } from "../copy";

type Props = {
  stats: VolumeStats;
};

export default function VolumeStatsPanel({ stats }: Props) {
  const { total, done, currentAvg, maxPossible } = stats;

  return (
    <div className="volume-stats">
      <div className="volume-stats__row volume-stats__row--wrap">
        <strong>{COPY.stats.progressLabel}</strong>
        <span>
          {done}/{total} {COPY.stats.chaptersLabel}
        </span>
      </div>

      {done > 0 ? (
        <>
          <div className="volume-stats__row volume-stats__row--wrap volume-stats__row--spread">
            <div>
              <strong>{COPY.stats.currentAvgLabel}</strong> <span>{currentAvg!.toFixed(2)}</span>
            </div>
            <div>
              <strong>{COPY.stats.maxPossibleLabel}</strong> <span>{maxPossible!.toFixed(2)}</span>
            </div>
          </div>
          <div className="volume-stats__muted mt-1">
            A projeção considera nota máxima nos capítulos ainda não avaliados.
          </div>
        </>
      ) : (
        <div className="volume-stats__muted">{COPY.stats.noGradesYet}</div>
      )}
    </div>
  );
}
