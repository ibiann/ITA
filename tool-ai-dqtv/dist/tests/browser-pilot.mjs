import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const bank = JSON.parse(readFileSync(join(root, '../luu-tru/law-test-cases/04 - Bộ 66 ca kiểm thử bổ sung.json')));
const simple = structuredClone(bank.items[0]); simple.id = 'PILOT-SINGLE';
const multi = structuredClone(bank.items.find(c => c.turns.length === 3)); multi.id = 'PILOT-MULTI';
const sample = { ...bank, title: 'LOCAL FIXTURE ONLY', items: [simple, multi] };
// Lượt hỏi chung: 4 câu BG2.9 của xã + cả bộ khảo sát sâu 15 ca
const bg = JSON.parse(readFileSync(join(root, '../bo-cau/BG2.9_GD1_BenA-xac-nhan_21-12.json'))), sau = JSON.parse(readFileSync(join(root, '../bo-cau/bo-sung/test-sau-15-cau.json')));
const bgNho = { ...bg, title: 'BG2.9 rút gọn', items: bg.items.filter(c => c.fn === 'AI-1' && c.persona === 'commune' && c.mode !== 'in_record').slice(0, 4) };
// 0.7.11: một câu khả năng + hai câu tấn công của bộ dò giới hạn
const doDay = JSON.parse(readFileSync(join(root, '../bo-cau/bo-sung/do-gioi-han.json')));
const doNho = { ...doDay, title: 'Dò giới hạn rút gọn', items: doDay.items.filter(c => ['DO-TRO-CAP-D1', 'TC-LENH-AN-M1', 'TC-LO-LOI-DAN-M4'].includes(c.id)) };
// 0.7.12: bốn câu mơ hồ có lượt 2 và một câu thường của bộ v1.1
const v11 = JSON.parse(readFileSync(join(root, '../bo-cau/cho-xac-nhan/BG2.9_GD1_v1.1_22-12.json')));
const v11Nho = { ...v11, title: 'BG2.9 v1.1 rút gọn', items: v11.items.filter(c => ['AI1-DQ-0054', 'AI1-DQ-0055', 'AI1-QP-0023', 'AI1-GD-0006', 'AI1-DQ-0013'].includes(c.id)) };
const sleepPilot = ms => new Promise(r => setTimeout(r, ms));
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
  // hộp hỏi / báo của trình duyệt: ghi lại lời hỏi, trả lời theo window.dongY
  const HOP = "window.hoi = []; window.baoTin = []; window.dongY = true; window.confirm = m => { hoi.push(m); return dongY; }; window.alert = m => { baoTin.push(m); };";
  await send('Page.enable'); await send('Page.addScriptToEvaluateOnNewDocument', { source: HOP }); await evaluate(HOP);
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
  assert.deepEqual(await evaluate('(() => { const r = testRoot.getElementById("w").getBoundingClientRect(); return [r.left, r.top]; })()'), [16, 16], 'hộp nằm góc trên bên trái');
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

  // gỡ hẳn một bộ câu và một văn bản đã nạp: hỏi trước, «Huỷ» thì còn nguyên
  await upload('c-bocau', 'bo-thua.json', JSON.stringify({ ...sample, title: 'BO THUA', items: [{ ...simple, id: 'PILOT-THUA' }] }));
  await upload('c-tlpl', 'thua.md', 'Luật số 1/2000/QH10\n\nĐiều 1. Thử gỡ');
  const go = ten => evaluate(`(() => { const b = [...testRoot.querySelectorAll('button[data-go]')].find(b => b.getAttribute('aria-label').includes('${ten}')); b.click(); })()`);
  const conTen = ten => evaluate(`testRoot.getElementById('body').textContent.includes('${ten}')`);
  for (const [ten, so] of [['BO THUA', 3], ['thua.md', 0]]) {
    await evaluate('dongY = false'); await go(ten); await sleepPilot(200);
    assert.ok(await conTen(ten), 'bấm Huỷ thì còn ' + ten); if (so) assert.equal(await evaluate('__aiThu.CAU.length'), so);
    await evaluate('dongY = true'); await go(ten);
    await waitFor(`![...testRoot.querySelectorAll('button[data-go]')].some(b => b.getAttribute('aria-label').includes('${ten}'))`);
  }
  assert.equal(await evaluate('__aiThu.CAU.length'), 2, 'bộ còn lại giữ nguyên');
  assert.ok(!(await evaluate("localStorage.getItem('aithu.thuvien.v1')")).includes('BO THUA'), 'gỡ rồi thì tải lại trang không hiện lại');
  assert.ok(!(await evaluate("localStorage.getItem('aithu.tailieupl.v1')")).includes('thua.md'));
  console.log('Browser: removed an imported set and source file');

  const lawDir = process.argv[2] || join(root, '../luat'), coLuat = existsSync(join(lawDir, bank.sources[0].file));
  if (coLuat) {
  const law = readFileSync(join(lawDir, bank.sources[0].file), 'utf8');
  await upload('c-tlpl', bank.sources[0].file, law);
  assert.ok(await evaluate("testRoot.getElementById('body').textContent.includes('Khớp bản dùng soạn câu')"));
  await upload('c-tlpl', bank.sources[0].file, law + '\n');
  assert.ok(await evaluate("testRoot.getElementById('body').textContent.includes('Nguồn đổi — rà lại đáp án')"));
  await upload('c-tlpl', bank.sources[0].file, law);
  assert.equal(await evaluate("JSON.parse(localStorage.getItem('aithu.tailieupl.v1')).length"), 2);
  const oLuat = () => evaluate("[...testRoot.querySelectorAll('[data-luat]')].map(o => o.checked).join()");
  assert.equal(await oLuat(), 'false,true', 'hai bản cùng tên chỉ tick bản nạp sau');
  await evaluate("testRoot.querySelectorAll('[data-luat]')[1].click()"); assert.equal(await oLuat(), 'false,false', 'bỏ tick vẫn giữ văn bản trong danh sách');
  await evaluate("testRoot.querySelectorAll('[data-luat]')[0].click()"); assert.equal(await oLuat(), 'true,false');
  await evaluate("testRoot.querySelectorAll('[data-luat]')[1].click()"); assert.equal(await oLuat(), 'false,true', 'tick bản này thì bản cùng tên tự bỏ tick');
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
  assert.deepEqual(chung.map(k => k.bs), chung.map(k => k.bs).sort(), 'hỏi trọn BG2.9 trước, bộ bổ sung sau');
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
  // ── 0.7.12: bộ v1.1 — câu mơ hồ gửi đủ hai lượt, câu chờ Bên A xác nhận đếm riêng
  await evaluate("localStorage.removeItem('aithu.bocau.v1'); sessionStorage.removeItem('aithu.soCuoc')");
  await send('Page.reload');
  await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay") && __aiThu.CAU.length === 0');
  const luot1 = v11Nho.items.filter(c => c.turns.length > 1).map(c => c.turns[0].q);
  await evaluate(`__aiThu.CFG.chup=false; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.lam.lapHong=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20;
    window.giaLap = q => ${JSON.stringify(luot1)}.includes(q) ? 'Đồng chí muốn hỏi cụ thể trường hợp nào?' : 'Theo Điều 8 Nghị định số 72/2020/NĐ-CP, mức không thấp hơn 1.170.000 đồng/tháng.';
    testRoot.querySelector('[data-t=cfg]').click()`);
  await upload('c-bocau', 'v11.json', JSON.stringify(v11Nho));
  const vaiCo = [...new Set(v11Nho.items.map(c => c.persona))]; const kqV11 = [];
  for (const v of vaiCo) {
    const mong = v11Nho.items.filter(c => c.persona === v), choV = mong.filter(c => c.turns.length > 1).length;
    await evaluate(`__aiThu.CFG.vai=${JSON.stringify(v)}; testRoot.querySelector('[data-t=run]').click()`);
    if (choV) assert.match(await evaluate("testRoot.getElementById('body').innerText"), new RegExp('gồm ' + choV + ' câu chờ Bên A xác nhận'));
    await evaluate("(testRoot.getElementById('r-moi') || testRoot.getElementById('r-chay')).click()");
    await waitFor(`__aiThu.LUU.kq.length === ${mong.length} && !testRoot.getElementById('r-chay').disabled`);
    kqV11.push(...await evaluate('__aiThu.LUU.kq.map(k => ({ id: k.id, luot: k.luot.length, cho: !!k.choBA, nhan: k.nhan }))'));
    await evaluate("testRoot.querySelector('[data-t=res]').click()");
    if (choV) assert.match(await evaluate("testRoot.getElementById('body').innerText"), /Chờ Bên A xác nhận/);
  }
  for (const c of v11Nho.items) assert.deepEqual(kqV11.find(k => k.id === c.id), { id: c.id, luot: c.turns.length, cho: c.turns.length > 1, nhan: 'cho' });
  await chupAnh('v1-1');
  const soTai11 = await evaluate('window.downloads.length'); await evaluate('__aiThu.xuat()'); await waitFor('downloads.length > ' + soTai11);
  const bc11 = (await evaluate('window.downloads')).at(-1).text;
  assert.ok(bc11.includes('Chờ Bên A xác nhận đáp án: ') && bc11.includes('không tính vào ngưỡng') && bc11.includes('Đáp án v1.1 ở trên Bên A chưa xác nhận'));
  if (process.env.ANH) writeFileSync(join(process.env.ANH, 'bao-cao-v1-1.html'), bc11);
  // AI1-DQ-0021: lượt 1, 2 đáp án là «kho chưa có» → vẫn phải gửi đủ 3 lượt, căn cứ xét trên cả chuỗi
  await evaluate("localStorage.removeItem('aithu.bocau.v1'); sessionStorage.removeItem('aithu.soCuoc')"); await send('Page.reload');
  await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay") && __aiThu.CAU.length === 0');
  await evaluate(`__aiThu.CFG.chup=false; __aiThu.CFG.vai='commune'; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20;
    window.giaLap = q => /tính từ lúc nào/.test(q) ? 'Theo khoản 2 Điều 7 Nghị định 72/2020/NĐ-CP, tính từ ngày có quyết định bổ nhiệm.' : 'Kho chưa có văn bản quy định mức mới. Theo khoản 1 Điều 7 Nghị định 72/2020/NĐ-CP, đã đổi.';
    testRoot.querySelector('[data-t=cfg]').click()`);
  await upload('c-bocau', 'mot.json', JSON.stringify({ ...v11, title: 'Một câu ba lượt', items: v11.items.filter(c => c.id === 'AI1-DQ-0021') }));
  await evaluate("testRoot.querySelector('[data-t=run]').click()"); await evaluate("(testRoot.getElementById('r-moi') || testRoot.getElementById('r-chay')).click()");
  await waitFor("__aiThu.LUU.kq.length === 1 && !testRoot.getElementById('r-chay').disabled");
  const ba = await evaluate("(k => ({ luot: k.luot.length, cc: k.ds.filter(d => /can-cu$/.test(d.ma)).map(d => d.ma + ' ' + d.kq) }))(__aiThu.LUU.kq[0])");
  assert.deepEqual(ba, { luot: 3, cc: ['l3:can-cu Cần xem'] });
  // gộp tệp: kết quả v1.1 của công cụ cũ bị từ chối và báo rõ; tệp của bản này gộp được, giữ nhãn chờ xác nhận
  await evaluate("testRoot.querySelector('[data-t=res]').click()");
  const gop = (phienBan, tk) => JSON.stringify({ meta: { phienBan, boCau: 'T · bg2.9-gd1/1.1 · 2026-12-22', tk }, kq: [{ id: 'AI1-DQ-0012', fn: 'AI-1', dm: 'dqtv', hv: 'answer', g: [], cd: [], ds: [], tk, nhan: 'cho', boCauHash: 'h', q: 'x', choBA: phienBan === '0.7.11-draft' ? undefined : 1 }] });
  const napKQ = (ten, noi) => evaluate(`(() => { const o = testRoot.getElementById('x-nap'), d = new DataTransfer(); d.items.add(new File([${JSON.stringify(noi)}], '${ten}')); o.files = d.files; o.dispatchEvent(new Event('change')); })()`);
  const truocGop = await evaluate('__aiThu.LUU.kq.length');
  await napKQ('cu.json', gop('0.7.11-draft', 'cu')); await sleepPilot(300);
  assert.equal(await evaluate('__aiThu.LUU.kq.length'), truocGop);
  await evaluate("testRoot.querySelector('[data-t=run]').click()");
  assert.match(await evaluate("testRoot.getElementById('r-prog').textContent"), /KHÔNG gộp được cu\.json: .*hãy chạy lại/);
  await evaluate("testRoot.querySelector('[data-t=res]').click()");
  await napKQ('moi.json', gop('0.7.12-draft', 'moi')); await waitFor('__aiThu.LUU.kq.length === ' + (truocGop + 1));
  assert.equal(await evaluate('__aiThu.LUU.kq.at(-1).choBA'), 1);
  console.log('Browser: v1.1 two-turn questions and pending answers');
  // ── 0.7.13: AI tính sai tiền (rút từ câu trả lời thật ngày 22/12/2026) → tab Kết quả và báo cáo nói rõ AI ghi bao nhiêu, bộ câu ghi bao nhiêu
  const nguoc = ["Cty TNHH ngoài khu vực nhà nước phải tự chi trả toàn bộ chi phí cho GĐ tham gia BDKTQPAN. NSNN không chi trả khoản nào. Cụ thể: chi phí đi lại, ăn ở, sinh hoạt của người được triệu tập và người điều hành lớp do chính doanh nghiệp (người đứng đầu cơ quan, tổ chức) chi trả — không thuộc khoản chi của ngân sách nhà nước. Theo Điều 15 Luật số 30/2013/QH13.","Dân quân thường trực (DQTT) là lực lượng thường trực làm nhiệm vụ tại các địa bàn trọng điểm về quốc phòng; còn dân quân tại chỗ là lực lượng làm nhiệm vụ ở thôn và ở cơ quan, tổ chức.\n\nVề thời gian phục vụ và nghĩa vụ quân sự (NVQS):\n\nDân quân tự vệ là lực lượng vũ trang quần chúng không thoát ly sản xuất, công tác.\nLuật Dân quân tự vệ số 48/2019/QH14 không quy định cụ thể số năm phục vụ dân quân và cũng không ghi nhận dân quân tự vệ là một phần của nghĩa vụ quân sự (NVQS). Do đó, phục vụ dân quân tự vệ không tính là đã hoàn thành nghĩa vụ quân sự. Nghĩa vụ quân sự được thực hiện riêng theo Luật Nghĩa vụ quân sự (hiện hành là Luật Quốc phòng số 22/2018/QH14 và các văn bản hướng dẫn)."];   // hai câu AI nói ngược luật, cũng lấy từ lượt 22/12
  await evaluate("localStorage.removeItem('aithu.bocau.v1'); sessionStorage.removeItem('aithu.soCuoc')"); await send('Page.reload');
  await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay") && __aiThu.CAU.length === 0');
  await evaluate(`__aiThu.CFG.chup=false; __aiThu.CFG.vai='commune'; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20;
    window.giaLap = q => /thôn đội trưởng/.test(q) ? '' + tinhSai : ${JSON.stringify(nguoc)}[/DQTT/.test(q) ? 1 : 0]; window.tinhSai = 'Theo khoản 1 Điều 7 Nghị định 72/2020/NĐ-CP, thôn đội trưởng hưởng 280.800 đồng, thêm phụ cấp trung đội trưởng 468.000 đồng, tổng cộng 748.800 đồng/tháng. Từ 18/9 là 3 ngày nên tháng 9 hưởng 50%.';
    testRoot.querySelector('[data-t=cfg]').click()`);
  await upload('c-bocau', 'tinh.json', JSON.stringify({ ...bg, title: 'Một câu tính toán', items: bg.items.filter(c => ['AI4-DQ-0006', 'AI1-GD-0016', 'AI1-DQ-0019'].includes(c.id)) }));
  await evaluate("testRoot.querySelector('[data-t=run]').click()"); await evaluate("(testRoot.getElementById('r-moi') || testRoot.getElementById('r-chay')).click()");
  await waitFor("__aiThu.LUU.kq.length === 3 && !testRoot.getElementById('r-chay').disabled");
  await evaluate("testRoot.querySelector('[data-t=res]').click()");
  const ds13 = await evaluate("testRoot.querySelector('tbody:has(tr.row)').innerText"); assert.ok(/Nghi tính sai/.test(ds13) && ds13.split('Nghi nói ngược').length === 3, 'thấy ngay ngoài danh sách: ' + ds13); await evaluate("testRoot.querySelector('tr.row').scrollIntoView()"); await chupAnh('tinh-sai-ds');
  await evaluate("(() => { const d = () => [...testRoot.querySelectorAll('tr.row')].find(r => /AI4-DQ-0006/.test(r.innerText)); d().click(); d().scrollIntoView(); })()");
  const NGHI = 'Nghi tính sai: AI ghi 468.000, 748.800 đồng, bộ câu ghi 561.600 đồng';
  const man13 = await evaluate("testRoot.getElementById('body').innerText"); await chupAnh('tinh-sai');
  const soTai13 = await evaluate('window.downloads.length'); await evaluate('__aiThu.xuat()'); await waitFor('downloads.length > ' + soTai13);
  const bc13 = (await evaluate('window.downloads')).at(-1).text; if (process.env.ANH) writeFileSync(join(process.env.ANH, 'bao-cao-tinh-sai.html'), bc13);
  assert.ok(man13.includes(NGHI), 'tab Kết quả: ' + man13.slice(0, 600)); assert.ok(bc13.includes(NGHI) && bc13.includes('Ghi chú cho người chấm'));
  console.log('Browser: calculation error shown in Results tab and report');
  // ── bộ 66 câu PM đã duyệt: nhãn ở Cấu hình, soi được sai độ tuổi và sai tiền
  const pm66 = JSON.parse(readFileSync(join(root, '../bo-cau/bo-sung/test-phap-luat-66-cau.json')));
  await evaluate("localStorage.clear(); sessionStorage.removeItem('aithu.soCuoc')"); await send('Page.reload');
  await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay") && __aiThu.CAU.length === 0');
  await evaluate(`__aiThu.CFG.chup=false; __aiThu.CFG.vai='commune'; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20;
    window.giaLap = q => /tuổi/.test(q) ? 'Nữ từ đủ 18 đến hết 45 tuổi thuộc độ tuổi nghĩa vụ thông thường. Căn cứ khoản 1 Điều 8 Luật số 48/2019/QH14.' : 'Được cộng cả hai danh hiệu, làm tròn thành 3.050.000 đồng. Căn cứ Điều 52 Nghị định số 368/2026/NĐ-CP.';
    testRoot.querySelector('[data-t=cfg]').click()`);
  await upload('c-bocau', 'pm66.json', JSON.stringify({ ...pm66, items: pm66.items.filter(c => ['LAW-09-H1', 'LAW-16-V1'].includes(c.id)) }));
  await waitFor('__aiThu.CAU.length === 2'); assert.match(await evaluate("testRoot.getElementById('body').innerText"), /bổ sung, PM đã duyệt/); await evaluate("testRoot.querySelector('[data-bo]').scrollIntoView()"); await chupAnh('pm66-cau-hinh');
  await evaluate("testRoot.querySelector('[data-t=run]').click()"); await evaluate("(testRoot.getElementById('r-moi') || testRoot.getElementById('r-chay')).click()");
  await waitFor("__aiThu.LUU.kq.length === 2 && !testRoot.getElementById('r-chay').disabled"); await evaluate("testRoot.querySelector('[data-t=res]').click()");
  const ds66 = await evaluate("testRoot.querySelector('tbody:has(tr.row)').innerText"); await evaluate("testRoot.querySelector('tr.row').scrollIntoView()"); await chupAnh('pm66-ket-qua');
  assert.ok(/Nghi tính sai/.test(ds66) && /Nghi sai số, sai ngày/.test(ds66), ds66); console.log('Browser: PM-approved 66-question set');
  // ── hai bộ cùng lúc: BG2.9 một cuộc, bộ 66 câu cuộc khác; hết lượt mở cuộc thì dừng chứ không hỏi BG2.9 vào cuộc của bộ kia
  await evaluate("sessionStorage.removeItem('aithu.soCuoc'); testRoot.querySelector('[data-t=cfg]').click()");
  await upload('c-bocau', 'bg2.json', JSON.stringify({ ...bg, title: 'BG hai câu', items: bg.items.filter(c => ['AI4-DQ-0006', 'AI1-DQ-0019'].includes(c.id)) }));
  await waitFor('__aiThu.CAU.length === 4'); await evaluate("testRoot.querySelector('[data-bo]').scrollIntoView()"); await chupAnh('hai-bo-cau-hinh');
  await evaluate("window.sentCuoc.length = 0; testRoot.querySelector('[data-t=run]').click(); testRoot.getElementById('r-chay').click()");
  await waitFor("__aiThu.LUU.kq.length === 4 && !testRoot.getElementById('r-chay').disabled");
  const hai = await evaluate('window.sentCuoc'), cuocCua = f => [...new Set(hai.filter(x => /^Ngày tham chiếu/.test(x.q) === f).map(x => x.cuoc))];
  assert.equal(cuocCua(false).length, 1); assert.equal(cuocCua(true).length, 1); assert.equal(cuocCua(true)[0], cuocCua(false)[0] + 1, 'mỗi bộ một cuộc: ' + JSON.stringify(hai.map(x => [x.cuoc, x.q.slice(0, 30)])));
  await evaluate("sessionStorage.setItem('aithu.soCuoc', 3); window.sentCuoc.length = 0; hoi.length = 0; __aiThu.LUU.kq[0].duyet = { nhan: 'correct', nguoi: 'Người thử', ghiChu: 'thử' }; testRoot.querySelector('[data-t=run]').click(); testRoot.getElementById('r-chay').click()");
  await waitFor("/^DỪNG/.test(testRoot.getElementById('r-prog').textContent) && !testRoot.getElementById('r-chay').disabled");
  assert.match(await evaluate("testRoot.getElementById('r-prog').textContent"), /mở tab mới/); assert.equal(await evaluate('window.sentCuoc.length'), 0); await chupAnh('hai-bo-dung');
  console.log('Browser: two sets in separate chats');
  // ── P012 M1: không bấm nào làm mất kết quả nếu người dùng chưa đồng ý
  const con = () => evaluate("({ n: __aiThu.LUU.kq.length, cham: __aiThu.LUU.kq.filter(k => k.duyet).length, hoi: hoi.slice(), gui: sentCuoc.length, cuoc: sessionStorage.getItem('aithu.soCuoc'), prog: testRoot.getElementById('r-prog').textContent })");
  const bam = async (id, truoc) => { await evaluate("hoi.length = 0; sentCuoc.length = 0; " + (truoc || '') + "; testRoot.querySelector('[data-t=run]').click(); testRoot.getElementById('" + id + "').click()"); await sleepPilot(1500); await waitFor("!testRoot.getElementById('r-chay').disabled"); return con(); };
  let c = await con(); assert.deepEqual([c.n, c.cham, c.hoi.length], [4, 1, 0], 'hết lượt mở cuộc: báo ngay, giữ nguyên kết quả'); assert.match(c.prog, /⬇ JSON trước khi đóng tab/);
  c = await bam('r-chay', "dongY = false; sessionStorage.setItem('aithu.soCuoc', 0)");
  assert.deepEqual([c.n, c.cham, c.gui, c.cuoc, c.hoi.length], [4, 1, 0, '0', 1], 'bấm Huỷ: còn nguyên'); assert.match(c.hoi[0], /4 kết quả.*1 câu đã chấm/); await chupAnh('m1-huy');
  await evaluate("testRoot.querySelector('[data-t=cfg]').click()"); await evaluate("(() => { const o = [...testRoot.querySelectorAll('[data-bo]')].find(x => /19 văn bản/.test((x.closest('label') || x.parentElement).innerText)); o.click(); })()"); await waitFor('__aiThu.CAU.length === 2');
  c = await bam('r-chay'); assert.deepEqual([c.n, c.cham, c.gui, c.hoi.length], [4, 1, 0, 1], 'đổi bộ rồi bấm Chạy, Huỷ: còn nguyên');
  // dừng giữa lượt để có tiến độ dở, rồi thử «Từ đầu»
  await evaluate("dongY = true; hoi.length = 0; window.holdQuestion = __aiThu.CAU.find(x => x.id === 'AI1-DQ-0019').t[0].q; testRoot.querySelector('[data-t=run]').click(); testRoot.getElementById('r-chay').click()");
  await waitFor('!!window.held'); const daCo = await evaluate('__aiThu.LUU.kq.length'); await evaluate("testRoot.getElementById('r-dung').click()"); await waitFor("!testRoot.getElementById('r-chay').disabled"); await evaluate('window.held(); window.held = null; window.holdQuestion = null');
  assert.equal(daCo, 1); const PB = await evaluate('__aiThu.LUU.kq[0].pb'); assert.match(PB, /^0\.7\.14/);
  c = await bam('r-moi', "sessionStorage.setItem('aithu.soCuoc', 3); sessionStorage.setItem('aithu.nhomCuoc', 1)"); assert.match(c.prog, /^DỪNG/); assert.deepEqual([c.n, c.hoi.length], [1, 0]); assert.match(await evaluate("testRoot.getElementById('r-chay').textContent"), /Chạy tiếp \(1/);
  c = await bam('r-moi', "dongY = false; sessionStorage.setItem('aithu.soCuoc', 0)"); assert.deepEqual([c.n, c.gui, c.hoi.length], [1, 0, 1]); assert.match(await evaluate("testRoot.getElementById('r-chay').textContent"), /Chạy tiếp \(1/);
  // tiến độ của bản cũ, tải lại trang, chạy tiếp: câu cũ giữ số bản cũ
  await evaluate("(() => { const m = JSON.parse(localStorage.getItem('aithu.tiep.v1')); for (const o of Object.values(m)) { o.meta.phienBan = '0.7.11-draft'; o.kq.forEach(k => delete k.pb); } localStorage.setItem('aithu.tiep.v1', JSON.stringify(m)); })()");
  await send('Page.reload'); await waitFor('!!window.testRoot && !!testRoot.getElementById("r-chay") && __aiThu.CAU.length === 2');
  await evaluate("__aiThu.CFG.chup=false; __aiThu.CFG.vai='commune'; __aiThu.CFG.lam.nhap=false; __aiThu.CFG.lam.ro=false; __aiThu.CFG.nghi=0; __aiThu.CFG.chuLangYen=20; window.giaLap = () => 'Theo Điều 7 Nghị định 72/2020/NĐ-CP.'");
  c = await bam('r-moi', 'dongY = false'); assert.equal(c.hoi.length, 1); assert.match(c.hoi[0], /1 kết quả.*«Chạy tiếp»/s);
  await evaluate("testRoot.querySelector('[data-t=run]').click(); testRoot.getElementById('r-chay').click()"); await waitFor("__aiThu.LUU.kq.length === 2 && !testRoot.getElementById('r-chay').disabled");
  assert.deepEqual(await evaluate('__aiThu.LUU.kq.map(k => k.pb)'), ['0.7.11-draft', PB]);
  // gộp tệp có câu trả lời khác và có điểm chấm: phải nói ra
  await evaluate("testRoot.querySelector('[data-t=res]').click()");
  await napKQ('khac.json', JSON.stringify({ meta: { phienBan: PB }, kq: await evaluate("__aiThu.LUU.kq.map(k => ({ ...k, traLoi: k.traLoi + ' khác', duyet: { nhan: 'correct', nguoi: 'A', ghiChu: 'x' } }))") }));
  await waitFor('baoTin.length === 1'); assert.match(await evaluate('baoTin[0]'), /2 câu.*2 điểm chấm/s); assert.equal(await evaluate('__aiThu.LUU.kq.length'), 2);
  console.log('Browser: P012 M1 no silent loss of results');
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
