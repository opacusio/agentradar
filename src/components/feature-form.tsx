"use client";

import { useState } from "react";

const TIERS = [
  { id: "featured-listing", label: "Featured listing — $49/mo" },
  { id: "digest-sponsorship", label: "Digest sponsorship — $150/issue" },
  { id: "vendor-report", label: "Vendor report — $99 one-time" },
];

export function FeatureForm() {
  const [form, setForm] = useState({ serverName: "", url: "", contactEmail: "", tier: "featured-listing", txHash: "", message: "" });
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  function update(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/feature-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setState("error");
        setError(data.error ?? "Something went wrong. Try again.");
        return;
      }
      setState("done");
    } catch {
      setState("error");
      setError("Network error. Try again.");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-sm text-emerald-200">
        <p className="font-semibold text-emerald-300">Request received.</p>
        <p className="mt-2 leading-relaxed">
          To go faster, send USDT (TRC-20) to the wallet on this page now and paste
          your transaction hash in a reply — we go live within 48 hours of on-chain
          confirmation. Otherwise we reply within 24 hours with a payment link (USDT,
          USDC, BTC and 300+ coins).
        </p>
      </div>
    );
  }

  const input =
    "w-full rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none";

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-400">Server or tool name *</label>
          <input className={input} required value={form.serverName} onChange={(e) => update("serverName", e.target.value)} placeholder="Acme Product MCP" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-400">Website or registry URL</label>
          <input className={input} value={form.url} onChange={(e) => update("url", e.target.value)} placeholder="https://…" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-400">Contact email *</label>
          <input className={input} required type="email" value={form.contactEmail} onChange={(e) => update("contactEmail", e.target.value)} placeholder="founder@acme.dev" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-400">Placement *</label>
          <select className={input} value={form.tier} onChange={(e) => update("tier", e.target.value)}>
            {TIERS.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-400">Transaction hash (optional)</label>
        <input className={input} value={form.txHash} onChange={(e) => update("txHash", e.target.value)} placeholder="Paste your on-chain TX id if you already paid" />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-400">Anything we should know?</label>
        <textarea className={input} rows={3} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="What your server does, who it is for…" />
      </div>
      {state === "error" && <p className="text-sm text-red-400">{error}</p>}
      <button
        type="submit"
        disabled={state === "loading"}
        className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
      >
        {state === "loading" ? "Sending…" : "Request placement"}
      </button>
      <p className="text-xs text-slate-500">
        No prepayment. Direct USDT (TRC-20) to the wallet on this page, or request a
        link for USDC / BTC / 300+ coins — you confirm on-chain.
      </p>
    </form>
  );
}
