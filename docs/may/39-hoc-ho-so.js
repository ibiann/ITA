/* ============================================================= *
 * 3d. TỰ HỌC HỒ SƠ DỰ ÁN (bản 1.10)                               *
 * Trên app chưa có hồ sơ (hoặc có rồi, để đối chiếu), máy kiểm     *
 * nghe các phản hồi GET đã đọc sẵn, các màn đã kiểm, lệnh ghi bị   *
 * chặn, màn sập → soạn bản nháp ho-so.json, mỗi mục có _nguon =    *
 * điều quan sát được + số đếm. Gộp qua nhiều lần chạy trên cùng    *
 * tên máy (localStorage 'ita.hoc.v1|<origin>').                    *
 * CHỈ LÀ ĐỀ XUẤT: không bao giờ đưa vào apHoSo, post_cho_qua,      *
 * GHI_THAT hay chữ kết luận. post_cho_qua của bản nháp luôn rỗng;  *
 * ghi_that của bản nháp không có ten_mien (cửa ghi vẫn đóng).      *
 * Chỉ lưu tên khoá, đường dẫn, mã vai, số đếm — không lưu giá trị  *
 * tên người, thư, mã phiên, thân phản hồi.                         *
 * ============================================================= */
const KEY_HOC = 'ita.hoc.v1';
const khoaHoc = () => KEY_HOC + '|' + location.origin;
const KHOA_VAI_HOC = /^(roles?|vai|vai_?tro|quyen|permissions?|authorities)$/i;   // không nhận «groups»: hay chứa tên người dùng
const KHOA_TEN_HOC = /^(full_?name|display_?name|ho_?ten|username|user_?name|name|ten)$/i;
const KHOA_TEN_NGUOI = /^(full_?name|display_?name|ho_?ten|username|user_?name)$/i;   // khoá chắc chắn là tên tài khoản; «name» / «ten» trơn chỉ nhận khi đường dẫn có dáng phiên
const DUONG_PHIEN = /(^|\/)(session|sessions|me|whoami|who-am-i|current(-?user)?|profile|account|auth|user(info)?)(\/|$)/i;
const CHU_LOI_HOC = /lỗi|sự cố|không thể|đã dừng|gián đoạn|error|exception|failed|wrong|crash/i;   // chữ màn báo lỗi phải nói về lỗi (đầu trang, lời chào… thì không)
const bamHoc = s => { let h = 5381; for (const c of String(s)) h = ((h << 5) + h + c.codePointAt(0)) >>> 0; return h.toString(36); };
const MA_VAI_HOC = /^[\p{L}\d][\p{L}\d_.:\-]{0,39}$/u;   // mã vai: một từ ngắn, không khoảng trắng (không phải câu, không phải tên người)
const TRAN_HOC = { phien: 10, vai: 50, chan: 30, sap: 20, tuyen: 50 };
// mẫu ghi của lần chạy đang diễn ra (gộp vào kho khi lần chạy xong)
let HOC_LUOT = null;
const HOC_TEN_NGUOI = new Set();   // giá trị dưới khoá tên thấy trong lần chạy — CHỈ trong bộ nhớ, không bao giờ lưu; để loại dòng chữ lỗi có tên người
const hocMoi = () => ({ phien: {}, buoc: {}, os: {}, sap: {}, chan: {} });
const tangHoc = (o, k, n = 1, tran = 50) => { if (k in o || Object.keys(o).length < tran) o[k] = (o[k] || 0) + n; };
const duongApi = u => { try { const x = new URL(String(u), location.href); return x.origin === location.origin ? x.pathname.replace(/\/+$/, '') || '/' : ''; } catch (e) { return ''; } };
// số / mã dài trong đường dẫn → «:id», để /api/hs/1 và /api/hs/2 là một
// đoạn có dáng giá trị riêng (thư @, có dấu chấm như tran.thi.hoa, ≥ 6 chữ số liền như số điện thoại, quá 24 ký tự) cũng thành «:id»
// — không lưu giá trị cá nhân nằm trong đường dẫn. Giới hạn: một tên đăng nhập chỉ gồm chữ thường (vd «maihoa») không phân biệt được với tên đoạn đường dẫn.
const TU_NGUOI = /^(accounts?|users?|me|profiles?|members?|employees?|people|persons?|nhan-vien|nguoi-dung|can-bo|tai-khoan|ho-so-ca-nhan)$/i;   // đoạn sau từ này thường là mã / tên một người
const gonDuong = p => { const d = p.split('/'); return d.map((x, i) => /^\d+$|^[0-9a-f-]{16,}$|@|\.|\d{6,}|^.{25,}$/i.test(x) || (i > 0 && x && TU_NGUOI.test(d[i - 1]) && !TU_NGUOI.test(x)) ? ':id' : x).join('/'); };

