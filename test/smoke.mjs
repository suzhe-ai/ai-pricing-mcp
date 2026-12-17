import assert from 'node:assert/strict';
import { handleToolCall } from '../bin/server.mjs';

const calc = await handleToolCall('compare_ai_plans', { workload: 'code', daily_tasks: 120 });
assert.equal(calc.workload, 'code');
assert.ok(calc.estimated_raw_api_usd > 100);
assert.ok(calc.estimated_savings_pct > 50);
console.log('MCP_TEST_CALC_OK:', JSON.stringify(calc));
