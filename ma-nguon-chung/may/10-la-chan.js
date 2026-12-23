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
// [1.9] GHI THẬT: lệnh ghi của app được đi khi đủ BỐN điều — người dùng đã xác nhận ở lần chạy này (duyet),
// công cụ đang ở trong cú bấm một bước của lượt dọc (mo), tên máy chủ nằm đúng trong ghi_that.ten_mien của hồ sơ dự án,
// và đường dẫn lệnh có mã của đúng bước đang bấm (ma: «issueAllocation» khớp một đoạn «issue-allocation» hoặc «issueAllocation»).
// Lệnh ghi khác trong lúc đó (tự lưu, đo đếm, bước khác) vẫn bị chặn. Biến nằm trong khối mã (không gắn lên window) để trang không tự mở được.
const GHI_THAT = { duyet: false, mo: false, ma: '' };
const tenMienGhiThat = () => { const g = (window.__itaHoSo || {}).ghi_that; return !!g && Array.isArray(g.ten_mien) && g.ten_mien.includes(location.hostname); };
const khopMaBuoc = (duong, ma) => { if (!ma) return false; const k = ma.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase(), m = ma.toLowerCase();
  return String(duong).toLowerCase().split('/').some(x => x === k || x === m); };
const ghiThatQua = u => {
  if (!GHI_THAT.duyet || !GHI_THAT.mo || !tenMienGhiThat()) return false;
  let x; try { x = new URL(String(u), location.href); } catch (e) { return false; }
  return x.origin === location.origin && khopMaBuoc(x.pathname, GHI_THAT.ma);
};

