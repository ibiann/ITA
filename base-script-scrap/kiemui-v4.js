/*
 * KIỂM UI — bộ kiểm giao diện tự động (dán Console) · bản 4.0
 * ------------------------------------------------------------------
 * Dựng trên "DQTV — bộ kiểm giao diện tự động, bản 3" (bản PM). Giữ nguyên cách dùng,
 * bảng điều khiển và các lệnh dqtv.* — có thêm tên chung kiemUI.* (hai tên là một).
 *
 * Dùng:  Đăng nhập xong → F12 → Console → dán cả tệp → Enter → bảng điều khiển hiện góc phải.
 *        Lần đầu trên một hệ thống mới: bấm "Thăm dò" để xem công cụ có nhận đúng menu/bảng chưa.
 *        Bấm "Chạy". Xong vào thẻ "Kết quả" xem theo MẪU LỖI hoặc theo màn, xuất HTML/CSV/JSON.
 *
 * AN TOÀN — luôn chỉ đọc, không có công tắc mở ghi:
 *   • Chặn mọi lệnh ghi: fetch, XHR, sendBeacon, WebSocket, form submit. Chỉ POST tới đăng nhập/làm mới phiên
 *     được qua; POST tìm kiếm được qua nhưng ghi vào "post_cho_qua". PUT/PATCH/DELETE luôn chặn.
 *   • Lệnh mạng đi vòng bộ chặn (thư viện giữ sẵn fetch từ trước) được PHÁT HIỆN và cảnh báo — không chặn được.
 *   • Không bấm nút/đường dẫn hành động (Ký, Trình, Xoá… so chữ đã chuẩn hoá Unicode, cả link và nút;
 *     đường dẫn có đoạn /xoa, /delete, /ky, /approve… cũng không đi vào).
 *   • Khoá tên miền (tenMienDuocChay / tenMienCam, so khớp chính xác). Cấu hình an toàn KHÔNG lưu sang lần sau.
 *   • Mọi thứ cài vào trang được gỡ trong finally, kể cả khi lỗi sớm. Không ghi mật khẩu khi ghi kịch bản.
 *
 * Bản 4.0 so với bản PM:
 *   An toàn ...... bịt 15 lỗ chốt chặn (xem đánh giá), bỏ chế độ mở ghi (mucQuyTrinh 2/3 bị bỏ qua, có cảnh báo)
 *   Phép kiểm .... dữ liệu nhạy cảm · bộ lọc vô tác dụng · tìm kiếm so nội dung trước/sau + từng dòng ·
 *                  thông báo trống nhận rộng hơn · chuỗi dài không ngắt · chữ bị cắt không tooltip ·
 *                  định dạng ngày/số trộn · mã enum lộ ra · tiêu đề lệch menu · nhiều nút chính ·
 *                  HỆ THỐNG THIẾT KẾ toàn app (cỡ chữ, màu, bo góc, đổ bóng, lệch lưới 4px, cùng nhãn khác kiểu nút) ·
 *                  NGÔN TỪ toàn app (một từ hai cách viết, khác hoa/thường, lẫn tiếng Anh, Unicode tổ hợp)
 *   Kết quả ...... một thang mức độ cho cả màn và ô nhập (cao / trung bình / thấp) + lý do "can_xac_nhan" ·
 *                  GOM THEO MẪU LỖI (một lỗi component trên 20 màn = 1 dòng) kèm nguyên tắc vi phạm · độ phủ
 *   Dùng lại ..... gói ngôn ngữ vi/en · hồ sơ dự án vài dòng · thăm dò cấu trúc trước khi quét ·
 *                  điểm dừng gắn với người đăng nhập
 *
 * Lệnh Console (dqtv.* hoặc kiemUI.*):
 *   chay()  tamDung()  tiep()  dung()  chayLaiLoi()  thamDo()
 *   duAn('dqtv') hoặc duAn({ ten, ngonNgu, tenMienDuocChay, ... })   — chọn/khai hồ sơ dự án
 *   cauHinh()  dat(khoa, giaTri)  hoSo('nhanh'|'day-du'|'bao-mat')  xuatCauHinh()  nhapCauHinh(s)  datLai()
 *   xuat('html'|'csv'|'csv-man'|'json')   ghi() / dungGhi()   vai()   bang()   xoaDuLieu()
 */

