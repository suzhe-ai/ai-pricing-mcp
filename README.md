# @suzhe-ai/ai-pricing-mcp

Zero-dependency, read-only **Model Context Protocol (MCP)** server by [SuZhe AI](https://suzhe.ai/en/opensource) providing real-time 2026 AI subscription vs API cost comparisons, 15-minute live service health monitoring, and transparent catalog pricing directly inside **Claude Code**, **Cursor**, **Codex CLI**, and **Antigravity**.

## Tools Included

1. **`compare_ai_plans`** — Compare estimated monthly raw pay-as-you-go API token burn against official retail plans and live direct-to-account pricing (`daily`, `code`, `deep`, `video`).
2. **`check_ai_service_status`** — Query live 15-minute status, latency (`ms`), and active incident summaries for OpenAI, Anthropic, Cursor, Google Gemini, xAI Grok, and Stripe (`https://suzhe.ai/ai-status.json`).
3. **`get_live_ai_catalog`** — Query real-time Schema.org AI plan pricing and honest stock status (`https://suzhe.ai/ai-catalog.json`).

## Quick Start (Claude Code / Cursor / Codex / Antigravity)

```json
{
  "mcpServers": {
    "suzhe-ai-pricing": {
      "command": "npx",
      "args": ["-y", "@suzhe-ai/ai-pricing-mcp"]
    }
  }
}
```

## Live Web Companions

- [2026 AI Subscription vs API Cost Calculator](https://suzhe.ai/en/ai-cost-calculator)
- [Live AI Service Status Radar](https://suzhe.ai/en/ai-status)
- [AI Payment & Region Error 1-Second Fixer](https://suzhe.ai/en/ai-payment-fixer)
- [Embeddable Calculator Widget for Blogs](https://suzhe.ai/embed/ai-cost-widget?lang=en)

## License

MIT
