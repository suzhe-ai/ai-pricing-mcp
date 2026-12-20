# @suzhe-ai/ai-pricing-mcp (`v1.3.0`)

<a href="https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp/badge" alt="SuZhe AI Pricing & Status MCP server" />
</a>

Zero-dependency, read-only **Model Context Protocol (MCP)** server by [SuZhe AI](https://suzhe.ai/en/opensource) (Official MCP Registry ID: [`io.github.suzhe-ai/ai-pricing-mcp`](https://registry.modelcontextprotocol.io/v0/servers?search=suzhe)) providing real-time 2026–2027 AI subscription vs. API break-even comparisons (including the **`pro50x`** ChatGPT Pro 50X preset), 15-minute live service health monitoring, transparent catalog pricing, and **10 live payment / region / Codex 429 diagnostic error codes** directly inside **Claude Code**, **Cursor**, **Codex CLI**, **Windsurf**, and **Antigravity**.

## What's New in `v1.3.0`

- **`pro50x` & `helium_batch` Presets in `compare_ai_plans`**: Model heavy parallel Codex Persistent & long-horizon **GPT-6.3 Astra** workloads (`$500/mo` **ChatGPT Pro 50X** vs. raw flagship API burn) alongside **Gemini Helium Flex/Batch** (`$0.75/$3.75` per 1M tokens, `-40%` default thinking output). See [ChatGPT Pro 50X Break-Even Guide](https://suzhe.ai/en/chatgpt-pro-50x).
- **10 Live Diagnostic Error Codes in `diagnose_ai_payment_error`**: Expanded from 5 to **10 structured error codes** (`card_not_supported`, `gemini_not_eligible`, `openai_phone_verification`, `chatgpt_unusual_activity`, `codex_429`, `claude_disabled`, `cursor_trial_limit`, `stripe_zip_declined`, `google_region_lock`, `openai_billing_limit`) with verbatim `error_message` auto-classification.
- **Full Documentation Hub on ReadTheDocs**: [suzhe-ai-docs.readthedocs.io/en/latest/](https://suzhe-ai-docs.readthedocs.io/en/latest/) (including [ChatGPT Pro 50X & 10 Error Codes](https://suzhe-ai-docs.readthedocs.io/en/latest/chatgpt-pro-50x-and-errors/)).

## Try & Inspect on Glama

You can browse all exposed tools, verify the security and quality score, and test this server online with [MCP Inspector](https://glama.ai/mcp/inspector) via the [Glama MCP Server listing](https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp).

## Zero-Install Remote Streamable HTTP (Fastest — No Node.js Needed)

Connect directly to our public, read-only, zero-auth Streamable HTTP MCP endpoint (`https://suzhe.ai/mcp`, `v1.3.0`, zero user logging):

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

## Tools Included (`v1.3.0`)

1. **`compare_ai_plans`** — Compare estimated monthly raw pay-as-you-go API token burn against official retail plans (`Plus $20`, `Pro 20X $200`, **`Pro 50X $500`**, `Google AI Pro/Ultra`, `Claude Pro/Max`) across `daily`, `code`, `deep`, **`pro50x`**, `video`, and **`helium_batch`** presets (GPT-6.3 Astra, GPT-Live-1.2, Gemini Helium `-40%` output & `50%` off Batch, Gemini 4 Carbon, and Claude 4.5).
2. **`check_ai_service_status`** — Query live 15-minute status, latency (`ms`), 12h uptime %, and active incident summaries for OpenAI, Anthropic, Cursor, Google Gemini, xAI Grok, and Stripe (`https://suzhe.ai/ai-status.json`).
3. **`get_live_ai_catalog`** — Query real-time Schema.org AI plan pricing and honest stock status (`https://suzhe.ai/ai-catalog.json`).
4. **`diagnose_ai_payment_error`** — Instant structured triage for **10 live error codes** across Stripe, Google, OpenAI, Claude, and Cursor:
   - `card_not_supported` · `stripe_zip_declined`
   - `gemini_not_eligible` · `google_region_lock`
   - `openai_phone_verification` · `chatgpt_unusual_activity` · `codex_429` · `openai_billing_limit`
   - `claude_disabled` · `cursor_trial_limit`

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

## Documentation & Live Web Companions

- [ReadTheDocs Open Documentation & MCP Guide](https://suzhe-ai-docs.readthedocs.io/en/latest/)
- [ChatGPT Pro 50X ($500/mo) Break-Even Benchmark](https://suzhe.ai/en/chatgpt-pro-50x)
- [Official MCP Registry Listing (`io.github.suzhe-ai/ai-pricing-mcp`)](https://registry.modelcontextprotocol.io/v0/servers?search=suzhe)
- [Multi-Client `mcp.json` Config Generator (6 IDEs)](https://suzhe.ai/en/mcp-config-generator)
- [Multi-Model Token Counter & API Bill Calculator](https://suzhe.ai/en/token-counter)
- [Global 20-Region AI Availability & Payment Checker](https://suzhe.ai/en/ai-region-checker)
- [2026 AI Subscription vs API Cost Calculator](https://suzhe.ai/en/ai-cost-calculator)
- [Live AI Service Status Radar](https://suzhe.ai/en/ai-status)
- [Open AI Pricing Benchmark Index (CC BY 4.0 JSON/CSV)](https://suzhe-ai.github.io/ai-pricing-index/)
- [Chinese Billing & 10-Error Diagnostic Hub (中文站)](https://suzhe-ai.github.io/ai-subscription-billing-guide/)
- [Embeddable Calculator Widget for Blogs](https://suzhe.ai/embed/ai-cost-widget?lang=en)

## Security & Privacy

- 100% read-only HTTPS GET queries against public JSON endpoints (`suzhe.ai/ai-catalog.json` and `suzhe.ai/ai-status.json`).
- Zero third-party npm dependencies, zero authentication tokens required, zero local disk writes.

## License

MIT
