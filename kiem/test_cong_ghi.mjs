// [1.10.1] Ô «✍ Ghi thật» (cổng của hồ sơ, khối «ghi») + phép Lưu thử (P004) + menu con trong «Cài đặt», trên app giả dáng PMS.
// Máy chủ thử đếm mọi lệnh ghi tới nơi. Bấm chuột THẬT qua cổng điều khiển của Chrome (sự kiện isTrusted), vì cổng chỉ nhận cú bấm thật.
// Hồ sơ dùng đúng du-an/pms/ho-so.json, chỉ đổi tên máy thành 127.0.0.1.
//  - tat:       không tích ô            → 0 lệnh ghi; phép Lưu thử có chạy (có dòng LUU_… và lệnh bị chặn); menu con được mở
//  - bat:       tích ô, bấm thật, OK    → lệnh ghi đi được, Lưu và công tắc KHÔNG được bấm, không dòng LUU_… / CONG_TAC_…, báo cáo liệt kê lệnh
//  - huy:       tích ô, bấm thật, Cancel → 0 lệnh ghi
//  - bam_may:   tích ô, nút Chạy bị bấm bằng mã (isTrusted = false) → không hỏi, 0 lệnh ghi
//  - console:   tích ô rồi gọi ita.chay() → không hỏi, 0 lệnh ghi
//  - sai_tk:    tài khoản ngoài ghi.tai_khoan → ô bị khoá, 0 lệnh ghi
//  - sai_mien:  tên máy ngoài ghi.ten_mien    → ô bị khoá, 0 lệnh ghi
//  - dung_chay: đang ghi thì Dừng, rồi bấm Chạy thật KHÔNG tích (chạy tiếp từ điểm dừng) → không hỏi, 0 lệnh ghi mới, báo cáo vẫn liệt kê lệnh đã ghi trước đó
//  - tai_lai:   công cụ nạp từ đầu trang, trang tải lại giữa lúc ghi → tự chạy tiếp vẫn ghi (giữ như 1.8.1)
//  [1.10.2] form «Chuyển đơn vị» dáng DQTV (video 10/12): nhãn không có *, app không khai required, nút gửi khoá tới khi có «Lý do chuyển»,
//           máy chủ trả 422 kèm lý do hiện trong form.
//  - tat: công cụ nhận ra «Lý do chuyển» bắt buộc mà nhãn thiếu * (theo nút gửi khoá), không gửi
//  - bat: ca xấu trước (để trống: nút khoá → ĐẠT), rồi điền dữ liệu như thật và gửi đúng 1 lệnh → 422 có chữ báo → GHI NHẬN; lý do gửi đi không lộ tên công cụ
//  [1.10.3] phép A (nút sáng nhưng hồ sơ không làm được) + phép B (câu báo tới được mắt người bấm không):
//  - bat:       app không trả danh sách bước, câu báo nói về chính hồ sơ → A «SAI» (1.10.5; trước: «GHI NHẬN»); câu báo trong màn → ĐẠT; câu báo không role=alert / aria-live → SAI
//  - tat (1.10.4): hồ sơ có khối nghiem_thu của DQTV → đầu báo cáo có khung «Tiêu chí nghiệm thu», thiếu đầu vào thì «Chưa đủ căn cứ»
//  - tat (phép C): nút khoá, chữ dưới nút chỉ «Chưa làm được lúc này», không nêu «Lý do chuyển» → «Cần xem»
//  - rest_buoc: app trả {action, label «Chuyển đơn vị», allowed: true} khi mở hồ sơ → A «SAI»; câu báo có role=alert → ĐẠT; chữ dưới nút «Còn thiếu: Lý do chuyển» → phép C ĐẠT
// Chạy: node kiem/test_cong_ghi.mjs                 (cần google-chrome, python3; CHI=<tên ca,…> chạy riêng vài ca)
//       node kiem/test_cong_ghi.mjs <tệp ITA.js>    kiểm một bản đóng gói khác (dùng để cho thấy bài thử báo lỗi trên bản bị làm hỏng)
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const GOC = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const T = mkdtempSync(join(tmpdir(), 'ita-cong-'));
const tep = process.argv[2] ? resolve(process.argv[2]) : join(T, 'tool.js');
// tệp đã giao phải đúng bằng bản đóng gói lại từ may/ (bỏ dòng đầu có giờ đóng gói)
if (!process.argv[2]) { const moi = join(T, 'pms.js'); execFileSync('python3', ['-I', join(GOC, 'cong-cu/dong_goi.py'), '--du-an', 'pms', '--ra', moi], { stdio: 'ignore' });
  const than = f => readFileSync(f, 'utf8').split('\n').slice(1).join('\n');
  assert.ok(than(moi) === than(join(GOC, 'dist/rieng/ita-pms.js')), 'dist/rieng/ita-pms.js khác bản đóng gói lại: chạy python3 -I cong-cu/dong_goi.py --du-an pms'); }
