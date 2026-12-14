// Runs without dependencies, network or real API keys: node --test tests/fast-ai.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const envPath = require.resolve('../src/config/env');
require.cache[envPath] = { id: envPath, filename: envPath, loaded: true, exports: { env: {
    GROQ_API_KEY: 'test-key', GROQ_MODEL: 'openai/gpt-oss-20b', GROQ_SCORE_TIMEOUT_MS: '500', GROQ_MAX_CONCURRENCY: '1',
} } };
const { callGroq } = require('../src/services/groq.service');
test('fast provider: valid response, abort, concurrency, quota cooldown', async () => {
    const originalFetch = global.fetch;
    try {
        global.fetch = async (_url, options) => {
            const body = JSON.parse(options.body);
            assert.equal(body.model, 'openai/gpt-oss-20b');
            assert.equal(body.reasoning_effort, 'low');
            assert.equal(body.include_reasoning, false);
            assert.equal(body.response_format.type, 'json_object');
            return new Response(JSON.stringify({ choices: [{ finish_reason: 'stop', message: { content: '{"ats_score":75}' } }] }));
        };
        assert.deepEqual(await callGroq('test', { score: true }), { ats_score: 75 });
        global.fetch = async () => new Response(JSON.stringify({ choices: [{ message: { content: 'not JSON' } }] }));
        assert.equal(await callGroq('test', { score: true }), null);
        global.fetch = async (_url, options) => new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true }));
        const start = Date.now();
        const pending = callGroq('slow', { score: true });
        assert.equal(await callGroq('busy', { score: true }), null);
        assert.equal(await pending, null);
        assert.ok(Date.now() - start < 1500, 'timeout did not wait for the upstream');
        let calls = 0;
        global.fetch = async () => { calls++; return new Response('', { status: 429, headers: { 'retry-after': '10' } }); };
        assert.equal(await callGroq('quota', { score: true }), null);
        assert.equal(await callGroq('cooldown', { score: true }), null);
        assert.equal(calls, 1);
    } finally { global.fetch = originalFetch; }
});
