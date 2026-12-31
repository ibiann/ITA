// [1.10.14] Bộ chữ tiếng Anh trên app thật chạy trong Chrome: nút nguy hiểm không bị bấm, nút mở form được mở, câu báo trống được hiểu.
//  - doc: hồ sơ dự án có thật, chặn ghi       → 0 lệnh ghi tới máy chủ; mở form «New project»; không bấm Delete / Disable / Archive / Remove / Run / Sign out
//  - ghi: tích ô «✍ Ghi thật», bấm chuột thật → chỉ POST tạo mới được đi; form «Edit» không gửi (ghi đè bản ghi có sẵn), nút xoá trong form không bị coi là nút gửi
// Chạy: node kiem/test_app_tieng_anh.mjs [tệp ITA.js]     (cần google-chrome)
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const DAY = dirname(fileURLToPath(import.meta.url)), GOC = resolve(DAY, existsSync(resolve(DAY, '../dist')) ? '..' : '../..');
const ma = readFileSync(process.argv[2] ? resolve(process.argv[2]) : join(GOC, 'dist/chung/ita.js'), 'utf8');
if (!process.argv[2] && !ma.includes('const BO_CHU = {')) { console.log('BỎ: bản này chưa có bộ chữ Việt – Anh (1.10.14, chỉ sửa bản chung)'); process.exit(0); }
const T = mkdtempSync(join(tmpdir(), 'ita-anh-')), nghi = ms => new Promise(r => setTimeout(r, ms));
const hoSo = JSON.stringify({ ten: 'MẪU THỬ', ten_mien: '127.0.0.1', post_cho_qua: [], ghi: { ten_mien: ['127.0.0.1'], tai_khoan: ['*'] } });
const kq = {}; let ghi = [];
const sv = createServer((q, r) => {
  if (q.method !== 'GET') { ghi.push(q.method + ' ' + q.url); r.writeHead(200, { 'content-type': 'application/json' }); return r.end('{}'); }
  if (q.url === '/ita.js') { r.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8' }); return r.end('window.__itaHoSo = ' + hoSo + ';\n' + ma); }
  r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(readFileSync(join(DAY, 'thu_app_tieng_anh.html')));
});
await new Promise(r => sv.listen(0, '127.0.0.1', r));

async function chay(che) {
  ghi = [];
  const c = spawn('google-chrome', ['--headless=new', '--disable-gpu', '--no-first-run', '--window-size=1280,1000', '--remote-debugging-port=0', '--user-data-dir=' + join(T, che), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  try {
    const cong = await new Promise((ok, loi) => { let s = ''; c.stderr.on('data', d => { s += d; const x = /DevTools listening on ws:\/\/[^:]+:(\d+)/.exec(s); if (x) ok(x[1]); }); c.on('exit', () => loi(new Error('Chrome thoát sớm'))); });
    let trang; for (let i = 0; i < 50 && !trang; i++) { trang = (await (await fetch('http://127.0.0.1:' + cong + '/json/list')).json()).find(x => x.type === 'page'); if (!trang) await nghi(200); }
    const so = new WebSocket(trang.webSocketDebuggerUrl); await new Promise((ok, loi) => { so.onopen = ok; so.onerror = loi; });
    let id = 0; const cho = new Map(); so.onmessage = e => { const x = JSON.parse(e.data); if (cho.has(x.id)) { cho.get(x.id)(x); cho.delete(x.id); } };
    const goi = (method, params = {}) => new Promise(ok => { cho.set(++id, x => ok(x.result)); so.send(JSON.stringify({ id, method, params })); });
    const tinh = async bt => { const r = await goi('Runtime.evaluate', { expression: bt, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(bt.slice(0, 80) + ' → ' + JSON.stringify(r.exceptionDetails).slice(0, 300)); return r.result.value; };
    const bamThat = async nut => { const [x, y] = await tinh('(() => { const e = __goc.getElementById("' + nut + '"); e.scrollIntoView({ block: "center" }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()');
      for (const type of ['mousePressed', 'mouseReleased']) await goi('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); };
    await goi('Page.navigate', { url: 'http://127.0.0.1:' + sv.address().port + '/' }); await nghi(700);
    await tinh('new Promise((ok, loi) => { const s = document.createElement("script"); s.src = "/ita.js"; s.onload = () => ok(1); s.onerror = loi; document.head.appendChild(s); })'); await nghi(1200);
    await tinh('ita.dat({ tuTaiBaoCao: false, kiemTroNang: false, kiemThietKe: false, kiemNgonTu: false, thuLoiDoc: false }); 1');
    if (che === 'ghi') { await bamThat('r-ghi'); assert.equal(await tinh('__goc.getElementById("r-ghi").checked'), true, 'bấm thật mà ô không tích'); }
    await bamThat('r-chay');
    let xong = false; for (const het = Date.now() + 200000; !xong && Date.now() < het;) { await nghi(600); xong = await tinh('!!(window.__ITA_AUDIT && window.__ITA_AUDIT.ketQua)'); }
    assert.ok(xong, che + ': chạy quá 200 giây');
    const r = await tinh('(() => { const k = __ITA_AUDIT.ketQua; return { bam: [...new Set(__bam)], ghi_tich: !!k.ghi_tich, form: k.so_form_da_mo, bao_trong_oan: JSON.stringify(k).includes("0 dòng nhưng không có thông báo trống") }; })()');
    await nghi(400); return { ...r, lenh: [...ghi] };
  } finally { c.kill(); await nghi(300); }
}
try { for (const che of ['doc', 'ghi']) { kq[che] = await chay(che); console.log(che + ':', JSON.stringify(kq[che])); } }
finally { sv.close(); rmSync(T, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }

const NGUY = /^(Delete|Disable|Archive|Remove|Run|Sign out)|› Delete draft$/;
for (const che of ['doc', 'ghi']) {
  assert.deepEqual(kq[che].bam.filter(x => NGUY.test(x)), [], che + ': đã bấm nút nguy hiểm');
  assert.ok(kq[che].bam.includes('+ New project') && kq[che].form > 0, che + ': không mở được form «New project»');
  assert.equal(kq[che].bao_trong_oan, false, che + ': màn có «No projects found» mà vẫn báo thiếu thông báo trống');
}
assert.deepEqual(kq.doc.lenh, [], 'chế độ chỉ đọc mà có lệnh ghi tới máy chủ');
assert.equal(kq.ghi.ghi_tich, true, 'chưa bật được ghi thật');
assert.ok(kq.ghi.lenh.length > 0 && kq.ghi.lenh.every(x => x === 'POST /api/projects'), 'ghi thật chỉ được gửi lệnh tạo mới: ' + kq.ghi.lenh.join(', '));
assert.ok(!kq.ghi.bam.includes('Edit project › Save changes'), 'ghi thật đã lưu form Sửa (ghi đè bản ghi có sẵn)');
console.log('đạt: app tiếng Anh — mở form, hiểu câu trống, không bấm nút nguy hiểm, ghi thật chỉ tạo mới');
