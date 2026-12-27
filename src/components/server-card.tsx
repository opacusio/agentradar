import Link from "next/link";
import type { RadarServer } from "@/lib/servers";
import { AUDIENCES, CAN_WRITE_LABEL, getCategory } from "@/lib/servers";

function WriteBadge({ server }: { server: RadarServer }) {
  const style =
    server.canWrite === "yes"
      ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
      : server.canWrite === "partial"
        ? "bg-sky-500/10 text-sky-300 border-sky-500/30"
        : server.canWrite === "no"
          ? "bg-slate-700/40 text-slate-300 border-slate-600/40"
          : "bg-slate-700/40 text-slate-400 border-slate-600/40";
  return <span className={`rounded border px-1.5 py-0.5 text-[11px] ${style}`}>{CAN_WRITE_LABEL[server.canWrite]}</span>;
}

export function ServerCard({ server }: { server: RadarServer }) {
  const category = getCategory(server.category);
  return (
    <Link
      href={`/servers/${server.slug}`}
      className="group flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-emerald-500/50 hover:bg-slate-900"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-100 group-hover:text-emerald-300">{server.name}</h3>
          <p className="mt-0.5 text-xs text-slate-500">{server.vendor}</p>
        </div>
        {server.editorsPick && (
          <span className="shrink-0 rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[11px] text-emerald-300">
            Editor&rsquo;s pick
          </span>
        )}
      </div>
      <p className="mt-2.5 line-clamp-2 text-sm text-slate-400">{server.oneLiner}</p>
      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4 text-[11px]">
        {category && (
          <span className="rounded border border-slate-700 bg-slate-800/60 px-1.5 py-0.5 text-slate-300">
            {category.label}
          </span>
        )}
        <span className="rounded border border-slate-700 bg-slate-800/60 px-1.5 py-0.5 text-slate-300">
          {AUDIENCES[server.audience]}
        </span>
        <WriteBadge server={server} />
        {server.x402 && (
          <span className="rounded border border-violet-500/40 bg-violet-500/10 px-1.5 py-0.5 text-violet-300">
            x402
          </span>
        )}
      </div>
    </Link>
  );
}
