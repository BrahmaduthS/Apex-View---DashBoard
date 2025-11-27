// src/pages/Users.jsx
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------- Mock users ---------- */
const MOCK_USERS = [
  { id: 1, name: "Olivia Martin", email: "olivia@company.com", role: "Admin", status: "Active", lastActive: "2 hours ago" },
  { id: 2, name: "Liam Johnson", email: "liam@company.com", role: "Manager", status: "Active", lastActive: "1 day ago" },
  { id: 3, name: "Emma Williams", email: "emma@company.com", role: "Designer", status: "Inactive", lastActive: "3 days ago" },
];

/* ---------- Avatar ---------- */
const Avatar = ({ name }) => {
  const initials = name.split(" ").map(s => s[0]).slice(0,2).join("");
  return (
    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] flex items-center justify-center text-white font-semibold">
      {initials}
    </div>
  );
};

/* ---------- Badges ---------- */
const RoleBadge = ({ role }) => (
  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[rgba(124,58,237,0.12)] text-purple-300">
    {role}
  </span>
);

const StatusBadge = ({ status }) => {
  const isActive = status === "Active";
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${isActive ? "text-emerald-300 bg-emerald-900/20" : "text-rose-300 bg-rose-900/20"}`}>
      {status}
    </span>
  );
};

/* ---------- New User Modal ---------- */
const NewUserModal = ({ open, onClose, onSave }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Developer",
    status: "Active",
  });

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    if (!form.name || !form.email) {
      alert("Name and Email are required.");
      return;
    }
    onSave(form);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/50 z-40" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ scale:0.8, opacity:0 }}
            animate={{ scale:1, opacity:1 }}
            exit={{ scale:0.8, opacity:0 }}
          >
            <div className="w-full max-w-md rounded-xl bg-[rgba(18,22,30,0.95)] p-6 border border-white/10">

              <h2 className="text-xl font-semibold text-white mb-4">Create New User</h2>

              {/* Input fields */}
              {["name", "email"].map((field) => (
                <div className="mb-4" key={field}>
                  <label className="text-sm text-slate-300 capitalize">{field}</label>
                  <input
                    name={field}
                    className="w-full mt-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none"
                    onChange={handleChange}
                  />
                </div>
              ))}

              <div className="mb-4">
                <label className="text-sm text-slate-300">Role</label>
                <select
                  name="role"
                  className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 mt-1 text-sm text-white outline-none"
                  onChange={handleChange}
                >
                  <option>Developer</option>
                  <option>Designer</option>
                  <option>Manager</option>
                  <option>Admin</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="text-sm text-slate-300">Status</label>
                <select
                  name="status"
                  className="w-full bg-[rgba(18,22,30,0.95)] border border-white/10 rounded-lg px-3 py-2 mt-1 text-sm text-white outline-none"
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={onClose} className="px-4 py-2 bg-white/5 rounded-lg text-slate-300 hover:bg-white/10 text-sm">Cancel</button>
                <button onClick={handleSave} className="px-4 py-2 bg-gradient-to-br from-[#6d28d9] to-[#7c3aed] text-white rounded-lg text-sm">Save User</button>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

/* ---------- DELETE USER MODAL ---------- */
const DeleteModal = ({ open, onClose, onConfirm, user }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/50 z-40" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ scale:0.8, opacity:0 }}
            animate={{ scale:1, opacity:1 }}
            exit={{ scale:0.8, opacity:0 }}
          >
            <div className="w-full max-w-sm rounded-xl bg-[rgba(18,22,30,0.95)] p-6 border border-white/10">

              <h2 className="text-lg text-white font-semibold mb-3">Delete User</h2>
              <p className="text-slate-300 text-sm mb-6">
                Are you sure you want to delete <span className="text-white">{user?.name}</span>?  
                This action cannot be undone.
              </p>

              <div className="flex justify-end gap-3">
                <button onClick={onClose} className="px-4 py-2 bg-white/5 rounded-lg text-slate-300 hover:bg-white/10 text-sm">Cancel</button>
                <button onClick={onConfirm} className="px-4 py-2 bg-red-600/80 hover:bg-red-600 rounded-lg text-white text-sm">Delete</button>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};





/* ---------- MAIN USERS PAGE ---------- */
export default function Users() {
  const [users, setUsers] = useState(MOCK_USERS);
  const [query, setQuery] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    );
  }, [users, query]);

  const handleSaveNewUser = (newUser) => {
    setUsers(prev => [
      {
        id: prev.length + 1,
        ...newUser,
        lastActive: "Just now"
      },
      ...prev
    ]);
  };

  const confirmDelete = () => {
    setUsers(prev => prev.filter(u => u.id !== selectedUser.id));
    setDeleteModal(false);
  };

  return (
    <div className="max-w-[1200px] mx-auto">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6 mt-1">
        <div>
          <h1 className="text-2xl font-semibold text-white">Users</h1>
          <p className="text-xs text-slate-400 mt-1">Manage accounts, roles and statuses.</p>
        </div>

        <button
          onClick={() => setOpenModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-gradient-to-br from-[#6d28d9] to-[#7c3aed]"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          New User
        </button>
      </div>

      {/* New User Modal */}
      <NewUserModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSave={handleSaveNewUser}
      />

      {/* Delete Modal */}
      <DeleteModal
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={confirmDelete}
        user={selectedUser}
      />

      {/* Users Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(u => (
          <div key={u.id} className="rounded-xl p-[1px] bg-gradient-to-r from-[#6d28d9] to-[#7c3aed]">
            <div className="rounded-xl bg-[rgba(18,22,30,0.95)] p-4">

              {/* TOP ROW */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar name={u.name} />
                  <div>
                    <div className="text-sm font-medium text-white">{u.name}</div>
                    <div className="text-xs text-slate-400">{u.email}</div>
                  </div>
                </div>

                {/* DELETE BUTTON */}
                <button
                  onClick={() => {
                    setSelectedUser(u);
                    setDeleteModal(true);
                  }}
                  className="p-2 rounded-md hover:bg-white/5"
                  title="Delete user"
                >
                  <svg className="w-4 h-4 text-rose-400" viewBox="0 0 24 24" fill="none">
                    <path d="M3 6h18M8 6v12a2 2 0 002 2h4a2 2 0 002-2V6M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.2"/>
                  </svg>
                </button>
              </div>

              {/* BADGES */}
              <div className="flex items-center justify-between mt-4">
                <RoleBadge role={u.role} />
                <StatusBadge status={u.status} />
              </div>

              {/* FOOTER */}
              <div className="mt-4 text-xs text-slate-400">
                Last active: <span className="text-slate-300">{u.lastActive}</span>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
