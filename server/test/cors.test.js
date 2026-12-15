import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, describe, it } from 'node:test';
import app from '../src/app.js';
import { readClientOrigins } from '../src/config/clientOrigins.js';

let server;
const saved = process.env.CLIENT_ORIGINS;

async function request(origin) {
  const { port } = server.address();
  const headers = origin ? { Origin: origin } : {};
  const response = await fetch(`http://127.0.0.1:${port}/api/health`, { headers });
  const json = await response.json();
  return {
    status: response.status,
    json,
    allowOrigin: response.headers.get('access-control-allow-origin'),
  };
}

before(async () => {
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
});

after(async () => {
  if (saved === undefined) {
    delete process.env.CLIENT_ORIGINS;
  } else {
    process.env.CLIENT_ORIGINS = saved;
  }
  server.close();
});

describe('client origins', { concurrency: 1 }, () => {
  it('uses localhost when the variable is unset and accepts several listed origins', () => {
    delete process.env.CLIENT_ORIGINS;
    assert.deepEqual(readClientOrigins(), ['http://localhost:5173']);
    process.env.CLIENT_ORIGINS = ' http://localhost:5173, https://shop.example ';
    assert.deepEqual(readClientOrigins(), ['http://localhost:5173', 'https://shop.example']);
  });

  it('accepts the local frontend, rejects another origin, and allows a request with no Origin', async () => {
    delete process.env.CLIENT_ORIGINS;
    const local = await request('http://localhost:5173');
    const blocked = await request('https://unapproved.example');
    const direct = await request();

    assert.equal(local.status, 200);
    assert.equal(local.json.success, true);
    assert.equal(local.allowOrigin, 'http://localhost:5173');
    assert.equal(blocked.status, 403);
    assert.equal(blocked.json.message, 'Origin is not allowed');
    assert.equal(blocked.allowOrigin, null);
    assert.equal(direct.status, 200);
    assert.equal(direct.json.success, true);

    process.env.CLIENT_ORIGINS = 'http://localhost:5173,https://shop.example';
    const second = await request('https://shop.example');
    const stillBlocked = await request('https://other.example');
    assert.equal(second.status, 200);
    assert.equal(second.allowOrigin, 'https://shop.example');
    assert.equal(stillBlocked.status, 403);
  });
});
