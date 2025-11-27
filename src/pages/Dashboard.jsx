/**
 * src/pages/Dashboard.jsx
 *
 * Visual refresh: single-night theme inspired by the screenshot.
 * - Fixed deep navy background
 * - Card surfaces use charcoal panels with subtle glow
 * - Violet / indigo accents
 * - Smaller fonts
 * - Removed "All / Web / Mobile" controls (kept default data)
 *
 * Paste this file over your existing src/pages/Dashboard.jsx
 */

import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts'

/* ---------- presentational helpers ---------- */
const Tiny = ({ children }) => <div className="text-xs text-slate-300">{children}</div>

const KPI = ({ title, value, delta, spark, positive = true }) => (
  <div className="bg-[rgba(23,27,34,0.7)] border border-[rgba(255,255,255,0.03)] p-3 rounded-2xl shadow-[0_6px_18px_rgba(8,10,15,0.6)]">
    <div className="flex items-start justify-between">
      <div>
        <div className="text-xs text-slate-300">{title}</div>
        <div className="text-lg font-semibold mt-1 text-white">{value}</div>
      </div>
      <div className={`text-sm font-medium ${positive ? 'text-emerald-400' : 'text-rose-400'}`}>{delta}</div>
    </div>

    <div className="mt-2" style={{ height: 36 }}>
      <ResponsiveContainer>
        <LineChart data={spark}>
          <Line dataKey="v" stroke={positive ? '#60f0b4' : '#ff7b9c'} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>

    <div className="mt-2 text-xs text-slate-400">Last 7 days</div>
  </div>
)

/* ----------------- mock data ----------------- */

const visitorsData = [
  { name: 'Mon', visitors: 420 },
  { name: 'Tue', visitors: 540 },
  { name: 'Wed', visitors: 610 },
  { name: 'Thu', visitors: 520 },
  { name: 'Fri', visitors: 780 },
  { name: 'Sat', visitors: 660 },
  { name: 'Sun', visitors: 950 }
]

const revenueAll = [
  { month: 'Jan', revenue: 4200 },
  { month: 'Feb', revenue: 4800 },
  { month: 'Mar', revenue: 5200 },
  { month: 'Apr', revenue: 6100 },
  { month: 'May', revenue: 6800 },
  { month: 'Jun', revenue: 7300 },
  { month: 'Jul', revenue: 8200 },
  { month: 'Aug', revenue: 8800 },
  { month: 'Sep', revenue: 7900 },
  { month: 'Oct', revenue: 9100 },
  { month: 'Nov', revenue: 9800 },
  { month: 'Dec', revenue: 10500 }
]

const productsAll = [
  { name: 'Product A', revenue: 9400, sales: 2200 },
  { name: 'Product B', revenue: 7600, sales: 1800 },
  { name: 'Product C', revenue: 5600, sales: 1400 },
  { name: 'Product D', revenue: 4200, sales: 1100 }
]

const pieData = [{ name: 'Direct', value: 45 }, { name: 'Referral', value: 30 }, { name: 'Social', value: 25 }]
const PIE_COLORS = ['#8b5cf6', '#7c3aed', '#a78bfa']

