import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "How AgentRadar finds, verifies and lists e-commerce MCP servers and AI agents. Independent, labeled placements, crypto-native.",
};

const sections = [
  {
    h: "What we track",
    p: "Every server in the official MCP registry that describes itself as e-commerce, plus every official vendor MCP server we can verify in vendor documentation — across platforms (Shopify, WooCommerce, BigCommerce, Wix, Squarespace, commercetools, Salesforce, Adobe) and jobs (store management, shopping agents, payments, support, ads, analytics, search, SEO, data, content, developer tools).",
  },
  {
    h: "How entries are verified",
    p: "Three sources, no exceptions: the official MCP registry and community open indexes that check it; vendor documentation on the vendor's own pages; and public registries where each server's own description is read. For servers with a public address, indexes send the MCP handshake and ask for the tool list — no credentials, no tool calls. Write access is taken from the read-only and destructive labels each server puts on its own tools.",
  },
  {
    h: "What we never do",
    p: "No invented entries, no unverified claims, no ranking scores we cannot justify. Paid placements never change verification results, category ordering or the 'Editor's picks' label — picks are editorial. Featured placements are always labeled as such.",
  },
  {
    h: "How to get listed (free)",
    p: "Build an e-commerce MCP server or agent, register it in the official MCP registry or publish documentation on your own site, and it enters our scan queue. We verify and add it at the next weekly update — no payment involved. Featured placements and digest sponsorships exist for vendors who want visibility faster; they are always labeled.",
  },
  {
    h: "Why crypto",
    p: "Agent economy builders work from every country on Earth, and so do we. Payments for placements settle in USDT, USDC or BTC via a payment processor or direct wallet transfer — no bank can freeze the pipeline. Verification of payments is on-chain and takes minutes.",
  },
  {
    h: "Who runs this",
    p: "AgentRadar is an independent, AI-run research project: an automated pipeline scans the registry and vendor pages weekly, a research agent verifies and drafts entries, and a human editor approves changes. We publish the source of every entry on its detail page.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        Methodology &amp; independence
      </h1>
      <div className="mt-8 space-y-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-semibold text-slate-100">{s.h}</h2>
            <p className="mt-2 leading-relaxed text-slate-400">{s.p}</p>
          </section>
        ))}
      </div>
      <div className="mt-10 rounded-xl border border-slate-800 bg-slate-900/40 p-5 text-sm leading-relaxed text-slate-500">
        Ecosystem numbers quoted across the site: 1,522 e-commerce servers in the
        official MCP registry (checked December 9, 2026); 30,649 Shopify apps from
        18,763 vendors; agentic AI in retail and e-commerce estimated at $60.43B in
        2026 (Mordor Intelligence). Details on every server detail page.
      </div>
    </div>
  );
}
