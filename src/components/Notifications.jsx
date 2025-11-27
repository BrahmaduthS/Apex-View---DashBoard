// src/components/Notifications.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Notifications({ open, onClose }) {
  const notifications = [
    {
      id: 1,
      title: "New user registered",
      detail: "Emma Williams created an account",
      time: "2 minutes ago",
    },
    {
      id: 2,
      title: "Server Usage High",
      detail: "CPU usage reached 80%",
      time: "1 hour ago",
    },
    {
      id: 3,
      title: "Payment Received",
      detail: "₹1,200 credited from client",
      time: "5 hours ago",
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="absolute right-0 mt-2 w-80 rounded-xl backdrop-blur-xl bg-[rgba(18,22,30,0.9)] border border-white/10 shadow-2xl z-50 p-3"
        >
          <div className="flex justify-between items-center px-2 py-1">
            <h3 className="text-white text-sm font-semibold">Notifications</h3>
            <button onClick={onClose} className="text-slate-400 hover:text-white text-xs">
              Close
            </button>
          </div>

          <div className="mt-2 space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
            {notifications.map((n) => (
              <div
                key={n.id}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition border border-white/5"
              >
                <div className="text-white text-sm font-medium">{n.title}</div>
                <div className="text-slate-400 text-xs">{n.detail}</div>
                <div className="text-slate-500 text-[10px] mt-1">{n.time}</div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
