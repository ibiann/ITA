/* ============================================================= *
 * 0. LÁ CHẮN — cài ngay khi nạp (bản 3.5)                         *
 * Bình thường cho qua hết (người dùng vẫn làm việc bình thường).   *
 * Chỉ chặn ghi khi: đang chạy kiểm, hoặc có lượt chạy dở sau khi   *
 * trang tải lại (chặn luôn cả lệnh ứng dụng gửi lúc tải trang).    *
 * ============================================================= */
// Lệnh POST được để đi khi đang chặn ghi: đúng các đường dẫn khai ở hồ sơ dự án (post_cho_qua), cùng tên miền,
// so cả đường dẫn (bỏ phần ?…). Không có hồ sơ thì không POST nào được đi. PUT/PATCH/DELETE luôn chặn.
const postDuocDi = (m, u) => {
  if (!/^POST$/i.test(m || '')) return false;
  let x; try { x = new URL(String(u), location.href); } catch (e) { return false; }
  return x.origin === location.origin && ((window.__itaHoSo || {}).post_cho_qua || []).includes(x.pathname.replace(/\/+$/, ''));
};
// GHI THẬT: lệnh ghi của app được đi khi đủ BỐN điều — người dùng đã xác nhận ở lần chạy này (duyet),
// công cụ đang ở trong cú bấm một bước của lượt dọc (mo), tên máy chủ nằm đúng trong ghi_that.ten_mien của hồ sơ dự án,
// và đường dẫn lệnh có một đoạn đúng bằng mã hồ sơ đang bấm (hoSo). Không so với mã bước: DQTV đặt tên địa chỉ khác mã bước
// («approveQualification» gửi tới «…/duyet»). Lệnh ghi khác trong lúc đó (đo đếm, hồ sơ khác) vẫn bị chặn. Biến nằm trong khối mã (không gắn lên window) để trang không tự mở được.
const GHI_THAT = { duyet: false, mo: false, hoSo: '' };
const tenMienGhiThat = () => { const g = (window.__itaHoSo || {}).ghi_that; return !!g && Array.isArray(g.ten_mien) && g.ten_mien.includes(location.hostname); };
const cacDoan = duong => String(duong).split('/').map(x => { try { return decodeURIComponent(x); } catch (e) { return x; } });
const khopHoSo = (duong, hoSo) => !!hoSo && cacDoan(duong).includes(hoSo);
// Mã hồ sơ của một lệnh đọc: đoạn cuối đường dẫn, chỉ khi chính phản hồi có khoá …id mang giá trị đó. Màn danh sách («/api/award-cases») → ''.
const maHoSo = (duong, j) => { const ma = cacDoan(duong).filter(Boolean).pop();
  const co = (o, sau) => !!o && typeof o === 'object' && sau <= 6 && Object.keys(o).some(k => (/id$/i.test(k) && o[k] !== null && typeof o[k] !== 'object' && String(o[k]) === ma) || co(o[k], sau + 1));
  return ma && co(j, 0) ? ma : ''; };
const ghiThatQua = u => {
  if (!GHI_THAT.duyet || !GHI_THAT.mo || !tenMienGhiThat()) return false;
  let x; try { x = new URL(String(u), location.href); } catch (e) { return false; }
  return x.origin === location.origin && khopHoSo(x.pathname, GHI_THAT.hoSo);
};