(function () {
'use strict';
const PHIEN_BAN = '4.0';
const PANEL_ID = 'kiemui-panel-host';

/* ============================================================= *
 * 1. GÓI NGÔN NGỮ — chữ phụ thuộc ngôn ngữ của hệ thống được kiểm *
 * ============================================================= */
const EN_CAM = 'logout|log out|sign out|delete|remove|destroy|save|submit|create|add|new|approve|reject|sign|send|resend|publish|archive|restore|reset|import|export|download|upload|print|cancel|confirm|update|edit|assign|transfer|lock|unlock|activate|deactivate|disable|enable|complete|finish|duplicate|copy|share|accept|decline';
const GOI = {
  vi: {
    // Viết theo kiểu bỏ dấu mới (oà, oá, uý…); chữ trên trang được chuẩn hoá về cùng kiểu trước khi so
    camBam: 'đăng xuất|thoát|xoá|xoá bỏ|ký|ký số|trình|trình ký|gửi|gửi lại|lưu|lưu nháp|duyệt|phê duyệt|tạo|tạo mới|thêm|thêm mới|xuất|xuất file|tải về|tải xuống|tải lên|in|huỷ|huỷ bỏ|từ chối|trả lại|rút về|nộp|đồng ý|xác nhận|chuyển|chuyển tiếp|giao việc|phân công|điều động|cập nhật|sửa|chỉnh sửa|nhập|đặt lại|khôi phục|khoá|mở khoá|đóng hồ sơ|kết thúc|hoàn thành|phát hành|ban hành|tiếp nhận|thu hồi|bàn giao|nhân bản|sao chép|kích hoạt|vô hiệu hoá|chấp nhận|ghi nhận|kết luận|chia sẻ|đánh dấu|' + EN_CAM,
    dangXuat: 'đăng xuất|thoát|logout|log out|sign out',
    trong: /Chưa có|Không có (dữ liệu|kết quả|bản ghi|việc|hồ sơ)|Không tìm thấy|Không có .{0,30}(khớp|phù hợp|nào)|0 kết quả|Danh sách trống|No (data|results|records)/i,
    dangTai: /^(Đang tải|Đang xử lý|Loading)/i,
    tienToTrangThai: /^(đã|chờ|đang|chưa|quá hạn|sắp|hết|bị|tất cả)(\s|$)/i,
    oTim: /tìm|lọc|tra cứu|họ tên|họ và tên|(^|\s)mã(\s|$)|số hiệu|search|filter/i,
    tong: /(?:tổng(?: cộng| số)?\s*:?\s*|hiện\s*\d[\d.]*\s*\/\s*|trên\s*tổng\s*)(\d[\d.]*)|(\d[\d.]*)\s*(?:kết quả|bản ghi)\b/i,
    giaTriTim: [
      { giaTri: 'Nguyễn', ten: 'có dấu' },
      { giaTri: 'nguyen', ten: 'không dấu', phaiRaNhuCoDau: 'Nguyễn' },
      { giaTri: 'zzqx_khong_ton_tai_9871', ten: 'không tồn tại', phaiRong: true },
      { giaTri: '  Nguyễn  ', ten: 'thừa khoảng trắng', phaiRaNhuCoDau: 'Nguyễn' },
    ],
    han: /(?:hạn(?: xử lý| hoàn thành| giải quyết)?|thời hạn)\s*:?\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/i, hanThuTu: 'dmy',
    nhanQuaHan: /quá hạn|trễ hạn/i,
    tuNgoai: /^(save|cancel|delete|edit|submit|search|search\.\.\.|loading|loading\.\.\.|close|back|next|previous|settings|dashboard|logout|login|sign in|confirm|update|create|add|add new|remove|filter|reset|export|import|download|upload|view|details|actions?|status|no data|select|choose|apply|clear)$/i,
    soKieu: 'vi', locale: 'vi-VN',
  },
  en: {
    camBam: EN_CAM,
    dangXuat: 'logout|log out|sign out',
    trong: /No (data|results|records|items)|Nothing (here|found)|0 results|is empty/i,
    dangTai: /^(Loading|Please wait)/i,
    tienToTrangThai: /^(all|open|closed|pending|draft|approved|rejected|completed|cancel+ed|active|inactive|overdue|due|archived)(\s|$)/i,
    oTim: /search|filter|find|name|code|(^|\s)id(\s|$)/i,
    tong: /(?:total\s*:?\s*|of\s+)(\d[\d,]*)|(\d[\d,]*)\s*(?:results?|records?|items?)\b/i,
    giaTriTim: [
      { giaTri: 'John', ten: 'common' },
      { giaTri: 'zzqx_not_exist_9871', ten: 'not exist', phaiRong: true },
      { giaTri: '  John  ', ten: 'extra spaces', phaiRaNhuCoDau: 'John' },
    ],
    han: /(?:due(?: date)?|deadline)\s*:?\s*(\d{4})-(\d{2})-(\d{2})/i, hanThuTu: 'ymd',
    nhanQuaHan: /overdue|late/i,
    tuNgoai: null,
    soKieu: 'en', locale: 'en-US',
  },
};

/* ============================================================= *
 * 2. HỒ SƠ DỰ ÁN CÓ SẴN — sang hệ thống khác chỉ cần vài dòng      *
 * ============================================================= */
const DU_AN_CO_SAN = {
  dqtv: { tenDuAn: 'DQTV', ngonNgu: 'vi', tienToDuongDan: '/dqtv' },
};

/* ============================================================= *
 * 3. CẤU HÌNH MẶC ĐỊNH                                           *
 * ============================================================= */
const MAC_DINH = {
  /* --- hồ sơ dự án --- */
  tenDuAn: '',                  // tên hiện trên bảng và báo cáo
  ngonNgu: 'vi',                // 'vi' | 'en' — chọn gói chữ cấm bấm, câu báo trống, ô tìm, giá trị tìm thử
  tenMienDuocChay: [],          // vd ['dqtv-dev.lancs.vn'] — CHỈ chạy trên tên miền khớp CHÍNH XÁC. [] = không khoá (có cảnh báo)
  tenMienCam: [],               // vd ['dqtv.gov.vn'] — KHÔNG BAO GIỜ chạy trên các tên miền này
  tienToDuongDan: '',           // vd '/dqtv' — bỏ khỏi đường dẫn khi đặt tên màn
  vungMenu: null,               // selector thanh menu nếu tự dò sai, vd 'aside.sidebar'
  vungChinh: null,              // selector vùng nội dung chính nếu tự dò sai, vd '#content'
  nguoiChay: '',                // tự ghi tên/vai đang chạy; trống thì tự đoán
  chuCamThem: [],               // chữ hành động riêng của nghiệp vụ, vd ['Điều quân']
  cauTrongThem: [],             // câu báo trống riêng, vd ['Chưa phát sinh'] hoặc /chưa phát sinh/i

  /* --- phạm vi duyệt menu / tab --- */
  chiMenu: null, boQuaMenu: null, doSauTab: 2, maxTabMoiMan: 25, moHoSoDau: true,

  /* --- thử ô nhập và kiểm đầu ra --- */
  thuOTim: true,
  giaTriTim: null,              // null = lấy theo gói ngôn ngữ
  thuOChon: 6, thuBaoMat: false,

  /* --- kiểm giao diện toàn app --- */
  kiemThietKe: true,            // thống kê cỡ chữ, màu, bo góc, khoảng cách, kiểu nút
  kiemNgonTu: true,             // một từ hai cách viết, hoa/thường, lẫn ngôn ngữ, Unicode tổ hợp
  chuanDS: { coChuToiDa: 6, mauChuToiDa: 8, mauNenToiDa: 10, boGocToiDa: 4, doBongToiDa: 3, luoi: 4, nutChinhToiDa: 1, mauMoiMan: 900 },

  /* --- lớp kiểm quy trình (chỉ đọc) --- */
  dacTa: null,
  // dacTa = {
  //   trangThai: ['Dự thảo','Trình ký','Đã ký','Hoàn thành','Trả lại'],
  //   vaiChon: '.user-role', vaiText: /Vai trò:\s*(.+)/,
  //   quyTac: [ { trangThai:'Dự thảo', vai:/Cán bộ/, phaiCo:['Trình ký','Sửa'], khongDuocCo:['Phê duyệt'] } ],
  //   quaHan: { nhan:/Quá hạn|Trễ hạn/ },   // có ngày hạn đã qua mà không thấy nhãn này → lỗi
  // }
  kichBan: [], chiChayKichBan: false,

  /* --- kỹ thuật --- */
  waitMax: 10000, idle: 600, slowMs: 3000,
  choPhepPost: /\/(auth|login|token|refresh|session)\b/i,   // chỉ POST
  choPhepPostTimKiem: /\/search\b|\/query\b/i,             // chỉ POST, có ghi lại; null = chặn
};

/* ============================================================= *
 * 4. LƯU / ĐỌC CẤU HÌNH — chỉ lưu khoá an toàn                   *
 * ============================================================= */
const KEY_CFG = 'kiemui.cfg.v4', KEY_CKPT = 'kiemui.ckpt.v4', KEY_LAST = 'kiemui.last.v4';
const hoaChuoi = o => JSON.stringify(o, (k, v) => v instanceof RegExp ? { $re: v.source, f: v.flags } : v);
const doChuoi = s => JSON.parse(s, (k, v) => (v && v.$re !== undefined) ? new RegExp(v.$re, v.f || '') : v);
function docCfgLuu() { try { const s = localStorage.getItem(KEY_CFG); return s ? locKhoa(doChuoi(s)).ok : {}; } catch (e) { return {}; } }
function luuCfg(o) { try { localStorage.setItem(KEY_CFG, hoaChuoi(o)); } catch (e) { console.warn('[kiemui] Không lưu được cấu hình: ' + e.message); } }

const KIEU = {
  tenDuAn: 'string', ngonNgu: 'string', tenMienDuocChay: 'object', tenMienCam: 'object', tienToDuongDan: 'string',
  vungMenu: 'string?', vungChinh: 'string?', nguoiChay: 'string', chuCamThem: 'object', cauTrongThem: 'object',
  chiMenu: 'RegExp?', boQuaMenu: 'RegExp?', doSauTab: 'number', maxTabMoiMan: 'number', moHoSoDau: 'boolean',
  thuOTim: 'boolean', giaTriTim: 'object?', thuOChon: 'number', thuBaoMat: 'boolean',
  kiemThietKe: 'boolean', kiemNgonTu: 'boolean', chuanDS: 'object',
  dacTa: 'object?', kichBan: 'object', chiChayKichBan: 'boolean',
  waitMax: 'number', idle: 'number', slowMs: 'number', choPhepPost: 'RegExp', choPhepPostTimKiem: 'RegExp?',
};
// Khoá thuộc bản PM cũ đã bị bỏ vì là công tắc mở ghi — đặt vào sẽ bị từ chối
const KHOA_BI_BO = { chanGhi: 1, mucQuyTrinh: 1, moiTruongKiemThu: 1, tienToKiemThu: 1 };
// Đường dẫn ghi giả định để kiểm biểu thức choPhepPost không quá rộng
const MAU_GHI = ['/', '/api', '/api/save', '/api/v1/items/1', '/api/units/1/delete', '/x'];
function kiemKieu(k, v) {
  if (KHOA_BI_BO[k]) return '"' + k + '" đã bị bỏ ở bản 4 (công cụ luôn chỉ đọc)';
  const t = KIEU[k]; if (!t) return 'không có khóa cấu hình tên "' + k + '"';
  if (v == null) return t.endsWith('?') ? '' : '"' + k + '" không được để trống';
  const base = t.replace('?', '');
  if (base === 'RegExp') {
    if (!(v instanceof RegExp)) return '"' + k + '" phải là RegExp, vd /abc/i';
    if ((k === 'choPhepPost' || k === 'choPhepPostTimKiem') && MAU_GHI.some(u => { v.lastIndex = 0; return v.test(u); })) return '"' + k + '" quá rộng — khớp cả đường dẫn ghi thông thường';
    return '';
  }
  if (base === 'object') return typeof v === 'object' ? '' : '"' + k + '" phải là mảng/đối tượng';
  if (k === 'ngonNgu' && !GOI[v]) return 'ngonNgu chỉ nhận: ' + Object.keys(GOI).join(', ');
  return typeof v === base ? '' : '"' + k + '" phải là ' + base;
}
function locKhoa(o) {
  const ok = {}, loi = [];
  for (const k in (o || {})) { const e = kiemKieu(k, o[k]); if (e) loi.push(e); else ok[k] = o[k]; }
  return { ok, loi };
}

const HO_SO = {
  'nhanh':  { moHoSoDau: false, thuOTim: false, thuOChon: 0, doSauTab: 1 },
  'day-du': { moHoSoDau: true, thuOTim: true, thuOChon: 6, doSauTab: 2 },
  'bao-mat':{ moHoSoDau: true, thuOTim: true, thuBaoMat: true },
};

// Cấu hình đang dùng = mặc định ← đã lưu ← DQTV_MAC_DINH / DQTV_CONFIG (chỉ dùng cho phiên này, không lưu) ← tham số
function cfgHienTai(over) {
  const phien = Object.assign({}, window.DQTV_MAC_DINH || {}, window.DQTV_CONFIG || {}, window.KIEMUI_CONFIG || {});
  const a = locKhoa(phien), b = locKhoa(over || {});
  const luu = docCfgLuu();
  const C = Object.assign({}, MAC_DINH, luu, a.ok, b.ok, { __loiCauHinh: [...a.loi, ...b.loi] });
  C.chuanDS = Object.assign({}, MAC_DINH.chuanDS, luu.chuanDS || {}, a.ok.chuanDS || {}, b.ok.chuanDS || {});
  return C;
}
const goiCua = C => GOI[C.ngonNgu] || GOI.vi;

/* ============================================================= *
 * 5. CHUẨN HOÁ CHỮ                                               *
 * ============================================================= */
// Đưa về NFC, chữ thường, kiểu bỏ dấu mới (hóa→hoá, hủy→huỷ) để Xoá/Xóa và chữ tổ hợp (NFD) so được với nhau
const DAU_CU_MOI = [['òa', 'oà'], ['óa', 'oá'], ['ỏa', 'oả'], ['õa', 'oã'], ['ọa', 'oạ'], ['òe', 'oè'], ['óe', 'oé'], ['ỏe', 'oẻ'], ['õe', 'oẽ'], ['ọe', 'oẹ'],
  ['ùy', 'uỳ'], ['úy', 'uý'], ['ủy', 'uỷ'], ['ũy', 'uỹ'], ['ụy', 'uỵ']];
function canon(s) { let t = String(s == null ? '' : s).normalize('NFC').toLowerCase(); for (const [a, b] of DAU_CU_MOI) if (t.includes(a)) t = t.split(a).join(b); return t; }
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
const cut = (s, n = 80) => { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n) + '…' : s; };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tuDieu = (ds) => new RegExp('(?<![\\p{L}\\d])(' + ds + ')(?![\\p{L}\\d])', 'iu');
const reEsc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ============================================================= *
 * 6. MỨC ĐỘ VÀ NGUYÊN TẮC — một thang cho cả màn và ô nhập        *
 * ============================================================= */
const RANK = { 'cao': 3, 'trung bình': 2, 'thấp': 1 };
const top = arr => arr.reduce((a, b) => ((RANK[b] || 0) > (RANK[a] || 0) ? b : a), '');
const MUC = {
  du_lieu_nhay_cam: 'cao',
  api_loi: v => (/(^|\| )(5\d\d|NETERR)/.test(v) ? 'cao' : 'trung bình'),
  quy_trinh_loi: v => (/⚠/.test(v) ? 'cao' : 'trung bình'),
  js_loi: 'trung bình', chu_la: 'trung bình', ma_enum_lo: 'trung bình', phan_tram_vo_ly: 'trung bình',
  rong_nhung_api_loi: 'trung bình', van_dang_tai: 'trung bình', so_dong_vuot_tong: 'trung bình',
  tran_ngang: 'thấp', tieu_de_bi_cat: 'thấp', cat_chu_khong_tooltip: 'thấp', chuoi_dai_khong_ngat: 'thấp',
  o_khong_nhan: 'thấp', dinh_dang_ngay_tron: 'thấp', dinh_dang_so_tron: 'thấp', tieu_de_lech_menu: 'thấp',
  nut_chinh_nhieu: 'thấp', api_cham: 'thấp', chan_ghi: 'thấp', nghi_ngo_so_lech: 'thấp',
};
const CAN_XN = {
  nghi_ngo_so_lech: 'số trên màn có thể do giao diện tự tính',
  chan_ghi: 'màn tự gửi lệnh ghi khi chỉ mở xem — có thể là đánh dấu đã đọc/thống kê',
  api_loi: v => (v.split(' | ').every(s => /^404 /.test(s)) ? '404 có thể chỉ là "chưa có dữ liệu" — mở màn xem vùng đó hiển thị gì' : ''),
  dinh_dang_so_tron: 'dấu chấm/phẩy có thể là số thập phân',
  tieu_de_lech_menu: 'tên khác nhưng có thể cùng nghĩa',
  nut_chinh_nhieu: 'kiểm bằng mắt nút nào là hành động chính',
};
const NGUYEN_TAC = {
  du_lieu_nhay_cam: 'Bảo mật: không hiển thị thông tin hạ tầng, câu lệnh, mật khẩu/token',
  api_loi: 'Lỗi hệ thống — dev sửa', js_loi: 'Lỗi hệ thống — dev sửa', api_cham: 'Phản hồi < 1–3 giây (Doherty) — cần skeleton/tiến trình',
  quy_trinh_loi: 'Đúng nghiệp vụ & phân quyền: vai nào ở trạng thái nào thấy nút nào',
  chu_la: 'Hiển thị nhãn cho người đọc, không lộ biến kỹ thuật', ma_enum_lo: 'Hiển thị nhãn cho người đọc, không lộ mã trạng thái',
  phan_tram_vo_ly: 'Đúng dữ liệu: phần trăm trong khoảng 0–100', so_dong_vuot_tong: 'Đúng dữ liệu: số dòng không vượt tổng',
  nghi_ngo_so_lech: 'Đúng dữ liệu: số trên thẻ khớp nguồn',
  rong_nhung_api_loi: 'Trạng thái lỗi phải khác trạng thái trống', van_dang_tai: 'Hiển thị trạng thái hệ thống (Nielsen #1): không treo ở "đang tải"',
  tran_ngang: 'WCAG 1.4.10 Reflow: không cuộn ngang cả trang', tieu_de_bi_cat: 'Không mất thông tin: tiêu đề bị cắt phải xem được đầy đủ',
  cat_chu_khong_tooltip: 'Không mất thông tin: chữ bị cắt "…" cần tooltip hoặc xuống dòng', chuoi_dai_khong_ngat: 'Layout chịu được dữ liệu xấu: chuỗi dài phải ngắt dòng',
  o_khong_nhan: 'WCAG 1.3.1 / 4.1.2: ô nhập cần nhãn', dinh_dang_ngay_tron: 'Nhất quán: một định dạng ngày trong toàn hệ thống',
  dinh_dang_so_tron: 'Nhất quán: một kiểu phân cách hàng nghìn', tieu_de_lech_menu: 'Nhất quán điều hướng: tiêu đề màn khớp mục menu (Jakob)',
  nut_chinh_nhieu: 'Một hành động chính mỗi màn (Von Restorff, Hick)', chan_ghi: 'Màn chỉ xem không nên tự ghi',
  o_nhap: 'Tìm kiếm/lọc phải trả đúng kết quả và báo trống rõ ràng',
};
const LOAI_PHAN_TU = ['tieu_de_bi_cat', 'cat_chu_khong_tooltip', 'chuoi_dai_khong_ngat', 'o_khong_nhan', 'ma_enum_lo'];
const CHECK = Object.keys(MUC);
const val = (o, k, v) => (typeof o[k] === 'function' ? o[k](v) : o[k]) || '';

/* ============================================================= *
 * 7. TIỆN ÍCH DOM (dùng chung cho Chạy và Thăm dò)                *
 * ============================================================= */
function taoTienIch(C, P) {
  const vis = e => {
    if (!e || !e.getBoundingClientRect) return false; if (e.closest && e.closest('#' + PANEL_ID)) return false;
    const r = e.getBoundingClientRect(); if (r.width <= 0 || r.height <= 0) return false;
    const cs = getComputedStyle(e); return cs.visibility !== 'hidden' && cs.display !== 'none';
  };
  const txt = e => (e.innerText || e.textContent || '').trim().replace(/\s+/g, ' ');
  const cls = e => (e.getAttribute && e.getAttribute('class')) || '';
  const desc = e => !e ? '(không có)' : e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (cls(e) ? '.' + cls(e).trim().split(/\s+/).slice(0, 2).join('.') : '');
  let SB = null;
  const side = () => {
    if (C.vungMenu) { const e = document.querySelector(C.vungMenu); return e && vis(e) ? e : null; }
    if (SB && SB.isConnected && vis(SB)) return SB;
    const c = [...document.querySelectorAll('nav, aside, [class*=sidebar], [class*=Sidebar], [class*=side-nav], [class*=sidenav], [role=navigation]')]
      .filter(e => vis(e) && e.getBoundingClientRect().left < 200 && e.getBoundingClientRect().width < 420)
      .sort((a, b) => b.querySelectorAll('a,button').length - a.querySelectorAll('a,button').length)[0];
    if (c && c.querySelectorAll('a,button').length >= 3) return (SB = c);
    // Menu không dùng nav/aside: tìm khối dọc bên trái có nhiều mục bấm được (a, button, role=link/menuitem, onclick)
    const BAM = 'a,button,[role=link],[role=menuitem],[onclick]';
    let best = null, n = 0;
    for (const el of document.querySelectorAll('div,ul')) {
      if (el.closest('#' + PANEL_ID)) continue;
      const r = el.getBoundingClientRect();
      if (r.left > 40 || r.width > 420 || r.width < 120 || r.height < 300) continue;
      const k = el.querySelectorAll(BAM).length; if (k > n) { n = k; best = el; }
    }
    return (SB = n >= 3 ? best : null);
  };
  let MB = null;
  const mainEl = () => {
    const e = (C.vungChinh && document.querySelector(C.vungChinh)) || document.querySelector('main, [role=main], #main, [class*=main-content], [class*=page-content]');
    if (e) return e;
    if (MB && MB.isConnected && vis(MB)) return MB;
    // Không có thẻ main: lấy khối lớn nhất không chứa thanh menu
    const sb = side();
    const cand = [...document.body.children, ...[...document.body.children].flatMap(c => [...c.children])]
      .filter(x => x.id !== PANEL_ID && vis(x) && !(sb && (x === sb || x.contains(sb) || sb.contains(x))) && !/^(SCRIPT|STYLE|HEADER|FOOTER|NAV|ASIDE)$/.test(x.tagName));
    const area = x => { const r = x.getBoundingClientRect(); return r.width * r.height; };
    MB = cand.sort((a, b) => area(b) - area(a))[0] || null;
    return MB || document.body;
  };
  const inDialog = e => !!e.closest('dialog,[role=dialog],[role=alertdialog]');
  const viNum = s => {
    const c = String(s).replace(/[^\d.,\-]/g, ''); if (!c) return NaN;
    if (P.soKieu === 'en') return parseFloat(c.replace(/,/g, ''));
    return parseFloat(/,\d+$/.test(c) || /\.\d{3}(\D|$)/.test(c) ? c.replace(/\./g, '').replace(',', '.') : c.replace(/,/g, ''));
  };
  const labelOf = el => {
    const l = (el.id && document.querySelector('label[for="' + CSS.escape(el.id) + '"]')) || el.closest('label');
    const by = el.getAttribute('aria-labelledby'); const byT = by && by.split(/\s+/).map(i => document.getElementById(i)).filter(Boolean).map(txt).join(' ');
    return (el.getAttribute('aria-label') || byT || (l && txt(l)) || el.placeholder || el.title || el.name || '').trim();
  };
  const pointer = el => { for (let e = el, i = 0; e && i < 4; e = e.parentElement, i++) { if (e.matches && e.matches('a[href],button,[role=button],[role=link],[onclick],[tabindex]')) return true; if (getComputedStyle(e).cursor === 'pointer') return true; } return false; };
  const isLoading = () => {
    const m = mainEl();
    if ([...m.querySelectorAll('[aria-busy=true],[class*=spinner],[class*=Spinner],[class*=skeleton],[class*=Skeleton]')].some(vis)) return true;
    const w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT); let n, k = 0;
    while ((n = w.nextNode()) && k++ < 3000) { const t = n.nodeValue.trim(); if (t.length < 40 && P.dangTai.test(t) && vis(n.parentElement)) return true; }
    return false;
  };
  const bang = () => [...mainEl().querySelectorAll('table')].filter(x => vis(x) && !inDialog(x)).sort((a, b) => b.rows.length - a.rows.length)[0];
  // Chữ ký thành phần: thẻ + tối đa 2 class có nghĩa (bỏ hậu tố băm của CSS module) — để gom lỗi theo component
  const kyHieu = e => {
    const ks = cls(e).trim().split(/\s+/).filter(Boolean).map(c => c.replace(/__[\w-]+$/, '').replace(/[-_][a-z0-9]{5,}$/i, ''))
      .filter(c => /^[a-z][\w-]{1,30}$/i.test(c) && !/^(css|sc|jsx|tw)-/i.test(c)).slice(0, 2);
    return e.tagName.toLowerCase() + (ks.length ? '.' + ks.join('.') : '');
  };
  return { vis, txt, cls, desc, side, mainEl, inDialog, viNum, labelOf, pointer, isLoading, bang, kyHieu };
}

// Người / vai đang đăng nhập (đọc từ màn và phiên — không xuất token)
function nhanNguoiChay(C, U) {
  const r = { tu_khai: C.nguoiChay || '' };
  const d = C.dacTa;
  if (d && d.vaiChon) { const e = document.querySelector(d.vaiChon); if (e && U.vis(e)) r.vai = U.txt(e).slice(0, 60); }
  if (!r.vai && d && d.vaiText) { const m = (document.body.innerText || '').match(d.vaiText); if (m) r.vai = (m[1] || m[0]).trim().slice(0, 60); }
  r.tren_man = [...document.querySelectorAll('header [class*=user],header [class*=User],header [class*=account],header [class*=profile],[class*=user-name],[class*=userName],[class*=username],[class*=UserMenu],[class*=user-menu],[aria-label*="tài khoản" i],[aria-label*="account" i]')]
    .filter(U.vis).map(U.txt).find(t => t && t.length < 80) || '';
  try {
    for (const st of [localStorage, sessionStorage]) for (let i = 0; i < st.length; i++) {
      if (/^kiemui\./.test(st.key(i))) continue;
      const m = (st.getItem(st.key(i)) || '').match(/eyJ[\w-]+\.(eyJ[\w-]+)\.[\w-]*/); if (!m) continue;
      let b = m[1].replace(/-/g, '+').replace(/_/g, '/'); while (b.length % 4) b += '=';
      const p = JSON.parse(decodeURIComponent(escape(atob(b))));
      const pick = ['name', 'preferred_username', 'username', 'email', 'role', 'roles', 'vai_tro'].filter(k => p[k] != null)
        .map(k => k + ': ' + cut(Array.isArray(p[k]) ? p[k].join(', ') : p[k], 60));
      if (p.realm_access && p.realm_access.roles) pick.push('roles: ' + cut(p.realm_access.roles.join(', '), 80));
      if (pick.length) { r.tu_phien = pick.join(' · '); break; }
    }
  } catch (e) { /* phiên không phải JWT — bỏ qua */ }
  r.khoa = cut(r.tu_khai || r.tu_phien || r.vai || r.tren_man || '(không rõ)', 120);
  return r;
}

function kiemTenMien(C) {
  const h = location.hostname;
  const khop = ds => (ds || []).some(x => x instanceof RegExp ? x.test(h) : String(x).toLowerCase() === h.toLowerCase());
  if (khop(C.tenMienCam)) return { chan: 'Tên miền ' + h + ' nằm trong tenMienCam — dừng để an toàn' };
  if ((C.tenMienDuocChay || []).length && !khop(C.tenMienDuocChay)) return { chan: 'Tên miền ' + h + ' không nằm trong tenMienDuocChay — dừng để an toàn' };
  return { canhBao: (C.tenMienDuocChay || []).length ? '' : 'Chưa khoá tên miền (tenMienDuocChay) — hãy chắc chắn ' + h + ' không phải hệ thống thật' };
}

/* ============================================================= *
 * 8. CỜ ĐIỀU KHIỂN                                               *
 * ============================================================= */
const CO = { dung: false, tamDung: false, dangChay: false, tienDo: '', ghiKichBan: null };

/* ============================================================= *
 * 9. LÕI KIỂM                                                    *
 * ============================================================= */