// tìm khối «phiên»: một đối tượng có khoá vai (mảng mã ngắn) và khoá tên (chuỗi). Trả { vai: 'user.roles', ten: 'user.fullName', ma: [...] }
function timPhienHoc(j) {
  const di = (o, duong, sau) => {
    if (!o || typeof o !== 'object' || Array.isArray(o) || sau > 3) return null;
    const ks = Object.keys(o).slice(0, 60);
    // giá trị chuỗi của chính đối tượng (tên, thư…): mã vai trùng một giá trị đó thì không phải mã vai
    const rieng = new Set(ks.filter(k => typeof o[k] === 'string').flatMap(k => [o[k], ...o[k].split(/[\s@.]+/)]).map(x => String(x).toLowerCase()).filter(x => x.length >= 3));
    const laMa = x => typeof x === 'string' && MA_VAI_HOC.test(x) && !/@|^\+?\d{6,}$/.test(x) && !rieng.has(x.toLowerCase());
    const kv = ks.find(k => KHOA_VAI_HOC.test(k) && Array.isArray(o[k]) && o[k].length && o[k].length <= TRAN_HOC.vai && o[k].every(laMa));
    const kt = ks.find(k => KHOA_TEN_NGUOI.test(k) && typeof o[k] === 'string' && o[k].trim()) || ks.find(k => KHOA_TEN_HOC.test(k) && typeof o[k] === 'string' && o[k].trim());
    if (kt) for (const x of String(o[kt]).split(/\s+/).concat(String(o[kt]))) if (x.length >= 2 && HOC_TEN_NGUOI.size < 200) HOC_TEN_NGUOI.add(x.toLowerCase());
    if (kv && kt) return { vai: duong + kv, ten: duong + kt, ma: o[kv].slice(0, TRAN_HOC.vai), nguoi: KHOA_TEN_NGUOI.test(kt) };
    for (const k of ks) { const r = di(o[k], duong + k + '.', sau + 1); if (r) return r; }
    return null;
  };
  return di(j, '', 0);
}
// có mảng {action, allowed} (danh sách bước máy chủ trả — dấu hiệu kiểu app rest-buoc, xem 35-kieu-app.js)
function coBuocHoc(j) {
  const di = (o, sau) => {
    if (!o || typeof o !== 'object' || sau > 4) return false;
    if (Array.isArray(o)) return (o.length && o.every(x => x && typeof x === 'object' && typeof x.action === 'string' && 'allowed' in x)) || o.slice(0, 50).some(x => di(x, sau + 1));
    return Object.keys(o).slice(0, 60).some(k => di(o[k], sau + 1));
  };
  return di(j, 0);
}

