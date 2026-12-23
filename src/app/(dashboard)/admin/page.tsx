"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ShieldCheck, Ban, CheckCircle2, Eye } from "lucide-react";

interface AccountRow {
  id: string;
  name: string;
  createdAt: string;
  isDisabled: boolean;
  owner: { name: string | null; email: string } | null;
  memberCount: number;
  members: { name: string | null; email: string; role: string | null }[];
  whatsapp: { phoneNumberId: string; status: string } | null;
  contacts: number;
  conversations: number;
  ai: { limit: number; used: number } | null;
  plan: string;
}

interface Detail {
  contacts: { id: string; name: string | null; phone: string; email: string | null }[];
  conversations: {
    id: string; status: string; last_message_text: string | null;
    last_message_at: string | null; unread_count: number; contactLabel: string;
  }[];
}

export default function SuperAdminPage() {
  const [accounts, setAccounts] = useState<AccountRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [detail, setDetail] = useState<{ id: string; data: Detail } | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/accounts");
    if (!res.ok) {
      setError(res.status === 403 ? "Access denied — Super Admin only." : "Failed to load accounts.");
      return;
    }
    const json = await res.json();
    setAccounts(json.accounts);
  }, []);

  useEffect(() => { load(); }, [load]);

  const toggleDisable = async (a: AccountRow) => {
    const action = a.isDisabled ? "enable" : "disable";
    if (!window.confirm(`${action === "disable" ? "Disable" : "Enable"} "${a.name}"? ${action === "disable" ? "Members will not be able to sign in." : ""}`)) return;
    setBusy(a.id);
    const res = await fetch(`/api/admin/accounts/${a.id}/disable`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ disabled: !a.isDisabled }),
    });
    setBusy(null);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      window.alert(j.error ?? "Failed");
      return;
    }
    load();
  };

  const setAiLimit = async (a: AccountRow, limit: number) => {
    setBusy(a.id);
    const res = await fetch(`/api/admin/accounts/${a.id}/ai-limit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ limit }),
    });
    setBusy(null);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      window.alert(j.error ?? "Failed");
      return;
    }
    load();
  };

  const setPlan = async (a: AccountRow, plan: string) => {
    setBusy(a.id);
    const res = await fetch(`/api/admin/accounts/${a.id}/plan`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    setBusy(null);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      window.alert(j.error ?? "Failed");
      return;
    }
    load();
  };

  const viewAs = async (a: AccountRow) => {
    if (detail?.id === a.id) { setDetail(null); return; }
    const res = await fetch(`/api/admin/accounts/${a.id}`);
    if (res.ok) setDetail({ id: a.id, data: await res.json() });
  };

  if (error) return <div className="p-6 text-sm text-muted-foreground">{error}</div>;
  if (!accounts) return <div className="p-6 text-sm text-muted-foreground">Loading…</div>;

  return (
    <div className="mx-auto w-full max-w-5xl p-4 sm:p-6">
      <h1 className="flex items-center gap-2 text-xl font-semibold">
        <ShieldCheck className="h-5 w-5 text-primary" /> Super Admin
      </h1>
      <Link href="/admin/blog" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
        Write and manage blog posts
      </Link>
      <p className="mt-1 text-sm text-muted-foreground">
        {accounts.length} account(s) · {accounts.reduce((s, a) => s + a.contacts, 0)} contacts ·{" "}
        {accounts.reduce((s, a) => s + a.conversations, 0)} conversations
      </p>

      <div className="mt-6 space-y-3">
        {accounts.map((a) => (
          <div key={a.id} className="rounded-2xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-medium">
                  {a.name}
                  {a.isDisabled && (
                    <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-xs text-destructive">Disabled</span>
                  )}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {a.owner ? `${a.owner.name ?? ""} · ${a.owner.email}` : "No owner profile"} ·{" "}
                  {a.memberCount} member(s) · {a.contacts} contacts · {a.conversations} conversations
                  {a.whatsapp ? ` · WhatsApp ${a.whatsapp.status}` : " · WhatsApp not connected"}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {a.members.map((m) => `${m.email} (${m.role ?? "?"})`).join(", ")}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-2 text-sm">
                  Plan
                  <select
                    className="rounded-lg border border-border bg-card px-2 py-1.5 text-sm"
                    value={a.plan}
                    disabled={busy === a.id}
                    onChange={(e) => setPlan(a, e.target.value)}
                  >
                    <option value="">No limit</option>
                    <option value="starter">Starter</option>
                    <option value="growth">Growth</option>
                    <option value="pro">Pro</option>
                  </select>
                </label>
                <label className="flex items-center gap-2 text-sm">
                  AI
                  <select
                    className="rounded-lg border border-border bg-card px-2 py-1.5 text-sm"
                    value={a.ai?.limit ?? 0}
                    disabled={busy === a.id}
                    onChange={(e) => setAiLimit(a, Number(e.target.value))}
                  >
                    <option value={0}>Client&apos;s own key</option>
                    <option value={2000}>Growth: 2,000 / month</option>
                    <option value={5000}>Pro: 5,000 / month</option>
                    {a.ai && ![2000, 5000].includes(a.ai.limit) && <option value={a.ai.limit}>{a.ai.limit} / month</option>}
                  </select>
                  {a.ai && <span className="text-muted-foreground">{a.ai.used} used</span>}
                </label>
                <button onClick={() => viewAs(a)} className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted">
                  <Eye className="h-4 w-4" /> View
                </button>
                <button
                  onClick={() => toggleDisable(a)}
                  disabled={busy === a.id}
                  className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted disabled:opacity-50"
                >
                  {a.isDisabled ? <CheckCircle2 className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
                  {a.isDisabled ? "Enable" : "Disable"}
                </button>
              </div>
            </div>

            {detail?.id === a.id && (
              <div className="mt-4 grid gap-4 border-t border-border pt-4 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-medium">Recent contacts (read-only)</h3>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {detail.data.contacts.slice(0, 15).map((c) => (
                      <li key={c.id}>{c.name ?? "—"} · {c.phone}</li>
                    ))}
                    {detail.data.contacts.length === 0 && <li>No contacts yet.</li>}
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm font-medium">Recent conversations (read-only)</h3>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {detail.data.conversations.slice(0, 15).map((c) => (
                      <li key={c.id} className="truncate">
                        {c.contactLabel}: {c.last_message_text ?? "—"}
                      </li>
                    ))}
                    {detail.data.conversations.length === 0 && <li>No conversations yet.</li>}
                  </ul>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
