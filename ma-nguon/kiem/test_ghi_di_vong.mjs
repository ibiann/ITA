// [1.10.15] Lệnh ghi đi vòng bộ chặn: đang chạy chỉ đọc thì không lệnh ghi nào tới máy chủ, kể cả khi app không gọi qua fetch / XHR mà ITA đã thay.
//  - fetch gốc app giữ từ trước khi dán ITA (gọi bằng địa chỉ, bằng Request mới tạo, bằng Request gốc giữ sẵn)
//  - khung nhúng cùng tên miền: fetch, fetch gốc giữ sẵn, XHR, sendBeacon, form.submit()
//  - form: nút có formmethod=post, form POST trong shadow DOM
//  - cửa «Ghi thật — theo vai» đang mở, trang có mã bước / mã hồ sơ trên đường dẫn: lệnh không rõ địa chỉ vẫn bị chặn, lệnh đúng bước vẫn đi
// Không chặn oan: GET bằng fetch gốc, POST khai ở post_cho_qua (app đã bọc fetch từ trước khi dán ITA, kiểu zone.js). Chạy xong thì trả trang về như cũ.
// Chạy: node kiem/test_ghi_di_vong.mjs [tệp ITA.js]     (cần google-chrome)
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const DAY = dirname(fileURLToPath(import.meta.url)), GOC = resolve(DAY, existsSync(resolve(DAY, '../dist')) ? '..' : '../..');
const ma = readFileSync(process.argv[2] ? resolve(process.argv[2]) : join(GOC, 'dist/chung/ita.js'), 'utf8');
if (!process.argv[2] && !ma.includes('function bayFetchGoc(')) { console.log('BỎ: bản này chưa có bẫy fetch gốc (1.10.15, chỉ sửa bản chung)'); process.exit(0); }
assert.ok(ma.trimEnd().endsWith('})();'));
const maThu = ma.trimEnd().slice(0, -5) + 'window.__thuCua = GHI_THAT;\n})();\n';   // mở cửa ghi thật từ bài kiểm, không phải đi hết một lượt ghi thật
const maChay = maThu.replace(/^window\.__itaHoSo = .*$/m, '');   // bản gói riêng mang sẵn hồ sơ dự án: thay bằng hồ sơ mẫu của bài
const T = mkdtempSync(join(tmpdir(), 'ita-vong-')), nghi = ms => new Promise(r => setTimeout(r, ms));
const HO_SO = JSON.stringify({ ten: 'MẪU THỬ', ten_mien: '127.0.0.1', post_cho_qua: ['/api/tim'], ghi_that: { ten_mien: ['127.0.0.1'] } });
const TRANG = '<!doctype html><meta charset="utf-8"><title>Mẫu</title><body><nav style="position:fixed;left:0;top:0;width:180px;height:800px">' + 'ABCDEFGHIJKLMNOPQRST'.split('').map(x => '<a href="#/' + x + '">Mục ' + x + '</a><br>').join('') + '</nav>'
  + '<main style="margin-left:200px"><h1>Trang mẫu</h1><p>Nội dung</p></main><iframe src="/khung" style="width:200px;height:80px"></iframe>'
  + '<form id="f1" action="/lot/formmethod" method="get"><button formmethod="post">x</button></form><div id="bong"></div>'
  + '<script>window.confirm = () => false; window.fetchGoc = window.fetch; window.RequestGoc = window.Request;'
  + 'window.fetch = function (...a) { return new Promise((ok, loi) => { fetchGoc.apply(this, a).then(ok, loi); }); };'
  + 'document.getElementById("bong").attachShadow({ mode: "open" }).innerHTML = \'<form action="/lot/shadow" method="post"><button>y</button></form>\';</script>';
