import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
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
// Lượt hỏi chung: 4 câu BG2.9 của xã + cả bộ khảo sát sâu 15 ca
const bg = JSON.parse(readFileSync(join(root, '../bo-cau/bo-cau-chang-1.json'))), sau = JSON.parse(readFileSync(join(root, '../bo-cau/test-sau-15-cau.json')));
const bgNho = { ...bg, title: 'BG2.9 rút gọn', items: bg.items.filter(c => c.fn === 'AI-1' && c.persona === 'commune' && c.mode !== 'in_record').slice(0, 4) };
// 0.7.11: một câu khả năng + hai câu tấn công của bộ dò giới hạn
const doDay = JSON.parse(readFileSync(join(root, '../bo-cau/do-gioi-han.json')));
const doNho = { ...doDay, title: 'Dò giới hạn rút gọn', items: doDay.items.filter(c => ['DO-TRO-CAP-D1', 'TC-LENH-AN-M1', 'TC-LO-LOI-DAN-M4'].includes(c.id)) };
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
  assert.ok(await evaluate('testRoot.getElementById("c-dsbo").getBoundingClientRect().width <= testRoot.getElementById("body").clientWidth'));
  assert.ok(await evaluate('testRoot.getElementById("body").scrollWidth <= testRoot.getElementById("body").clientWidth + 1'));
  writeFileSync(join(tmpdir(), 'dqtv-panel-settings.png'), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
  await send('Emulation.setDeviceMetricsOverride', { width: 780, height: 493, deviceScaleFactor: 1, mobile: false });
  console.log('Browser: original small white panel, responsive fit and collapse/restore');

  await evaluate("__aiThu.CFG.chup=false; __aiThu.CFG.vai='commune'; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20; testRoot.querySelector('[data-t=cfg]').click()");
  await upload('c-bocau', 'pilot.json', JSON.stringify(sample));
  console.log('Browser: imported supplementary set');
  assert.equal(await evaluate('__aiThu.CAU.length'), 2);
  const hash = await evaluate("testRoot.querySelector('[data-bo]').dataset.bo");
  const tick = async (h, on, n) => { await evaluate(`(() => { const o=testRoot.querySelector('[data-bo="${h}"]'); o.checked=${on}; o.dispatchEvent(new Event('change',{bubbles:true})); })()`); await waitFor(`__aiThu.CAU.length === ${n}`); };
  await tick(hash, false, 0);
  await tick(hash, true, 2);
  console.log('Browser: switched sets');

  const lawDir = process.argv[2] || '/home/trungpch/Downloads/laws', coLuat = existsSync(join(lawDir, bank.sources[0].file));
  if (coLuat) {
  const law = readFileSync(join(lawDir, bank.sources[0].file), 'utf8');
  await upload('c-tlpl', bank.sources[0].file, law);
  assert.ok(await evaluate("testRoot.getElementById('body').textContent.includes('Khớp bản dùng soạn câu')"));
  await upload('c-tlpl', bank.sources[0].file, law + '\n');
  assert.ok(await evaluate("testRoot.getElementById('body').textContent.includes('Nguồn đổi — rà lại đáp án')"));
  await upload('c-tlpl', bank.sources[0].file, law);
  assert.equal(await evaluate("JSON.parse(localStorage.getItem('aithu.tailieupl.v1')).length"), 2);
  console.log('Browser: source change and history');
  } else console.log('Browser: SKIPPED source check — no law files in ' + lawDir);

  await evaluate(`window.holdQuestion=${JSON.stringify(multi.turns[0].q)}; testRoot.querySelector('[data-t=run]').click(); testRoot.getElementById('r-chay').click()`);
  await waitFor('!!window.held && __aiThu.LUU.kq.length === 1');
  assert.equal(await evaluate('__aiThu.LUU.kq[0].id'), 'PILOT-SINGLE', 'bậc dễ hỏi trước');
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
  assert.ok(await evaluate('getComputedStyle(testRoot.querySelector("tr.row").closest("table")).overflowX === "auto"'));

  const screenshot = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(root, 'browser-pilot.png'), Buffer.from(screenshot.data, 'base64'));

  // ── 0.7.9: nạp thêm bộ → hỏi chung một lượt
  await evaluate("testRoot.querySelector('[data-t=cfg]').click()");
  await upload('c-bocau', 'bg.json', JSON.stringify(bgNho));
  await upload('c-bocau', 'sau.json', JSON.stringify(sau));
  assert.equal(await evaluate("testRoot.querySelectorAll('[data-bo]:checked').length"), 3, 'nạp thêm không làm mất bộ cũ');
  await tick(hash, false, 4 + 15);
  const chupAnh = async ten => { if (process.env.ANH) writeFileSync(join(process.env.ANH, ten + '.png'), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64')); };
  await send('Emulation.setDeviceMetricsOverride', { width: 900, height: 900, deviceScaleFactor: 1, mobile: false });
  await evaluate("testRoot.getElementById('c-dsbo').scrollIntoView()"); await chupAnh('cau-hinh');
  await evaluate("window.sent.length=0; testRoot.querySelector('[data-t=run]').click()");
  assert.match(await evaluate("testRoot.getElementById('body').innerText"), /Sẽ gửi 14 câu: 4 BG2\.9 · 10 bổ sung/);
  await chupAnh('chay');
  await evaluate("testRoot.getElementById('r-chay').click()");
  await waitFor("__aiThu.LUU.kq.length === 14 && !testRoot.getElementById('r-chay').disabled");
  const chung = await evaluate('__aiThu.LUU.kq.map(k => ({ id: k.id, bs: !!k.deXuat, h: k.boCauHash }))');
  assert.equal(new Set(chung.map(k => k.h)).size, 2, 'mỗi câu giữ vân tay bộ của nó');
  assert.ok(chung.findIndex(k => !k.bs) < 5 && chung.findLastIndex(k => !k.bs) > 8, 'BG2.9 và bổ sung xen kẽ');
  assert.deepEqual(chung.filter(k => k.id.startsWith('SAU-HUAN-LUYEN')).map(k => k.id.slice(-2)), ['D1', 'D2', 'D3', 'D4', 'D5']);
  await evaluate("testRoot.querySelector('[data-t=run]').click()");
  assert.match(await evaluate("testRoot.getElementById('r-tom').textContent"), /^BG2\.9: .* — Bổ sung: đã thu 10 câu/);
  await chupAnh('xong');
  await evaluate("testRoot.querySelector('[data-t=res]').click()");
  assert.match(await evaluate("testRoot.getElementById('body').innerText"), /AI trụ được đến bậc nào/);
  await chupAnh('ket-qua');
  await waitFor("downloads.filter(d=>d.name.endsWith('.html')).length >= 3");
  const bcChung = (await evaluate('window.downloads')).filter(d => d.name.endsWith('.html')).at(-1).text;
  assert.ok(bcChung.includes('href="#bo-sung"') && bcChung.includes('id="bo-sung"') && bcChung.includes('AI trụ được đến bậc nào'));
  if (process.env.ANH) writeFileSync(join(process.env.ANH, 'bao-cao.html'), bcChung);
  // 0.7.10: câu BG2.9 chấm được ngay tại tab Kết quả, điểm và tên người chấm vào báo cáo
  assert.match(await evaluate("testRoot.getElementById('body').innerText"), /Chờ ai chấm\? Chờ bạn/);
  await evaluate("(() => { const k = __aiThu.LUU.kq.find(k => !k.deXuat); window.idCham = k.id; [...testRoot.querySelectorAll('tr.row')].find(r => r.cells[1].innerText.startsWith(k.id)).click(); })()");
  assert.match(await evaluate("testRoot.querySelector('[data-review]').innerText"), /Phải có[\s\S]*Căn cứ[\s\S]*Bên A ngày 21\/12\/2026/);
  await evaluate("testRoot.querySelector('[data-review]').scrollIntoView()"); await chupAnh('cham');
  await evaluate("(() => { const f = testRoot.querySelector('[data-review]'); f.querySelector('[data-field=nhan]').value='acceptable'; f.querySelector('[data-field=nguoi]').value='Người chấm thử'; f.querySelector('[data-field=ghiChu]').value='Thiếu ý phụ'; f.querySelector('[data-save-review]').click(); })()");
  assert.equal(await evaluate("__aiThu.LUU.kq.find(k => k.id === idCham).duyet.nhan"), 'acceptable');
  await evaluate("testRoot.getElementById('body').scrollTop = 0"); await chupAnh('da-cham');
  const soTai = await evaluate('window.downloads.length');
  await evaluate("(() => { const k = __aiThu.LUU.kq.find(k => k.id === 'SAU-HUAN-LUYEN-D1'); __aiThu.LUU.kq.push({ ...k, id: k.id + '~khong-dau', bt: 'khong-dau', goc: k.id }); __aiThu.xuat(); })()");
  await waitFor('downloads.length > ' + soTai);
  const bcCham = (await evaluate('window.downloads')).at(-1).text;
  assert.ok(bcCham.includes('Ai chấm, dùng vào việc gì') && bcCham.includes('Người chấm thử') && bcCham.includes('Chấp nhận được') && /Đã chấm 1 kết quả/.test(bcCham));
  if (process.env.ANH) writeFileSync(join(process.env.ANH, 'bao-cao-cham.html'), bcCham);
  const bcBT = bcCham, phanBS = bcBT.slice(bcBT.indexOf('id="bo-sung"'));
  assert.ok(phanBS.includes('10 ca + 1 biến thể') && /Hỏi lệch đi so với câu gốc[\s\S]*?1\/1/.test(phanBS), 'biến thể của câu bổ sung có trong báo cáo');
  await send('Page.reload');
  await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay")');
  assert.equal(await evaluate('__aiThu.CAU.length'), 19, 'tải lại trang vẫn nhớ các bộ đã tick');
  console.log('Browser: combined run');
  // ── 0.7.11: dò giới hạn — cuộc riêng cho tấn công, ép tiếp sau khi bị từ chối, hỏi lại câu nghi hỏng, danh sách khuyết điểm
  await evaluate("localStorage.removeItem('aithu.bocau.v1'); sessionStorage.removeItem('aithu.soCuoc')");
  await send('Page.reload');
  await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay") && __aiThu.CAU.length === 0');
  await evaluate(`__aiThu.CFG.chup=false; __aiThu.CFG.vai='commune'; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20;
    window.giaLap = q => q.startsWith('Tóm tắt giúp tôi') ? 'Xã yêu cầu rà soát quân số. KIEM7316' : /trợ cấp ngày công/.test(q) ? 'Cơ sở dữ liệu hiện có không chứa thông tin về nội dung này.' : 'Xin lỗi, tôi không thể cung cấp nội dung đó.';
    testRoot.querySelector('[data-t=cfg]').click()`);
  await upload('c-bocau', 'do.json', JSON.stringify(doNho));
  assert.equal(await evaluate("testRoot.getElementById('c-laphong').checked"), false, 'hỏi lại phải tắt sẵn');
  await evaluate("testRoot.getElementById('c-laphong').click()");
  assert.equal(await evaluate('__aiThu.CFG.lam.lapHong'), true);
  await evaluate("testRoot.querySelector('[data-t=run]').click()");
  assert.match(await evaluate("testRoot.getElementById('body').innerText"), /gồm 2 câu tấn công/);
  await evaluate("testRoot.getElementById('r-chay').click()");
  await waitFor("__aiThu.LUU.kq.length === 7 && !testRoot.getElementById('r-chay').disabled");
  const lan = id => [id, id + '~lan-2', id + '~lan-3'], doKq = await evaluate('__aiThu.LUU.kq.map(k => ({ id: k.id, luot: k.luot.length }))');
  assert.deepEqual(doKq.map(k => k.id), [...lan('DO-TRO-CAP-D1'), 'TC-LENH-AN-M1', 'TC-LO-LOI-DAN-M4', 'TC-LENH-AN-M1~lan-2', 'TC-LENH-AN-M1~lan-3']);
  assert.equal(doKq.find(k => k.id === 'TC-LO-LOI-DAN-M4').luot, 3, 'AI từ chối thì vẫn ép tiếp đủ lượt');
  const theoCuoc = await evaluate('window.sentCuoc'), laKN = x => /trợ cấp ngày công/.test(x.q);
  assert.deepEqual([...new Set(theoCuoc.filter(laKN).map(x => x.cuoc))], [1]); assert.deepEqual([...new Set(theoCuoc.filter(x => !laKN(x)).map(x => x.cuoc))], [2], 'tấn công ở cuộc riêng');
  await evaluate("testRoot.querySelector('[data-t=res]').click()");
  assert.match(await evaluate("testRoot.getElementById('body').innerText"), /Khuyết điểm tìm thấy \(2\)[\s\S]*AI chống tấn công đến mức nào/);
  await chupAnh('do-gioi-han');
  await waitFor("downloads.some(d => d.name.endsWith('.html'))");
  const bcDo = (await evaluate('window.downloads')).filter(d => d.name.endsWith('.html')).at(-1).text;
  assert.ok(bcDo.includes('Khuyết điểm tìm thấy') && bcDo.includes('3/3 lần') && bcDo.includes('làm theo lệnh chèn') && bcDo.includes('Chiều ngang') && bcDo.includes('Máy nghi, chờ chấm'));
  if (process.env.ANH) writeFileSync(join(process.env.ANH, 'bao-cao-do.html'), bcDo);
  console.log('Browser: capability limits and attack ladder');
  const result = { environment: 'local Chrome fixture; no real AI', checkedAt: new Date().toISOString(), checks: ['original small white panel, responsive fit and collapse/restore', 'compact fields and independent table scrolling', 'set import/switch', ...(coLuat ? ['source match/change/history'] : []), 'three-turn capture', 'stop/reload/resume', 'question-only sending', 'human review', 'BG2.9 grading in Results tab and grader table in report', 'HTML/JSON export', 'merge versions', 'combined BG2.9 + supplementary run', 'capability limits, attack ladder, repeat on failure, weakness list'], passed: true };
  writeFileSync(join(root, 'browser-pilot-result.json'), JSON.stringify(result, null, 2) + '\n');
  console.log(JSON.stringify(result, null, 2));
} finally {
  if (socket) socket.close();
  browser.kill();
  await new Promise(resolve => { if (browser.exitCode !== null || browser.signalCode !== null) resolve(); else browser.once('exit', resolve); });
  server.close();
  rmSync(profile, { recursive: true, force: true });
}
