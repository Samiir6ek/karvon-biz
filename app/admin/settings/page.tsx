import { db } from "@/lib/db/client";
import { getAdminSession } from "@/lib/auth/session";
import { AdminUsersSection } from "@/components/admin/AdminUsersSection";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { RetentionButton } from "@/components/admin/RetentionButton";

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  const auditLog = await db.adminAuditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-lg font-bold text-slate-900">Settings</h1>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">Admin users</h2>
        <AdminUsersSection
          isOwner={session.role === "owner"}
          currentAdminId={session.adminId ?? ""}
        />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">Change your password</h2>
        <ChangePasswordForm />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-1 text-sm font-semibold text-slate-700">Data retention</h2>
        <p className="mb-3 text-xs text-slate-500">
          Raw events older than 13 months can be deleted manually here, or automatically
          via a scheduled hit to <code>POST /api/cron/rollup</code>'s sibling retention job
          — see the deploy notes for wiring up a Railway cron.
        </p>
        <RetentionButton />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-slate-700">Audit log</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs text-slate-400">
              <th className="py-2 font-medium">When</th>
              <th className="py-2 font-medium">Admin</th>
              <th className="py-2 font-medium">Action</th>
              <th className="py-2 font-medium">Detail</th>
              <th className="py-2 font-medium">IP</th>
            </tr>
          </thead>
          <tbody>
            {auditLog.map((entry) => (
              <tr key={entry.id} className="border-b border-slate-100 align-top">
                <td className="py-2 whitespace-nowrap text-slate-600">
                  {entry.createdAt.toISOString().replace("T", " ").slice(0, 19)}
                </td>
                <td className="py-2 text-slate-800">{entry.adminEmail}</td>
                <td className="py-2 text-slate-800">{entry.action}</td>
                <td className="py-2 text-slate-500">
                  {entry.detail ? JSON.stringify(entry.detail) : "—"}
                </td>
                <td className="py-2 text-slate-500">{entry.ip ?? "—"}</td>
              </tr>
            ))}
            {auditLog.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-400">
                  No activity logged yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
