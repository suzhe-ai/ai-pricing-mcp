#!/usr/bin/env node
import readline from 'node:readline';

const SERVER_INFO = {
  name: 'io.github.suzhe-ai/ai-pricing-mcp',
  version: '1.3.0'
};

const CATALOG_URL = 'https://suzhe.ai/ai-catalog.json';
const STATUS_URL = 'https://suzhe.ai/ai-status.json';

const PRESETS = {
  daily: { tokIn: 2200, tokOut: 900, inUsd: 2.5, outUsd: 10.0, offUsd: 20, sku: 'gpt_plus_ch2', fbCny: 119 },
  code: { tokIn: 9500, tokOut: 2400, inUsd: 3.0, outUsd: 15.0, offUsd: 200, sku: 'gpt_pro_5x_660', fbCny: 675 },
  deep: { tokIn: 18000, tokOut: 3600, inUsd: 5.0, outUsd: 25.0, offUsd: 200, sku: 'gpt_pro_20x_1350', fbCny: 1070 },
  pro50x: { tokIn: 14000, tokOut: 3200, inUsd: 8.0, outUsd: 40.0, offUsd: 500, sku: 'gpt_pro_50x', fbCny: 3600 },
  video: { tokIn: 4000, tokOut: 1200, inUsd: 2.0, outUsd: 12.0, offUsd: 249.99, sku: 'veo3_45k_1m_4399', fbCny: 43.99 },
  helium_batch: { tokIn: 12000, tokOut: 1800, inUsd: 0.75, outUsd: 3.75, offUsd: 19.99, sku: 'gemini_pro_1m', fbCny: 145 }
};

const ERROR_PLAYBOOKS = {
  card_not_supported: {
    error_string: 'Your card does not support this type of purchase',
    platforms: ['OpenAI', 'Claude', 'Cursor', 'Stripe'],
    guide_url: 'https://suzhe.ai/en/error-card-not-supported',
    region_checker: 'https://suzhe.ai/en/ai-region-checker'
  },
  gemini_not_eligible: {
    error_string: "This account isn't eligible for Google AI Pro / Ultra",
    platforms: ['Google Gemini', 'Google One', 'Antigravity'],
    guide_url: 'https://suzhe.ai/en/error-gemini-not-eligible',
    region_checker: 'https://suzhe.ai/en/ai-region-checker'
  },
  openai_phone_verification: {
    error_string: 'OpenAI phone verification unavailable / too many attempts',
    platforms: ['OpenAI', 'ChatGPT', 'Codex'],
    guide_url: 'https://suzhe.ai/en/error-openai-phone-verification',
    region_checker: 'https://suzhe.ai/en/codex-sms'
  },
  chatgpt_unusual_activity: {
    error_string: "ChatGPT unusual activity detected / We couldn't authenticate",
    platforms: ['OpenAI', 'ChatGPT'],
    guide_url: 'https://suzhe.ai/en/error-chatgpt-unusual-activity',
    region_checker: 'https://suzhe.ai/en/online-2fa-totp-generator'
  },
  codex_429: {
    error_string: 'Codex CLI 429 rate limit / insufficient_quota',
    platforms: ['OpenAI Codex CLI', 'OpenAI API'],
    guide_url: 'https://suzhe.ai/en/error-codex-rate-limit-429',
    region_checker: 'https://suzhe.ai/en/token-counter'
  },
  claude_disabled: {
    error_string: 'Your account has been disabled',
    platforms: ['Anthropic Claude', 'Claude Code'],
    guide_url: 'https://suzhe.ai/en/error-claude-organization-disabled',
    region_checker: 'https://suzhe.ai/en/ai-region-checker'
  },
  cursor_trial_limit: {
    error_string: 'Too many free trial accounts used on this machine',
    platforms: ['Cursor IDE'],
    guide_url: 'https://suzhe.ai/en/error-cursor-too-many-free-trials',
    region_checker: 'https://suzhe.ai/en/cursor-vs-windsurf-vs-copilot'
  },
  stripe_zip_declined: {
    error_string: 'Your card was declined / postal code mismatch',
    platforms: ['Stripe', 'OpenAI', 'Claude', 'Cursor'],
    guide_url: 'https://suzhe.ai/en/error-stripe-zip-declined',
    region_checker: 'https://suzhe.ai/en/ai-region-checker'
  },
  google_region_lock: {
    error_string: "Couldn't complete your purchase. Check that you have the correct country",
    platforms: ['Google Play', 'Google One', 'Google AI Pro / Ultra'],
    guide_url: 'https://suzhe.ai/en/error-google-payments-region',
    region_checker: 'https://suzhe.ai/en/error-gemini-not-eligible'
  },
  openai_billing_limit: {
    error_string: 'You exceeded your current quota / billing hard limit',
    platforms: ['OpenAI API', 'Codex CLI'],
    guide_url: 'https://suzhe.ai/en/error-openai-billing-hard-limit',
    region_checker: 'https://suzhe.ai/en/chatgpt-pro-50x'
  }
};