if (!window.__itaLaChan) (function caiLaChan() {
  const LC = window.__itaLaChan = { som: document.readyState === 'loading', quyetDinh: null, chan: [], seen: new Set(), qua: 0 };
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
    LC.qua++; try { return F0.apply(this, arguments); } finally { LC.qua--; }   // [1.10.15] lệnh đã được xét: bẫy fetch gốc (bayFetchGoc) để đi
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
    const g = kieuGuiForm(f, e.submitter); if (xet(g.m, g.u) === 'block') { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
})();
const LC = window.__itaLaChan; LC.qua = LC.qua || 0;   // lá chắn do bản cũ cài (dán lại không tải trang) chưa có biến này

// [1.10.15] LỆNH GHI ĐI VÒNG. App giữ sẵn «fetch» gốc từ trước khi dán ITA thì không thay được hàm đó nữa. Nhưng trình duyệt luôn đọc các mục
// tuỳ chọn của lệnh ({ method, … }) trước khi gửi; mục app không khai thì đọc tới Object.prototype. Đặt bẫy ở hai mục hầu như không app nào khai:
// thấy method là lệnh ghi thì ném lỗi → trình duyệt không gửi gì. Lệnh đã được xét (LC.qua > 0) và lệnh đọc thì đi như thường.
// Request tạo sẵn không còn tuỳ chọn lúc gửi, nên lệnh ghi bị cấm được thay bằng bản không gửi đi đâu.
// ponytail: không bắt được — app tự khai cả hai mục, tuỳ chọn tạo bằng Object.create(null), sendBeacon gốc giữ sẵn, lệnh gửi trong Worker, WebSocket ngoài lúc mở form,
// cửa sổ mở bằng window.open, khung nhúng tự gửi lúc đang tải sau lần chuyển trang thứ hai, lệnh thứ hai gọi bằng fetch gốc ngay trong lúc một lệnh đã duyệt đang được gửi.
// Đổi lại: POST khai ở post_cho_qua mà app gọi bằng fetch gốc giữ sẵn thì cũng bị chặn, vì không rõ địa chỉ.
function bayFetchGoc(w, laGhiCam, baoChan) {
  const P = w.Object.prototype, dat = [], R0 = w.Request; let thu = false, so = 0;
  const loi = m => { const e = new w.TypeError('itaAudit: chặn ' + m); e.__ita = true; return e; };
  for (const k of ['integrity', 'duplex']) {
    if (k in P) continue;
    try { Object.defineProperty(P, k, { configurable: true, enumerable: false,
      get() { let m; try { if (this instanceof w.Node) return undefined; m = this.method; } catch (e) { return undefined; }
        if (typeof m !== 'string' || /^(GET|HEAD|OPTIONS)$/i.test(m)) return undefined;
        if (thu) { so++; throw loi(m); }
        if (LC.qua) return undefined;
        baoChan(m, ''); throw loi(m); },   // không rõ địa chỉ thì luôn chặn, kể cả lúc cửa ghi thật đang mở (hỏi cửa bằng địa chỉ rỗng = hỏi trang đang mở)
      set(v) { Object.defineProperty(this, k, { value: v, writable: true, enumerable: true, configurable: true }); } }); dat.push(k); } catch (e) {}
  }
  if (!R0) return { chay: false, go() { for (const k of dat) delete P[k]; } };   // môi trường không có Request (jsdom)
  thu = true; try { new R0(w.location.href, { method: 'POST' }); } catch (e) {} thu = false;   // chỉ tạo, không gửi: trình duyệt này có đọc tới bẫy không
  const R1 = new Proxy(R0, { construct(t, a, nt) {
    const tao = x => { LC.qua++; try { return Reflect.construct(t, x, nt === R1 ? t : nt); } finally { LC.qua--; } };
    const r = tao(a); if (!laGhiCam(r.method, r.url)) return r;
    const huy = w.AbortSignal.abort(), o = a[1] || {};
    // app gửi kèm tín hiệu riêng thì tín hiệu huỷ mất tác dụng → trỏ bản bị cấm sang địa chỉ blob: không có thật (gửi là lỗi, không ra mạng), app và ITA vẫn đọc thấy địa chỉ thật
    try { return Object.defineProperty(tao(['blob:null/ita-chan', { method: r.method, headers: r.headers, body: o.body, ...(Object.prototype.hasOwnProperty.call(o, 'duplex') && { duplex: o.duplex }), signal: huy }]), 'url', { value: r.url, configurable: true }); }
    catch (e) { return tao([r, { signal: huy }]); } } });
  w.Request = R1;
  return { chay: so > 0, go() { for (const k of dat) delete P[k]; if (w.Request === R1) w.Request = R0; } };
}
// form gửi kiểu gì, tới đâu: nút gửi có formmethod / formaction thì thắng form; «dialog» chỉ đóng hộp thoại, không gửi gì
function kieuGuiForm(f, nut) {
  const m = (nut && nut.getAttribute && nut.getAttribute('formmethod')) || f.getAttribute('method') || 'get';
  return { m: /^dialog$/i.test(m) ? 'get' : m.toLowerCase(), u: String((nut && nut.getAttribute && nut.getAttribute('formaction') && nut.formAction) || f.action || location.href) };
}
// form POST mà sự kiện submit không ra tới trang (shadow DOM): chặn ở bước chuyển trang. Trình duyệt không có window.navigation thì bỏ qua.
function chanFormChuyenTrang(w, laGhiCam, baoChan) {
  const nv = w.navigation; if (!nv || !nv.addEventListener) return () => {};
  const f = e => { if (e.formData && e.cancelable && laGhiCam('POST', e.destination.url)) { e.preventDefault(); baoChan('FORM POST', e.destination.url); } };
  nv.addEventListener('navigate', f); return () => nv.removeEventListener('navigate', f);
}
// khung nhúng cùng tên miền có fetch / XHR / form riêng, móc của trang chính không với tới. Trả hàm gỡ. Phần nghe sự kiện của form ở chanFormKhung.
function chanKhung(w, laGhiCam, baoChan) {
  const d = w.document, xet = (m, u) => { let x; try { x = new URL(String(u), d.baseURI).href; } catch (e) { x = String(u); } if (!laGhiCam(m, x)) return false; baoChan(m, x); return true; };
  const go = [], thay = (o, k, f) => { const co = Object.prototype.hasOwnProperty.call(o, k), cu = o[k]; o[k] = f(cu); const moi = o[k]; go.push(() => { if (o[k] === moi) { if (co) o[k] = cu; else delete o[k]; } }); };
  thay(w, 'fetch', cu => function (i, o) {
    const m = (o && o.method) || (i && i.method) || 'GET';
    if (xet(m, (i && i.url) || i)) { const e = new w.TypeError('itaAudit: chặn ' + m); e.__ita = true; return w.Promise.reject(e); }
    LC.qua++; try { return cu.apply(this, arguments); } finally { LC.qua--; } });
  const X = w.XMLHttpRequest.prototype;
  thay(X, 'open', cu => function (m, u) { this.__m = m; this.__u = String(u); return cu.apply(this, arguments); });
  thay(X, 'send', cu => function () { if (!xet(this.__m, this.__u)) return cu.apply(this, arguments);
    try { Object.defineProperty(this, 'readyState', { value: 4, configurable: true }); Object.defineProperty(this, 'status', { value: 0, configurable: true }); } catch (e) {}
    setTimeout(() => { for (const s of ['readystatechange', 'error', 'loadend']) try { this.dispatchEvent(new w.Event(s)); } catch (e) {} }, 0); });
  if (w.Navigator.prototype.sendBeacon) thay(w.Navigator.prototype, 'sendBeacon', cu => function (u) { return xet('POST', u) ? true : cu.apply(this, arguments); });
  thay(w.HTMLFormElement.prototype, 'submit', cu => function () { const g = kieuGuiForm(this); if (g.m === 'post' && xet('POST', g.u)) return; return cu.apply(this, arguments); });
  go.push(bayFetchGoc(w, laGhiCam, baoChan).go);
  return () => { for (const f of go) try { f(); } catch (e) {} };
}
// theo từng tài liệu của khung: khung mới thêm chuyển từ trang trắng sang trang thật thì giữ window (và các móc trên) nhưng mất mọi hàm nghe sự kiện
function chanFormKhung(w, d, laGhiCam, baoChan) {
  const gui = e => { if (!e.target || e.target.tagName !== 'FORM') return; const g = kieuGuiForm(e.target, e.submitter); if (g.m === 'post' && laGhiCam('POST', g.u)) { e.preventDefault(); e.stopImmediatePropagation(); baoChan('FORM POST', g.u); } };
  d.addEventListener('submit', gui, true); const go = chanFormChuyenTrang(w, laGhiCam, baoChan);
  return () => { d.removeEventListener('submit', gui, true); go(); };
}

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
// [3.26.1] Căn cứ của từng phép kiểm giao diện chung. Chỉ «sự việc», «chuẩn», «đặc tả» được tính mức (cao / trung bình / thấp).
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
  // [bước 2] ITA làm hỏng lệnh đọc dữ liệu của màn (như mất mạng) rồi mở lại màn; chỉ phản ứng sai rõ ràng mới là sự việc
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

