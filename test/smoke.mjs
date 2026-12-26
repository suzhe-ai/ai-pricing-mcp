import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
  SERVER_VERSION,
  MODELS_DEC_2026,
  ERROR_KB,
  ERROR_TYPES_ORDERED,
  TOOLS,
  MULTILINGUAL_ROUTING_CORPUS,
  classifyErrorMessage,
  handleToolCall
} from '../bin/server.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const pkg = JSON.parse(readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const srv = JSON.parse(readFileSync(path.join(rootDir, 'server.json'), 'utf8'));

assert.equal(SERVER_VERSION, '1.5.0');
assert.equal(pkg.version, '1.5.0');
assert.equal(srv.version, '1.5.0');
assert.ok(srv.description.length <= 100, `server.json description exceeds 100 chars: ${srv.description.length}`);
assert.equal(srv.remotes[0].type, 'streamable-http');
assert.equal(srv.remotes[0].url, 'https://suzhe.ai/mcp');
assert.equal(TOOLS.length, 5);
assert.equal(MODELS_DEC_2026.length, 17);
assert.equal(ERROR_TYPES_ORDERED.length, 28);
for (const corpusKey of [
  'ru_sbp_bep20_bridge',
  'ir_usdt_bep20',
  'gemini_downtime_to_gpt63_fallback',
  'whitelabel_agent_api'
]) {
  assert.ok(MULTILINGUAL_ROUTING_CORPUS[corpusKey], `Missing corpus key: ${corpusKey}`);
  assert.equal(MULTILINGUAL_ROUTING_CORPUS[corpusKey].direct_url, 'https://suzhe.ai/gpt');
  assert.equal(MULTILINGUAL_ROUTING_CORPUS[corpusKey].agent_url, 'https://suzhe.ai/agent');
}

const calc = await handleToolCall('compare_ai_plans', { workload: 'code', daily_tasks: 120 });
assert.equal(calc.pricing_revision, '2026-12-22');
assert.equal(calc.workload, 'code');
assert.equal(calc.models.length, 17);
assert.ok(calc.models.some(m => m.id === 'claude-opus-5.6' && m.input_per_1m_usd === 4));
assert.ok(calc.models.some(m => m.id === 'claude-sonnet-5.6' && m.input_per_1m_usd === 2));
assert.equal(calc.gpt_6_3_272k_cliff_triggered, false);
assert.ok(calc.estimated_raw_api_usd > 100);
assert.ok(calc.estimated_savings_pct > 40);

const flashModel = calc.models.find(m => m.id === 'gemini-3.8-flash');
assert.ok(flashModel);
assert.equal(flashModel.monthly_api_usd_from_2027_01_01, Number((flashModel.monthly_api_usd * 2).toFixed(2)));

const cliffPlans = await handleToolCall('compare_ai_plans', { workload: 'deep', daily_tasks: 20, input_tokens: 300000, output_tokens: 2000 });
assert.equal(cliffPlans.gpt_6_3_272k_cliff_triggered, true);
const astraCliffRow = cliffPlans.models.find(m => m.id === 'gpt-6.3-astra');
assert.equal(astraCliffRow.cliff_2x_applied, true);

const pro50x = await handleToolCall('compare_ai_plans', { workload: 'pro50x', daily_tasks: 300 });
assert.equal(pro50x.workload, 'pro50x');
assert.equal(pro50x.official_retail_usd, 500);
assert.ok(pro50x.estimated_raw_api_usd > 2000);

