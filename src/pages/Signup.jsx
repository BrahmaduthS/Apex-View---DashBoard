import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'

export default function Signup(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [agree, setAgree] = useState(false)
  const [err, setErr] = useState(null)
  const [loading, setLoading] = useState(false)
  const { login, setUser } = useAuth() // we'll use login to set fake token
  const nav = useNavigate()

  const validate = () => {
    if (!name.trim()) return 'Please enter your full name.'
    if (!email.includes('@')) return 'Please enter a valid email.'
    if (password.length < 6) return 'Password must be at least 6 characters.'
    if (password !== confirm) return 'Passwords do not match.'
    if (!agree) return 'Please agree to terms and privacy.'
    return null
  }

  const handle = (e) => {
    e.preventDefault()
    setErr(null)
    const v = validate()
    if (v) return setErr(v)

    setLoading(true)
    // fake server delay
    setTimeout(() => {
      // fake create user — in demo we just call login to set token & user
      const res = login({ email, password })
      // optionally set a nicer user object
      setUser(prev => ({ ...(prev||{}), name, email }))
      setLoading(false)
      if (res?.error) setErr(res.error)
      else nav('/')
    }, 700)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left - branding */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex flex-col justify-center px-6"
        >
          <div className="mb-6">
            <div className="inline-flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-500 flex items-center justify-center text-white font-bold text-lg">AV</div>
              <div>
                <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">ApexView</div>
                {/* <div className="text-sm text-gray-500 dark:text-gray-400">Modern analytics & admin UI</div> */}
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-100 mb-3">Create your account</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
            Sign up to access 
          </p>
          {/* <p className="text-gray-600 dark:text-gray-300 mb-6">
            Start your free demo account and explore analytics, revenue trends and users management — no credit card required.
          </p> */}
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

        {/* Right - form */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-lg font-bold text-gray-800 dark:text-gray-100">Create account</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Register to access ApexView</div>
            </div>
            {/* <div className="text-xs text-gray-400">Demo</div> */}
          </div>

          {err && <div className="mb-4 text-sm text-red-500">{err}</div>}

          <form onSubmit={handle} className="space-y-4">
            <label className="block text-sm">
              <div className="text-gray-600 dark:text-gray-300">Full name</div>
              <input
                value={name}
                onChange={e=>setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1 w-full px-4 py-3 border rounded-lg bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </label>

            <label className="block text-sm">
              <div className="text-gray-600 dark:text-gray-300">Email</div>
              <input
                value={email}
                onChange={e=>setEmail(e.target.value)}
                type="email"
                placeholder="you@company.com"
                className="mt-1 w-full px-4 py-3 border rounded-lg bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="block text-sm">
                <div className="text-gray-600 dark:text-gray-300">Password</div>
                <input
                  value={password}
                  onChange={e=>setPassword(e.target.value)}
                  type="password"
                  placeholder="Min 6 characters"
                  className="mt-1 w-full px-4 py-3 border rounded-lg bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </label>

              <label className="block text-sm">
                <div className="text-gray-600 dark:text-gray-300">Confirm</div>
                <input
                  value={confirm}
                  onChange={e=>setConfirm(e.target.value)}
                  type="password"
                  placeholder="Repeat password"
                  className="mt-1 w-full px-4 py-3 border rounded-lg bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
              </label>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} className="w-4 h-4 rounded border-gray-300" />
              <span className="text-gray-600 dark:text-gray-300">I agree to the <button type="button" className="text-indigo-600">Terms</button> and <button type="button" className="text-indigo-600">Privacy</button>.</span>
            </label>

            <div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-3 px-4 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow hover:brightness-105 disabled:opacity-70"
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          </form>

          <div className="my-5 flex items-center">
            <div className="flex-1 h-px bg-gray-100 dark:bg-gray-700"></div>
            <div className="px-3 text-xs text-gray-400">or sign up with</div>
            <div className="flex-1 h-px bg-gray-100 dark:bg-gray-700"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-2 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-900">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#1877F2" d="M22 12a10 10 0 10-11.5 9.9v-7H8.1v-2.9h2.4V9.1c0-2.4 1.4-3.7 3.4-3.7.98 0 2 .18 2 .18v2.2h-1.12c-1.1 0-1.44.68-1.44 1.38v1.67h2.45l-.39 2.9h-2.06V21.9A10 10 0 0022 12z"/></svg>
              <span className="text-sm">Facebook</span>
            </button>

            <button className="flex items-center justify-center gap-2 py-2 rounded-lg border hover:bg-gray-50 dark:hover:bg-gray-900">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#EA4335" d="M21.8 10.23h-9.8v3.54h5.76c-.25 1.47-1.26 3.09-3.76 4.03-2.41.9-5.03.51-6.7.13-2.21-.56-3.82-2.57-4.45-4.39A9.98 9.98 0 0112 2.5c2.7 0 4.57 1.03 6 2.42l-2.3 2.3C14.6 6.3 13.3 5.6 12 5.6c-3.4 0-6 2.76-6 6.17 0 3.38 2.6 6.17 6 6.17 3.6 0 5.7-2.52 5.7-2.52l2.4 2.4c1.44-1.58 2.3-3.4 2.3-6.09 0-.9-.12-1.7-.2-2.44z"/></svg>
              <span className="text-sm">Google</span>
            </button>
          </div>

          <div className="mt-6 text-xs text-gray-400">
            Already have an account? <button type="button" onClick={()=>nav('/login')} className="text-indigo-600">Sign in</button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
