"use client";

import { useMemo, useState } from "react";
import type { Category, RadarServer } from "@/lib/servers";
import { CATEGORIES, AUDIENCES } from "@/lib/servers";
import { ServerCard } from "./server-card";

type AudienceFilter = "all" | RadarServer["audience"];

export function Directory({ servers }: { servers: RadarServer[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [audience, setAudience] = useState<AudienceFilter>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return servers.filter((s) => {
      if (category !== "all" && s.category !== category) return false;
      if (audience !== "all" && s.audience !== audience) return false;
      if (
        q &&
        !`${s.name} ${s.vendor} ${s.oneLiner} ${s.description}`.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
  }, [servers, query, category, audience]);

  const catButton = (id: Category | "all", label: string, count: number) => {
    const active = category === id;
    return (
      <button
        key={id}
        onClick={() => setCategory(id)}
        className={`rounded-full border px-3 py-1.5 text-xs transition ${
          active
            ? "border-emerald-400 bg-emerald-500/15 text-emerald-300"
            : "border-slate-700 bg-slate-900/60 text-slate-400 hover:border-slate-500 hover:text-slate-200"
        }`}
      >
        {label} <span className="ml-1 text-slate-500">{count}</span>
      </button>
    );
  };

  const countFor = (id: Category) => servers.filter((s) => s.category === id).length;

  return (
    <div>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search servers, vendors, jobs…"
            className="w-full max-w-xs rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
          <select
            value={audience}
            onChange={(e) => setAudience(e.target.value as AudienceFilter)}
            className="rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-sm text-slate-300 focus:border-emerald-500 focus:outline-none"
          >
            <option value="all">Any audience</option>
            {Object.entries(AUDIENCES).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <span className="ml-auto text-xs text-slate-500">
            {filtered.length} of {servers.length} servers
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {catButton("all", "All", servers.length)}
          {CATEGORIES.filter((c) => countFor(c.id) > 0).map((c) =>
            catButton(c.id, c.label, countFor(c.id)),
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">
          Nothing on the radar for that filter. Try clearing the search.
        </p>
      ) : (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <ServerCard key={s.slug} server={s} />
          ))}
        </div>
      )}
    </div>
  );
}
