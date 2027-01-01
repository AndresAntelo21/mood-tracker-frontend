import { AnimatePresence, motion } from "motion/react";
import { Icon } from "../../components/Icon";
import { asset } from "../../lib/assets";
import { transition } from "../../hooks/useTransitionProps";
export function DashboardHeader({ user, menu, setMenu, setSettings, logout }) {
  return (
    <header className="nav">
      <img className="logo" src={asset("logo.svg")} alt="Mood tracker" />
      <div className="profile-wrap">
        <button
          className="profile"
          aria-label="Profile menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <img src={user.avatar || asset("avatar-placeholder.svg")} alt="" />
          <Icon name="icon-dropdown-arrow.svg" />
        </button>
        <AnimatePresence>
          {menu && (
            <motion.div
              className="dropdown"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={transition}
            >
              <button
                onClick={() => {
                  setSettings(true);
                  setMenu(false);
                }}
              >
                <Icon name="icon-settings.svg" /> Settings
              </button>
              <button onClick={logout}>
                <Icon name="icon-logout.svg" /> Log out
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