/* ----------------- utils ----------------- */
const currency = (v) =>
  typeof v === 'number'
    ? `$${v.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
    : v

/* ----------------- dashboard ----------------- */
export default function Dashboard() {
  // keep revenueView toggle (bar/area)
  const [range, setRange] = useState('30d')
  const [revenueView, setRevenueView] = useState('bar')

  const revenueData = revenueAll
  const productData = productsAll

  const spark7 = [{ v: 200 }, { v: 260 }, { v: 300 }, { v: 280 }, { v: 360 }, { v: 330 }, { v: 420 }]

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg,#071022 0%, #0b1424 100%)' }} className="p-6">
      <div className="max-w-[1200px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-white">Overview</h1>
            <div className="text-xs text-slate-300">Key metrics and trends</div>
          </div>

          <div className="flex items-center gap-2">
            <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.03)] rounded-lg px-2 py-1 text-xs text-slate-300">
              <label className="text-xs text-slate-300 mr-1">Range</label>
              <select aria-label="Time range" value={range} onChange={(e) => setRange(e.target.value)} className="bg-transparent text-xs outline-none text-slate-300">
                <option value="7d">Last 7d</option>
                <option value="30d">Last 30d</option>
                <option value="90d">Last 90d</option>
              </select>
            </div>

            <button className="px-3 py-2 bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] text-xs text-white rounded-lg shadow-[0_6px_18px_rgba(99,102,241,0.12)]">Export CSV</button>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPI title="Active Users" value="4,892" delta="+3.4%" spark={spark7} positive />
          <KPI title="New Signups" value="1,243" delta="+6.1%" spark={spark7.map(d => ({ v: Math.round(d.v * 0.6) }))} positive />
          <KPI title="Revenue" value="$24.6k" delta="+2.2%" spark={spark7.map(d => ({ v: Math.round(d.v * 2.5) }))} positive />
          <KPI title="Conversion" value="4.8%" delta="-0.3%" spark={spark7.map(d => ({ v: Math.round(d.v * 0.02) }))} positive={false} />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Visitors */}
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="bg-[rgba(18,22,30,0.65)] border border-[rgba(255,255,255,0.03)] p-4 rounded-2xl shadow-[0_10px_30px_rgba(2,6,23,0.6)]">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-sm text-white">Visitors</h3>
                  <Tiny>Traffic this week</Tiny>
                </div>

                <div className="flex items-center gap-3">
                  <Tiny>Granularity</Tiny>
                  <select value={range} onChange={(e) => setRange(e.target.value)} className="bg-transparent text-xs text-slate-300 outline-none">
                    <option value="7d">7d</option>
                    <option value="30d">30d</option>
                    <option value="90d">90d</option>
                  </select>
                </div>
              </div>

              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <LineChart data={visitorsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(171, 131, 131, 0.03)" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} />
                    <Tooltip wrapperStyle={{ borderRadius: 8, fontSize: 12 }} contentStyle={{ background: '#071226', border: '1px solid rgba(255,255,255,0.03)' }} />
                    <Line type="monotone" dataKey="visitors" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Revenue (left) + Sales by Product (right) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Revenue Trends */}
              <div className="bg-[rgba(18,22,30,0.65)] border border-[rgba(255,255,255,0.03)] p-4 rounded-2xl shadow-[0_10px_30px_rgba(2,6,23,0.6)]">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-sm text-white">Revenue Trends</h4>
                    <Tiny>Monthly performance</Tiny>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    {/* removed All/Web/Mobile per request */}
                  </div>
                </div>

                <div style={{ width: '100%', height: 220 }}>
                  <ResponsiveContainer>
                    {revenueView === 'bar' ? (
                      <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                        <Tooltip wrapperStyle={{ borderRadius: 8, fontSize: 12 }} contentStyle={{ background: '#071226', border: '1px solid rgba(255,255,255,0.03)' }} formatter={(v) => currency(v)} />
                        <Bar dataKey="revenue" fill="#7c3aed" radius={[6, 6, 0, 0]} barSize={20} />
                      </BarChart>
                    ) : (
                      <AreaChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                        <Tooltip wrapperStyle={{ borderRadius: 8, fontSize: 12 }} contentStyle={{ background: '#071226', border: '1px solid rgba(255,255,255,0.03)' }} formatter={(v) => currency(v)} />
                        <Area type="monotone" dataKey="revenue" stroke="#7c3aed" fill="rgba(124,58,237,0.12)" strokeWidth={2} />
                      </AreaChart>
                    )}
                  </ResponsiveContainer>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <div className="text-slate-400">View</div>
                  <div className="flex items-center gap-2">
                    <button className={`px-2 py-1 rounded text-xs ${revenueView === 'bar' ? 'bg-[#6d28d9] text-white' : 'text-slate-300'}`} onClick={() => setRevenueView('bar')}>Bar</button>
                    <button className={`px-2 py-1 rounded text-xs ${revenueView === 'area' ? 'bg-[#6d28d9] text-white' : 'text-slate-300'}`} onClick={() => setRevenueView('area')}>Area</button>
                  </div>
                </div>
              </div>

              {/* Sales by Product */}
              <div className="bg-[rgba(18,22,30,0.65)] border border-[rgba(255,255,255,0.03)] p-4 rounded-2xl shadow-[0_10px_30px_rgba(2,6,23,0.6)]">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-sm text-white">Sales by Product</h4>
                    <Tiny>Revenue contribution</Tiny>
                  </div>
                  <Tiny>Top 4</Tiny>
                </div>

                <div style={{ width: '100%', height: 220 }}>
                  <ResponsiveContainer>
                    <BarChart data={productData} margin={{ left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} />
                      <Tooltip wrapperStyle={{ borderRadius: 8, fontSize: 12 }} contentStyle={{ background: '#071226', border: '1px solid rgba(255,255,255,0.03)' }} formatter={(v) => currency(v)} />
                      <Bar dataKey="revenue" barSize={22}>
                        {productData.map((_, idx) => (
                          <Cell key={`c-${idx}`} fill={['#06b6d4', '#60a5fa', '#8b5cf6', '#f59e0b'][idx % 4]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-3 text-xs text-slate-400">Tip: Colors group product categories visually.</div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <aside className="space-y-6">
            {/* Top products */}
            <div className="bg-[rgba(18,22,30,0.65)] border border-[rgba(255,255,255,0.03)] p-4 rounded-2xl shadow-[0_10px_30px_rgba(2,6,23,0.6)]">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-sm text-white">Top Products</h4>
                <Tiny>Last 30 days</Tiny>
              </div>

              <ul className="space-y-3">
                {productData.map((p, i) => (
                  <li key={p.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-[rgba(255,255,255,0.03)] rounded-lg flex items-center justify-center text-sm font-semibold text-slate-200">
                        {p.name.split(' ').map(s => s[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="text-sm text-white font-medium">{p.name}</div>
                        <Tiny>Revenue: {currency(p.revenue)}</Tiny>
                      </div>
                    </div>
                    <div className="text-sm text-slate-300">{p.sales}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick actions */}
            <div className="bg-[rgba(18,22,30,0.65)] border border-[rgba(255,255,255,0.03)] p-4 rounded-2xl shadow-[0_10px_30px_rgba(2,6,23,0.6)]">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-sm text-white">Quick actions</h4>
              </div>

              <div className="flex flex-col gap-2">
                <button className="px-3 py-2 rounded bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] text-white text-sm">+ New User</button>
                <button className="px-3 py-2 rounded border text-sm text-slate-300">Export report</button>
                <button className="px-3 py-2 rounded border text-sm text-slate-300">Open settings</button>
              </div>
            </div>

            {/* Traffic donut */}
            <div className="bg-[rgba(18,22,30,0.65)] border border-[rgba(255,255,255,0.03)] p-3 rounded-xl shadow-[0_10px_30px_rgba(2,6,23,0.6)]">
              <div className="flex items-center justify-between mb-2">
                <Tiny>Traffic sources</Tiny>
                <Tiny>Share</Tiny>
              </div>
              <div style={{ width: 160, height: 120 }} className="mx-auto">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" innerRadius={28} outerRadius={50} paddingAngle={4}>
                      {pieData.map((entry, idx) => <Cell key={`p-${idx}`} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-slate-300">
                {pieData.map((p, i) => (
                  <div key={p.name} className="flex items-center gap-2">
                    <span style={{ background: PIE_COLORS[i] }} className="w-2 h-2 rounded-full inline-block" />
                    <span className="text-xs">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