const TOOLS = [
  {
    name: 'compare_ai_plans',
    description: 'Estimate monthly raw pay-as-you-go API cost versus official retail plans (including ChatGPT Pro 50X) and live direct-to-account top-up pricing for ChatGPT Plus/Pro, Codex, Gemini Pro/Helium Batch, and Veo 3.',
    inputSchema: {
      type: 'object',
      properties: {
        workload: {
          type: 'string',
          enum: ['daily', 'code', 'deep', 'pro50x', 'video', 'helium_batch'],
          description: 'Primary workload: daily, code, deep, pro50x (heavy parallel Codex Persistent pool), video (Veo 3 45K), or helium_batch.'
        },
        daily_tasks: {
          type: 'number',
          minimum: 1,
          maximum: 1000,
          description: 'Estimated number of prompts, coding turns, or video generations per day.'
        }
      },
      required: ['workload', 'daily_tasks']
    }
  },
  {
    name: 'check_ai_service_status',
    description: 'Fetch real-time operational status, response latency (ms), and active incident summaries for OpenAI (ChatGPT/Codex), Anthropic (Claude), Cursor, Google Gemini, xAI Grok, and Stripe Billing from suzhe.ai/ai-status.json.',
    inputSchema: {
      type: 'object',
      properties: {
        service: {
          type: 'string',
          description: 'Optional filter: openai, anthropic, cursor, gemini, grok, or stripe.'
        }
      }
    }
  },
  {
    name: 'get_live_ai_catalog',
    description: 'Fetch live Schema.org AI subscription catalog pricing and honest stock status from suzhe.ai/ai-catalog.json.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional case-insensitive keyword filter (e.g. chatgpt, claude, gemini, grok, codex, veo3).'
        },
        in_stock_only: {
          type: 'boolean',
          description: 'When true, return only currently in-stock SKUs.'
        }
      }
    }
  },
  {
    name: 'diagnose_ai_payment_error',
    description: 'Diagnose 10 common AI subscription payment, eligibility, verification, and Codex CLI 429 errors with canonical guide URLs.',
    inputSchema: {
      type: 'object',
      properties: {
        error_type: {
          type: 'string',
          enum: Object.keys(ERROR_PLAYBOOKS),
          description: 'Error category key or pass verbatim text in error_message.'
        },
        error_message: {
          type: 'string',
          description: 'Optional verbatim error message to auto-classify.'
        }
      }
    }
  }
];

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'suzhe-ai-pricing-mcp/1.3.0 (+https://suzhe.ai/en/opensource)' }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return res.json();
}

function classifyError(msg) {
  const s = String(msg || '').toLowerCase();
  if (s.includes('postal') || s.includes('zip')) return 'stripe_zip_declined';
  if (s.includes('disabled')) return 'claude_disabled';
  if (s.includes('trial') || s.includes('machine')) return 'cursor_trial_limit';
  if (s.includes('correct country') || s.includes('complete your purchase')) return 'google_region_lock';
  if (s.includes('hard limit') || s.includes('exceeded your current quota')) return 'openai_billing_limit';
  if (s.includes('429') || s.includes('insufficient_quota')) return 'codex_429';
  if (s.includes('eligible')) return 'gemini_not_eligible';
  if (s.includes('phone') || s.includes('sms')) return 'openai_phone_verification';
  if (s.includes('unusual activity')) return 'chatgpt_unusual_activity';
  return 'card_not_supported';
}

