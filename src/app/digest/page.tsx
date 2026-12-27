import type { Metadata } from "next";
import Link from "next/link";
import { SubscribeForm } from "@/components/subscribe-form";

export const metadata: Metadata = {
  title: "Weekly digest",
  description:
    "Every Monday: the new e-commerce MCP servers in the registry, verified movers, and the x402 frontier. Free.",
};

const highlights = [
  {
    title: "AgentAPIHub: live marketplace data, paid in USDC",
    text: "Walmart, Shopee, TikTok Shop, Shopify and WooCommerce product & pricing data, payable per call with x402 USDC — agents settling with agents.",
    slug: "agentapihub",
  },
  {
    title: "ARC: can an agent reach your checkout?",
    text: "A free, no-sign-in MCP check of whether a shopping agent can complete checkout on your store. Run it before your competitors do.",
    slug: "arc-checkout",
  },
  {
    title: "Meta ads MCP opens to every developer",
    text: "Since July 16, 2026 any developer with a Meta app can connect an agent to campaign creation, A/B tests and catalogs — with rules to guard budgets.",
    slug: "meta-ads-mcp",
  },
];

export default function DigestPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        The AgentRadar digest
      </h1>
      <p className="mt-3 leading-relaxed text-slate-400">
        One email, every Monday. The new e-commerce MCP servers in the official
        registry, verified and summarized; what moved by category; what quietly went
        dark; and one dispatch from the x402 frontier, where agents pay agents in
        stablecoins. Free, no spam, unsubscribe anytime.
      </p>

      <div className="mt-8">
        <SubscribeForm />
      </div>

      <div className="mt-12 border-t border-slate-800 pt-8">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Issue #0 — Launch issue (preview)
        </p>
        <h2 className="mt-2 text-xl font-bold text-slate-100">
          The registry passes 1,500 e-commerce servers
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">
          As of December 9, 2026, the official MCP registry lists 1,522 servers that
          describe themselves as e-commerce — up from roughly 50 at launch in November
          2024. 332 are tagged Shopify, 167 are payments, and 1,300 expose a public
          address. The store-team side — search, merchandising, analytics — is where
          verified, well-funded servers are still scarce. That gap is this newsletter&rsquo;s
          beat.
        </p>
        <div className="mt-6 space-y-4">
          {highlights.map((h) => (
            <div key={h.slug} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              <Link href={`/servers/${h.slug}`} className="font-semibold text-slate-100 hover:text-emerald-300">
                {h.title}
              </Link>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{h.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-slate-500">
          Sources for issue #0: the official MCP registry via the Hello Retail open
          index (checked 2026-12-09) and the Loop Voice e-commerce MCP guide (checked
          2026-12-21).
        </p>
      </div>
    </div>
  );
}