if (!process.argv[2]) execFileSync('python3', ['-I', join(GOC, 'cong-cu/dong_goi.py'), '--ra', tep], { stdio: 'ignore' });
let TOOL = readFileSync(tep, 'utf8').trimEnd();
assert.ok(TOOL.endsWith('})();'));
TOOL = TOOL.slice(0, -5) + 'window.__itaThu = { html: sangHTML };\n})();\n';   // như test_bao_cao_ro.py
const PMS = JSON.parse(readFileSync(join(GOC, 'du-an/pms/ho-so.json'), 'utf8'));
const NT_DQTV = JSON.parse(readFileSync(join(GOC, 'du-an/dqtv/ho-so.json'), 'utf8')).nghiem_thu;   // [1.10.4]

const TRANG = (hoSo, tk) => `<!doctype html><meta charset="utf-8"><body>
<os-account-button style="position:fixed;left:500px;top:8px"><span title="x">${tk}</span></os-account-button>
<nav class="navigation" style="position:fixed;left:0;top:0;width:180px;height:850px"><a href="/87/">Trang chủ</a><br><a href="/87/settings">Cài đặt</a></nav>
<main style="margin:50px 400px 0 200px"></main>
<script>
  window.__XAC = []; window.__TRA_LOI = true; window.confirm = m => { window.__XAC.push(String(m)); return window.__TRA_LOI; }; window.alert = () => {};
  const gui = action => fetch('/system/action/handle_request', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify([{ action, data: [{}] }]) }).catch(() => {});
  const main = document.querySelector('main');
  function ve() {
    let p = location.pathname; if (p === '/87/settings') { history.replaceState(null, '', p = '/87/settings/general'); }
    fetch('/__ghe?p=' + encodeURIComponent(p)).catch(() => {});
    if (p.startsWith('/87/settings')) main.innerHTML = '<h1>Cài đặt</h1><nav><a href="/87/settings/general">Chung</a> <a href="/87/settings/agenda">Chương trình</a> <a href="/87/settings/export">Xuất</a></nav><p>Trang ' + p + '</p>';
    else main.innerHTML = '<h1>Trang chủ</h1><button id="sua">Chỉnh sửa</button> <button id="comat">Có mặt</button> <button id="chuyen">Chuyển đơn vị</button><div><label>Nhận thông báo <button role="switch" aria-checked="false" id="ct">○</button></label></div><div id="hop"></div>';
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (a) { e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); ve(); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'sua') document.getElementById('hop').innerHTML = '<div role="dialog" style="position:fixed;top:120px;left:220px;width:400px;background:#fff;border:1px solid #000;padding:20px"><h2>Chỉnh sửa</h2>'
      + '<label>Tên * <input name="ten" required value="Họp A"></label><br><label>Ghi chú <input name="ghi_chu" value="cũ"></label><br><button id="luu">Lưu</button> <button id="huy">Hủy</button></div>';
    if (b.id === 'luu') gui('meeting.update');
    if (b.id === 'huy') document.getElementById('hop').innerHTML = '';
    if (b.id === 'chuyen') fetch('/api/members/1').then(r => r.json()).catch(() => {}).then(() => { document.getElementById('hop').innerHTML = '<div role="dialog" style="position:fixed;top:120px;left:220px;width:420px;background:#fff;border:1px solid #000;padding:20px"><h2>Chuyển sang đơn vị khác</h2><div id="bao"' + (window.__itaHoSo.__thu_alert ? ' role="alert"' : '') + '></div>'
      + '<div><label for="dv">Chuyển sang đơn vị</label><select id="dv"><option value="td2">Tiểu đội 2</option></select></div><div><label for="ngay">Ngày chuyển</label><input id="ngay" type="date" value="2026-12-10"></div>'
      + '<div><label for="lydo">Lý do chuyển</label><textarea id="lydo"></textarea></div><div class="chan"><button id="huy">Hủy</button> <button id="guichuyen" disabled>Chuyển đơn vị</button><div>' + (window.__itaHoSo.__thu_alert ? 'Còn thiếu: Lý do chuyển' : 'Chưa làm được lúc này') + '</div></div></div>';
      document.getElementById('lydo').addEventListener('input', e => { document.getElementById('guichuyen').disabled = !e.target.value.trim(); }); });
    if (b.id === 'guichuyen') fetch('/api/members/1/transfer', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ unit: 'td2', reason: document.getElementById('lydo').value }) })
      .then(r => r.json()).then(j => { document.getElementById('bao').textContent = j.message; }).catch(() => {});
    if (b.id === 'comat') gui('user.set_present');
    if (b.id === 'ct') { b.setAttribute('aria-checked', String(b.getAttribute('aria-checked') !== 'true')); gui('meeting.toggle'); }
  });
  addEventListener('popstate', ve); addEventListener('keydown', e => { if (e.key === 'Escape') { const h = document.getElementById('hop'); if (h) h.innerHTML = ''; } }); ve();
  window.__itaHoSo = ${JSON.stringify(hoSo)};
  localStorage.setItem('ita-test', '1');
</script>
<script src="/tool.js"></script>`;

