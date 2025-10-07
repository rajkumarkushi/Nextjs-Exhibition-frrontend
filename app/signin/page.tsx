'use client';

import React from "react";
import { Mail, Lock, Eye, EyeOff, Phone } from "lucide-react";

const localUserKey = "user";

type FormState = {
  name: string;
  email: string;
  phone: string;
  password: string;
};

type ErrorsState = {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  general?: string;
  info?: string; // for success/info messages (like "reset email sent")
};

export default function SignInPage() {
  const params =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : new URLSearchParams();
  const next = params.get("next") || "/";

  const [isLogin, setIsLogin] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  const [form, setForm] = React.useState<FormState>({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = React.useState(false);

  // Forgot password UI state
  const [showForgotPassword, setShowForgotPassword] = React.useState(false);
  const [forgotEmail, setForgotEmail] = React.useState("");
  const [forgotLoading, setForgotLoading] = React.useState(false);

  const [errors, setErrors] = React.useState<ErrorsState>({});

  const onlyDigitsAndLimit = (raw: string, max = 10) => raw.replace(/\D/g, "").slice(0, max);

  const validateEmail = (value: string) => {
    if (!value.trim()) return "Please provide an email.";
    // simple email pattern
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(value)) return "Please provide a valid email address.";
    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({}); // reset

    // basic validation
    if (!form.email.trim()) {
      setErrors({ email: "Please provide an email." });
      return;
    }
    const emailErr = validateEmail(form.email);
    if (emailErr) return setErrors({ email: emailErr });

    if (!isLogin && !form.name.trim()) {
      setErrors({ name: "Please provide your name to register." });
      return;
    }
    if (!isLogin) {
      const pd = onlyDigitsAndLimit(form.phone || "");
      if (pd.length !== 10) {
        setErrors({ phone: "Phone must be 10 digits." });
        return;
      }
    }

    // Optional: require password for login/register
    if (!form.password.trim()) {
      setErrors({ password: "Password is required." });
      return;
    }

    setLoading(true);
    // simulate network delay
    setTimeout(() => {
      try {
        const user = {
          name: form.name || form.email.split("@")[0],
          email: form.email,
          phone: onlyDigitsAndLimit(form.phone || ""),
        };
        localStorage.setItem(localUserKey, JSON.stringify(user));
        setLoading(false);
        // redirect to next
        window.location.href = next;
      } catch (err) {
        setLoading(false);
        setErrors({ general: "Something went wrong while signing in. Try again." });
      }
    }, 800);
  };

  const handleForgotPassword = () => {
    setErrors({}); // clear previous messages
    const emailErr = validateEmail(forgotEmail);
    if (emailErr) {
      setErrors({ email: emailErr });
      return;
    }

    setForgotLoading(true);
    // simulate sending reset email
    setTimeout(() => {
      setForgotLoading(false);
      setErrors({ info: `If ${forgotEmail} exists, a reset link has been sent.` });
      // Optionally clear input
      setForgotEmail("");
      // Keep modal open so user sees confirmation; close after short delay
      setTimeout(() => {
        setShowForgotPassword(false);
        setErrors({});
      }, 1900);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow p-6 relative">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">{isLogin ? "Sign In" : "Create Account"}</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {!isLogin && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Full name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 border rounded"
                placeholder="Your full name"
              />
              {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full pl-10 pr-3 py-2 border rounded"
                placeholder="you@example.com"
                type="email"
              />
            </div>
            {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
          </div>

          {!isLogin && (
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Mobile number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                  className="w-full pl-10 pr-3 py-2 border rounded"
                  placeholder="10-digit mobile"
                  inputMode="numeric"
                />
              </div>
              {errors.phone && <div className="text-red-500 text-xs mt-1">{errors.phone}</div>}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full pl-10 pr-10 py-2 border rounded"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
          </div>

          {/* Forgot password link for login mode */}
          {isLogin && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  setShowForgotPassword(true);
                  setErrors({});
                }}
                className="text-blue-600 hover:text-blue-800 text-xs font-medium"
              >
                Forgot Password?
              </button>
            </div>
          )}

          {errors.general && <div className="text-red-500 text-xs text-center">{errors.general}</div>}
          {errors.info && <div className="text-green-600 text-xs text-center">{errors.info}</div>}

          <div className="flex items-center justify-between mt-2">
            <div className="text-xs text-gray-600">
              <button
                type="button"
                onClick={() => {
                  setIsLogin((s) => !s);
                  setErrors({});
                }}
                className="text-blue-600"
              >
                {isLogin ? "Create an account" : "Have an account? Sign in"}
              </button>
            </div>
            <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">
              {loading ? "Please wait..." : isLogin ? "Sign In" : "Register"}
            </button>
          </div>
        </form>

        {/* ---------------------------------------------------
            Forgot Password Modal (simple inline modal)
            --------------------------------------------------- */}
        {showForgotPassword && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 p-4">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium">Reset Password</h3>
                <button
                  aria-label="Close"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setErrors({});
                  }}
                  className="text-gray-500 text-xs"
                >
                  Close
                </button>
              </div>

              <p className="text-xs text-gray-600 mb-3">
                Enter the email associated with your account and we'll send a password reset link.
              </p>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border rounded"
                    placeholder="you@example.com"
                    type="email"
                  />
                </div>
                {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
              </div>

              <div className="flex items-center justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setErrors({});
                    setForgotEmail("");
                  }}
                  className="px-3 py-1 rounded border text-sm"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={forgotLoading}
                  className="px-3 py-1 rounded bg-blue-600 text-white text-sm"
                >
                  {forgotLoading ? "Sending..." : "Send reset link"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
