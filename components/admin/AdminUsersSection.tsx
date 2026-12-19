"use client";

import { useEffect, useState } from "react";

type AdminRow = { id: string; email: string; role: string; createdAt: string };

export function AdminUsersSection({
  isOwner,
  currentAdminId,
}: {
  isOwner: boolean;
  currentAdminId: string;
}) {
  const [admins, setAdmins] = useState<AdminRow[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "owner">("admin");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/admins");
    const data = await res.json();
    if (data.ok) setAdmins(data.admins);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await fetch("/api/admin/admins", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });
    const data = await res.json();
    if (data.ok) {
      setEmail("");
      setPassword("");
      load();
    } else {
      setError(data.error ?? "Failed to create admin.");
    }
    setLoading(false);
  }

  async function handleRemove(id: string) {
    if (!confirm("Remove this admin? They'll be signed out immediately.")) return;
    await fetch(`/api/admin/admins/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="flex flex-col gap-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-xs text-slate-400">
            <th className="py-2 font-medium">Email</th>
            <th className="py-2 font-medium">Role</th>
            <th className="py-2 font-medium">Added</th>
            {isOwner && <th className="py-2 font-medium">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {admins.map((a) => (
            <tr key={a.id} className="border-b border-slate-100">
              <td className="py-2 text-slate-800">{a.email}</td>
              <td className="py-2 text-slate-600">{a.role}</td>
              <td className="py-2 text-slate-600">{a.createdAt.slice(0, 10)}</td>
              {isOwner && (
                <td className="py-2">
                  {a.id !== currentAdminId && (
                    <button
                      onClick={() => handleRemove(a.id)}
                      className="text-xs font-semibold text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {isOwner && (
        <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-2 border-t border-slate-100 pt-4">
          <label className="text-xs">
            <span className="mb-1 block font-medium text-slate-600">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
            />
          </label>
          <label className="text-xs">
            <span className="mb-1 block font-medium text-slate-600">Password</span>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
            />
          </label>
          <label className="text-xs">
            <span className="mb-1 block font-medium text-slate-600">Role</span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as "admin" | "owner")}
              className="rounded-md border border-slate-300 px-2 py-1.5 text-sm"
            >
              <option value="admin">admin</option>
              <option value="owner">owner</option>
            </select>
          </label>
          <button
            type="submit"
            disabled={loading}
            className="rounded-md bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            Add admin
          </button>
          {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
        </form>
      )}
    </div>
  );
}
