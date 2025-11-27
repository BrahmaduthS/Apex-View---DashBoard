import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setErr(null);
    if (!email || !password) return setErr("Please enter email and password.");
    setLoading(true);
    // small delay to show loading state
    setTimeout(() => {
      const res = login({ email, password });
      setLoading(false);
      if (res?.error) setErr(res.error);
      else nav("/");
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left - marketing / branding */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex flex-col justify-center px-6"
        >
          <div className="mb-6">
            <div className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">
                AV
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                  ApexView
                </div>
                {/* <div className="text-sm text-gray-500 dark:text-gray-400">Modern analytics & admin UI</div> */}
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
            Welcome back
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Sign in to access
          </p>

          <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
            <li className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-indigo-600 mt-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4"
                />
              </svg>
              Real-time analytics with KPI cards & live revenue/user trends
            </li>

            <li className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-indigo-600 mt-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4"
                />
              </svg>
              User management with segmentation, activity insights.
            </li>

            <li className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-indigo-600 mt-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4"
                />
              </svg>
               Dashboard with reports for sales &
              product performance
            </li>
          </ul>
        </motion.div>

        {/* Right - form card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-lg font-bold text-gray-800 dark:text-gray-100">
                Sign in to ApexView
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Enter your credentials to continue
              </div>
            </div>
            {/* <div className="text-xs text-gray-400">Demo</div> */}
          </div>

          {err && <div className="mb-4 text-sm text-red-500">{err}</div>}

          <form onSubmit={handle} className="space-y-4">
            <label className="block text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-300">Email</span>
              </div>
              <div className="mt-1 relative">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 pr-10 border rounded-lg bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
                {/* <svg className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" viewBox="0 0 24 24" fill="none"><path d="M3 8.5v7A2.5 2.5 0 005.5 18h13a2.5 2.5 0 002.5-2.5v-7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg> */}
              </div>
            </label>

            <label className="block text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-300">
                  Password
                </span>
                <button type="button" className="text-xs text-indigo-600">
                  Forgot?
                </button>
              </div>
              <div className="mt-1 relative">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="Your password"
                  className="w-full px-4 py-3 pr-10 border rounded-lg bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
                <svg
                  className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M12 15c1.657 0 3-1.567 3-3.5S13.657 8 12 8s-3 1.567-3 3.5S10.343 15 12 15z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </label>

            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300"
                />
                <span className="text-gray-600 dark:text-gray-300">
                  Remember me
                </span>
              </label>
              <div className="text-xs text-gray-500 mt-3">
                Need an account?{" "}
                <button
                  type="button"
                  onClick={() => nav("/signup")}
                  className="text-indigo-600"
                >
                  Sign up
                </button>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-3 px-4 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow hover:brightness-105 disabled:opacity-70"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>

          <div className="my-5 flex items-center">
            <div className="flex-1 h-px bg-gray-100 dark:bg-gray-700"></div>
            <div className="px-3 text-xs text-gray-400">or continue with</div>
            <div className="flex-1 h-px bg-gray-100 dark:bg-gray-700"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-900">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#1877F2"
                  d="M22 12a10 10 0 10-11.5 9.9v-7H8.1v-2.9h2.4V9.1c0-2.4 1.4-3.7 3.4-3.7.98 0 2 .18 2 .18v2.2h-1.12c-1.1 0-1.44.68-1.44 1.38v1.67h2.45l-.39 2.9h-2.06V21.9A10 10 0 0022 12z"
                />
              </svg>
              <span className="text-sm">Facebook</span>
            </button>

            <button className="flex items-center justify-center gap-2 py-2 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-900">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M21.8 10.23h-9.8v3.54h5.76c-.25 1.47-1.26 3.09-3.76 4.03-2.41.9-5.03.51-6.7.13-2.21-.56-3.82-2.57-4.45-4.39A9.98 9.98 0 0112 2.5c2.7 0 4.57 1.03 6 2.42l-2.3 2.3C14.6 6.3 13.3 5.6 12 5.6c-3.4 0-6 2.76-6 6.17 0 3.38 2.6 6.17 6 6.17 3.6 0 5.7-2.52 5.7-2.52l2.4 2.4c1.44-1.58 2.3-3.4 2.3-6.09 0-.9-.12-1.7-.2-2.44z"
                />
              </svg>
              <span className="text-sm">Google</span>
            </button>
          </div>

          <div className="mt-6 text-xs text-gray-400">
            By signing in you agree to our{" "}
            <button type="button" className="text-indigo-600">
              Terms
            </button>{" "}
            and{" "}
            <button type="button" className="text-indigo-600">
              Privacy
            </button>
            .
          </div>
        </motion.div>
      </div>
    </div>
  );
}