export async function handleToolCall(name, args = {}) {
  if (name === 'compare_ai_plans') {
    const workload = PRESETS[args.workload] ? args.workload : 'code';
    const tasks = Math.max(1, Math.min(1000, Number(args.daily_tasks) || 80));
    const cfg = PRESETS[workload];
    const monthlyTasks = tasks * 30;
    const totalMillionTokens = Number((((cfg.tokIn + cfg.tokOut) * monthlyTasks) / 1e6).toFixed(2));
    const rawApiUsd = Number(((((cfg.tokIn * cfg.inUsd) + (cfg.tokOut * cfg.outUsd)) * monthlyTasks) / 1e6 + (workload === 'video' ? monthlyTasks * 0.35 : 0)).toFixed(2));
    const liveDirectUsd = Number((cfg.fbCny * 0.138).toFixed(2));
    const savingsVsApiPct = Math.max(0, Math.round((1 - liveDirectUsd / Math.max(rawApiUsd, cfg.offUsd)) * 100));
    return {
      workload,
      daily_tasks: tasks,
      estimated_monthly_tokens_million: totalMillionTokens,
      estimated_raw_api_usd: rawApiUsd,
      official_retail_usd: cfg.offUsd,
      recommended_sku: cfg.sku,
      suzhe_direct_cny: cfg.fbCny,
      suzhe_direct_est_usd: liveDirectUsd,
      estimated_savings_pct: savingsVsApiPct,
      interactive_calculator: `https://suzhe.ai/en/ai-cost-calculator#m=${workload}&n=${tasks}&c=USD`,
      pro50x_guide: 'https://suzhe.ai/en/chatgpt-pro-50x',
      live_store: 'https://suzhe.ai/store'
    };
  }

  if (name === 'check_ai_service_status') {
    const data = await fetchJson(STATUS_URL);
    const filter = String(args.service || '').trim().toLowerCase();
    const services = filter
      ? (data.services || []).filter(s => s.id === filter || s.name.toLowerCase().includes(filter))
      : (data.services || []);
    return {
      overall: data.overall,
      generatedAtUtc: data.generatedAtUtc,
      radarUrl: 'https://suzhe.ai/en/ai-status',
      services
    };
  }

  if (name === 'get_live_ai_catalog') {
    const data = await fetchJson(CATALOG_URL);
    const q = String(args.query || '').trim().toLowerCase();
    const onlyIn = Boolean(args.in_stock_only);
    let items = (data.itemListElement || []).map(e => {
      const it = e.item || e;
      const off = it.offers || {};
      return {
        sku: it.sku,
        name: it.name,
        priceCny: off.price ?? it.price ?? null,
        availability: String(off.availability || it.availability || '').split('/').pop(),
        url: it.url || 'https://suzhe.ai/store'
      };
    });
    if (q) items = items.filter(x => `${x.sku} ${x.name}`.toLowerCase().includes(q));
    if (onlyIn) items = items.filter(x => x.availability === 'InStock');
    return {
      dateModified: data.dateModified,
      totalMatched: items.length,
      catalogUrl: 'https://suzhe.ai/en/catalog',
      items: items.slice(0, 30)
    };
  }

  if (name === 'diagnose_ai_payment_error') {
    const key = ERROR_PLAYBOOKS[args.error_type] ? args.error_type : classifyError(args.error_message);
    return {
      error_type: key,
      ...ERROR_PLAYBOOKS[key],
      remote_mcp: 'https://suzhe.ai/mcp',
      docs_url: 'https://suzhe-ai-docs.readthedocs.io/en/latest/chatgpt-pro-50x-and-errors/'
    };
  }

  throw new Error(`Unknown tool: ${name}`);
}

function writeMsg(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

async function onRequest(req) {
  const id = req.id;
  try {
    if (req.method === 'initialize') {
      return writeMsg({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO
        }
      });
    }
    if (req.method === 'notifications/initialized') return;
    if (req.method === 'tools/list') {
      return writeMsg({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    }
    if (req.method === 'tools/call') {
      const data = await handleToolCall(req.params?.name, req.params?.arguments || {});
      return writeMsg({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] }
      });
    }
    if (id !== undefined) {
      writeMsg({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${req.method}` } });
    }
  } catch (err) {
    if (id !== undefined) {
      writeMsg({ jsonrpc: '2.0', id, error: { code: -32000, message: String(err?.message || err) } });
    }
  }
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('server.mjs')) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on('line', line => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      onRequest(JSON.parse(trimmed));
    } catch {
      writeMsg({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
    }
  });
}
