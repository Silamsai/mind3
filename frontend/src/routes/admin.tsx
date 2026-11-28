import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  Inbox,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";

import {
  AuthError,
  LEAD_STATUSES,
  STATUS_LABEL,
  changePassword,
  clearSession,
  deleteLead,
  fetchLeads,
  getSession,
  login,
  updateLead,
  type Lead,
  type LeadStatus,
} from "@/lib/admin-api";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin — Mind3.ai Solutions" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => setAuthed(getSession() !== null), []);
  return authed ? <Dashboard onLogout={() => setAuthed(false)} /> : <Login onSuccess={() => setAuthed(true)} />;
}

/* ------------------------------------------------------------------ */
/* Login                                                               */
/* ------------------------------------------------------------------ */

function Login({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const r = await login(password);
    setBusy(false);
    if (r.ok) onSuccess();
    else setError(r.error);
  }

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-4">
      <div className="animate-drift absolute -left-24 top-10 -z-10 h-80 w-80 rounded-full bg-tile-violet/40 blur-3xl" />
      <div className="animate-drift absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-tile-green/40 blur-3xl" style={{ animationDelay: "-8s" }} />

      <form onSubmit={onSubmit} className="animate-pop-in w-full max-w-sm rounded-[2rem] border border-border bg-card p-8 shadow-2xl">
        <img src="/mind3-logo.png" alt="Mind3.ai Solutions" width={1447} height={330} className="h-10 w-auto" />
        <div className="mt-8 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-ink-foreground">
            <Lock className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Admin portal</h1>
            <p className="text-sm text-muted-foreground">Enter the password to continue.</p>
          </div>
        </div>

        <label htmlFor="admin-password" className="mt-8 block text-sm font-semibold">
          Password
        </label>
        <div className="relative mt-2">
          <input
            id="admin-password"
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            autoComplete="current-password"
            required
            className="w-full rounded-2xl border border-border bg-background px-4 py-3 pr-12 outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted"
          >
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm font-semibold text-destructive">
            {error}
          </p>
        )}
        <button
          disabled={busy || !password}
          className="mt-6 w-full rounded-full bg-ink px-6 py-3.5 font-semibold text-ink-foreground transition hover:bg-primary disabled:opacity-50"
        >
          {busy ? "Checking…" : "Log in"}
        </button>
        <Link to="/" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to website
        </Link>
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dashboard                                                           */
/* ------------------------------------------------------------------ */

const statusStyle: Record<LeadStatus, string> = {
  new: "bg-tile-blue",
  contacted: "bg-tile-yellow",
  in_progress: "bg-tile-violet",
  won: "bg-tile-green",
  lost: "bg-muted text-muted-foreground",
};