// gọi từ móc fetch / XHR của lõi kiểm (30-loi-kiem.js) với mỗi phản hồi đã đọc. Không bao giờ ném lỗi ra ngoài.
function hocNghe(m, u, s, j) {
  try {
    if (!HOC_LUOT || !/^GET$/i.test(m || 'GET')) return;
    const p = duongApi(u); if (!p) return;
    if (/^\/system\/(autoupdate|auth\/who-am-i)$/.test(p)) HOC_LUOT.os[p] = 1;   // dấu hiệu kiểu app openslides (35-kieu-app.js)
    if (!(s >= 200 && s < 300) || !j || typeof j !== 'object') return;
    const g = gonDuong(p);
    if (coBuocHoc(j)) HOC_LUOT.buoc[g] = 1;
    const ph = timPhienHoc(j);
    if (ph && (g in HOC_LUOT.phien || Object.keys(HOC_LUOT.phien).length < TRAN_HOC.phien)) {
      const c = HOC_LUOT.phien[g] = HOC_LUOT.phien[g] || { vai: ph.vai, ten: ph.ten, nguoi: ph.nguoi, ma: [], trang: {} };
      for (const x of ph.ma) if (!c.ma.includes(x) && c.ma.length < TRAN_HOC.vai) c.ma.push(x);
      tangHoc(c.trang = c.trang || {}, bamHoc(gonDuong(String(location.pathname || '/'))), 1, 50);   // màn nào gọi lệnh này (phiên được đọc ở mọi màn, một bản ghi chỉ ở màn của nó)
    }
  } catch (e) {}
}
// gọi khi lõi kiểm chặn một lệnh ghi (BLOCK.push): «POST /api/search» — để người duyệt xét post_cho_qua
function hocChan(m, u) {
  try { if (!HOC_LUOT) return; const p = duongApi(u); if (/^\/system\/auth\/who-am-i$/.test(p)) HOC_LUOT.os[p] = 1;   // who-am-i là POST: thấy khi bị chặn
    if (p) { HOC_LUOT.chan = HOC_LUOT.chan || {}; tangHoc(HOC_LUOT.chan, String(m || 'POST').toUpperCase() + ' ' + gonDuong(p), 1, TRAN_HOC.chan); } } catch (e) {}
}
// gọi khi một màn bị đánh dấu sập: dòng chữ đầu tiên của vùng chính (ngắn) — để tìm chữ màn báo lỗi chung của app
function hocSap() {
  try {
    if (!HOC_LUOT) return;
    const vung = document.querySelector('main, [role=main]'); if (!vung) return;   // chỉ vùng chính; không lấy cả trang (đầu trang có tên người dùng)
    const host = document.getElementById('ita-panel-host');
    const t = (vung.innerText || vung.textContent || '').replace(host ? host.textContent || '' : '', '').split('\n').map(x => x.trim())
      .find(x => x.length >= 6 && x.length <= 120 && CHU_LOI_HOC.test(x) && !/@|\d{6,}/.test(x)
        && !/\p{Lu}\p{Ll}*\s+\p{Lu}\p{Ll}*/u.test(x.replace(/^\s*\p{Lu}/u, 'x'))   // ≥ 2 chữ hoa đầu từ liền nhau (ngoài chữ đầu câu): dáng tên người
        && !x.toLowerCase().split(/[\s,.:;!?()«»"']+/).some(w => w.length >= 3 && HOC_TEN_NGUOI.has(w)));
    if (t) HOC_LUOT.sap[t] = (HOC_LUOT.sap[t] || 0) + 1;   // số màn sập hiện dòng này
  } catch (e) {}
}
const hocBatDau = tiep => { HOC_LUOT = (tiep && tiep.hoc) || hocMoi(); };   // chạy tiếp sau tải lại trang: lấy lại phần đã nghe từ điểm dừng

// kho hỏng (sửa tay, bản cũ) → bắt đầu lại, báo một lần; không để mục tự học biến mất mãi
let HOC_DA_BAO_HONG = false;
const docKhoHoc = () => {
  let k = null; try { k = JSON.parse(localStorage.getItem(khoaHoc()) || 'null'); } catch (e) { k = 'hong'; }
  if (k === null) return null;
  const dt = o => o && typeof o === 'object' && !Array.isArray(o);
  if (k !== 'hong' && dt(k) && k.v === 2 && Number.isInteger(k.lan_chay) && Number.isInteger(k.so_man) && ['tuyen', 'phien', 'buoc', 'os', 'chan', 'sap', 'da_thay'].every(x => dt(k[x]))) return k;
  if (!HOC_DA_BAO_HONG) { HOC_DA_BAO_HONG = true; console.info('[ita] Kho tự học trên ' + location.hostname + ' không đọc được (bản cũ hoặc hỏng): bắt đầu học lại từ lần chạy này.'); }
  return null;
};
const khoHocRong = () => ({ v: 2, lan_chay: 0, tu: '', den: '', so_man: 0, da_thay: {}, tuyen: {}, phien: {}, buoc: {}, os: {}, chan: {}, sap: {} });
const reTxt = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// gộp lần chạy này vào kho, soạn bản nháp. Gọi MỘT lần khi lần chạy xong (30-loi-kiem.js). Trả ketQua.ho_so_hoc.
function hocKetThuc(manDaKiem) {
  const luot = HOC_LUOT || hocMoi(); HOC_LUOT = null;
  const k = docKhoHoc() || khoHocRong(), nay = new Date().toLocaleString('vi-VN');
  k.lan_chay += 1; k.tu = k.tu || nay; k.den = nay;
  // màn đã kiểm → đoạn đầu đường dẫn
  // đếm MÀN KHÁC NHAU (theo đường dẫn, gộp :id), không đếm lượt mở lại cùng một màn; kho chỉ giữ mã băm của đường dẫn
  for (const r of (manDaKiem || [])) { const p = duongApi(r.url || ''); if (!p) continue; const h = bamHoc(gonDuong(p)); if (h in k.da_thay || Object.keys(k.da_thay).length >= 500) continue;
    k.da_thay[h] = 1; k.so_man += 1; tangHoc(k.tuyen, p.split('/')[1] ? '/' + p.split('/')[1] : '/', 1, TRAN_HOC.tuyen); }
  for (const [g, c] of Object.entries(luot.phien)) {
    if (!(g in k.phien) && Object.keys(k.phien).length >= TRAN_HOC.phien) continue;
    const o = k.phien[g] = k.phien[g] || { vai: c.vai, ten: c.ten, ma: [], lan: 0, man: 0 };
    o.lan += 1; o.ds_man = o.ds_man && typeof o.ds_man === 'object' ? o.ds_man : {}; for (const h of Object.keys(c.trang || {})) tangHoc(o.ds_man, h, 1, 100); o.man = Object.keys(o.ds_man).length;
    o.vai = c.vai; o.ten = c.ten; o.nguoi = !!c.nguoi; for (const x of c.ma) if (!o.ma.includes(x) && o.ma.length < TRAN_HOC.vai) o.ma.push(x);   // o.man: số màn khác nhau có đọc phiên, không cộng dồn lượt
  }
  for (const g of Object.keys(luot.buoc)) tangHoc(k.buoc, g, 1, 20);
  for (const g of Object.keys(luot.os)) tangHoc(k.os, g, 1, 5);
  // chữ màn sập: kho chỉ giữ mã băm + số màn; chữ thật chỉ lưu khi đã đủ ngưỡng (≥ 2 màn)
  for (const [t, n] of Object.entries(luot.sap)) { const h = bamHoc(t); if (!(h in k.sap) && Object.keys(k.sap).length >= TRAN_HOC.sap) continue;
    const o = k.sap[h] = k.sap[h] && typeof k.sap[h] === 'object' ? k.sap[h] : { n: 0 }; o.n += n; if (o.n >= 2) o.t = t; }
  for (const x of Object.keys(luot.chan || {})) tangHoc(k.chan, x, 1, TRAN_HOC.chan);   // số lần chạy có thấy lệnh này bị chặn
  let luu = true; try { localStorage.setItem(khoaHoc(), JSON.stringify(k)); } catch (e) { luu = false; }
  return Object.assign(soanHoSoHoc(k), { luu });
}

// kho → bản nháp ho-so.json + các dòng cho báo cáo. Mỗi mục chỉ có khi đủ căn cứ (ngưỡng ghi trong _nguon).
function soanHoSoHoc(k) {
  const h = location.hostname, L = k.lan_chay, lc = n => n + '/' + L + ' lần chạy';
  const ho_so = { ten: h + ' (ITA tự học)', ten_mien: h, post_cho_qua: [] }, ng = {};
  ng.ten_mien = 'tên máy trên thanh địa chỉ khi chạy, ' + L + ' lần chạy từ ' + k.tu + ' đến ' + k.den;
  ng.ten = 'tên tạm do ITA đặt — người duyệt đổi thành tên dự án';
  const tuyen = Object.entries(k.tuyen).sort((a, b) => b[1] - a[1]);
  // gốc đường dẫn: ≥ 3 màn và ≥ 90 % màn cùng một gốc khác «/» (một màn lạc như trang đăng nhập không xoá mất đề xuất)
  const tl = tuyen.length ? tuyen[0][1] / k.so_man : 0;
  if (k.so_man >= 3 && tuyen.length && tuyen[0][0] !== '/' && tl >= 0.9) { ho_so.goc_duong_dan = tuyen[0][0]; ng.goc_duong_dan = tuyen[0][1] + '/' + k.so_man + ' màn đã kiểm (' + Math.round(tl * 100) + ' %) bắt đầu bằng ' + tuyen[0][0] + ' (' + lc(L) + '; ngưỡng: ≥ 3 màn và ≥ 90 % cùng một gốc)'; }
  const bu = Object.entries(k.buoc).sort((a, b) => b[1] - a[1]), os = Object.entries(k.os);
  if (bu.length && !os.length) { ho_so.kieu_app = 'rest-buoc'; ng.kieu_app = 'máy chủ trả danh sách bước kèm cờ «được làm» ({action, allowed}) ở: ' + bu.slice(0, 3).map(([g, n]) => g + ' (' + lc(n) + ')').join(', '); }
  else if (os.length && !bu.length) { ho_so.kieu_app = 'openslides'; ng.kieu_app = 'app gọi ' + os.map(([g, n]) => g + ' (' + lc(n) + ')').join(', ') + '. Muốn đọc quyền thì người duyệt phải thêm /system/auth/who-am-i vào post_cho_qua'; }
  // nơi đọc vai: đường dẫn có dáng phiên (session, me, profile, auth…), hoặc khoá tên chắc là tên tài khoản và được đọc ở ≥ 2 màn.
  // Xếp: dáng phiên trước, rồi số màn có gọi, rồi số lần chạy — một bản ghi (đơn vị, phòng ban có name + permissions) chỉ hiện ở màn của nó.
  const ph = Object.entries(k.phien).filter(([g, o]) => DUONG_PHIEN.test(g) || (o.nguoi && (o.man || 0) >= 2))
    .sort((a, b) => DUONG_PHIEN.test(b[0]) - DUONG_PHIEN.test(a[0]) || (b[1].man || 0) - (a[1].man || 0) || b[1].lan - a[1].lan)[0];
  if (ph) {
    const [g, o] = ph;
    ho_so.ghi_that = { phien: { duong_dan: g, vai: o.vai, ten: o.ten }, vai: Object.fromEntries(o.ma.map(x => [x, ''])) };
    ng['ghi_that.vai'] = 'mã trong khoá «' + o.vai + '», thấy ở ' + lc(o.lan) + '. Tên vai để trống: lấy từ tài liệu dự án, ITA không đoán';
    ng.ghi_that = 'GET ' + g + ' trả khoá «' + o.vai + '» (mảng mã) và khoá «' + o.ten + '» (chuỗi) — ' + lc(o.lan) + ', đọc ở ' + (o.man || 0) + ' màn' + (DUONG_PHIEN.test(g) ? '' : ' (đường dẫn không có dáng phiên: người duyệt kiểm lại)') + '. Bản nháp không có ghi_that.ten_mien nên cửa ghi thật vẫn đóng';
  }
  const sc = Object.values(k.sap).filter(o => o && o.t && o.n >= 2).sort((a, b) => b.n - a.n)[0], sapChung = sc ? [sc.t, sc.n] : null;
  if (sapChung) { ho_so.mau_man_loi = reTxt(sapChung[0]); ng.mau_man_loi = 'dòng chữ nói về lỗi đầu tiên trong vùng chính, giống nhau trên ' + sapChung[1] + ' màn sập (ngưỡng: ≥ 2 màn)'; }
  const chan = Object.entries(k.chan).sort((a, b) => b[1] - a[1]);
  ng.post_cho_qua = 'ITA cố ý để trống, không tự cho lệnh ghi nào đi. ' + (chan.length ? 'Lệnh ghi đã bị chặn khi chạy (người duyệt xét lệnh nào chỉ đọc, ví dụ tìm kiếm, rồi mới thêm): ' + chan.slice(0, 10).map(([x, n]) => x + ' (' + lc(n) + ')').join(', ') : 'Chưa thấy lệnh ghi nào bị chặn');
  ho_so._nguon = ng;
  ho_so._hoc = { ban: PHIEN_BAN, lan_chay: L, tu: k.tu, den: k.den, ghi_chu: 'Bản nháp ITA tự soạn từ quan sát. Chưa duyệt: xem từng dòng _nguon, sửa, rồi lưu vào du-an/<tên dự án>/ho-so.json' };
  // dòng cho báo cáo, kèm đối chiếu với hồ sơ đang dùng (nếu đã nạp hồ sơ thật)
  const dang = window.__itaHoSo && !window.__itaHoSo.giao_dien_thuan ? window.__itaHoSo : null;
  const chuanSo = x => JSON.stringify(x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort()) : x);   // không phụ thuộc thứ tự khoá
  const lay = (o, d) => d.split('.').reduce((x, y) => x == null ? x : x[y], o);
  const soVoi = (d, v) => !dang ? '' : lay(dang, d) == null ? 'hồ sơ chưa có' : chuanSo(lay(dang, d)) === chuanSo(v) ? 'khớp' : 'khác (hồ sơ: ' + String(typeof lay(dang, d) === 'string' ? lay(dang, d) : JSON.stringify(lay(dang, d))).slice(0, 80) + ')';
  // mã vai: hồ sơ thật có bảng vai đầy đủ, ITA chỉ thấy vai của tài khoản đã chạy → so «đã thấy N/M mã, có trong hồ sơ»
  const soVai = v => { const b = ((dang.ghi_that || {}).vai) || null; if (!b) return 'hồ sơ chưa có'; const ma = Object.keys(v), co = ma.filter(x => x in b), la = ma.filter(x => !(x in b));
    return (la.length ? 'khác — ' : 'khớp — ') + co.length + '/' + Object.keys(b).length + ' mã của hồ sơ đã thấy' + (la.length ? '; mã hồ sơ không có: ' + la.join(', ') : ''); };
  // chữ màn lỗi: hồ sơ thật là một mẫu (biểu thức) → khớp khi mẫu của hồ sơ nhận đúng chữ ITA đã thấy
  const soMau = t => { if (!dang.mau_man_loi) return 'hồ sơ chưa có'; try { return new RegExp(dang.mau_man_loi, 'i').test(t) ? 'khớp — mẫu của hồ sơ nhận chữ này' : 'khác (hồ sơ: ' + String(dang.mau_man_loi).slice(0, 80) + ')'; } catch (e) { return 'khác (mẫu của hồ sơ không đọc được)'; } };
  // một dòng mỗi mục; tên đọc được + khoá trong ho-so.json. «phiên» gộp một dòng (đường dẫn, khoá vai, khoá tên cùng một căn cứ)
  const TEN = { 'ghi_that.vai': 'Mã vai đã thấy', ten_mien: 'Tên máy', goc_duong_dan: 'Gốc đường dẫn của app', kieu_app: 'Kiểu app', 'ghi_that.phien': 'Nơi đọc vai của tài khoản', mau_man_loi: 'Chữ màn báo lỗi', post_cho_qua: 'Lệnh ghi được cho đi' };
  const dong = [['ten_mien', 'ten_mien', h, h]];
  for (const d of ['goc_duong_dan', 'kieu_app', 'mau_man_loi']) if (d in ho_so) dong.push([d, d, ho_so[d], d === 'mau_man_loi' ? sapChung[0] : ho_so[d]]);   // chữ màn báo lỗi: hiện nguyên chữ, không hiện dấu \ của biểu thức
  if (ho_so.ghi_that) { const p = ho_so.ghi_that.phien; dong.push(['ghi_that.phien', 'ghi_that', p, 'GET ' + p.duong_dan + ' · vai: ' + p.vai + ' · tên: ' + p.ten], ['ghi_that.vai', 'ghi_that.vai', ho_so.ghi_that.vai, Object.keys(ho_so.ghi_that.vai).join(', ')]); }
  dong.push(['post_cho_qua', 'post_cho_qua', [], 'để trống']);
  return {
    ho_so, lan_chay: L, doi_chieu: !!dang,
    dong: dong.map(([d, n, v, hien]) => ({ khoa: d, ten: TEN[d] || d, gia_tri: String(hien), can_cu: ng[n] || '', so_voi: d === 'ghi_that.vai' && dang ? soVai(v) : d === 'mau_man_loi' && dang ? soMau(hien) : d === 'post_cho_qua' && dang ? ((dang.post_cho_qua || []).length ? 'khác — hồ sơ cho ' + dang.post_cho_qua.length + ' lệnh đi, ITA cố ý không đề xuất lệnh nào' : 'khớp') : soVoi(d, v) })),
    chua_hoc: ['tên vai trong tài liệu (chỉ có mã vai)', 'vai dạng đối tượng ({id, name}, {authority}) — chưa đọc', 'tên người viết liền chữ thường trong đường dẫn ở chỗ khác ngoài sau users / account / nhân viên… — xem bản nháp trước khi lưu', 'lệnh ghi nào an toàn để cho qua', 'màn «việc chung» mọi vai đều thấy', 'tiền tố tên tài khoản', 'mã yêu cầu sửa', 'có bật kiểm lưu form hay không'],
  };
}
// ita.hoc(): xem bản nháp từ kho (không cần chạy lại); ita.hoc('xoa'): quên mọi thứ đã học trên tên máy này
function hocLenh(lenh) {
  if (lenh === 'xoa') { try { localStorage.removeItem(khoaHoc()); } catch (e) {} console.info('[ita] Đã quên mọi điều tự học trên ' + location.hostname + '.'); return null; }
  const k = docKhoHoc(); if (!k) { console.info('[ita] Chưa học được gì trên ' + location.hostname + '. Chạy kiểm một lần rồi gõ lại ita.hoc().'); return null; }
  const r = soanHoSoHoc(k);
  console.table(r.dong.map(x => ({ 'mục': x.ten + ' (' + x.khoa + ')', 'giá trị': x.gia_tri, 'căn cứ': x.can_cu, ...(r.doi_chieu ? { 'so với hồ sơ': x.so_voi } : {}) })));
  return r.ho_so;
}
