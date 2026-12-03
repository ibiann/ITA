/* ============================================================= *
 * 3c. GHI THẬT — THEO VAI (bản 1.9)                               *
 * Bộ cấu hình «ghi-that»: lượt ngang (thời gian mở mọi màn của vai) *
 * + lượt dọc (bấm thật từng bước vai được làm, đọc lại chặng).     *
 * Cửa ghi: GHI_THAT (10-la-chan.js). Đáp án: bảng bước tài liệu    *
 * quy trình đã nạp (QT_TL, bộ đọc quy-trinh-md). Hồ sơ dự án khai: *
 *   "ghi_that": { "ten_mien": [...], "phien": { "duong_dan",        *
 *                 "vai", "ten" } }                                  *
 * Không khai thì bộ này không chạy được (máy kiểm vẫn chỉ đọc).    *
 * ============================================================= */
let GT_PHIEN = null;   // { ten, vai: [mã], ten_vai: [tên], luc } — vai của tài khoản theo máy chủ, đọc lúc xác nhận
const KEY_GT_VAI = 'ita.gt.vai.v1';   // vai đã chạy ghi thật trên tên miền này (để báo «vai chưa chạy»)

// tên của một mã vai: theo ghi_that.vai của hồ sơ dự án, rồi theo bảng vai (mục 4) của tài liệu: «AC-TLQL» → «Trợ lý Quân lực»
function tenVaiTL(ma) {
  const bang = ((window.__itaHoSo || {}).ghi_that || {}).vai || {};   // hồ sơ dự án nối mã máy chủ → tên vai trong tài liệu (khi tài liệu ghi mã khác máy chủ)
  if (bang[ma]) return String(bang[ma]);
  for (const d of (QT_TL || [])) for (const v of (d.vai || [])) if (v.ma === ma && v.ten) return v.ten.replace(/\s*\([^)]*\)\s*$/, '').trim();
  return '';
}
// «Ai thực hiện» của bước bỏ điều kiện đơn vị trong ngoặc: «Ban DQTV, Bộ CHQS cấp tỉnh (thuộc cấp trên của chủ hồ sơ)» → tên
const tenAi = s => String(s || '').replace(/\s*\([^()]*\)\s*$/, '').trim();
const HE_TU_LAM_GT = /^hệ thống tự làm$/i;
// bước tài liệu giao cho một trong các tên vai
function buocCuaVai(tenVai) {
  const ten = new Set((tenVai || []).map(x => canon(x)));
  const ra = [];
  for (const d of (QT_TL || [])) for (const b of (d.buoc || [])) if (b.ma && ten.has(canon(tenAi(b.ai)))) ra.push(Object.assign({ qt: d.ma, tep: d.tep }, b));
  return ra;
}
// mọi tên vai có bước người bấm trong tài liệu
function moiVaiTL() {
  const s = new Set();
  for (const d of (QT_TL || [])) for (const b of (d.buoc || [])) { const t = tenAi(b.ai); if (t && !HE_TU_LAM_GT.test(t)) s.add(t); }
  return [...s].sort((a, b) => a.localeCompare(b, 'vi'));
}
const khoaGtVai = () => KEY_GT_VAI + '|' + location.hostname;
const docVaiDaChay = () => { try { return JSON.parse(localStorage.getItem(khoaGtVai()) || '[]') || []; } catch (e) { return []; } };
function ghiVaiDaChay(tenVai, tk) {
  const ds = docVaiDaChay().filter(x => !tenVai.includes(x.ten));
  for (const t of tenVai) ds.push({ ten: t, tk: tk || '', luc: new Date().toLocaleString('vi-VN') });
  try { localStorage.setItem(khoaGtVai(), JSON.stringify(ds.slice(-200))); } catch (e) {}
}

// Đọc vai của phiên từ máy chủ (lệnh GET chỉ đọc khai ở hồ sơ dự án). Lỗi → { loi }.
async function docPhienGT() {
  const p = ((window.__itaHoSo || {}).ghi_that || {}).phien || {};
  if (!p.duong_dan) return { loi: 'hồ sơ dự án chưa khai ghi_that.phien.duong_dan' };
  try {
    const r = await fetch(p.duong_dan, { credentials: 'include', headers: { accept: 'application/json' } });
    if (!r.ok) return { loi: 'GET ' + p.duong_dan + ' trả HTTP ' + r.status };
    const j = await r.json(), lay = k => String(k || '').split('.').reduce((o, x) => o == null ? o : o[x], j);
    const vai = [].concat(lay(p.vai || 'roles') || []).map(String);
    return { ten: String(lay(p.ten || 'fullName') || ''), vai, ten_vai: [...new Set(vai.map(tenVaiTL).filter(Boolean))], luc: new Date().toLocaleString('vi-VN') };
  } catch (e) { return { loi: 'không đọc được ' + p.duong_dan + ': ' + e.message }; }
}

// Hộp xác nhận một lần trước lần chạy ghi thật. Trả true khi người dùng đồng ý; khi đó mở GHI_THAT.duyet cho lần chạy này.
async function xacNhanGhiThat() {
  GHI_THAT.duyet = false; GT_PHIEN = null;
  if (NAP_HUA) { try { await Promise.race([NAP_HUA, new Promise(r => setTimeout(r, 10000))]); } catch (e) {} }   // kho trình duyệt treo thì thôi chờ sau 10 giây
  if (!tenMienGhiThat()) {
    const g = ((window.__itaHoSo || {}).ghi_that || {}).ten_mien;
    window.alert('[ITA] Không chạy «Ghi thật — theo vai».\n\nTên máy chủ «' + location.hostname + '» không có trong ghi_that.ten_mien của hồ sơ dự án' + (g ? ' (' + g.join(', ') + ')' : ' (hồ sơ chưa khai ghi_that)') + '.\nMáy kiểm vẫn chặn mọi lệnh ghi ở đây.');
    return false;
  }
  if (!QT_TL) { window.alert('[ITA] Không chạy «Ghi thật — theo vai»: chưa có tài liệu quy trình (bảng bước) nào được nạp, nên không có đáp án để đối chiếu.'); return false; }
  const ph = await docPhienGT();
  const tenVai = ph.loi ? [] : ph.ten_vai, buoc = buocCuaVai(tenVai), soQT = new Set(buoc.map(b => b.qt)).size;
  const dong = ph.loi ? 'Vai: chưa đọc được (' + ph.loi + ') — chỉ chạy lượt ngang và đối chiếu chỉ đọc'
    : 'Tài khoản: ' + (ph.ten || TK || '(không rõ tên)') + '\nVai: ' + (tenVai.join(', ') || ph.vai.join(', ') + ' (tài liệu không có tên vai này)') + '\nTài liệu giao cho vai này: ' + buoc.length + ' bước / ' + soQT + ' quy trình';
  const ok = window.confirm('⚠ GHI THẬT · ' + location.hostname + '\n\n' + dong + '\n\nCông cụ sẽ bấm thật các bước vai này được làm (mỗi quy trình tối đa ' + cfgHienTai({ __bo: 'ghi-that' }).soHoSoMoiQT + ' bước), điền dữ liệu như người dùng nhập, và gửi lên máy chủ.\nBấm OK để chạy, Cancel để thôi.');
  if (!ok) return false;
  GT_PHIEN = ph.loi ? { loi: ph.loi, vai: [], ten_vai: [] } : ph;
  GHI_THAT.duyet = true;
  if (tenVai.length) ghiVaiDaChay(tenVai, ph.ten || TK);
  nk('xác nhận ghi thật', location.hostname + ' · ' + (tenVai.join(', ') || '(không rõ vai)'));
  return true;
}
