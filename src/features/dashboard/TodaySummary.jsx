import seed from "../../../data.json";
import { Icon } from "../../components/Icon";
import { asset } from "../../lib/assets";
import { moods, sleepLabel } from "../mood/moodData";
export function TodaySummary({ loggedToday, latest }) {
  return (
    <>
      {loggedToday && (
        <section className="today-grid">
          <article className="card feeling">
            <div>
              <span>I'm feeling</span>
              <h2>{moods[latest.mood][0]}</h2>
            </div>
            <div className="quote">
              <Icon name="icon-quote.svg" />
              <p>“{seed.moodQuotes[latest.mood][0]}”</p>
            </div>
            <img
              className="big-mood"
              src={asset(`icon-${moods[latest.mood][1]}-color.svg`)}
              alt=""
            />
          </article>
          <div className="today-side">
            <article className="card sleep-card">
              <div className="card-label">
                <Icon name="icon-sleep.svg" />
                Sleep
              </div>
              <h2>{sleepLabel(latest.sleepHours)}</h2>
            </article>
            <article className="card reflection">
              <div className="card-label">
                <Icon name="icon-reflection.svg" />
                Reflection of the day
              </div>
              <p>{latest.journalEntry}</p>
              <div className="tags">
                {latest.feelings.map((t) => (
                  <span key={t}>#{t}</span>
                ))}
              </div>
            </article>
          </div>
        </section>
      )}
    </>
  );
}
