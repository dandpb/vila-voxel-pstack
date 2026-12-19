import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'qa', 'verify');
const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

function findChrome() {
  if (process.env.CHROME_PATH) {
    if (fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
    throw new Error(`CHROME_PATH does not exist: ${process.env.CHROME_PATH}`);
  }
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('No Chrome/Edge binary found. Set CHROME_PATH to run scripts/verify-app.mjs.');
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      server.close(() => resolve(addr.port));
    });
  });
}

async function waitForUrl(url, timeoutMs = 15_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function waitForDevToolsPort(userDataDir, timeoutMs = 15_000) {
  const portFile = path.join(userDataDir, 'DevToolsActivePort');
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (fs.existsSync(portFile)) {
      const text = fs.readFileSync(portFile, 'utf8').trim();
      const [portLine, pathLine] = text.split(/\r?\n/);
      if (portLine && pathLine) {
        return `ws://127.0.0.1:${portLine}${pathLine}`;
      }
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error('Timed out waiting for Chrome DevToolsActivePort');
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    if (this.ws.readyState === WebSocket.OPEN) return;
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject, timer } = this.pending.get(msg.id);
        clearTimeout(timer);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.message} (${msg.error.code})`));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params, msg.sessionId);
      }
    });
    const rejectAll = (reason) => {
      for (const { reject, timer } of this.pending.values()) {
        clearTimeout(timer);
        reject(new Error(reason));
      }
      this.pending.clear();
    };
    this.ws.addEventListener('close', () => rejectAll('CDP WebSocket closed'));
    this.ws.addEventListener('error', () => rejectAll('CDP WebSocket error'));
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  send(method, params = {}, sessionId = undefined, timeoutMs = 20_000) {
    const id = this.nextId++;
    const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout after ${timeoutMs} ms for ${method}`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify(payload));
    });
  }

  close() {
    this.ws.close();
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function runProxyChecks(baseUrl) {
  const statusRes = await fetch(`${baseUrl}/api/gemini-decisions/status`);
  assert(statusRes.status === 200, `Expected status 200, got ${statusRes.status}`);
  const statusJson = await statusRes.json();
  assert(typeof statusJson.available === 'boolean', 'status.available must be boolean');
  assert(Array.isArray(statusJson.models) && statusJson.models.length > 0, 'status.models must be a non-empty array');

  const crossOriginRes = await fetch(`${baseUrl}/api/gemini-decisions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://evil.example' },
    body: JSON.stringify({
      model: 'gemini-decision-2',
      input: 'hi',
      questions: { q1: { type: 'noul', instructions: 'Test?' } },
    }),
  });
  assert(crossOriginRes.status === 403, `Expected cross-origin 403, got ${crossOriginRes.status}`);
  const crossOriginJson = await crossOriginRes.json();
  assert(crossOriginJson.error?.code === 'forbidden_origin', `Unexpected 403 code: ${crossOriginJson.error?.code}`);

  const badSchemaRes = await fetch(`${baseUrl}/api/gemini-decisions?probe=1`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'gemini-decision-2',
      input: 'hi',
      questions: { q1: { type: 'choice', instructions: 'Pick', criteria: { only: 'one' } } },
    }),
  });
  assert(badSchemaRes.status === 400, `Expected bad schema 400, got ${badSchemaRes.status}`);
  const badSchemaJson = await badSchemaRes.json();
  assert(badSchemaJson.error?.code === 'invalid_argument', `Unexpected 400 code: ${badSchemaJson.error?.code}`);

  return {
    statusAvailable: statusJson.available,
    crossOriginStatus: crossOriginRes.status,
    badSchemaStatus: badSchemaRes.status,
  };
}

async function evalJs(cdp, sessionId, expression) {
  const res = await cdp.send(
    'Runtime.evaluate',
    { expression, awaitPromise: true, returnByValue: true },
    sessionId
  );
  if (res.exceptionDetails) {
    throw new Error(`Page eval error: ${res.exceptionDetails.text} ${res.exceptionDetails.exception?.description || ''}`);
  }
  return res.result?.value;
}

async function waitForExpr(cdp, sessionId, expression, label, timeoutMs = 15_000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const val = await evalJs(cdp, sessionId, expression);
    if (val) return val;
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for: ${label}`);
}

async function screenshot(cdp, sessionId, filePath) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' }, sessionId);
  fs.writeFileSync(filePath, Buffer.from(data, 'base64'));
}

