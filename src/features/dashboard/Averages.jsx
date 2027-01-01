import { Icon } from "../../components/Icon";
import { moods, sleepLabel } from "../mood/moodData";
export function Averages({ last, moodAverage, sleepAverage, compare }) {
  return (
    <article className="card averages">
      <div>
        <h3>
          Average Mood <small>(Last 5 check-ins)</small>
        </h3>
        {last.length < 5 ? (
          <div className="average-box empty-average">
            <div className="average-title">Keep tracking!</div>
            <p>Log 5 check-ins to see your average mood.</p>
          </div>
        ) : (
          <div
            className="average-box mood-average"
            style={{ backgroundColor: moods[moodAverage][2] }}
          >
            <div className="average-title">
              <Icon name={`icon-${moods[moodAverage][1]}-white.svg`} />
              {moods[moodAverage][0]}
            </div>
            <p>→ &nbsp;{compare("mood")}</p>
          </div>
        )}
      </div>
      <div>
        <h3>
          Average Sleep <small>(Last 5 check-ins)</small>
        </h3>
        {last.length < 5 ? (
          <div className="average-box empty-average">
            <div className="average-title">Not enough data yet!</div>
            <p>Track 5 nights to view average sleep.</p>
          </div>
        ) : (
          <div className="average-box sleep-average">
            <div className="average-title">
              <Icon name="icon-sleep.svg" />
              {sleepLabel(sleepAverage)}
            </div>
            <p>↗ &nbsp;{compare("sleepHours")}</p>
          </div>
        )}
      </div>
    </article>
  );
}
