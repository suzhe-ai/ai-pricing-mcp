# @suzhe-ai/ai-pricing-mcp (`v1.4.0`)

<a href="https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp/badge" alt="SuZhe AI Pricing & Status MCP server" />
</a>

**Free, Zero-Auth, Read-Only Remote Streamable HTTP & Local Stdio Model Context Protocol (MCP) Server** by [SuZhe AI](https://suzhe.ai/en/opensource) (Official MCP Registry ID: [`io.github.suzhe-ai/ai-pricing-mcp`](https://registry.modelcontextprotocol.io/v0/servers?search=suzhe)).

Provides live **December 20, 2026 15-model AI pricing** (OpenAI GPT-6, Anthropic Claude 5, Google Gemini 4, xAI Grok Build), exact **context-cliff & prompt-cache ROI math** (`272K` 2x cliff, `21.74%` Anthropic cache breakeven, `1.1x` US `inference_geo`, Gemini 4 Helium `-40%` output & 50% Batch, `2027-01-01` Gemini 3.8 Flash 2x hike), 15-minute live service health checks, live catalog stock, and **all 23 verified AI payment / region / Cloudflare 1020 / Codex 429 error diagnostics** directly inside **Claude Code**, **Cursor**, **Codex CLI**, **Windsurf**, and **Antigravity**.

## Free, Zero-Auth, Read-Only Remote Streamable HTTP Endpoint

No API keys, no OAuth login, no Node.js install, and zero user logging. Point any Streamable HTTP MCP client directly to **`https://suzhe.ai/mcp`**:

| Discovery Endpoint | URL |
| --- | --- |
| **Remote Streamable HTTP MCP Endpoint** | `https://suzhe.ai/mcp` |
| **Well-Known MCP Server Card** | `https://suzhe.ai/.well-known/mcp/server-card.json` |
| **Well-Known Glama Connector Metadata** | `https://suzhe.ai/.well-known/glama.json` |
| **Official MCP Registry Listing** | `https://registry.modelcontextprotocol.io/v0/servers?search=suzhe` |

### Claude Code (One-Line Install)

```bash
claude mcp add --transport http suzhe-ai https://suzhe.ai/mcp
```

### Universal `mcp.json` (Claude Code / Cursor / Windsurf / Antigravity)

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

### Instant JSON-RPC 2.0 Verification (`curl`)

```bash
curl -sS https://suzhe.ai/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## What's New in `v1.4.0` (December 20, 2026)

- **New 5th Tool — `calculate_context_cache_roi`**: Models exact 30-day bills and caching ROI across:
  - **OpenAI GPT-6.3 Astra `272K` Context Cliff**: Automatically flags `avg_input_tokens > 272,000` where billing jumps `2x` (`$16.00/$0.80/$80.00` per 1M).
  - **Anthropic Claude 5 Prompt Cache Breakeven (`21.74%`)**: Models `1.25x` cache write vs. `0.10x` cache read (`0.25 / 1.15 = 21.74%`), flagging negative cache ROI below `21.74%` and optional **`1.1x` US-only `inference_geo`** surcharge.
  - **Google Gemini 4 Helium (`-40%` Output & 50% Batch)**: Applies `0.60x` effective output tokens on both Standard (`$1.50/$7.50`) and Flex/Batch (`$0.75/$3.75`).
  - **Scheduled `2027-01-01` Gemini 3.8 Flash `2x` Hike**: Computes exact pre- vs. post-Jan 1, 2027 monthly bills (`$0.75/$3.75` -> `$1.50/$7.50`) and migration savings to Gemini 4 Helium Batch.
- **Full 15-Model 2026-12-20 Coverage in `compare_ai_plans`**: OpenAI (`GPT-6.3 Astra`, `GPT-6.2 Sol`, `GPT-6.1 Terra`, `GPT-6 Luna`, `GPT-Live-1.2`), Anthropic (`Claude Fable 5.2`, `Claude Opus 5.5`, `Claude Sonnet 5.5`, `Claude Haiku 5.5`), Google (`Gemini 4 Carbon`, `Gemini 4 Neon`, `Gemini 4 Helium Std`, `Gemini 4 Helium Batch`, `Gemini 3.8 Flash 2027`), and xAI (`Grok Build API`).
- **Expanded to All 23 Verified Error Codes in `diagnose_ai_payment_error`**: 100% aligned with [`errors-2026.json`](https://suzhe-ai.github.io/ai-error-codes-reference/errors-2026.json), including Cloudflare `1020`, `3DS2`, Anthropic low credit balance, Claude automatic review / VoIP phone, Google Family Group country lock, Veo 3 / Flow AI credits, and X Premium / SuperGrok upgrades.

## 5 Tools Included (`v1.4.0`)

1. **`compare_ai_plans`** — Compute 2026-12-20 monthly raw API spend across all **15 models** vs. official subscriptions (`Plus $20`, `Pro 20X $200`, `Pro 50X $500`, `Claude Pro/Max`, `Google AI Pro/Ultra`, `Grok Build $30`) with `daily`, `code`, `deep`, `pro50x`, `video`, and `helium_batch` presets or custom token counts.
2. **`calculate_context_cache_roi`** — Calculate exact 30-day API bills, `272K` cliff exposure, `21.74%` Anthropic cache breakeven, `1.1x` US `inference_geo` impact, Gemini 4 Helium `-40%` output & 50% Batch savings, and `2027-01-01` Gemini 3.8 Flash `2x` hike deltas.
3. **`check_ai_service_status`** — Query live 15-minute status, response latency (`ms`), 12h uptime %, and active incident summaries for OpenAI, Anthropic, Cursor, Google Gemini, xAI Grok, and Stripe (`https://suzhe.ai/ai-status.json`).
4. **`get_live_ai_catalog`** — Query real-time Schema.org AI subscription catalog pricing and honest stock status (`https://suzhe.ai/ai-catalog.json`).
5. **`diagnose_ai_payment_error`** — Structured root-cause & step-by-step triage across **all 23 verified error codes** (`error_type` or verbatim `error_message` auto-classification):
   - **OpenAI / ChatGPT / Codex (8)**: `openai_1020` · `codex_429` · `openai_billing_limit` · `openai_too_many_requests` · `chatgpt_something_went_wrong` · `chatgpt_unusual_activity` · `chatgpt_upgrade_button_missing` · `openai_phone_verification`
   - **Stripe / Cards / 3DS2 (3)**: `card_not_supported` · `stripe_zip_declined` · `openai_3ds_failed`
   - **Anthropic / Claude (4)**: `anthropic_credit_balance_low` · `claude_disabled` · `claude_account_disabled` · `claude_phone_not_supported`
   - **Google / Gemini / Veo 3 (5)**: `gemini_veo3_credits_unavailable` · `gemini_not_eligible` · `gemini_account_not_supported` · `google_region_lock` · `gemini_family_group_country`
   - **xAI / Grok & Cursor (3)**: `x_premium_grok_declined` · `grok_supergrok_upgrade_failed` · `cursor_trial_limit`

## 2026-12-20 15-Model Pricing Matrix Built Into `v1.4.0`

| Vendor | Model | Input / 1M | Cached Read / 1M | Output / 1M | Key Pricing Rule |
| --- | --- | ---: | ---: | ---: | --- |
| OpenAI | GPT-6.3 Astra | `$8.00` | `$0.40` | `$40.00` | `>272K` input triggers `2x` cliff (`$16/$0.80/$80`) |
| OpenAI | GPT-6.2 Sol | `$2.00` | `$0.10` | `$10.00` | General reasoning & coding |
| OpenAI | GPT-6.1 Terra | `$1.00` | `$0.10` | `$5.00` | Mid-tier high-throughput |
| OpenAI | GPT-6 Luna | `$0.10` | `$0.01` | `$0.50` | Ultra-low-cost routing & classification |
| OpenAI | GPT-Live-1.2 | `$5.00` | `$0.50` | `$20.00` | Full-duplex multimodal realtime |
| Anthropic | Claude Fable 5.2 (Mythos 5.2) | `$8.00` | `$0.80` | `$40.00` | `1.25x` cache write (`21.74%` breakeven) · `1.1x` US geo |
| Anthropic | Claude Opus 5.5 | `$4.00` | `$0.40` | `$20.00` | `-73%` vs Opus 4.5 · `1.25x` write · `1.1x` US geo |
| Anthropic | Claude Sonnet 5.5 | `$2.00` | `$0.20` | `$10.00` | `-33%` vs Sonnet 4.5 · `1.25x` write · `1.1x` US geo |
| Anthropic | Claude Haiku 5.5 | `$0.10` | `$0.01` | `$0.50` | `1.25x` cache write · `1.1x` US geo |
| Google | Gemini 4 Carbon | `$4.00` | `$0.40` | `$20.00` | Flagship multimodal reasoning |
| Google | Gemini 4 Neon | `$3.00` | `$0.30` | `$15.00` | Balanced coding & vision |
| Google | Gemini 4 Helium (Standard) | `$1.50` | `$0.15` | `$7.50` | `-40%` effective thinking output tokens (`0.60x`) |
| Google | Gemini 4 Helium (Flex/Batch) | `$0.75` | `$0.075` | `$3.75` | `50%` off Standard + `-40%` output tokens |
| Google | Gemini 3.8 Flash | `$0.75` | `$0.075` | `$3.75` | Doubles `2x` to `$1.50/$7.50` on `2027-01-01` |
| xAI | Grok Build API | `$3.00` | `$0.30` | `$15.00` | Coding & agentic build tier |

## Try & Inspect on Glama

Browse exposed tools, verify the security and quality score, and test online with [MCP Inspector](https://glama.ai/mcp/inspector) via the [Glama MCP Server listing](https://glama.ai/mcp/servers/suzhe-ai/ai-pricing-mcp).

## Quick Start (Local Stdio Fallback)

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

### Run via Docker (GHCR Prebuilt or Local Build)

```bash
docker run -i --rm ghcr.io/suzhe-ai/ai-pricing-mcp:latest
```

Or build locally from source:

```bash
docker build -t suzhe-ai-pricing-mcp .
docker run -i --rm suzhe-ai-pricing-mcp
```

## Documentation & Live Web Companions

- [Context Cliff & Prompt Cache Math Reference (272K · 21.74% · Jan 2027)](https://suzhe-ai.github.io/ai-pricing-index/docs/context-cliff-and-cache-math.html)
- [Claude 5 vs GPT-6 vs Gemini 4 Engineering Comparison](https://suzhe.ai/en/claude-5-vs-gpt-6-vs-gemini-4)
- [Interactive Context Window & Cache ROI Calculator](https://suzhe.ai/en/ai-context-window-calculator)
- [2026–2027 AI API Pricing Matrix](https://suzhe.ai/en/ai-api-pricing)
- [Multi-Client `mcp.json` Config Generator (6 IDEs)](https://suzhe.ai/en/mcp-config-generator)
- [Open AI Pricing Benchmark Index (CC BY 4.0 JSON/CSV)](https://suzhe-ai.github.io/ai-pricing-index/)
- [23 AI Error Codes Reference (`errors-2026.json`)](https://suzhe-ai.github.io/ai-error-codes-reference/)
- [ChatGPT Pro 50X ($500/mo) Break-Even Benchmark](https://suzhe.ai/en/chatgpt-pro-50x)
- [ReadTheDocs Open Documentation & MCP Guide](https://suzhe-ai-docs.readthedocs.io/en/latest/)
- [Live 15-Minute AI Service Status Radar](https://suzhe.ai/en/ai-status)
- [ChatGPT Plus / Pro Passwordless Direct Recharge (ZH)](https://suzhe.ai/gpt)
- [ChatGPT Plus Solo Subscription & GPT-6.3 Astra Guide (EN)](https://suzhe.ai/en/chatgpt-plus)
- [No-Credit-Card AI Subscription Activation Guide](https://suzhe.ai/no-credit-card-ai)

## Security & Privacy

- 100% read-only, zero-auth public service — no API keys, no OAuth credentials, no cookies, and zero user logging.
- Zero third-party npm dependencies and zero local disk writes.
- Remote discovery metadata published at `https://suzhe.ai/.well-known/glama.json` and `https://suzhe.ai/.well-known/mcp/server-card.json`.

## License

MIT
