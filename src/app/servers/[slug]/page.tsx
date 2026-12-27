import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AUDIENCES, CAN_WRITE_LABEL, SERVERS, getCategory, getServer, getSourceLink } from "@/lib/servers";

export function generateStaticParams() {
  return SERVERS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const server = getServer(slug);
  if (!server) return { title: "Server not found" };
  return {
    title: `${server.name} — ${server.vendor}`,
    description: server.oneLiner,
  };
}

export default async function ServerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const server = getServer(slug);
  if (!server) notFound();

  const category = getCategory(server.category);
  const source = getSourceLink(server);

  const row = (label: string, value: React.ReactNode) => (
    <div className="flex flex-col gap-1 border-b border-slate-800/60 py-3 sm:flex-row sm:gap-6">
      <span className="w-40 shrink-0 text-xs font-medium uppercase tracking-wide text-slate-500">{label}</span>
      <span className="text-sm text-slate-300">{value}</span>
    </div>
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/#directory" className="text-sm text-slate-500 transition hover:text-emerald-300">
        ← Back to directory
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {category && (
          <Link
            href="/#directory"
            className="rounded border border-slate-700 bg-slate-800/60 px-2 py-0.5 text-xs text-slate-300"
          >
            {category.label}
          </Link>
        )}
        <span className="rounded border border-slate-700 bg-slate-800/60 px-2 py-0.5 text-xs text-slate-300">
          {AUDIENCES[server.audience]}
        </span>
        {server.x402 && (
          <span className="rounded border border-violet-500/40 bg-violet-500/10 px-2 py-0.5 text-xs text-violet-300">x402</span>
        )}
        {server.editorsPick && (
          <span className="rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-300">
            Editor&rsquo;s pick
          </span>
        )}
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-50">{server.name}</h1>
      <p className="mt-1 text-slate-400">{server.vendor}</p>
      <p className="mt-4 text-lg leading-relaxed text-slate-300">{server.oneLiner}</p>
      <p className="mt-4 leading-relaxed text-slate-400">{server.description}</p>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/50 px-5 py-1">
        {row("Status", server.status)}
        {row("Authentication", server.auth)}
        {row("Data access", CAN_WRITE_LABEL[server.canWrite])}
        {server.tools ? row("Tools exposed", `~${server.tools}`) : null}
        {server.registryId ? row("Registry ID", <span className="font-mono text-emerald-300">{server.registryId}</span>) : null}
        {row("Verified", `${server.verified} · via ${server.verifiedVia}`)}
        {row(
          "Links",
          (
            <span className="flex flex-wrap gap-4">
              {server.url && (
                <a href={server.url} target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:underline">
                  Vendor site
                </a>
              )}
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:underline">
                {source.label}
              </a>
            </span>
          ),
        )}
      </div>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/30 p-5 text-sm text-slate-400">
        Verified from public sources only — the official MCP registry, vendor documentation
        and the community indexes listed above. Details change fast in this ecosystem;
        always check the vendor&rsquo;s own pages before connecting a server to your store.
      </div>
    </div>
  );
}
