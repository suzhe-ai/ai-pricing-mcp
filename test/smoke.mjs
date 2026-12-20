import assert from 'node:assert/strict';
import { handleToolCall } from '../bin/server.mjs';

const calc = await handleToolCall('compare_ai_plans', { workload: 'code', daily_tasks: 120 });
assert.equal(calc.workload, 'code');
assert.ok(calc.estimated_raw_api_usd > 100);
assert.ok(calc.estimated_savings_pct > 50);

const pro50x = await handleToolCall('compare_ai_plans', { workload: 'pro50x', daily_tasks: 300 });
assert.equal(pro50x.workload, 'pro50x');
assert.equal(pro50x.official_retail_usd, 500);
assert.ok(pro50x.estimated_raw_api_usd > 2000);

const diag = await handleToolCall('diagnose_ai_payment_error', { error_type: 'openai_billing_limit' });
assert.equal(diag.error_type, 'openai_billing_limit');
assert.equal(diag.guide_url, 'https://suzhe.ai/en/error-openai-billing-hard-limit');

console.log('MCP_TEST_OK:', JSON.stringify({ code: calc.estimated_raw_api_usd, pro50x: pro50x.estimated_raw_api_usd, diag: diag.error_type }));