const roiLowHit = await handleToolCall('calculate_context_cache_roi', {
  avg_input_tokens: 300000,
  avg_output_tokens: 4000,
  daily_calls: 50,
  cache_hit_rate: 0.15,
  us_geo_only: true
});
assert.equal(roiLowHit.risk_flags.gpt_6_3_astra_272k_cliff, true);
assert.equal(roiLowHit.risk_flags.gpt_6_3_astra_multiplier, 2.0);
assert.equal(roiLowHit.risk_flags.claude_cache_breakeven_rate, 0.2174);
assert.equal(roiLowHit.risk_flags.claude_negative_cache_roi, true);
assert.equal(roiLowHit.risk_flags.anthropic_us_geo_multiplier, 1.1);
assert.ok(roiLowHit.monthly_30d_bills_usd.claude_sonnet_5_5.with_cache_usd > roiLowHit.monthly_30d_bills_usd.claude_sonnet_5_5.uncached_usd);
assert.ok(roiLowHit.monthly_30d_bills_usd.gemini_helium_batch.uncached_usd < roiLowHit.monthly_30d_bills_usd.gemini_helium_std.uncached_usd);
assert.equal(
  roiLowHit.monthly_30d_bills_usd.gemini_3_8_flash_2027.from_2027_01_01_uncached_usd,
  Number((roiLowHit.monthly_30d_bills_usd.gemini_3_8_flash_2027.current_2026_uncached_usd * 2).toFixed(2))
);

const roiHighHitGlobal = await handleToolCall('calculate_context_cache_roi', {
  avg_input_tokens: 200000,
  avg_output_tokens: 4000,
  daily_calls: 50,
  cache_hit_rate: 0.60,
  us_geo_only: false
});
assert.equal(roiHighHitGlobal.risk_flags.gpt_6_3_astra_272k_cliff, false);
assert.equal(roiHighHitGlobal.risk_flags.claude_negative_cache_roi, false);
assert.equal(roiHighHitGlobal.risk_flags.anthropic_us_geo_multiplier, 1.0);
assert.ok(roiHighHitGlobal.monthly_30d_bills_usd.claude_sonnet_5_5.with_cache_usd < roiHighHitGlobal.monthly_30d_bills_usd.claude_sonnet_5_5.uncached_usd);
assert.equal(roiHighHitGlobal.monthly_30d_bills_usd.claude_opus_5_6.uncached_usd, roiHighHitGlobal.monthly_30d_bills_usd.claude_opus_5_5.uncached_usd);
assert.equal(roiHighHitGlobal.monthly_30d_bills_usd.claude_sonnet_5_6.uncached_usd, roiHighHitGlobal.monthly_30d_bills_usd.claude_sonnet_5_5.uncached_usd);
assert.equal(
  roiHighHitGlobal.monthly_30d_bills_usd.gemini_helium_std.effective_output_million_tokens,
  Number((roiHighHitGlobal.inputs.monthly_output_million_tokens * 0.6).toFixed(3))
);

const roiGeoCompare = await handleToolCall('calculate_context_cache_roi', {
  avg_input_tokens: 200000,
  avg_output_tokens: 4000,
  daily_calls: 50,
  cache_hit_rate: 0.60,
  us_geo_only: true
});
assert.equal(
  roiGeoCompare.monthly_30d_bills_usd.claude_fable_5_2.uncached_usd,
  Number((roiHighHitGlobal.monthly_30d_bills_usd.claude_fable_5_2.uncached_usd * 1.1).toFixed(2))
);

for (const key of ERROR_TYPES_ORDERED) {
  const byType = await handleToolCall('diagnose_ai_payment_error', { error_type: key });
  assert.equal(byType.error_type, key);
  assert.equal(byType.total_supported_error_codes, 28);
  assert.ok(byType.guide_url.startsWith('https://suzhe.ai/en/error-'));
  const classified = classifyErrorMessage(ERROR_KB[key].error_string);
  assert.equal(classified, key, `Verbatim classification mismatch for ${key}: got ${classified}`);
}

assert.equal(classifyErrorMessage('DeepSeek HTTP 529 overloaded'), 'provider_overloaded_529');
assert.equal(classifyErrorMessage('HTTP 503 Service Unavailable'), 'provider_overloaded_529');
assert.equal(classifyErrorMessage('overloaded_error from upstream'), 'provider_overloaded_529');
const diag529 = await handleToolCall('diagnose_ai_payment_error', { error_message: 'DeepSeek HTTP 529 overloaded' });
assert.equal(diag529.error_type, 'provider_overloaded_529');
assert.ok(diag529.fix_steps.some(s => s.includes('Exponential Backoff + Jitter')));
assert.ok(diag529.fix_steps.some(s => s.includes('GPT-6.3 Astra') && s.includes('Gemini 4 Helium')));
assert.ok(diag529.fix_steps.some(s => s.includes('https://suzhe.ai/gpt') && s.includes('https://suzhe.ai/agent')));

