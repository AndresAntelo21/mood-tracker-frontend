import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { api } from "../../lib/api";
import { asset } from "../../lib/assets";
import { useTransitionProps } from "../../hooks/useTransitionProps";
function AuthCard({ mode, onAuth, onSwitch, shouldFocus }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const title = useRef(null);
  const animation = useTransitionProps(10);
  useEffect(() => {
    if (shouldFocus) title.current?.focus({ preventScroll: true });
  }, [shouldFocus]);
  return (
    <motion.form
      className="auth-card"
      {...animation}
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        const f = new FormData(e.currentTarget);
        try {
          onAuth(
            await api("/auth/" + (mode === "signup" ? "register" : "login"), {
              method: "POST",
              body: { email: f.get("email"), password: f.get("password") },
            }),
          );
        } catch (err) {
          setError(err.message);
        } finally {
          setBusy(false);
        }
      }}
    >
      <div>
        <h1 ref={title} tabIndex={-1}>
          {mode === "signup" ? "Create an account" : "Welcome back!"}
        </h1>
        <p className="auth-subtitle">
          {mode === "signup"
            ? "Join to track your daily mood and sleep with ease."
            : "Log in to continue tracking your mood and sleep."}
        </p>
      </div>
      <div className="auth-fields">
        <label className="auth-label">
          Email address
          <input
            type="email"
            name="email"
            placeholder="name@mail.com"
            autoComplete="email"
            required
          />
        </label>
        <label className="auth-label">
          Password
          <input
            type="password"
            name="password"
            minLength="8"
            maxLength="72"
            autoComplete={
              mode === "signup" ? "new-password" : "current-password"
            }
            required
          />
        </label>
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div>
        <button className="primary auth-submit" disabled={busy}>
          {busy ? "Please wait..." : mode === "signup" ? "Sign Up" : "Log In"}
        </button>
        <p className="auth-switch">
          {mode === "signup"
            ? "Already got an account?"
            : "Haven’t got an account?"}{" "}
          <button type="button" disabled={busy} onClick={onSwitch}>
            {mode === "signup" ? "Log in." : "Sign up."}
          </button>
        </p>
      </div>
    </motion.form>
  );
}
export function Auth({ onAuth }) {
  const [mode, setMode] = useState("signup");
  const [hasSwitched, setHasSwitched] = useState(false);
  return (
    <main className="auth-page">
      <img className="auth-logo" src={asset("logo.svg")} alt="Mood tracker" />
      <AnimatePresence mode="wait" initial={false}>
        <AuthCard
          key={mode}
          mode={mode}
          onAuth={onAuth}
          shouldFocus={hasSwitched}
          onSwitch={() => {
            setHasSwitched(true);
            setMode(mode === "signup" ? "login" : "signup");
          }}
        />
      </AnimatePresence>
    </main>
  );
}