if (!window.__itaLaChan) (function caiLaChan() {
  const LC = window.__itaLaChan = { som: document.readyState === 'loading', quyetDinh: null, chan: [], seen: new Set() };
  const abs = u => { try { return new URL(String(u), location.href).href; } catch (e) { return String(u); } };
  const ghiChat = (m, u) => (!/^(GET|HEAD|OPTIONS)$/i.test(m || 'GET') && !postDuocDi(m, u)) ? 'block' : 'ok';
  LC.ghiChat = ghiChat;
  try { const r = JSON.parse(localStorage.getItem('ita.run.v1') || 'null'); if (r && Date.now() - r.ts < 6 * 3600e3) LC.quyetDinh = ghiChat; } catch (e) {}
  const xet = (m, u) => {
    LC.seen.add(abs(u)); const f = LC.quyetDinh; if (!f) return 'ok';
    let r; try { r = f(m || 'GET', String(u)); } catch (e) { r = 'block'; }
    if (r === 'block') { LC.chan.push(String(m).toUpperCase() + ' ' + String(u).replace(location.origin, '').slice(0, 80)); if (LC.chan.length > 200) LC.chan.shift(); }
    return r;
  };
  LC.xet = xet;
  const F0 = window.fetch;
  if (F0) window.fetch = function (input, init) {
    const url = String((input && input.url) || input), m = (init && init.method) || (input && input.method) || 'GET';
    if (xet(m, url) === 'block') { const e = new TypeError('itaAudit: lá chắn chặn ' + m); e.__ita = true; return Promise.reject(e); }
    return F0.apply(this, arguments);
  };
  const XO0 = XMLHttpRequest.prototype.open, XS0 = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (m, u) { this.__lcM = m; this.__lcU = String(u); return XO0.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function () {
    if (xet(this.__lcM, this.__lcU) === 'block') {
      try { Object.defineProperty(this, 'readyState', { value: 4, configurable: true }); Object.defineProperty(this, 'status', { value: 0, configurable: true }); } catch (e) {}
      setTimeout(() => { try { this.dispatchEvent(new Event('readystatechange')); this.dispatchEvent(new Event('error')); this.dispatchEvent(new Event('loadend')); } catch (e) {} }, 0);
      return;
    }
    return XS0.apply(this, arguments);
  };
  const NB0 = window.Navigator && Navigator.prototype.sendBeacon;
  if (NB0) Navigator.prototype.sendBeacon = function (u) { if (xet('POST', u) === 'block') return false; return NB0.apply(this, arguments); };
  const FS0 = HTMLFormElement.prototype.submit;
  HTMLFormElement.prototype.submit = function () { if (xet(this.getAttribute('method') || 'get', this.action || location.href) === 'block') return; return FS0.apply(this, arguments); };
  window.addEventListener('submit', e => { const f = e.target; if (!f || f.tagName !== 'FORM') return;
    if (xet(f.getAttribute('method') || 'get', f.action || location.href) === 'block') { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
})();
const LC = window.__itaLaChan;

// Chuẩn hoá chữ để so: NFC, chữ thường, kiểu bỏ dấu mới (xóa→xoá, hủy→huỷ, khóa→khoá)
const DAU_CU_MOI = [['òa', 'oà'], ['óa', 'oá'], ['ỏa', 'oả'], ['õa', 'oã'], ['ọa', 'oạ'], ['òe', 'oè'], ['óe', 'oé'], ['ỏe', 'oẻ'], ['õe', 'oẽ'], ['ọe', 'oẹ'],
  ['ùy', 'uỳ'], ['úy', 'uý'], ['ủy', 'uỷ'], ['ũy', 'uỹ'], ['ụy', 'uỵ']];
function canon(s) { let t = String(s == null ? '' : s).normalize('NFC').toLowerCase(); for (const [a, b] of DAU_CU_MOI) if (t.includes(a)) t = t.split(a).join(b); return t; }
// 3.6: nguyên tắc vi phạm của từng loại lỗi (hiện trong "mẫu lỗi")
const NGUYEN_TAC = {
  du_lieu_nhay_cam: 'Bảo mật: không hiển thị thông tin hạ tầng, câu lệnh, mật khẩu/token',
  api_loi: 'Lỗi hệ thống — Bên B sửa', js_loi: 'Lỗi hệ thống — Bên B sửa', api_cham: 'Phản hồi chậm — cần trạng thái đang tải/skeleton',
  quy_trinh_loi: 'Đúng nghiệp vụ & phân quyền: vai nào ở trạng thái nào thấy nút nào',
  chu_la: 'Hiển thị nhãn cho người đọc, không lộ biến kỹ thuật', ma_enum_lo: 'Hiển thị nhãn cho người đọc, không lộ mã trạng thái',
  phan_tram_vo_ly: 'Đúng dữ liệu: phần trăm trong khoảng 0–100', so_dong_vuot_tong: 'Đúng dữ liệu: số dòng không vượt tổng', nghi_ngo_so_lech: 'Đúng dữ liệu: số trên thẻ khớp nguồn',
  rong_nhung_api_loi: 'Trạng thái lỗi phải khác trạng thái trống', van_dang_tai: 'Hiển thị trạng thái hệ thống: không treo ở "đang tải"',
  tran_ngang: 'Không cuộn ngang cả trang (WCAG 1.4.10 chỉ xét ở khổ 320px)', tieu_de_bi_cat: 'Không mất thông tin: tiêu đề bị cắt phải xem được đầy đủ',
  cat_chu_khong_tooltip: 'Không mất thông tin: chữ bị cắt "…" cần tooltip hoặc xuống dòng', chuoi_dai_khong_ngat: 'Layout chịu được dữ liệu xấu: chuỗi dài phải ngắt dòng',
  o_khong_nhan: 'WCAG 1.3.1 / 4.1.2: ô nhập cần nhãn', wcag_loi: 'WCAG 2.2 A/AA (axe-core): mỗi luật vi phạm một dòng, kèm mục WCAG', gio_khong_chuan: 'Nhất quán: ngày giờ dạng dd/mm/yyyy hh:mm, không hiện chuỗi máy', truong_loi: 'Kiểm kê trường: xem danh mục trường',
  dinh_dang_ngay_tron: 'Nhất quán: một định dạng ngày trong toàn hệ thống', dinh_dang_so_tron: 'Nhất quán: một kiểu phân cách hàng nghìn',
  tieu_de_lech_menu: 'Nhất quán điều hướng: tiêu đề màn khớp mục menu', nut_chinh_nhieu: 'Một hành động chính mỗi màn',
  chan_ghi: 'Màn chỉ xem không nên tự gửi lệnh ghi', chan_ghi_nut: 'Nút gửi lệnh ghi ngay khi bấm: cần hỏi xác nhận hoặc mở form', gia_loi_doc: 'Trạng thái lỗi: tải dữ liệu thất bại thì màn phải báo lỗi, không hiện «trống», không treo, không trắng', o_nhap: 'Tìm kiếm/lọc phải trả đúng kết quả và báo trống rõ ràng',
};
// Căn cứ của từng phép kiểm giao diện chung. Chỉ «sự việc», «chuẩn», «đặc tả» được tính mức (cao / trung bình / thấp).
// «tự đặt» = ngưỡng hay luật do người viết công cụ đặt, chưa có tài liệu dự án nào nói: chỉ GHI NHẬN, không tính là lỗi.
const SU_VIEC = 'sự việc', CHUAN = 'chuẩn', DAC_TA = 'đặc tả', TU_DAT = 'tự đặt';
// [gom chữ] phép kiểm có TC KHUNG-CHUNG.<ma> trong danh mục TC dự án đã nạp → căn cứ «đặc tả» (Sai); dự án không có TC đó → luật công cụ (Cần xem)
const tcDuAn = (ma, mo_ta) => { const DM = window.__itaDanhMucTC || (typeof DM_V7 !== 'undefined' && DM_V7);
  return DM && (DM.tc || []).some(t => t[0] === 'KHUNG-CHUNG.' + ma) ? [DAC_TA, 'TC của dự án KHUNG-CHUNG.' + ma + ': ' + mo_ta] : [TU_DAT, mo_ta + ' — luật công cụ đặt, danh mục TC của dự án không nói điều này']; };
const CHU_LOI_MAY = /\b(NaN|undefined|null|\[object Object\]|Infinity|Invalid Date)\b/;
const CAN_CU_KIEM = {
  api_loi: [SU_VIEC, 'máy chủ trả mã lỗi (HTTP ≥ 400) hoặc lỗi mạng'],
  js_loi: [SU_VIEC, 'trang báo lỗi JavaScript'],
  du_lieu_nhay_cam: [SU_VIEC, 'màn hiện thông tin hạ tầng, câu lệnh, mật khẩu hoặc khoá'],
  rong_nhung_api_loi: [SU_VIEC, 'máy chủ báo lỗi nhưng màn hiện «trống»'],
  // ITA làm hỏng lệnh đọc dữ liệu của màn (như mất mạng) rồi mở lại màn; chỉ phản ứng sai rõ ràng mới là sự việc
  gia_loi_doc: v => /^(hiện «trống»|treo|màn trắng)/.test(v) ? [SU_VIEC, 'lệnh đọc dữ liệu đã thất bại mà màn ' + (/^treo/.test(v) ? 'vẫn quay «đang tải» sau 10 giây' : /^màn trắng/.test(v) ? 'trắng, không hiện gì' : 'báo «không có dữ liệu»: người dùng tưởng không có dữ liệu')] : [TU_DAT, 'tải dữ liệu thất bại nhưng không thấy thông báo lỗi — kỳ vọng do công cụ đặt'],
  so_dong_vuot_tong: [SU_VIEC, 'số dòng hiện ra lớn hơn tổng do chính màn đó ghi'],
  chu_la: v => CHU_LOI_MAY.test(v) ? [SU_VIEC, 'màn hiện giá trị lỗi của máy (NaN, undefined, [object Object]…)'] : /[a-z][A-Z]|\b[A-Z]+_[A-Z]/.test(v) ? tcDuAn('MA_CHUA_DICH', 'không có giá trị dạng mã máy (CHỮ_HOA_GẠCH, camelCase)') : [TU_DAT, 'chữ giống tên biến ({…}): công cụ đoán'],
  ma_enum_lo: () => tcDuAn('MA_CHUA_DICH', 'không có giá trị dạng mã máy (CHỮ_HOA_GẠCH, camelCase)'),
  cat_chu_khong_tooltip: () => tcDuAn('CHU_CAT', 'chữ bị cắt «…» phải rê chuột thấy đủ, hoặc xuống dòng'),
  tieu_de_lech_menu: () => tcDuAn('TIEU_DE_MENU', 'tiêu đề màn trùng tên mục menu'),
  van_dang_tai: [SU_VIEC, 'màn vẫn còn phần tử «đang tải» sau 10 giây khi mạng đã im (treo)'],
  dinh_dang_ngay_tron: () => tcDuAn('THOI_DIEM', 'ngày giờ dạng dd/mm/yyyy hh:mm'),
  gio_khong_chuan: () => tcDuAn('THOI_DIEM', 'ngày giờ dạng dd/mm/yyyy hh:mm, không có chuỗi ISO thô'),
  quy_trinh_loi: [DAC_TA, 'luật khai trong cấu hình dacTa'],
  o_khong_nhan: [CHUAN, 'WCAG 2.2 SC 1.3.1, 4.1.2: ô nhập phải có tên đọc được bằng máy (label, aria-label, title)'],
  wcag_loi: () => [CHUAN, 'WCAG 2.2 mức A/AA, đo bằng axe-core ' + ((window.axe || {}).version || '') + ' (bộ luật wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa)'],
  tran_ngang: () => innerWidth <= 320 ? [CHUAN, 'WCAG 2.2 SC 1.4.10 (khổ ' + innerWidth + 'px)'] : [1366, 1920].includes(innerWidth) ? tcDuAn('TRAN_NGANG', 'trang không rộng hơn cửa sổ (khổ ' + innerWidth + 'px)') : [TU_DAT, 'cuộn ngang ở khổ ' + innerWidth + 'px; WCAG 1.4.10 xét ở 320px'],
};
const canCuKiem = (k, v) => { const x = CAN_CU_KIEM[k]; return (typeof x === 'function' ? x(v) : x) || [TU_DAT, 'ngưỡng hoặc luật do công cụ đặt, chưa có tài liệu dự án']; };
// [tầng] chữ kết luận theo căn cứ — T1 sự việc / T2 chuẩn / T3 đặc tả dự án → «Sai»; T4 chuẩn chung (≥3 hệ thiết kế) → «Lệch chuẩn»;
// T5 số đông trong app → «Không thống nhất»; tự đặt hoặc ITA không chắc (cần xác nhận) → «Cần xem». Bộ lọc «Cần xem» chỉ HẠ, không nâng.
const CHUNG = 'chuẩn chung', TRONG_APP = 'trong app';
const KL_CC = { [SU_VIEC]: 'Sai', [CHUAN]: 'Sai', [DAC_TA]: 'Sai', [CHUNG]: 'Lệch chuẩn', [TRONG_APP]: 'Không thống nhất', [TU_DAT]: 'Cần xem' };
// [gom chữ] chữ HIỆN của mọi bảng kết quả: bốn chữ kết luận + «Đạt» / «Chưa thử được». Mã nội bộ cũ giữ nguyên (sắp xếp, đếm), chỉ đổi chữ hiện.
const CHU_HIEN = { 'SAI': 'Sai', 'LỆCH': 'Sai', 'KHÁC KHAI BÁO': 'Sai', 'CẢNH BÁO': 'Cần xem', 'GHI NHẬN': 'Cần xem', 'CẦN XEM': 'Cần xem', 'ĐẠT': 'Đạt', 'CHƯA KIỂM': 'Chưa thử được', 'CHƯA THỬ': 'Chưa thử được', 'LỚP 4': 'Chưa thử được' };
const chuHien = k => CHU_HIEN[k] || k;
const THU_HIEN = ['Sai', 'Lệch chuẩn', 'Không thống nhất', 'Cần xem', 'Chưa thử được', 'Đạt'];
const demHien = a => { const n = {}; for (const x of a) { const c = chuHien(x.kq); n[c] = (n[c] || 0) + 1; } return THU_HIEN.filter(c => n[c]).map(c => c + ' ' + n[c]).join(' · '); };
const HANG_KL = { 'Sai': 3, 'Lệch chuẩn': 2, 'Không thống nhất': 1, 'Cần xem': 0 };
const ketLuanCC = (k, v, khongChac) => khongChac ? 'Cần xem' : KL_CC[canCuKiem(k, v)[0]] || 'Cần xem';
const coCanCu = (k, v) => ['Sai', 'Lệch chuẩn'].includes(KL_CC[canCuKiem(k, v)[0]]);   // chỉ «Sai» / «Lệch chuẩn» được tính mức
// Khoá chỉ dùng trong lúc chạy, không lưu vào trình duyệt (mở ghi)
const KHONG_LUU = { chanGhi: 1, mucQuyTrinh: 1, moiTruongKiemThu: 1 };
const locLuu = o => { const r = {}; for (const k in (o || {})) if (!KHONG_LUU[k]) r[k] = o[k]; return r; };

