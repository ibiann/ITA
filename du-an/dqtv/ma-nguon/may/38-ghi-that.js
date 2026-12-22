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
let GT_PHIEN = null;   // { ten, vai: [mã], ten_vai: [tên], ban, luc } — vai của tài khoản và bản web đang chạy theo máy chủ, đọc lúc xác nhận
let GT_NGUON_APP = null;   // _nguon của trang-thai-quy-trinh.json: đáp án phía app lấy từ commit nào

// Gắn chỗ app khai khác tài liệu (lech_app, sinh từ mã app) vào từng bước tài liệu. Gọi ở 70-nap.js, ngay sau khi nạp tài liệu.
function ganLechApp(tt) {
  GT_NGUON_APP = (tt && tt._nguon) || null;
  for (const d of QT_TL || []) for (const b of d.buoc || []) { const x = (((tt || {}).lech_app || {})[d.ma] || {})[b.ma]; if (x) b.app = x; }
}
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
// các tên vai của một bước: «AC-CHT/AC-CTV/…» (nhiều mã) tách theo «/», mã nào có trong ghi_that.vai thì đổi ra tên
function vaiCuaBuoc(b) {
  const t = tenAi(b.ai); if (!t) return [];
  const ds = /^[A-Za-z][\w-]*(\/[A-Za-z][\w-]*)+$/.test(t) ? t.split('/') : [t];
  // tài liệu ghi tên vai cấp xã; «hồ sơ thuộc đơn vị cấp khác thì người làm là người giữ vai ấy ở đơn vị đó» → thêm vai cùng khoá ở cấp khác
  return [...new Set(ds.concat((b.app || {}).vai_cap || []).map(x => tenVaiTL(x.trim()) || x.trim()))];
}
// bước tài liệu giao cho một trong các tên vai
function buocCuaVai(tenVai) {
  const ten = new Set((tenVai || []).map(x => canon(x)));
  const ra = [];
  for (const d of (QT_TL || [])) for (const b of (d.buoc || [])) if (b.ma && vaiCuaBuoc(b).some(v => ten.has(canon(v)))) ra.push(Object.assign({ qt: d.ma, tep: d.tep }, b));
  return ra;
}
// mọi tên vai có bước người bấm trong tài liệu
function moiVaiTL() {
  const s = new Set();
  for (const d of (QT_TL || [])) for (const b of (d.buoc || [])) for (const t of vaiCuaBuoc(b)) if (t && !HE_TU_LAM_GT.test(t)) s.add(t);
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
    let ban = null; const db = window.__itaHoSo.ghi_that.duong_ban; if (db) try { const v = await fetch(db, { credentials: 'include', headers: { accept: 'application/json' } }); if (v.ok) ban = await v.json(); } catch (e) {}   // không đọc được thì báo cáo ghi «không rõ»
    return { ban, ten: String(lay(p.ten || 'fullName') || ''), vai, ten_vai: [...new Set(vai.map(tenVaiTL).filter(Boolean))], luc: new Date().toLocaleString('vi-VN') };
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
  // không biết vai thì không biết bước nào là của tài khoản: KHÔNG mở cửa ghi, chỉ chạy lượt ngang (chỉ đọc)
  const ghi = !ph.loi && tenVai.length > 0;
  const dong = ph.loi ? 'Vai: chưa đọc được (' + ph.loi + ')'
    : 'Tài khoản: ' + (ph.ten || TK || '(không rõ tên)') + '\nVai: ' + (tenVai.join(', ') || ph.vai.join(', ') + ' (chưa có trong bảng vai của hồ sơ dự án)') + (ghi ? '\nTài liệu giao cho vai này: ' + buoc.length + ' bước / ' + soQT + ' quy trình' : '');
  const viec = ghi ? 'Công cụ sẽ bấm thật các bước của vai này (mỗi quy trình tối đa ' + cfgHienTai({ __bo: 'ghi-that' }).soHoSoMoiQT + ' bước), điền dữ liệu như người dùng nhập, và gửi lên máy chủ.'
    : 'KHÔNG GHI: không rõ vai nên công cụ chỉ chạy lượt ngang (đo thời gian mở màn), mọi lệnh ghi vẫn bị chặn.';
  const ok = window.confirm((ghi ? '⚠ GHI THẬT · ' : 'Ghi thật — theo vai · ') + location.hostname + '\n\n' + dong + '\n\n' + viec + '\nBấm OK để chạy, Cancel để thôi.');
  if (!ok) return false;
  GT_PHIEN = ph.loi ? { loi: ph.loi, vai: [], ten_vai: [] } : ph;
  GHI_THAT.duyet = ghi;
  nk('xác nhận ghi thật', location.hostname + ' · ' + (tenVai.join(', ') || '(không rõ vai)') + (ghi ? '' : ' · không ghi'));
  return true;
}