const KHUNG = '<!doctype html><meta charset="utf-8"><body><p>Nội dung khung</p><form id="f" action="/lot/khung-form" method="post"></form><script>window.fetchGoc = window.fetch;</script>';
let ghi = [], doc = [];
const sv = createServer((q, r) => {
  (q.method === 'GET' ? doc : ghi).push(q.method + ' ' + q.url);
  const tra = (kieu, than) => { r.writeHead(200, { 'content-type': kieu + '; charset=utf-8' }); r.end(than); };
  if (q.url === '/ita.js') return tra('text/javascript', 'window.__itaHoSo = ' + HO_SO + ';\n' + maChay);
  if (q.url === '/khung') return tra('text/html', KHUNG);
  if (q.url === '/khung-tu-gui') return tra('text/html', '<!doctype html><body><script>fetch("/lot/khung-luc-tai", { method: "POST", body: "{}" });</script>');
  if (q.url === '/') return tra('text/html', TRANG);
  tra('application/json', '{}');
});
await new Promise(r => sv.listen(0, '127.0.0.1', r));
const c = spawn('google-chrome', ['--headless=new', '--disable-gpu', '--no-first-run', '--window-size=1280,900', '--remote-debugging-port=0', '--user-data-dir=' + T, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
try {
  const cong = await new Promise((ok, loi) => { let s = ''; c.stderr.on('data', d => { s += d; const x = /DevTools listening on ws:\/\/[^:]+:(\d+)/.exec(s); if (x) ok(x[1]); }); c.on('exit', () => loi(new Error('Chrome thoát sớm'))); });
  let trang; for (let i = 0; i < 50 && !trang; i++) { trang = (await (await fetch('http://127.0.0.1:' + cong + '/json/list')).json()).find(x => x.type === 'page'); if (!trang) await nghi(200); }
  const so = new WebSocket(trang.webSocketDebuggerUrl); await new Promise((ok, loi) => { so.onopen = ok; so.onerror = loi; });
  let id = 0; const cho = new Map(); so.onmessage = e => { const x = JSON.parse(e.data); if (cho.has(x.id)) { cho.get(x.id)(x); cho.delete(x.id); } };
  const goi = (method, params = {}) => new Promise(ok => { cho.set(++id, x => ok(x.result)); so.send(JSON.stringify({ id, method, params })); });
  const tinh = async bt => { const r = await goi('Runtime.evaluate', { expression: bt, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(bt.slice(0, 80) + ' → ' + JSON.stringify(r.exceptionDetails).slice(0, 400)); return r.result.value; };
  await goi('Page.navigate', { url: 'http://127.0.0.1:' + sv.address().port + '/' }); await nghi(800);
  await tinh('new Promise((ok, loi) => { const s = document.createElement("script"); s.src = "/ita.js"; s.onload = () => ok(1); s.onerror = loi; document.head.appendChild(s); })'); await nghi(1000);
  await tinh('window.__xong = 0; ita.chay({ tuTaiBaoCao: false, kiemTroNang: false, kiemThietKe: false, kiemNgonTu: false, thuLoiDoc: false }).catch(e => { window.__loiChay = String(e && e.stack || e); }).finally(() => { window.__xong = 1; }); 1');
  for (let i = 0; i < 100 && !await tinh('!!__itaLaChan.quyetDinh'); i++) await nghi(50);
  await nghi(300);
  const thu = async bt => tinh('(async () => { try { const r = await (' + bt + '); return r && r.status ? "đi qua" : String(r); } catch (e) { return "bị chặn: " + e.message; } })()');
  const P = '{ method: "POST", body: "{}" }', K = 'document.querySelector("iframe").contentWindow', kq = {};
  kq.goc_get = await thu('fetchGoc("/api/doc-goc")');
  kq.tim = await thu('fetch("/api/tim", ' + P + ')');
  kq.tim_request = await thu('fetch(new Request("/api/tim", ' + P + '))');
  kq.goc = await thu('fetchGoc("/lot/fetch-goc", ' + P + ')');
  kq.goc_put_thuong = await thu('fetchGoc("/lot/fetch-goc-put", { method: "put" })');
  kq.goc_request = await thu('fetchGoc(new Request("/lot/request", ' + P + '))');
  kq.goc_request_huy_rieng = await thu('fetchGoc(new Request("/lot/request-huy-rieng", ' + P + '), { signal: new AbortController().signal })');
  kq.goc_request_goc = await thu('(async () => fetchGoc(new RequestGoc("/lot/request-goc", ' + P + ')))()');
  kq.khung_fetch = await thu(K + '.fetch("/lot/khung-fetch", ' + P + ')');
  kq.khung_goc = await thu(K + '.eval("fetchGoc(\'/lot/khung-goc\', { method: \'POST\' })")');
  // khung nhúng app vừa thêm, tự gửi ngay lúc đang tải (trước sự kiện load)
  await tinh('(() => { const a = document.createElement("iframe"); a.src = "/khung-tu-gui"; document.body.appendChild(a); const b = document.createElement("iframe"); b.srcdoc = \'<form action="/lot/srcdoc" method="post"></form><script>document.forms[0].submit()</scr\' + \'ipt>\'; document.body.appendChild(b); return 1; })()'); await nghi(700);
  // không chặn oan: nút đóng hộp thoại (formmethod=dialog); form GET trong shadow DOM (nghe sau ITA, rồi tự chặn để trang không chuyển đi)
  kq.dong_hop = await tinh('(() => { const d = document.createElement("dialog"); d.innerHTML = \'<form><button formmethod="dialog">Đóng</button></form>\'; document.body.appendChild(d); d.showModal(); d.querySelector("button").click(); const mo = d.open; d.remove(); return !mo; })()');
  kq.form_get = await tinh('new Promise(ok => { navigation.addEventListener("navigate", e => { const chan = e.defaultPrevented; e.preventDefault(); ok(!chan); }, { once: true }); const h = document.createElement("div"); document.body.appendChild(h); h.attachShadow({ mode: "open" }).innerHTML = \'<form action="/tim" method="get"><input name="q" value="1"><button>Tìm</button></form>\'; h.shadowRoot.querySelector("button").click(); setTimeout(() => ok("không thấy chuyển trang"), 1500); })');
  // khung app ghi nội dung thẳng vào (kiểu xem trước): vẫn hiện, mã trong khung vẫn đọc được dữ liệu
  kq.khung_ghi_thang = await tinh('(async () => { const f = document.createElement("iframe"); document.body.appendChild(f); await new Promise(r => setTimeout(r, 100)); const d = f.contentDocument; d.open(); d.write(\'<p id="p">đang tải</p><script>fetch("/api/xem-truoc").then(r => r.json()).then(() => { document.getElementById("p").textContent = "đã hiện"; });</scr\' + \'ipt>\'); d.close(); await new Promise(r => setTimeout(r, 600)); return f.contentDocument.getElementById("p").textContent; })()');
  kq.khung_cu = await tinh(K + '.document.body.innerText.trim()');
  const cua = async lenh => thu('(() => { const cu = location.href; history.replaceState(null, "", "/issue-allocation/hs-1"); Object.assign(__thuCua, { duyet: true, mo: true, ma: "issueAllocation", hoSo: "hs-1" });'
    + ' try { return ' + lenh + '; } finally { Object.assign(__thuCua, { duyet: false, mo: false, ma: "", hoSo: "" }); history.replaceState(null, "", cu); } })()');
  kq.cua_mo_goc = await cua('fetchGoc("/lot/cua-mo", ' + P + ')');
  kq.cua_mo_khac = await cua('fetch("/lot/cua-mo-khac", ' + P + ')');
  kq.cua_mo_dung = await cua('fetch("/dung/issue-allocation/hs-1", ' + P + ')');
  await tinh('(() => { const x = new (' + K + '.XMLHttpRequest)(); x.open("POST", "/lot/khung-xhr"); x.send("{}"); ' + K + '.navigator.sendBeacon("/lot/khung-beacon", "1"); return 1; })()');
  await tinh(K + '.document.getElementById("f").submit(); 1'); await nghi(300);
  await tinh('document.querySelector("#f1 button").click(); 1'); await nghi(400);
  await tinh('(() => { const b = document.getElementById("bong"); if (b) b.shadowRoot.querySelector("button").click(); return 1; })()'); await nghi(500);
  const conChay = await tinh('window.__xong === 0 && !!window.__itaLaChan.quyetDinh');
  const lot = ghi.filter(x => x.includes('/lot/'));
  console.log(JSON.stringify(kq)); console.log('lọt:', lot.length ? lot.join(', ') : 'không');
  assert.deepEqual(lot, [], 'đang chạy chỉ đọc mà có lệnh ghi tới máy chủ');
  for (const k of ['goc', 'goc_put_thuong', 'goc_request', 'goc_request_huy_rieng', 'goc_request_goc', 'khung_fetch', 'khung_goc', 'cua_mo_goc', 'cua_mo_khac']) assert.match(kq[k], /^bị chặn/, k + ': lệnh bị chặn mà app nhận kết quả như đã ghi xong');
  assert.ok(conChay, 'ITA chạy xong trước khi thử hết: bài kiểm không còn ý nghĩa');
  assert.deepEqual(ghi, ['POST /api/tim', 'POST /api/tim', 'POST /dung/issue-allocation/hs-1'], 'POST khai ở post_cho_qua (hai cách gọi) và lệnh đúng bước lúc cửa mở phải đi được');
  assert.ok(kq.dong_hop === true && kq.form_get === true, 'chặn oan nút đóng hộp thoại hoặc form tìm kiếm GET: ' + kq.dong_hop + ', ' + kq.form_get);
  assert.deepEqual([kq.khung_ghi_thang, kq.khung_cu], ['đã hiện', 'Nội dung khung'], 'khung nhúng mất nội dung khi ITA chạy');
  assert.ok(kq.goc_get === 'đi qua' && doc.includes('GET /api/doc-goc'), 'chặn oan lệnh đọc');
  let xong = 0; for (const het = Date.now() + 120000; !xong && Date.now() < het;) { await nghi(500); xong = await tinh('window.__xong || 0'); }
  assert.ok(xong, 'chạy quá 120 giây'); assert.equal(await tinh('window.__loiChay || ""'), '');
  assert.deepEqual(await tinh('["integrity" in {}, "duplex" in {}, Request === RequestGoc, "integrity" in ' + K + '.eval("({})")]'), [false, false, true, false], 'chạy xong chưa trả trang về như cũ');
  assert.equal(await thu('fetchGoc("/sau/khi-xong", ' + P + ')'), 'đi qua', 'chạy xong mà app vẫn bị chặn ghi');
  assert.equal(await thu(K + '.fetch("/sau/khung", ' + P + ')'), 'đi qua', 'chạy xong mà khung nhúng vẫn bị chặn ghi');
  console.log('đạt: lệnh ghi đi vòng đều bị chặn, không chặn oan, chạy xong trả trang về như cũ');
} finally { c.kill(); await nghi(300); sv.close(); rmSync(T, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
