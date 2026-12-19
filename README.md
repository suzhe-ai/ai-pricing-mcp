# @suzhe-ai/ai-pricing-mcp

<a href="https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp/badge" alt="SuZhe AI Pricing & Status MCP server" />
</a>

Zero-dependency, read-only **Model Context Protocol (MCP)** server by [SuZhe AI](https://suzhe.ai/en/opensource) providing real-time 2026 AI subscription vs API cost comparisons, 15-minute live service health monitoring, and transparent catalog pricing directly inside **Claude Code**, **Cursor**, **Codex CLI**, and **Antigravity**.

## Try & Inspect on Glama

You can browse all exposed tools, verify the security and quality score, and test this server online with [MCP Inspector](https://glama.ai/mcp/inspector) via the [Glama MCP Server listing](https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp).

## Zero-Install Remote Streamable HTTP (Fastest — No Node.js Needed)

Connect directly to our public, read-only, zero-auth Streamable HTTP MCP endpoint (`https://suzhe.ai/mcp`, zero user logging):

```bash
claude mcp add --transport http suzhe-ai https://suzhe.ai/mcp
```

Or drop directly into `mcp.json` (Claude Code / Cursor / Windsurf / Antigravity):

```json
{
  "mcpServers": {
    "suzhe-ai": {
      "type": "http",
      "url": "https://suzhe.ai/mcp"
    }
  }
}
```

## Tools Included

1. **`compare_ai_plans`** — Compare estimated monthly raw pay-as-you-go API token burn against official retail plans and live direct-to-account pricing across GPT-6.3 Astra, GPT-Live-1.2, Gemini Helium (`-40%` output tokens & 50% off Batch), Gemini 4 Carbon, and Claude 4.5.
2. **`check_ai_service_status`** — Query live 15-minute status, latency (`ms`), and active incident summaries for OpenAI, Anthropic, Cursor, Google Gemini, xAI Grok, and Stripe (`https://suzhe.ai/ai-status.json`).
3. **`get_live_ai_catalog`** — Query real-time Schema.org AI plan pricing and honest stock status (`https://suzhe.ai/ai-catalog.json`).
4. **`diagnose_ai_payment_error`** *(available on `https://suzhe.ai/mcp`)* — Instant triage for Stripe `card_not_supported`, Google AI Pro eligibility errors, OpenAI SMS verification, and Codex CLI `429 / insufficient_quota`.

## Quick Start (Local Stdio — Claude Code / Cursor / Codex / Antigravity)

### Run directly with Node.js (zero dependencies, Node >= 18)

```bash
git clone https://github.com/suzhe-ai/ai-pricing-mcp.git
cd ai-pricing-mcp
npm test
```

```json
{
  "mcpServers": {
    "suzhe-ai-pricing": {
      "command": "node",
      "args": ["/path/to/ai-pricing-mcp/bin/server.mjs"]
    }
  }
}
```

### Run via Docker

```bash
docker build -t suzhe-ai-pricing-mcp .
docker run -i --rm suzhe-ai-pricing-mcp
```

## Live Web Companions

- [Multi-Client `mcp.json` Config Generator (6 IDEs)](https://suzhe.ai/en/mcp-config-generator)
- [Multi-Model Token Counter & API Bill Calculator](https://suzhe.ai/en/token-counter)
- [Global 20-Region AI Availability & Payment Checker](https://suzhe.ai/en/ai-region-checker)
- [2026 AI Subscription vs API Cost Calculator](https://suzhe.ai/en/ai-cost-calculator)
- [Live AI Service Status Radar](https://suzhe.ai/en/ai-status)
- [Open AI Pricing Benchmark Index (CC BY 4.0 JSON/CSV)](https://suzhe-ai.github.io/ai-pricing-index/)
- [Embeddable Calculator Widget for Blogs](https://suzhe.ai/embed/ai-cost-widget?lang=en)

## Security & Privacy

- 100% read-only HTTPS GET queries against public JSON endpoints (`suzhe.ai/ai-catalog.json` and `suzhe.ai/ai-status.json`).
- Zero third-party npm dependencies, zero authentication tokens required, zero local disk writes.

## License

MIT
