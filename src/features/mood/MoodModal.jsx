import { AnimatePresence, motion } from "motion/react";
import { Icon } from "../../components/Icon";
import { transition, useTransitionProps } from "../../hooks/useTransitionProps";
import { moods, sleepLabel, tags } from "./moodData";
export function MoodModal({
  step,
  setStep,
  draft,
  setDraft,
  error,
  canContinue,
  submit,
}) {
  const modalAnimation = useTransitionProps(12);
  return (
    <AnimatePresence>
      {step > 0 && (
        <motion.div
          className="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transition}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setStep(0);
          }}
        >
          <motion.section
            className="modal"
            {...modalAnimation}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button
              className="close"
              aria-label="Close"
              onClick={() => setStep(0)}
            >
              ×
            </button>
            <h2 id="modal-title">Log your mood</h2>
            <div className="progress">
              {[1, 2, 3, 4].map((n) => (
                <span className={n <= step ? "active" : ""} key={n} />
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={step} {...modalAnimation}>
                <h3>
                  {
                    [
                      "",
                      "How was your mood today?",
                      "How did you feel?",
                      "Write about your day...",
                      "How many hours did you sleep last night?",
                    ][step]
                  }
                </h3>
                {step === 1 && (
                  <div className="options">
                    {[2, 1, 0, -1, -2].map((n) => (
                      <label key={n}>
                        <input
                          type="radio"
                          name="mood"
                          checked={draft.mood === n}
                          onChange={() => setDraft({ ...draft, mood: n })}
                        />
                        <span>{moods[n][0]}</span>
                        <Icon name={`icon-${moods[n][1]}-color.svg`} />
                      </label>
                    ))}
                  </div>
                )}
                {step === 2 && (
                  <>
                    <p className="hint">Select up to three tags:</p>
                    <div className="tag-options">
                      {tags.map((t) => (
                        <label key={t}>
                          <input
                            type="checkbox"
                            checked={draft.feelings.includes(t)}
                            disabled={
                              !draft.feelings.includes(t) &&
                              draft.feelings.length === 3
                            }
                            onChange={() =>
                              setDraft({
                                ...draft,
                                feelings: draft.feelings.includes(t)
                                  ? draft.feelings.filter((x) => x !== t)
                                  : [...draft.feelings, t],
                              })
                            }
                          />
                          {t}
                        </label>
                      ))}
                    </div>
                  </>
                )}
                {step === 3 && (
                  <>
                    <textarea
                      maxLength="150"
                      placeholder="Today, I felt..."
                      value={draft.journalEntry}
                      onChange={(e) =>
                        setDraft({ ...draft, journalEntry: e.target.value })
                      }
                    />
                    <p className="hint count">
                      {draft.journalEntry.length}/150
                    </p>
                  </>
                )}
                {step === 4 && (
                  <div className="options">
                    {[9, 7.5, 5.5, 3.5, 1].map((n) => (
                      <label key={n}>
                        <input
                          type="radio"
                          name="sleep"
                          checked={draft.sleepHours === n}
                          onChange={() => setDraft({ ...draft, sleepHours: n })}
                        />
                        <span>{sleepLabel(n)}</span>
                      </label>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <button
              className="primary modal-next"
              disabled={!canContinue}
              onClick={() => (step === 4 ? submit() : setStep(step + 1))}
            >
              {step === 4 ? "Submit" : "Continue"}
            </button>
            {step > 1 && (
              <button className="back" onClick={() => setStep(step - 1)}>
                Go back
              </button>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