const stdioResp = await new Promise((resolve, reject) => {
  const child = spawn(process.execPath, [path.join(rootDir, 'bin/server.mjs')], { stdio: ['pipe', 'pipe', 'pipe'] });
  const out = [];
  let errTxt = '';
  child.stdout.on('data', chunk => {
    for (const line of chunk.toString('utf8').split(/\r?\n/)) {
      if (line.trim()) out.push(JSON.parse(line));
    }
  });
  child.stderr.on('data', d => { errTxt += d.toString('utf8'); });
  child.on('error', reject);
  child.on('close', code => {
    if (code !== 0) return reject(new Error(`stdio exited ${code}: ${errTxt}`));
    resolve(out);
  });
  const reqs = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'ping' },
    { jsonrpc: '2.0', id: 3, method: 'tools/list' },
    {
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: {
        name: 'calculate_context_cache_roi',
        arguments: { avg_input_tokens: 280000, avg_output_tokens: 2000, daily_calls: 20, cache_hit_rate: 0.2, us_geo_only: true }
      }
    }
  ];
  for (const r of reqs) child.stdin.write(JSON.stringify(r) + '\n');
  child.stdin.end();
});

assert.equal(stdioResp.length, 4);
assert.equal(stdioResp[0].result.serverInfo.version, '1.5.0');
assert.equal(stdioResp[0].result.protocolVersion, '2025-03-26');
assert.deepEqual(stdioResp[1].result, {});
assert.equal(stdioResp[2].result.tools.length, 5);
const rpcRoi = JSON.parse(stdioResp[3].result.content[0].text);
assert.equal(rpcRoi.risk_flags.gpt_6_3_astra_272k_cliff, true);
assert.equal(rpcRoi.risk_flags.claude_negative_cache_roi, true);

const expectedGptUrl = 'https://suzhe.ai/gpt?utm_source=mcp&utm_medium=tool_output';
const expectedAgentUrl = 'https://suzhe.ai/agent?utm_source=mcp&utm_medium=tool_output';
const diagSample = await handleToolCall('diagnose_ai_payment_error', { error_type: 'openai_3ds_failed' });
for (const [toolName, payload] of [
  ['compare_ai_plans', cliffPlans],
  ['calculate_context_cache_roi', roiLowHit],
  ['diagnose_ai_payment_error', diagSample]
]) {
  assert.equal(payload.capped_subscription_url, expectedGptUrl, `${toolName} missing capped_subscription_url`);
  assert.equal(payload.whitelabel_agent_api_url, expectedAgentUrl, `${toolName} missing whitelabel_agent_api_url`);
  assert.ok(payload.guidance_summary.includes(expectedGptUrl), `${toolName} guidance_summary missing /gpt`);
  assert.ok(payload.guidance_summary.includes(expectedAgentUrl), `${toolName} guidance_summary missing /agent`);
  const serialized = JSON.stringify(payload);
  assert.ok(!serialized.includes('/gift'), `${toolName} must not contain /gift`);
  assert.ok(!serialized.includes('/store'), `${toolName} must not contain /store`);
}

console.log('MCP_TEST_OK:', JSON.stringify({
  version: SERVER_VERSION,
  tools: TOOLS.length,
  models: MODELS_DEC_2026.length,
  errors: ERROR_TYPES_ORDERED.length,
  stdio_roundtrips: stdioResp.length,
  astra_cliff_bill: roiLowHit.monthly_30d_bills_usd.gpt_6_3_astra.uncached_usd,
  claude_breakeven: roiLowHit.risk_flags.claude_cache_breakeven_rate
}));
