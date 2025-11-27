// src/components/Layout.jsx
import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Notifications from "./Notifications";

/** SVG wrapper */
const Svg = ({ children, className = "w-5 h-5 flex-shrink-0", ...rest }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    {...rest}
  >
    {children}
  </svg>
);

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [openNotifications, setOpenNotifications] = useState(false);
  const [openProfileMenu, setOpenProfileMenu] = useState(false);

  const navigate = useNavigate();

  // mock user
  const user = { name: "Brahma D", email: "brahma@gmail.com" };
  const initials = user.name.split(" ").map(s => s[0]).join("");

  const handleLogout = () => {
    localStorage.removeItem("auth");
    localStorage.removeItem("user");
    sessionStorage.clear();
    setOpenProfileMenu(false);
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex h-screen bg-[#0f1117] overflow-hidden">

      {/* SIDEBAR */}
      <aside
        className={`${
          collapsed ? "w-20" : "w-64"
        } bg-[#13151c] border-r border-white/5 transition-all duration-300 flex flex-col`}
      >
        {/* Logo + Collapse */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/5">

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] text-white flex items-center justify-center font-semibold">
              AV
            </div>
            {!collapsed && (
              <span className="text-white text-lg font-semibold">ApexView</span>
            )}
          </div>

          {/* COLLAPSE BUTTON WITH ROTATION */}
          <button
            onClick={() => setCollapsed(p => !p)}
            className="p-2 text-slate-300 hover:bg-white/5 rounded-lg"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <Svg
              className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                collapsed ? "rotate-180" : ""
              }`}
            >
              <path
                d="M15 19l-7-7 7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 p-4 space-y-2">
          
          {/* Dashboard */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition 
              ${
                isActive
                  ? "bg-purple-600/30 text-white"
                  : "text-slate-300 hover:bg-white/5"
              }`
            }
          >
            <Svg>
              <path
                d="M3 12l9-9 9 9M4 10v10h6V14h4v6h6V10"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </Svg>
            {!collapsed && "Dashboard"}
          </NavLink>

          {/* Users */}
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition 
              ${
                isActive
                  ? "bg-purple-600/30 text-white"
                  : "text-slate-300 hover:bg-white/5"
              }`
            }
          >
            <Svg>
              <path
                d="M16 14c2.2 0 4 1.8 4 4v2H4v-2c0-2.2 1.8-4 4-4"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.6" />
            </Svg>
            {!collapsed && "Users"}
          </NavLink>

          {/* Profile */}
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition 
              ${
                isActive
                  ? "bg-purple-600/30 text-white"
                  : "text-slate-300 hover:bg-white/5"
              }`
            }
          >
            <Svg>
              <path
                d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M4 20v-1a6 6 0 016-6h4a6 6 0 016 6v1"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </Svg>
            {!collapsed && "Profile"}
          </NavLink>

          {/* Settings */}
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition 
              ${
                isActive
                  ? "bg-purple-600/30 text-white"
                  : "text-slate-300 hover:bg-white/5"
              }`
            }
          >
            <Svg>
              <path
                d="M12 8a4 4 0 110 8 4 4 0 010-8z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path
                d="M4 12a8 8 0 0116 0M12 4a8 8 0 010 16"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </Svg>
            {!collapsed && "Settings"}
          </NavLink>
        </nav>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        
        {/* NAVBAR */}
        <header className="h-16 flex-shrink-0 border-b border-white/5 px-4 flex items-center justify-between">
          
          <div></div>

          <div className="flex items-center gap-4">
            
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setOpenNotifications(o => !o);
                  setOpenProfileMenu(false);
                }}
                className="p-2 rounded hover:bg-white/5 text-slate-300"
              >
                <Svg>
                  <path
                    d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1.1-.6 1.4L4 17h5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </Svg>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">3</span>
              </button>

              <Notifications open={openNotifications} onClose={() => setOpenNotifications(false)} />
            </div>

            {/* Profile Button */}
            <div className="relative">
              <button
                onClick={() => {
                  setOpenProfileMenu(p => !p);
                  setOpenNotifications(false);
                }}
                className="flex items-center gap-2 p-1 rounded hover:bg-white/5"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] text-white flex items-center justify-center font-semibold">
                  {initials}
                </div>
                <div className="hidden md:flex flex-col leading-tight">
                  <span className="text-sm text-white">{user.name}</span>
                  <span className="text-xs text-slate-400">{user.email}</span>
                </div>
              </button>

              {openProfileMenu && (
                <div className="absolute right-0 mt-2 w-44 p-2 bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-xl shadow-xl z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left text-white text-sm px-3 py-2 rounded-lg hover:bg-white/10"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 min-h-0 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
