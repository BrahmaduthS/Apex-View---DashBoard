// src/pages/Settings.jsx
import React from "react";

export default function Settings() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Title */}
      <div>
        <h1 className="text-2xl font-semibold text-white">Settings</h1>
        <p className="text-xs text-slate-400 mt-1">Manage application preferences and security settings.</p>
      </div>

      {/* Preferences */}
      <div className="rounded-xl p-[1px] bg-gradient-to-r from-[#6d28d9] to-[#7c3aed]">
        <div className="rounded-xl bg-[rgba(18,22,30,0.95)] p-6 space-y-4">

          <h2 className="text-white text-lg font-medium">Preferences</h2>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Language</label>
            <select className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none">
              <option>English</option>
              <option>Spanish</option>
              <option>German</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Timezone</label>
            <select className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none">
              <option>IST (India)</option>
              <option>UTC</option>
              <option>PST</option>
            </select>
          </div>

          <button className="px-4 py-2 bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] rounded-lg text-sm text-white">
            Save Preferences
          </button>

        </div>
      </div>

      {/* Security */}
      <div className="rounded-xl p-[1px] bg-gradient-to-r from-[#6d28d9] to-[#7c3aed]">
        <div className="rounded-xl bg-[rgba(18,22,30,0.95)] p-6 space-y-4">

          <h2 className="text-white text-lg font-medium">Security</h2>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Two-Factor Authentication</label>
            <select className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none">
              <option>Disabled</option>
              <option>Email OTP</option>
              <option>Authenticator App</option>
            </select>
          </div>

          <button className="px-4 py-2 bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] rounded-lg text-sm text-white">
            Update Security Options
          </button>

        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl p-[1px] bg-gradient-to-r from-red-500 to-rose-600">
        <div className="rounded-xl bg-[rgba(30,8,12,0.9)] p-6">

          <h2 className="text-red-400 text-lg font-medium">Danger Zone</h2>
          <p className="text-slate-400 text-sm mt-1">Reset settings or clear stored data.</p>

          <button className="mt-4 px-4 py-2 bg-red-600/80 hover:bg-red-600 rounded-lg text-white text-sm">
            Reset All Settings
          </button>

        </div>
      </div>

    </div>
  );
}
