import { Icon } from "../../components/Icon";
import { dateText, emptyDates } from "../../lib/dates";
import { moods, sleepLabel } from "../mood/moodData";
export function TrendsChart({ recent, selected, setSelected }) {
  return (
    <article className="card trends">
      <h2>Mood and sleep trends</h2>
      <div className="chart-scroll">
        <div className="chart">
          <div className="axis">
            {[
              "9+ hours",
              "7-8 hours",
              "5-6 hours",
              "3-4 hours",
              "0-2 hours",
            ].map((s) => (
              <span key={s}>
                <Icon name="icon-sleep.svg" />
                {s}
              </span>
            ))}
          </div>
          <div className="bars">
            {recent.map((entry, i) => (
              <div className="bar-column" key={entry.createdAt + i}>
                <button
                  className="bar"
                  style={{
                    height: `${{ 1: 53, 3.5: 104, 5.5: 165, 7.5: 214, 9: 263 }[entry.sleepHours] || 53}px`,
                    backgroundColor: moods[entry.mood][2],
                  }}
                  onClick={() => setSelected(selected === i ? null : i)}
                  aria-label={`${dateText(entry.createdAt, { month: "long", day: "numeric" })}: ${moods[entry.mood][0]}, ${sleepLabel(entry.sleepHours)}`}
                >
                  <Icon name={`icon-${moods[entry.mood][1]}-white.svg`} />
                </button>
                <div className="bar-date">
                  {dateText(entry.createdAt, { month: "short" })}
                  <b>{dateText(entry.createdAt, { day: "2-digit" })}</b>
                </div>
              </div>
            ))}
            {recent.length === 0 &&
              emptyDates().map((date, i) => (
                <div className="bar-column" key={i}>
                  <div className="bar-date">
                    {dateText(date, { month: "short" })}
                    <b>{dateText(date, { day: "2-digit" })}</b>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
      {selected !== null && recent[selected] && (
        <div className="chart-detail">
          <strong>
            {moods[recent[selected].mood][0]} ·{" "}
            {sleepLabel(recent[selected].sleepHours)}
          </strong>
          <p>{recent[selected].journalEntry}</p>
          <span>{recent[selected].feelings.map((t) => `#${t}`).join(" ")}</span>
        </div>
      )}
    </article>
  );
}
