import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
test('HTTP server exposes health and static assets while blocking traversal', async () => {
  const port = 43000 + (process.pid % 10000);
  const child = spawn(process.execPath, ['server.mjs'], { cwd: ROOT, env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  try {
    let health;
    for (let attempt = 0; attempt < 30; attempt += 1) { try { health = await fetch(`${base}/api/health`); break; } catch { await delay(100); } }
    assert.ok(health, 'server should start within three seconds'); assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { ok: true, app: 'Relay Protocol', mode: 'offline-first' });
    const page = await fetch(`${base}/`); assert.equal(page.status, 200); assert.match(await page.text(), /RELAY PROTOCOL/);
    const worker = await fetch(`${base}/service-worker.js`); assert.equal(worker.status, 200); assert.match(worker.headers.get('content-type'), /javascript/);
    const traversal = await fetch(`${base}/%2e%2e/%2e%2e/etc/passwd`); assert.ok([403, 404].includes(traversal.status));
  } finally { child.kill('SIGTERM'); }
});