import Link from "next/link";
import { Directory } from "@/components/directory";
import { SubscribeForm } from "@/components/subscribe-form";
import { ServerCard } from "@/components/server-card";
import { SERVERS, getEditorsPicks, getStats, getX402Servers } from "@/lib/servers";

export default function HomePage() {
  const stats = getStats();
  const picks = getEditorsPicks();
  const x402 = getX402Servers();

  const stat = (value: string, label: string) => (
    <div key={label} className="rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3">
      <p className="font-mono text-2xl font-semibold text-emerald-400">{value}</p>
      <p className="mt-0.5 text-xs text-slate-400">{label}</p>
    </div>
  );

  return (
    <div>
      {/* Hero */}
      <section className="grid-bg radar-ring border-b border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-16">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Independent index · updated weekly · last checked Dec 2026
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl">
            The radar of <span className="text-emerald-400">MCP servers</span> and AI agents for e-commerce
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
            Shopping agents are arriving at every store. We track every e-commerce MCP
            server in the official registry, verify what each one can actually do, and
            publish the shortlist that store teams and builders need.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="#directory"
              className="rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Browse the directory
            </Link>
            <Link
              href="/digest"
              className="rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-emerald-500/60 hover:text-emerald-300"
            >
              Get the weekly digest
            </Link>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stat(stats.tracked.toLocaleString("en-US"), "e-commerce servers in the registry")}
            {stat(String(stats.curated), "curated & verified here")}
            {stat(String(stats.shopifyTagged), "registry servers tagged Shopify")}
            {stat("$60.4B", "agentic retail market, 2026")}
          </div>
        </div>
      </section>

      {/* Editor's picks */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-100">Editor&rsquo;s picks</h2>
            <p className="mt-1 text-sm text-slate-400">Where most store teams should start.</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {picks.map((s) => (
            <ServerCard key={s.slug} server={s} />
          ))}
        </div>
      </section>

      {/* x402 watch */}
      <section className="border-y border-slate-800/60 bg-slate-900/20">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold text-slate-100">The x402 watch</h2>
            <span className="rounded border border-violet-500/40 bg-violet-500/10 px-2 py-0.5 text-xs text-violet-300">
              agents pay agents
            </span>
          </div>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Servers that sell to AI agents directly, settling per call in stablecoins over
            the x402 protocol. The frontier of agent commerce — we track every new one.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {x402.map((s) => (
              <ServerCard key={s.slug} server={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Directory */}
      <section id="directory" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-100">The directory</h2>
        <p className="mt-1 text-sm text-slate-400">
          {stats.curated} verified servers across {stats.categories} job categories. Every
          entry checked against the official MCP registry and vendor documentation.
        </p>
        <div className="mt-6">
          <Directory servers={SERVERS} />
        </div>
      </section>

      {/* Digest CTA */}
      <section className="border-t border-slate-800/60 bg-slate-900/20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-slate-100">The AgentRadar digest</h2>
            <p className="mt-2 leading-relaxed text-slate-400">
              One email, every Monday: the new e-commerce servers in the registry, what
              moved, what quietly died, and one deep cut from the x402 frontier. Free.
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-slate-400">
              <li>— new servers of the week, verified</li>
              <li>— movers and shakers by category</li>
              <li>— the x402 watch: who sells to agents now</li>
            </ul>
          </div>
          <div className="self-center">
            <SubscribeForm />
          </div>
        </div>
      </section>

      {/* Featured CTA */}
      <section className="border-t border-slate-800/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-slate-900/60 to-slate-900/60 p-8">
            <h2 className="text-2xl font-bold text-slate-100">Built an e-commerce agent or MCP server?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
              Thousands of new apps fight for visibility every month. AgentRadar puts you
              in front of the store teams and builders who are wiring agents into their
              stack right now. Listing is free; featured placement starts at $49/mo — paid
              in crypto, from any country.
            </p>
            <Link
              href="/get-featured"
              className="mt-5 inline-block rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              See placements &amp; pricing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