async function dqtvAudit(over, trangThaiTiep) {
  const C = cfgHienTai(over), P = goiCua(C), U = taoTienIch(C, P);
  const { vis, txt, cls, side, mainEl, inDialog, viNum, labelOf, pointer, isLoading, bang, kyHieu } = U;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const SKIP = tuDieu(canon([P.camBam, ...(C.chuCamThem || []).map(reEsc)].join('|')));
  const NAV_SKIP = tuDieu(canon(P.dangXuat));
  const camBam = t => SKIP.test(canon(t));
  const cauTrongKhop = text => (C.cauTrongThem || []).some(p => (p instanceof RegExp ? p.test(text) : canon(text).includes(canon(p))));
  const tenTrang = u => C.tienToDuongDan ? String(u).replace(new RegExp('^' + reEsc(C.tienToDuongDan)), '') : String(u);
  const giaTriTim = C.giaTriTim || P.giaTriTim;

  /* ---------- [chốt] tên miền — kiểm TRƯỚC khi cài gì vào trang ---------- */
  const tm = kiemTenMien(C);
  if (tm.chan) throw new Error(tm.chan);
  const canhBao = [];
  if (tm.canhBao) canhBao.push(tm.canhBao);
  (C.__loiCauHinh || []).forEach(e => canhBao.push('Bỏ qua cấu hình: ' + e));
  const NGUOI = nhanNguoiChay(C, U);

  /* ---------- trạng thái ---------- */
  const LOG = [], ERR = [], BLOCK = [], POSTOK = [], RUNERR = [], BYPASS = [], WS_CHAN = { n: 0 };
  const res = (trangThaiTiep && trangThaiTiep.res) || [];
  const inputs = (trangThaiTiep && trangThaiTiep.inputs) || [];
  const DS = (trangThaiTiep && trangThaiTiep.ds) || { coChu: {}, mauChu: {}, mauNen: {}, boGoc: {}, doBong: {}, lechLuoi: {}, nut: {} };
  const NT = (trangThaiTiep && trangThaiTiep.nt) || { tu: {}, nhan: {}, ngoai: {}, nfd: {}, ngay: {} };
  const scen = [], skipped = [], missing = [];
  const VISITED = new Set((trangThaiTiep && trangThaiTiep.visited) || []);
  const DA_XONG = new Set((trangThaiTiep && trangThaiTiep.xong) || []);
  const ghiLoi = (o, e) => RUNERR.push({ o: cut(o, 80), loi: cut((e && e.message) || e, 160) });
  let inflight = 0, pendingJson = 0, lastNet = Date.now();

  /* ---------- [chốt] bộ chặn mạng ---------- */
  const short = u => String(u).replace(location.origin, '').split('?')[0].slice(0, 60);
  const absUrl = u => { try { return new URL(String(u), location.href).href; } catch (e) { return String(u); } };
  const SEEN = new Set();
  const isWriteM = m => !/^(GET|HEAD|OPTIONS)$/i.test(m || 'GET');
  const decide = (m, url) => {
    if (!isWriteM(m)) return 'ok';
    if (/^POST$/i.test(m) && C.choPhepPost && C.choPhepPost.test(url)) return 'ok';
    if (/^POST$/i.test(m) && C.choPhepPostTimKiem && C.choPhepPostTimKiem.test(url)) { POSTOK.push(m + ' ' + short(url)); return 'ok'; }
    BLOCK.push(String(m).toUpperCase() + ' ' + short(url)); return 'block';
  };
  const of = window.fetch, XO = XMLHttpRequest.prototype.open, XS = XMLHttpRequest.prototype.send, oe = console.error;
  const NB = window.Navigator && Navigator.prototype.sendBeacon;
  const WSS = window.WebSocket && WebSocket.prototype.send;
  const FS = HTMLFormElement.prototype.submit;
  const formWrite = f => isWriteM(f.getAttribute('method') || 'get');
  const onSubmit = e => { const f = e.target;
    if (f && f.tagName === 'FORM' && formWrite(f)) { e.preventDefault(); e.stopImmediatePropagation();
      BLOCK.push('FORM ' + (f.getAttribute('method') || '').toUpperCase() + ' ' + short(f.action || location.href)); } };
  const onErr = e => {
    const msg = (e.message || (e.reason && (e.reason.message || e.reason)) || '') + '';
    if ((e.reason && e.reason.__kiemui) || msg.includes('kiemui:')) return;   // lỗi do công cụ chặn ghi — không tính là lỗi app
    ERR.push('JS: ' + msg);
  };
  let PO = null;

  function caiChan() {
    window.fetch = function (input, init) {
      const url = String((input && input.url) || input), m = (init && init.method) || (input && input.method) || 'GET';
      SEEN.add(absUrl(url));
      if (decide(m, url) === 'block') { const e = new TypeError('kiemui: chặn ' + m); e.__kiemui = true; return Promise.reject(e); }
      const t0 = performance.now(); inflight++;
      const p = of.apply(this, arguments);   // trả promise gốc ngay, không chờ đọc JSON
      p.then(r => {
        const entry = { u: url, s: r.status, ms: performance.now() - t0, j: null }; LOG.push(entry); pendingJson++;
        r.clone().json().then(j => { entry.j = j; }).catch(() => {}).finally(() => { pendingJson--; });
      }, () => { LOG.push({ u: url, s: 'NETERR', ms: performance.now() - t0 }); }).finally(() => { inflight--; lastNet = Date.now(); });
      return p;
    };
    XMLHttpRequest.prototype.open = function (m, u) { this.__m = m; this.__u = String(u); return XO.apply(this, arguments); };
    XMLHttpRequest.prototype.send = function () {
      SEEN.add(absUrl(this.__u));
      if (decide(this.__m, this.__u) === 'block') {
        try { Object.defineProperty(this, 'readyState', { value: 4, configurable: true }); } catch (e) {}
        try { Object.defineProperty(this, 'status', { value: 0, configurable: true }); } catch (e) {}
        setTimeout(() => { try { this.dispatchEvent(new Event('readystatechange')); this.dispatchEvent(new Event('error')); this.dispatchEvent(new Event('loadend')); } catch (e) {} }, 0);
        return;
      }
      const t0 = performance.now(); inflight++;
      this.addEventListener('loadend', () => {
        inflight--; lastNet = Date.now();
        let j = null; try { j = this.responseType === 'json' ? this.response : JSON.parse(this.responseText); } catch (e) {}
        LOG.push({ u: this.__u, s: this.status || 'NETERR', ms: performance.now() - t0, j });
      });
      return XS.apply(this, arguments);
    };
    if (NB) Navigator.prototype.sendBeacon = function (url) { SEEN.add(absUrl(url)); if (decide('POST', String(url)) === 'block') return false; return NB.apply(this, arguments); };
    if (WSS) WebSocket.prototype.send = function () { WS_CHAN.n++; BLOCK.push('WS ' + short(this.url)); };
    HTMLFormElement.prototype.submit = function () {
      if (formWrite(this)) { BLOCK.push('FORM ' + (this.getAttribute('method') || '').toUpperCase() + ' ' + short(this.action || location.href)); return; }
      return FS.apply(this, arguments);
    };
    window.addEventListener('submit', onSubmit, true);
    console.error = function () { ERR.push([...arguments].map(String).join(' ').slice(0, 160)); return oe.apply(this, arguments); };
    window.addEventListener('error', onErr); window.addEventListener('unhandledrejection', onErr);
    // Phát hiện lệnh mạng đi vòng bộ chặn (thư viện giữ sẵn fetch/XHR/sendBeacon từ trước khi dán công cụ)
    try {
      if (performance.setResourceTimingBufferSize) performance.setResourceTimingBufferSize(3000);
      PO = new PerformanceObserver(list => { for (const en of list.getEntries()) {
        if (!/^(fetch|xmlhttprequest|beacon)$/.test(en.initiatorType)) continue;
        if (!SEEN.has(en.name)) BYPASS.push(en.initiatorType + ' ' + short(en.name));
      } });
      PO.observe({ type: 'resource', buffered: false });
    } catch (e) { canhBao.push('Trình duyệt không cho theo dõi lệnh mạng đi vòng — không kiểm được lỗ chặn này'); }
  }
  function goChan() {
    window.fetch = of; XMLHttpRequest.prototype.open = XO; XMLHttpRequest.prototype.send = XS; console.error = oe;
    if (NB) Navigator.prototype.sendBeacon = NB;
    if (WSS) WebSocket.prototype.send = WSS;
    HTMLFormElement.prototype.submit = FS; window.removeEventListener('submit', onSubmit, true);
    window.removeEventListener('error', onErr); window.removeEventListener('unhandledrejection', onErr);
    if (PO) try { PO.disconnect(); } catch (e) {}
    document.querySelectorAll('[data-kiemui-menu]').forEach(e => { try { delete e.dataset.kiemuiMenu; } catch (x) {} });
  }
  const resetLog = () => { LOG.length = 0; ERR.length = 0; };
  const apiErrs = () => LOG.filter(l => l.s === 'NETERR' || l.s >= 400).map(l => l.s + ' ' + short(l.u));

  // Mọi thứ từ đây chạy trong try/finally — lỗi ở bất cứ đâu cũng gỡ chặn
  caiChan();
  let ketQua = null, dungGiuaChung = false;
  try {

    /* ---------- điều khiển ---------- */
    const DUNG = { __kiemuiDung: true };
    async function kiemCo() {
      while (CO.tamDung && !CO.dung) { CO.tienDo = '⏸ Tạm dừng'; await sleep(250); }
      if (CO.dung) throw DUNG;
    }
    async function settle(extra = 0) {
      await kiemCo();
      const t0 = Date.now(); await sleep(250 + extra);
      while (Date.now() - t0 < C.waitMax) {
        if (!(inflight > 0 || pendingJson > 0 || Date.now() - lastNet < C.idle || isLoading())) break;
        await sleep(150); await kiemCo();
      }
      return Date.now() - t0;
    }
    function setVal(el, v) {
      el.focus();
      const proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
      if (el.tagName !== 'SELECT') {
        ['keydown', 'keypress', 'keyup'].forEach(t => el.dispatchEvent(new KeyboardEvent(t, { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })));
        const f = el.form; if (f && !formWrite(f) && f.requestSubmit) { try { f.requestSubmit(); } catch (e) { ghiLoi('gửi form tìm kiếm', e); } }
      }
    }

    /* ---------- đầu ra danh sách ---------- */
    function emptyNear(t) {
      const one = [...t.querySelectorAll('tbody tr')].find(r => vis(r) && r.cells.length === 1 && txt(r));
      if (one) return txt(one);
      let p = t;
      for (let i = 0; p && i < 3; i++, p = p.parentElement) {
        for (let s = p.nextElementSibling, k = 0; s && k < 3; s = s.nextElementSibling, k++) {
          if (!vis(s) || s.querySelector('button,select,input,a[href],nav')) continue;
          const v = txt(s);
          if (v && v.length <= 150 && /\p{L}{3}/u.test(v) && !/trang|hiển thị|page|showing|\d+\s*[-–\/]\s*\d+|per page|rows/i.test(v)) return v;
        }
      }
      return '';
    }
    // "dấu vân tay" phần NHÌN THẤY của màn (innerText bỏ qua dòng bị ẩn) — bỏ giờ phút để so trước/sau
    const sigOf = m => (m.innerText || '').replace(/\d{1,2}:\d{2}(:\d{2})?/g, '').replace(/\s+/g, ' ').trim();
    function output() {
      const m = mainEl(), t = bang();
      let rows = [];
      if (t) rows = [...t.querySelectorAll('tbody tr')].filter(r => vis(r) && !(r.cells.length === 1 && r.cells[0].colSpan > 1));
      else rows = [...m.querySelectorAll('[role=row]')].filter(r => vis(r) && !r.querySelector('[role=columnheader]'));
      const text = m.innerText || '';
      const tot = text.match(P.tong);
      let emptyMsg = '';
      if (P.trong.test(text) || cauTrongKhop(text)) emptyMsg = 'có';
      else if (!rows.length && t) emptyMsg = emptyNear(t);
      return { rows: rows.length, rowText: rows.slice(0, 50).map(txt), total: tot ? viNum(tot[1] || tot[2]) : null, empty: !!emptyMsg, text, sig: sigOf(m) };
    }
    const strange = text => [...new Set([
      ...(text.match(/\b(NaN|undefined|null|\[object Object\]|Infinity|Invalid Date)\b/g) || []),
      ...(text.match(/\{[\p{L}\w .]{1,30}\}/gu) || []),
      ...(text.match(/\b[a-z]{2,}[A-Z][A-Za-z]+(\.[a-z]\w*)?\b/g) || []),
    ])].slice(0, 6);

    /* ---------- dữ liệu nhạy cảm (mẫu được che bớt) ---------- */
    const NHAY_CAM = [
      ['dấu nhắc lệnh terminal', /[\w.-]+@[\w.-]+:[~\/][^\s$#]*[$#]/],
      ['lệnh quản trị máy chủ', /\[sudo\][^\n]{0,30}|\bsudo\s+[\w-]+(\s+[\w-]+)?|\bsystemctl\s+[\w-]+(\s+[\w.-]+)?|\bchmod\s+\d+|\bkubectl\s+[\w-]+/],
      ['IP / cổng nội bộ', /\b(?:127\.0\.0\.1|10(?:\.\d{1,3}){3}|192\.168(?:\.\d{1,3}){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2})\b|\blocalhost:\d{2,5}/],
      ['đường dẫn máy chủ', /(?:^|[\s"'(=])\/(?:home|opt|etc|var|tmp|root|usr|srv)\/[\w.\/-]+|\b[A-Z]:\\(?:Users|Windows|inetpub)\\/],
      ['câu lệnh SQL', /\bSELECT\b[\s\S]{1,200}?\bFROM\b|\bINSERT\s+INTO\b|\bUPDATE\s+\w+\s+SET\b|\bDELETE\s+FROM\b|\bDROP\s+TABLE\b/],
      ['stack trace / lỗi máy chủ', /\bat\s+[\w$.<>]+\s+\([^)]*:\d+:\d+\)|Traceback \(most recent call last\)|Exception in thread|\bat\s+[\w.$]+\(\w+\.java:\d+\)|SQLSTATE\[|ORA-\d{5}/],
      ['mật khẩu / khoá bí mật', /\b(?:password|passwd|pwd|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*\S{4,}|mật khẩu\s*[:=]\s*\S{4,}|\bBearer\s+[\w-]{20,}|\beyJ[\w-]{10,}\.eyJ[\w-]{10,}/i],
    ];
    const che = s => { s = String(s); return s.length <= 8 ? s.slice(0, 2) + '…' : s.slice(0, 8) + '…(' + s.length + ' ký tự)'; };
    const sensitive = text => NHAY_CAM.map(([ten, re]) => { const m = text.match(re); return m ? ten + ' «' + che(m[0].trim()) + '»' : ''; }).filter(Boolean).join(' | ');

    /* ---------- [C rút gọn] định dạng & mã ---------- */
    const DINH_DANG_NGAY = [['dd/mm/yyyy', /\b(?:0?[1-9]|[12]\d|3[01])\/(?:0?[1-9]|1[0-2])\/\d{4}\b/], ['yyyy-mm-dd', /\b\d{4}-\d{2}-\d{2}\b/], ['dd-mm-yyyy', /\b\d{1,2}-\d{1,2}-\d{4}\b/], ['dd.mm.yyyy', /\b\d{1,2}\.\d{1,2}\.\d{4}\b/], ['mm/dd/yyyy (Mỹ)', /\b(?:0?[1-9]|1[0-2])\/(?:1[3-9]|2\d|3[01])\/\d{4}\b/]];
    // Mã enum lộ ra: CHU_HOA_CO_GACH luôn tính; từ trạng thái tiếng Anh viết hoa chỉ tính khi hệ thống dùng tiếng Việt
    const ENUM_RE = P.soKieu === 'vi' ? /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+$|^(PENDING|APPROVED|REJECTED|DRAFT|SERVING|ACTIVE|INACTIVE|CLOSED|CANCELLED|CANCELED|COMPLETED|SUBMITTED|PROCESSING|ARCHIVED|DELETED)$/ : /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+$/;

    /* ---------- [B] hệ thống thiết kế + [D] ngôn từ: thu thập toàn app ---------- */
    const them = (bangGT, gt, man) => { const o = bangGT[gt] || (bangGT[gt] = { n: 0, so_man: 0, man: [] }); o.n++; if (o._l !== man) { o._l = man; o.so_man++; if (o.man.length < 4) o.man.push(man); } };
    const trongSuot = c => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);
    const doBao = c => { const m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return 0; const v = m[1].split(',').map(parseFloat); if (v.length > 3 && v[3] < 0.5) return 0; return Math.max(v[0], v[1], v[2]) - Math.min(v[0], v[1], v[2]); };
    function thuThapThietKe(main, man) {
      const els = [...main.querySelectorAll('*')].slice(0, 6000).filter(e => !inDialog(e) && vis(e)).slice(0, C.chuanDS.mauMoiMan || 900);
      let nutChinh = 0;
      for (const e of els) {
        const cs = getComputedStyle(e);
        const coChu = [...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim());
        if (coChu) { them(DS.coChu, Math.round(parseFloat(cs.fontSize) * 2) / 2 + 'px', man); them(DS.mauChu, cs.color, man); }
        if (!trongSuot(cs.backgroundColor)) them(DS.mauNen, cs.backgroundColor, man);
        if (cs.borderRadius && cs.borderRadius !== '0px') them(DS.boGoc, cs.borderRadius, man);
        if (cs.boxShadow && cs.boxShadow !== 'none') them(DS.doBong, cut(cs.boxShadow, 60), man);
        const luoi = C.chuanDS.luoi || 4;
        for (const pr of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'rowGap', 'columnGap']) {
          const v = parseFloat(cs[pr]); if (v > 2 && Math.abs(v / luoi - Math.round(v / luoi)) > 0.01) them(DS.lechLuoi, v + 'px', man);
        }
        if (e.matches('button,[role=button],input[type=submit],input[type=button],a[class*=btn],a[class*=button]') && !e.disabled && e.getAttribute('aria-disabled') !== 'true') {
          const nhan = (e.textContent || e.value || '').trim().replace(/\s+/g, ' ');
          if (nhan && nhan.length <= 30 && !e.closest('table,[role=grid],nav,aside')) {
            const k = canon(nhan), kieu = [cs.backgroundColor, cs.color, cs.borderTopColor, cs.borderRadius, Math.round(e.getBoundingClientRect().height) + 'px'].join(' · ');
            const o = DS.nut[k] || (DS.nut[k] = { nhan, kieu: {} }); them(o.kieu, kieu, man);
            if (doBao(cs.backgroundColor) >= 60) nutChinh++;
          }
        }
      }
      return nutChinh;
    }
    function thuThapNgonTu(main, man) {
      const nodes = [...main.querySelectorAll('button,a,th,label,h1,h2,h3,h4,[role=tab],legend,[role=menuitem]'), ...(side() || main).querySelectorAll('a,button,[role=menuitem]')].filter(e => vis(e) && !inDialog(e));
      const nhanList = nodes.map(e => (e.textContent || '').trim().replace(/\s+/g, ' ')).filter(t => t.length >= 2 && t.length <= 40);
      main.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(e => { if (vis(e)) nhanList.push(e.placeholder.trim()); });
      for (const t of nhanList) {
        if (t !== t.normalize('NFC')) them(NT.nfd, t.normalize('NFC'), man);
        const raw = t.normalize('NFC');
        const kN = canon(raw); const o = NT.nhan[kN] || (NT.nhan[kN] = {}); them(o, raw, man);
        for (const w of raw.match(/\p{L}+/gu) || []) { if (w.length < 2) continue; const o2 = NT.tu[canon(w)] || (NT.tu[canon(w)] = {}); them(o2, w.toLowerCase(), man); }
        if (P.tuNgoai && P.tuNgoai.test(raw)) them(NT.ngoai, raw, man);
      }
      const text = main.innerText || '';
      for (const [ten, re] of DINH_DANG_NGAY) if (re.test(text)) them(NT.ngay, ten, man);
    }

    /* ---------- lớp kiểm quy trình (chỉ đọc) ---------- */
    function doccTrangThai() {
      const d = C.dacTa; if (!d || !d.trangThai) return { tt: '', la: '' };
      const m = mainEl();
      const chips = [...m.querySelectorAll('[class*=status],[class*=Status],[class*=badge],[class*=tag],[class*=chip],[class*=label],[class*=state]')].filter(vis);
      for (const c of chips) { const t = txt(c); const hit = d.trangThai.find(s => canon(t) === canon(s) || canon(t).includes(canon(s))); if (hit) return { tt: hit, la: '' }; }
      const text = m.innerText || '';
      const found = d.trangThai.find(s => new RegExp('(?<![\\p{L}])' + reEsc(s) + '(?![\\p{L}])', 'iu').test(text));
      let la = '';
      for (const c of chips) { const t = txt(c); if (t && t.length < 24 && /trạng thái|status/i.test((c.className || '') + ' ' + (c.previousElementSibling ? txt(c.previousElementSibling) : '')) && !d.trangThai.some(s => canon(t).includes(canon(s)))) { la = t; break; } }
      return { tt: found || '', la };
    }
    const nutHanhDong = () => [...mainEl().querySelectorAll('button,a[href],[role=button]')].filter(e => vis(e) && !inDialog(e) && camBam(txt(e)) && txt(e).length < 30).map(txt);
    function kiemQuyTrinh() {
      const d = C.dacTa; if (!d) return null;
      const vai = NGUOI.vai || '', st = doccTrangThai(), nut = nutHanhDong(), loi = [];
      if (st.la) loi.push('trạng thái "' + st.la + '" không có trong danh mục');
      if (d.quyTac && st.tt) {
        const ap = d.quyTac.filter(q => canon(q.trangThai) === canon(st.tt) && (!q.vai || (q.vai instanceof RegExp ? q.vai.test(vai) : canon(vai).includes(canon(q.vai)))));
        for (const q of ap) {
          for (const b of (q.phaiCo || [])) if (!nut.some(n => canon(n).includes(canon(b)))) loi.push('thiếu nút "' + b + '" (' + st.tt + (vai ? ' · ' + vai : '') + ')');
          for (const b of (q.khongDuocCo || [])) if (nut.some(n => canon(n).includes(canon(b)))) loi.push('⚠ thừa nút "' + b + '" — vai này ở trạng thái này không được làm (' + st.tt + (vai ? ' · ' + vai : '') + ')');
        }
        if (!ap.length && d.quyTac.some(q => canon(q.trangThai) === canon(st.tt))) loi.push('có quy tắc cho "' + st.tt + '" nhưng không khớp vai "' + vai + '"');
      }
      // Sửa so với bản PM: dựa vào NGÀY HẠN đã qua, không dựa vào chữ "quá hạn"
      if (d.quaHan && d.quaHan.nhan) {
        const text = mainEl().innerText || '', m = text.match(P.han);
        if (m) { const [a, b, c] = [+m[1], +m[2], +m[3]]; const han = P.hanThuTu === 'ymd' ? new Date(a, b - 1, c) : new Date(c, b - 1, a);
          if (han < new Date(new Date().toDateString()) && !d.quaHan.nhan.test(text)) loi.push('hạn ' + m[0].trim() + ' đã qua nhưng không thấy nhãn quá hạn'); }
      }
      return { vai, trangThai: st.tt, nut: nut.join(', '), loi: loi.join(' | ') };
    }

    /* ---------- kiểm một màn ---------- */
    async function audit(name, ms, laMenu) {
      const main = mainEl(), text = main.innerText || '';
      const ae = apiErrs();
      const pct = [...new Set((text.match(/-?\d[\d.,]*\s?%/g) || []).filter(p => { const n = viNum(p); return n > 100 || n < 0; }))].slice(0, 4).join(', ');
      const nums = new Set();
      const walk = (o, d) => { if (d > 8 || o == null) return;
        if (typeof o === 'number') { nums.add(o); nums.add(Math.round(o)); }
        else if (typeof o === 'string' && /^-?\d+(\.\d+)?$/.test(o)) nums.add(+o);
        else if (Array.isArray(o)) { nums.add(o.length); o.slice(0, 500).forEach(x => walk(x, d + 1)); }
        else if (typeof o === 'object') Object.values(o).forEach(x => walk(x, d + 1)); };
      LOG.forEach(l => walk(l.j, 0));
      const all = [...main.querySelectorAll('*')].filter(e => !e.closest('#' + PANEL_ID));
      const leaves = all.filter(e => e.children.length === 0 && vis(e));
      const big = leaves.filter(e => /^-?[\d.,]+$/.test(txt(e)) && parseFloat(getComputedStyle(e).fontSize) >= 22);
      const labOf = e => { let p = e.parentElement; for (let i = 0; p && p !== main && i < 4; p = p.parentElement, i++) { const t = txt(p); if (t.length > txt(e).length + 2) return t.slice(0, 45); } return ''; };
      const lech = big.map(e => ({ v: txt(e), n: viNum(txt(e)), lab: labOf(e) })).filter(k => !isNaN(k.n) && k.n >= 10 && LOG.length && !nums.has(k.n));
      const charts = [...main.querySelectorAll('svg')].filter(s => vis(s) && s.getBoundingClientRect().width > 80 && s.querySelectorAll('path,rect,circle').length >= 2);
      const chartClick = charts.filter(s => [...s.querySelectorAll('path,rect,circle')].some(pointer) || [...(s.parentElement.parentElement || s.parentElement).querySelectorAll('li,[class*=legend] *')].some(pointer)).length;
      const titleEls = [...main.querySelectorAll('h1,h2,h3,[class*=title]')].filter(e => vis(e) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible').slice(0, 3);
      // chữ bị cắt "…" không có cách xem đầy đủ (không tính tiêu đề — đã có ở tieu_de_bi_cat)
      const coGoiY = e => { for (let p = e, i = 0; p && i < 3; p = p.parentElement, i++) if (p.title || p.getAttribute('aria-label') || p.getAttribute('data-tooltip') || p.getAttribute('aria-describedby') || p.getAttribute('data-bs-original-title')) return true; return false; };
      const catChu = all.filter(e => { if (titleEls.includes(e) || e.matches('h1,h2,h3,[class*=title]') || !vis(e)) return false;
        const cs = getComputedStyle(e); const cat = cs.textOverflow === 'ellipsis' || (cs.webkitLineClamp && cs.webkitLineClamp !== 'none');
        return cat && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) && txt(e) && !coGoiY(e); });
      const dai = leaves.map(e => { const m = txt(e).match(/\S{40,}/); return m ? { e, s: cut(m[0], 40) } : null; }).filter(Boolean);
      const noLabel = [...main.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea')].filter(e => vis(e) && !inDialog(e) &&
        !(e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.title || (e.id && document.querySelector('label[for="' + CSS.escape(e.id) + '"]')) || e.closest('label')));
      const enumEls = leaves.filter(e => !e.closest('code,pre,script,style') && ENUM_RE.test((e.textContent || '').trim()));   // textContent: bỏ qua chữ in hoa do CSS
      const ngay = DINH_DANG_NGAY.filter(([, re]) => re.test(text)).map(([t]) => t);
      const soCham = /\b\d{1,3}(?:\.\d{3})+(?![\d.]|,\d)/.test(text), soPhay = /\b\d{1,3}(?:,\d{3})+(?![\d,]|\.\d)/.test(text);
      let lechMenu = '';
      if (laMenu) { const h = [...main.querySelectorAll('h1')].find(vis) || [...main.querySelectorAll('h2')].find(vis);
        if (h) { const a = new Set(canon(name.split(' › ').pop()).match(/\p{L}{2,}/gu) || []), b = new Set(canon(txt(h)).match(/\p{L}{2,}/gu) || []);
          const chung = [...a].filter(x => b.has(x)).length; if (a.size && b.size && chung / Math.min(a.size, b.size) < 0.5) lechMenu = 'menu "' + cut(name.split(' › ').pop(), 40) + '" ≠ tiêu đề "' + cut(txt(h), 40) + '"'; } }
      let nutChinh = 0;
      if (C.kiemThietKe) { try { nutChinh = thuThapThietKe(main, name); } catch (e) { ghiLoi('thống kê thiết kế · ' + name, e); } }
      if (C.kiemNgonTu) { try { thuThapNgonTu(main, name); } catch (e) { ghiLoi('thống kê ngôn từ · ' + name, e); } }
      const out = output();
      const qt = kiemQuyTrinh();
      VISITED.add(location.pathname + location.search);
      const chuLa = strange(text);
      const r = {
        muc_do: '', tab: name, url: location.pathname + location.search, tai_ms: ms, api: LOG.length,
        du_lieu_nhay_cam: sensitive(text),
        api_loi: ae.slice(0, 4).join(' | '),
        api_cham: LOG.filter(l => l.ms > C.slowMs).map(l => Math.round(l.ms) + 'ms ' + short(l.u).slice(0, 50)).slice(0, 3).join(' | '),
        chan_ghi: BLOCK.splice(0).slice(0, 3).join(' | '),
        js_loi: cut(ERR.slice(0, 2).join(' | '), 220),
        chu_la: chuLa.join(', '),
        ma_enum_lo: [...new Set(enumEls.map(e => e.textContent.trim()))].slice(0, 5).join(', '),
        phan_tram_vo_ly: pct,
        rong_nhung_api_loi: ae.length && out.empty ? 'Hiện "trống" trong khi API lỗi' : '',
        van_dang_tai: isLoading() ? 'Có' : '',
        tran_ngang: document.documentElement.scrollWidth > innerWidth + 2 ? (document.documentElement.scrollWidth - innerWidth) + 'px' : '',
        tieu_de_bi_cat: titleEls.map(e => cut(txt(e), 80)).join(' | '),
        cat_chu_khong_tooltip: catChu.length ? catChu.length + ' chỗ: ' + catChu.slice(0, 2).map(e => cut(txt(e), 40)).join(' | ') : '',
        chuoi_dai_khong_ngat: dai.length ? dai.length + ' chỗ: ' + [...new Set(dai.map(x => x.s))].slice(0, 2).join(' | ') : '',
        o_khong_nhan: noLabel.length ? noLabel.length + ' ô: ' + noLabel.slice(0, 3).map(e => e.placeholder || e.name || e.tagName.toLowerCase()).join(', ') : '',
        dinh_dang_ngay_tron: ngay.length > 1 ? ngay.join(' + ') : '',
        dinh_dang_so_tron: soCham && soPhay ? 'có cả 1.000 và 1,000' : '',
        tieu_de_lech_menu: lechMenu,
        nut_chinh_nhieu: nutChinh > (C.chuanDS.nutChinhToiDa || 1) ? nutChinh + ' nút nền màu đậm' : '',
        bieu_do: charts.length ? chartClick + '/' + charts.length + ' bấm được' : '',
        so_dong: out.rows || '',
        so_dong_vuot_tong: (out.total != null && out.rows > out.total) ? out.rows + ' > ' + out.total : '',
        nghi_ngo_so_lech: cut(lech.map(k => k.lab + ' = ' + k.v).slice(0, 5).join(' | '), 260),
        quy_trinh_vai: qt ? qt.vai : '', quy_trinh_trang_thai: qt ? qt.trangThai : '', quy_trinh_loi: qt ? qt.loi : '',
        can_xac_nhan: '',
      };
      const mucs = [], xn = [];
      for (const k of CHECK) if (r[k]) { mucs.push(val(MUC, k, r[k])); const x = val(CAN_XN, k, r[k]); if (x) xn.push(k + ': ' + x); }
      r.muc_do = top(mucs); r.can_xac_nhan = xn.join(' | ');
      // thành phần (để gom lỗi theo component) — không xuất ra file theo màn
      Object.defineProperty(r, '__tp', { value: { tieu_de_bi_cat: titleEls.map(kyHieu), cat_chu_khong_tooltip: catChu.map(kyHieu), chuoi_dai_khong_ngat: dai.map(x => kyHieu(x.e)), o_khong_nhan: noLabel.map(kyHieu), ma_enum_lo: enumEls.map(kyHieu) }, enumerable: false });
      res.push(r);
      if (window.__dqtvShot) { try { r.anh = await window.__dqtvShot(name); } catch (e) { ghiLoi('chụp ảnh · ' + name, e); } }
    }

    /* ---------- tìm tab con ---------- */
    const TABCLS = /(^|[\s_-])(tabs?|tab-?(bar|list|nav|group|s)|segment(ed)?(-?control)?|chips?|pills?|filter-?(bar|chips|tabs|group)|toggle-?group|btn-group|button-group|sub-?nav|subnav)([\s_-]|$)/i;
    function tabCands() {
      const m = mainEl(), set = new Set();
      m.querySelectorAll('[role=tab],[aria-pressed],[role=tablist] a,[role=tablist] button').forEach(e => set.add(e));
      m.querySelectorAll('[class]').forEach(c => { if (TABCLS.test(cls(c))) c.querySelectorAll(':scope > a, :scope > button, :scope > [role=button], :scope > li > a, :scope > li > button, :scope > div > a, :scope > div > button').forEach(e => set.add(e)); });
      m.querySelectorAll('a[href]').forEach(a => { let u; try { u = new URL(a.href, location.href); } catch (e) { return; } if (u.origin !== location.origin || a.closest('table,[role=grid],[role=row],[role=rowgroup]')) return; if ((u.pathname === location.pathname && u.search !== location.search) || u.pathname.startsWith(location.pathname.replace(/\/$/, '') + '/')) set.add(a); });
      m.querySelectorAll('button').forEach(b => { if (/\s\d[\d.]*$/.test(txt(b)) && b.parentElement.querySelectorAll(':scope > button').length >= 2) set.add(b); });
      return [...set].filter(e => vis(e) && !inDialog(e) && !e.closest('table,thead,[role=grid]'));
    }
    const keyOf = e => txt(e) + '|' + (e.getAttribute('href') || '');
    const findCand = k => tabCands().find(e => keyOf(e) === k);
    // [chốt] đường dẫn hành động: có đoạn đường dẫn / tham số đúng bằng một từ hành động
    const DUONG_HD = new Set(['xoa', 'delete', 'remove', 'destroy', 'ky', 'ky-so', 'sign', 'approve', 'phe-duyet', 'duyet', 'trinh', 'trinh-ky', 'submit', 'huy', 'cancel', 'reject', 'tu-choi', 'tra-lai', 'rut-ve', 'lock', 'khoa', 'logout', 'dang-xuat', 'signout', 'export', 'xuat', 'download', 'tai-ve', 'publish', 'phat-hanh']);
    const duongHanhDong = e => { const h = e.getAttribute && e.getAttribute('href'); if (!h) return false; let u; try { u = new URL(h, location.href); } catch (x) { return false; }
      const phan = [...u.pathname.split('/'), ...[...u.searchParams.values()], ...[...u.searchParams.keys()].filter(k => /action|thao-?tac/i.test(k))].map(s => norm(decodeURIComponent(s)).replace(/\s+/g, '-'));
      return phan.some(s => DUONG_HD.has(s)); };
    // tab trạng thái (Đã huỷ 0, Chờ duyệt…) được đi vào dù có chữ hành động
    const laTabTrangThai = (e, t) => e.matches('[role=tab]') || !!e.closest('[role=tablist]') || P.tienToTrangThai.test(canon(t)) ||
      (/\s\d[\d.]*$/.test(t) && e.parentElement && e.parentElement.querySelectorAll(':scope > a, :scope > button').length >= 2);

    /* ---------- menu ---------- */
    const sb = side();
    if (!sb) throw new Error('Không tìm thấy thanh menu — bấm "Thăm dò" hoặc khai vungMenu');
    const expandAll = async () => { for (let k = 0; k < 3; k++) { const closed = [...side().querySelectorAll('[aria-expanded=false]')].filter(vis); if (!closed.length) break; for (const g of closed) { try { g.click(); } catch (e) { ghiLoi('mở nhóm menu', e); } await sleep(120); } } };
    await expandAll();
    const MENU_SEL = 'a[href],[role=link],[role=menuitem],button,[class*=nav-item],[class*=menu-item],li';
    const menuItems = [];
    (function chuanBiMenu() {
      let cand = [...side().querySelectorAll('a[href]')];
      if (cand.length < 3) cand = [...side().querySelectorAll(MENU_SEL)].filter(e => !e.querySelector('a,button,[role=menuitem]') || e.matches('a,button'));
      const seen = new Set(); let id = 0;
      for (const e of cand) {
        const t = txt(e).replace(/\s\d+$/, '');
        if (!t || t.length > 60 || NAV_SKIP.test(canon(t)) || duongHanhDong(e) || e.getAttribute('aria-expanded') !== null) continue;
        if (C.chiMenu && !C.chiMenu.test(t)) continue; if (C.boQuaMenu && C.boQuaMenu.test(t)) continue;
        let nhom = ''; for (let p = e.parentElement, i = 0; p && p !== side() && i < 6; p = p.parentElement, i++) { const h = p.querySelector(':scope > [aria-expanded], :scope > .group-title, :scope > [class*=group], :scope > [class*=heading]'); if (h && h !== e) { nhom = txt(h).replace(/\s\d+$/, ''); break; } }
        const ten = nhom && nhom !== t ? nhom + ' › ' + t : t;
        const key = (e.getAttribute('href') || '') + '|' + ten;
        if (seen.has(key)) continue; seen.add(key);
        const mid = 'm' + (id++); try { e.dataset.kiemuiMenu = mid; } catch (x) {}
        menuItems.push({ mid, ten, href: e.getAttribute('href') || '' });
      }
    })();
    const findByMid = mid => side().querySelector('[data-kiemui-menu="' + mid + '"]') || document.querySelector('[data-kiemui-menu="' + mid + '"]');
    async function openMenu(mid) { let it = findByMid(mid); if (!it) { await expandAll(); it = findByMid(mid); } if (!it) return false; it.scrollIntoView({ block: 'center' }); it.click(); return true; }
    async function restore(mid, path) { if (!(await openMenu(mid))) return false; await settle(); for (const k of path) { const e = findCand(k); if (!e) return false; e.click(); await settle(); } return true; }

    /* ---------- duyệt tab nhiều tầng ---------- */
    async function closeDialog() {
      if (document.querySelector('dialog[open],[role=dialog]')) {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await sleep(200);
        const x = [...document.querySelectorAll('[role=dialog] button,dialog button')].find(b => /^(×|✕|đóng|close)$/i.test(txt(b) || b.getAttribute('aria-label') || ''));
        if (x) { x.click(); await sleep(200); }
      }
    }
    async function explore(mid, path, label, depth, known) {
      const here = tabCands(); const keys = [];
      for (const e of here) {
        const k = keyOf(e), t = txt(e);
        if (known.has(k)) continue; known.add(k);
        if (!t || t.length > 50) continue;
        if (NAV_SKIP.test(canon(t))) { skipped.push({ man: label, chu: t, ly_do: 'đăng xuất' }); continue; }
        if (duongHanhDong(e)) { skipped.push({ man: label, chu: t, ly_do: 'đường dẫn hành động' }); continue; }
        if (camBam(t) && !laTabTrangThai(e, t)) { skipped.push({ man: label, chu: t, ly_do: 'nút/link hành động' }); continue; }
        const href = e.getAttribute('href'); if (href) { try { const u = new URL(href, location.href); if (VISITED.has(u.pathname + u.search)) continue; } catch (x) {} }
        if (e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-pressed') === 'true' || e.getAttribute('aria-current')) continue;
        keys.push(k);
      }
      if (keys.length > C.maxTabMoiMan) keys.splice(C.maxTabMoiMan).forEach(k => skipped.push({ man: label, chu: k.split('|')[0], ly_do: 'vượt maxTabMoiMan' }));
      for (const k of keys) {
        let e = findCand(k);
        if (!e) { await restore(mid, path); e = findCand(k); }
        if (!e) { skipped.push({ man: label, chu: k.split('|')[0], ly_do: 'không tìm lại được' }); continue; }
        const t0 = k.split('|')[0], hf = k.split('|')[1];
        const name = label + ' › ' + (/^(xem|xem danh sách|xem tất cả|chi tiết|view|view all|details)$/i.test(t0) && hf ? t0 + ' (' + tenTrang(hf) + ')' : t0);
        resetLog(); e.click(); const ms = await settle(); await audit(name, ms, false); CO.tienDo = name;
        await closeDialog();
        if (depth < C.doSauTab) await explore(mid, [...path, k], name, depth + 1, known);
      }
    }

    /* ---------- mở hồ sơ đầu tiên ---------- */
    async function openFirstRow(mid, label) {
      const t = bang(); const row = t && [...t.querySelectorAll('tbody tr')].find(r => vis(r) && r.cells.length > 1);
      if (!row) return;
      const link = [...row.querySelectorAll('a[href]')].find(a => !camBam(txt(a)) && !duongHanhDong(a));
      const target = link || (pointer(row.cells[0]) || pointer(row) ? (row.cells[1] || row.cells[0]) : null);
      if (!target) return;
      const before = location.href; resetLog(); target.click(); const ms = await settle();
      if (location.href === before && !document.querySelector('dialog[open],[role=dialog],[class*=drawer]')) return;
      await audit(label + ' › [hồ sơ đầu]', ms, false); CO.tienDo = label + ' › [hồ sơ đầu]';
      await closeDialog();
      if (location.href !== before) await restore(mid, []);
    }

    /* ---------- thử ô nhập / ô chọn ---------- */
    const ghiThu = (L, rec) => inputs.push(Object.assign({ muc_do: top(L.map(x => x.muc)) }, rec, { loi: L.map(x => (x.xn ? '[cần xác nhận] ' : '') + x.msg).join(' | ') }));
    const loiChung = (L, o, base) => {
      const ae = apiErrs();
      if (ae.length) L.push({ muc: /^(5\d\d|NETERR)/.test(ae[0]) ? 'cao' : 'trung bình', msg: 'API lỗi: ' + ae[0] });
      if (ERR.length) L.push({ muc: 'trung bình', msg: 'JS lỗi: ' + cut(ERR[0], 80) });
      const truoc = new Set(strange(base.text)); const s = strange(o.text).filter(x => !truoc.has(x));
      if (s.length) L.push({ muc: 'trung bình', msg: 'chữ lạ mới xuất hiện: ' + s.join(', ') });
    };
    async function tryInputs(label) {
      const m = mainEl();
      const boxes = [...m.querySelectorAll('input[type=search],input[type=text],input:not([type])')].filter(e => vis(e) && !inDialog(e) && !e.readOnly && !e.disabled && P.oTim.test(labelOf(e)));
      if (C.thuOTim) for (const box of boxes.slice(0, 2)) {
        const lab = labelOf(box).slice(0, 40), orig = box.value; const base = output(); const got = {};
        const vals = [...giaTriTim];
        if (C.thuBaoMat) vals.push({ giaTri: '"><img src=x onerror="window.__kiemuiXss=1">', ten: 'XSS', xss: true }, { giaTri: "' OR '1'='1", ten: 'SQL' }, { giaTri: 'a'.repeat(600), ten: 'chuỗi rất dài' });
        for (const v of vals) {
          await kiemCo();
          resetLog(); window.__kiemuiXss = 0;
          setVal(box, v.giaTri); const ms = await settle(900); const o = output();
          const L = []; loiChung(L, o, base);
          if (v.phaiRong && o.rows > 0) L.push({ muc: 'trung bình', msg: 'chuỗi không tồn tại vẫn ra ' + o.rows + ' dòng' + (o.rows === base.rows ? ' (danh sách không lọc)' : '') });
          if (v.phaiRong && o.rows === 0 && !o.empty) L.push({ muc: 'thấp', msg: '0 dòng nhưng không có thông báo trống', xn: true });
          if (v.phaiRaNhuCoDau) { const ref = got[v.phaiRaNhuCoDau];
            if (ref && ref.rows > 0 && o.rows === 0) L.push({ muc: 'trung bình', msg: 'ra 0 dòng trong khi "' + v.phaiRaNhuCoDau + '" ra ' + ref.rows });
            else if (ref && ref.rows > 0 && (o.rows !== ref.rows || (o.total != null && ref.total != null && o.total !== ref.total))) L.push({ muc: 'thấp', msg: 'ra ' + o.rows + ' dòng, khác "' + v.phaiRaNhuCoDau + '" (' + ref.rows + ' dòng)' }); }
          const thuong = !v.phaiRong && !v.xss && v.ten !== 'SQL' && v.ten !== 'chuỗi rất dài' && v.giaTri.trim().length > 2;
          if (thuong && o.rows > 0) {
            const kw = norm(v.giaTri), khongChua = o.rowText.filter(t => !norm(t).includes(kw)).length;
            if (khongChua === o.rowText.length) L.push({ muc: 'thấp', msg: 'không dòng nào chứa từ khoá (có thể tìm theo cột ẩn)', xn: true });
            else if (khongChua) L.push({ muc: 'thấp', msg: khongChua + '/' + o.rowText.length + ' dòng không chứa từ khoá (có thể tìm theo cột khác)', xn: true });
            if (o.sig === base.sig) L.push({ muc: 'trung bình', msg: 'nội dung màn giống hệt lúc chưa tìm — ô tìm có thể không lọc', xn: true });
          }
          if (v.xss && (window.__kiemuiXss || m.querySelector('img[src="x"]'))) L.push({ muc: 'cao', msg: '⚠ XSS: chuỗi gõ vào được chạy như HTML' });
          if (v.ten === 'SQL' && apiErrs().some(a => /^5/.test(a))) L.push({ muc: 'cao', msg: '⚠ máy chủ lỗi 5xx với dấu nháy — kiểm tra xử lý đầu vào' });
          got[v.giaTri] = o;
          ghiThu(L, { man: label, o: lab, loai: 'tìm · ' + v.ten, gia_tri: cut(v.giaTri, 40), so_dong_truoc: base.rows, so_dong_sau: o.rows, tong_ghi: o.total, ms });
        }
        setVal(box, orig); await settle(500);
      }
      if (C.thuOChon > 0) for (const sel of [...m.querySelectorAll('select')].filter(e => vis(e) && !inDialog(e) && !e.disabled).slice(0, 4)) {
        const lab = labelOf(sel).slice(0, 40) || 'ô chọn', orig = sel.value, base = output();
        const opts = [...sel.options].filter(o => o.value !== orig && !o.disabled).slice(0, C.thuOChon);
        let khongDoi = 0;
        for (const op of opts) {
          await kiemCo();
          resetLog(); setVal(sel, op.value); const ms = await settle(400); const o = output();
          const L = []; loiChung(L, o, base);
          if (o.rows === 0 && !o.empty && base.rows > 0) L.push({ muc: 'thấp', msg: '0 dòng nhưng không có thông báo trống', xn: true });
          if (o.total != null && o.rows > o.total) L.push({ muc: 'trung bình', msg: 'số dòng (' + o.rows + ') lớn hơn tổng ghi (' + o.total + ')' });
          if (o.sig === base.sig) khongDoi++;
          ghiThu(L, { man: label, o: lab, loai: 'chọn', gia_tri: cut(txt(op), 40), so_dong_truoc: base.rows, so_dong_sau: o.rows, tong_ghi: o.total, ms });
        }
        if (opts.length >= 2 && khongDoi === opts.length)
          ghiThu([{ muc: 'trung bình', msg: 'thử ' + opts.length + ' lựa chọn, nội dung màn không đổi lần nào — bộ lọc có thể không có tác dụng', xn: true }],
            { man: label, o: lab, loai: 'chọn · tổng hợp', gia_tri: opts.map(txt).slice(0, 4).join(', '), so_dong_truoc: base.rows, so_dong_sau: base.rows, tong_ghi: base.total, ms: 0 });
        setVal(sel, orig); await settle(300);
      }
    }

    /* ---------- kịch bản (chỉ đọc — lệnh ghi vẫn bị chặn kể cả khi choPhep:true) ---------- */
    const findField = (name, tag) => { const n = canon(name); return [...mainEl().querySelectorAll(tag)].filter(vis).find(e => canon(labelOf(e)).includes(n)); };
    const match = (re, s) => re instanceof RegExp ? re.test(s) : canon(s).includes(canon(re));
    async function runScenario(k) {
      const r = { man: k.man, buoc: [] };
      const mi = menuItems.find(x => x.ten === k.man || x.ten.endsWith('› ' + k.man));
      if (!mi || !(await openMenu(mi.mid))) { r.buoc.push({ buoc: 'mở ' + k.man, ok: false, ghi_chu: 'không thấy mục menu' }); scen.push(r); return; }
      resetLog(); await settle();
      for (const b of k.buoc) {
        const st = { buoc: cut(JSON.stringify(b), 120), ok: true, ghi_chu: '' };
        try {
          if (b.nhap) { const e = findField(b.nhap, 'input,textarea'); if (!e) throw new Error('không thấy ô "' + b.nhap + '"'); setVal(e, b.giaTri); await settle(700); }
          else if (b.chon) { const e = findField(b.chon, 'select'); if (!e) throw new Error('không thấy ô chọn "' + b.chon + '"'); const op = [...e.options].find(o => canon(txt(o)).includes(canon(b.giaTri))); if (!op) throw new Error('không có lựa chọn "' + b.giaTri + '"'); setVal(e, op.value); await settle(400); }
          else if (b.bam) { if (camBam(b.bam) && !b.choPhep) throw new Error('nút hành động bị cấm bấm (thêm choPhep:true nếu chắc — lệnh ghi vẫn bị chặn)'); const e = [...mainEl().querySelectorAll('a,button,[role=tab],[role=button]')].find(x => vis(x) && canon(txt(x)).startsWith(canon(b.bam))); if (!e) throw new Error('không thấy "' + b.bam + '"'); e.click(); await settle(); }
          else if (b.cho) await sleep(b.cho);
          if (b.kiemTra) {
            const q = b.kiemTra, o = output(), bad = [];
            if (q.coChu && !match(q.coChu, o.text)) bad.push('thiếu chữ ' + q.coChu);
            if (q.khongCoChu && match(q.khongCoChu, o.text)) bad.push('có chữ ' + q.khongCoChu);
            if (q.soDongToiThieu != null && o.rows < q.soDongToiThieu) bad.push('chỉ ' + o.rows + ' dòng < ' + q.soDongToiThieu);
            if (q.soDongToiDa != null && o.rows > q.soDongToiDa) bad.push(o.rows + ' dòng > ' + q.soDongToiDa);
            if (q.moiDongChua) { const lech = o.rowText.filter(t => !norm(t).includes(norm(q.moiDongChua))); if (lech.length) bad.push(lech.length + ' dòng không chứa "' + q.moiDongChua + '"'); }
            if (q.trangThai) { const st2 = doccTrangThai(); if (canon(st2.tt) !== canon(q.trangThai)) bad.push('trạng thái là "' + st2.tt + '", mong đợi "' + q.trangThai + '"'); }
            if (q.apiKhongLoi && apiErrs().length) bad.push('API lỗi: ' + apiErrs()[0]);
            if (q.url && !match(q.url, location.href)) bad.push('URL không khớp: ' + location.pathname + location.search);
            st.ghi_chu = bad.join(' | ') || ('OK — ' + o.rows + ' dòng'); st.ok = !bad.length;
          }
        } catch (e) { st.ok = false; st.ghi_chu = e.message; }
        r.buoc.push(st); if (!st.ok && !b.kiemTra) break;
      }
      scen.push(r);
    }

    /* ---------- chạy ---------- */
    const tStart = Date.now();
    let danhSach = menuItems.slice();
    if (trangThaiTiep && trangThaiTiep.chiLoi) {
      const tenLoi = new Set(trangThaiTiep.chiLoi);
      danhSach = menuItems.filter(mi => [...tenLoi].some(t => t === mi.ten || t.startsWith(mi.ten + ' ›')));
      res.length = 0;
    }
    canhBao.forEach(c => console.log('%c[kiemui] Cảnh báo: ' + c, 'color:#b60;font-weight:bold'));
    console.log('%c[kiemui] Bắt đầu: ' + danhSach.length + ' mục menu · người chạy: ' + NGUOI.khoa, 'color:#b00;font-weight:bold');
    const luuCkpt = () => { try { localStorage.setItem(KEY_CKPT, hoaChuoi({ origin: location.origin, nguoi: NGUOI.khoa, ts: Date.now(), xong: [...DA_XONG], visited: [...VISITED], res, inputs, ds: DS, nt: NT })); } catch (e) { ghiLoi('lưu điểm dừng', e); } };
    let idx = 0;
    try {
      for (const mi of (C.chiChayKichBan ? [] : danhSach)) {
        if (DA_XONG.has(mi.ten)) { idx++; continue; }
        CO.tienDo = (++idx) + '/' + danhSach.length + ' ' + mi.ten;
        console.log('[kiemui] ' + CO.tienDo);
        resetLog();
        if (!(await openMenu(mi.mid))) { missing.push(mi.ten); continue; }
        const ms = await settle(); await audit(mi.ten, ms, true);
        try { await tryInputs(mi.ten); } catch (e) { if (e === DUNG) throw e; ghiLoi('thử ô nhập · ' + mi.ten, e); }
        if (C.moHoSoDau) { try { await openFirstRow(mi.mid, mi.ten); } catch (e) { if (e === DUNG) throw e; ghiLoi('mở hồ sơ đầu · ' + mi.ten, e); } }
        try { await explore(mi.mid, [], mi.ten, 1, new Set()); } catch (e) { if (e === DUNG) throw e; skipped.push({ man: mi.ten, chu: '*', ly_do: 'lỗi khi duyệt tab: ' + e.message }); ghiLoi('duyệt tab · ' + mi.ten, e); }
        await closeDialog();
        DA_XONG.add(mi.ten);
        luuCkpt();
      }
      for (const k of C.kichBan || []) { console.log('[kiemui] Kịch bản: ' + k.man); await runScenario(k); }
    } catch (e) {
      if (e === DUNG) { dungGiuaChung = true; luuCkpt(); console.log('%c[kiemui] Đã dừng theo yêu cầu — bấm Chạy để tiếp từ mục chưa xong', 'color:#b60'); }
      else throw e;
    }

    if (WS_CHAN.n) canhBao.push(WS_CHAN.n + ' lệnh gửi qua WebSocket bị chặn — nếu màn cần WebSocket để tải dữ liệu, mục "trống/đang tải" có thể báo nhầm');
    ketQua = tongHop({ C, P, res, inputs, DS, NT, scen, skipped, missing, danhSach, NGUOI, canhBao, POSTOK, BYPASS, RUNERR, tStart, dungGiuaChung });
    try { localStorage.setItem(KEY_LAST, hoaChuoi(ketQua)); } catch (e) { ghiLoi('lưu kết quả', e); }
    if (!dungGiuaChung) { try { localStorage.removeItem(KEY_CKPT); } catch (e) {} }
  } finally {
    goChan();
  }

  window.__DQTV_AUDIT = { ketQua };
  console.log('%c[kiemui] Xong: ' + ketQua.so_man_da_kiem + ' màn · ' + ketQua.mau_loi.length + ' mẫu lỗi (cao ' + ketQua.tong_hop.cao + ', TB ' + ketQua.tong_hop.trung_binh + ', thấp ' + ketQua.tong_hop.thap + ')' + (ketQua.lenh_di_vong_bo_chan.length ? ' · ⚠ ' + ketQua.lenh_di_vong_bo_chan.length + ' lệnh mạng đi vòng bộ chặn' : ''), 'color:#070;font-weight:bold');
  console.table(ketQua.mau_loi.slice(0, 30).map(m => ({ mức: m.muc_do, loại: m.loai, số_màn: m.so_man, chi_tiết: m.chi_tiet })));
  capNhatBang();
  return ketQua;
}

/* ============================================================= *
 * 10. TỔNG HỢP: theo màn → MẪU LỖI · hệ thống thiết kế · ngôn từ  *
 * ============================================================= */
function tongHop(x) {
  const { C, res, inputs, DS, NT, danhSach } = x;
  const bySev = (a, b) => (RANK[b.muc_do] || 0) - (RANK[a.muc_do] || 0);
  const issues = res.filter(r => CHECK.some(k => r[k])).map(r => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== '' && v != null))).sort(bySev);
  const inputIssues = inputs.filter(i => i.loi).sort(bySev);

  /* gom theo mẫu lỗi */
  const MAU = {};
  const themMau = (khoa, loai, muc, chiTiet, man, xn) => {
    const o = MAU[khoa] || (MAU[khoa] = { loai, muc_do: muc, chi_tiet: chiTiet, nguyen_tac: NGUYEN_TAC[loai] || NGUYEN_TAC.o_nhap || '', so_man: 0, vi_du_man: [], can_xac_nhan: xn || '' , _m: new Set() });
    if (!o._m.has(man)) { o._m.add(man); o.so_man++; if (o.vi_du_man.length < 4) o.vi_du_man.push(man); }
    if ((RANK[muc] || 0) > (RANK[o.muc_do] || 0)) o.muc_do = muc;
  };
  const chuanHoaDuong = s => String(s).replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, ':id').replace(/\/\d+(?=\/|$)/g, '/:id');
  for (const r of res) {
    for (const k of CHECK) {
      if (!r[k]) continue;
      const muc = val(MUC, k, r[k]), xn = val(CAN_XN, k, r[k]);
      if (LOAI_PHAN_TU.includes(k) && r.__tp && r.__tp[k] && r.__tp[k].length) {
        for (const tp of new Set(r.__tp[k])) themMau(k + '·' + tp, k, muc, 'thành phần ' + tp, r.tab, xn);
      } else if (k === 'api_loi' || k === 'api_cham' || k === 'chan_ghi') {
        for (const p of r[k].split(' | ')) { const c = chuanHoaDuong(p.replace(/^\d+ms /, '')); themMau(k + '·' + c, k, val(MUC, k, p), c, r.tab, val(CAN_XN, k, p)); }
      } else if (k === 'chu_la' || k === 'ma_enum_lo') {
        for (const p of r[k].split(', ')) themMau(k + '·' + p, k, muc, p, r.tab, xn);
      } else if (k === 'du_lieu_nhay_cam') {
        for (const p of r[k].split(' | ')) themMau(k + '·' + p.split(' «')[0], k, muc, p.split(' «')[0], r.tab, xn);
      } else if (['js_loi', 'dinh_dang_ngay_tron', 'dinh_dang_so_tron', 'quy_trinh_loi', 'rong_nhung_api_loi', 'tieu_de_lech_menu', 'phan_tram_vo_ly'].includes(k)) {
        const ct = cut(r[k], 120); themMau(k + '·' + ct.replace(/\d+/g, 'N'), k, muc, ct, r.tab, xn);
      } else {
        themMau(k, k, muc, '', r.tab, xn);   // cùng loại trên nhiều màn (vd tràn ngang, nhiều nút chính) gom làm một
      }
    }
  }
  for (const i of inputIssues) for (const p of i.loi.split(' | ')) {
    const xn = /^\[cần xác nhận\]/.test(p) ? 'kiểm bằng mắt' : '';
    const ct = p.replace(/^\[cần xác nhận\] /, '').replace(/\d+/g, 'N').replace(/"[^"]*"/g, '"…"');
    themMau('o_nhap·' + i.loai + '·' + ct, 'o_nhap', i.muc_do, i.loai + ' — ' + ct, i.man + ' · ' + i.o, xn);
  }
  const mau_loi = Object.values(MAU).map(o => { delete o._m; return o; })
    .sort((a, b) => (RANK[b.muc_do] - RANK[a.muc_do]) || (b.so_man - a.so_man));

  /* hệ thống thiết kế */
  const xep = (bangGT, n = 12) => Object.entries(bangGT).map(([gt, o]) => ({ gia_tri: gt, lan: o.n, so_man: o.so_man })).sort((a, b) => b.lan - a.lan).slice(0, n);
  const ch = C.chuanDS || {};
  const dsKq = { co_chu: { so_luong: Object.keys(DS.coChu).length, chuan_toi_da: ch.coChuToiDa, pho_bien: xep(DS.coChu) },
    mau_chu: { so_luong: Object.keys(DS.mauChu).length, chuan_toi_da: ch.mauChuToiDa, pho_bien: xep(DS.mauChu) },
    mau_nen: { so_luong: Object.keys(DS.mauNen).length, chuan_toi_da: ch.mauNenToiDa, pho_bien: xep(DS.mauNen) },
    bo_goc: { so_luong: Object.keys(DS.boGoc).length, chuan_toi_da: ch.boGocToiDa, pho_bien: xep(DS.boGoc) },
    do_bong: { so_luong: Object.keys(DS.doBong).length, chuan_toi_da: ch.doBongToiDa, pho_bien: xep(DS.doBong, 6) },
    lech_luoi: { luoi: ch.luoi, so_gia_tri: Object.keys(DS.lechLuoi).length, pho_bien: xep(DS.lechLuoi) },
    nut_cung_nhan_khac_kieu: Object.values(DS.nut).filter(o => Object.keys(o.kieu).length > 1).map(o => ({ nhan: o.nhan, so_kieu: Object.keys(o.kieu).length, kieu: xep(o.kieu, 4) })).sort((a, b) => b.so_kieu - a.so_kieu).slice(0, 20) };
  const vuot = [];
  for (const [k, ten] of [['co_chu', 'cỡ chữ'], ['mau_chu', 'màu chữ'], ['mau_nen', 'màu nền'], ['bo_goc', 'bo góc'], ['do_bong', 'đổ bóng']])
    if (dsKq[k].chuan_toi_da && dsKq[k].so_luong > dsKq[k].chuan_toi_da) vuot.push(dsKq[k].so_luong + ' ' + ten + ' (chuẩn ≤ ' + dsKq[k].chuan_toi_da + ')');
  if (dsKq.lech_luoi.so_gia_tri) vuot.push(dsKq.lech_luoi.so_gia_tri + ' giá trị khoảng cách lệch lưới ' + ch.luoi + 'px');
  if (dsKq.nut_cung_nhan_khac_kieu.length) vuot.push(dsKq.nut_cung_nhan_khac_kieu.length + ' nhãn nút có nhiều kiểu');
  dsKq.vuot_chuan = vuot;

  /* ngôn từ */
  const nhieu = (bangGT, loc) => Object.values(bangGT).map(o => Object.entries(o).filter(([k]) => k !== '_l')).filter(e => e.length > 1 && (!loc || loc(e)))
    .map(e => ({ cach_viet: e.map(([w, o]) => w + ' (' + o.so_man + ' màn)'), vi_du_man: [...new Set(e.flatMap(([, o]) => o.man))].slice(0, 3) })).slice(0, 30);
  const toneOnly = s => { let t = String(s).normalize('NFC'); for (const [a, b] of DAU_CU_MOI) { t = t.split(a).join(b); } return t; };
  const ntKq = C.kiemNgonTu ? {
    mot_tu_nhieu_cach_viet: nhieu(NT.tu, e => new Set(e.map(([w]) => w)).size > 1),
    khac_hoa_thuong: nhieu(NT.nhan, e => new Set(e.map(([w]) => toneOnly(w))).size > 1 && new Set(e.map(([w]) => toneOnly(w).toLowerCase())).size === 1),
    lan_ngon_ngu: xep(NT.ngoai, 20),
    unicode_to_hop: xep(NT.nfd, 20),
    dinh_dang_ngay_dung: xep(NT.ngay),
  } : {};
  if (ntKq.dinh_dang_ngay_dung && ntKq.dinh_dang_ngay_dung.length > 1) ntKq.canh_bao = 'Hệ thống dùng ' + ntKq.dinh_dang_ngay_dung.length + ' định dạng ngày khác nhau';

  const dem = { cao: 0, trung_binh: 0, thap: 0 };
  mau_loi.forEach(m => { if (m.muc_do === 'cao') dem.cao++; else if (m.muc_do === 'trung bình') dem.trung_binh++; else dem.thap++; });
  return {
    cong_cu: 'kiemui', phien_ban: PHIEN_BAN, du_an: C.tenDuAn || '', ngon_ngu: C.ngonNgu,
    url: location.origin, luc: new Date().toLocaleString(goiCua(C).locale), thoi_gian_s: Math.round((Date.now() - x.tStart) / 1000),
    dung_giua_chung: x.dungGiuaChung, nguoi_chay: x.NGUOI, canh_bao: x.canhBao, co_dac_ta: !!C.dacTa,
    do_phu: { so_muc_menu: danhSach.length, so_man_da_kiem: res.length, menu_khong_mo_duoc: x.missing.length, ty_le_mo_duoc: danhSach.length ? Math.round(100 * (danhSach.length - x.missing.length) / danhSach.length) + '%' : '—' },
    tong_hop: dem,
    mau_loi, he_thong_thiet_ke: C.kiemThietKe ? dsKq : {}, ngon_tu: ntKq,
    so_muc_menu: danhSach.length, so_man_da_kiem: res.length, man_co_van_de: issues.length,
    man_cao: issues.filter(r => r.muc_do === 'cao').length, man_trung_binh: issues.filter(r => r.muc_do === 'trung bình').length, man_thap: issues.filter(r => r.muc_do === 'thấp').length,
    o_nhap_da_thu: inputs.length, o_nhap_co_loi: inputIssues.length,
    menu_khong_mo_duoc: x.missing,
    bieu_do_chua_bam_duoc: res.filter(r => { const m = /^(\d+)\/(\d+)/.exec(r.bieu_do || ''); return m && +m[1] < +m[2]; }).map(r => r.tab + ' (' + r.bieu_do + ')'),
    lenh_di_vong_bo_chan: [...new Set(x.BYPASS)].slice(0, 20),
    post_cho_qua: [...new Set(x.POSTOK)].slice(0, 20),
    loi_khi_chay: x.RUNERR,
    van_de: issues, loi_o_nhap: inputIssues, kich_ban: x.scen, bo_qua_khong_bam: x.skipped,
    da_kiem: res.map(r => r.tab + ' — ' + r.url), thu_o_nhap: inputs,
  };
}

/* ============================================================= *
 * 11. THĂM DÒ — công cụ nhận ra cấu trúc hệ thống thế nào         *
 * ============================================================= */
function thamDo(over) {
  const C = cfgHienTai(over), P = goiCua(C), U = taoTienIch(C, P);
  const rows = [], add = (muc, ket_qua, ok, goi_y) => rows.push({ muc, ket_qua, '': ok ? '✔' : '⚠', goi_y: ok ? '' : goi_y });
  const tm = kiemTenMien(C);
  add('Tên miền', location.hostname, !tm.chan && !tm.canhBao, tm.chan || tm.canhBao);
  const sb = U.side(), BAM = 'a[href],[role=link],[role=menuitem],[onclick]', nItems = sb ? sb.querySelectorAll(BAM).length : 0;
  add('Thanh menu', sb ? U.desc(sb) + ' · ' + nItems + ' mục · vd: ' + [...sb.querySelectorAll(BAM)].slice(0, 4).map(U.txt).filter(Boolean).map(t => cut(t, 20)).join(', ') : '(không thấy)', !!sb && nItems >= 3, 'Khai vungMenu: selector thanh menu');
  const m = U.mainEl();
  add('Vùng chính', U.desc(m), m !== document.body, 'Đang dùng cả trang — khai vungChinh nếu menu/header bị tính vào nội dung');
  const t = U.bang(), grid = !t && [...m.querySelectorAll('[role=grid],[role=table]')].find(U.vis);
  add('Bảng dữ liệu', t ? 'table · ' + t.querySelectorAll('tbody tr').length + ' dòng' : grid ? U.desc(grid) + ' (lưới role=grid)' : '(màn này không có)', true, '');
  const boxes = [...m.querySelectorAll('input[type=search],input[type=text],input:not([type])')].filter(e => U.vis(e) && P.oTim.test(U.labelOf(e)));
  add('Ô tìm', boxes.length ? boxes.map(b => '"' + cut(U.labelOf(b), 30) + '"').join(', ') : '(màn này không có)', true, '');
  add('Gói ngôn ngữ', C.ngonNgu + (C.tenDuAn ? ' · dự án ' + C.tenDuAn : ''), true, '');
  const ng = nhanNguoiChay(C, U);
  add('Người đăng nhập', ng.khoa, ng.khoa !== '(không rõ)', 'Khai nguoiChay để điểm dừng không trộn kết quả giữa các vai');
  if (C.dacTa) add('Đặc tả quy trình', (C.dacTa.trangThai || []).length + ' trạng thái · ' + (C.dacTa.quyTac || []).length + ' quy tắc', true, '');
  const loiCfg = C.__loiCauHinh || []; if (loiCfg.length) add('Cấu hình', loiCfg.join('; '), false, 'Sửa hoặc xoá các khoá trên');
  console.table(rows);
  return rows;
}

/* ============================================================= *
 * 12. BẢNG ĐIỀU KHIỂN (Shadow DOM)                               *
 * ============================================================= */
let host, root, hen = null, cheDoKq = 'mau';
function moBang() {
  if (host) { host.style.display = host.style.display === 'none' ? 'block' : 'none'; return; }
  host = document.createElement('div'); host.id = PANEL_ID;
  host.style.cssText = 'all:initial;position:fixed;top:12px;right:12px;z-index:2147483647;display:block';
  (document.documentElement || document.body).appendChild(host);
  root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = `
  <style>
    :host{all:initial}
    .w{font:13px/1.45 system-ui,Segoe UI,Arial;width:380px;max-height:80vh;display:flex;flex-direction:column;background:#fff;color:#1a1a1a;border:1px solid #c4c4c4;border-radius:8px;overflow:hidden}
    .h{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#0b3d66;color:#fff;cursor:move}
    .h b{flex:1;font-size:13px}
    .h button{background:transparent;border:0;color:#fff;cursor:pointer;font-size:14px;min-width:24px;min-height:24px}
    .tabs{display:flex;border-bottom:1px solid #ddd}
    .tabs button{flex:1;padding:8px;border:0;background:#f4f4f4;cursor:pointer;font:inherit;color:#1a1a1a}
    .tabs button.on{background:#fff;font-weight:600;box-shadow:inset 0 -2px 0 #0b3d66}
    .body{padding:12px;overflow:auto}
    .r{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0;align-items:center}
    button.b{padding:6px 12px;border:1px solid #0b3d66;background:#0b3d66;color:#fff;border-radius:4px;cursor:pointer;font:inherit;min-height:28px}
    button.g{padding:6px 12px;border:1px solid #8a8a8a;background:#fff;color:#1a1a1a;border-radius:4px;cursor:pointer;font:inherit;min-height:28px}
    button:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #1565c0;outline-offset:2px}
    button:disabled{opacity:.45;cursor:default}
    textarea{width:100%;height:160px;font:12px/1.4 ui-monospace,Consolas,monospace;border:1px solid #8a8a8a;border-radius:4px;padding:8px;box-sizing:border-box}
    .prog{font-size:12px;color:#333;margin:8px 0;min-height:18px}
    table{width:100%;border-collapse:collapse;font-size:12px}
    th,td{border:1px solid #e0e0e0;padding:4px 6px;text-align:left;vertical-align:top}
    tr.row{cursor:pointer} tr.row:hover td{background:#eef5ff}
    .muted{color:#555;font-size:12px}
    .warn{color:#8a4b00;font-size:12px;margin:4px 0}
    .pill{display:inline-block;padding:1px 8px;border-radius:8px;font-size:11px;font-weight:600}
    .pill.cao{background:#b71c1c;color:#fff}.pill.tb{background:#8a4b00;color:#fff}.pill.thap{background:#555;color:#fff}
    select{font:inherit;padding:4px;border:1px solid #8a8a8a;border-radius:4px}
  </style>
  <div class="w">
    <div class="h" id="h"><b id="tieude">Kiểm UI v${PHIEN_BAN}</b><button id="min" title="Thu gọn (Alt+Shift+D)" aria-label="Thu gọn">▁</button></div>
    <div class="tabs" role="tablist">
      <button data-t="run" class="on" role="tab">Chạy</button>
      <button data-t="cfg" role="tab">Cấu hình</button>
      <button data-t="res" role="tab">Kết quả</button>
    </div>
    <div class="body" id="body"></div>
  </div>`;
  (function keo() {
    const h = root.getElementById('h'); let sx, sy, ox, oy, on = false;
    h.addEventListener('mousedown', e => { if (e.target.tagName === 'BUTTON') return; on = true; sx = e.clientX; sy = e.clientY; const r = host.getBoundingClientRect(); ox = r.left; oy = r.top; host.style.left = ox + 'px'; host.style.top = oy + 'px'; host.style.right = 'auto'; e.preventDefault(); });
    addEventListener('mousemove', e => { if (!on) return; host.style.left = (ox + e.clientX - sx) + 'px'; host.style.top = (oy + e.clientY - sy) + 'px'; });
    addEventListener('mouseup', () => on = false);
  })();
  root.getElementById('min').onclick = () => host.style.display = 'none';
  root.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { root.querySelectorAll('.tabs button').forEach(x => x.classList.remove('on')); b.classList.add('on'); veThe(b.dataset.t); });
  capTieuDe(); veThe('run');
}
function capTieuDe() { if (!root) return; const c = cfgHienTai(); root.getElementById('tieude').textContent = 'Kiểm UI v' + PHIEN_BAN + (c.tenDuAn ? ' · ' + c.tenDuAn : ''); }
function el(html) { const d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
const pillCua = m => m === 'cao' ? 'cao' : m === 'trung bình' ? 'tb' : 'thap';

function veThe(t) {
  const body = root.getElementById('body'); body.innerHTML = '';
  if (t === 'run') {
    body.appendChild(el(`<div>
      <div class="r">
        <button class="b" id="r-chay">▶ Chạy</button>
        <button class="g" id="r-tam">⏸ Tạm dừng</button>
        <button class="g" id="r-dung">■ Dừng</button>
      </div>
      <div class="r">
        <button class="g" id="r-tham">🔍 Thăm dò</button>
        <button class="g" id="r-loi">↻ Chạy lại mục lỗi</button>
      </div>
      <div class="r"><label>Bộ cấu hình:
        <select id="r-hoso"><option value="">(đang dùng)</option><option value="nhanh">nhanh</option><option value="day-du">đầy đủ</option><option value="bao-mat">bảo mật</option></select></label>
      </div>
      <div class="prog" id="r-prog" role="status">Chưa chạy.</div>
      <div class="muted" id="r-note"></div>
      <div id="r-do"></div>
      <div class="r"><button class="g" id="r-xoa">Xoá dữ liệu công cụ trên máy này</button></div>
    </div>`));
    root.getElementById('r-chay').onclick = () => { const h = root.getElementById('r-hoso').value; if (h) api.hoSo(h); api.chay(); };
    root.getElementById('r-tam').onclick = () => { if (CO.tamDung) { api.tiep(); root.getElementById('r-tam').textContent = '⏸ Tạm dừng'; } else { api.tamDung(); root.getElementById('r-tam').textContent = '▶ Tiếp'; } };
    root.getElementById('r-dung').onclick = () => api.dung();
    root.getElementById('r-loi').onclick = () => api.chayLaiLoi();
    root.getElementById('r-xoa').onclick = () => { api.xoaDuLieu(); root.getElementById('r-note').textContent = 'Đã xoá cấu hình, điểm dừng và kết quả lưu trên máy này.'; };
    root.getElementById('r-tham').onclick = () => {
      const rows = thamDo(); const box = root.getElementById('r-do');
      box.innerHTML = '<table><thead><tr><th></th><th>Mục</th><th>Công cụ nhận ra</th></tr></thead><tbody>' +
        rows.map(r => '<tr><td>' + esc(r['']) + '</td><td>' + esc(r.muc) + '</td><td>' + esc(r.ket_qua) + (r.goi_y ? '<div class="warn">' + esc(r.goi_y) + '</div>' : '') + '</td></tr>').join('') + '</tbody></table>';
    };
    try { const c = localStorage.getItem(KEY_CKPT); if (c) { const ck = doChuoi(c); if (ck.origin === location.origin) root.getElementById('r-note').textContent = 'Có điểm dừng lúc ' + new Date(ck.ts).toLocaleString('vi-VN') + ' (' + ck.xong.length + ' mục, người chạy: ' + (ck.nguoi || '?') + '). Bấm Chạy để tiếp — khác người đăng nhập sẽ chạy lại từ đầu.'; } } catch (e) {}
    capNhatBang();
  }
  if (t === 'cfg') {
    const cur = cfgHienTai();
    const show = Object.fromEntries(Object.keys(KIEU).map(k => [k, cur[k]]));
    body.appendChild(el(`<div>
      <div class="muted">Sửa trực tiếp (cú pháp JS, dùng được /regex/). Bấm Áp dụng để lưu. Không có khoá mở ghi — công cụ luôn chỉ đọc.</div>
      <textarea id="c-txt" aria-label="Cấu hình"></textarea>
      <div class="r">
        <button class="b" id="c-ap">Áp dụng &amp; lưu</button>
        <button class="g" id="c-lai">Về mặc định</button>
        <button class="g" id="c-xuat">Xuất</button>
        <button class="g" id="c-nhap">Nhập</button>
      </div>
      <div class="muted" id="c-msg" role="status"></div>
    </div>`));
    const msg = s => { root.getElementById('c-msg').textContent = s; };
    root.getElementById('c-txt').value = jsLiteral(show);
    root.getElementById('c-ap').onclick = () => {
      let o; try { o = new Function('return (' + root.getElementById('c-txt').value + ')')(); } catch (e) { msg('⚠ Sai cú pháp: ' + e.message); return; }
      const { loi } = locKhoa(o); if (loi.length) { msg('⚠ ' + loi.join('; ')); return; }
      api.dat(o); capTieuDe(); msg('✔ Đã lưu.');
    };
    root.getElementById('c-lai').onclick = () => { api.datLai(); capTieuDe(); veThe('cfg'); };
    root.getElementById('c-xuat').onclick = () => { root.getElementById('c-txt').value = api.xuatCauHinh(); msg('Đã đưa cấu hình ra ô trên, copy để chuyển máy.'); };
    root.getElementById('c-nhap').onclick = () => { try { const r = api.nhapCauHinh(root.getElementById('c-txt').value); capTieuDe(); veThe('cfg'); if (r && r.loi && r.loi.length) msg('⚠ Bỏ qua: ' + r.loi.join('; ')); } catch (e) { msg('⚠ ' + e.message); } };
  }
  if (t === 'res') {
    const kq = layKetQua();
    if (!kq) { body.appendChild(el('<div class="muted">Chưa có kết quả.</div>')); return; }
    const head = el(`<div>
      <div class="r muted">${esc(kq.luc)} · ${esc(kq.do_phu.so_man_da_kiem)} màn · độ phủ menu ${esc(kq.do_phu.ty_le_mo_duoc)} · ${esc(kq.nguoi_chay && kq.nguoi_chay.khoa)}</div>
      ${(kq.canh_bao || []).map(c => '<div class="warn">⚠ ' + esc(c) + '</div>').join('')}
      ${(kq.lenh_di_vong_bo_chan || []).length ? '<div class="warn">⚠ ' + kq.lenh_di_vong_bo_chan.length + ' lệnh mạng đi vòng bộ chặn — trên hệ thống này công cụ không đảm bảo chặn ghi tuyệt đối</div>' : ''}
      <div class="r">
        <label>Xem: <select id="f-xem"><option value="mau">theo mẫu lỗi</option><option value="man">theo màn</option><option value="ds">thiết kế &amp; ngôn từ</option></select></label>
        <label>Mức: <select id="f-muc"><option value="">tất cả</option><option value="cao">cao</option><option value="trung bình">trung bình</option><option value="thấp">thấp</option></select></label>
      </div>
      <div class="r"><button class="g" id="x-html">HTML</button><button class="g" id="x-csv">CSV</button><button class="g" id="x-json">JSON</button></div>
    </div>`);
    body.appendChild(head);
    const wrap = el('<div></div>'); body.appendChild(wrap);
    root.getElementById('f-xem').value = cheDoKq;
    const render = () => {
      const f = root.getElementById('f-muc').value; cheDoKq = root.getElementById('f-xem').value;
      if (cheDoKq === 'ds') { wrap.innerHTML = htmlThietKe(kq); return; }
      const rows = (cheDoKq === 'mau' ? kq.mau_loi : kq.van_de).filter(r => !f || r.muc_do === f);
      if (!rows.length) { wrap.innerHTML = '<div class="muted">Không có mục khớp.</div>'; return; }
      if (cheDoKq === 'mau') {
        wrap.innerHTML = '<table><thead><tr><th>Mức</th><th>Mẫu lỗi</th><th>Số màn</th></tr></thead><tbody>' + rows.map(m =>
          '<tr><td><span class="pill ' + pillCua(m.muc_do) + '">' + esc(m.muc_do) + '</span></td><td><b>' + esc(m.loai) + '</b>' + (m.chi_tiet ? ' — ' + esc(m.chi_tiet) : '') +
          '<div class="muted">' + esc(m.nguyen_tac) + (m.can_xac_nhan ? ' · cần xác nhận: ' + esc(m.can_xac_nhan) : '') + '</div><div class="muted">vd: ' + esc(m.vi_du_man.join(' · ')) + '</div></td><td>' + esc(m.so_man) + '</td></tr>').join('') + '</tbody></table>';
      } else {
        const tb = el('<table><thead><tr><th>Màn</th><th>Mức</th><th>Vấn đề</th></tr></thead><tbody></tbody></table>'), tbody = tb.querySelector('tbody');
        rows.forEach(r => {
          const van = CHECK.filter(k => r[k]).map(k => '<b>' + esc(k) + '</b>: ' + esc(cut(r[k], 140))).join('<br>');
          const tr = el('<table><tbody><tr class="row"><td>' + esc(r.tab) + '</td><td><span class="pill ' + pillCua(r.muc_do) + '">' + esc(r.muc_do) + '</span></td><td>' + van + '</td></tr></tbody></table>').querySelector('tr');
          tr.onclick = () => api.moMan(r.url, r.tab); tbody.appendChild(tr);
        });
        wrap.innerHTML = ''; wrap.appendChild(tb);
      }
    };
    root.getElementById('f-muc').onchange = render; root.getElementById('f-xem').onchange = render;
    root.getElementById('x-json').onclick = () => api.xuat('json');
    root.getElementById('x-csv').onclick = () => api.xuat(cheDoKq === 'man' ? 'csv-man' : 'csv');
    root.getElementById('x-html').onclick = () => api.xuat('html');
    render();
  }
}
function htmlThietKe(kq) {
  const d = kq.he_thong_thiet_ke || {}, n = kq.ngon_tu || {};
  const bangGT = (tieuDe, o) => !o || !o.pho_bien ? '' : '<h4>' + esc(tieuDe) + ' — ' + esc(o.so_luong != null ? o.so_luong : o.so_gia_tri) + ' giá trị' + (o.chuan_toi_da ? ' (chuẩn ≤ ' + esc(o.chuan_toi_da) + ')' : '') + '</h4><table><tbody>' +
    o.pho_bien.map(p => '<tr><td>' + esc(p.gia_tri) + '</td><td>' + esc(p.lan) + ' lần</td><td>' + esc(p.so_man) + ' màn</td></tr>').join('') + '</tbody></table>';
  const ds = (tieuDe, arr, f) => !arr || !arr.length ? '' : '<h4>' + esc(tieuDe) + ' (' + arr.length + ')</h4><table><tbody>' + arr.map(a => '<tr><td>' + f(a) + '</td></tr>').join('') + '</tbody></table>';
  return (d.vuot_chuan && d.vuot_chuan.length ? '<div class="warn">' + d.vuot_chuan.map(esc).join('<br>') + '</div>' : '') +
    bangGT('Cỡ chữ', d.co_chu) + bangGT('Màu chữ', d.mau_chu) + bangGT('Màu nền', d.mau_nen) + bangGT('Bo góc', d.bo_goc) + bangGT('Đổ bóng', d.do_bong) + bangGT('Khoảng cách lệch lưới', d.lech_luoi) +
    ds('Cùng nhãn nút, khác kiểu', d.nut_cung_nhan_khac_kieu, a => '<b>' + esc(a.nhan) + '</b> — ' + esc(a.so_kieu) + ' kiểu<div class="muted">' + a.kieu.map(k => esc(k.gia_tri) + ' (' + esc(k.so_man) + ' màn)').join('<br>') + '</div>') +
    ds('Một từ, nhiều cách viết', n.mot_tu_nhieu_cach_viet, a => esc(a.cach_viet.join(' · '))) +
    ds('Cùng nhãn, khác hoa/thường', n.khac_hoa_thuong, a => esc(a.cach_viet.join(' · '))) +
    ds('Lẫn ngôn ngữ', n.lan_ngon_ngu, a => esc(a.gia_tri) + ' (' + esc(a.so_man) + ' màn)') +
    ds('Chữ Unicode tổ hợp (NFD)', n.unicode_to_hop, a => esc(a.gia_tri)) +
    ds('Định dạng ngày đang dùng', n.dinh_dang_ngay_dung, a => esc(a.gia_tri) + ' (' + esc(a.so_man) + ' màn)');
}
function capNhatBang() {
  if (!root) return;
  const p = root.getElementById('r-prog'); if (p) p.textContent = CO.dangChay ? ('Đang: ' + CO.tienDo) : (CO.tienDo || 'Xong.');
  const onRes = root.querySelector('.tabs button[data-t=res].on'); if (onRes && !CO.dangChay) veThe('res');
}
function batTienDo() { clearInterval(hen); hen = setInterval(() => { if (!CO.dangChay) { clearInterval(hen); hen = null; } const p = root && root.getElementById('r-prog'); if (p && CO.dangChay) p.textContent = 'Đang: ' + CO.tienDo; }, 700); }

function jsLiteral(o, ind = '') {
  if (o instanceof RegExp) return o.toString();
  if (o === null || o === undefined) return 'null';
  if (Array.isArray(o)) { if (!o.length) return '[]'; return '[\n' + o.map(v => ind + '  ' + jsLiteral(v, ind + '  ')).join(',\n') + '\n' + ind + ']'; }
  if (typeof o === 'object') { const ks = Object.keys(o); if (!ks.length) return '{}'; return '{\n' + ks.map(k => ind + '  ' + k + ': ' + jsLiteral(o[k], ind + '  ')).join(',\n') + '\n' + ind + '}'; }
  return JSON.stringify(o);
}
function taiTep(ten, noiDung, kieu) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([noiDung], { type: kieu })); a.download = ten;
  (document.body || document.documentElement).appendChild(a); a.click(); a.remove();
}
const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
function sangCSV(kq) {
  const cols = ['muc_do', 'loai', 'chi_tiet', 'so_man', 'vi_du_man', 'nguyen_tac', 'can_xac_nhan'];
  return '\ufeff' + cols.join(',') + '\n' + (kq.mau_loi || []).map(r => cols.map(c => q(Array.isArray(r[c]) ? r[c].join(' · ') : r[c])).join(',')).join('\n');
}
function sangCSVMan(kq) {
  const cols = ['tab', 'url', 'muc_do', ...CHECK, 'can_xac_nhan'];
  return '\ufeff' + cols.join(',') + '\n' + (kq.van_de || []).map(r => cols.map(c => q(r[c])).join(',')).join('\n');
}
function sangHTML(kq) {
  const cls = m => m === 'cao' ? 'cao' : m === 'trung bình' ? 'tb' : '';
  const mau = (kq.mau_loi || []).map(m => `<tr class="${cls(m.muc_do)}"><td>${esc(m.muc_do)}</td><td><b>${esc(m.loai)}</b>${m.chi_tiet ? ' — ' + esc(m.chi_tiet) : ''}<div class=m>${esc(m.nguyen_tac)}${m.can_xac_nhan ? ' · cần xác nhận: ' + esc(m.can_xac_nhan) : ''}</div></td><td>${esc(m.so_man)}</td><td>${esc(m.vi_du_man.join(' · '))}</td></tr>`).join('');
  const man = (kq.van_de || []).map(r => `<tr class="${cls(r.muc_do)}"><td>${esc(r.tab)}</td><td>${esc(r.muc_do)}</td><td>${esc(r.url)}</td><td>${CHECK.filter(k => r[k]).map(k => '<b>' + esc(k) + '</b>: ' + esc(r[k])).join('<br>')}</td></tr>`).join('');
  return `<!doctype html><html lang="vi"><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Kiểm UI — ${esc(kq.du_an || kq.url)}</title>
<style>body{font:14px/1.5 system-ui,Segoe UI,Arial;margin:24px;color:#1a1a1a;max-width:1200px}h1{font-size:20px}h2{font-size:16px;margin-top:32px}h4{font-size:14px;margin:16px 0 4px}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #ddd;padding:6px 8px;text-align:left;vertical-align:top}tr.cao td{background:#fdecea}tr.tb td{background:#fff6e5}
.m,.muted{color:#555;font-size:12px}.warn{color:#8a4b00}.wrap{overflow-x:auto}</style>
<h1>Kiểm UI — ${esc(kq.du_an || '')} ${esc(kq.url)}</h1>
<p class=m>${esc(kq.luc)} · người chạy: ${esc(kq.nguoi_chay && kq.nguoi_chay.khoa)} · ${esc(kq.do_phu.so_man_da_kiem)} màn · độ phủ menu ${esc(kq.do_phu.ty_le_mo_duoc)} · mẫu lỗi: cao ${esc(kq.tong_hop.cao)}, trung bình ${esc(kq.tong_hop.trung_binh)}, thấp ${esc(kq.tong_hop.thap)}</p>
${(kq.canh_bao || []).map(c => '<p class=warn>⚠ ' + esc(c) + '</p>').join('')}
${(kq.lenh_di_vong_bo_chan || []).length ? '<p class=warn>⚠ Lệnh mạng đi vòng bộ chặn: ' + esc(kq.lenh_di_vong_bo_chan.join(' · ')) + '</p>' : ''}
<h2>Mẫu lỗi (gom theo thành phần / loại)</h2><div class=wrap><table><thead><tr><th>Mức</th><th>Mẫu lỗi · nguyên tắc</th><th>Số màn</th><th>Ví dụ</th></tr></thead><tbody>${mau}</tbody></table></div>
<h2>Hệ thống thiết kế &amp; ngôn từ</h2><div class=wrap>${htmlThietKe(kq)}</div>
<h2>Theo màn</h2><div class=wrap><table><thead><tr><th>Màn</th><th>Mức</th><th>URL</th><th>Vấn đề</th></tr></thead><tbody>${man}</tbody></table></div>
<h2>Không kiểm</h2><p class=m>Màn không mở được: ${esc((kq.menu_khong_mo_duoc || []).join(', ') || 'không')} · bỏ qua không bấm: ${esc((kq.bo_qua_khong_bam || []).length)} mục</p></html>`;
}
function layKetQua() { let kq; try { kq = doChuoi(localStorage.getItem(KEY_LAST) || 'null'); } catch (e) {} return (window.__DQTV_AUDIT && window.__DQTV_AUDIT.ketQua) || kq; }