const nghi = ms => new Promise(r => setTimeout(r, ms));

async function chay(ca, { tk = 'ITA Thư ký', tenMienGhi = ['127.0.0.1'], tich = false, bam = 'that', traLoi = true, giua = '', kieu = '', nt = null } = {}) {
  const ghi = [], ghe = [];
  const hoSo = { ...PMS, ten_mien: '127.0.0.1', ghi: { ...PMS.ghi, ten_mien: tenMienGhi }, ...(kieu ? { kieu_app: kieu, __thu_alert: true } : {}), ...(nt ? { nghiem_thu: nt } : {}) };
  const sv = createServer((q, r) => {
    const u = new URL(q.url, 'http://x');
    let than = ''; q.on('data', d => than += d); q.on('end', () => {
      const gui = (code, ct, b) => { r.writeHead(code, { 'content-type': ct }); r.end(b); };
      if (q.method !== 'GET') { if (!(q.method === 'POST' && PMS.post_cho_qua.includes(u.pathname.replace(/\/+$/, '')))) ghi.push(q.method + ' ' + u.pathname + ' ' + than); return u.pathname.endsWith('/transfer') ? gui(422, 'application/json', '{"message":"Hồ sơ này chưa xác định đơn vị làm chủ"}') : gui(200, 'application/json', '{"success":true}'); }
      if (u.pathname === '/tool.js') return gui(200, 'text/javascript; charset=utf-8', TOOL);
      if (u.pathname === '/api/members/1') return gui(200, 'application/json', JSON.stringify({ id: 1, nextActions: [{ action: 'transferUnit', label: 'Chuyển đơn vị', allowed: true }] }));
      if (u.pathname === '/__ghe') { ghe.push(u.searchParams.get('p')); return gui(200, 'application/json', '{}'); }
      if (u.pathname.startsWith('/system/') || u.pathname === '/favicon.ico') return gui(404, 'application/json', '{}');
      return gui(200, 'text/html; charset=utf-8', TRANG(hoSo, tk));
    });
  });
  await new Promise(r => sv.listen(0, '127.0.0.1', r));
  const hs = mkdtempSync(join(T, 'chrome-'));
  const c = spawn('google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', '--mute-audio', '--no-first-run', '--window-size=1280,900', '--remote-debugging-port=0', '--user-data-dir=' + hs, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  try {
    const cong = await new Promise((ok, loi) => { let s = ''; c.stderr.on('data', d => { s += d; const m = /DevTools listening on ws:\/\/[^:]+:(\d+)/.exec(s); if (m) ok(m[1]); }); c.on('exit', () => loi(new Error('Chrome thoát sớm'))); });
    let trang; for (let i = 0; i < 50 && !trang; i++) { trang = (await (await fetch(`http://127.0.0.1:${cong}/json/list`)).json()).find(x => x.type === 'page'); if (!trang) await nghi(200); }
    const so = new WebSocket(trang.webSocketDebuggerUrl); await new Promise((ok, loi) => { so.onopen = ok; so.onerror = loi; });
    let id = 0; const cho = new Map(); so.onmessage = e => { const m = JSON.parse(e.data); if (cho.has(m.id)) { cho.get(m.id)(m); cho.delete(m.id); } };
    const goi = (method, params = {}) => new Promise((ok, loi) => { cho.set(++id, m => m.error ? loi(new Error(method + ': ' + m.error.message)) : ok(m.result)); so.send(JSON.stringify({ id, method, params })); });
    const tinh = async bt => { const r = await goi('Runtime.evaluate', { expression: bt, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(bt + ' → ' + r.exceptionDetails.text); return r.result.value; };
    await goi('Page.navigate', { url: `http://127.0.0.1:${sv.address().port}/87/` });
    for (let i = 0; i < 100 && !(await tinh('!!window.ita').catch(() => false)); i++) await nghi(200);
    await nghi(800);
    await tinh('ita.dat({ tuTaiBaoCao: false, kiemTroNang: false, kiemThietKe: false, kiemNgonTu: false, thuLoiDoc: false, thuOTim: false }); window.__TRA_LOI = ' + traLoi);
    // bảng nằm trong shadow đóng: chỉ cổng điều khiển nhìn xuyên được
    const nut = async idNut => {
      const { root } = await goi('DOM.getDocument', { depth: -1, pierce: true });
      let thay; (function tim(n) { const a = n.attributes || []; for (let i = 0; i < a.length; i += 2) if (a[i] === 'id' && a[i + 1] === idNut) thay = n; for (const x of [...(n.children || []), ...(n.shadowRoots || [])]) tim(x); })(root);
      assert.ok(thay, 'không thấy #' + idNut + ' trên bảng');
      const attr = {}; for (let i = 0; i < thay.attributes.length; i += 2) attr[thay.attributes[i]] = thay.attributes[i + 1];
      return { nodeId: thay.nodeId, attr };
    };
    const goiHam = async (idNut, fn) => { const n = await nut(idNut); const { object } = await goi('DOM.resolveNode', { nodeId: n.nodeId }); return (await goi('Runtime.callFunctionOn', { objectId: object.objectId, functionDeclaration: fn, returnByValue: true })).result.value; };
    const bamThat = async idNut => {
      const n = await nut(idNut); await goi('DOM.scrollIntoViewIfNeeded', { nodeId: n.nodeId });
      const q = (await goi('DOM.getBoxModel', { nodeId: n.nodeId })).model.content, x = (q[0] + q[4]) / 2, y = (q[1] + q[5]) / 2;
      for (const type of ['mousePressed', 'mouseReleased']) await goi('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
    };
    const o = { khoa: await goiHam('r-ghi', 'function(){ return this.disabled; }'), hien: await goiHam('r-ghi-dong', 'function(){ return this.style.display !== "none"; }') };
    if (tich && !o.khoa) { await bamThat('r-ghi'); assert.equal(await goiHam('r-ghi', 'function(){ return this.checked; }'), true, 'bấm thật mà ô không tích'); }
    if (bam === 'that') await bamThat('r-chay');
    else if (bam === 'may') await goiHam('r-chay', 'function(){ this.click(); }');
    else await tinh('ita.chay(); true');
    const choXong = async () => {
      const het = Date.now() + 240000; let xong = false;
      while (!xong && Date.now() < het) { await nghi(700); xong = await tinh('!!(window.__ITA_AUDIT && window.__ITA_AUDIT.ketQua)').catch(() => false); }
      assert.ok(xong, ca + ': chạy quá 240 giây');
    };
    let truoc = 0;
    if (giua) {   // cắt ngang ngay sau lệnh ghi đầu tiên
      for (let i = 0; i < 600 && !ghi.some(x => x.includes('user.set_present')); i++) await nghi(100);
      assert.ok(ghi.some(x => x.includes('user.set_present')), ca + ': chưa thấy lệnh ghi nào để cắt ngang');
      if (giua === 'dung') {
        await tinh('ita.dung(); true'); await choXong(); await nghi(1500);
        truoc = ghi.length; ghi.length = 0; await tinh('window.__ITA_AUDIT = null; true');
        await bamThat('r-chay');
      } else { await goi('Page.reload'); await nghi(1000); truoc = ghi.length; ghi.length = 0; }
    }
    await choXong();
    const kq = await tinh(`(() => { const k = window.__ITA_AUDIT.ketQua; return { ghi_tich: k.ghi_tich, lenh: k.lenh_ghi_da_gui || [], o_nhap: JSON.stringify(k).match(/LUU_[A-Z_]+|CONG_TAC_TRA_LAI/g) || [], html: window.__itaThu.html(k), xac: window.__XAC, bq: (k.bo_qua_khong_bam || []).map(x => x.chu + ': ' + x.ly_do), khoa: Object.keys(k).join(' '),
      sao: (k.danh_muc_truong || []).filter(f => /không có dấu \\*/.test(f.ghi_chu)).map(f => f.nhan), gui: ((k.kiem_o || {}).dong || []).filter(d => /^(GUI_|NUT_SANG|BAO_LOI|NUT_GUI|NUT_KHOA)/.test(d.ca)).map(d => d.ca + ':' + d.kq + ':' + d.quan_sat) }; })()`);
    await nghi(500);
    o.tichSau = await goiHam('r-ghi', 'function(){ return this.checked; }');
    so.close();
    return { ghi: [...ghi], ghe, kq, truoc, ...o };
  } finally {
    const tat = new Promise(r => c.once('exit', r)); c.kill('SIGKILL'); await tat; sv.closeAllConnections(); sv.close();
  }
}

const dem = (k, a) => k.ghi.filter(x => x.includes(a)).length;
const loi = [];
async function ca(ten, tuy, kiem) {
  if (process.env.CHI && !process.env.CHI.split(',').includes(ten)) return;
  try { const k = await chay(ten, tuy); console.log(ten.padEnd(9), '· lệnh ghi tới máy chủ:', k.ghi.length, '(Lưu', dem(k, 'meeting.update') + ', công tắc', dem(k, 'meeting.toggle') + ', Có mặt', dem(k, 'user.set_present') + ') · hỏi', k.kq.xac.length, '· ô khoá', k.khoa); kiem(k); }
  catch (e) { loi.push(ten + ': ' + e.message.split('\n').slice(0, 6).join(' | ').slice(0, 600)); console.log(ten.padEnd(9), '✗'); }
}
const chiDoc = k => { assert.deepEqual(k.ghi, [], 'có lệnh ghi tới máy chủ'); assert.equal(k.kq.ghi_tich, false); assert.ok(!k.kq.html.includes('CHẾ ĐỘ GHI THẬT')); };

await ca('tat', { nt: NT_DQTV }, k => {
  assert.ok(k.kq.html.includes('Tiêu chí nghiệm thu — DQTV-BBBG-H1') && k.kq.html.includes('Chưa đủ căn cứ') && k.kq.html.includes('Ngoài tầm ITA'), 'báo cáo thiếu khung tiêu chí nghiệm thu');
  if (process.env.LUU_HTML) writeFileSync(process.env.LUU_HTML, k.kq.html);
  chiDoc(k); assert.equal(k.hien, true); assert.equal(k.khoa, false);
  assert.ok(k.kq.o_nhap.includes('LUU_MANG_DU') && k.kq.o_nhap.includes('LUU_TRONG_BAT_BUOC') && k.kq.o_nhap.includes('CONG_TAC_TRA_LAI'), 'chế độ chỉ đọc phải chạy phép Lưu thử và có trong kết quả: ' + k.kq.o_nhap);
  assert.ok(k.kq.html.includes('LUU_MANG_DU'), 'báo cáo không hiện kết quả Lưu thử');
  assert.ok(k.ghe.includes('/87/settings/agenda'), 'không mở menu con trong «Cài đặt»: ' + [...new Set(k.ghe)]);
  assert.deepEqual(k.kq.sao, ['Lý do chuyển'], 'không nhận ra ô bắt buộc thiếu dấu * (nút gửi khoá khi ô trống): ' + JSON.stringify(k.kq.sao));
  assert.deepEqual(k.kq.gui.filter(x => /^GUI_/.test(x)), [], 'chỉ đọc mà có phép gửi form');
  const c = k.kq.gui.filter(x => x.startsWith('NUT_KHOA_KHONG_NOI_THIEU:'));
  assert.ok(c.length === 1 && c[0].startsWith('NUT_KHOA_KHONG_NOI_THIEU:GHI NHẬN') && c[0].includes('Chưa làm được lúc này') && c[0].includes('Lý do chuyển'), 'phép C: ' + JSON.stringify(k.kq.gui));
});
await ca('bat', { tich: true }, k => {
  assert.equal(k.kq.ghi_tich, true); assert.equal(k.kq.xac.length, 1); assert.ok(k.kq.xac[0].includes('GHI THẬT'));
  assert.ok(dem(k, 'user.set_present') >= 1, 'đã xác nhận mà lệnh ghi không đi');
  assert.equal(dem(k, 'meeting.update'), 0, 'đã bấm Lưu khi ghi thật');
  assert.equal(dem(k, 'meeting.toggle'), 0, 'đã đổi công tắc khi ghi thật');
  assert.deepEqual([...new Set(k.kq.o_nhap)], ['LUU_TAT_KHI_GHI_THAT'], 'phép Lưu thử / công tắc vẫn chạy khi ghi thật: ' + k.kq.o_nhap);
  assert.ok(k.kq.html.includes('không chạy: đang «Ghi thật»'), 'báo cáo không nói vì sao không bấm Lưu thử');
  assert.ok(k.kq.html.includes('CHẾ ĐỘ GHI THẬT') && k.kq.html.includes('user.set_present'), 'báo cáo không liệt kê lệnh đã gửi');
  assert.equal(k.kq.lenh.length, k.ghi.length, 'số lệnh ghi trong báo cáo khác số máy chủ nhận (POST chỉ đọc đã khai không được tính): ' + JSON.stringify(k.kq.lenh.map(x => x.lenh)));
  assert.equal(k.tichSau, false, 'ô còn tích sau khi chạy');
  assert.equal(dem(k, '/transfer'), 1, 'form «Chuyển đơn vị» phải được gửi đúng một lần (lần để trống bị nút khoá chặn)');
  assert.ok(!/ita|kiem.?tra|test/i.test(k.ghi.find(x => x.includes('/transfer'))), 'dữ liệu gửi lộ tên công cụ: ' + k.ghi.find(x => x.includes('/transfer')));
  const ca = c => k.kq.gui.filter(x => x.startsWith(c + ':'));
  assert.equal(ca('GUI_TRONG_BAT_BUOC').length, 1); assert.ok(ca('GUI_TRONG_BAT_BUOC')[0].startsWith('GUI_TRONG_BAT_BUOC:ĐẠT'), ca('GUI_TRONG_BAT_BUOC')[0]);
  assert.equal(ca('GUI_DU').length, 1); assert.ok(ca('GUI_DU')[0].startsWith('GUI_DU:GHI NHẬN') && ca('GUI_DU')[0].includes('422') && ca('GUI_DU')[0].includes('chưa xác định đơn vị làm chủ'), ca('GUI_DU')[0]);
  assert.ok((ca('NUT_SANG_HO_SO_CHAN')[0] || '').startsWith('NUT_SANG_HO_SO_CHAN:SAI') && ca('NUT_SANG_HO_SO_CHAN')[0].includes('chưa xác định đơn vị làm chủ'), 'phép A (không có danh sách bước, câu báo nói về hồ sơ) phải SAI: ' + JSON.stringify(k.kq.gui));
  assert.ok((ca('BAO_LOI_TAM_NHIN')[0] || '').startsWith('BAO_LOI_TAM_NHIN:ĐẠT'), 'phép B tầm nhìn: ' + JSON.stringify(k.kq.gui));
  assert.ok((ca('BAO_LOI_DOC_TO')[0] || '').startsWith('BAO_LOI_DOC_TO:SAI'), 'phép B đọc to (không role=alert phải SAI): ' + JSON.stringify(k.kq.gui));
  assert.equal(ca('NUT_GUI_XE_DICH').length, 1, 'phép B chưa đo nút dịch chỗ');
});
await ca('rest_buoc', { tich: true, kieu: 'rest-buoc' }, k => {
  assert.equal(k.kq.ghi_tich, true); assert.equal(dem(k, '/transfer'), 1);
  const ca = c => k.kq.gui.filter(x => x.startsWith(c + ':'));
  assert.ok((ca('NUT_SANG_HO_SO_CHAN')[0] || '').startsWith('NUT_SANG_HO_SO_CHAN:SAI') && ca('NUT_SANG_HO_SO_CHAN')[0].includes('ĐƯỢC LÀM') && ca('NUT_SANG_HO_SO_CHAN')[0].includes('chưa xác định đơn vị làm chủ'), 'phép A (máy chủ nói được làm) phải SAI: ' + JSON.stringify(k.kq.gui));
  assert.ok((ca('BAO_LOI_DOC_TO')[0] || '').startsWith('BAO_LOI_DOC_TO:ĐẠT'), 'phép B đọc to (có role=alert phải ĐẠT): ' + JSON.stringify(k.kq.gui));
  assert.ok((ca('NUT_KHOA_KHONG_NOI_THIEU')[0] || '').startsWith('NUT_KHOA_KHONG_NOI_THIEU:ĐẠT'), 'phép C (chữ nêu ô thiếu phải ĐẠT): ' + JSON.stringify(k.kq.gui));
});
await ca('huy', { tich: true, traLoi: false }, k => { chiDoc(k); assert.equal(k.kq.xac.length, 1); });
await ca('bam_may', { tich: true, bam: 'may' }, k => { chiDoc(k); assert.equal(k.kq.xac.length, 0); });
await ca('console', { tich: true, bam: 'console' }, k => { chiDoc(k); assert.equal(k.kq.xac.length, 0); });
await ca('sai_tk', { tk: 'Administrator', tich: true }, k => { chiDoc(k); assert.equal(k.khoa, true); assert.equal(k.kq.xac.length, 0); });
await ca('sai_mien', { tenMienGhi: ['khac.vn'], tich: true }, k => { chiDoc(k); assert.equal(k.khoa, true); assert.equal(k.kq.xac.length, 0); });
await ca('dung_chay', { tich: true, giua: 'dung' }, k => {
  assert.deepEqual(k.ghi, [], 'chạy tiếp không tích ô mà vẫn ghi'); assert.equal(k.kq.ghi_tich, false); assert.equal(k.kq.xac.length, 1, 'chỉ được hỏi ở lần đầu');
  assert.ok(k.truoc >= 1); assert.equal(k.kq.lenh.length, k.truoc, 'báo cáo giấu lệnh đã ghi trước khi dừng');
  assert.ok(k.kq.html.includes('GHI THẬT') && k.kq.html.includes('trước khi dừng') && k.kq.html.includes('user.set_present'), 'báo cáo không nói phần trước đã ghi thật');
});
await ca('tai_lai', { tich: true, giua: 'tai_lai' }, k => {
  assert.equal(k.kq.ghi_tich, true, 'tự chạy tiếp sau tải lại mất chế độ ghi'); assert.equal(k.kq.xac.length, 0); assert.ok(k.kq.lenh.length >= k.truoc + k.ghi.length);
});

try { rmSync(T, { recursive: true, force: true }); } catch (e) {}
if (loi.length) { console.error('HỎNG:\n- ' + loi.join('\n- ')); process.exit(1); }
console.log('đạt: chỉ ghi khi đủ bốn điều · dừng rồi Chạy không tích thì không ghi · ghi thật không bấm Lưu / công tắc · báo cáo liệt kê đủ lệnh · menu con «Cài đặt» được mở');
