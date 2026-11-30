import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import abachaImg from "../assets/abacha.jpg";
import Icon from "../components/Icon";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { demo, isLoggedIn, loading, login, mode, requestPasswordReset } =
    useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState("login");
  const [resetSent, setResetSent] = useState(false);

  if (loading) {
    return (
      <div className="admin-loading">
        <span className="admin-eyebrow">Staff sign in</span>
        <h1>Connecting to Supabase…</h1>
        <p>Checking whether you already have an admin session.</p>
      </div>
    );
  }

  if (isLoggedIn) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const result = await login(email, password);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      const destination = location.state?.from || "/admin";
      navigate(destination, { replace: true });
    } catch (loginError) {
      setError(loginError.message || "Could not sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleResetRequest(event) {
    event.preventDefault();
    setError("");
    setBusy(true);

    try {
      const result = await requestPasswordReset(email);

      if (!result.ok) {
        setError(result.message || "Could not send the reset link.");
        return;
      }

      setResetSent(true);
    } catch (resetError) {
      setError(resetError.message || "Could not send the reset link.");
    } finally {
      setBusy(false);
    }
  }

  function switchView(nextView) {
    setView(nextView);
    setResetSent(false);
    setError("");
  }

  function fillDemoDetails() {
    if (!demo) return;
    setEmail(demo.email);
    setPassword(demo.password);
    setError("");
  }

  return (
    <div className="admin-login">
      <section className="admin-login-brand">
        <img src={abachaImg} alt="" className="admin-login-photo" />
        <div className="admin-login-brand-copy">
          <Link className="admin-back-link" to="/">
            <Icon name="arrow" size={14} />
            Back to storefront
          </Link>

          <div>
            <span className="admin-eyebrow">AbachainLagos · Staff area</span>
            <h1>
              Run the menu.
              <br />
              Keep the kitchen moving.
            </h1>
            <p>
              Update prices, add new dishes and publish fresh categories. Your
              changes are shared with every customer through Supabase.
            </p>
          </div>

          <ul className="admin-login-facts">
            <li>
              <Icon name="check" size={15} />
              Live price updates
            </li>
            <li>
              <Icon name="check" size={15} />
              Dish and category photos
            </li>
            <li>
              <Icon name="check" size={15} />
              Synced with Supabase
            </li>
          </ul>
        </div>
      </section>

      <section className="admin-login-panel">
        <div className="admin-login-card">
          {view === "login" ? (
            <>
              <span className="admin-eyebrow">Sign in</span>
              <h2>Welcome back.</h2>
              <p className="admin-login-intro">
                Use the staff account to open the menu dashboard.
              </p>

              <form className="admin-form" onSubmit={handleSubmit}>
                <label className="admin-field">
                  <span>Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="admin@abachainlagos.com"
                    autoComplete="username"
                    required
                  />
                </label>

                <label className="admin-field">
                  <span>Password</span>
                  <span className="admin-password-wrap">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      className="admin-password-toggle"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </span>
                </label>

                {error && (
                  <p className="admin-form-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  className="btn btn-solid admin-submit"
                  type="submit"
                  disabled={busy}
                >
                  {busy ? "Signing in…" : "Open dashboard"}
                  <Icon name="arrow" size={14} />
                </button>

                {mode === "supabase" && (
                  <button
                    type="button"
                    className="admin-forgot-link"
                    onClick={() => switchView("reset")}
                  >
                    Forgot password?
                  </button>
                )}
              </form>
            </>
          ) : (
            <>
              <span className="admin-eyebrow">Account recovery</span>
              <h2>{resetSent ? "Check your inbox." : "Reset password."}</h2>
              <p className="admin-login-intro">
                {resetSent
                  ? `We sent a reset link to ${email || "your email"}. Open it to choose a new password.`
                  : "Enter your staff email and we'll send you a secure reset link."}
              </p>

              {resetSent ? (
                <button
                  type="button"
                  className="admin-soft-btn admin-back-signin"
                  onClick={() => switchView("login")}
                >
                  Back to sign in
                </button>
              ) : (
                <form className="admin-form" onSubmit={handleResetRequest}>
                  <label className="admin-field">
                    <span>Email</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="admin@abachainlagos.com"
                      autoComplete="username"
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
                    disabled={busy}
                  >
                    {busy ? "Sending…" : "Send reset link"}
                    <Icon name="arrow" size={14} />
                  </button>

                  <button
                    type="button"
                    className="admin-forgot-link"
                    onClick={() => switchView("login")}
                  >
                    Back to sign in
                  </button>
                </form>
              )}
            </>
          )}

          {view === "login" && mode === "supabase" ? (
            <div className="admin-demo-box">
              <div>
                <strong>Supabase auth</strong>
                <p>
                  Sign in with an admin user from Supabase Authentication. The
                  account must also be listed in <code>menu_admins</code>.
                </p>
              </div>
            </div>
          ) : (
            demo && (
              <div className="admin-demo-box">
                <div>
                  <strong>Demo account</strong>
                  <p>
                    {demo.email}
                    <br />
                    {demo.password}
                  </p>
                </div>
                <button type="button" onClick={fillDemoDetails}>
                  Use demo details
                </button>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
