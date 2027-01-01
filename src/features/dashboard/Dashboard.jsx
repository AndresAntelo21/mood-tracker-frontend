import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { api } from "../../lib/api";
import { dateText, localDate } from "../../lib/dates";
import { transition } from "../../hooks/useTransitionProps";
import { MoodModal } from "../mood/MoodModal";
import { canContinueStep, getCheckInSummary } from "../mood/moodLogic";
import { ProfileForm } from "../profile/ProfileForm";
import { DashboardHeader } from "./DashboardHeader";
import { TodaySummary } from "./TodaySummary";
import { Averages } from "./Averages";
import { TrendsChart } from "./TrendsChart";
export function Dashboard({ user, setUser, token, logout }) {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState("");
  const name = user.name;
  useEffect(() => {
    api("/entries", { token })
      .then(setEntries)
      .catch((e) => setError(e.message));
  }, [token]);
  const [menu, setMenu] = useState(false),
    [settings, setSettings] = useState(false),
    [step, setStep] = useState(0),
    [selected, setSelected] = useState(null);
  const [draft, setDraft] = useState({
    mood: null,
    feelings: [],
    journalEntry: "",
    sleepHours: null,
  });
  const recent = entries.slice(-11),
    today = localDate(),
    latest = entries.find((entry) => entry.date === today),
    loggedToday = Boolean(latest);
  const { last, moodAverage, sleepAverage, compare } =
    getCheckInSummary(entries);
  const submit = async () => {
    try {
      const entry = await api("/entries", {
        method: "POST",
        token,
        body: { ...draft, date: localDate() },
      });
      setEntries([...entries, entry]);
      setStep(0);
      setDraft({
        mood: null,
        feelings: [],
        journalEntry: "",
        sleepHours: null,
      });
      setError("");
    } catch (e) {
      setError(e.message);
    }
  };
  const canContinue = canContinueStep(step, draft);
  return (
    <main className="page">
      <div className="container">
        <DashboardHeader
          user={user}
          menu={menu}
          setMenu={setMenu}
          setSettings={setSettings}
          logout={logout}
        />
        <section className="greeting">
          <p>Hello, {name}!</p>
          <h1>How are you feeling today?</h1>
          <time>
            {dateText(new Date(), {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          {!loggedToday && (
            <button className="primary log-button" onClick={() => setStep(1)}>
              Log today's mood
            </button>
          )}
        </section>
        <TodaySummary loggedToday={loggedToday} latest={latest} />
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <section className="dashboard">
          <Averages
            last={last}
            moodAverage={moodAverage}
            sleepAverage={sleepAverage}
            compare={compare}
          />
          <TrendsChart
            recent={recent}
            selected={selected}
            setSelected={setSelected}
          />
        </section>
      </div>
      <MoodModal
        step={step}
        setStep={setStep}
        draft={draft}
        setDraft={setDraft}
        error={error}
        canContinue={canContinue}
        submit={submit}
      />
      <AnimatePresence>
        {settings && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
          >
            <ProfileForm
              user={user}
              token={token}
              onSave={(u) => {
                setUser(u);
                setSettings(false);
              }}
              onClose={() => setSettings(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
