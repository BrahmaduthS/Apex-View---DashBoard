// src/pages/Profile.jsx
import React from "react";

export default function Profile() {
  const user = {
    name: "Brahmaduth",
    email: "Brahma@gmail.com",
    role: "Administrator",
    username: "Brahma D",
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-semibold text-white">Profile</h1>
        <p className="text-xs text-slate-400 mt-1">Manage your personal information and account details.</p>
      </div>

      {/* Avatar Block */}
      <div className="rounded-xl p-[1px] bg-gradient-to-r from-[#6d28d9] to-[#7c3aed]">
        <div className="rounded-xl bg-[rgba(18,22,30,0.95)] p-6">
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] flex items-center justify-center text-white font-bold text-xl">
              {user.name.split(" ").map(s => s[0]).join("")}
            </div>

            <div>
              <div className="text-lg font-medium text-white">{user.name}</div>
              <div className="text-sm text-slate-400">{user.email}</div>
              <div className="mt-2 inline-flex px-3 py-1 rounded-full text-xs bg-purple-500/20 text-purple-300">
                {user.role}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Account Details */}
      <div className="rounded-xl p-[1px] bg-gradient-to-r from-[#6d28d9] to-[#7c3aed]">
        <div className="rounded-xl bg-[rgba(18,22,30,0.95)] p-6 space-y-4">

          <h2 className="text-white text-lg font-medium mb-2">Account Details</h2>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Full Name</label>
            <input
              className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
              defaultValue={user.name}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Email Address</label>
            <input
              className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
              defaultValue={user.email}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Username</label>
            <input
              className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
              defaultValue={user.username}
            />
          </div>

          <button className="px-4 py-2 mt-3 bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] rounded-lg text-sm text-white">
            Save Changes
          </button>

        </div>
      </div>

      {/* Change Password */}
      <div className="rounded-xl p-[1px] bg-gradient-to-r from-[#6d28d9] to-[#7c3aed]">
        <div className="rounded-xl bg-[rgba(18,22,30,0.95)] p-6 space-y-4">

          <h2 className="text-white text-lg font-medium">Change Password</h2>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Current Password</label>
            <input
              type="password"
              className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">New Password</label>
            <input
              type="password"
              className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-slate-300">Confirm Password</label>
            <input
              type="password"
              className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
            />
          </div>

          <button className="px-4 py-2 bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] rounded-lg text-sm text-white">
            Update Password
          </button>

        </div>
      </div>

      {/* Danger Zone */}
      <div className="rounded-xl p-[1px] bg-gradient-to-r from-red-500 to-rose-600">
        <div className="rounded-xl bg-[rgba(30,8,12,0.9)] p-6">

          <h2 className="text-red-400 text-lg font-medium">Danger Zone</h2>
          <p className="text-slate-400 text-sm mt-1">Delete your account permanently. This action cannot be undone.</p>

          <button className="mt-4 px-4 py-2 bg-red-600/80 hover:bg-red-600 rounded-lg text-white text-sm">
            Delete Account
          </button>

        </div>
      </div>

    </div>
  );
}
