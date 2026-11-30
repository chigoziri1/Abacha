import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

const TOKEN_KEY = "abachainlagos-admin-token";

const LOCAL_ADMIN_EMAIL =
  import.meta.env.VITE_ADMIN_EMAIL || "admin@abachainlagos.com";
const LOCAL_ADMIN_PASSWORD =
  import.meta.env.VITE_ADMIN_PASSWORD || "abacha123";

const AuthContext = createContext(null);

function friendlyAuthError(message) {
  if (/invalid login credentials/i.test(message)) {
    return "Wrong email or password.";
  }

  if (/email not confirmed/i.test(message)) {
    return "Confirm the admin email in Supabase Auth, then try again.";
  }

  return message || "Could not sign in. Please try again.";
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    if (isSupabaseConfigured) return null;

    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  });
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined;

    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession ?? null);
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const value = useMemo(() => {
    const login = async (email, password) => {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          return { ok: false, message: friendlyAuthError(error.message) };
        }

        // Signed in, but only users listed in public.menu_admins may edit.
        // If the helper is missing (older schema), let RLS decide instead.
        const { data: allowed, error: accessError } = await supabase.rpc(
          "is_menu_admin",
        );

        if (!accessError && allowed !== true) {
          await supabase.auth.signOut();
          return {
            ok: false,
            message:
              "That account is not a menu admin. Add its user ID to public.menu_admins in Supabase.",
          };
        }

        return { ok: true };
      }

      const matchesEmail =
        email.trim().toLowerCase() === LOCAL_ADMIN_EMAIL.toLowerCase();
      const matchesPassword = password === LOCAL_ADMIN_PASSWORD;

      if (!matchesEmail || !matchesPassword) {
        return {
          ok: false,
          message: "Wrong email or password. Check the demo details below.",
        };
      }

      const nextToken = `abacha-admin-${Date.now()}`;

      try {
        localStorage.setItem(TOKEN_KEY, nextToken);
      } catch {
        return {
          ok: false,
          message: "Your browser blocked storage. Enable site storage to log in.",
        };
      }

      setToken(nextToken);
      return { ok: true };
    };

    const requestPasswordReset = async (email) => {
      if (!isSupabaseConfigured || !supabase) {
        return {
          ok: false,
          message: "Password reset needs Supabase. You're in local demo mode.",
        };
      }

      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        { redirectTo: `${window.location.origin}/admin/reset-password` },
      );

      if (error) {
        return { ok: false, message: error.message };
      }

      return { ok: true };
    };

    const changePassword = async (nextPassword) => {
      if (!isSupabaseConfigured || !supabase) {
        return {
          ok: false,
          message: "Password changes need Supabase. You're in local demo mode.",
        };
      }

      const { error } = await supabase.auth.updateUser({
        password: nextPassword,
      });

      if (error) {
        return { ok: false, message: error.message };
      }

      return { ok: true };
    };

    const logout = async () => {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.signOut();
        return;
      }

      try {
        localStorage.removeItem(TOKEN_KEY);
      } catch {
        // The in-memory session is still cleared below.
      }
      setToken(null);
    };

    return {
      token,
      isLoggedIn: isSupabaseConfigured ? Boolean(session) : Boolean(token),
      loading,
      mode: isSupabaseConfigured ? "supabase" : "local",
      login,
      logout,
      changePassword,
      requestPasswordReset,
      demo: isSupabaseConfigured
        ? null
        : { email: LOCAL_ADMIN_EMAIL, password: LOCAL_ADMIN_PASSWORD },
    };
  }, [loading, session, token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}
