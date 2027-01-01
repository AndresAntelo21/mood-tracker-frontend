import { useState } from "react";
import { api } from "../../lib/api";
import { asset } from "../../lib/assets";
function Upload({ avatar, setAvatar, setError }) {
  return (
    <div className="upload">
      <img
        src={avatar || asset("avatar-placeholder.svg")}
        alt="Profile preview"
      />
      <div>
        <p>Upload Image</p>
        <small>Max 250KB, PNG or JPEG</small>
        <label className="upload-button">
          Upload
          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={(e) => {
              const f = e.target.files[0];
              if (!f) return;
              if (
                !["image/png", "image/jpeg"].includes(f.type) ||
                f.size > 250 * 1024
              ) {
                setError("Please select a PNG or JPEG up to 250KB.");
                e.target.value = "";
                return;
              }
              const reader = new FileReader();
              reader.onload = () => {
                setAvatar(reader.result);
                setError("");
              };
              reader.readAsDataURL(f);
            }}
          />
        </label>
      </div>
    </div>
  );
}
export function ProfileForm({ user, token, onSave, onClose }) {
  const [name, setName] = useState(user.name || "");
  const [avatar, setAvatar] = useState(user.avatar || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className={onClose ? "modal" : "auth-card"}
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError("");
        try {
          const u = await api("/profile", {
            method: "PATCH",
            token,
            body: { name: name.trim(), ...(avatar ? { avatar } : {}) },
          });
          onSave(u);
        } catch (err) {
          setError(err.message);
        } finally {
          setBusy(false);
        }
      }}
    >
      {onClose && (
        <button
          type="button"
          className="close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
      )}
      <h2>{onClose ? "Settings" : "Personalize your experience"}</h2>
      <p className="auth-subtitle">
        {onClose
          ? "Update your profile."
          : "Add your name and a profile picture to make Mood yours."}
      </p>
      <label className="auth-label">
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jane Appleseed"
          maxLength="30"
          required
        />
      </label>
      <Upload avatar={avatar} setAvatar={setAvatar} setError={setError} />
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <button className="primary auth-submit" disabled={busy}>
        {busy ? "Saving..." : onClose ? "Save changes" : "Start Tracking"}
      </button>
    </form>
  );
}
