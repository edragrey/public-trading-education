import test from 'node:test';
import assert from 'node:assert/strict';
import { ownerGate } from '../middleware.js';
import { createOwnerHandler } from '../api/auth/owner.js';
import { ownerCookie, ownerGateOn, safeNext, OWNER_COOKIE } from '../lib/owner-gate.js';
import { signSession } from '../lib/token.js';

const env = { AUTH_SECRET: 'test-secret-123', OWNER_PASSWORD: 'correct horse battery' };
const req = (path, { cookie, method = 'GET' } = {}) => new Request(`https://www.vendara.app${path}`, { method, headers: cookie ? { cookie } : {} });
const isPass = (res) => res.headers.get('x-middleware-next') === '1';

// Every kind of page and API, lessons and Desk. A signed-out visitor must be refused on all of them.
const PRIVATE = ['/', '/course/', '/course/start-here/what-is-trading/', '/learn/', '/briefings/', '/es/', '/api/briefings', '/api/briefings-digest',
  '/api/me', '/desk/', '/desk', '/desk/trades', '/desk/learn/my-trades', '/desk/api/trading-history', '/desk/learn/history',
  '/explainer.js', '/learn.js', '/dist/anything', '/404.html'];

test('gate is off unless both settings exist', () => {
  assert.equal(ownerGateOn({}), false);
  assert.equal(ownerGateOn({ AUTH_SECRET: 'x' }), false);
  assert.equal(ownerGateOn(env), true);
});

test('signed out: every private path is refused (redirect to sign-in, or 401 for APIs)', async () => {
  for (const p of PRIVATE) {
    const res = await ownerGate(req(p), env);
    assert.ok(!isPass(res), `${p} must not pass`);
    assert.ok([302, 401].includes(res.status), `${p} -> ${res.status}`);
    assert.equal(res.headers.get('cache-control'), 'private, no-store');
    if (res.status === 302) assert.match(res.headers.get('location'), /^https:\/\/www\.vendara\.app\/login\/\?next=/);
  }
  assert.equal((await ownerGate(req('/desk/api/x', { method: 'POST' }), env)).status, 401);
});

test('signed out: forged, expired, wrong-secret and non-owner cookies are refused', async () => {
  const wrongSecret = await signSession('owner', 'other-secret');
  const notOwner = await signSession('42', env.AUTH_SECRET);
  const expired = await signSession('owner', env.AUTH_SECRET, -1);
  for (const c of ['garbage', `${OWNER_COOKIE}=abc.def`, `${OWNER_COOKIE}=${wrongSecret}`, `${OWNER_COOKIE}=${notOwner}`, `${OWNER_COOKIE}=${expired}`, `tb_session=${notOwner}`]) {
    assert.ok(!isPass(await ownerGate(req('/desk/', { cookie: c }), env)), c);
  }
});

test('the sign-in page and its files are open, nothing else', async () => {
  for (const p of ['/login/', '/style.css', '/theme.js', '/vendara-logo.png', '/robots.txt', '/api/auth/owner']) assert.ok(isPass(await ownerGate(req(p), env)), p);
});

test('owner cookie opens everything, marked private', async () => {
  const set = await ownerCookie(req('/'), env);
  assert.match(set, /HttpOnly/); assert.match(set, /Secure/); assert.match(set, /Domain=vendara\.app/);
  const cookie = set.split(';')[0];
  for (const p of PRIVATE) {
    const res = await ownerGate(req(p, { cookie }), env);
    if (p === '/desk' || p.startsWith('/desk/')) {
      const to = res.headers.get('x-middleware-rewrite');
      assert.ok(to && to.startsWith('https://crypto-command-center-steel.vercel.app/desk/'), p + ' -> ' + to);
    } else assert.ok(isPass(res), p);
    assert.equal(res.headers.get('cache-control'), 'private, no-store', p);
  }
});

test('signed-in /desk paths are proxied to the Desk project, keeping path and query', async () => {
  const cookie = (await ownerCookie(req('/'), env)).split(';')[0];
  const to = (p) => ownerGate(req(p, { cookie }), env).then((r) => r.headers.get('x-middleware-rewrite'));
  assert.equal(await to('/desk'), 'https://crypto-command-center-steel.vercel.app/desk/');
  assert.equal(await to('/desk/'), 'https://crypto-command-center-steel.vercel.app/desk/');
  assert.equal(await to('/desk/trades/?a=1'), 'https://crypto-command-center-steel.vercel.app/desk/trades/?a=1');
  assert.equal(await to('/desk/api/vendara-progress'), 'https://crypto-command-center-steel.vercel.app/desk/api/vendara-progress');
  assert.equal(await to('/desktop/'), null);
});

test('sign-in: wrong password sets no cookie; right one does; next stays on this site', async () => {
  const post = createOwnerHandler({ env, wait: async () => {} });
  const form = (o) => new Request('https://www.vendara.app/api/auth/owner', { method: 'POST', body: new URLSearchParams(o) });
  const bad = await post(form({ password: 'nope', next: '/desk/' }));
  assert.equal(bad.status, 303); assert.equal(bad.headers.get('set-cookie'), null);
  const good = await post(form({ password: env.OWNER_PASSWORD, next: '//evil.example/x' }));
  assert.equal(good.headers.get('location'), '/');
  assert.match(good.headers.get('set-cookie'), /^vendara_owner=/);
  const off = await createOwnerHandler({ env: {} })(form({ password: 'x' }));
  assert.equal(off.status, 404);
  assert.equal(safeNext('/desk/trades?x=1'), '/desk/trades?x=1');
  assert.equal(safeNext('https://evil.example'), '/');
  assert.equal(safeNext('/\\evil'), '/');
});
