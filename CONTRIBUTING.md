# Contributing to AgentRadar

Thanks for helping build the catalog.

## Add or update an MCP server

### Quick way — open an issue

Use the "Add server" issue template, fill in the fields, and we verify and add the entry.

### Pull request

1. Fork, then branch: `add-<server-slug>` (or `update-<server-slug>`).
2. Add your entry to the end of `src/lib/servers-data-b.ts`, following the `RadarServer` interface defined at the top of `src/lib/servers-data-a.ts`:

```ts
{
  slug: "unique-kebab-case-id",
  name: "Server name",
  vendor: "Vendor or author",
  category: "store-management" | "shopping-agents" | "payments" | "email-messaging" |
           "support" | "ads-marketing" | "analytics-profit" | "search-merch" |
           "seo-ai-visibility" | "product-price-data" | "media-content" | "developer-tools",
  audience: "store-team" | "shoppers" | "developers",
  oneLiner: "One sentence: what it does.",
  description: "Two to four sentences: what it does, how it is authenticated, what it can and cannot change.",
  auth: "How access works",
  canWrite: "yes" | "no" | "partial" | "unknown",
  status: "Live" | "Beta" | "Preview" | "Announced",
  tools: 10, // optional
  url: "https://...", // official docs or repo
  registryId: null, // official MCP registry id, if listed there
  x402: false, // true if it settles per-call payments via x402
  verified: "YYYY-MM-DD", // the date YOU checked it
  verifiedVia: "Public source we can re-check (official docs, MCP registry, reputable index)",
}
```

3. Open the PR with a link to the public source.

### Rules

- E-commerce relevance: the server must serve merchants, shoppers or e-commerce developers.
- Working, publicly documented server — no vaporware.
- One entry per server.
- `verifiedVia` must point to a public source; we re-check every entry before merging.
- Updates are welcome too: fix a description, correct a status — same PR flow.

## Local development

```bash
npm install
npm run dev   # http://localhost:3000
```

The site is a Next.js app; the catalog data lives in `src/lib/`.
