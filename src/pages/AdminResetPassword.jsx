import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { useAuth } from "../context/AuthContext";

export default function AdminResetPassword() {
  const { changePassword, isLoggedIn, loading } = useAuth();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Use at least 6 characters.");
      return;
    }

    if (password !== confirm) {
      setError("The passwords do not match.");
      return;
    }

    setSaving(true);

    try {
      const result = await changePassword(password);

      if (!result.ok) {
        setError(result.message || "Could not reset the password.");
        return;
      }

      setDone(true);
    } catch (saveError) {
      setError(saveError.message || "Could not reset the password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="admin-reset-page">
      <div className="admin-reset-card">
        <Link className="admin-back-link" to="/admin/login">
          <Icon name="arrow" size={14} />
          Back to sign in
        </Link>

        <span className="admin-eyebrow">Account security</span>

        {loading ? (
          <>
            <h1>Checking your link…</h1>
            <p>One moment while we verify the password reset link.</p>
          </>
        ) : done ? (
          <>
            <h1>Password updated.</h1>
            <p>You can now sign in with your new password.</p>
            <Link className="btn btn-solid admin-submit" to="/admin">
              Open dashboard
              <Icon name="arrow" size={14} />
            </Link>
          </>
        ) : !isLoggedIn ? (
          <>
            <h1>This link has expired.</h1>
            <p>
              Password reset links only work once. Request a fresh one from the
              sign-in page.
            </p>
            <Link className="btn btn-solid admin-submit" to="/admin/login">
              Request a new link
              <Icon name="arrow" size={14} />
            </Link>
          </>
        ) : (
          <>
            <h1>Set a new password.</h1>
            <p>Choose a strong password you don&apos;t use elsewhere.</p>

            <form className="admin-form" onSubmit={handleSubmit}>
              <label className="admin-field">
                <span>New password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  required
                  autoFocus
                />
              </label>

              <label className="admin-field">
                <span>Confirm new password</span>
                <input
                  type="password"
                  value={confirm}
                  onChange={(event) => setConfirm(event.target.value)}
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </label>

              {error && (
                <p className="admin-form-error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="btn btn-solid admin-submit"
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving…" : "Save new password"}
                <Icon name="arrow" size={14} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