/* ============================================================= *
 * 13. LỆNH dqtv.* / kiemUI.*                                     *
 * ============================================================= */
const KHOA_NHAY_CAM_GHI = /pass|mat-?khau|mật khẩu|otp|token|secret|pin|cvv|one-time/i;
async function chayAnToan(fn) {
  if (CO.dangChay) { console.warn('[kiemui] Đang chạy. Dùng dung() trước.'); return; }
  CO.dung = false; CO.tamDung = false; CO.dangChay = true; capNhatBang(); batTienDo();
  try { return await fn(); }
  catch (e) { console.log('%c[kiemui] LỖI: ' + (e && e.message || e), 'color:#fff;background:#b00;padding:2px 6px'); CO.tienDo = 'Lỗi: ' + (e && e.message || e); }
  finally { CO.dangChay = false; capNhatBang(); }
}
const api = {
  cauHinh() { const c = cfgHienTai(); console.log(jsLiteral(Object.fromEntries(Object.keys(KIEU).map(k => [k, c[k]])))); return c; },
  dat(a, b) {
    const cur = docCfgLuu(); const patch = typeof a === 'string' ? { [a]: b } : (a || {});
    const { ok, loi } = locKhoa(patch); loi.forEach(e => console.warn('[kiemui] ' + e));
    Object.assign(cur, ok); luuCfg(cur); console.log('[kiemui] Đã lưu:', Object.keys(ok).join(', ') || '(không có)'); capTieuDe(); return this;
  },
  duAn(x) {
    const o = typeof x === 'string' ? DU_AN_CO_SAN[x.toLowerCase()] : x;
    if (!o) { console.warn('[kiemui] Không có hồ sơ dự án "' + x + '". Có: ' + Object.keys(DU_AN_CO_SAN).join(', ') + ' — hoặc truyền đối tượng { tenDuAn, ngonNgu, ... }'); return this; }
    const { ten, ...khac } = o; if (ten && !khac.tenDuAn) khac.tenDuAn = ten;
    return this.dat(khac);
  },
  datLai() { try { localStorage.removeItem(KEY_CFG); } catch (e) {} delete window.DQTV_CONFIG; delete window.KIEMUI_CONFIG; console.log('[kiemui] Về mặc định.'); capTieuDe(); return this; },
  hoSo(ten) { const h = HO_SO[ten]; if (!h) { console.warn('[kiemui] Không có bộ "' + ten + '". Có: ' + Object.keys(HO_SO).join(', ')); return this; } this.dat(h); console.log('[kiemui] Dùng bộ:', ten); return this; },
  xuatCauHinh() { return hoaChuoi(docCfgLuu()); },
  nhapCauHinh(s) { const o = typeof s === 'string' ? doChuoi(s) : s; const r = locKhoa(o); r.loi.forEach(e => console.warn('[kiemui] ' + e)); const cur = docCfgLuu(); Object.assign(cur, r.ok); luuCfg(cur); console.log('[kiemui] Đã nhập cấu hình.'); return r; },
  xoaDuLieu() { [KEY_CFG, KEY_CKPT, KEY_LAST].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} }); delete window.__DQTV_AUDIT; console.log('[kiemui] Đã xoá dữ liệu công cụ trên máy này.'); return this; },
  thamDo(over) { return thamDo(over); },

  chay(over) {
    return chayAnToan(async () => {
      let tiep = null;
      try { const c = localStorage.getItem(KEY_CKPT); if (c) { const ck = doChuoi(c);
        if (ck.origin === location.origin) { const C = cfgHienTai(over); const nguoi = nhanNguoiChay(C, taoTienIch(C, goiCua(C))).khoa;
          if (ck.nguoi === nguoi) tiep = ck;
          else { console.warn('[kiemui] Điểm dừng là của "' + ck.nguoi + '", đang đăng nhập "' + nguoi + '" — chạy lại từ đầu để không trộn kết quả.'); localStorage.removeItem(KEY_CKPT); } } } } catch (e) {}
      return dqtvAudit(over, tiep);
    });
  },
  tamDung() { CO.tamDung = true; console.log('[kiemui] Tạm dừng.'); return this; },
  tiep() { CO.tamDung = false; console.log('[kiemui] Tiếp.'); return this; },
  dung() { CO.dung = true; CO.tamDung = false; console.log('[kiemui] Dừng.'); return this; },
  chayLaiLoi() {
    const kq = layKetQua();
    const loi = (kq && kq.van_de || []).map(r => r.tab).concat((kq && kq.loi_o_nhap || []).map(r => r.man));
    if (!loi.length) { console.warn('[kiemui] Lần trước không có màn lỗi.'); return; }
    return chayAnToan(async () => { try { localStorage.removeItem(KEY_CKPT); } catch (e) {} return dqtvAudit({}, { chiLoi: [...new Set(loi)] }); });
  },
  moMan(url, ten) {
    console.log('[kiemui] Mở lại:', ten, url);
    if (location.pathname + location.search === url) return;
    try { history.pushState({}, '', url); dispatchEvent(new PopStateEvent('popstate', { state: {} })); }   // điều hướng trong app, không tải lại trang
    catch (e) { location.href = url; }
  },
  vai() { const C = cfgHienTai(); const v = nhanNguoiChay(C, taoTienIch(C, goiCua(C))); console.log('[kiemui] Nhận ra:', v); return v; },
  xuat(kieu) {
    const kq = layKetQua(); if (!kq) { console.warn('[kiemui] Chưa có kết quả.'); return; }
    const ts = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-'), ten = 'kiemui-' + (kq.du_an || 'ket-qua').toLowerCase().replace(/\s+/g, '-') + '-' + ts;
    if (kieu === 'csv') taiTep(ten + '-mau-loi.csv', sangCSV(kq), 'text/csv');
    else if (kieu === 'csv-man') taiTep(ten + '-theo-man.csv', sangCSVMan(kq), 'text/csv');
    else if (kieu === 'html') taiTep(ten + '.html', sangHTML(kq), 'text/html');
    else taiTep(ten + '.json', hoaChuoi(kq), 'application/json');
    console.log('[kiemui] Đã xuất ' + (kieu || 'json') + '.');
  },
  bang() { moBang(); return this; },

  /* --- ghi kịch bản bằng thao tác tay (không ghi mật khẩu/mã OTP/token) --- */
  ghi() {
    if (CO.ghiKichBan) { console.warn('[kiemui] Đang ghi.'); return; }
    const buoc = []; CO.ghiKichBan = buoc;
    const labelOf = el => (el.getAttribute('aria-label') || el.placeholder || el.title || el.name || (el.id && (document.querySelector('label[for="' + CSS.escape(el.id) + '"]') || {}).innerText) || (el.closest('label') ? el.closest('label').innerText : '') || '').trim().slice(0, 40);
    const biMat = t => t.type === 'password' || t.autocomplete === 'one-time-code' || KHOA_NHAY_CAM_GHI.test([t.name, t.id, t.autocomplete, labelOf(t)].join(' '));
    const onInput = e => { const t = e.target; if (!t.matches || !t.matches('input,textarea') || biMat(t)) return; const last = buoc[buoc.length - 1]; const lab = labelOf(t); if (last && last.nhap === lab) last.giaTri = t.value; else buoc.push({ nhap: lab, giaTri: t.value }); };
    const onChange = e => { const t = e.target; if (t.matches && t.matches('select')) buoc.push({ chon: labelOf(t), giaTri: (t.options[t.selectedIndex] || {}).text }); };
    const onClick = e => { const b = e.target.closest && e.target.closest('a,button,[role=tab],[role=button]'); if (b && !b.closest('#' + PANEL_ID)) { const tx = (b.innerText || '').trim().slice(0, 30); if (tx) buoc.push({ bam: tx }); } };
    CO._ghiHandlers = { onInput, onChange, onClick };
    document.addEventListener('input', onInput, true); document.addEventListener('change', onChange, true); document.addEventListener('click', onClick, true);
    console.log('%c[kiemui] Bắt đầu ghi. Thao tác bình thường rồi gõ dungGhi() — ô mật khẩu/OTP không được ghi', 'color:#b60;font-weight:bold');
  },
  dungGhi() {
    const buoc = CO.ghiKichBan; if (!buoc) { console.warn('[kiemui] Chưa ghi.'); return; }
    const h = CO._ghiHandlers; document.removeEventListener('input', h.onInput, true); document.removeEventListener('change', h.onChange, true); document.removeEventListener('click', h.onClick, true);
    CO.ghiKichBan = null;
    const kb = { man: '(điền tên mục menu)', buoc: buoc.concat([{ kiemTra: { trangThai: '(điền trạng thái mong đợi)', apiKhongLoi: true } }]) };
    console.log('%c[kiemui] Đã ghi ' + buoc.length + ' bước. Chép đoạn dưới vào kichBan rồi sửa phần kiemTra:', 'color:#070;font-weight:bold');
    console.log(jsLiteral(kb));
    return kb;
  },
};
window.dqtv = window.kiemUI = api;

/* ============================================================= *
 * 14. KHỞI ĐỘNG                                                  *
 * ============================================================= */
if (!window.__kiemuiPhimTat) {
  window.__kiemuiPhimTat = true;
  addEventListener('keydown', e => { if (e.altKey && e.shiftKey && e.code === 'KeyD') { moBang(); e.preventDefault(); } }, true);
}
['dqtv-panel-host', PANEL_ID].forEach(id => { const cu = document.getElementById(id); if (cu) cu.remove(); });
moBang();
if (window.DQTV_MAC_DINH) console.info('[kiemui] Thấy DQTV_MAC_DINH của bản cũ — chỉ dùng cho phiên này, không lưu.');
console.info('[kiemui] Đã nạp bản ' + PHIEN_BAN + '. Lần đầu trên hệ thống mới: bấm "Thăm dò". Lệnh: kiemUI.chay() hoặc dqtv.chay()');
if (window.DQTV_AUTORUN || window.KIEMUI_AUTORUN) api.chay();

})();
