# AgentRadar

The open catalog of MCP servers and AI agents for e-commerce.

Website: https://agentradar-8yyq.zai-ai.site (agentradar.tech is coming online)

## What's inside

- A curated directory of e-commerce MCP servers: store management, shopping agents, payments, email and messaging, support, ads and marketing, analytics, search and merchandising, SEO and AI visibility, product and price data, media and content, and developer tools.
- 77 servers across 12 categories as of 2026-12-27. Every entry is verified against a public source (official docs, the MCP registry or a reputable index) before it is listed.
- A weekly digest of agentic-commerce news and new servers.

## Data

The catalog is open data in this repo:

- `src/lib/servers-data-a.ts`, `src/lib/servers-data-b.ts` — all server entries (`RadarServer` objects)
- `src/lib/servers.ts` — the 12 categories and helpers

## Add your server (free)

Open an issue with the "Add server" template, or submit a PR adding a `RadarServer` entry to `src/lib/servers-data-b.ts` — see [CONTRIBUTING.md](CONTRIBUTING.md) for the exact shape and rules. E-commerce relevance and a public, verifiable source are required. No pay-to-list.

## Featured listings

A pinned top spot in your category plus inclusion in the weekly digest — $49/month, USDT (TRC-20) accepted. Details: https://agentradar-8yyq.zai-ai.site/get-featured

## License

[MIT](LICENSE)