type Filter = "all" | LeadStatus;

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [hasStatus, setHasStatus] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [setupHint, setSetupHint] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [service, setService] = useState("all");
  const [showPassword, setShowPassword] = useState(false);

  const logout = useCallback(() => {
    clearSession();
    onLogout();
  }, [onLogout]);

  // Runs an API call; a 401 sends the admin back to the login screen.
  const guard = useCallback(
    async <T,>(fn: () => Promise<T>): Promise<T | null> => {
      try {
        return await fn();
      } catch (e) {
        if (e instanceof AuthError) logout();
        return null;
      }
    },
    [logout],
  );

  const load = useCallback(async () => {
    setLoading(true);
    const r = await guard(fetchLeads);
    setLoading(false);
    if (!r) return;
    if (r.ok) {
      setLeads(r.leads);
      setHasStatus(r.features.status);
      setSetupHint(r.setupHint ?? "");
      setError("");
    } else {
      setError(r.error);
    }
  }, [guard]);

  useEffect(() => {
    void load();
  }, [load]);

  const services = useMemo(() => [...new Set(leads.map((l) => l.service).filter((s): s is string => !!s))].sort(), [leads]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: leads.length, new: 0, contacted: 0, in_progress: 0, won: 0, lost: 0 };
    for (const l of leads) c[l.status ?? "new"] += 1;
    return c;
  }, [leads]);

  const thisWeek = useMemo(() => {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return leads.filter((l) => new Date(l.created_at).getTime() > weekAgo).length;
  }, [leads]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter(
      (l) =>
        (filter === "all" || (l.status ?? "new") === filter) &&
        (service === "all" || l.service === service) &&
        (!q || [l.name, l.email, l.message, l.service ?? "", l.notes ?? ""].some((v) => v.toLowerCase().includes(q))),
    );
  }, [leads, filter, query, service]);

  async function save(id: string, patch: { status?: LeadStatus; notes?: string | null }) {
    const r = await guard(() => updateLead(id, patch));
    if (!r) return false;
    if (r.ok) {
      setLeads((ls) => ls.map((l) => (l.id === id ? r.lead : l)));
      return true;
    }
    if (r.setup === "columns") {
      setHasStatus(false);
      setSetupHint(r.error);
    } else setError(r.error);
    return false;
  }

  async function remove(id: string) {
    const r = await guard(() => deleteLead(id));
    if (r?.ok) setLeads((ls) => ls.filter((l) => l.id !== id));
    else if (r) setError(r.error);
  }

  function exportCsv() {
    const cols = ["created_at", "name", "email", "service", "status", "message", "notes"] as const;
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [cols.join(","), ...visible.map((l) => cols.map((c) => esc(c === "status" ? (l.status ?? "new") : l[c])).join(","))];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `mind3-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  const stats = [
    { label: "Total leads", value: counts.all, icon: Users, c: "bg-tile-blue" },
    { label: "New", value: counts.new, icon: Inbox, c: "bg-tile-yellow" },
    { label: "This week", value: thisWeek, icon: CalendarDays, c: "bg-tile-pink" },
    { label: "Won", value: counts.won, icon: Trophy, c: "bg-tile-green" },
  ];

  return (
    <div className="min-h-screen">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <img src="/mind3-logo.png" alt="Mind3.ai Solutions" width={1447} height={330} className="h-8 w-auto sm:h-10" />
            <span className="hidden rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink-foreground sm:inline">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <IconButton label="Refresh" onClick={() => void load()}>
              <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
            </IconButton>
            <IconButton label="Export CSV" onClick={exportCsv} disabled={!visible.length}>
              <Download className="h-4 w-4" />
            </IconButton>
            <IconButton label="Change password" onClick={() => setShowPassword(true)}>
              <KeyRound className="h-4 w-4" />
            </IconButton>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ink-foreground transition hover:bg-primary"
            >
              <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>

      {showPassword && <ChangePasswordDialog onClose={() => setShowPassword(false)} onExpired={logout} />}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-5 md:py-12">
        <div className="animate-page-in">
          <p className="eyebrow">Leads</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            People who <span className="accent-serif text-gradient pr-2">reached out.</span>
          </h1>
          <p className="mt-3 text-muted-foreground">Everyone who sent the contact form. Track each one from new to won.</p>
        </div>

        {error && <Banner tone="error">{error}</Banner>}
        {!error && (setupHint || !hasStatus) && (
          <Banner tone="warn">
            {setupHint || "Status and notes are turned off."} Until then you can still view, export and delete leads.
          </Banner>
        )}

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={cn("animate-pop-in rounded-3xl p-5", s.c)} style={{ animationDelay: `${i * 70}ms` }}>
              <s.icon className="h-5 w-5" />
              <p className="mt-4 text-4xl font-extrabold">{loading && !leads.length ? "–" : s.value}</p>
              <p className="mt-1 text-sm font-semibold opacity-75">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {hasStatus && (
            <div className="flex flex-wrap gap-1 rounded-full border border-border bg-card p-1">
              {(["all", ...LEAD_STATUSES] as Filter[]).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm font-semibold transition",
                    filter === f ? "bg-ink text-ink-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {f === "all" ? "All" : STATUS_LABEL[f]} <span className="opacity-60">{counts[f]}</span>
                </button>
              ))}
            </div>
          )}
          <div className="flex flex-1 flex-col gap-3 sm:flex-row lg:max-w-xl lg:justify-end">
            <label className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, email, message…"
                aria-label="Search leads"
                className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-base outline-none md:text-sm focus:border-primary"
              />
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              aria-label="Filter by service"
              className="rounded-full border border-border bg-card px-4 py-2.5 text-base font-semibold outline-none focus:border-primary md:text-sm"
            >
              <option value="all">All services</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Leads */}
        <div className="mt-6 space-y-4">
          {loading && !leads.length ? (
            [0, 1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-3xl bg-muted" />)
          ) : visible.length ? (
            visible.map((l, i) => (
              <LeadCard key={l.id} lead={l} index={i} hasStatus={hasStatus} onSave={save} onDelete={remove} />
            ))
          ) : (
            <div className="grid place-items-center rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center">
              <Sparkles className="h-8 w-8 text-primary" />
              <p className="mt-4 text-lg font-bold">{leads.length ? "No leads match these filters." : "No leads yet."}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {leads.length ? "Try another status, service or search." : "New contact form submissions will appear here."}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lead card                                                           */
/* ------------------------------------------------------------------ */

function LeadCard({
  lead,
  index,
  hasStatus,
  onSave,
  onDelete,
}: {
  lead: Lead;
  index: number;
  hasStatus: boolean;
  onSave: (id: string, patch: { status?: LeadStatus; notes?: string | null }) => Promise<boolean>;
  onDelete: (id: string) => Promise<void>;
}) {
  const status = lead.status ?? "new";
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [savedNotes, setSavedNotes] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [copied, setCopied] = useState(false);
  const dirty = notes !== (lead.notes ?? "");

  async function saveNotes() {
    if (await onSave(lead.id, { notes: notes.trim() ? notes : null })) {
      setSavedNotes(true);
      setTimeout(() => setSavedNotes(false), 1800);
    }
  }

  const created = new Date(lead.created_at);
  const long = lead.message.length > 220;

  return (
    <article
      className="animate-pop-in rounded-3xl border border-border bg-card p-5 transition hover:shadow-xl sm:p-6"
      style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-extrabold">{lead.name}</h2>
            {lead.service && <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{lead.service}</span>}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary">
              <Mail className="h-4 w-4" /> {lead.email}
            </a>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard?.writeText(lead.email);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="inline-flex items-center gap-1 hover:text-foreground"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? "Copied" : "Copy"}
            </button>
            <span title={created.toLocaleString()}>
              {created.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })} ·{" "}
              {created.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
        </div>

        {hasStatus && (
          <select
            value={status}
            onChange={(e) => void onSave(lead.id, { status: e.target.value as LeadStatus })}
            aria-label={`Status for ${lead.name}`}
            className={cn("shrink-0 self-start rounded-full px-4 py-2 text-sm font-bold outline-none", statusStyle[status])}
          >
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s} className="bg-background text-foreground">
                {STATUS_LABEL[s]}
              </option>
            ))}
          </select>
        )}
      </div>

      <p className={cn("mt-4 whitespace-pre-wrap rounded-2xl bg-background p-4 text-sm leading-relaxed", !expanded && long && "line-clamp-3")}>
        {lead.message}
      </p>
      {long && (
        <button type="button" onClick={() => setExpanded((e) => !e)} className="mt-2 text-sm font-semibold text-primary">
          {expanded ? "Show less" : "Read full message"}
        </button>
      )}

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
        {hasStatus && (
          <div className="flex-1">
            <label htmlFor={`notes-${lead.id}`} className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Private notes
            </label>
            <textarea
              id={`notes-${lead.id}`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              maxLength={5000}
              placeholder="e.g. Called on Monday, sending a quote…"
              className="mt-1 w-full resize-y rounded-2xl border border-border bg-background px-4 py-2.5 text-base outline-none focus:border-primary md:text-sm"
            />
          </div>
        )}
        <div className="flex items-center gap-2 sm:pb-1">
          {hasStatus && (
            <button
              type="button"
              onClick={() => void saveNotes()}
              disabled={!dirty}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ink-foreground transition hover:bg-primary disabled:opacity-40"
            >
              {savedNotes ? <Check className="h-4 w-4" /> : null} {savedNotes ? "Saved" : "Save notes"}
            </button>
          )}
          {confirming ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-destructive/40 px-3 py-1.5 text-sm">
              Delete?
              <button type="button" onClick={() => void onDelete(lead.id)} className="font-bold text-destructive">
                Yes
              </button>
              <button type="button" onClick={() => setConfirming(false)} className="font-semibold text-muted-foreground">
                No
              </button>
            </span>
          ) : (
            <IconButton label={`Delete ${lead.name}`} onClick={() => setConfirming(true)}>
              <Trash2 className="h-4 w-4" />
            </IconButton>
          )}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Change password                                                     */
/* ------------------------------------------------------------------ */

function ChangePasswordDialog({ onClose, onExpired }: { onClose: () => void; onExpired: () => void }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (next.length < 8) return setError("The new password must be at least 8 characters.");
    if (next !== confirm) return setError("The new passwords don't match.");
    setBusy(true);
    try {
      const r = await changePassword(current, next);
      if (r.ok) setDone(true);
      else setError(r.error);
    } catch (err) {
      if (err instanceof AuthError) onExpired();
    } finally {
      setBusy(false);
    }
  }

  const input = "mt-1 w-full rounded-2xl border border-border bg-background px-4 py-2.5 text-base outline-none focus:border-primary md:text-sm";
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 px-4 backdrop-blur-sm" role="dialog" aria-label="Change password">
      <form onSubmit={onSubmit} className="animate-pop-in w-full max-w-sm rounded-3xl border border-border bg-card p-6 shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-ink-foreground">
            <KeyRound className="h-5 w-5" />
          </span>
          <h2 className="text-xl font-extrabold">Change password</h2>
        </div>
        {done ? (
          <>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold">
              <Check className="h-4 w-4 text-primary" /> Password changed. Other devices have been logged out.
            </p>
            <button type="button" onClick={onClose} className="mt-6 w-full rounded-full bg-ink px-6 py-3 font-semibold text-ink-foreground">
              Done
            </button>
          </>
        ) : (
          <>
            <label className="mt-5 block text-sm font-semibold">
              Current password
              <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" required className={input} />
            </label>
            <label className="mt-3 block text-sm font-semibold">
              New password <span className="font-normal text-muted-foreground">(at least 8 characters)</span>
              <input type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" required className={input} />
            </label>
            <label className="mt-3 block text-sm font-semibold">
              Confirm new password
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" required className={input} />
            </label>
            {error && <p role="alert" className="mt-3 text-sm font-semibold text-destructive">{error}</p>}
            <div className="mt-6 flex gap-2">
              <button type="button" onClick={onClose} className="flex-1 rounded-full border border-border px-5 py-3 font-semibold">
                Cancel
              </button>
              <button disabled={busy} className="flex-1 rounded-full bg-ink px-5 py-3 font-semibold text-ink-foreground transition hover:bg-primary disabled:opacity-50">
                {busy ? "Saving…" : "Save"}
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function IconButton({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition hover:border-primary hover:text-foreground disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function Banner({ tone, children }: { tone: "error" | "warn"; children: React.ReactNode }) {
  return (
    <div
      role="alert"
      className={cn(
        "mt-6 flex items-start gap-3 rounded-2xl border p-4 text-sm",
        tone === "error" ? "border-destructive/30 bg-destructive/10" : "border-tile-yellow bg-tile-yellow/40",
      )}
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <p>{children}</p>
    </div>
  );
}
