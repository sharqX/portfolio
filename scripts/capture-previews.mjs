#!/usr/bin/env node
// Recaptures the website screenshots used by the hover cards in the Experience section.
//
//   yarn previews                 capture every site
//   yarn previews vantagecircle   capture one site (by name, see SITES below)
//
// Uses the Chrome/Chromium already installed on this machine (set CHROME_PATH to override),
// so it adds no dependencies. Needs Node 22+ (built-in WebSocket and fetch).
// Always look at the images before committing: cookie banners, pop-ups or error pages can end up in them.

import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// name -> page to capture. The name becomes static/previews/<name>.jpg, which src/pages/Index.vue refers to.
const SITES = {
  vantagecircle: 'https://www.vantagecircle.com/',
  pearlthoughts: 'https://pearlthoughts.com/',
};

const VIEWPORT = { width: 1280, height: 800 };
const CROP_HEIGHT = 700; // keeps the top of the page and drops cookie banners / chat widgets at the bottom
const SCALE = 0.5; // 1280x700 page -> 640x350 image
const SETTLE_MS = 9000; // time for the page to finish loading and animating
const OUT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'static', 'previews');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) {
    throw new Error('Could not find Chrome. Install it, or set CHROME_PATH to the browser executable.');
  }
  return found;
}

async function capture(port, name, url) {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });

  let nextId = 0;
  const pending = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); }
  };
  const send = (method, params = {}) => new Promise((resolve) => {
    const id = ++nextId;
    pending.set(id, resolve);
    ws.send(JSON.stringify({ id, method, params }));
  });

  try {
    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { ...VIEWPORT, deviceScaleFactor: 1, mobile: false });
    // Same look for everyone: light theme, no animations mid-capture.
    await send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-color-scheme', value: 'light' }, { name: 'prefers-reduced-motion', value: 'reduce' }],
    });
    await send('Page.navigate', { url });
    await sleep(SETTLE_MS);
    const shot = await send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 82,
      clip: { x: 0, y: 0, width: VIEWPORT.width, height: CROP_HEIGHT, scale: SCALE },
    });
    const file = path.join(OUT_DIR, `${name}.jpg`);
    fs.writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
    console.log(`  ${name}: ${url} -> ${path.relative(process.cwd(), file)} (${(fs.statSync(file).size / 1024).toFixed(0)} KB)`);
  } finally {
    ws.close();
  }
}

async function main() {
  const only = process.argv[2];
  if (only && !SITES[only]) {
    console.error(`Unknown site "${only}". Choose one of: ${Object.keys(SITES).join(', ')}`);
    process.exit(1);
  }
  const names = only ? [only] : Object.keys(SITES);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-previews-'));
  const port = 9300 + Math.floor(Math.random() * 600);
  const chrome = spawn(findChrome(), [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank',
  ], { stdio: 'ignore' });

  try {
    for (let i = 0; i < 40; i++) { // wait for the browser to start listening
      try { await fetch(`http://127.0.0.1:${port}/json/version`); break; } catch { await sleep(250); }
      if (i === 39) throw new Error('Chrome did not start.');
    }
    console.log('Capturing previews...');
    for (const name of names) await capture(port, name, SITES[name]);
    console.log('Done. Check the images before committing them.');
  } finally {
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' });
    else chrome.kill();
    await sleep(500);
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* temp dir, harmless */ }
  }
}

main().catch((err) => { console.error(err.message || err); process.exit(1); });
