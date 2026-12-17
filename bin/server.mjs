#!/usr/bin/env node
import readline from 'node:readline';

const SERVER_INFO = {
  name: 'suzhe-ai-pricing-mcp',
  version: '1.0.0'
};

const CATALOG_URL = 'https://suzhe.ai/ai-catalog.json';
const STATUS_URL = 'https://suzhe.ai/ai-status.json';

const PRESETS = {
  daily: { tokIn: 2200, tokOut: 900, inUsd: 2.5, outUsd: 10.0, offUsd: 20, sku: 'gpt_plus_ch2', fbCny: 119 },
  code: { tokIn: 9500, tokOut: 2400, inUsd: 3.0, outUsd: 15.0, offUsd: 200, sku: 'gpt_pro_5x_660', fbCny: 675 },
  deep: { tokIn: 18000, tokOut: 3600, inUsd: 5.0, outUsd: 25.0, offUsd: 200, sku: 'gpt_pro_20x_1350', fbCny: 1070 },
  video: { tokIn: 4000, tokOut: 1200, inUsd: 2.0, outUsd: 12.0, offUsd: 249.99, sku: 'veo3_45k_1m_4399', fbCny: 43.99 }
};

const TOOLS = [
  {
    name: 'compare_ai_plans',
    description: 'Estimate monthly raw pay-as-you-go API cost versus official retail plans and live direct-to-account top-up pricing for ChatGPT Plus/Pro, Codex, Gemini Pro, and Veo 3.',
    inputSchema: {
      type: 'object',
      properties: {
        workload: {
          type: 'string',
          enum: ['daily', 'code', 'deep', 'video'],
          description: 'Primary workload: daily (writing), code (Codex/Claude Code), deep (reasoning), or video (Veo 3 45K).'
        },
        daily_tasks: {
          type: 'number',
          minimum: 1,
          maximum: 500,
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
          description: 'Optional case-insensitive keyword filter (e.g. chatgpt, veo3, gemini, grok, codex).'
        },
        in_stock_only: {
          type: 'boolean',
          description: 'When true, return only currently in-stock SKUs.'
        }
      }
    }
  }
];

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'suzhe-ai-pricing-mcp/1.0.0 (+https://suzhe.ai/en/opensource)' }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return res.json();
}

export async function handleToolCall(name, args = {}) {
  if (name === 'compare_ai_plans') {
    const workload = PRESETS[args.workload] ? args.workload : 'code';
    const tasks = Math.max(1, Math.min(500, Number(args.daily_tasks) || 80));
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
