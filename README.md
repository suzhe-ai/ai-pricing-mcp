# @suzhe-ai/ai-pricing-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-suzhe-ai-ai-pricing-mcp-7e69c2b0/badge.svg)](https://www.tensorblock.co/mcp/servers/github-suzhe-ai-ai-pricing-mcp-7e69c2b0)

<a href="https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp/badge" alt="SuZhe AI Pricing & Status MCP server" />
</a>

Zero-dependency, read-only **Model Context Protocol (MCP)** server by [SuZhe AI](https://suzhe.ai/en/opensource) providing real-time 2026 AI subscription vs API cost comparisons, 15-minute live service health monitoring, and transparent catalog pricing directly inside **Claude Code**, **Cursor**, **Codex CLI**, and **Antigravity**.

## Try & Inspect on Glama

You can browse all exposed tools, verify the security and quality score, and test this server online with [MCP Inspector](https://glama.ai/mcp/inspector) via the [Glama MCP Server listing](https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp).

## Tools Included

1. **`compare_ai_plans`** — Compare estimated monthly raw pay-as-you-go API token burn against official retail plans and live direct-to-account pricing (`daily`, `code`, `deep`, `video`).
2. **`check_ai_service_status`** — Query live 15-minute status, latency (`ms`), and active incident summaries for OpenAI, Anthropic, Cursor, Google Gemini, xAI Grok, and Stripe (`https://suzhe.ai/ai-status.json`).
3. **`get_live_ai_catalog`** — Query real-time Schema.org AI plan pricing and honest stock status (`https://suzhe.ai/ai-catalog.json`).

## Quick Start (Claude Code / Cursor / Codex / Antigravity)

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

- [2026 AI Subscription vs API Cost Calculator](https://suzhe.ai/en/ai-cost-calculator)
- [Live AI Service Status Radar](https://suzhe.ai/en/ai-status)
- [AI Payment & Region Error 1-Second Fixer](https://suzhe.ai/en/ai-payment-fixer)
- [Embeddable Calculator Widget for Blogs](https://suzhe.ai/embed/ai-cost-widget?lang=en)

## Security & Privacy

- 100% read-only HTTPS GET queries against public JSON endpoints (`suzhe.ai/ai-catalog.json` and `suzhe.ai/ai-status.json`).
- Zero third-party npm dependencies, zero authentication tokens required, zero local disk writes.

## License

MIT
