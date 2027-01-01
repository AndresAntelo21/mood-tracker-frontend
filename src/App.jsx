import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { api } from "./lib/api";
import { asset } from "./lib/assets";
import { useTransitionProps } from "./hooks/useTransitionProps";
import { Auth } from "./features/auth/Auth";
import { ProfileForm } from "./features/profile/ProfileForm";
import { Dashboard } from "./features/dashboard/Dashboard";
export default function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem("mood-token") || "",
  );
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));
  const [loadError, setLoadError] = useState("");
  const animation = useTransitionProps(8);
  const logout = () => {
    localStorage.removeItem("mood-token");
    setToken("");
    setUser(null);
  };
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    if (!user) setLoading(true);
    api("/profile", { token })
      .then(setUser)
      .catch((e) => {
        if (e.message === "Please log in again") logout();
        else setLoadError(e.message);
      })
      .finally(() => setLoading(false));
  }, [token]);
  let page, key;
  if (loading) {
    key = "loading";
    page = <main className="auth-page">Loading...</main>;
  } else if (loadError) {
    key = "error";
    page = (
      <main className="auth-page">
        <p>{loadError}</p>
        <button onClick={() => location.reload()}>Retry</button>
      </main>
    );
  } else if (!token || !user) {
    key = "auth";
    page = (
      <Auth
        onAuth={(data) => {
          localStorage.setItem("mood-token", data.accessToken);
          setUser(data.user);
          setToken(data.accessToken);
        }}
      />
    );
  } else if (!user.name) {
    key = "onboarding";
    page = (
      <main className="auth-page">
        <img className="auth-logo" src={asset("logo.svg")} alt="Mood tracker" />
        <ProfileForm user={user} token={token} onSave={setUser} />
      </main>
    );
  } else {
    key = "dashboard";
    page = (
      <Dashboard user={user} setUser={setUser} token={token} logout={logout} />
    );
  }
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={key} {...animation}>
        {page}
      </motion.div>
    </AnimatePresence>
  );
}
