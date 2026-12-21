import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const bank = JSON.parse(readFileSync(join(root, 'law-test-cases/04 - Bộ 66 ca kiểm thử bổ sung.json')));
const simple = structuredClone(bank.items[0]); simple.id = 'PILOT-SINGLE';
const multi = structuredClone(bank.items.find(c => c.turns.length === 3)); multi.id = 'PILOT-MULTI';
const sample = { ...bank, title: 'LOCAL FIXTURE ONLY', items: [simple, multi] };
const profile = mkdtempSync(join(tmpdir(), 'dqtv-browser-'));
const server = createServer((req, res) => {
  const files = { '/': 'tests/pilot.html', '/dqtv-ai-thu.js': 'dqtv-ai-thu.js' };
  if (!files[req.url]) { res.writeHead(404); res.end(); return; }
  res.setHeader('Content-Type', req.url.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8');
  res.end(readFileSync(join(root, files[req.url])));
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const browser = spawn(process.env.CHROME_BIN || 'google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank']);
let socket;
try {
  const endpoint = await new Promise((resolve, reject) => {
    let log = '';
    const timer = setTimeout(() => reject(new Error('Chrome did not start: ' + log.slice(-1500))), 15000);
    browser.on('error', reject);
    browser.stderr.on('data', chunk => { log += chunk; const m = log.match(/DevTools listening on (ws:\/\/[^\s]+)/); if (m) { clearTimeout(timer); resolve(m[1]); } });
  });
  socket = new WebSocket(endpoint);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let sequence = 0, session;
  const pending = new Map();
  socket.onmessage = event => { const msg = JSON.parse(event.data); const p = pending.get(msg.id); if (p) { pending.delete(msg.id); msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result); } };
  const send = (method, params = {}, sessionId = session) => new Promise((resolve, reject) => { const id = ++sequence; pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params, sessionId })); });
  const { targetId } = await send('Target.createTarget', { url: 'http://127.0.0.1:' + server.address().port });
  ({ sessionId: session } = await send('Target.attachToTarget', { targetId, flatten: true }));
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  const waitFor = async expression => {
    for (let i = 0; i < 120; i++) { if (await evaluate(expression)) return; await new Promise(resolve => setTimeout(resolve, 250)); }
    throw new Error('Timeout: ' + expression + '\n' + await evaluate("document.body.innerText + '\\n' + (window.testRoot ? testRoot.getElementById('body').innerText : '')"));
  };
  const upload = async (id, name, text) => {
    await evaluate(`(() => { const input=testRoot.getElementById(${JSON.stringify(id)}), transfer=new DataTransfer(); transfer.items.add(new File([${JSON.stringify(text)}],${JSON.stringify(name)})); input.files=transfer.files; input.dispatchEvent(new Event('change',{bubbles:true})); })()`);
    await waitFor(`!!testRoot.getElementById('c-msg') && /Đã nạp|Không nạp/.test(testRoot.getElementById('c-msg').textContent)`);
    assert.match(await evaluate("testRoot.getElementById('c-msg').textContent"), /Đã nạp/);
  };
  await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay")');
  assert.equal(await evaluate('getComputedStyle(testRoot.getElementById("w")).width'), '400px');
  assert.equal(await evaluate('getComputedStyle(testRoot.getElementById("w")).backgroundColor'), 'rgb(255, 255, 255)');
  assert.equal(await evaluate('!!testRoot.getElementById("expand")'), false);
  await evaluate('testRoot.getElementById("min").click()');
  assert.equal(await evaluate('getComputedStyle(testRoot.getElementById("body")).display'), 'none');
  await evaluate('testRoot.getElementById("min").click()');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 600, deviceScaleFactor: 1, mobile: false });
  assert.ok(await evaluate('(() => { const r = testRoot.getElementById("w").getBoundingClientRect(); return r.width <= 358 && r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; })()'));
  await evaluate('testRoot.querySelector("[data-t=cfg]").click()');
  assert.equal(await evaluate('getComputedStyle(testRoot.getElementById("c-vai").parentElement).flexDirection'), 'column');
  assert.ok(await evaluate('testRoot.getElementById("c-chonbo").getBoundingClientRect().width <= testRoot.getElementById("body").clientWidth'));
  assert.ok(await evaluate('testRoot.getElementById("body").scrollWidth <= testRoot.getElementById("body").clientWidth + 1'));
  writeFileSync(join(tmpdir(), 'dqtv-panel-settings.png'), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
  await send('Emulation.setDeviceMetricsOverride', { width: 780, height: 493, deviceScaleFactor: 1, mobile: false });
  console.log('Browser: original small white panel, responsive fit and collapse/restore');

  await evaluate("__aiThu.CFG.chup=false; __aiThu.CFG.vai='commune'; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20; testRoot.querySelector('[data-t=cfg]').click()");
  await upload('c-bosung', 'pilot.json', JSON.stringify(sample));
  console.log('Browser: imported supplementary set');
  assert.equal(await evaluate('__aiThu.CAU.length'), 2);
  const hash = await evaluate("testRoot.getElementById('c-chonbo').value");
  await evaluate("testRoot.getElementById('c-chonbo').value='nhung'; testRoot.getElementById('c-chonbo').dispatchEvent(new Event('change',{bubbles:true}))");
  await waitFor('__aiThu.CAU.length === 164');
  await evaluate(`testRoot.getElementById('c-chonbo').value=${JSON.stringify(hash)}; testRoot.getElementById('c-chonbo').dispatchEvent(new Event('change',{bubbles:true}))`);
  await waitFor('__aiThu.CAU.length === 2');
  console.log('Browser: switched sets');

  const lawDir = process.argv[2] || '/home/trungpch/Downloads/laws';
  const law = readFileSync(join(lawDir, bank.sources[0].file), 'utf8');
  await upload('c-tlpl', bank.sources[0].file, law);
  assert.ok(await evaluate("testRoot.getElementById('body').textContent.includes('Khớp bản dùng soạn câu')"));
  await upload('c-tlpl', bank.sources[0].file, law + '\n');
  assert.ok(await evaluate("testRoot.getElementById('body').textContent.includes('Nguồn đổi — rà lại đáp án')"));
  await upload('c-tlpl', bank.sources[0].file, law);
  assert.equal(await evaluate("JSON.parse(localStorage.getItem('aithu.tailieupl.v1')).length"), 2);
  console.log('Browser: source change and history');

  await evaluate(`window.holdQuestion=${JSON.stringify(simple.turns[0].q)}; testRoot.querySelector('[data-t=run]').click(); testRoot.getElementById('r-chay').click()`);
  await waitFor('!!window.held && __aiThu.LUU.kq.length === 1');
  assert.equal(await evaluate('__aiThu.LUU.kq[0].luot.length'), 3);
  await evaluate("testRoot.getElementById('r-dung').click()");
  await waitFor("!testRoot.getElementById('r-chay').disabled");
  assert.equal(await evaluate('__aiThu.LUU.kq.length'), 1);
  await evaluate('window.held(); window.held=null');
  await new Promise(resolve => setTimeout(resolve, 500));
  await send('Page.reload');
  await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay")');
  assert.match(await evaluate("testRoot.getElementById('r-chay').textContent"), /Chạy tiếp/);
  assert.equal(await evaluate('__aiThu.CAU.length'), 2);
  await evaluate("__aiThu.CFG.chup=false; __aiThu.CFG.vai='commune'; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20");
  await evaluate("testRoot.getElementById('r-chay').click()");
  await waitFor("__aiThu.LUU.kq.length === 2 && !testRoot.getElementById('r-chay').disabled");
  assert.deepEqual(await evaluate('__aiThu.LUU.kq.map(k=>k.luot.length).sort()'), [1, 3]);
  console.log('Browser: captured three turns and resumed after stop/reload');
  const questions = new Set(sample.items.flatMap(c => c.turns.map(t => t.q)));
  for (const q of await evaluate('window.sent')) assert.ok(questions.has(q), 'Only question text sent');
  await evaluate("testRoot.querySelector('[data-t=res]').click(); testRoot.querySelector('tr.row').click()");
  await evaluate("(() => {const form=testRoot.querySelector('[data-review]');form.querySelector('[data-field=nhan]').value='partial';form.querySelector('[data-field=nguoi]').value='Fixture reviewer';form.querySelector('[data-field=ghiChu]').value='Fixture workflow check only';form.querySelector('[data-save-review]').click()})()");
  assert.equal(await evaluate('__aiThu.LUU.kq.filter(k=>k.duyet).length'), 1);
  await evaluate('__aiThu.xuatJSON(); __aiThu.xuat()');
  await waitFor("downloads.some(d=>d.name.endsWith('.json')) && downloads.filter(d=>d.name.endsWith('.html')).length>=2");
  const downloads = await evaluate('window.downloads');
  const json = JSON.parse(downloads.find(d => d.name.endsWith('.json')).text);
  assert.ok(json.kq.some(k => k.duyet && k.duyet.nhan === 'partial'));
  assert.equal(json.meta.boCauHash, hash);
  const report = downloads.filter(d => d.name.endsWith('.html')).at(-1).text;
  assert.ok(report.includes('PILOT-MULTI') && report.includes('PILOT-SINGLE') && report.includes('Fixture reviewer'));
  // Merging the same ID from a different set version must preserve both results.
  await evaluate(`__aiThu.napJSON([{name:'other-version.json',text:async()=>${JSON.stringify(JSON.stringify({ meta: { boCauHash: 'other-version' }, kq: [{ ...json.kq[0], boCauHash: 'other-version' }] }))}}])`);
  assert.equal(await evaluate('__aiThu.LUU.kq.length'), 3);
  assert.ok(await evaluate('testRoot.getElementById("body").scrollWidth <= testRoot.getElementById("body").clientWidth + 1'));
  assert.ok(await evaluate('testRoot.querySelector("table").scrollWidth > testRoot.querySelector("table").clientWidth'));

  const screenshot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(root, 'browser-pilot.png'), Buffer.from(screenshot.data, 'base64'));
  const result = { environment: 'local Chrome fixture; no real AI', checkedAt: new Date().toISOString(), checks: ['original small white panel, responsive fit and collapse/restore', 'compact fields and independent table scrolling', 'set import/switch', 'source match/change/history', 'three-turn capture', 'stop/reload/resume', 'question-only sending', 'human review', 'HTML/JSON export', 'merge versions'], passed: true };
  writeFileSync(join(root, 'browser-pilot-result.json'), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result, null, 2));
} finally {
  if (socket) socket.close();
  browser.kill();
  await new Promise(resolve => { if (browser.exitCode !== null || browser.signalCode !== null) resolve(); else browser.once('exit', resolve); });
  server.close();
  rmSync(profile, { recursive: true, force: true });
}