async function pressEscape(cdp, sessionId) {
  await cdp.send(
    'Input.dispatchKeyEvent',
    { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 },
    sessionId
  );
  await cdp.send(
    'Input.dispatchKeyEvent',
    { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 },
    sessionId
  );
  await new Promise((r) => setTimeout(r, 100));
}

async function cleanupProcess(proc) {
  if (!proc || proc.exitCode !== null) return;
  proc.kill();
  await new Promise((resolve) => {
    const timer = setTimeout(resolve, 3000);
    proc.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

async function main() {
  const distDir = path.join(ROOT, 'dist');
  assert(fs.existsSync(path.join(distDir, 'index.html')), 'Run npm run build before npm run verify.');
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const chromePath = findChrome();
  const previewPort = await getFreePort();
  const baseUrl = `http://127.0.0.1:${previewPort}`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vila-verify-'));

  const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
  const viteProc = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(previewPort), '--strictPort'],
    { cwd: ROOT, stdio: ['ignore', 'ignore', 'ignore'] }
  );

  let chromeProc = null;
  let cdp = null;
  const report = {
    baseUrl,
    chromePath,
    checks: {},
    consoleErrors: [],
    pageExceptions: [],
    failedLocalRequests: [],
    initialAssets: [],
    screenshots: [],
  };

  try {
    await waitForUrl(`${baseUrl}/api/gemini-decisions/status`);
    report.checks.proxy = await runProxyChecks(baseUrl);

    chromeProc = spawn(
      chromePath,
      [
        '--headless=new',
        '--disable-gpu-sandbox',
        '--use-gl=angle',
        '--use-angle=swiftshader-webgl',
        '--enable-unsafe-swiftshader',
        '--remote-debugging-port=0',
        `--user-data-dir=${userDataDir}`,
        '--window-size=1280,720',
        'about:blank',
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );

    const wsUrl = await waitForDevToolsPort(userDataDir);
    cdp = new CdpClient(wsUrl);
    await cdp.connect();

    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });
    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);
    await cdp.send('Network.enable', {}, sessionId);
    await cdp.send('Log.enable', {}, sessionId);

    const seenAssets = new Set();
    cdp.on('Runtime.consoleAPICalled', (params) => {
      if (params.type === 'error') {
        const text = (params.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
        report.consoleErrors.push(text);
      }
    });
    cdp.on('Log.entryAdded', (params) => {
      if (params.entry?.level === 'error') {
        const text = params.entry.text || 'Log error';
        report.consoleErrors.push(text);
      }
    });
    cdp.on('Runtime.exceptionThrown', (params) => {
      report.pageExceptions.push(params.exceptionDetails?.exception?.description || params.exceptionDetails?.text);
    });
    cdp.on('Network.responseReceived', (params) => {
      const url = params.response?.url || '';
      if (url.startsWith(baseUrl)) {
        const rel = url.slice(baseUrl.length);
        seenAssets.add(rel);
        if (params.response.status >= 400 && !rel.startsWith('/api/gemini-decisions')) {
          report.failedLocalRequests.push({ status: params.response.status, url: rel });
        }
      }
    });

    await cdp.send('Page.navigate', { url: `${baseUrl}/` }, sessionId);
    await waitForExpr(cdp, sessionId, 'window.__VOXEL_EXPLORER__?.state?.loaded === true', 'app loaded');
    await new Promise((r) => setTimeout(r, 400));

    report.initialAssets = [...seenAssets].sort();
    const initialLazy = report.initialAssets.filter((u) =>
      /(relate_bg-|genai-sdk-|decision-|relate-lab-)/.test(u)
    );
    assert(initialLazy.length === 0, `Lazy assets loaded eagerly: ${initialLazy.join(', ')}`);
    report.checks.lazyInitialLoad = { ok: true, initialAssetCount: report.initialAssets.length };

    const tourShot = path.join(OUT_DIR, 'tour.png');
    await screenshot(cdp, sessionId, tourShot);
    report.screenshots.push(tourShot);

    // Tour video modal should pause tourTime advancement
    await evalJs(cdp, sessionId, `document.getElementById('video-open').click()`);
    await waitForExpr(cdp, sessionId, `!document.getElementById('video-modal').hidden`, 'tour video modal open');
    const tPaused0 = await evalJs(cdp, sessionId, `window.__VOXEL_EXPLORER__.state.tourTime`);
    await new Promise((r) => setTimeout(r, 350));
    const tPaused1 = await evalJs(cdp, sessionId, `window.__VOXEL_EXPLORER__.state.tourTime`);
    assert(Math.abs(tPaused1 - tPaused0) < 0.01, `Tour advanced while video modal open: ${tPaused0} -> ${tPaused1}`);
    await pressEscape(cdp, sessionId);
    assert(await evalJs(cdp, sessionId, `document.getElementById('video-modal').hidden`), 'Escape did not close tour video modal');
    report.checks.tourVideoPause = { ok: true, deltaSeconds: +(tPaused1 - tPaused0).toFixed(4) };

    // Mode switching
    await evalJs(cdp, sessionId, `document.querySelector('button[data-mode="orbit"]').click()`);
    await waitForExpr(cdp, sessionId, `window.__VOXEL_EXPLORER__.state.mode === 'orbit'`, 'orbit mode');
    await evalJs(cdp, sessionId, `document.querySelector('button[data-mode="walk"]').click()`);
    await waitForExpr(cdp, sessionId, `window.__VOXEL_EXPLORER__.state.mode === 'walk'`, 'walk mode');
    report.checks.modeSwitch = { ok: true };

    // Panel mutual exclusion & aria-expanded across all 6 overlay panels
    await evalJs(cdp, sessionId, `document.getElementById('skills-toggle').click()`);
    await waitForExpr(cdp, sessionId, `!document.getElementById('skills-panel').hidden`, 'skills open');
    await evalJs(cdp, sessionId, `document.getElementById('map-toggle').click()`);
    const afterMap = await evalJs(
      cdp,
      sessionId,
      `({
        mapHidden: document.getElementById('map-panel').hidden,
        skillsHidden: document.getElementById('skills-panel').hidden,
        skillsExpanded: document.getElementById('skills-toggle').getAttribute('aria-expanded'),
        mapExpanded: document.getElementById('map-toggle').getAttribute('aria-expanded'),
      })`
    );
    assert(
      !afterMap.mapHidden && afterMap.skillsHidden && afterMap.skillsExpanded === 'false' && afterMap.mapExpanded === 'true',
      `Panel exclusion broken: ${JSON.stringify(afterMap)}`
    );
    await evalJs(cdp, sessionId, `document.getElementById('help-toggle').click()`);
    const afterHelp = await evalJs(
      cdp,
      sessionId,
      `!document.getElementById('help-panel').hidden && document.getElementById('map-panel').hidden`
    );
    assert(afterHelp, 'Help panel did not close map panel');

    // Decision panel lazy load (without genai-sdk)
    await evalJs(cdp, sessionId, `document.getElementById('decision-toggle').click()`);
    await waitForExpr(
      cdp,
      sessionId,
      `!document.getElementById('decision-panel').hidden && document.getElementById('decision-router-presets').children.length > 0`,
      'decision ui ready'
    );
    assert(
      await evalJs(cdp, sessionId, `document.getElementById('help-panel').hidden`),
      'Decision panel did not close help panel'
    );
    const decisionAssets = [...seenAssets];
    assert(
      decisionAssets.some((u) => /decision-/.test(u)),
      'Expected decision-*.js chunk to load when opening Decision panel'
    );
    assert(
      !decisionAssets.some((u) => /genai-sdk-/.test(u)),
      'genai-sdk-*.js must stay unloaded without a BYOK key'
    );
    const decisionShot = path.join(OUT_DIR, 'decision.png');
    await screenshot(cdp, sessionId, decisionShot);
    report.screenshots.push(decisionShot);
    report.checks.decisionLazyLoad = { ok: true, genaiLoaded: false };

    // Graph + Relate WASM lazy load + explicit fallback notice check
    await evalJs(cdp, sessionId, `document.getElementById('graph-toggle').click()`);
    await waitForExpr(
      cdp,
      sessionId,
      `!document.getElementById('graph').hidden && document.getElementById('decision-panel').hidden`,
      'graph open and decision closed'
    );
    await evalJs(cdp, sessionId, `document.getElementById('relate-toggle').click()`);
    await waitForExpr(
      cdp,
      sessionId,
      `document.getElementById('relate-status').textContent.includes('Relate WASM pronto')`,
      'relate wasm ready',
      20_000
    );
    await evalJs(
      cdp,
      sessionId,
      `document.getElementById('relate-search').value = '(((';
       document.getElementById('relate-search-btn').click();`
    );
    await waitForExpr(
      cdp,
      sessionId,
      `document.getElementById('relate-output').textContent.includes('Busca literal de reserva')`,
      'relate fallback search notice'
    );
    const relateOutputText = await evalJs(cdp, sessionId, `document.getElementById('relate-output').textContent`);
    await pressEscape(cdp, sessionId);
    assert(await evalJs(cdp, sessionId, `document.getElementById('graph').hidden`), 'Escape did not close graph');
    const wasmLoadedOnDemand = [...seenAssets].some((u) => /relate_bg-/.test(u));
    assert(wasmLoadedOnDemand, 'Expected relate_bg-*.wasm to load when opening Relate Cypher');
    report.checks.relateLazyLoad = {
      ok: true,
      wasmLoadedOnDemand,
      outputSnippet: relateOutputText.slice(0, 120),
    };

    // Room + video modal Escape precedence (also verifies card closes skills list)
    await evalJs(cdp, sessionId, `document.getElementById('skills-toggle').click()`);
    await waitForExpr(cdp, sessionId, `!document.getElementById('skills-panel').hidden`, 'skills open for room');
    await evalJs(
      cdp,
      sessionId,
      `[...document.querySelectorAll('#skills-list .skill-row')].find((b) => b.querySelector('strong')?.textContent === 'tdd').click()`
    );
    await waitForExpr(
      cdp,
      sessionId,
      `!document.getElementById('card-panel').hidden && document.getElementById('skills-panel').hidden`,
      'card open and skills closed'
    );
    report.checks.overlayExclusion = { ok: true };
    await evalJs(
      cdp,
      sessionId,
      `[...document.querySelectorAll('#card-panel button')].find((b) => b.textContent.includes('Entrar na casa')).click()`
    );
    await waitForExpr(cdp, sessionId, `window.__VOXEL_EXPLORER__.state.mode === 'room'`, 'room entered');
    await new Promise((r) => setTimeout(r, 300));
    const roomShot = path.join(OUT_DIR, 'room.png');
    await screenshot(cdp, sessionId, roomShot);
    report.screenshots.push(roomShot);

    await evalJs(cdp, sessionId, `document.getElementById('room-video').click()`);
    await waitForExpr(cdp, sessionId, `!document.getElementById('video-modal').hidden`, 'video modal open');
    await pressEscape(cdp, sessionId);
    const afterFirstEsc = await evalJs(
      cdp,
      sessionId,
      `({ modalHidden: document.getElementById('video-modal').hidden, mode: window.__VOXEL_EXPLORER__.state.mode })`
    );
    assert(
      afterFirstEsc.modalHidden && afterFirstEsc.mode === 'room',
      `First Escape should close only video modal: ${JSON.stringify(afterFirstEsc)}`
    );
    await pressEscape(cdp, sessionId);
    const afterSecondEsc = await evalJs(cdp, sessionId, `window.__VOXEL_EXPLORER__.state.mode`);
    assert(afterSecondEsc !== 'room', `Second Escape should exit room, stayed in ${afterSecondEsc}`);
    report.checks.roomAndEscape = { ok: true, returnedTo: afterSecondEsc };

    // Run tour stall injection last so synthetic rAF timestamp cannot freeze earlier animation checks
    await evalJs(cdp, sessionId, `document.querySelector('button[data-mode="tour"]').click()`);
    await waitForExpr(cdp, sessionId, `window.__VOXEL_EXPLORER__.state.mode === 'tour'`, 'tour mode reset');
    const stallResult = await evalJs(
      cdp,
      sessionId,
      `new Promise((resolve) => {
        const before = { ...window.__VOXEL_EXPLORER__.state };
        const origRaf = window.requestAnimationFrame.bind(window);
        let injected = false;
        window.requestAnimationFrame = (cb) => {
          window.requestAnimationFrame = origRaf;
          return origRaf((ts) => {
            if (!injected) {
              injected = true;
              cb(ts + 200000);
              setTimeout(() => {
                resolve({ before, after: { ...window.__VOXEL_EXPLORER__.state } });
              }, 80);
            } else {
              cb(ts);
            }
          });
        };
      })`
    );
    const tourDelta = stallResult.after.tourTime - stallResult.before.tourTime;
    report.checks.tourStallClamp = {
      beforeMode: stallResult.before.mode,
      afterMode: stallResult.after.mode,
      beforeTime: +stallResult.before.tourTime.toFixed(3),
      afterTime: +stallResult.after.tourTime.toFixed(3),
      deltaSeconds: +tourDelta.toFixed(3),
    };
    assert(
      stallResult.after.mode === 'tour' && tourDelta <= 0.25,
      `Tour stall jumped mode=${stallResult.after.mode} delta=${tourDelta.toFixed(3)}s`
    );

    // Software renderer fallback check
    await cdp.send('Page.navigate', { url: `${baseUrl}/?render=software` }, sessionId);
    await waitForExpr(
      cdp,
      sessionId,
      `window.__VOXEL_EXPLORER__?.state?.loaded === true && window.__VOXEL_EXPLORER__?.state?.renderer === 'software'`,
      'software mode loaded',
      15_000
    );
    await new Promise((r) => setTimeout(r, 350));
    const softwareShot = path.join(OUT_DIR, 'software.png');
    await screenshot(cdp, sessionId, softwareShot);
    report.screenshots.push(softwareShot);
    report.checks.softwareMode = { ok: true };

    assert(report.consoleErrors.length === 0, `Console errors: ${report.consoleErrors.join(' | ')}`);
    assert(report.pageExceptions.length === 0, `Page exceptions: ${report.pageExceptions.join(' | ')}`);
    assert(
      report.failedLocalRequests.length === 0,
      `Failed local requests: ${JSON.stringify(report.failedLocalRequests)}`
    );

    report.ok = true;
    fs.writeFileSync(path.join(OUT_DIR, 'report.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } catch (err) {
    report.ok = false;
    report.error = err.message;
    fs.writeFileSync(path.join(OUT_DIR, 'report.json'), JSON.stringify(report, null, 2));
    console.error(JSON.stringify(report, null, 2));
    process.exitCode = 1;
  } finally {
    cdp?.close();
    await cleanupProcess(chromeProc);
    await cleanupProcess(viteProc);
    for (let i = 0; i < 5; i++) {
      try {
        fs.rmSync(userDataDir, { recursive: true, force: true });
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
  }
}

main();
