/* ============================================================= *
 * 4. LÕI KIỂM                                                   *
 * ============================================================= */
async function itaAudit(over, trangThaiTiep) {
  const C = cfgHienTai(over);
  if (C.tenMienDuocChay && !C.tenMienDuocChay.test(location.hostname)) {
    console.warn('%c[ita] KHÔNG CHẠY: tên miền "' + location.hostname + '" không khớp tenMienDuocChay ' + C.tenMienDuocChay + '. Khoá tên miền lấy từ ho-so.json của dự án (ten_mien): nạp đúng hồ sơ của dự án trên tên miền này. Không đặt được bằng ita.dat (bản 1.2).', 'color:#fff;background:#c62828;font-weight:bold;padding:4px 8px');
    throw new Error('ita: tên miền không được phép chạy');
  }
  window.__itaKhongChe = !C.cheNhayCam;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // bản 3.5: so trên chữ đã chuẩn hoá (Xóa/Xoá, NFD)
  const W = s => { const re = new RegExp('(?<![\\p{L}\\d])(' + canon(s) + ')(?![\\p{L}\\d])', 'iu'); return { test: x => re.test(canon(x)), source: re.source }; };
  // [1.1] SKIP_DAU: với LINK điều hướng chỉ xét chữ hành động ở ĐẦU nhãn («Trình ký», «Tạo tờ trình»), không xét giữa nhãn («Chương trình nghị sự»)
  const CAM_CHU = 'đăng xuất|thoát|xoá|xóa|ký|trình ký|trình|gửi|lưu|duyệt|phê duyệt|tạo|thêm|thêm mới|xuất|tải về|tải xuống|in|huỷ|hủy|từ chối|trả lại|rút về|nộp|đồng ý|xác nhận|chuyển|giao việc|cập nhật|sửa|nhập|import|export|download|delete|remove|save|submit|create|add|approve|sign|logout|reset|đặt lại|khôi phục|khoá|mở khoá|đóng hồ sơ|kết thúc|hoàn thành';
  const WD = s => { const re = new RegExp('^(' + canon(s) + ')(?![\\p{L}\\d])', 'iu'); return { test: x => re.test(canon(String(x).trim())) }; };
  const SKIP = W(CAM_CHU), SKIP_DAU = WD(CAM_CHU);
  const NAV_SKIP = W('đăng xuất|thoát|logout|sign out');
  const EMPTY = /Chưa có|Không có (dữ liệu|kết quả|bản ghi|việc|hồ sơ)|Không tìm thấy|Không có .{0,20}khớp|0 kết quả/i;
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();

  // Môi trường có được phép ghi không (mức >=2 và origin khớp)
  const host = location.hostname;
  // so tên máy chủ CHÍNH XÁC (so «chứa chuỗi» thì khai tên ngắn là khớp cả hệ thống thật)
  // bản 3.26.1 → 1.8: luôn chỉ đọc. [1.8.1] ghi thật chỉ qua cổng (20-cau-hinh: dieuKienGhi + ô «✍ Ghi thật» + hỏi lại).
  const GHI_TICH = (() => {
    const tiep = GHI_TU_TIEP && !!(trangThaiTiep && trangThaiTiep.ghiTich === true), bam = GHI_BAM && Date.now() - GHI_BAM < 15000;
    GHI_BAM = 0; GHI_TU_TIEP = false;   // một cú bấm / một lần tự chạy tiếp cho một lần chạy
    if (C.__thamDo || C.__bo === 'ghi-that' || !(tiep || bam)) return false;   // [1.10.1] bộ «ghi-that» có cửa riêng (10-la-chan.js), không mở chồng
    const dk = dieuKienGhi(TK);
    if (!dk.ok) { console.warn('[ita] Không bật ghi thật: ' + dk.ly_do + ' → lần chạy này chỉ đọc.'); nk('ghi thật', 'không bật: ' + dk.ly_do); return false; }
    if (tiep) return true;
    return window.confirm('[ITA] CHẾ ĐỘ GHI THẬT trên «' + location.hostname + '», tài khoản «' + TK + '»\n\n'
      + '— Lệnh ghi (POST/PUT/PATCH/DELETE) KHÔNG bị chặn: nút nghiệp vụ ITA bấm sẽ ghi vào dữ liệu của môi trường này.\n'
      + '— Form nghiệp vụ (trừ xoá / huỷ / giải thể…): ITA gửi thật, ca xấu trước (để trống ô bắt buộc), rồi điền dữ liệu như thật và gửi.\n— Vẫn không bấm: xoá / đặt lại / reset / đăng xuất, nút Lưu của form Sửa.\n— Mọi lệnh ghi đã gửi được liệt kê trong báo cáo.\n\n'
      + 'OK = chạy GHI THẬT · Cancel = chạy chỉ đọc như thường');
  })();
  const DA_GHI_TRUOC = !!(trangThaiTiep && (trangThaiTiep.ghiTich || trangThaiTiep.daGhi));   // [1.10.1] lượt này đã có phần chạy ghi thật
  const choGhiMoiTruong = GHI_TICH;
  const chanGhi = !GHI_TICH;
  if (GHI_TICH) console.warn('%c[ita] CHẾ ĐỘ GHI THẬT: lệnh ghi không bị chặn trong lần chạy này (' + location.hostname + ', ' + TK + ').', 'color:#fff;background:#b71c1c;font-weight:bold;padding:4px 8px');
  if (C.chanGhi === false || C.mucQuyTrinh > 1 || (C.moiTruongKiemThu || []).length) console.warn('[ita] Bản ' + PHIEN_BAN + ' bỏ qua cấu hình cũ chanGhi, mucQuyTrinh, moiTruongKiemThu; ghi thật dùng cổng xác nhận riêng.');

  /* ---------- theo dõi mạng + lỗi ---------- */
  const LOG = [], ERR = [], BLOCK = [], NOI_DUNG = new Map(), NOI_DUNG_THO = new Map();   // [P004] NOI_DUNG: chuỗi lệnh bị chặn → nội dung đã che (đưa vào báo cáo); NOI_DUNG_THO: nội dung gốc, chỉ trong bộ nhớ để so với form, KHÔNG vào báo cáo / điểm lưu (chỉ khi hồ sơ có kiem_luu)
  // [1.8.1] chế độ ghi thật: mọi lệnh ghi đã gửi (ai bấm, ở màn nào, lệnh / action gì, máy chủ trả gì)
  const GHI_DA_GUI = (trangThaiTiep && trangThaiTiep.ghiDaGui) || [];
  let NUT_BAM = '';   // nút ITA đang bấm (để biết lệnh ghi do công cụ bấm hay app tự gửi)
  const laGhi = m => !/^(GET|HEAD|OPTIONS)$/i.test(m || 'GET');
  const tenAction = b => { try { const j = typeof b === 'string' ? JSON.parse(b) : null; const a = Array.isArray(j) ? j : j ? [j] : [];
    return [...new Set(a.map(x => x && typeof x.action === 'string' ? x.action : '').filter(Boolean))].join(', '); } catch (e) { return ''; } };
  const tomTatPhanHoi = j => { if (j == null) return ''; if (j && typeof j === 'object' && 'success' in j) return j.success ? 'thành công' + (j.message ? ': ' + String(j.message).slice(0, 160) : '') : 'LỖI: ' + String(j.message || '').slice(0, 200);
    try { return JSON.stringify(j).slice(0, 200); } catch (e) { return ''; } };
  const ghiLenhGhi = (m, url, body) => { if (chanGhi || !laGhi(m) || postDuocDi(m, url)) return null;   // [1.10.1] POST chỉ đọc đã khai (post_cho_qua) không phải lệnh ghi
    const duong = String(url).replace(location.origin, '').split('?')[0];
    const rec = { luc: new Date().toLocaleTimeString('vi-VN'), man: HIENTAI || CO.tienDo || location.pathname, nut: NUT_BAM ? 'công cụ bấm «' + NUT_BAM + '»' : 'app tự gửi',
      lenh: String(m).toUpperCase() + ' ' + duong.slice(0, 120), action: tenAction(body) || (duong.match(/\/([a-z][\w-]*)\/?$/i) || [])[1] || '', ma: '', phan_hoi: '' };   // action: thân kiểu OpenSlides, không có thì đoạn cuối đường dẫn (…/sign)
    if (GHI_DA_GUI.length < 500) GHI_DA_GUI.push(rec);
    // [1.10.1] ghi ngay vào điểm dừng: trang tải lại trước lần lưu kế tiếp thì lệnh này vẫn còn trong báo cáo
    try { const k = localStorage.getItem(ckptKey()); if (k) localStorage.setItem(ckptKey(), hoaChuoi(Object.assign(doChuoi(k), { ghiTich: true, ghiDaGui: GHI_DA_GUI }))); } catch (e) {}
    nk('ghi thật', rec.lenh + (rec.action ? ' · ' + rec.action : '') + ' · ' + rec.nut); return rec; };
  const res = (trangThaiTiep && trangThaiTiep.res) || [];
  const inputs = (trangThaiTiep && trangThaiTiep.inputs) || [];
  const scen = [], skipped = [], missing = [];
  const VISITED = new Set((trangThaiTiep && trangThaiTiep.visited) || []);
  const DA_XONG = new Set((trangThaiTiep && trangThaiTiep.xong) || []);
  hocBatDau(trangThaiTiep);   // [1.10] tự học hồ sơ dự án (39-hoc-ho-so.js): chỉ nghe, không đổi gì của lần chạy
  // [10a] lượt chạy giữ một mã qua các lần tải lại; chạy tiếp từ bản gọn mà không đọc lại được bản đầy đủ thì các mục đã xong mất kết quả → báo cáo ghi rõ
  const LUOT = (trangThaiTiep && trangThaiTiep.luot) || Date.now();
  const MAT_KQ = [].concat((trangThaiTiep && trangThaiTiep.matKq) || [], trangThaiTiep && trangThaiTiep.gon ? (trangThaiTiep.xong || []).filter(m => !((trangThaiTiep.matKq || []).includes(m))) : []);
  let DEM_API = 0, DEM_NETERR = 0;   // đếm lệnh gọi máy chủ và số lần mất kết nối trong một mục (để phát hiện mất mạng)
  // Màn làm ứng dụng báo lỗi nặng / sập màn hình (lưu cả qua tải lại trang). Lần chạy tiếp sẽ bỏ qua đúng màn đó.
  // [S1] Màn sập: nhớ theo ĐƯỜNG DẪN (chữ menu có nhãn động như "của tôi" nên không dùng làm khóa).
  // Lưu ở khóa nhỏ riêng KEY_SAP để không mất khi điểm dừng lớn không lưu được.
  const sapKey = () => khoaSap(TK);   // [1.1] gắn hồ sơ dự án
  const docSapLuu = () => { try { return doChuoi(localStorage.getItem(sapKey()) || '[]') || []; } catch (e) { return []; } };
  const SAP = [];
  for (const x of [].concat((trangThaiTiep && trangThaiTiep.sap) || [], docSapLuu())) if (x && !SAP.some(y => y.man === x.man && y.duong_dan === x.duong_dan)) SAP.push(x);
  if (trangThaiTiep) SAP.forEach(x => missing.push(x.man + ' (màn sập ở lần chạy trước — ' + (x.duong_dan || '') + (x.loi_da_biet ? ' — LỖI ĐÃ BIẾT ' + x.loi_da_biet.ma + (x.loi_da_biet.yc ? '/' + x.loi_da_biet.yc : '') : ' — lỗi mới, cần báo') + ')'));
  const SAP_TEN = new Set(SAP.map(x => x.man));
  // [GĐ 8] app định tuyến bằng # (#/a, #!/a): phần # là đường dẫn. Trước đây bị bỏ → mọi màn chung một tuyến: sập một màn thì các mục menu sau
  // (link «/app#/x») bị bỏ như «màn sập», báo cáo ghi tuyến sai. Phần # không bắt đầu bằng / (neo #muc-2) vẫn bỏ như cũ.
  const chuanTuyen = u => { let s = String(u || '').replace(/^https?:\/\/[^/]+/, ''); if (/^#!?\//.test(s)) s = location.pathname + s;   // link chỉ có phần # định tuyến («#/c») thuộc trang hiện tại; «#», «#neo» giữ như cũ
    const h = (/#!?\/[^?]*/.exec(s) || [''])[0].replace(/\/+$/, '');
    return (s.split(/[?#]/)[0].replace(/\/+$/, '') || (h ? '' : '/')) + h; };
  const SAP_TUYEN = new Set(SAP.map(x => x.duong_dan).filter(Boolean));
  if (!C.thuLaiLoiDaBiet) for (const q of ((window.__itaQuyTac || {}).loi_sap || []).filter(x => x.duong_dan && x.trang_thai !== 'Đóng')) {
    const tu = chuanTuyen(q.duong_dan);
    if (!SAP_TUYEN.has(tu)) { SAP.push({ man: '(không mở — lỗi đã biết trong sổ)', duong_dan: tu, url: tu, loi: q.mo_ta || '', cach_nhan: 'bỏ trước theo sổ yêu cầu', vai_tren_giao_dien: TK || '', luc: new Date().toLocaleString('vi-VN'), loi_da_biet: { ma: q.ma, yc: q.yc || '', mo_ta: q.mo_ta || '' }, bo_truoc: true }); SAP_TUYEN.add(tu); }
  }
  const luuSap = () => { try { localStorage.setItem(sapKey(), hoaChuoi(SAP.filter(x => !x.bo_truoc).slice(-200))); } catch (e) {} };   // [1.1] lỗi đã biết của sổ chỉ dùng trong lần chạy, không lưu
  const loiDaBiet = tuyen => ((window.__itaQuyTac || {}).loi_sap || []).find(q => q.duong_dan && (tuyen === chuanTuyen(q.duong_dan) || tuyen.startsWith(chuanTuyen(q.duong_dan) + '/')));
  const SAP_MAN = { __itaSapMan: true };   // lỗi điều khiển: thoát khỏi màn vừa sập, chạy tiếp mục sau
  let SAP_MOI = null, VUA_PHUC_HOI = '', CKPT_GON = false;
  let HIENTAI = '';   // màn / tab công cụ vừa bấm vào
  // [1.4c] đo thời gian theo mục menu / hồ sơ mẫu: chờ trang yên bao lâu, chờ vì sao, axe bao lâu
  const DO_TG = (trangThaiTiep && trangThaiTiep.doTg) || {};
  let TG_MUC = '(ngoài menu)';
  const tgMuc = () => DO_TG[TG_MUC] || (DO_TG[TG_MUC] = { tong_ms: 0, cho_ms: 0, lan_cho: 0, cho_max_ms: 0, het_han: 0, vi: { mang: 0, json: 0, chua_im: 0, dang_tai: 0 }, axe_ms: 0, lan_axe: 0 });
  // [10c] danh sách bước máy chủ trả kèm hồ sơ: mọi mảng {action, label, allowed, …} trong thân phản hồi (vd nextActions). Mã bước + chữ + được làm không. Chỉ đọc.
  const BUOC_MAY = (trangThaiTiep && trangThaiTiep.buocMay) || [], BM_DA = new Set(BUOC_MAY.map(x => x.tuyen + '|' + x.action));
  function ghiBuocMay(j, u) {
    if (!j || typeof j !== 'object' || BUOC_MAY.length >= 5000 || kieuApp() !== 'rest-buoc') return;   // [13c] chỉ kiểu app rest-buoc (35-kieu-app.js)
    const tuyen = chuanTuyen(location.href), api = String(u).replace(location.origin, '').split('?')[0];
    const di = (o, sau) => {
      if (!o || typeof o !== 'object' || sau > 6) return;
      if (!Array.isArray(o)) { for (const k in o) di(o[k], sau + 1); return; }
      if (o.length && o.every(x => x && typeof x === 'object' && typeof x.action === 'string' && 'allowed' in x)) {
        for (const x of o) { const k = tuyen + '|' + x.action; if (BM_DA.has(k)) continue; BM_DA.add(k);
          BUOC_MAY.push({ tuyen, man: HIENTAI, api, action: x.action, label: String(x.label || ''), allowed: !!x.allowed, ready: x.ready !== false, kind: String(x.notReadyKind || ''), ly_do: String(x.notReady || '').slice(0, 160) }); }
        return;
      }
      for (const x of o.slice(0, 200)) di(x, sau + 1);
    };
    try { di(j, 0); } catch (e) {}
  }
  const LOI_NANG = /màn hình hỏng|componentDidCatch|Uncaught|TypeError|ReferenceError|RangeError|Cannot read|is not a function|is not defined|Minified React error|^Error: |\bError: /i;
  const LOI_SAP_CONSOLE = /màn hình hỏng|componentDidCatch|Minified React error|The above error occurred/i;
  function danhDauSap(loi, cach) {
    const tuyen = chuanTuyen(location.href), man = HIENTAI || CO.tienDo || tuyen;
    if (SAP_MOI) return;
    const biet = loiDaBiet(tuyen);
    const rec = { man, duong_dan: tuyen, url: location.pathname + location.search, loi: String(loi).replace(/\s+/g, ' ').slice(0, 400), cach_nhan: cach,
      vai_tren_giao_dien: TK || '', luc: new Date().toLocaleString('vi-VN'),
      loi_da_biet: biet ? { ma: biet.ma, yc: biet.yc || '', mo_ta: biet.mo_ta || '' } : null };
    SAP_MOI = rec; hocSap();   // [1.10] dòng chữ màn sập → đề xuất mau_man_loi khi ≥ 2 màn cùng chữ
    if (!SAP.some(y => y.duong_dan === tuyen && y.man === man)) { SAP.push(rec); SAP_TEN.add(man); SAP_TUYEN.add(tuyen); luuSap(); try { luuCkpt(); } catch (e) {} }
    nk('màn sập', man + ' — ' + tuyen + (biet ? ' — LỖI ĐÃ BIẾT ' + biet.ma : ''));
    console.warn('%c[ita] MÀN SẬP: ' + man + ' (' + tuyen + ')' + (biet ? ' — LỖI ĐÃ BIẾT ' + biet.ma + (biet.yc ? ' / ' + biet.yc : '') : '') + '. Bỏ qua màn này, chạy tiếp mục sau.', 'color:#fff;background:#c62828;padding:2px 6px');
  }
  function ghiSap(msg) {
    if (!LOI_NANG.test(msg) || /itaAudit/.test(msg)) return;
    nk('lỗi JS', (HIENTAI || CO.tienDo || location.pathname) + ' — ' + msg);
    // chỉ coi là màn sập khi có dấu hiệu sập thật; lỗi JS thường chỉ ghi vào nhật ký/báo cáo, không bỏ qua màn
    if (LOI_SAP_CONSOLE.test(msg)) danhDauSap(msg, 'console');
  }
  // dò chữ của màn báo lỗi trên giao diện (không dò trong bảng điều khiển của công cụ)
  function coManLoi() {
    const re = C.mauManLoi; if (!(re instanceof RegExp)) return false;
    const vung = document.querySelector('main') || document.body; if (!vung) return false;
    const t = vung.textContent || ''; if (!re.test(t)) return false;
    const host = document.getElementById('ita-panel-host');
    return !(host && vung === document.body && re.test(host.textContent || '') && !re.test(t.replace(host.textContent || '', '')));
  }
  function kiemManLoi() {
    if (SAP_MOI) throw SAP_MAN;
    if (!coManLoi()) return;
    // vừa thoát màn sập, chưa sang được mục sau: vòng chính tự xét app có kẹt màn báo lỗi không
    if (VUA_PHUC_HOI) return;
    danhDauSap('màn báo lỗi hiện trên giao diện', 'giao_dien');
    throw SAP_MAN;
  }
  let DANG = '';   // mục menu đang kiểm (lưu vào điểm dừng: trang tự tải lại ở mục nào thì biết mục đó)
  const BO_DO_TAI_LAI = (trangThaiTiep && trangThaiTiep.boQuaDoTaiLai) || [];
  BO_DO_TAI_LAI.forEach(t => missing.push(t + ' (bỏ qua: trang tự tải lại giữa chừng nhiều lần ở mục này)'));
  let inflight = 0, pendingJson = 0, lastNet = Date.now();
  // [GĐ 8] thân phản hồi dạng luồng (SSE, autoupdate, long-poll…) không bao giờ đọc xong → trước đây pendingJson không về 0 và MỌI lần
  // «chờ trang yên» kéo tới waitMax (chạy rất chậm trên app có luồng). Nay: kiểu luồng thì không đọc thân, không chờ; kiểu khác thì đọc
  // thân nhưng thôi chờ khi không có thêm byte nào sau TG_THAN_LANG ms hoặc quá TG_THAN_MAX ms (huỷ bản sao đọc, app vẫn nhận luồng gốc).
  const LUONG_CT = /event-stream|ndjson|jsonl|json-seq|x-json-stream|multipart\/x-mixed-replace/i, TG_THAN_LANG = 1500, TG_THAN_MAX = 4000;
  const DA_BAO_LUONG = new Set();   // mỗi dịch vụ ghi một lần cho mỗi loại lý do
  const baoLuong = (url, ly) => { const k = (dichVu(String(url).replace(location.origin, '').split('?')[0]) || String(url)) + '|' + ly.split(' ')[0]; if (DA_BAO_LUONG.has(k)) return; DA_BAO_LUONG.add(k); nk('không chờ phản hồi', String(url).replace(location.origin, '').split('?')[0] + ' — ' + ly); };
  function docThan(c, entry, url) {   // đọc thân bản sao: trả về JSON (hoặc undefined), không bao giờ treo quá TG_THAN_MAX
    return new Promise(xong => {
      let rd = null, s = '', lang = null, xongRoi = false;
      const dec = new TextDecoder();
      const ket = (j, ly) => { if (xongRoi) return; xongRoi = true; clearTimeout(lang); clearTimeout(tran); if (ly) { entry.luong = ly; baoLuong(url, ly); try { rd && rd.cancel(); } catch (e) {} } xong(j); };
      const tran = setTimeout(() => ket(undefined, 'thân phản hồi chưa xong sau ' + TG_THAN_MAX + ' ms'), TG_THAN_MAX);
      const choLang = () => { clearTimeout(lang); lang = setTimeout(() => ket(undefined, 'thân phản hồi ngừng gửi ' + TG_THAN_LANG + ' ms mà chưa xong'), TG_THAN_LANG); };
      if (!c.body || !c.body.getReader) { c.json().then(j => ket(j), () => ket(undefined)); return; }
      try { rd = c.body.getReader(); } catch (e) { ket(undefined); return; }
      choLang();
      const doc = () => rd.read().then(({ done, value }) => {
        if (xongRoi) return;
        if (done) { try { ket(JSON.parse(s + dec.decode())); } catch (e) { ket(undefined); } return; }
        s += dec.decode(value, { stream: true }); choLang(); doc();
      }, () => ket(undefined));
      doc();
    });
  }

  // bản 3.5: ngoại lệ chỉ áp cho POST; bản 3.26.1: đường dẫn được đi lấy từ hồ sơ dự án (postDuocDi)
  const isWrite = (m, url) => chanGhi && !/^(GET|HEAD|OPTIONS)$/i.test(m || 'GET') && !postDuocDi(m, url) && !ghiThatQua(url);   // [1.9] cửa ghi thật (10-la-chan.js)
  // Mã 401 = mất phiên đăng nhập → dừng gọn ở thao tác kế tiếp (ứng dụng sắp đẩy về trang đăng nhập).
  // Mã 403 = giao diện cho vào nhưng máy chủ cấm → ghi lại, đây là lỗi phân quyền cần báo Bên B.
  const MA403 = [], HSM_KQ = [];   // [1.1] HSM_KQ: kết quả mở hồ sơ mẫu
  // [1.1] 401 chưa phải mất phiên: ghi theo DỊCH VỤ, kiểm lại phiên chính ở kiemCo(); dịch vụ phụ 401 → lỗi API, chạy tiếp
  const duongCua = u => String(u).replace(location.origin, '').split('?')[0];
  const dichVu = d => { const g = String(d).split('/').filter(Boolean); return '/' + (g[0] || '') + (g[0] === 'api' && g[1] ? '/' + g[1] : ''); };
  const DV401 = [], PHIEN_CON = new Set(), DV_DEM = new Map(); let CHO_KIEM_PHIEN = null;
  const demDV = u => { const d = dichVu(duongCua(u)); DV_DEM.set(d, (DV_DEM.get(d) || 0) + 1); };
  const dvChinh = () => [...DV_DEM.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0])[0] || '';
  function ghiMaQuyen(s, u) {
    const duong = duongCua(u);
    if (s === 401 || s === 419 || s === 440) {
      const dv = dichVu(duong); nk('401', s + ' ' + duong);
      let o = DV401.find(x => x.dv === dv); if (!o) { o = { dv, so: 0, man: [], duong: [] }; DV401.push(o); }
      o.so++; const mh = CO.tienDo || location.pathname; if (!o.man.includes(mh) && o.man.length < 6) o.man.push(mh); if (!o.duong.includes(duong) && o.duong.length < 6) o.duong.push(duong);
      if (C.dungKhiMatPhien && !MAT_PHIEN && !PHIEN_CON.has(dv) && !CHO_KIEM_PHIEN) CHO_KIEM_PHIEN = { s, duong, dv, luc: Date.now() };
    } else if (s === 403) { nk('bị cấm (403)', duong); MA403.push({ man: CO.tienDo || location.pathname, api: duong }); }
  }

  // fetch — SỬA LỖI 1: trả promise ngay, không await thân JSON (không chặn ứng dụng)
  const of = window.fetch;
  const QUA_MOC = new Set(), DI_VONG = [];
  const ghiQua = u => { try { QUA_MOC.add(new URL(u, location.href).href); } catch (e) {} };
  // [bước 2] giả lỗi đọc: trong lúc thử, lệnh GET tới đúng các đường dữ liệu của màn bị làm hỏng như mất mạng —
  // không tới máy chủ, không ghi gì, không vào LOG (không tính là lỗi API của app); lỗi JS ngay sau đó coi là do công cụ gây ra
  let GIA_LOI = null;   // { duong: Set đường (bỏ ?…), trung: số lệnh đã làm hỏng }
  const giaLoi = (m, u) => { if (!GIA_LOI || !/^GET$/i.test(m || 'GET') || !GIA_LOI.duong.has(duongCua(u))) return false; GIA_LOI.trung++; LAST_CHAN = Date.now(); return true; };
  const xhrHong = x => {   // XHR giả lỗi mạng: readyState=4, status=0, phát đủ sự kiện để thư viện không treo
    try { Object.defineProperty(x, 'readyState', { value: 4, configurable: true }); } catch (e) {}
    try { Object.defineProperty(x, 'status', { value: 0, configurable: true }); } catch (e) {}
    setTimeout(() => { try { x.dispatchEvent(new Event('readystatechange')); x.dispatchEvent(new Event('error')); x.dispatchEvent(new Event('loadend')); } catch (e) {} }, 0);
  };
  const moFetch = function (input, init) {
    const url = String((input && input.url) || input), m = (init && init.method) || (input && input.method) || 'GET';
    ghiQua(url);
    if (giaLoi(m, url)) { const e = new TypeError('Failed to fetch'); e.__ita = true; return Promise.reject(e); }
    if (isWrite(m, url)) { BLOCK.push(m + ' ' + url.replace(location.origin, '')); hocChan(m, url); if (DU_AN.kiem_luu) { NOI_DUNG.set(BLOCK[BLOCK.length - 1], cheNoiDungLenh((init && init.body) !== undefined ? init.body : null)); if (init && typeof init.body === 'string') NOI_DUNG_THO.set(BLOCK[BLOCK.length - 1], init.body.slice(0, 50000)); } nk('chặn ghi', m + ' ' + url.replace(location.origin, '')); const e = new TypeError('itaAudit: chặn ' + m); e.__ita = true; return Promise.reject(e); }
    const ghi = ghiLenhGhi(m, url, init && init.body);   // [1.8.1] chỉ khi ghi thật
    const t0 = performance.now(); inflight++;
    let p; LC.qua++; try { p = of.apply(this, arguments); } finally { LC.qua--; }   // [1.10.15] đã xét ở trên: bẫy fetch gốc để đi
    p.then(r => {
      const entry = { u: url, m, s: r.status, ms: performance.now() - t0, j: null, t: Date.now(), ghi }; demDV(url); if (ghi) ghi.ma = r.status;
      LOG.push(entry); DEM_API++; hocNghe(m, url, r.status, null);
      ghiMaQuyen(r.status, url);
      const ct = String((r.headers && r.headers.get && r.headers.get('content-type')) || '');
      if (LUONG_CT.test(ct)) { entry.luong = ct.split(';')[0].trim(); baoLuong(url, 'kiểu ' + entry.luong); return; }   // [GĐ 8] luồng: không đọc, không chờ
      // [GĐ 8] thân đã bị đọc trước khi tới lượt ITA (PMS: «Failed to execute 'clone' on 'Response': Response body is already used»)
      // → clone() ném lỗi; trước đây lỗi này hiện đỏ ở Console và pendingJson đã cộng mà không bao giờ trừ → mọi lần chờ kéo tới waitMax.
      // Nay: không clone được thì thôi đọc, ghi một dòng nhật ký theo dịch vụ, không đếm vào pendingJson.
      let c = null;
      if (!r.bodyUsed) { try { c = r.clone(); } catch (e) { c = null; } }
      if (!c) { entry.khong_doc = 'thân đã được đọc trước'; baoLuong(url, 'không đọc được thân (app đã đọc trước), bỏ qua'); return; }
      pendingJson++;
      docThan(c, entry, url).then(j => { if (j !== undefined) { entry.j = j; ghiBuocMay(j, url); hocNghe(m, url, r.status, j); if (entry.ghi) entry.ghi.phan_hoi = tomTatPhanHoi(j); } }).catch(() => {}).finally(() => { pendingJson--; });
    }, () => { LOG.push({ u: url, m, s: 'NETERR', ms: performance.now() - t0, t: Date.now() }); DEM_API++; DEM_NETERR++; if (ghi) ghi.ma = 'NETERR'; })
      .finally(() => { inflight--; lastNet = Date.now(); });
    return p;   // ứng dụng nhận promise gốc, không bị can thiệp
  };
  window.fetch = moFetch; window.__itaCong = moFetch;

  const XO = XMLHttpRequest.prototype.open, XS = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (m, u) { this.__m = m; this.__u = String(u); ghiQua(u); return XO.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function (body) {
    if (giaLoi(this.__m, this.__u)) { xhrHong(this); return; }
    if (isWrite(this.__m, this.__u)) {
      BLOCK.push(this.__m + ' ' + this.__u.replace(location.origin, '')); hocChan(this.__m, this.__u); if (DU_AN.kiem_luu) { NOI_DUNG.set(BLOCK[BLOCK.length - 1], cheNoiDungLenh(body)); if (typeof body === 'string') NOI_DUNG_THO.set(BLOCK[BLOCK.length - 1], body.slice(0, 50000)); } nk('chặn ghi', this.__m + ' ' + this.__u.replace(location.origin, ''));
      xhrHong(this);   // SỬA LỖI 5: giả readyState=4 rồi phát đủ sự kiện để thư viện không treo ở "đang tải"
      return;
    }
    const ghi = ghiLenhGhi(this.__m, this.__u, arguments[0]);   // [1.8.1] chỉ khi ghi thật
    const t0 = performance.now(); inflight++;
    let daTru = false;   // [GĐ 8] XHR trả luồng (event-stream…): thôi chờ ngay khi nhận đầu phản hồi, không đợi loadend
    this.addEventListener('readystatechange', () => {
      if (daTru || this.readyState < 2) return;
      let ct = ''; try { ct = this.getResponseHeader('content-type') || ''; } catch (e) {}
      if (LUONG_CT.test(ct)) { daTru = true; inflight--; lastNet = Date.now(); baoLuong(this.__u, 'kiểu ' + ct.split(';')[0].trim()); }
    });
    this.addEventListener('loadend', () => {
      if (!daTru) inflight--; daTru = true; lastNet = Date.now();
      let j = null; try { j = this.responseType === 'json' ? this.response : JSON.parse(this.responseText); } catch (e) {}
      if (ghi) { ghi.ma = this.status || 'NETERR'; ghi.phan_hoi = tomTatPhanHoi(j); }
      LOG.push({ u: this.__u, m: this.__m, s: this.status || 'NETERR', ms: performance.now() - t0, j, t: Date.now() }); demDV(this.__u); ghiBuocMay(j, this.__u); hocNghe(this.__m, this.__u, this.status, j); DEM_API++; if (!this.status) DEM_NETERR++;
      ghiMaQuyen(this.status, this.__u);
    });
    return XS.apply(this, arguments);
  };

  const oe = console.error;
  // [1.7.1] cảnh báo trình duyệt có thể bắn mỗi khung hình: ghi nhật ký (giữ 300 mục, cần cho «lần trước dừng ở đâu») một lần mỗi lần chạy
  let daBaoCanhBao = false; const boQuaCanhBao = m => { if (daBaoCanhBao) return; daBaoCanhBao = true; nk('bỏ qua cảnh báo trình duyệt', String(m).slice(0, 120)); };
  // [1.1] lỗi xảy ra trong 3 giây sau một lệnh ghi bị lá chắn chặn: do công cụ gây ra, ghi nhật ký, không tính lỗi app
  const noiDungChan = ds => ds.map(x => NOI_DUNG.has(x) && NOI_DUNG.get(x) ? x + ' ' + NOI_DUNG.get(x) : '').filter(Boolean).join(' | ');   // [P004 M0]
  let LAST_CHAN = 0; BLOCK.push = function (...a) { LAST_CHAN = Date.now(); return Array.prototype.push.apply(this, a); };
  const sauChan = m => Date.now() - LAST_CHAN < 3000 && (nk('lỗi sau khi chặn ghi (do công cụ)', String(m).slice(0, 160)), true);
  console.error = function () { const m = [...arguments].map(a => (a && a.stack) ? (a.name || 'Error') + ': ' + (a.message || '') : String(a)).join(' '); if (sauChan(m)) return oe.apply(this, arguments); if (LOI_TRINH_DUYET_VO_HAI.test(m.trim())) { boQuaCanhBao(m); return oe.apply(this, arguments); } ERR.push(m.slice(0, 160)); try { ghiSap(m); } catch (e) {} return oe.apply(this, arguments); };
  // SỬA LỖI 2: lỗi do công cụ tự gây ra (chặn ghi) KHÔNG tính là lỗi ứng dụng
  const onErr = e => {
    const msg = (e.message || (e.reason && (e.reason.message || e.reason)) || '') + '';
    if ((e.reason && e.reason.__ita) || msg.includes('itaAudit') || sauChan(msg)) return;
    if (LOI_TRINH_DUYET_VO_HAI.test(msg.trim())) { boQuaCanhBao(msg); return; }   // [1.7.1] không phải lỗi app
    ERR.push('JS: ' + msg); try { ghiSap('Uncaught ' + msg); } catch (x) {}
  };
  window.addEventListener('error', onErr); window.addEventListener('unhandledrejection', onErr);

  // Chặn thêm các đường ghi ngoài fetch/XHR, vì công cụ sẽ bấm nút nghiệp vụ để mở form:
  //  - form HTML gửi kiểu POST (gửi thẳng bằng chuyển trang, fetch/XHR không bắt được)
  //  - navigator.sendBeacon
  //  - WebSocket.send (chỉ chặn trong lúc đang mở form nghiệp vụ, để không làm đứt kết nối thường)
  let DANG_MO_NUT = false;
  const onSubmit = e => {
    if (!chanGhi) return;
    const f = e.target; if (!f || !f.getAttribute) return;
    const { m, u } = kieuGuiForm(f, e.submitter);   // [1.10.15] tính cả formmethod / formaction của nút gửi
    if (m !== 'get') { e.preventDefault(); e.stopImmediatePropagation(); BLOCK.push('FORM ' + m.toUpperCase() + ' ' + u.replace(location.origin, '')); }
  };
  document.addEventListener('submit', onSubmit, true);
  // bản 3.5: chặn cả form.submit() gọi thẳng (không phát sự kiện submit)
  const FS1 = HTMLFormElement.prototype.submit;
  HTMLFormElement.prototype.submit = function () {
    const m = (this.getAttribute('method') || 'get').toLowerCase();
    if (chanGhi && m !== 'get') { BLOCK.push('FORM ' + m.toUpperCase() + ' ' + String(this.action || '').replace(location.origin, '')); nk('chặn ghi', 'form.submit ' + m); return; }
    return FS1.apply(this, arguments);
  };
  const SB0 = navigator.sendBeacon;
  if (SB0) navigator.sendBeacon = function (u) { ghiQua(u); if (chanGhi) { BLOCK.push('BEACON ' + String(u).replace(location.origin, '')); return true; } return SB0.apply(navigator, arguments); };
  const WS0 = window.WebSocket && WebSocket.prototype.send;
  if (WS0) WebSocket.prototype.send = function () { if (chanGhi && DANG_MO_NUT) { BLOCK.push('WS send'); return; } return WS0.apply(this, arguments); };

  // [1.10.15] lối đi vòng: fetch gốc app giữ sẵn, form POST trong shadow DOM, khung nhúng cùng tên miền (các hàm ở 10-la-chan.js)
  const goDiVong = [], KHUNG_DA = new WeakSet();
  const baoVong = (m, u) => { const l = String(m).toUpperCase() + ' ' + (u ? String(u).replace(location.origin, '') : '(app gọi fetch gốc, không rõ địa chỉ)'); BLOCK.push(l); if (u) hocChan(m, u); nk('chặn ghi', l); };
  const quetKhung = goc => { if (!chanGhi) return;
    for (const f of goc.querySelectorAll('iframe,frame')) try { const d = f.contentDocument, w = f.contentWindow; if (!d) continue;   // khác tên miền: không với tới, ITA cũng không bấm trong đó
      if (!KHUNG_DA.has(w.Object)) { KHUNG_DA.add(w.Object); goDiVong.push(chanKhung(w, isWrite, baoVong)); }   // khung chuyển trang thì có w.Object mới → cài lại
      if (!KHUNG_DA.has(d)) { KHUNG_DA.add(d); d.addEventListener('load', khungTai, true); goDiVong.push(() => d.removeEventListener('load', khungTai, true), chanFormKhung(w, d, isWrite, baoVong)); }
      quetKhung(d); } catch (e) { nk('khung nhúng', 'không cài được bộ chặn: ' + (e && e.message || e)); } };
  const khungTai = e => { if (/^I?FRAME$/.test((e.target && e.target.tagName) || '')) quetKhung(document); };
  if (chanGhi) {
    const bay = bayFetchGoc(window, isWrite, baoVong); goDiVong.push(bay.go, chanFormChuyenTrang(window, isWrite, baoVong));
    if (!bay.chay) nk('chặn ghi', 'trình duyệt này không đọc tới bẫy fetch gốc: chỉ phát hiện được sau khi lệnh đã gửi');
    document.addEventListener('load', khungTai, true); goDiVong.push(() => document.removeEventListener('load', khungTai, true));
    quetKhung(document);
    // khung vừa được thêm: cài ngay lúc còn là trang trắng, trước khi mã trong khung kịp chạy (đợi «load» là muộn)
    const laKhung = n => n.nodeType === 1 && (/^I?FRAME$/.test(n.tagName) || !!n.querySelector('iframe,frame'));
    const mo = new MutationObserver(ds => { if (ds.some(x => [...x.addedNodes].some(laKhung))) quetKhung(document); });
    mo.observe(document, { childList: true, subtree: true }); goDiVong.push(() => mo.disconnect());
  }

  // Phát hiện yêu cầu mạng KHÔNG đi qua móc (ứng dụng giữ tham chiếu fetch cũ, thư viện riêng…):
  // nếu có, bộ chặn ghi có thể không bảo vệ hết → cảnh báo to và ghi vào báo cáo.
  let PO = null, DUNG_BAM = false;
  const T_MOC = performance.now();   // thời điểm cài móc: yêu cầu bắt đầu trước mốc này (đang dở lúc bấm Chạy) không tính là đi vòng
  const NGUNG_BAM_TRUOC = !!(trangThaiTiep && trangThaiTiep.ngungBam);   // phần đã chạy trước khi tải lại có ở chế độ ngừng bấm không
  try {
    PO = new PerformanceObserver(l => {
      for (const e of l.getEntries()) {
        if (!/^(fetch|xmlhttprequest|beacon)$/.test(e.initiatorType)) continue;
        if (e.startTime < T_MOC) continue;   // yêu cầu đã gửi trước khi công cụ bắt đầu chạy, chỉ kết thúc sau đó
        const u = e.name.split('#')[0];
        if (QUA_MOC.has(u) || DI_VONG.some(x => x.url === u)) continue;
        if (DI_VONG.length >= 50) continue;
        const rec = { url: u, ngan: u.replace(location.origin, ''), loai: e.initiatorType, man: CO.tienDo || location.pathname, luc: new Date().toLocaleTimeString('vi-VN') };
        DI_VONG.push(rec); nk('đi vòng bộ chặn', rec.loai + ' ' + rec.ngan);
        // bản dán Console không chặn được lối đi vòng → ngừng bấm nút nghiệp vụ cho tới hết lần chạy (chỉ đọc)
        if (chanGhi && !DUNG_BAM) { DUNG_BAM = true; console.warn('%c[ita] ĐÃ NGỪNG BẤM NÚT NGHIỆP VỤ / MỞ FORM cho tới hết lần chạy này (để không lọt lệnh ghi). Các màn vẫn được đọc.', 'color:#fff;background:#c62828;font-weight:bold;padding:4px 8px'); }
        if (DI_VONG.length === 1) console.warn('%c[ita] CÓ YÊU CẦU MẠNG KHÔNG ĐI QUA BỘ CHẶN: ' + rec.loai + ' ' + rec.ngan + '\nỨng dụng gọi mạng bằng tham chiếu cũ — bộ chặn ghi có thể không bảo vệ hết.', 'color:#fff;background:#c62828;font-weight:bold;padding:4px 8px');
      }
    });
    PO.observe({ type: 'resource', buffered: false });
  } catch (e) { PO = null; }

  // Gỡ toàn bộ móc theo dõi, trả trang về như cũ
  const goHook = () => {
    if (goHook.xong) return; goHook.xong = true;
    for (const f of goDiVong) try { f(); } catch (e) {}   // [1.10.15]
    window.fetch = window.__itaFetchCong || of; window.__itaCong = null; try { PO && PO.disconnect(); } catch (e) {} XMLHttpRequest.prototype.open = XO; XMLHttpRequest.prototype.send = XS; console.error = oe;
    window.removeEventListener('error', onErr); window.removeEventListener('unhandledrejection', onErr);
    document.removeEventListener('submit', onSubmit, true);
    if (SB0) navigator.sendBeacon = SB0;
    if (WS0) WebSocket.prototype.send = WS0;
    HTMLFormElement.prototype.submit = FS1;
    if (LC) LC.quyetDinh = null;
    if (PO36) { try { PO36.disconnect(); } catch (e) {} }
    window.__itaGoHook = null;
  };
  // bản 3.5: lá chắn dùng chung quyết định của lần chạy này (lệnh qua đường giữ sẵn cũng bị xét)
  if (LC) LC.quyetDinh = (m, u) => isWrite(m, u) ? 'block' : 'ok';
  window.__itaGoHook = goHook;   // lỗi ở bất cứ đâu: ita.chay() gọi lại để gỡ móc
  const QUYEN_MAY_CHU = await docQuyenMayChu();   // [13d] openslides: nhóm + quyền của tài khoản trong cuộc họp đang mở (35-kieu-app.js); sau khi lá chắn đã bật
  // bản 3.5: phát hiện lệnh mạng đi vòng mọi lớp chặn (thư viện giữ fetch gốc từ trước khi dán Console)
  const BYPASS = []; let PO36 = null;
  try {
    PO36 = new PerformanceObserver(list => { for (const en of list.getEntries()) {
      if (/^(fetch|xmlhttprequest|beacon)$/.test(en.initiatorType) && LC && !LC.seen.has(en.name)) BYPASS.push(en.initiatorType + ' ' + en.name.replace(location.origin, '').split('?')[0].slice(0, 70));
    } });
    PO36.observe({ type: 'resource', buffered: false });
  } catch (e) {}
  // bản 3.5: nút nghiệp vụ chỉ bấm khi lá chắn có từ đầu trang và chưa thấy lệnh đi vòng
  // [gộp 3.23 + 3.6] Nút nghiệp vụ (gồm nút của các bước trong đặc tả) cần được mở để đọc form.
  //  - Lá chắn có từ đầu trang: mở như 3.6.
  //  - Dán Console: 3.6 tắt hẳn; 3.23 vẫn mở nhưng NGỪNG ngay khi thấy một lệnh mạng đi vòng bộ chặn.
  //    Giữ cách của 3.23 (không có thì gần hết ca đặc tả thành CHƯA KIỂM). Muốn an toàn tuyệt đối: ita.chay({ moNutKhiDanConsole: false }).
  const nvOk = () => !!(C.moNutNghiepVu && !DU_AN.giao_dien_thuan && (GHI_TICH || (!BYPASS.length && !DUNG_BAM && !NGUNG_BAM_TRUOC)) && ((LC && LC.som) || C.moNutKhiDanConsole !== false));
  if (C.moNutNghiepVu && !(LC && LC.som)) console.warn('[ita] Dán Console: lá chắn cài muộn. Vẫn mở nút nghiệp vụ để đọc form (lệnh ghi bị chặn); thấy lệnh mạng đi vòng thì tự ngừng bấm. Muốn tắt hẳn: ita.chay({ moNutKhiDanConsole: false }).');
  const resetLog = () => { LOG.length = 0; ERR.length = 0; };
  const apiErrs = () => LOG.filter(l => l.s === 'NETERR' || l.s >= 400).map(l => l.s + ' ' + l.u.replace(location.origin, '').split('?')[0].slice(0, 400));   // [1.7.1] trước cắt ở 60 ký tự: mất đuôi mã UUID, người đọc tưởng «ID lạ». Mẫu lỗi gom mã rồi mới cắt (dongMau)

  /* ---------- tiện ích DOM ---------- */
  const PANEL = 'ita-panel-host';
  const vis = e => { if (!e || !e.getBoundingClientRect) return false; if (e.closest && e.closest('#' + PANEL)) return false; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const txt = e => (e.innerText || e.textContent || '').trim().replace(/\s+/g, ' ');
  const cls = e => (e.getAttribute && e.getAttribute('class')) || '';
  let SB = null;
  const side = () => {
    if (SB && SB.isConnected && vis(SB)) return SB;
    const c = [...document.querySelectorAll('nav, aside, [class*=sidebar], [class*=Sidebar], [class*=side-nav], [class*=sidenav], [role=navigation]')]
      .filter(e => vis(e) && e.getBoundingClientRect().left < 200 && e.getBoundingClientRect().width < 420)
      .sort((a, b) => b.querySelectorAll('a,button').length - a.querySelectorAll('a,button').length)[0];
    if (c && c.querySelectorAll('a,button').length >= 3) return (SB = c);
    let best = null, n = 0;
    for (const el of document.querySelectorAll('div,ul')) {
      if (el.closest('#' + PANEL)) continue;
      const r = el.getBoundingClientRect();
      if (r.left > 40 || r.width > 420 || r.width < 120 || r.height < 300) continue;
      const k = el.querySelectorAll('a,button').length; if (k > n) { n = k; best = el; }
    }
    return (SB = best);
  };
  // [1.4] app không có menu trái: thanh điều hướng trên (header / navbar / menubar), không nằm trong vùng chính, có ≥ 3 link nội bộ
  const linkNoiBo = r => [...r.querySelectorAll('a[href]')].filter(a => { if (!vis(a)) return false; const h = a.getAttribute('href') || ''; if (/^(#|javascript:|mailto:|tel:)/i.test(h)) return false; try { return new URL(h, location.href).origin === location.origin; } catch (e) { return false; } });
  let TT = null;
  const thanhTren = () => {
    if (TT && TT.isConnected && vis(TT)) return TT;
    const m = document.querySelector('main, [role=main]');
    const c = [...document.querySelectorAll('header nav, nav, [role=navigation], [role=menubar], header, [class*=navbar], [class*=Navbar], [class*=topbar], [class*=TopBar], [class*=top-nav], [class*=header-menu]')]
      .filter(e => vis(e) && !e.closest('#' + PANEL) && !(m && m.contains(e)) && e.getBoundingClientRect().top < 160 && e.getBoundingClientRect().width >= 420)
      .map(e => { const r = e.getBoundingClientRect(); return { e, n: linkNoiBo(e).length, s: r.width * r.height }; })
      .filter(x => x.n >= 3).sort((a, b) => b.n - a.n || a.s - b.s)[0];
    return (TT = c ? c.e : null);
  };
  // menu trái chỉ tính khi có ≥ 3 mục (side() có thể trả một khối hẹp bất kỳ có 1–2 link)
  const menuTrai = () => { const s = side(); return s && s.querySelectorAll('a,button,[role=menuitem]').length >= 3 ? s : null; };
  let MENU_KIEU = '';   // 'trai' | 'tren' | 'lien-ket' | 'man' — đặt ở phần menu bên dưới
  const menuEl = () => MENU_KIEU === 'tren' ? thanhTren() : (MENU_KIEU === 'lien-ket' || MENU_KIEU === 'man') ? null : side();
  const mainEl = () => document.querySelector('main, [role=main], #main, [class*=main-content], [class*=page-content]') || document.body;
  // Hộp thoại / ngăn kéo (drawer) của các bộ thư viện giao diện thường gặp
  const DIALOG_SEL = 'dialog[open],[role=dialog],[role=alertdialog],.ant-modal-content,.ant-drawer-content,.el-dialog,.el-drawer,.MuiDialog-paper,.MuiDrawer-paper,.modal.show .modal-content,.p-dialog,.v-dialog,.v-navigation-drawer--temporary';
  const inDialog = e => !!e.closest(DIALOG_SEL.replace('dialog[open]', 'dialog'));
  const topDialog = () => [...document.querySelectorAll(DIALOG_SEL)].filter(vis).pop() || null;
  const viNum = s => { const c = String(s).replace(/[^\d.,\-]/g, ''); if (!c) return NaN; return parseFloat(/,\d+$/.test(c) || /\.\d{3}(\D|$)/.test(c) ? c.replace(/\./g, '').replace(',', '.') : c.replace(/,/g, '')); };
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
    while ((n = w.nextNode()) && k++ < 3000) { const t = n.nodeValue.trim(); if (t.length < 40 && /^(Đang tải|Loading)/i.test(t) && vis(n.parentElement)) return true; }
    return false;
  };

  // Lỗi điều khiển để thoát sớm khi bấm Dừng
  const DUNG = { __itaDung: true };
  // [1.1] phiên chính còn không: (1) app về màn đăng nhập → mất; (2) hồ sơ khai kiem_phien → gọi thử; (3) dịch vụ khác vẫn trả 2xx → còn;
  //       401 ở ≥ 2 dịch vụ → mất; 401 chỉ ở một dịch vụ không phải dịch vụ chính (gọi nhiều nhất) → còn
  // trả { con, ly_do }: ly_do là bằng chứng ghi vào báo cáo
  async function phienCon(k) {
    await sleep(1200);
    if ([...document.querySelectorAll('input[type=password]')].some(vis) && !(side() || thanhTren())) return { con: false, ly_do: 'app chuyển về màn đăng nhập (có ô mật khẩu, không còn menu)' };
    const kp = DU_AN.kiem_phien;
    if (kp && kp.duong_dan) { try { const r = await of.call(window, kp.duong_dan, { method: kp.phuong_thuc || 'GET', credentials: 'include' }); const mat = [401, 419, 440].includes(r.status);
      return { con: !mat, ly_do: 'lệnh kiểm phiên của hồ sơ ' + (kp.phuong_thuc || 'GET') + ' ' + kp.duong_dan + ' trả ' + r.status }; } catch (e) {} }
    const ok = LOG.find(l => l.t >= k.luc && typeof l.s === 'number' && l.s < 400 && dichVu(duongCua(l.u)) !== k.dv);
    if (ok) return { con: true, ly_do: 'sau lệnh 401, dịch vụ ' + dichVu(duongCua(ok.u)) + ' vẫn trả ' + ok.s };
    const dvs = [...new Set(DV401.map(x => x.dv))];
    if (dvs.length >= 2) return { con: false, ly_do: '401 ở ' + dvs.length + ' dịch vụ: ' + dvs.join(', ') };
    return k.dv !== dvChinh() ? { con: true, ly_do: '401 chỉ ở dịch vụ phụ ' + k.dv + ' (dịch vụ chính ' + (dvChinh() || '?') + ' không báo 401)' }
      : { con: false, ly_do: '401 ở dịch vụ chính ' + k.dv + ' (dịch vụ được gọi nhiều nhất trong lần chạy)' };
  }
  async function kiemCo() {
    while (CO.tamDung && !CO.dung) { CO.tienDo = '⏸ Tạm dừng'; await sleep(250); }
    if (CHO_KIEM_PHIEN && !CO.dung) { const k = CHO_KIEM_PHIEN;
      const kq = await phienCon(k); const o = DV401.find(x => x.dv === k.dv); if (o) o.ly_do = kq.ly_do;
      if (kq.con) { PHIEN_CON.add(k.dv); CHO_KIEM_PHIEN = null; nk('401 dịch vụ phụ', k.dv + ' — phiên chính vẫn còn (' + kq.ly_do + '), ghi lỗi API, chạy tiếp'); console.warn('[ita] ' + k.s + ' ở dịch vụ ' + k.dv + ' nhưng phiên chính vẫn còn (' + kq.ly_do + '): ghi lỗi API, chạy tiếp.'); }
      else {
        // [1.1] mất phiên thật: DỪNG HẲN. Không tự chờ đăng nhập rồi chạy tiếp (chạy tiếp ở đúng chỗ này dễ lặp mất phiên mãi).
        CHO_KIEM_PHIEN = null; const noi = HIENTAI || DANG || location.pathname;
        MAT_PHIEN = k.s + ' ' + k.duong + ' (đang ở: ' + noi + ')'; MAT_PHIEN_LY_DO = kq.ly_do; MAT_PHIEN_LAP = '';
        const khoa = KEY_MAT_PHIEN + '|' + location.origin + '|' + bam(((window.__itaHoSo || {}).ten) || '') + '|' + bam(TK || '?');
        try { const cu = JSON.parse(localStorage.getItem(khoa) || 'null'); if (cu && cu.noi === noi) MAT_PHIEN_LAP = cu.luc; localStorage.setItem(khoa, JSON.stringify({ noi, luc: new Date().toLocaleString('vi-VN') })); } catch (e) {}
        nk('mất phiên', MAT_PHIEN + ' — ' + kq.ly_do + (MAT_PHIEN_LAP ? ' — LẶP LẠI ở cùng màn (lần trước ' + MAT_PHIEN_LAP + ')' : '')); CO.dung = true; } }
    if (CO.dung) throw DUNG;
    kiemManLoi();
  }
  async function settle(extra = 0) {
    await kiemCo();
    const t0 = Date.now(); await sleep(250 + extra);
    const vi = {}; let ly = '';
    while (Date.now() - t0 < C.waitMax) {
      ly = inflight > 0 ? 'mang' : pendingJson > 0 ? 'json' : Date.now() - lastNet < C.idle ? 'chua_im' : isLoading() ? 'dang_tai' : '';
      if (!ly) break;
      const t1 = Date.now(); await sleep(150); await kiemCo(); vi[ly] = (vi[ly] || 0) + Date.now() - t1;
    }
    const ms = Date.now() - t0, m = tgMuc();
    m.cho_ms += ms; m.lan_cho++; m.cho_max_ms = Math.max(m.cho_max_ms, ms); if (ly) m.het_han++;
    for (const k in vi) m.vi[k] += vi[k];
    return ms;
  }

  function setVal(el, v) {
    el.focus();
    const proto = el.tagName === 'SELECT' ? HTMLSelectElement.prototype : el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
    if (el.tagName !== 'SELECT') {
      ['keydown', 'keypress', 'keyup'].forEach(t => el.dispatchEvent(new KeyboardEvent(t, { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true })));
      const f = el.form; if (f && (f.getAttribute('method') || 'get').toLowerCase() === 'get' && f.requestSubmit) { try { f.requestSubmit(); } catch (e) {} }
    }
  }

  function output() {
    const m = mainEl();
    const t = [...m.querySelectorAll('table')].filter(x => vis(x) && !inDialog(x)).sort((a, b) => b.rows.length - a.rows.length)[0];
    let rows = [];
    if (t) rows = [...t.querySelectorAll('tbody tr')].filter(r => vis(r) && !(r.cells.length === 1 && r.cells[0].colSpan > 1));
    else rows = [...m.querySelectorAll('[role=row]')].filter(r => vis(r) && !r.querySelector('[role=columnheader]'));
    const text = m.innerText || '';
    const tot = text.match(/(?:tổng(?: cộng| số)?\s*:?\s*|hiện\s*\d[\d.]*\s*\/\s*|trên\s*tổng\s*)(\d[\d.]*)|(\d[\d.]*)\s*(?:kết quả|bản ghi)\b/i);
    // 3.6: nhận thông báo trống rộng hơn (câu tự khai, dòng gộp trong bảng, khối chữ ngay sau bảng) + dấu vân tay để so trước/sau
    const empty = EMPTY.test(text) || cauTrongKhop(text) || (!rows.length && !!t && !!emptyNear(t));
    return { rows: rows.length, rowText: rows.slice(0, 50).map(txt), total: tot ? viNum(tot[1] || tot[2]) : null, empty, text, sig: sigOf(m) };
  }
  const strange = text => [...new Set([
    ...(text.match(/\b(NaN|undefined|null|\[object Object\]|Infinity|Invalid Date)\b/g) || []),
    ...(text.match(/\{[\p{L}\w .]{1,30}\}/gu) || []),
    ...(text.match(/(?<![\p{L}\d])[a-z]{2,}(?:[A-Z][a-z\d]+)+(?:\.[a-z]\w*)?(?![\p{L}\d])/gu) || []),
  ])].slice(0, 6).join(', ');

  /* ================================================================
   * BỔ SUNG 3.6 — phép kiểm lấy từ bản v4. CHỈ ĐỌC: không bấm, không gửi lệnh mạng.
   * Ghi vào trường MỚI; không đổi trường / mức độ của 3.5.
   * ================================================================ */
  const chuanDS = Object.assign({}, MAC_DINH.chuanDS, C.chuanDS || {}, (QUY_CACH && QUY_CACH.chuanDS) || {});   // [13e] quy cách dự án (căn cứ) thắng ngưỡng công cụ
  const cut = (x, n = 80) => { x = String(x == null ? '' : x).replace(/\s+/g, ' ').trim(); return x.length > n ? x.slice(0, n) + '…' : x; };
  const cauTrongKhop = text => (C.cauTrongThem || []).some(p => (p instanceof RegExp ? p.test(text) : canon(text).includes(canon(p))));
  // bảng 0 dòng: tìm dòng thông báo trong bảng (1 ô gộp) hoặc khối chữ ngắn ngay sau bảng
  function emptyNear(t) {
    const one = [...t.querySelectorAll('tbody tr')].find(r => vis(r) && r.cells.length === 1 && txt(r));
    if (one) return txt(one);
    let p = t;
    for (let i = 0; p && i < 3; i++, p = p.parentElement) {
      for (let x = p.nextElementSibling, k = 0; x && k < 3; x = x.nextElementSibling, k++) {
        if (!vis(x) || x.querySelector('button,select,input,a[href],nav')) continue;
        const v = txt(x);
        if (v && v.length <= 150 && /\p{L}{3}/u.test(v) && !/trang|hiển thị|page|showing|\d+\s*[-–\/]\s*\d+|per page|rows/i.test(v)) return v;
      }
    }
    return '';
  }
  // "dấu vân tay" phần nhìn thấy của màn (bỏ giờ phút) — để so trước/sau khi tìm / lọc
  const sigOf = m => (m.innerText || '').replace(/\d{1,2}:\d{2}(:\d{2})?/g, '').replace(/\s+/g, ' ').trim();
  const NHAY_CAM = [
    ['dấu nhắc lệnh terminal', /[\w.-]+@[\w.-]+:[~\/][^\s$#]*[$#]/],
    ['lệnh quản trị máy chủ', /\[sudo\][^\n]{0,30}|\bsudo\s+[\w-]+(\s+[\w-]+)?|\bsystemctl\s+[\w-]+(\s+[\w.-]+)?|\bchmod\s+\d+|\bkubectl\s+[\w-]+|\bgo\s+(?:build|run|test)\b|\bgrep\s+-[a-zA-Z]+/],
    ['kết quả git / CI', /\bOn branch [\w.\/-]+|\bcommit [0-9a-f]{40}\b|\bnothing to commit\b|\bnpm ERR!|\bBUILD (?:SUCCESS|FAILED)\b|\bPipeline #\d+|\bJob #\d+ (?:passed|failed)/],   // [11b] KHUNG-CHUNG.LO_LOT
    ['IP / cổng nội bộ', /\b(?:127\.0\.0\.1|10(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}|192\.168(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){2})(?![\d.])|\blocalhost:\d{2,5}/],   // [11c] mỗi phần 0–255, không số 0 đứng đầu: số tiền 10.000.000.000 không phải IP
    ['đường dẫn máy chủ', /(?:^|[\s"'(=])\/(?:home|opt|etc|var|tmp|root|usr|srv)\/[\w.\/-]+|\b[A-Z]:\\(?:Users|Windows|inetpub)\\/],
    ['câu lệnh SQL', /\bSELECT\b[\s\S]{1,200}?\bFROM\b|\bINSERT\s+INTO\b|\bUPDATE\s+\w+\s+SET\b|\bDELETE\s+FROM\b|\bDROP\s+TABLE\b/],
    ['stack trace / lỗi máy chủ', /\bat\s+[\w$.<>]+\s+\([^)]*:\d+:\d+\)|Traceback \(most recent call last\)|Exception in thread|\bat\s+[\w.$]+\(\w+\.java:\d+\)|SQLSTATE\[|ORA-\d{5}/],
    ['mật khẩu / khoá bí mật', /\b(?:password|passwd|pwd|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*\S{4,}|mật khẩu\s*[:=]\s*\S{4,}|\bBearer\s+[\w-]{20,}|\beyJ[\w-]{10,}\.eyJ[\w-]{10,}/i],
  ];
  const che = x => { x = String(x); return x.length <= 8 ? x.slice(0, 2) + '…' : x.slice(0, 8) + '…(' + x.length + ' ký tự)'; };   // che bớt, không chép lại dữ liệu nhạy cảm vào báo cáo
  const sensitive = text => NHAY_CAM.map(([ten, re]) => { const m = text.match(re); return m ? ten + ' «' + che(m[0].trim()) + '»' : ''; }).filter(Boolean).join(' | ');
  const DINH_DANG_NGAY = [['dd/mm/yyyy', /\b(?:0?[1-9]|[12]\d|3[01])\/(?:0?[1-9]|1[0-2])\/\d{4}\b/], ['yyyy-mm-dd', /\b\d{4}-\d{2}-\d{2}\b/], ['dd-mm-yyyy', /\b\d{1,2}-\d{1,2}-\d{4}\b/], ['dd.mm.yyyy', /\b\d{1,2}\.\d{1,2}\.\d{4}\b/], ['mm/dd/yyyy (Mỹ)', /\b(?:0?[1-9]|1[0-2])\/(?:1[3-9]|2\d|3[01])\/\d{4}\b/]];
  const ENUM_RE = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+$|^(PENDING|APPROVED|REJECTED|DRAFT|SERVING|ACTIVE|INACTIVE|CLOSED|CANCELLED|CANCELED|COMPLETED|SUBMITTED|PROCESSING|ARCHIVED|DELETED)$/;
  const TU_NGOAI = /^(save|cancel|delete|edit|submit|search|search\.\.\.|loading|loading\.\.\.|close|back|next|previous|settings|dashboard|logout|login|sign in|confirm|update|create|add|add new|remove|filter|reset|export|import|download|upload|view|details|actions?|status|no data|select|choose|apply|clear)$/i;
  // chữ ký thành phần (thẻ + 2 class có nghĩa) để gom lỗi theo component
  const kyHieu = e => {
    const ks = (e.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).map(c => c.replace(/__[\w-]+$/, '').replace(/[-_][a-z0-9]{5,}$/i, ''))
      .filter(c => /^[a-z][\w-]{1,30}$/i.test(c) && !/^(css|sc|jsx|tw)-/i.test(c)).slice(0, 2);
    return e.tagName.toLowerCase() + (ks.length ? '.' + ks.join('.') : '');
  };
  const DS = (trangThaiTiep && trangThaiTiep.ds) || { coChu: {}, mauChu: {}, mauNen: {}, boGoc: {}, doBong: {}, lechLuoi: {}, nut: {} };
  const NT = (trangThaiTiep && trangThaiTiep.nt) || { tu: {}, nhan: {}, ngoai: {}, nfd: {}, ngay: {} };
  // [1.1] cùng một màu viết hai kiểu (color(srgb …) và rgb(…)) → một giá trị
  const chuanMau = c => { const m = /^color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)$/.exec(String(c)); if (!m) return c; const v = [m[1], m[2], m[3]].map(x => Math.round(parseFloat(x) * 255)); return m[4] != null && m[4] !== '1' ? 'rgba(' + v.join(', ') + ', ' + m[4] + ')' : 'rgb(' + v.join(', ') + ')'; };
  // [tầng ghi] nhớ ĐỦ mọi màn có giá trị này (báo cáo đủ chỗ xảy ra); so_man luôn là số đếm chính xác
  const themDS = (bangGT, gt, man, gioiHan = Infinity) => { const o = bangGT[gt] || (bangGT[gt] = { n: 0, so_man: 0, man: [] }); o.n++; if (o._l !== man) { o._l = man; o.so_man++; if (o.man.length < gioiHan) o.man.push(man); } };
  const trongSuot = c => !c || c === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(c);
  const doBao = c => { const m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return 0; const v = m[1].split(',').map(parseFloat); if (v.length > 3 && v[3] < 0.5) return 0; return Math.max(v[0], v[1], v[2]) - Math.min(v[0], v[1], v[2]); };
  function thuThapThietKe(main, man) {
    const els = [...main.querySelectorAll('*')].slice(0, 6000).filter(e => !inDialog(e) && vis(e)).slice(0, chuanDS.mauMoiMan || 900);
    let nutChinh = 0;
    for (const e of els) {
      const cs = getComputedStyle(e);
      if ([...e.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) { themDS(DS.coChu, Math.round(parseFloat(cs.fontSize) * 2) / 2 + 'px', man); themDS(DS.mauChu, chuanMau(cs.color), man); }
      if (!trongSuot(cs.backgroundColor)) themDS(DS.mauNen, chuanMau(cs.backgroundColor), man);
      if (cs.borderRadius && cs.borderRadius !== '0px') themDS(DS.boGoc, cs.borderRadius, man);
      if (cs.boxShadow && cs.boxShadow !== 'none') themDS(DS.doBong, cut(cs.boxShadow, 60), man);
      const luoi = chuanDS.luoi || 4;
      for (const pr of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'rowGap', 'columnGap']) { const v = parseFloat(cs[pr]); if (v > 2 && Math.abs(v / luoi - Math.round(v / luoi)) > 0.01) themDS(DS.lechLuoi, v + 'px', man); }
      if (e.matches('button,[role=button],input[type=submit],input[type=button],a[class*=btn],a[class*=button]') && !e.disabled && e.getAttribute('aria-disabled') !== 'true') {
        const nhan = (e.textContent || e.value || '').trim().replace(/\s+/g, ' ');
        if (nhan && nhan.length <= 30 && !e.closest('table,[role=grid],nav,aside')) {
          const kieu = [chuanMau(cs.backgroundColor), chuanMau(cs.color), chuanMau(cs.borderTopColor), cs.borderRadius, Math.round(e.getBoundingClientRect().height) + 'px'].join(' · ');
          // [1.1] nút đang được chọn (tab / bộ lọc đang bật) so riêng, không tính là «cùng nhãn khác kiểu»
          const dangChon = e.getAttribute('aria-pressed') === 'true' || e.getAttribute('aria-selected') === 'true' || !!e.getAttribute('aria-current') || /(^|[\s_-])(active|selected|is-active|is-selected|current|checked|highlight|p-highlight)([\s_-]|$)/i.test(cls(e));
          const kn = canon(nhan) + (dangChon ? ' ·đang chọn' : '');
          const o = DS.nut[kn] || (DS.nut[kn] = { nhan: nhan + (dangChon ? ' (đang chọn)' : ''), kieu: {} }); themDS(o.kieu, kieu, man);
          if (doBao(cs.backgroundColor) >= 60) nutChinh++;
        }
      }
    }
    return nutChinh;
  }
  function thuThapNgonTu(main, man) {
    const sb = menuEl();
    const nodes = [...main.querySelectorAll('button,a,th,label,h1,h2,h3,h4,[role=tab],legend,[role=menuitem]'), ...(sb ? sb.querySelectorAll('a,button,[role=menuitem]') : [])].filter(e => vis(e) && !inDialog(e));
    const ds = nodes.map(e => (e.textContent || '').trim().replace(/\s+/g, ' ')).filter(t => t.length >= 2 && t.length <= 40);
    main.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(e => { if (vis(e)) ds.push(e.placeholder.trim()); });
    for (const t of ds) {
      if (t !== t.normalize('NFC')) themDS(NT.nfd, t.normalize('NFC'), man);
      const raw = t.normalize('NFC');
      const o = NT.nhan[canon(raw)] || (NT.nhan[canon(raw)] = {}); themDS(o, raw, man);
      for (const w of raw.match(/\p{L}+/gu) || []) { if (w.length < 2) continue; const o2 = NT.tu[canon(w)] || (NT.tu[canon(w)] = {}); themDS(o2, w.toLowerCase(), man, 4); }   // ponytail: từ điển MỌI chữ của app — giữ 4 màn/cách viết để điểm dừng không phình (chữ chung có mặt ở mọi màn); so_man vẫn đủ. Cần đủ thì lưu chỉ số màn thay tên
      if (TU_NGOAI.test(raw)) themDS(NT.ngoai, raw, man);
    }
    const text = main.innerText || '';
    for (const [ten, re] of DINH_DANG_NGAY) if (re.test(text)) themDS(NT.ngay, ten, man);
  }
  // Các trường mới của một màn (gọi trong audit, trước khi ghi kết quả màn)
  function kiemThem(name, text) {
    const main = mainEl();
    const all = [...main.querySelectorAll('*')].filter(e => !e.closest('#' + PANEL));
    const leaves = all.filter(e => e.children.length === 0 && vis(e));
    const titleEls = [...main.querySelectorAll('h1,h2,h3,[class*=title]')].filter(e => vis(e) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible').slice(0, 3);
    const coGoiY = e => { for (let p = e, i = 0; p && i < 3; p = p.parentElement, i++) if (p.title || p.getAttribute('aria-label') || p.getAttribute('data-tooltip') || p.getAttribute('aria-describedby') || p.getAttribute('data-bs-original-title') || p.getAttribute('data-original-title')) return true; return false; };
    const catChu = all.filter(e => { if (titleEls.includes(e) || e.matches('h1,h2,h3,[class*=title]') || !vis(e)) return false;
      const cs = getComputedStyle(e); const cat = cs.textOverflow === 'ellipsis' || (cs.webkitLineClamp && cs.webkitLineClamp !== 'none');
      return cat && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) && txt(e) && !coGoiY(e); });
    const dai = leaves.map(e => { const m = txt(e).match(/\S{40,}/); return m ? { e, s: cut(m[0], 40) } : null; }).filter(Boolean);
    const enumEls = leaves.filter(e => !e.closest('code,pre,script,style') && ENUM_RE.test((e.textContent || '').trim()));   // textContent: bỏ qua chữ in hoa do CSS
    const ngay = DINH_DANG_NGAY.filter(([, re]) => re.test(text)).map(([t]) => t);
    const soCham = /\b\d{1,3}(?:\.\d{3})+(?![\d.]|,\d)/.test(text), soPhay = /\b\d{1,3}(?:,\d{3})+(?![\d,]|\.\d)/.test(text);
    let lechMenu = '';
    let laMenu = false, tenCung = [name]; try { const mi = menuItems.find(m => m.ten === name); laMenu = !!mi; const tuyen = x => { try { return new URL(x, location.href).pathname.replace(/\/+$/, ''); } catch (e) { return x; } };
      if (mi && mi.href) tenCung = menuItems.filter(x => x.href && tuyen(x.href) === tuyen(mi.href)).map(x => x.ten); } catch (e) {}   // [1.1]
    if (laMenu) { const h = [...main.querySelectorAll('h1')].find(vis) || [...main.querySelectorAll('h2')].find(vis);
      if (h) { const a = new Set(canon(name.split(' › ').pop()).match(/\p{L}{2,}/gu) || []), b = new Set(canon(txt(h)).match(/\p{L}{2,}/gu) || []);
        const bang = x => canon(x).toLowerCase().replace(/\s+/g, ' ').trim(); if (a.size && b.size && tenCung.every(tn => bang(tn.split(' › ').pop()) !== bang(txt(h)))) lechMenu = 'menu "' + cut(name.split(' › ').pop(), 40) + '" ≠ tiêu đề "' + cut(txt(h), 40) + '"'; } }
    let nutChinh = 0;
    if (C.kiemThietKe) { try { nutChinh = thuThapThietKe(main, name); } catch (e) {} }
    if (C.kiemNgonTu) { try { thuThapNgonTu(main, name); } catch (e) {} }
    const r = {
      du_lieu_nhay_cam: sensitive(text),
      cat_chu_khong_tooltip: catChu.length ? catChu.length + ' chỗ: ' + catChu.slice(0, 2).map(e => cut(txt(e), 40)).join(' | ') : '',
      chuoi_dai_khong_ngat: dai.length ? dai.length + ' chỗ: ' + [...new Set(dai.map(x => x.s))].slice(0, 2).join(' | ') : '',
      ma_enum_lo: [...new Set(enumEls.map(e => e.textContent.trim()))].slice(0, 5).join(', '),
      dinh_dang_ngay_tron: ngay.length > 1 ? ngay.join(' + ') : '',
      dinh_dang_so_tron: soCham && soPhay ? 'có cả 1.000 và 1,000' : '',
      tieu_de_lech_menu: lechMenu,
      tieu_de_man: laMenu ? ((() => { const h = [...main.querySelectorAll('h1')].find(vis) || [...main.querySelectorAll('h2')].find(vis); return h ? cut(txt(h), 80) : '—'; })()) : '',   // [11b] không phải phép kiểm: để biết màn mục menu đã so được tiêu đề chưa
      // [11b] KHUNG-CHUNG.THOI_DIEM: «dạng dd/mm/yyyy hh:mm; không có chuỗi ISO thô»
      gio_khong_chuan: (() => { const m = text.match(/\b\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?/) || text.match(/\b\d{1,2}:\d{2}(?::\d{2})?\s?(?:AM|PM)(?![\p{L}\d])/iu); return m ? (/T\d/.test(m[0]) ? 'chuỗi ISO thô' : 'giờ kiểu AM/PM') + ' «' + m[0].slice(0, 25) + '»' : ''; })(),
      nut_chinh_nhieu: nutChinh > (chuanDS.nutChinhToiDa || 1) ? nutChinh + ' nút nền màu đậm' : '',
    };
    const tp = { tieu_de_bi_cat: titleEls.map(kyHieu), cat_chu_khong_tooltip: catChu.map(kyHieu), chuoi_dai_khong_ngat: dai.map(x => kyHieu(x.e)), ma_enum_lo: enumEls.map(kyHieu) };
    return { r, tp };
  }

  /* ================================================================
   * KIỂM KÊ TRƯỜNG — quét đủ mọi trường trên giao diện
   *   - ô nhập gốc (input/select/textarea) VÀ ô tuỳ biến (Ant, Element, MUI, PrimeNG, Vuetify, react-select…)
   *   - đi xuyên Shadow DOM mở và iframe cùng nguồn
   *   - mở mục thu gọn / "Xem thêm" / "Tìm kiếm nâng cao"
   *   - mở form Thêm mới / Sửa (chỉ đọc, lệnh ghi vẫn bị chặn) và từng tab trong form, hồ sơ
   *   - mở ô chọn tuỳ biến để đọc danh sách lựa chọn (kể cả danh sách cuộn ảo)
   *   - ghi cột bảng và trường hiển thị dạng "Nhãn: giá trị"
   * ================================================================ */
  const TRUONG = (trangThaiTiep && trangThaiTiep.truong) || [];
  const DA_GHI_TRUONG = new Set(TRUONG.map(f => f.khoa));
  const FIELD_SEL = [
    'input:not([type=hidden]):not([type=button]):not([type=submit]):not([type=reset]):not([type=image])', 'select', 'textarea',
    '[contenteditable=""]', '[contenteditable=true]',
    '[role=combobox]', '[role=textbox]', '[role=spinbutton]', '[role=switch]', '[role=slider]', '[role=radiogroup]',
    '.ant-select', '.ant-picker', '.ant-cascader', '.ant-input-number', '.ant-radio-group', '.ant-checkbox-group', '.ant-upload', '.ant-tree-select',
    '.el-select', '.el-date-editor', '.el-cascader', '.el-input-number', '.el-radio-group', '.el-checkbox-group', '.el-upload',
    '.MuiSelect-root', '.MuiAutocomplete-root', '.v-select', '.v-autocomplete',
    '[class*=select__control]', '.ng-select', '.p-dropdown', '.p-multiselect', '.p-calendar', '.choices', '.select2-container', '.flatpickr-input',
  ].join(',');
  const OPT_SEL = '[role=option],.ant-select-item-option,.ant-cascader-menu-item,.el-select-dropdown__item,.el-cascader-node,.MuiAutocomplete-option,.MuiMenuItem-root,.p-dropdown-item,.p-multiselect-item,[class*=select__option],.ng-option,.select2-results__option,.choices__item--choice';
  const POPUP_SEL = '.ant-select-dropdown,.ant-cascader-dropdown,.ant-picker-dropdown,.el-select-dropdown,.el-popper,.MuiAutocomplete-popper,.MuiPopover-root,.p-dropdown-panel,.p-multiselect-panel,[class*=select__menu],.ng-dropdown-panel,.select2-dropdown,[role=listbox]';
  const FORM_ITEM = '.ant-form-item,.el-form-item,.MuiFormControl-root,.form-group,.form-item,.v-input,.p-field,[class*=form-item],[class*=FormItem],[class*=form-group],[class*=FormGroup],[class*=form-field],[class*=FormField],[class*=field-row]';
  const TAB_SEL = '[role=tab],.ant-tabs-tab,.el-tabs__item,.MuiTab-root,.nav-tabs .nav-link,.p-tabview-nav li,.v-tab';
  const MO_RONG_CHU = /^(xem thêm|mở rộng|hiện thêm|hiển thị thêm|thông tin thêm|xem đầy đủ|chi tiết hơn|tìm kiếm nâng cao|lọc nâng cao|nâng cao|bộ lọc nâng cao|hiện bộ lọc|mở bộ lọc|bộ lọc)$/i;
  const CAM_FORM = W('xoá|xóa|ký|trình ký|trình|gửi|lưu|duyệt|phê duyệt|xuất|tải về|tải xuống|in|nhập|import|export|download|đăng xuất|từ chối|trả lại|rút về|nộp|đồng ý|xác nhận|hoàn thành|kết thúc|đóng hồ sơ|khoá|mở khoá|khôi phục|đặt lại|chuyển|giao việc|reset|delete|remove|save|submit|approve|sign');
  const HUY = /^(hủy|huỷ|hủy bỏ|huỷ bỏ|đóng|quay lại|trở lại|thoát|cancel|close|back|×|✕)$/i;
  const chuNut = e => (txt(e) || e.getAttribute('title') || e.getAttribute('aria-label') || '').trim();
  // nút chỉ có biểu tượng (✎, +) thì xét cả title / aria-label / tooltip
  const khopNut = (e, re) => [txt(e), e.getAttribute('title'), e.getAttribute('aria-label'), e.getAttribute('data-original-title'), e.getAttribute('data-tooltip')]
    .some(x => x && x.trim().length < 60 && (re.test(x.trim()) || re.test(canon(x.trim()))));
  const tenNut = e => { for (const x of [txt(e), e.getAttribute('title'), e.getAttribute('aria-label')]) if (x && /\p{L}/u.test(x)) return x.trim(); return chuNut(e); };
  const trongMenu = e => { const s = menuEl(); return !!(s && s.contains(e)); };

  // querySelectorAll xuyên Shadow DOM mở và iframe cùng nguồn
  function deepAll(root, sel) {
    const out = [];
    const visit = r => {
      r.querySelectorAll(sel).forEach(e => out.push(e));
      r.querySelectorAll('*').forEach(e => {
        if (e.shadowRoot) visit(e.shadowRoot);
        if (e.tagName === 'IFRAME') { try { const d = e.contentDocument; if (d && d.body) visit(d.body); } catch (x) {} }
      });
    };
    visit(root); return out;
  }
  const innerInput = e => e.matches('input,select,textarea') ? e : e.querySelector('input:not([type=hidden]),select,textarea');
  const visField = (e, i) => vis(e) || (i && (i.type === 'checkbox' || i.type === 'radio') && vis(i.closest('label') || i.parentElement));

  function kieuOf(e, i) {
    const c = cls(e), r = e.getAttribute('role') || '', t = (i && i.type) || '';
    if (/radio-group/i.test(c) || r === 'radiogroup' || t === 'radio') return 'chọn một (radio)';
    if (/checkbox-group/i.test(c)) return 'đánh dấu nhiều';
    if (t === 'checkbox' || r === 'switch' || /switch/i.test(c)) return 'đánh dấu';
    if (/upload/i.test(c) || t === 'file') return 'tệp đính kèm';
    if (/picker|date-editor|calendar|flatpickr/i.test(c) || /^(date|time|datetime-local|month|week)$/.test(t)) return 'ngày/giờ';
    if (/cascader|tree-select/i.test(c)) return 'chọn nhiều cấp';
    if (e.tagName === 'SELECT' || (i && i.tagName === 'SELECT')) return (i || e).multiple ? 'chọn nhiều' : 'chọn';
    if (/select|autocomplete|dropdown|multiselect|choices|select2|ng-select/i.test(c) || r === 'combobox' || r === 'listbox')
      return /multiple|multi|tags/i.test(c) || e.getAttribute('aria-multiselectable') === 'true' ? 'chọn nhiều' : 'chọn';
    if (/number|spin/i.test(c) || t === 'number' || r === 'spinbutton') return 'số';
    if (e.tagName === 'TEXTAREA' || (i && i.tagName === 'TEXTAREA')) return 'văn bản dài';
    if (e.isContentEditable) return 'soạn thảo';
    if (r === 'slider') return 'thanh trượt';
    return t && t !== 'text' && t !== 'search' ? t : 'chữ';
  }

  // Nhãn của trường + nguồn lấy nhãn + có dấu * không
  let cont0 = null;   // vùng đang quét, để nhanTruong không leo ra ngoài
  function nhanTruong(e, i) {
    i = i || e;
    const by = i.getAttribute('aria-labelledby') || e.getAttribute('aria-labelledby');
    const byT = by ? by.split(/\s+/).map(x => document.getElementById(x)).filter(Boolean).map(txt).join(' ') : '';
    const lf = i.id && document.querySelector('label[for="' + CSS.escape(i.id) + '"]');
    const fi = e.closest(FORM_ITEM);
    const fiLab = fi && [...fi.querySelectorAll('label,.ant-form-item-label,.el-form-item__label,.MuiFormLabel-root,legend,[class*=label],[class*=Label]')]
      .find(x => txt(x) && !x.contains(e) && !e.contains(x));
    const aria = i.getAttribute('aria-label') || e.getAttribute('aria-label') || '';
    const cl = e.closest('label');
    // chữ đứng ngay trước ô; chỉ leo lên khung bọc khi khung đó chỉ chứa riêng ô này (tránh lấy nhầm tiêu đề trang, menu)
    let prev = '';
    for (let p = e, k = 0; p && k < 3 && !prev; k++, p = p.parentElement) {
      if (k > 0 && p.querySelectorAll('input:not([type=hidden]),select,textarea').length > 1) break;
      if (k > 0 && p === cont0) break;
      const s = p.previousElementSibling;
      if (s && txt(s) && txt(s).length < 50 && !s.matches('h1,h2,h3,nav,aside,header,' + FIELD_SEL) && !s.querySelector('input,select,textarea,button,a')) prev = txt(s);
    }
    const ph = i.placeholder || e.getAttribute('placeholder') || (e.querySelector('[class*=placeholder]') ? txt(e.querySelector('[class*=placeholder]')) : '');
    let t = '', nguon = '';
    if (byT) { t = byT; nguon = 'aria-labelledby'; }
    else if (lf && txt(lf)) { t = txt(lf); nguon = 'label for'; }
    else if (fiLab) { t = txt(fiLab); nguon = 'nhãn nhóm trường'; }
    else if (aria) { t = aria; nguon = 'aria-label'; }
    else if (cl && txt(cl)) { t = txt(cl); nguon = 'label bọc'; }
    else if (prev) { t = prev; nguon = 'chữ đứng trước'; }
    else if (ph) { t = ph; nguon = 'chỉ placeholder'; }
    else if (i.name) { t = i.name; nguon = 'chỉ name'; }
    const sao = /\*/.test(t) || !!(fi && fi.querySelector('.ant-form-item-required,.el-form-item.is-required,[class*=required],.required,.text-danger'))
      || /is-required|required/i.test(fi ? cls(fi) : '');
    // [12] app ghi thêm «· không bắt buộc» sau nhãn ô tuỳ chọn (libs/ui-lens/action-dialog.jsx): bỏ, để nhãn so được với TC / đặc tả
    t = t.replace(/\*/g, ' ').replace(/\s*·\s*không bắt buộc\s*$/i, '').replace(/[:：]\s*$/, '').replace(/\s+/g, ' ').trim().slice(0, 60);
    return { t, nguon, sao, ph: ph.slice(0, 40) };
  }

  // Mở ô chọn tuỳ biến, đọc lựa chọn (cuộn danh sách ảo), rồi đóng — không chọn gì
  async function docLuaChon(e, i) {
    const trig = e.querySelector('.ant-select-selector,[class*=select__control],.el-select__wrapper,.el-input__wrapper,.p-dropdown-trigger,.p-multiselect-trigger,.select2-selection,.ng-select-container') || i || e;
    const popupHien = () => [...document.querySelectorAll(POPUP_SEL)].some(p => vis(p) && !trongMenu(p));
    const layDs = () => [...document.querySelectorAll(OPT_SEL)].filter(o => vis(o) && !trongMenu(o) && !o.closest('#' + PANEL)).map(txt).filter(Boolean);
    // đóng ô đang mở dở (nếu có) để không lẫn lựa chọn
    if (popupHien()) { document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); await sleep(150); }
    trig.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await sleep(150);
    if (!popupHien()) { trig.dispatchEvent(new MouseEvent('mouseup', { bubbles: true })); trig.click(); }
    await settle(0);
    if (!popupHien()) return null;      // không mở được
    let ds = layDs();
    // danh sách cuộn ảo: cuộn để nạp thêm
    const o1 = [...document.querySelectorAll(OPT_SEL)].find(vis);
    let sc = o1 && o1.parentElement;
    while (sc && sc !== document.body && !(sc.scrollHeight > sc.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
    if (sc && sc !== document.body && sc !== document.documentElement) {
      for (let k = 0; k < 15 && ds.length < C.maxLuaChon; k++) {
        const cu = new Set(ds); sc.scrollTop += Math.max(sc.clientHeight - 10, 50); await sleep(160);
        let moi = 0; for (const x of layDs()) if (!cu.has(x)) { ds.push(x); cu.add(x); moi++; }   // sau khi cuộn chỉ thêm mục mới
        if (!moi) break;
      }
    }
    // đóng: rời ô + bấm ra ngoài. Không gửi Esc vào trong hộp thoại để khỏi đóng luôn form
    if (i && i.blur) i.blur();
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await sleep(150);
    if (popupHien()) {
      const p = [...document.querySelectorAll(POPUP_SEL)].filter(vis).pop();
      if (p) p.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
      await sleep(150);
    }
    return ds;   // giữ nguyên mục trùng để báo "lựa chọn trùng"
  }

  /* ---------- [1.4] bước 17d: ô chọn tuỳ biến (div / combobox) — vai trò, trạng thái, bàn phím ----------
   * Chỉ chạy với ô vừa mở được bằng chuột (docLuaChon trả danh sách). Không chọn gì. Căn cứ WCAG 2.2: 4.1.2 (tên, vai trò, giá trị), 2.1.1 (bàn phím);
   * Esc đóng danh sách là cách làm của ARIA APG (không phải tiêu chí WCAG) → chỉ ghi nhận. Phím giả lập không kích hoạt hành vi mặc định của trình
   * duyệt, nên «không mở được bằng phím» là CHƯA KIỂM (cần thử tay), không kết luận lệch. Trong hộp thoại không gửi Esc (có thể đóng cả form). */
  async function kiemChonTuyBien(e, i, man, vung, nhan) {
    const khoa = [man, vung, nhan].map(norm).join('|'); if (CT_DA.has(khoa)) return; CT_DA.add(khoa);
    const trig = e.querySelector('.ant-select-selector,[class*=select__control],.el-select__wrapper,.el-input__wrapper,.p-dropdown-trigger,.p-multiselect-trigger,.select2-selection,.ng-select-container') || i || e;
    const popupHien = () => [...document.querySelectorAll(POPUP_SEL)].some(p => vis(p) && !trongMenu(p) && !p.closest('#' + PANEL));
    const dong = async () => { try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (x) {} document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); await sleep(150); };
    const moChuot = async () => { trig.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); await sleep(150); if (!popupHien()) { trig.dispatchEvent(new MouseEvent('mouseup', { bubbles: true })); trig.click(); } await settle(0); return popupHien(); };
    const ghi = (kq, ca, qs, cc) => B17.ct.push({ kq, man, vung, o: nhan || '(ô không nhãn)', ca, quan_sat: qs, can_cu: cc });
    const vaiEl = [e, ...e.querySelectorAll('[role=combobox],[aria-haspopup],[role=button],[role=listbox]')].find(x => /^(combobox|listbox)$/.test(x.getAttribute('role') || '') || (x.getAttribute('aria-haspopup') && x.getAttribute('aria-haspopup') !== 'false')) || null;
    const banPhim = (i && i.matches && i.matches('input,select,textarea,button')) ? i : (vaiEl || trig);
    const nhanPhim = x => x.matches('input,select,textarea,button,a[href],summary') ? !x.disabled : x.tabIndex >= 0 || (x.getAttribute('tabindex') != null && +x.getAttribute('tabindex') >= 0);
    // (1) vai trò
    if (!vaiEl) ghi('LỆCH', 'VAI_TRO', 'ô chọn tuỳ biến không khai role="combobox" / aria-haspopup: trình đọc màn hình không biết đây là ô chọn', 'WCAG 2.2 — 4.1.2 Tên, vai trò, giá trị');
    else ghi('ĐẠT', 'VAI_TRO', 'có ' + (vaiEl.getAttribute('role') ? 'role="' + vaiEl.getAttribute('role') + '"' : 'aria-haspopup="' + vaiEl.getAttribute('aria-haspopup') + '"'), 'WCAG 2.2 — 4.1.2 Tên, vai trò, giá trị');
    // (2) đưa con trỏ bàn phím tới được
    const toi = [banPhim, ...e.querySelectorAll('input,button,[tabindex]')].some(x => x && nhanPhim(x));
    ghi(toi ? 'ĐẠT' : 'LỆCH', 'TOI_BANG_PHIM', toi ? 'có phần tử nhận phím (Tab tới được)' : 'không có phần tử nào nhận phím (không tabindex, không phải ô nhập / nút): người dùng bàn phím không tới được ô', 'WCAG 2.2 — 2.1.1 Bàn phím');
    // (3) trạng thái mở / đóng (aria-expanded) + vai trò của lựa chọn
    await dong();
    const exEl = [vaiEl, e, ...e.querySelectorAll('[aria-expanded]')].find(x => x && x.hasAttribute('aria-expanded'));
    const ex0 = exEl ? exEl.getAttribute('aria-expanded') : null;
    const mo = await moChuot();
    if (!mo) { ghi('CHƯA KIỂM', 'TRANG_THAI', 'mở lại bằng chuột không được, bỏ các phép sau', ''); await dong(); return; }
    const ex1 = exEl ? exEl.getAttribute('aria-expanded') : null;
    if (!exEl) ghi(vaiEl && vaiEl.getAttribute('role') === 'combobox' ? 'LỆCH' : 'GHI NHẬN', 'TRANG_THAI', 'không có aria-expanded: trình đọc màn hình không biết danh sách đang mở hay đóng', 'WCAG 2.2 — 4.1.2' + (vaiEl && vaiEl.getAttribute('role') === 'combobox' ? ' (role combobox bắt buộc aria-expanded)' : ''));
    else ghi(ex0 !== 'true' && ex1 === 'true' ? 'ĐẠT' : 'LỆCH', 'TRANG_THAI', 'aria-expanded khi đóng «' + ex0 + '», khi mở «' + ex1 + '»', 'WCAG 2.2 — 4.1.2 Tên, vai trò, giá trị');
    const pop = [...document.querySelectorAll(POPUP_SEL)].filter(p => vis(p) && !trongMenu(p)).pop();
    const ops = [...document.querySelectorAll(OPT_SEL)].filter(o => vis(o) && !trongMenu(o) && !o.closest('#' + PANEL));
    if (ops.length) { const thieu = ops.filter(o => o.getAttribute('role') !== 'option').length, laLB = pop && pop.getAttribute('role') === 'listbox';
      ghi(!thieu ? 'ĐẠT' : laLB ? 'LỆCH' : 'GHI NHẬN', 'VAI_LUA_CHON', !thieu ? ops.length + ' lựa chọn đều có role="option"' : thieu + '/' + ops.length + ' lựa chọn không có role="option"' + (laLB ? ' trong khung role="listbox"' : ''), 'WCAG 2.2 — 4.1.2'); }
    // (4) Esc đóng danh sách (ngoài hộp thoại)
    if (!inDialog(e)) {
      const dich = document.activeElement && document.activeElement !== document.body ? document.activeElement : banPhim;
      dich.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true })); await sleep(150);
      if (popupHien() && pop) { pop.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true })); await sleep(150); }
      ghi(popupHien() ? 'GHI NHẬN' : 'ĐẠT', 'ESC_DONG', popupHien() ? 'bấm Esc danh sách vẫn mở' : 'Esc đóng danh sách', 'ARIA APG — mẫu combobox (cách làm khuyến nghị, không phải tiêu chí WCAG)');
    }
    await dong();
    // (5) mở bằng phím (ArrowDown, rồi Space) khi con trỏ đang ở ô
    if (toi) {
      try { banPhim.focus(); } catch (x) {}
      for (const [key, code] of [['ArrowDown', 'ArrowDown'], [' ', 'Space']]) { if (popupHien()) break; (document.activeElement || banPhim).dispatchEvent(new KeyboardEvent('keydown', { key, code, bubbles: true })); await sleep(200); }
      ghi(popupHien() ? 'ĐẠT' : 'CHƯA KIỂM', 'MO_BANG_PHIM', popupHien() ? 'mở được bằng phím mũi tên xuống / Space' : 'phím giả lập không mở được danh sách — phím giả lập không kích hoạt hành vi mặc định của trình duyệt, cần thử tay', 'WCAG 2.2 — 2.1.1 Bàn phím');
      await dong();
    }
  }

  // Ghi một trường; trùng với lần quét trước thì bỏ, trùng trong cùng lần quét thì giữ (để bắt nhãn trùng)
  function ghiTruong(f, local) {
    // khoá theo đúng màn (cả đường tab), không theo nhóm menu — tránh gộp nhầm trường cùng tên ở màn khác
    f.khoa = [f.man, f.vung, f.nhan || ('#' + (f.ten_ma || TRUONG.length)), f.loai].map(norm).join('|');
    if (DA_GHI_TRUONG.has(f.khoa) && !local.has(f.khoa)) return false;
    local.add(f.khoa); DA_GHI_TRUONG.add(f.khoa); TRUONG.push(f); return true;
  }
  let GOC = '';      // mục menu đang kiểm (đủ cả tên nhóm, vd "QUÂN LỰC › Chiến sĩ")
  let SO_CHON_COT = 0;   // số ô đánh dấu thuộc bảng "chọn cột hiển thị" — không tính là trường
  const mkTruong = (man, vung, o) => Object.assign({ goc: GOC || man.split(' › ')[0], man, vung, nhan: '', nguon_nhan: '', loai: '', bat_buoc: '', gia_tri: '', so_lua_chon: '', lua_chon: '', ten_ma: '', loi: '', ghi_chu: '' }, o);

  // Ô nhập / ô chọn
  async function quetTruong(cont, man, vungGoc) {
    const laMain = cont === mainEl();
    cont0 = cont;
    let ds = deepAll(cont, FIELD_SEL).filter(e => !(laMain && inDialog(e)) && !trongMenu(e) && !e.closest(POPUP_SEL) && !e.closest('#' + PANEL)
      && !e.closest('thead,[role=columnheader]')                                                       // ô chọn tất cả ở tiêu đề bảng
      && !(e.matches('input[type=checkbox],input[type=radio],.ant-checkbox,[role=checkbox]') && e.closest('tbody,[role=row]')));   // ô chọn dòng
    const S = new Set(ds);
    ds = ds.filter(e => { for (let p = e.parentElement, k = 0; p && k < 6; p = p.parentElement, k++) if (S.has(p)) return false; return true; });  // bỏ ô con nằm trong ô bọc
    const daRadio = new Set(), local = new Set(), cuaVung = {};
    let moChon = 0;
    // Nhận ra bảng "chọn cột hiển thị": nhóm ≥3 ô đánh dấu mà phần lớn nhãn trùng tiêu đề cột bảng
    const tieuDe = new Set([...document.querySelectorAll('thead th,[role=columnheader]')].map(x => norm(x.textContent || '')).filter(Boolean));
    const laChonCot = new Set(), hop = new Map();
    for (const e of ds) {
      const i = innerInput(e) || e; if (i.type !== 'checkbox' && e.getAttribute('role') !== 'checkbox') continue;
      let p = e.parentElement; for (let k = 0; p && k < 6; k++, p = p.parentElement) if (p.querySelectorAll('input[type=checkbox],[role=checkbox]').length >= 3) break;
      if (p) { if (!hop.has(p)) hop.set(p, []); hop.get(p).push(e); }
    }
    for (const arr of hop.values()) {
      const khop = arr.filter(e => { const t = norm(nhanTruong(e, innerInput(e) || e).t); return tieuDe.has(t) || /trong o trang nay|cot hien thi|an cot|hien cot/.test(t); }).length;
      // dấu hiệu thứ hai của bảng chọn cột: gần như tất cả đã đánh dấu và có ô bị khoá (cột bắt buộc hiện)
      const ii = arr.map(e => innerInput(e) || e);
      const daChon = ii.filter(i => i.checked || i.getAttribute('aria-checked') === 'true').length;
      const coKhoa = ii.some(i => i.disabled || i.getAttribute('aria-disabled') === 'true');
      if (arr.length >= 3 && (khop >= arr.length * 0.5 || (coKhoa && daChon >= arr.length * 0.8))) arr.forEach(e => laChonCot.add(e));
    }
    for (const e of ds) {
      await kiemCo();
      if (laChonCot.has(e)) { SO_CHON_COT++; continue; }
      const i = innerInput(e) || e;
      if (!visField(e, i)) continue;
      if (i.type === 'radio' && i.name) { if (daRadio.has(i.name)) continue; daRadio.add(i.name); }
      const kieu = kieuOf(e, i), nh = nhanTruong(e, i);
      const tuDong = e.closest('[class*=filter],[class*=Filter],[class*=search-bar],[class*=SearchBar],[class*=toolbar],[class*=Toolbar],[role=search]') ? 'bộ lọc' : e.closest('form') ? 'form trên màn' : 'màn';
      const vung = laMain ? (vungGoc ? vungGoc + ' · ' : '') + tuDong : (vungGoc || 'hộp thoại');
      const batBuoc = !!(i.required || i.getAttribute('aria-required') === 'true' || e.getAttribute('aria-required') === 'true');
      const khoa = !!(i.disabled || i.readOnly || e.getAttribute('aria-disabled') === 'true' || /(^|[\s-])(disabled|is-disabled)(\s|$)/i.test(cls(e)));
      let luaChon = null, khongMo = false;
      if (/chọn|đánh dấu nhiều/.test(kieu)) {
        if ((i.tagName === 'SELECT')) luaChon = [...i.options].map(o => txt(o) || o.label).filter(Boolean);
        else if (i.type === 'radio' && i.name) luaChon = [...cont.querySelectorAll('input[type=radio][name="' + CSS.escape(i.name) + '"]')].map(r => txt(r.closest('label') || r.parentElement)).filter(Boolean);
        else if (/radio-group|checkbox-group/i.test(cls(e)) || e.getAttribute('role') === 'radiogroup') luaChon = [...e.querySelectorAll('label,[role=radio]')].map(txt).filter(Boolean);
        else if (i.list) luaChon = [...i.list.options].map(o => o.value);
        else if (C.moDropdownTuyBien && !khoa && moChon < C.maxMoChon) { moChon++; try { luaChon = await docLuaChon(e, i); if (luaChon === null) khongMo = true; else await kiemChonTuyBien(e, i, man, vung, nh.t); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; } }   // [1.4] 17d
      }
      let gt = '';
      if (i.type === 'password') gt = '(ẩn)';
      else if (i.type === 'checkbox' || i.type === 'radio') gt = i.checked ? 'đã chọn' : '';
      else if (e !== i) { const s = e.querySelector('.ant-select-selection-item,[class*=singleValue],[class*=single-value],.el-select__selected-item,.p-dropdown-label,.select2-selection__rendered,.ant-select-selection-overflow'); gt = s ? txt(s) : (i.value || ''); }
      // ô chọn gốc: ghi CHỮ của lựa chọn đang chọn (người dùng thấy), kèm mã giá trị để đối chiếu
      else if (i.tagName === 'SELECT') { const o = i.options[i.selectedIndex]; gt = o ? (txt(o) || o.label) + (o.value && o.value !== (txt(o) || o.label) ? ' [mã: ' + o.value + ']' : '') : ''; }
      else gt = i.value || (e.isContentEditable ? txt(e) : '');
      gt = String(gt).slice(0, 60);
      const loi = [], ghiChu = [];
      if (!nh.t) loi.push('không có nhãn, không có placeholder');
      else if (/^chỉ /.test(nh.nguon)) loi.push('thiếu nhãn (' + nh.nguon + ')');
      if (luaChon) {
        if (!luaChon.length) loi.push('ô chọn không có lựa chọn nào' + (khoa ? '' : ' (có thể phụ thuộc ô khác)'));
        const dup = luaChon.filter((x, k) => luaChon.indexOf(x) !== k);
        if (dup.length) loi.push('lựa chọn trùng: ' + [...new Set(dup)].slice(0, 3).join(', '));
      }
      // bỏ phần "[mã: …]" do công cụ tự thêm, chỉ kiểm chữ người dùng thực sự thấy
      const la = strange([nh.t, gt.replace(/\s*\[mã: [^\]]*\]?$/, ''), ...(luaChon || [])].join(' \n ')); if (la) loi.push('chữ lạ: ' + la);
      if (khongMo) ghiChu.push('không mở được danh sách lựa chọn');
      if (nh.sao && !batBuoc) ghiChu.push('có dấu * nhưng mã không khai bắt buộc — cần thử máy chủ có chặn không');
      if (batBuoc && !nh.sao) ghiChu.push('bắt buộc nhưng nhãn không có dấu *');
      if (khoa) ghiChu.push('đang khoá / chỉ đọc');
      if (nh.ph && nh.ph !== nh.t) ghiChu.push('placeholder: ' + nh.ph);
      const f = mkTruong(man, vung, {
        nhan: nh.t, nguon_nhan: nh.nguon, loai: kieu, bat_buoc: (batBuoc || nh.sao) ? 'Có' : '', gia_tri: gt,
        so_lua_chon: luaChon ? luaChon.length : '', lua_chon: luaChon ? luaChon.slice(0, C.maxLuaChon).join('; ').slice(0, 800) : '',
        ten_ma: (i.name || i.id || '').slice(0, 40), loi: loi.join(' | '), ghi_chu: ghiChu.join(' | '),
      });
      if (ghiTruong(f, local)) (cuaVung[vung] = cuaVung[vung] || []).push(f);
    }
    // nhãn trùng trong cùng vùng
    for (const arr of Object.values(cuaVung)) {
      const dem = {}; arr.forEach(f => { const k = norm(f.nhan); if (k) dem[k] = (dem[k] || 0) + 1; });
      arr.forEach(f => { if (f.nhan && dem[norm(f.nhan)] > 1 && !/đánh dấu/.test(f.loai)) f.loi = (f.loi ? f.loi + ' | ' : '') + 'nhãn trùng trong cùng vùng'; });
    }
  }

  // Cột bảng
  function quetCot(cont, man, vungGoc) {
    const laMain = cont === mainEl(), local = new Set();
    const ths = [...cont.querySelectorAll('thead th, [role=columnheader]')].filter(e => vis(e) && !(laMain && inDialog(e)) && !/scrollbar/i.test(cls(e)));
    ths.forEach((th, k) => {
      // lấy chữ gốc (textContent), không lấy chữ đã bị CSS đổi thành IN HOA
      const t = (th.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      const coCheck = !!th.querySelector('input[type=checkbox],[role=checkbox],.ant-checkbox,.el-checkbox');
      if (!t && (coCheck || k === 0 || k === ths.length - 1)) return;   // cột chọn dòng / cột thao tác
      const loi = [];
      if (!t) loi.push('cột không có tiêu đề');
      const la = strange(t); if (la) loi.push('chữ lạ: ' + la);
      ghiTruong(mkTruong(man, (vungGoc ? vungGoc + ' · ' : '') + 'cột bảng', { nhan: t, nguon_nhan: 'tiêu đề cột', loai: 'cột bảng', loi: loi.join(' | ') }), local);
    });
  }

  // Trường hiển thị (hồ sơ chi tiết): dt/dd, descriptions, bảng dọc th–td, "Nhãn: giá trị"
  function quetChiTiet(cont, man, vungGoc) {
    const laMain = cont === mainEl(), cap = [], daLay = new Set(), local = new Set();
    const ok = e => vis(e) && !(laMain && inDialog(e)) && !trongMenu(e) && !e.closest('thead,[role=columnheader],' + POPUP_SEL);
    const them = (l, v) => { if (!daLay.has(l)) { daLay.add(l); cap.push([l, v]); } };
    cont.querySelectorAll('dt').forEach(dt => { const dd = dt.nextElementSibling; if (ok(dt) && dd && dd.tagName === 'DD') them(dt, dd); });
    cont.querySelectorAll('.ant-descriptions-item-label,.el-descriptions__label,[class*=descriptions__label],[class*=info-label],[class*=field-label],[class*=detail-label],[class*=InfoLabel],[class*=DetailLabel],[class*=label-col]')
      .forEach(l => { const v = l.nextElementSibling; if (ok(l) && v && !v.querySelector('input,select,textarea')) them(l, v); });
    cont.querySelectorAll('tbody tr').forEach(tr => {
      const c = tr.children; if (!ok(tr)) return;
      if (c.length === 2 && c[0].tagName === 'TH' && c[1].tagName === 'TD') them(c[0], c[1]);
      if (c.length === 4 && c[0].tagName === 'TH' && c[2].tagName === 'TH') { them(c[0], c[1]); them(c[2], c[3]); }
    });
    cont.querySelectorAll('div,p,li').forEach(el => {
      if (el.children.length !== 2 || !ok(el) || el.querySelector('input,select,textarea,table')) return;
      const a = txt(el.children[0]);
      if (a.length > 1 && a.length < 45 && /[:：]\s*$/.test(a) && txt(el.children[1]).length < 200) them(el.children[0], el.children[1]);
    });
    for (const [l, v] of cap) {
      const nhan = txt(l).replace(/\*/g, '').replace(/[:：]\s*$/, '').trim().slice(0, 60); if (!nhan) continue;
      const gt = txt(v).slice(0, 80), loi = [];
      const la = strange(gt); if (la) loi.push('chữ lạ: ' + la);
      ghiTruong(mkTruong(man, (vungGoc ? vungGoc + ' · ' : '') + 'trường hiển thị', {
        nhan, nguon_nhan: 'nhãn hiển thị', loai: 'hiển thị', gia_tri: gt, loi: loi.join(' | '),
        ghi_chu: (!gt || /^[-–—]+$/.test(gt)) ? 'đang trống' : '',
      }), local);
    }
  }

  // Mở mục thu gọn, "Xem thêm", "Tìm kiếm nâng cao"… để lộ trường ẩn
  const DA_MO_RONG = new WeakSet();
  async function moRong(cont) {
    if (!C.moRongMuc || !cont) return;
    const laMain = cont === mainEl();
    for (let vong = 0; vong < 2; vong++) {
      const ds = [...cont.querySelectorAll('[aria-expanded=false],button,a,[role=button]')].filter(e => vis(e) && !DA_MO_RONG.has(e)
        && !(laMain && inDialog(e)) && !trongMenu(e)
        && !e.closest('table,[role=grid],header,nav,[role=combobox],.ant-select,.el-select,[class*=select__control],[role=menu],[role=menubar],[role=tree],.ant-tree,' + POPUP_SEL)
        && !e.matches('[role=combobox],[aria-haspopup=listbox],[aria-haspopup=menu],[aria-haspopup=true],[aria-haspopup=dialog],[role=tab]')
        && !/^\d*\s*cột|^lọc|^bộ lọc/i.test(tenNut(e))    // nút Cột (chọn cột hiển thị) bỏ qua; nút Lọc để moBoLoc xử lý
        && !SKIP.test(txt(e))
        && (e.getAttribute('aria-expanded') === 'false' || MO_RONG_CHU.test(txt(e)))
        && !(e.tagName === 'A' && e.getAttribute('href') && !/^(#|javascript:)/i.test(e.getAttribute('href'))));
      if (!ds.length) break;
      for (const e of ds.slice(0, 15)) { DA_MO_RONG.add(e); try { e.click(); } catch (x) {} await sleep(150); }
      await settle(0);
    }
  }

  async function quetVung(cont, man, vung) {
    if (!C.kiemKeTruong || !cont) return;
    await moRong(cont);
    await quetTruong(cont, man, vung);
    quetCot(cont, man, vung);
    quetChiTiet(cont, man, vung);
  }

  // Quét một vùng rồi lần lượt từng tab con bên trong (form nhiều tab, hồ sơ nhiều tab)
  async function quetCoTab(layCont, man, vung) {
    let cont = layCont(); if (!cont) return;
    await quetVung(cont, man, vung);
    const tenTab = e => txt(e).replace(/\s\d[\d.]*$/, '');
    // tab là điều hướng nên chỉ chặn chữ đăng xuất (tab "Quá trình…" không phải nút "Trình")
    const lay = c => [...c.querySelectorAll(TAB_SEL)].filter(e => vis(e) && !(c === mainEl() && inDialog(e)) && !NAV_SKIP.test(txt(e)));
    const ten = [...new Set(lay(cont).filter(e => e.getAttribute('aria-selected') !== 'true' && !/(^|\s)(active|is-active|Mui-selected|ant-tabs-tab-active|v-tab--selected)(\s|$)/.test(cls(e))).map(tenTab))]
      .filter(Boolean).slice(0, C.maxTabMoiMan);
    for (const t of ten) {
      await kiemCo();
      cont = layCont(); if (!cont) break;
      const e = lay(cont).find(x => tenTab(x) === t); if (!e) continue;
      e.click(); await settle(150);
      cont = layCont(); if (!cont) break;
      await quetVung(cont, man, (vung ? vung + ' › ' : 'tab ') + '«' + t + '»');
    }
  }

  // Đóng form / hộp thoại không lưu; xác nhận "bỏ thay đổi" nếu được hỏi; quay lại màn cũ nếu đã chuyển trang
  // Hộp hỏi "bỏ thay đổi chưa lưu?" — chỉ nhận đúng câu hỏi này, KHÔNG nhận hộp xác nhận nghiệp vụ
  // ("Xác nhận phê duyệt?", "Trả lại hồ sơ?"…) để không bao giờ bấm Đồng ý cho một hành động
  const HOI_BO_THAY_DOI = /(bỏ|hủy bỏ|huỷ bỏ)\s+(các\s+|mọi\s+)?thay đổi|chưa (được )?lưu|không lưu|rời (khỏi )?(trang|màn)|thoát (mà )?không/i;
  async function dongForm(before, mid, path) {
    const dlgGoc = topDialog();
    for (let k = 0; k < 4; k++) {
      const dlg = topDialog(); if (!dlg) break;
      if (dlg !== dlgGoc && txt(dlg).length < 300 && HOI_BO_THAY_DOI.test(txt(dlg))) {
        const ok = [...dlg.querySelectorAll('button')].filter(vis).find(b => /^(đồng ý|có|ok|rời đi|thoát|bỏ thay đổi|không lưu|yes)$/i.test(txt(b)));
        if (ok) { ok.click(); await sleep(350); continue; }
      }
      const nut = dlg.querySelector('.ant-modal-close,.ant-drawer-close,.el-dialog__headerbtn,.el-drawer__close-btn,[aria-label=Close],[aria-label=close],[aria-label="Đóng"],.btn-close,.close')
        || [...dlg.querySelectorAll('button,[role=button],a')].filter(vis).find(b => HUY.test(chuNut(b)));
      if (nut) nut.click(); else dlg.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
      await sleep(350);
      if (topDialog() === dlg) { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true })); await sleep(250); }
    }
    if (location.href !== before) {
      // mid = null: đang ở trang hồ sơ (không có mục menu để mở lại) → lùi một bước trong ứng dụng
      const ok = mid ? await restore(mid, path) : false;
      if (!ok) { try { history.back(); } catch (x) {} await settle(); }
    }
    else await settle(0);
  }

  // Bấm nút mở form, quét trường (cả các tab trong form), rồi đóng không lưu
  async function moVaQuetForm(e, mid, path, man, vung) {
    const before = location.href, dl0 = topDialog(), tenBam = tenNut(e);
    quetKhung(document); const chan0 = BLOCK.length;
    // nút đang bị khoá: ghi lại lý do (title/tooltip) — đây là thông tin quy trình (điều kiện để được làm bước này)
    if (e.disabled || e.getAttribute('aria-disabled') === 'true' || /(^|\s)(disabled|is-disabled)(\s|$)/.test(cls(e))) {
      if (laNutChuyenTrang(tenNut(e))) { skipped.push({ man, chu: tenNut(e), ly_do: 'nút chuyển trang đang khoá (đang ở trang đầu / cuối) — bình thường' }); return; }   // [1.7.1]
      const lyDo = e.getAttribute('title') || e.getAttribute('data-tooltip') || e.getAttribute('aria-description') || (e.parentElement && e.parentElement.getAttribute('title')) || '';
      ghiTruong(mkTruong(man, 'nút «' + tenNut(e) + '»', { nhan: tenNut(e), loai: 'nút đang khoá', ghi_chu: lyDo ? 'lý do hiện trên nút: ' + lyDo : 'không ghi lý do vì sao bị khoá' }), new Set());
      skipped.push({ man, chu: tenNut(e), ly_do: 'nút đang khoá' + (lyDo ? ' — ' + lyDo : ' — không ghi lý do') });
      return;
    }
    if (DUNG_BAM) { skipped.push({ man, chu: tenNut(e), ly_do: 'không bấm: ứng dụng có yêu cầu mạng đi vòng bộ chặn, bản dán Console không chặn được' }); return; }
    const oTruoc = new Set(deepAll(document.body, FIELD_SEL).filter(x => visField(x, innerInput(x) || x)));
    const popTruoc = new Set([...document.querySelectorAll(POP_MO)].filter(vis));
    const duLieuTruoc = duLieuGet();   // [P004 M1] dữ liệu màn đang hiện, lấy trước khi xoá nhật ký
    resetLog(); DANG_MO_NUT = true; const ghi0 = GHI_DA_GUI.length; NUT_BAM = tenBam;
    HIENTAI = man + ' › ' + vung;
    nk('bấm nút', man + ' › ' + tenNut(e));
    try { e.click(); await settle(300); } finally { DANG_MO_NUT = false; NUT_BAM = ''; }
    // nút mở ra menu con (vd "Thêm mới ▾"): chọn mục đầu tiên không phải hành động
    if (topDialog() === dl0 && location.href === before) {
      const mn = [...document.querySelectorAll('[role=menu] [role=menuitem],[role=menuitem],.ant-dropdown-menu-item,.el-dropdown-menu__item,.MuiMenuItem-root,[class*=dropdown-item],[class*=menu-item]')]
        .filter(x => vis(x) && !CAM_FORM.test(txt(x)) && !trongMenu(x) && !x.closest('#' + PANEL) && ![...popTruoc].some(p => p.contains(x)));
      if (mn.length) { vung += ' › ' + txt(mn[0]).slice(0, 30); DANG_MO_NUT = true; NUT_BAM = tenBam + ' › ' + txt(mn[0]).slice(0, 30); try { mn[0].click(); await settle(300); } finally { DANG_MO_NUT = false; NUT_BAM = ''; } }
    }
    let dlg = topDialog(); const moTrang = location.href !== before;
    // form mở ngay trên màn (không phải hộp thoại, không đổi trang): lấy khung chung của các ô mới hiện ra
    let khungTai = null;
    if (!(dlg && dlg !== dl0) && !moTrang) {
      const moi = deepAll(document.body, FIELD_SEL).filter(x => !oTruoc.has(x) && visField(x, innerInput(x) || x) && !trongMenu(x) && !x.closest('#' + PANEL));
      if (moi.length) { let c = moi[0].parentElement; while (c && c !== document.body && !moi.every(x => c.contains(x))) c = c.parentElement; khungTai = c || mainEl(); }
    }
    if (khungTai) {
      await quetCoTab(() => khungTai.isConnected ? khungTai : null, man, vung + ' (mở tại chỗ)');
      try { await chayTC(khungTai, man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }
      try { await kiemO(khungTai, man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }
      try { kiemKhop(khungTai, man, tenBam, duLieuTruoc); } catch (x) {}   // [P004 M1]
      try { await kiemLuuMangDu(khungTai, man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }   // [P004 M3]
      try { await kiemKhoaRong(khungTai, man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }   // [P004 M4]
      try { await kiemBatBuocTrong(khungTai, man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }   // [P004 M6]
      try { await chayAxe(man + ' › ' + vung, khungTai); } catch (x) {}   // [11a]
      try { const bb = await kiemSaoTheoNut(khungTai, man, vung + ' (mở tại chỗ)', tenBam); await guiFormThat(khungTai, man, tenBam, bb); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; KO_KQ.push({ kq: 'CHƯA KIỂM', man, form: tenBam, o: '(cả form)', name: '', ca: 'GUI_LOI_CONG_CU', gia_tri: '', mong_doi: '', quan_sat: 'lỗi công cụ: ' + (x && x.message || x), can_cu: '' }); }   // [1.10.2]
      if (!khungTai.isConnected) { await settle(150); return; }
      // đóng: tìm nút Hủy/Đóng trong khung, không có thì bấm lại nút mở
      const huy = [...khungTai.querySelectorAll('button,[role=button],a')].filter(vis).find(b => HUY.test(chuNut(b)));
      if (huy) huy.click(); else if (e.isConnected) e.click();
      await settle(150);
      return;
    }
    if (!(dlg && dlg !== dl0) && !moTrang) {
      // bấm là gửi lệnh ghi ngay, không có bước xác nhận → đây là điểm cần xem về quy trình
      const guiNgay = BLOCK.length > chan0 ? BLOCK.slice(chan0, chan0 + 2).join(' | ') : '';
      const daGui = GHI_DA_GUI.slice(ghi0).filter(x => x.nut !== 'app tự gửi').slice(0, 3).map(x => x.lenh + (x.action ? ' · ' + x.action : '') + ' → ' + (x.ma || '?') + (x.phan_hoi ? ' ' + x.phan_hoi : '')).join(' | ');   // [1.8.1] ghi thật
      skipped.push({ man, chu: tenNut(e), ly_do: daGui ? 'GHI THẬT — bấm là gửi lệnh ghi ngay, không hỏi xác nhận (đã gửi: ' + daGui + ')' : guiNgay ? 'bấm là gửi lệnh ghi ngay, không hỏi xác nhận, không mở form (đã chặn: ' + guiNgay + ')' : 'bấm nhưng không thấy form mở' });
      // gán lệnh ghi bị chặn cho đúng màn đang kiểm (trước đây bị dồn sang màn kế tiếp)
      if (guiNgay) { const r0 = [...res].reverse().find(r => r.tab === man); const bl = BLOCK.splice(chan0).slice(0, 2); if (r0) { r0.chan_ghi = [r0.chan_ghi, bl.map(x => '[công cụ bấm «' + tenNut(e) + '»] ' + x).join(' | ')].filter(Boolean).join(' | '); r0.chan_ghi_noi_dung = [r0.chan_ghi_noi_dung, noiDungChan(bl)].filter(Boolean).join(' | '); } }   // [1.1] ghi rõ do công cụ bấm
      if (guiNgay) ghiTruong(mkTruong(man, 'nút «' + tenNut(e) + '»', { nhan: tenNut(e), loai: 'nút gửi ngay', loi: 'bấm là gửi lệnh ghi ngay, không có hộp xác nhận / form nhập (đã chặn: ' + guiNgay + ')' }), new Set());
      await dongForm(before, mid, path);   // trường hợp nút mở menu nhỏ hoặc đổi trang ngầm
      return;
    }
    const ae = apiErrs(), je = ERR.slice();
    if (ae.length || je.length) ghiTruong(mkTruong(man, vung, { nhan: '(lỗi khi mở form)', loai: 'form', loi: [ae[0] && 'API lỗi: ' + ae[0], je[0] && 'JS lỗi: ' + je[0].slice(0, 80)].filter(Boolean).join(' | ') }), new Set());
    const layCont = () => (dlg && dlg !== dl0 && dlg.isConnected && vis(dlg)) ? dlg : (moTrang ? mainEl() : null);
    await quetCoTab(layCont, man, vung);
    try { await chayTC(layCont(), man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }
    try { await kiemO(layCont(), man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }
    try { kiemKhop(layCont(), man, tenBam, duLieuTruoc); } catch (x) {}   // [P004 M1]
    try { await kiemLuuMangDu(layCont(), man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }   // [P004 M3]
    try { await kiemKhoaRong(layCont(), man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }   // [P004 M4]
    try { await kiemBatBuocTrong(layCont(), man, tenBam); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }   // [P004 M6]
    try { await chayAxe(man + ' › ' + vung, layCont()); } catch (x) {}   // [11a]
    try { const bb = await kiemSaoTheoNut(layCont(), man, vung, tenBam); await guiFormThat(layCont(), man, tenBam, bb); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; KO_KQ.push({ kq: 'CHƯA KIỂM', man, form: tenBam, o: '(cả form)', name: '', ca: 'GUI_LOI_CONG_CU', gia_tri: '', mong_doi: '', quan_sat: 'lỗi công cụ: ' + (x && x.message || x), can_cu: '' }); }   // [1.10.2]
    await dongForm(before, mid, path);
  }

  // Các nút mở form trên thanh công cụ của màn (không nằm trong bảng, không nằm ở menu)
  // header nằm TRONG vùng chính (thanh tiêu đề trang có nút Thêm) vẫn được xét; chỉ bỏ header chung của ứng dụng
  const ngoaiHeaderChung = e => { const h = e.closest('header'); return !h || (mainEl() !== document.body && mainEl().contains(h)); };
  // Nút có số đếm ở cuối ("Chờ duyệt 0") là tab lọc; thẻ a có đường dẫn thật là điều hướng — cả hai do phần duyệt tab lo
  const laTabHayLink = e => /\s\d[\d.]*$/.test(txt(e)) || e.matches('[role=tab],[aria-pressed],[aria-selected]')
    || (e.tagName === 'A' && e.getAttribute('href') && !/^(#|javascript:)/i.test(e.getAttribute('href')));
  // Liên kết mang tên một bước nghiệp vụ ("Phê duyệt kế hoạch huấn luyện", "Nhận công văn báo xuất ngũ"…) cũng là chỗ mở form
  const DONG_TU = /^(phê duyệt|duyệt|ghi nhận|ghi |nhất trí|xác minh|thẩm định|chọn |chỉ huy trưởng tự duyệt|tự duyệt|gửi|xác nhận|ký|trình|trả lại|chuyển|phân công|giao|ra lệnh|mở việc|mở đợt|ban hành|nhận|tiếp nhận|lập|soạn|đính|cập nhật|sửa|thêm|tạo|đề nghị|đăng ký|bổ sung|khép|kết thúc|hoàn thành|đối chiếu|bàn giao|phân phối|cấp|công nhận|quyết định|báo cáo kết quả)/iu;
  const laLinkNghiepVu = e => e.tagName === 'A' && e.getAttribute('href') && !/^(#|javascript:)/i.test(e.getAttribute('href')) && !/\s\d[\d.]*$/.test(txt(e)) && DONG_TU.test(tenNut(e)) && !duongNguyHiem(e);
  // bản 3.5: đường dẫn hành động (đoạn đường dẫn đúng bằng một từ hành động)
  const DUONG_HD = new Set(['xoa', 'delete', 'remove', 'destroy', 'ky', 'ky-so', 'sign', 'approve', 'phe-duyet', 'duyet', 'trinh', 'trinh-ky', 'submit', 'huy', 'cancel', 'reject', 'tu-choi', 'tra-lai', 'rut-ve', 'lock', 'khoa', 'logout', 'dang-xuat', 'signout', 'export', 'xuat', 'download', 'tai-ve', 'publish', 'phat-hanh']);
  const DUONG_NGUY = new Set(['xoa', 'delete', 'remove', 'destroy', 'huy', 'cancel', 'lock', 'khoa', 'logout', 'dang-xuat', 'signout', 'export', 'xuat', 'download', 'tai-ve']);
  const phanDuong = e => { const h = e.getAttribute && e.getAttribute('href'); if (!h) return []; let u; try { u = new URL(h, location.href); } catch (x) { return []; }
    return [...u.pathname.split('/'), ...u.searchParams.values()].map(x => { try { return norm(decodeURIComponent(x)).replace(/\s+/g, '-'); } catch (y) { return ''; } }); };
  function duongHanhDong(e) { return phanDuong(e).some(x => DUONG_HD.has(x)); }
  function duongNguyHiem(e) { return phanDuong(e).some(x => DUONG_NGUY.has(x)); }
  // Nút GỬI của một form đang mở trên trang (trang "Lập hồ sơ…", "Tạo tờ trình…"): không phải nút mở form → không bấm.
  // Nhận ra: nút submit / nằm trong thẻ form / hoặc mang chữ lưu-gửi-lập… mà ngay khung bao quanh có từ 2 ô nhập trở lên.
  const O_NHAP = 'input:not([type=hidden]):not([type=search]):not([type=checkbox]):not([type=radio]),select,textarea,[role=combobox],[contenteditable=true]';
  const CHU_GUI = /^(lưu|lưu dự thảo|lưu nháp|gửi|lập|tạo|ghi nhận|xác nhận|trình|phát động|tiếp nhận|cập nhật|hoàn tất|hoàn thành|đồng ý|mở đợt|mở hồ sơ|thêm)( |$)/i;
  const laNutGuiForm = e => {
    if ((e.getAttribute('type') || '').toLowerCase() === 'submit' || e.closest('form')) return true;
    if (!CHU_GUI.test(tenNut(e))) return false;
    for (let p = e.parentElement, k = 0; p && p !== document.body && k < 4; p = p.parentElement, k++) {
      // khung có bảng dữ liệu = màn danh sách (nút trên thanh công cụ cạnh ô lọc), không phải form đang nhập
      if (p.querySelector('table tbody tr, [role=grid], [role=row]')) return false;
      const n = [...p.querySelectorAll(O_NHAP)].filter(x => vis(x) && !x.closest('[class*=filter],[class*=Filter],[role=search]')).length;
      if (n >= 2) return true;
    }
    return false;
  };
  const nutForm = root => { const tabs = new Set(tabCands()); return [...root.querySelectorAll('button,a,[role=button]')].filter(e => vis(e) && !inDialog(e) && !e.closest('table,[role=grid],nav') && ngoaiHeaderChung(e) && !trongMenu(e)
    && !tabs.has(e) && !e.matches(CT_SEL) && !laNutGuiForm(e) && (!laTabHayLink(e) || (nvOk() && laLinkNghiepVu(e))) && !khopNut(e, C.boQuaNut) && !khopNut(e, NAV_SKIP)
    && (khopNut(e, C.nutMoForm) && !khopNut(e, CAM_FORM)                       // nút mở form thông thường
      || (nvOk() && /\p{L}{2,}/u.test(tenNut(e)) && tenNut(e).length < 60))); };   // nút nghiệp vụ
  const DA_MO_FORM = new Set();
  // nút có trong bảng đặc tả đã nạp: luôn mở để đọc form (không tính vào maxFormMoiMan)
  const NUT_DACTA = new Set(docDacTa().flatMap(d => (d.buoc || []).map(b => b.nut).filter(Boolean)).map(norm));
  // ---- Ca nhập ô (TC …NHAP…) của bộ TC: chạy trong form vừa mở, chỉ gõ rồi rời ô, KHÔNG bấm Lưu, trả lại giá trị cũ ----
  const TC_NHAP = new Map(), TC_KQ = (trangThaiTiep && trangThaiTiep.tcKq) || [], TC_DA = new Set((trangThaiTiep && trangThaiTiep.tcDa) || []);
  {
    for (const d of docDacTa()) {
      if (!Array.isArray(d.tc_nhap) || !d.tc_nhap.length) continue;
      const vaiTK = new Set((d.vai || []).filter(v => khopTK(TK, v.nhan_dang_nhap)).map(v => v.ma));
      if (!vaiTK.size) continue;
      const buoc = Object.fromEntries((d.buoc || []).map(b => [b.ma, b]));
      for (const c of d.tc_nhap) {
        const b = buoc[c.buoc]; if (!b || !(b.vai || []).some(v => vaiTK.has(v))) continue;
        const k = norm(b.nut || c.nut || ''); if (!TC_NHAP.has(k)) TC_NHAP.set(k, []);
        TC_NHAP.get(k).push(Object.assign({ quy_trinh: (d.dinh_danh || {}).ma_ben_b || (d.dinh_danh || {}).ma_qt, ten_buoc: b.ma + ' ' + (b.ten || '') }, c));
      }
    }
  }
  const hai = n => String(n).padStart(2, '0');
  const ngayGT = (i, d) => i.type === 'date' ? d.getFullYear() + '-' + hai(d.getMonth() + 1) + '-' + hai(d.getDate()) : hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + '/' + d.getFullYear();
  function giaTriTC(i, g) {
    const nay = new Date();
    if (g === '@hom_nay') return ngayGT(i, nay);
    if (g === '@ngay_mai') return ngayGT(i, new Date(nay.getTime() + 864e5));
    if (g === '@ngay_sai') return i.type === 'date' ? nay.getFullYear() + '-02-31' : '31/02/' + nay.getFullYear();
    const m = /^@dai:(\d+)$/.exec(g || ''); if (m) return 'a'.repeat(+m[1]);
    const cs = /^@chu_so:(\d+)$/.exec(g || ''); if (cs) return '1234567890'.repeat(Math.ceil(+cs[1] / 10)).slice(0, +cs[1]);   // [S7]
    return g == null ? '' : String(g);
  }
  // gõ giá trị như người dùng: không phát phím Enter (Enter trong form có thể là gửi)
  function datGT(i, v) {
    try { i.focus(); } catch (x) {}
    const proto = i.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    try { Object.getOwnPropertyDescriptor(proto, 'value').set.call(i, v); } catch (x) { i.value = v; }
    i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true }));
    try { i.blur(); } catch (x) {} i.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
  }
  const HOP_O = '.ant-form-item,.MuiFormControl-root,.MuiTextField-root,.el-form-item,.form-group,.v-input,.field,[class*=form-item],[class*=FormItem],[class*=form-field],[class*=FormField],[class*=form-row]';
  function docLoi(e, i) {
    const hop = i.closest(HOP_O) || (e.parentElement && e.parentElement.parentElement) || e;
    const nodes = [...hop.querySelectorAll('[class*=error],[class*=Error],[class*=invalid],[class*=explain],[class*=helper],[class*=Helper],[class*=feedback],[role=alert]')]
      .filter(x => !x.matches('input,select,textarea') && vis(x) && txt(x).trim());
    const vb = [...new Set(nodes.map(x => txt(x).trim()))].join(' | ').slice(0, 160);
    const aria = i.getAttribute('aria-invalid') === 'true' || /(^|\s)(has-error|is-invalid|Mui-error|ant-form-item-has-error|el-form-item--error|is-error|error)(\s|$)/.test(cls(hop));
    const tn = i.validity && !i.validity.valid ? ['valueMissing', 'typeMismatch', 'patternMismatch', 'tooLong', 'tooShort', 'rangeUnderflow', 'rangeOverflow', 'stepMismatch', 'badInput', 'customError'].filter(k => i.validity[k]) : [];
    return { vb, aria, tn };
  }
  async function chayTC(cont, man, nut) {
    // [10b] chữ nút khác tên bước (ngắn hơn / dài hơn): dùng ca của bước có tên gần chữ nút, chỉ khi đúng một bước khớp
    const ds = TC_NHAP.get(norm(nut || '')) || (() => { const ks = [...TC_NHAP.keys()].filter(k => ganChu(k, norm(nut || ''))); return ks.length === 1 ? TC_NHAP.get(ks[0]) : null; })(); if (!ds || !cont || !cont.isConnected) return;
    const o = deepAll(cont, FIELD_SEL).map(e => ({ e, i: innerInput(e) || e })).filter(x => visField(x.e, x.i));
    const theoNhan = new Map(); for (const x of o) { const n = String(nhanTruong(x.e, x.i).t || '').replace(/\*/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); if (n && !theoNhan.has(n)) theoNhan.set(n, x); }
    for (const c of ds) {
      if (TC_DA.has(c.ma)) continue;
      await kiemCo();
      // [12] «không thấy ô» ghi nhưng không khoá: nút cùng chữ có thể mở form của việc khác (vd «Ghi diễn biến» ở Việc của tôi); lần mở sau có ô thì chạy lại, thay dòng cũ
      const ghiKQ = (kq, dg, moKhoa) => { if (!moKhoa) TC_DA.add(c.ma); const j = TC_KQ.findIndex(k => k.ma === c.ma); if (j >= 0) TC_KQ.splice(j, 1); TC_KQ.push({ ma: c.ma, quy_trinh: c.quy_trinh, muc: c.ten_buoc, truong: c.nhan, gia_tri: c.gia_tri, mong_doi: c.mong_doi, kq, dg, nguon: c.nguon, man }); };
      const x = theoNhan.get(String(c.nhan || '').replace(/\*/g, '').replace(/\s+/g, ' ').trim().toLowerCase());
      if (!x) { ghiKQ('CHƯA KIỂM', 'không thấy ô «' + c.nhan + '» trên form (có thể ở tab khác của form)', true); continue; }
      const { e, i } = x;
      if (!/^(INPUT|TEXTAREA)$/.test(i.tagName) || /^(checkbox|radio|file|hidden|button|submit)$/i.test(i.type || '')) { ghiKQ('CHƯA KIỂM', 'ô «' + c.nhan + '» không phải ô gõ chữ (' + (i.type || i.tagName.toLowerCase()) + '): kiểm thủ công'); continue; }
      if (i.disabled || i.readOnly) { ghiKQ('CHƯA KIỂM', 'ô «' + c.nhan + '» đang khoá, không gõ được'); continue; }
      const goc = i.value, v = giaTriTC(i, c.gia_tri), l0 = docLoi(e, i);
      datGT(i, v); await settle(150);
      const sau = i.value, l1 = docLoi(e, i);
      const dau = [];
      if (v !== '' && sau === '' ) dau.push('ô không nhận giá trị gõ vào');
      else if (v !== '' && sau.length < v.length && v.startsWith(sau)) dau.push('ô cắt còn ' + sau.length + ' ký tự');
      if (l1.vb && l1.vb !== l0.vb) dau.push('báo lỗi: "' + l1.vb + '"');
      else if (l1.aria && !l0.aria) dau.push('ô được đánh dấu lỗi');
      if (l1.tn.length) dau.push('trình duyệt báo không hợp lệ (' + l1.tn.join(', ') + ')');
      const bao = dau.length > 0, lechTC = nguonDaDuyet(c.nguon) ? 'LỆCH' : 'CẢNH BÁO', hien = v === '' ? 'để trống' : '«' + (v.length > 30 ? v.slice(0, 12) + '…(' + v.length + ' ký tự)' : v) + '»';
      if (c.mong_doi === 'khong_hop_le') {
        if (bao) ghiKQ('ĐẠT', hien + ': ' + dau.join('; '));
        else if (v === '') ghiKQ(i.required ? 'ĐẠT' : 'CHƯA KIỂM', i.required ? 'ô có thuộc tính bắt buộc' : 'để trống, rời ô: không thấy báo lỗi. Ứng dụng có thể chỉ báo khi bấm Lưu; công cụ không bấm Lưu');
        else ghiKQ(lechTC, hien + ': ô nhận giá trị, rời ô không thấy báo lỗi');
      } else ghiKQ(bao ? lechTC : 'ĐẠT', hien + (bao ? ': giá trị hợp lệ nhưng ' + dau.join('; ') : ': ô nhận, không báo lỗi'));
      datGT(i, goc); await settle(80);
    }
  }
  // ---- Bước 8: kiểm ô theo khai báo giới hạn của app (du-an/<dự án>/gioi-han-o.json, sinh từ ontology của app) ----
  // Ô mang `name` trùng tên ô đã khai: (1) so thuộc tính trên ô với khai báo; (2) gõ thử đúng tối đa, quá dài, quá ngắn,
  // ký tự đặc biệt, mẫu đúng / sai, ngoài khoảng số. Chỉ gõ rồi rời ô, KHÔNG bấm Lưu, trả lại giá trị cũ.
  // Căn cứ: khai báo của app — app ghi ô nhập mang đúng con số máy chủ ép lúc ghi. Chưa có mã TC v7: báo cáo để mục riêng.
  const GH = window.__itaGioiHanO && window.__itaGioiHanO.o ? window.__itaGioiHanO : null;
  const KO_KQ = (trangThaiTiep && trangThaiTiep.koKq) || [], KO_DA = new Set((trangThaiTiep && trangThaiTiep.koDa) || []), KO_DEM = (trangThaiTiep && trangThaiTiep.koDem) || { o_da_xet: 0, o_khong_name: 0, o_khong_khai: 0 };
  const GH_KHOA = ['maxLength', 'minLength', 'minimum', 'maximum', 'multipleOf', 'pattern'];
  // [11a] kiểm trợ năng tự động: axe-core (Deque, đóng gói sẵn trong tệp dán), bộ luật WCAG 2.2 A + AA. Chỉ đọc. Mỗi màn / form một lần.
  // Không lưu đoạn HTML của phần tử (có thể chứa tên người, số giấy tờ): chỉ giữ luật, mức, mục WCAG, số chỗ, bộ chọn CSS.
  const AXE_THE = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
  const AXE_KQ = (trangThaiTiep && trangThaiTiep.axeKq) || [], AXE_DA = new Set(AXE_KQ.map(x => x.man));
  const scAxe = tags => tags.filter(t => /^wcag\d{3,4}$/.test(t)).map(t => { const s = t.slice(4); return s[0] + '.' + s[1] + '.' + s.slice(2); });
  async function chayAxe(man, vung, giu) {   // giu: [1.8] chỉ lệnh gọi từ audit() (màn) giữ tạm phần tử cho ảnh chụp
    if (!window.axe || C.kiemTroNang === false || AXE_DA.has(man)) return null;
    AXE_DA.add(man);
    const o = { man, url: location.pathname + location.search }, ta = Date.now();
    try {
      const ngu = vung && vung.isConnected ? vung : { exclude: [['#' + PANEL]] };
      const r = await window.axe.run(ngu, { runOnly: { type: 'tag', values: AXE_THE }, resultTypes: ['violations', 'incomplete'], elementRef: !!(giu && window.__itaChup), ancestry: false, xpath: false });
      const gon = ds => ds.map(v => ({ id: v.id, muc: v.impact || '', sc: scAxe(v.tags), help: v.help, so: v.nodes.length }));   // không giữ bộ chọn CSS của axe: có thể mang giá trị thuộc tính (tên người, số giấy tờ)
      o.vi_pham = gon(r.violations); o.can_xem = gon(r.incomplete).slice(0, 20);
      if (giu && window.__itaChup) PHAN_TU_AXE.set(man, r.violations.filter(v => v.impact === 'critical' || v.impact === 'serious').map(v => ({ id: v.id, help: v.help, sc: scAxe(v.tags), els: v.nodes.map(n => n.element).filter(Boolean).slice(0, 8) })));   // [1.8] chỉ nhóm làm màn lên mức cao / trung bình
    } catch (e) { o.loi = String(e && e.message || e).slice(0, 160); }
    const m = tgMuc(); m.axe_ms += Date.now() - ta; m.lan_axe++;
    AXE_KQ.push(o); return o;
  }
  const MUC_AXE = { critical: 'nghiêm trọng nhất', serious: 'nghiêm trọng', moderate: 'vừa', minor: 'nhẹ' }, THU_AXE = ['critical', 'serious', 'moderate', 'minor'];
  const tomAxe = o => !o || !o.vi_pham ? '' : o.vi_pham.slice().sort((a, b) => THU_AXE.indexOf(a.muc) - THU_AXE.indexOf(b.muc))
    .map(v => v.id + ' (' + (MUC_AXE[v.muc] || v.muc) + (v.sc.length ? ', WCAG ' + v.sc.join('/') : '') + ') ×' + v.so).join(' · ');
  const canCuO = (ten, ds) => 'khai báo app «' + ten + '»: ' + ds.map(k => GH_KHOA.filter(x => k[x] != null).map(x => x + ' ' + k[x]).join(', ')
    + ' (' + k.noi.slice(0, 2).join(', ') + (k.noi.length > 2 ? ' và ' + (k.noi.length - 2) + ' chỗ khác' : '') + ')').join(' | ') + ' · ' + GH._nguon.tep + ' @' + GH._nguon.ban;
  const hienGT = v => v === '' ? '(để trống)' : v.length > 40 ? '«' + v.slice(0, 16) + '…» (' + v.length + ' ký tự)' : '«' + v + '»';
  const lapChu = n => { const m = GH.chuoi_mau || 'a'; return m.repeat(Math.ceil(n / m.length) + 1).slice(0, n); };
  const catChu = (s, n) => { let r = s.slice(0, n); if (/[\uD800-\uDBFF]$/.test(r)) r = r.slice(0, -1); return r; };
  const leTP = m => { const s = String(m); return s.includes('e-') ? +s.split('e-')[1] : (s.split('.')[1] || '').length; };
  const soChu = (x, d) => { let s = x.toFixed(d); if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s; };
  // tên ô có nhiều khai báo: chỉ dùng khi thuộc tính trên ô khớp đúng một khai báo (khi ấy bỏ ca so thuộc tính, vì đã chọn theo nó)
  function chonKhai(ds, i) {
    if (ds.length === 1) return { k: ds[0] };
    const khop = ds.filter(k => k.kind === 'text' ? k.maxLength === (i.maxLength > 0 ? i.maxLength : undefined) && k.minLength === (i.minLength > 0 ? i.minLength : undefined)
      : String(k.minimum) === i.min && String(k.maximum) === i.max);
    return khop.length === 1 ? { k: khop[0], theoO: 'tên ô có ' + ds.length + ' khai báo, chọn khai báo khớp thuộc tính trên ô' } : { k: null };
  }
  // gõ như người dùng (qua bộ soạn thảo của trình duyệt nên maxlength, minlength có hiệu lực); không gõ được thì gán thẳng, trả false
  function goO(i, v) {
    const d = i.ownerDocument;
    let gia = false;
    try { i.focus(); if (i.type !== 'number' && d.activeElement === i) { i.select(); gia = d.execCommand(v === '' ? 'delete' : 'insertText', false, v); } } catch (x) { gia = false; }
    if (!gia) { datGT(i, v); return false; }
    try { i.blur(); } catch (x) {} i.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    return true;
  }
  async function thuO(e, i, v) {
    const l0 = docLoi(e, i), gia = goO(i, v);
    await settle(80);
    const l1 = docLoi(e, i);
    const bao = l1.vb && l1.vb !== l0.vb ? 'báo lỗi: "' + l1.vb + '"' : l1.aria && !l0.aria ? 'ô được đánh dấu lỗi' : '';
    return { sau: i.value, gia, bao, tn: l1.tn, chan: [bao, l1.tn.length ? 'trình duyệt báo không hợp lệ (' + l1.tn.join(', ') + ')' : ''].filter(Boolean).join('; ') };
  }
  // [P004 M1] Ô trong form «Sửa…» so với dữ liệu máy chủ trả về cho chính màn (các lệnh GET). Chỉ đọc, không bấm Lưu.
  // So theo tên ô (name) = tên trường; ô không mang name, hoặc không có trường cùng tên trong dữ liệu → không xét. SAI chỉ khi KHÔNG bản ghi nào có giá trị bằng giá trị trên ô.
  const duLieuGet = () => LOG.filter(l => /^GET$/i.test(l.m || 'GET') && l.j && typeof l.j === 'object').map(l => ({ u: duongCua(l.u), j: l.j }));
  function gomKhoa(ds) {   // tên trường lá → [{ v, u }]
    const kho = new Map(); let n = 0;
    const di = (x, u, sau) => {
      if (sau > 6 || n > 20000) return;
      if (Array.isArray(x)) { for (const y of x.slice(0, 200)) di(y, u, sau + 1); return; }
      if (!x || typeof x !== 'object') return;
      for (const [k, v] of Object.entries(x)) {
        if (v && typeof v === 'object') { di(v, u, sau + 1); continue; }
        n++; let a = kho.get(k); if (!a) kho.set(k, a = []); if (a.length < 500) a.push({ v, u });
      }
    };
    for (const d of ds) di(d.j, d.u, 0);
    return kho;
  }
  // quy hai bên về cùng dạng trước khi so: ngày (2026-11-20 = 20/11/2026), số (45 = 45.0 = «1.234,5»), chữ không phân biệt hoa thường / khoảng trắng
  const chuanKhop = v => {
    let s = String(v == null ? '' : v).trim(), m;
    if ((m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ].*)?$/.exec(s))) return m[1] + '-' + m[2] + '-' + m[3];
    if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s))) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    if (/^-?\d+([.,]\d+)?$/.test(s)) return String(Number(s.replace(',', '.')));
    return s.replace(/\s+/g, ' ').toLowerCase();
  };
  const hienKhop = v => { const s = String(v == null ? '' : v); return s === '' ? '(trống)' : (s.length <= 6 || /^\d{4}-\d{2}-\d{2}/.test(s)) ? '«' + s + '»' : '«' + cheMot(s) + '»'; };   // giá trị dài có thể là CCCD / điện thoại: che
  function kiemKhop(cont, man, nut, truoc) {
    if (!DU_AN.kiem_luu || !cont || !cont.isConnected || !/^(sua|chinh sua|cap nhat|dieu chinh)( |$)/.test(norm(nut))) return;
    const khoaDa = 'KHOP|' + man + '|' + nut; if (KO_DA.has(khoaDa)) return; KO_DA.add(khoaDa);
    const kho = gomKhoa([...truoc, ...duLieuGet()]);
    let khop = 0, khongThay = 0, khongName = 0, sai = 0;
    const ghi = (kq, ten, nhan, gt, qs, nguon) => KO_KQ.push({ kq, man, form: nut, o: nhan, name: ten, ca: 'KHOP_MAY_CHU', gia_tri: gt, mong_doi: 'ô hiện đúng giá trị máy chủ đang lưu', quan_sat: qs, can_cu: nguon });
    for (const e of deepAll(cont, FIELD_SEL)) {
      const i = innerInput(e) || e; if (!visField(e, i) || !/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName)) continue;
      if (/^(password|file|button|submit|reset|image)$/.test(i.type) || (i.type === 'radio' && !i.checked)) continue;
      const ten = i.getAttribute('name') || ''; if (!ten) { khongName++; continue; }
      const cand = kho.get(ten.split(/[.\[\]]+/).filter(Boolean).pop());
      if (!cand) { khongThay++; continue; }
      const tren = i.type === 'checkbox' ? [String(i.checked)] : i.tagName === 'SELECT' ? [i.value, txt(i.options[i.selectedIndex] || {})] : [i.value];
      const chuan = new Set(cand.map(c => chuanKhop(c.v)));
      if (tren.some(x => chuan.has(chuanKhop(x)))) { khop++; continue; }
      sai++;
      const dich = [...new Set(cand.map(c => hienKhop(c.v)))];
      ghi('SAI', ten, nhanTruong(e, i).t || ten, hienKhop(tren[0]), 'ô hiện ' + hienKhop(tren[0]) + ', máy chủ trả ' + dich.slice(0, 3).join(' / ') + (dich.length > 3 ? ' (+' + (dich.length - 3) + ' giá trị khác)' : ''), 'GET ' + [...new Set(cand.map(c => c.u))].slice(0, 2).join(', '));
    }
    ghi(sai ? 'GHI NHẬN' : khop ? 'ĐẠT' : 'CHƯA KIỂM', '', '(cả form)', '', khop + ' ô khớp, ' + sai + ' ô lệch, ' + khongThay + ' ô không có trường cùng tên trong dữ liệu máy chủ, ' + khongName + ' ô không mang name', 'dữ liệu máy chủ trả về cho màn (lệnh GET)');
  }
  // [P004 M2] Bấm nút Lưu của form đang mở; lệnh ghi bị lá chắn chặn nên không tới máy chủ. Dùng chung cho M3–M6.
  // Chỉ bấm khi hồ sơ bật kiem_luu và nvOk() đúng (chưa thấy lệnh đi vòng bộ chặn, chưa ngừng bấm) — cùng điều kiện với việc bấm nút nghiệp vụ.
  // Không đóng form: bên gọi (moVaQuetForm) đã có bước đóng sau cùng. Lệnh bị chặn được lấy khỏi BLOCK để không bị tính là «màn tự gửi».
  // Trả { bam, ly_do, chan: [{ lenh, noi_dung (đã che), tho (gốc, chỉ để so, không đưa vào báo cáo) }], loi: [chữ báo lỗi mới hiện], di_vong }.
  const NUT_LUU = /^(lưu|lưu lại|lưu thay đổi|cập nhật)$/i;
  const CHO_LOI = '[role=alert],[aria-live=assertive],[class*=error i],[class*=toast i],[class*=snackbar i],[class*=notification i],[class*=invalid i]';
  // nút Lưu thường nằm ở chân form, ngoài khung chứa các ô: tìm lên tối đa 3 tầng cha (tầng cha chỉ nhận «Lưu», không nhận «Cập nhật» — có thể là nút làm mới)
  const timNutLuu = cont => {
    let nut = null;
    for (let c = cont, k = 0; c && c !== document.body && k < 4 && !nut; c = c.parentElement, k++) nut = [...c.querySelectorAll('button,[role=button]')].filter(vis).find(b => (k ? /^lưu( lại| thay đổi)?$/i : NUT_LUU).test(tenNut(b)));
    return nut;
  };
  async function bamLuuThu(cont) {
    const khong = ly => ({ bam: false, ly_do: ly, chan: [], loi: [], di_vong: !!(BYPASS.length || DUNG_BAM) });
    if (!DU_AN.kiem_luu) return khong('hồ sơ không bật kiem_luu');
    if (!chanGhi) return khong('đang «Ghi thật»: bấm Lưu thử sẽ lưu thật');   // [1.10.1]
    if (!nvOk()) return khong('không an toàn để bấm: đã thấy lệnh đi vòng bộ chặn, hoặc đã ngừng bấm');
    if (!cont || !cont.isConnected) return khong('không còn form');
    const nut = timNutLuu(cont);
    if (!nut) return khong('không thấy nút Lưu');
    if (nut.disabled || nut.getAttribute('aria-disabled') === 'true') return khong('nút Lưu đang khoá');
    const b0 = BLOCK.length, truoc = new Set([...document.querySelectorAll(CHO_LOI)].filter(vis).map(txt));
    DANG_MO_NUT = true;
    try { nut.click(); await settle(300); } finally { DANG_MO_NUT = false; }
    const chan = BLOCK.splice(b0).map(l => ({ lenh: l, noi_dung: NOI_DUNG.get(l) || '', tho: NOI_DUNG_THO.get(l) || '' }));
    const loi = [...new Set([...document.querySelectorAll(CHO_LOI)].filter(vis).map(txt).filter(t => t && !truoc.has(t)))].slice(0, 5).map(t => t.slice(0, 160));
    nk('bấm Lưu thử', chan.map(c => c.lenh).join(' | ') || 'không có lệnh ghi');
    return { bam: true, ly_do: '', chan, loi, di_vong: !!(BYPASS.length || DUNG_BAM) };
  }
  if (window.__itaThu) window.__itaThu.bamLuuThu = bamLuuThu;   // chỉ để kiem/test_luu_m2.py gọi vào; trang thật không có window.__itaThu
  // [P004 M3] Lệnh lưu khớp form: đổi một ô chữ an toàn, bấm Lưu thử, đọc thân lệnh bị chặn.
  //  - ô đã đổi PHẢI có trong lệnh và đúng giá trị → không thì SAI (app làm rơi thay đổi của người dùng)
  //  - ô khác có trong lệnh mà khác giá trị trên ô → «Cần xem» (app có thể đổi đơn vị / định dạng có chủ ý)
  //  - ô không đổi mà lệnh không mang theo → KHÔNG phải lỗi (form sửa của DQTV chỉ gửi phần đã đổi: khacBiet, PlanOfWork.jsx)
  // Chỉ form «Sửa…». Không đổi ô mật khẩu, địa chỉ máy chủ, IP, cổng, chứng chỉ, số giấy tờ, điện thoại, email; ô chữ có pattern cũng bỏ (giá trị thử có thể bị từ chối).
  const CAM_O_LUU = /pass|secret|token|mat khau|khoa|key|\bip\b|cong\b|port|host|server|may chu|dia chi|url|cert|chung chi|cccd|cmnd|dinh danh|dien thoai|phone|email|mail/;
  const UU_TIEN_O_LUU = /ghi chu|note|mo ta|description|remark|comment|ly do/;
  const GIA_TRI_THU = C.__bo === 'ghi-that' ? 'Đã rà soát lại theo kế hoạch' : 'ita-kiem-tra', LUU_CUOI = new Map();   // LUU_CUOI: «LUU|màn|nút» → kết quả bấm Lưu thử gần nhất của form
  async function kiemLuuMangDu(cont, man, nut) {
    if (!DU_AN.kiem_luu || !chanGhi || !cont || !cont.isConnected || !/^(sua|chinh sua|cap nhat|dieu chinh)( |$)/.test(norm(nut))) return;
    const khoaDa = 'LUU|' + man + '|' + nut; if (KO_DA.has(khoaDa)) return; KO_DA.add(khoaDa);
    const ghi = (kq, ten, nhan, gt, qs) => KO_KQ.push({ kq, man, form: nut, o: nhan, name: ten, ca: 'LUU_MANG_DU', gia_tri: gt, mong_doi: 'lệnh lưu mang đúng giá trị ô đã đổi', quan_sat: qs, can_cu: 'nội dung lệnh ghi bị chặn khi bấm Lưu thử' });
    const dsO = deepAll(cont, FIELD_SEL).map(e => ({ e, i: innerInput(e) || e })).filter(x => visField(x.e, x.i) && /^(INPUT|TEXTAREA)$/.test(x.i.tagName));
    const ung = dsO.filter(x => (x.i.tagName === 'TEXTAREA' || (x.i.type || 'text') === 'text') && x.i.name && !x.i.disabled && !x.i.readOnly && !x.i.pattern
      && !CAM_O_LUU.test(norm(x.i.name + ' ' + nhanTruong(x.e, x.i).t)));
    const o = ung.find(x => UU_TIEN_O_LUU.test(norm(x.i.name + ' ' + nhanTruong(x.e, x.i).t))) || ung[0];
    if (!o) { ghi('CHƯA KIỂM', '', '(cả form)', '', 'không có ô chữ an toàn để đổi thử (bỏ qua ô mật khẩu, IP, cổng, địa chỉ, chứng chỉ, số giấy tờ, điện thoại, email, ô có pattern)'); return; }
    const i = o.i, ten = i.name, nhan = nhanTruong(o.e, i).t || ten, goc = i.value;
    const moi = i.maxLength > 0 ? GIA_TRI_THU.slice(0, i.maxLength) : GIA_TRI_THU;
    if (moi === goc) { ghi('CHƯA KIỂM', ten, nhan, '', 'ô đang chứa đúng giá trị thử, không phân biệt được ô đã đổi'); return; }
    datGT(i, moi); await sleep(150);
    // ảnh chụp giá trị các ô có name ngay trước khi bấm Lưu (sau bấm giao diện có thể vẽ lại)
    const anh = dsO.filter(x => x.i.name && x.i !== i && !/^(password|file|button|submit|reset|image)$/.test(x.i.type) && !(x.i.type === 'radio' && !x.i.checked))
      .map(x => ({ ten: x.i.name, nhan: nhanTruong(x.e, x.i).t || x.i.name, tren: x.i.type === 'checkbox' ? [String(x.i.checked)] : [x.i.value] }));
    let r;
    try { r = await bamLuuThu(cont); } finally { if (i.isConnected) { datGT(i, goc); await sleep(100); } }
    LUU_CUOI.set(khoaDa, r);   // [P004 M4] dùng lại kết quả này, không bấm Lưu lần hai
    if (!r.bam) { ghi('CHƯA KIỂM', ten, nhan, moi, 'không bấm được Lưu: ' + r.ly_do); return; }
    if (!r.chan.length) { ghi('CHƯA KIỂM', ten, nhan, moi, 'bấm Lưu nhưng không thấy lệnh ghi nào' + (r.loi.length ? '; màn báo: ' + r.loi.join(' / ') : '; màn không báo gì')); return; }
    let j = null, lenh = '';
    for (const c of r.chan) { try { const x = JSON.parse(c.tho); if (x && typeof x === 'object') { j = x; lenh = c.lenh; break; } } catch (x) {} }
    if (!j) { ghi('CHƯA KIỂM', ten, nhan, moi, 'thân lệnh «' + r.chan[0].lenh + '» không phải JSON, không so được'); return; }
    const kho = gomKhoa([{ u: lenh, j }]), khoaO = ten.split(/[.\[\]]+/).filter(Boolean).pop();
    const dungTen = (kho.get(khoaO) || []).some(c => c.v === moi);
    const khac = dungTen ? null : [...kho.entries()].find(([, a]) => a.some(c => c.v === moi));
    if (dungTen) ghi('ĐẠT', ten, nhan, moi, 'đổi ô thành «' + moi + '»; lệnh «' + lenh + '» mang đúng giá trị ở trường «' + khoaO + '»');
    else if (khac) ghi('ĐẠT', ten, nhan, moi, 'đổi ô thành «' + moi + '»; lệnh «' + lenh + '» mang đúng giá trị nhưng ở trường «' + khac[0] + '» (tên ô là «' + ten + '»)');
    else ghi('SAI', ten, nhan, moi, 'đổi ô thành «' + moi + '», lệnh «' + lenh + '» không mang giá trị này; trường có trong lệnh: ' + ([...kho.keys()].slice(0, 12).join(', ') || '(không có)'));
    for (const a of anh) {   // ô khác: chỉ xét ô mà lệnh có mang
      const cand = kho.get(a.ten.split(/[.\[\]]+/).filter(Boolean).pop()); if (!cand) continue;
      const chuan = new Set(cand.map(c => chuanKhop(c.v)));
      if (a.tren.some(x => chuan.has(chuanKhop(x)))) continue;
      ghi('GHI NHẬN', a.ten, a.nhan, hienKhop(a.tren[0]), 'ô hiện ' + hienKhop(a.tren[0]) + ', lệnh mang ' + [...new Set(cand.map(c => hienKhop(c.v)))].slice(0, 3).join(' / ') + ' — nếu app đổi đơn vị / định dạng có chủ ý thì bỏ qua');
    }
  }
  // [P004 M4] Lưu không xoá mất mật khẩu / khoá bí mật đang lưu: form «Sửa…» có ô mật khẩu (hoặc khoá bí mật) để TRỐNG thì lệnh lưu
  // không được mang trường đó với giá trị rỗng (lỗi hay gặp: lưu một lần là mất khoá). Dùng lại kết quả bấm Lưu của M3; chưa có thì bấm một lần, không đổi ô nào.
  const O_KHOA = /pass|secret|token|mat khau|api.?key|khoa bi mat|khoa api/;
  async function kiemKhoaRong(cont, man, nut) {
    if (!DU_AN.kiem_luu || !chanGhi || !cont || !cont.isConnected || !/^(sua|chinh sua|cap nhat|dieu chinh)( |$)/.test(norm(nut))) return;
    const khoaDa = 'KHOA|' + man + '|' + nut; if (KO_DA.has(khoaDa)) return; KO_DA.add(khoaDa);
    const ds = deepAll(cont, FIELD_SEL).map(e => ({ e, i: innerInput(e) || e })).filter(x => visField(x.e, x.i) && x.i.tagName === 'INPUT' && x.i.name
      && (x.i.type === 'password' || ((x.i.type || 'text') === 'text' && O_KHOA.test(norm(x.i.name + ' ' + nhanTruong(x.e, x.i).t)))));
    if (!ds.length) return;   // chưa gặp: dòng chung do dongKiemO() ghi
    const ghi = (kq, ten, nhan, qs) => KO_KQ.push({ kq, man, form: nut, o: nhan, name: ten, ca: 'LUU_KHONG_XOA_KHOA', gia_tri: '(trống)', mong_doi: 'ô khoá để trống thì lệnh lưu không mang trường này với giá trị rỗng', quan_sat: qs, can_cu: 'nội dung lệnh ghi bị chặn khi bấm Lưu thử' });
    const trong = ds.filter(x => x.i.value === '');   // ô đã có giá trị sẵn thì không thuộc phép này
    if (!trong.length) return;
    const k0 = 'LUU|' + man + '|' + nut;
    const r = LUU_CUOI.has(k0) ? LUU_CUOI.get(k0) : await bamLuuThu(cont);
    let j = null, lenh = '';
    if (r.bam) for (const c of r.chan) { try { const x = JSON.parse(c.tho); if (x && typeof x === 'object') { j = x; lenh = c.lenh; break; } } catch (x) {} }
    const khongSo = !r.bam ? 'không bấm được Lưu: ' + r.ly_do : !r.chan.length ? 'bấm Lưu nhưng không thấy lệnh ghi nào' + (r.loi.length ? '; màn báo: ' + r.loi.join(' / ') : '') : !j ? 'thân lệnh không phải JSON, không so được' : '';
    for (const x of trong) {
      const ten = x.i.name, nhan = nhanTruong(x.e, x.i).t || ten;
      if (khongSo) { ghi('CHƯA KIỂM', ten, nhan, khongSo); continue; }
      const cand = gomKhoa([{ u: lenh, j }]).get(ten.split(/[.\[\]]+/).filter(Boolean).pop());
      if (!cand) ghi('ĐẠT', ten, nhan, 'ô để trống; lệnh «' + lenh + '» không mang trường này (máy chủ giữ nguyên khoá đang lưu)');
      else if (cand.some(c => c.v === '' || c.v == null)) ghi('SAI', ten, nhan, 'ô để trống nhưng lệnh «' + lenh + '» gửi trường «' + ten + '» rỗng — lưu một lần là xoá mất khoá đang lưu');
      else ghi('GHI NHẬN', ten, nhan, 'ô để trống nhưng lệnh «' + lenh + '» vẫn mang giá trị cho trường «' + ten + '» (không rõ từ đâu)');
    }
  }
  // dòng của bảng «Kiểm ô»: thêm dòng «chưa gặp» cho phép chưa có form nào để áp (M4; M5 thêm tiếp)
  const dongKiemO = () => {
    const d = KO_KQ.slice(); if (!DU_AN.kiem_luu) return d;
    if (!chanGhi) {   // [1.10.1] ghi thật: nói đúng lý do, không ghi «chưa gặp form»
      d.push({ kq: 'CHƯA KIỂM', man: '(cả lần chạy)', form: '', o: '', name: '', ca: 'LUU_TAT_KHI_GHI_THAT', gia_tri: '', mong_doi: 'phép bấm Lưu thử và đổi công tắc', quan_sat: 'không chạy: đang «Ghi thật», bấm Lưu hay đổi công tắc sẽ ghi thật', can_cu: 'ô «✍ Ghi thật» đã xác nhận ở lần chạy này' });
      return d;
    }
    if (DA_GHI_TRUOC) d.push({ kq: 'CHƯA KIỂM', man: '(phần chạy trước khi dừng)', form: '', o: '', name: '', ca: 'LUU_TAT_KHI_GHI_THAT', gia_tri: '', mong_doi: 'phép bấm Lưu thử và đổi công tắc', quan_sat: 'các mục đã xong lúc đang «Ghi thật» không được bấm Lưu thử / đổi công tắc; muốn kiểm đủ thì ita.chayLaiTuDau()', can_cu: 'điểm dừng của lượt chạy' });
    const co = ca => d.some(x => x.ca === ca);
    if (!co('LUU_KHONG_XOA_KHOA')) d.push({ kq: 'CHƯA KIỂM', man: '(cả lần chạy)', form: '', o: '', name: '', ca: 'LUU_KHONG_XOA_KHOA', gia_tri: '', mong_doi: 'lệnh lưu không xoá khoá đang lưu', quan_sat: 'chưa gặp form «Sửa…» có ô mật khẩu / khoá bí mật để trống', can_cu: '' });
    if (!co('CONG_TAC_TRA_LAI')) d.push({ kq: 'CHƯA KIỂM', man: '(cả lần chạy)', form: '', o: '', name: '', ca: 'CONG_TAC_TRA_LAI', gia_tri: '', mong_doi: 'lưu không thành thì công tắc trả về giá trị cũ và báo lỗi', quan_sat: 'chưa gặp công tắc tự lưu trên màn nào', can_cu: '' });
    return d;
  };
  // [P004 M5] Công tắc / ô đánh dấu tự lưu khi đổi (ngoài form): đổi → lệnh ghi bị chặn (lưu không thành) → trong 2 giây giao diện phải trả về giá trị cũ VÀ báo lỗi.
  // Vẫn hiện giá trị mới = giao diện lệch với máy chủ → SAI. Công tắc đổi mà không có lệnh ghi nào = bộ lọc / hiển thị, không thuộc phép này (CHƯA KIỂM).
  // Chỉ nhận role=switch / ô có class switch|toggle có trạng thái; bỏ ô trong bảng, thanh điều hướng, bộ lọc, hộp thoại, form (trạng thái chỉ lưu khi bấm Lưu). Tối đa 3 công tắc mỗi màn.
  // Luôn trả công tắc về trạng thái ban đầu; lệnh bị chặn không bị tính là «màn tự gửi lệnh ghi».
  const CT_SEL = '[role=switch],input[type=checkbox][class*=switch i],input[type=checkbox][class*=toggle i],.ant-switch,[class*=switch i][aria-checked],[class*=toggle i][aria-checked]';
  const trangThaiCT = e => {
    if (e.getAttribute('aria-checked') != null) return e.getAttribute('aria-checked');
    const i = e.matches('input') ? e : e.querySelector('input[type=checkbox]');
    return i ? String(i.checked) : /(^|[\s-])(checked|is-checked|on|active)(\s|$)/.test(cls(e)) ? 'true' : 'false';
  };
  const nhanCT = e => (nhanTruong(e, innerInput(e) || e).t || e.getAttribute('aria-label') || txt(e.closest('label') || e.parentElement) || '').slice(0, 60);
  async function kiemCongTac(man) {
    if (!DU_AN.kiem_luu || !chanGhi || !nvOk()) return;
    const tim = () => deepAll(mainEl(), CT_SEL).filter(e => vis(e) && !inDialog(e) && !e.closest('table,[role=grid],[role=table],nav,[role=navigation],form,[role=search],[class*=filter i],[class*=toolbar i],#' + PANEL)
      && !(e.disabled || e.getAttribute('aria-disabled') === 'true'));
    const ghi = (kq, nhan, qs) => KO_KQ.push({ kq, man, form: '(công tắc trên màn)', o: nhan, name: '', ca: 'CONG_TAC_TRA_LAI', gia_tri: '', mong_doi: 'lưu không thành thì công tắc trả về giá trị cũ và báo lỗi', quan_sat: qs, can_cu: 'trạng thái công tắc 2 giây sau khi lệnh ghi bị chặn' });
    let dem = 0;
    for (const e0 of tim()) {
      if (dem >= 3) break;
      const nhan = nhanCT(e0) || '(không nhãn)', khoa = 'CT|' + man + '|' + nhan; if (KO_DA.has(khoa)) continue; KO_DA.add(khoa); dem++;
      await kiemCo();
      const truoc = trangThaiCT(e0), b0 = BLOCK.length, loiTruoc = new Set([...document.querySelectorAll(CHO_LOI)].filter(vis).map(txt));
      const loiMoi = () => [...document.querySelectorAll(CHO_LOI)].filter(vis).map(txt).filter(t => t && !loiTruoc.has(t));
      resetLog(); DANG_MO_NUT = true; nk('đổi công tắc', man + ' › ' + nhan);
      try { e0.click(); await settle(300); } finally { DANG_MO_NUT = false; }
      const loi = new Set(loiMoi()); await sleep(2000); loiMoi().forEach(t => loi.add(t));
      const chan = BLOCK.splice(b0);
      const e1 = e0.isConnected ? e0 : tim().find(x => nhanCT(x) === nhan) || null;   // giao diện có thể vẽ lại công tắc
      if (!e1) { ghi('CHƯA KIỂM', nhan, 'sau khi đổi, không tìm lại được công tắc để đọc trạng thái'); continue; }
      const sau = trangThaiCT(e1), baoLoi = [...loi].slice(0, 3).map(t => t.slice(0, 120)).join(' / ');
      if (!chan.length) ghi('CHƯA KIỂM', nhan, 'đổi công tắc nhưng không có lệnh ghi nào (có thể là bộ lọc / hiển thị), trạng thái ' + truoc + ' → ' + sau);
      else if (sau !== truoc) ghi('SAI', nhan, 'lệnh lưu «' + chan[0] + '» không thành (bị chặn) nhưng công tắc vẫn hiện giá trị mới sau 2 giây (' + truoc + ' → ' + sau + ') — giao diện lệch với máy chủ' + (baoLoi ? '; màn báo: ' + baoLoi : '; màn không báo lỗi'));
      else if (!baoLoi) ghi('GHI NHẬN', nhan, 'công tắc đã trả về giá trị cũ (' + truoc + ') nhưng ' + (loiTruoc.size ? 'không thấy thông báo mới; trên màn đã có sẵn «' + [...loiTruoc].filter(Boolean).slice(0, 2).join(' / ').slice(0, 120) + '» từ trước khi đổi, công cụ không biết lần đổi này có báo lại hay không' : 'màn không báo lỗi nào'));   // [1.10.1] không nói «không báo» khi thông báo cũ còn đó
      else ghi('ĐẠT', nhan, 'lệnh lưu «' + chan[0] + '» không thành; công tắc trả về giá trị cũ (' + truoc + '), màn báo: ' + baoLoi);
      // trả công tắc về như ban đầu (lệnh ghi nếu có vẫn bị chặn)
      if (e1.isConnected && trangThaiCT(e1) !== truoc) { const c1 = BLOCK.length; DANG_MO_NUT = true; try { e1.click(); await settle(300); } finally { DANG_MO_NUT = false; } BLOCK.splice(c1); }
    }
  }
  // [P004 M6] Ô bắt buộc để trống rồi bấm Lưu: màn phải báo lỗi VÀ không gửi lệnh ghi. Áp cho form «Sửa…» và form «Thêm / Tạo…».
  //  - Form có ô bắt buộc đang trống từ đầu (form thêm mới): không tách được từng ô → thử cả form một lần, không đổi gì.
  //  - Mọi ô bắt buộc đang có giá trị (form sửa): xoá trống từng ô một (tối đa 5 ô), Lưu thử, trả lại giá trị.
  //  Có lệnh ghi → SAI (giao diện để lọt dữ liệu thiếu). Không lệnh, có báo lỗi (chữ mới hiện / aria-invalid / ràng buộc của trình duyệt / nút Lưu bị khoá) → ĐẠT.
  //  Không lệnh, cũng không thấy báo lỗi → «Cần xem» (có thể báo bằng cách công cụ không đọc được, vd đổi màu viền).
  // Chỉ xoá được ô nhập chữ / số / ngày; ô chọn và ô tự vẽ không xoá trống được → ghi «Chưa thử được».
  async function kiemBatBuocTrong(cont, man, nut) {
    if (!DU_AN.kiem_luu || !chanGhi || !cont || !cont.isConnected || !/^(sua|chinh sua|cap nhat|dieu chinh|them|tao)( |$)/.test(norm(nut))) return;
    const khoaDa = 'BB|' + man + '|' + nut; if (KO_DA.has(khoaDa)) return; KO_DA.add(khoaDa);
    const ghi = (kq, ten, nhan, gt, qs) => KO_KQ.push({ kq, man, form: nut, o: nhan, name: ten, ca: 'LUU_TRONG_BAT_BUOC', gia_tri: gt, mong_doi: 'để trống ô bắt buộc rồi Lưu: màn báo lỗi và không gửi lệnh ghi', quan_sat: qs, can_cu: 'nội dung lệnh ghi bị chặn + chữ báo lỗi sau khi bấm Lưu thử' });
    const dsO = deepAll(cont, FIELD_SEL).map(e => ({ e, i: innerInput(e) || e })).filter(x => visField(x.e, x.i));
    const batBuoc = dsO.filter(x => { const nh = nhanTruong(x.e, x.i); return x.i.required || x.i.getAttribute('aria-required') === 'true' || x.e.getAttribute('aria-required') === 'true' || nh.sao; });
    if (!batBuoc.length) return;
    const xoaDuoc = batBuoc.filter(x => /^(INPUT|TEXTAREA)$/.test(x.i.tagName) && /^(text|search|tel|email|url|number|date|textarea)$/.test(x.i.type || 'text') && !x.i.disabled && !x.i.readOnly);
    if (!xoaDuoc.length) { ghi('CHƯA KIỂM', '', '(cả form)', '', batBuoc.length + ' ô bắt buộc đều là ô chọn / ô tự vẽ, công cụ không xoá trống được'); return; }
    if (!timNutLuu(cont)) { ghi('CHƯA KIỂM', '', '(cả form)', '', 'không thấy nút Lưu trong form'); return; }
    const dem = x => nhanTruong(x.e, x.i).t || x.i.name || '(không nhãn)';
    const xet = async (ten, nhan, gt, o) => {   // o: ô vừa xoá (null khi thử cả form)
      const nutLuu = timNutLuu(cont), khoaTruoc = !!(nutLuu && (nutLuu.disabled || nutLuu.getAttribute('aria-disabled') === 'true'));
      const r = await bamLuuThu(cont);
      const d = o ? docLoi(o.e, o.i) : { vb: '', aria: false, tn: [] };
      // trình duyệt chỉ hiện bong bóng báo khi nút gửi thuộc cùng <form> với ô và form không tắt kiểm (novalidate); ngoài ra ô thiếu chỉ là trạng thái ngầm, người dùng không thấy gì
      const hienTN = !!(o && nutLuu && nutLuu.type === 'submit' && nutLuu.form && nutLuu.form === o.i.form && !nutLuu.form.noValidate && !nutLuu.formNoValidate);
      const baoLoi = [r.loi.join(' / '), d.vb, d.aria && 'ô đánh dấu không hợp lệ', hienTN && d.tn.length && 'trình duyệt: ' + d.tn.join(', ')].filter(Boolean).join('; ');
      if (!r.bam) { if (/đang khoá/.test(r.ly_do) && !khoaTruoc) ghi('ĐẠT', ten, nhan, gt, 'nút Lưu bị khoá khi ô bắt buộc để trống'); else ghi('CHƯA KIỂM', ten, nhan, gt, 'không bấm được Lưu: ' + r.ly_do); return; }
      if (r.chan.length) ghi('SAI', ten, nhan, gt, 'để trống ô bắt buộc mà Lưu vẫn gửi lệnh ghi «' + r.chan[0].lenh + '»' + (baoLoi ? ' (màn có báo: ' + baoLoi + ')' : '; màn không báo lỗi') + ' — dữ liệu thiếu lọt xuống máy chủ');
      else if (baoLoi) ghi('ĐẠT', ten, nhan, gt, 'không gửi lệnh ghi; màn báo: ' + baoLoi);
      else ghi('GHI NHẬN', ten, nhan, gt, 'không gửi lệnh ghi nhưng công cụ không thấy báo lỗi nào (có thể báo bằng đổi màu viền)');
    };
    const rong0 = batBuoc.filter(x => !/^(INPUT|TEXTAREA|SELECT)$/.test(x.i.tagName) ? true : (x.i.value === '' || x.i.value == null));
    if (rong0.length) { await xet('', '(cả form)', rong0.length + ' ô bắt buộc đang trống từ đầu', null); return; }
    for (const x of xoaDuoc.slice(0, 5)) {
      const goc = x.i.value, ten = x.i.name || '', nhan = dem(x);
      datGT(x.i, ''); await sleep(150);
      try { await xet(ten, nhan, '(để trống)', x); } finally { if (x.i.isConnected) { datGT(x.i, goc); await sleep(100); } }
    }
  }
  // [1.10.2] nút gửi của form: cùng chữ với nút đã mở form (DQTV «Chuyển đơn vị»), không thì nút gửi / submit cuối cùng
  const timNutGui = (cont, tenBam) => {
    const ds = [...cont.querySelectorAll('button,[role=button],input[type=submit]')].filter(e => vis(e) && !HUY.test(chuNut(e)) && !NUT_THOI.test(tenNut(e) || e.value || ''));
    return ds.find(e => canon(tenNut(e)) === canon(tenBam)) || ds.filter(e => NUT_GUI.test(tenNut(e) || e.value || '') || e.type === 'submit').pop() || null;
  };
  const laOChu = x => /^(INPUT|TEXTAREA)$/.test(x.i.tagName) && /^(text|search|tel|email|url|number|date|datetime-local|textarea)$/.test(x.i.type || 'text') && !x.i.disabled && !x.i.readOnly;
  // [1.10.2] Ô bắt buộc theo HÀNH VI: app không khai required / aria-required mà khoá nút gửi tới khi ô có chữ (DQTV «Chuyển đơn vị» › «Lý do chuyển»),
  // nên phép «bắt buộc nhưng nhãn không có dấu *» ở quetTruong không thấy. Nút gửi đang khoá → điền mọi ô chữ trống; nút mở thì xoá từng ô một:
  // nút khoá lại → ô đó bắt buộc. Trả mọi ô về trống, không bấm gửi. Trả danh sách ô bắt buộc tìm được (để guiFormThat điền).
  async function kiemSaoTheoNut(cont, man, vung, tenBam) {
    if (!cont || !cont.isConnected) return [];
    const nut = () => timNutGui(cont, tenBam);
    if (!nut() || !khoaNut(nut())) return [];
    const trong = deepAll(cont, FIELD_SEL).map(e => ({ e, i: innerInput(e) || e })).filter(x => visField(x.e, x.i) && laOChu(x) && !x.i.value);
    if (!trong.length) return [];
    const bb = [];
    try {
      for (const x of trong) datGT(x.i, giaTriThat(x.i, nhanTruong(x.e, x.i).t || ''));
      await sleep(200);
      if (nut() && !khoaNut(nut())) for (const x of trong) {
        const v = x.i.value; datGT(x.i, ''); await sleep(150);
        if (!nut() || khoaNut(nut())) bb.push(x);
        datGT(x.i, v); await sleep(100);
      }
    } finally { for (const x of trong) if (x.i.isConnected) datGT(x.i, ''); await sleep(100); }
    for (const x of bb) {
      const nh = nhanTruong(x.e, x.i); if (nh.sao) continue;
      const chu = 'bắt buộc nhưng nhãn không có dấu * (nút «' + tenBam + '» khoá khi ô trống; app không khai required)';
      const f = TRUONG.find(t => t.man === man && String(t.vung).startsWith(vung) && t.nhan === nh.t);
      if (f) { f.bat_buoc = 'Có'; if (!/không có dấu \*/.test(f.ghi_chu)) f.ghi_chu = [f.ghi_chu, chu].filter(Boolean).join(' | '); }
      else ghiTruong(mkTruong(man, vung, { nhan: nh.t, nguon_nhan: nh.nguon, loai: kieuOf(x.e, x.i), bat_buoc: 'Có', ten_ma: (x.i.name || x.i.id || '').slice(0, 40), ghi_chu: chu }), new Set());
    }
    // [1.10.3] Phép C «nút khoá mà không nói thiếu gì» (DQTV «Chuyển đơn vị»: dưới nút chỉ ghi «Chưa làm được lúc này», lý do thật là «Lý do chuyển» còn trống).
    // Chữ lý do = title / aria-describedby của nút + chữ ở chân form quanh nút (khung không chứa ô nhập), bỏ chữ của các nút. Đọc lúc ô còn trống.
    // Chỉ xét khi đã biết chắc ô nào làm nút khoá (bb). Chữ nêu tên ô thiếu → ĐẠT; không có chữ hoặc không nêu → GHI NHẬN (hiện «Cần xem»).
    const kC = 'C|' + man + '|' + tenBam;
    if (bb.length && cont.isConnected && nut() && khoaNut(nut()) && !KO_DA.has(kC)) {
      KO_DA.add(kC);
      const n = nut(), by = (n.getAttribute('aria-describedby') || '').split(/\s+/).map(x => document.getElementById(x)).filter(Boolean).map(txt).join(' ');
      let chan = '';
      for (let p = n.parentElement, k = 0; p && k < 3 && p !== cont; p = p.parentElement, k++) {
        if (p.querySelector(FIELD_SEL)) break;
        const c = p.cloneNode(true); c.querySelectorAll('button,[role=button],input[type=submit]').forEach(b => b.remove());
        chan = (c.textContent || '').replace(/\s+/g, ' ').trim();
      }
      const loiNut = [n.getAttribute('title') || '', by, chan].filter(Boolean).join(' · ').slice(0, 160);
      const thieu = bb.map(x => nhanTruong(x.e, x.i).t).filter(Boolean), neu = thieu.filter(t => canon(loiNut).includes(canon(t)));
      const mongC = 'nút gửi khoá thì chữ cạnh nút nói rõ còn thiếu ô nào';
      KO_KQ.push({ kq: neu.length ? 'ĐẠT' : 'GHI NHẬN', man, form: tenBam, o: thieu.join(', '), name: '', ca: 'NUT_KHOA_KHONG_NOI_THIEU', gia_tri: '(để trống)', mong_doi: mongC,
        quan_sat: !loiNut ? 'nút «' + tenBam + '» khoá, không có chữ nào giải thích; còn thiếu «' + thieu.join('», «') + '»'
          : neu.length ? 'chữ cạnh nút «' + loiNut + '» nêu ô còn thiếu' : 'chữ cạnh nút chỉ ghi «' + loiNut + '», không nói còn thiếu «' + thieu.join('», «') + '»',
        can_cu: 'dò ô bắt buộc theo nút gửi (điền thử rồi trả về trống) + title / aria-describedby / chữ ở chân form của nút' });
    }
    return bb.map(x => x.i);
  }
  // [1.10.2] GHI THẬT: gửi form như người dùng, ca xấu trước. Chỉ khi đã tích «✍ Ghi thật» và xác nhận (GHI_TICH); không gửi form mở từ nút phá (xoá, huỷ, giải thể…).
  //  1) còn ô bắt buộc trống mà nút gửi bấm được → bấm: máy chủ nhận (2xx) là SAI.
  //  2) điền ô bắt buộc bằng dữ liệu như người dùng nhập (giaTriThat, không lộ tên công cụ), bấm gửi:
  //     2xx ĐẠT · 4xx mà màn không hiện chữ báo nào → SAI · 4xx có chữ báo → GHI NHẬN kèm chữ · 5xx → SAI.
  // [1.10.3] Phép A «nút sáng nhưng hồ sơ không làm được» (PM xác nhận 10/12, DQTV «Chuyển đơn vị» → 422 «Hồ sơ này chưa xác định đơn vị làm chủ»):
  //     điền đủ mà máy chủ vẫn từ chối (4xx, trừ 401/403) và câu báo không nêu ô nào của form → lỗi ở hồ sơ, không ở dữ liệu nhập.
  //     Máy chủ đã trả danh sách bước có nút này khi mở trang (BUOC_MAY) → SAI: nút lẽ ra phải khoá từ đầu kèm lý do. Không có danh sách → GHI NHẬN.
  // [1.10.3] Phép B «câu báo có tới được mắt người bấm không» — lần bị từ chối đầu tiên của form:
  //     câu báo trong phần màn đang thấy (không phải cuộn) · được trình đọc màn hình đọc to (role=alert/status, aria-live; WCAG 4.1.3) · nút gửi không bị đẩy lệch > 24 px.
  const trongTamNhin = el => {
    const r = el.getBoundingClientRect(); if (r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth) return false;
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const st = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(st.overflowY)) { const q = p.getBoundingClientRect(); if (r.bottom <= q.top || r.top >= q.bottom) return false; } }
    return true;
  };
  const docToDuoc = el => !!el.closest('[role=alert],[role=status],[aria-live=polite],[aria-live=assertive]');
  async function guiFormThat(cont, man, tenBam, bbAn) {
    // form Sửa không gửi: chốt 1.10.1 «ghi thật không bấm Lưu» (Lưu form Sửa ghi đè hồ sơ có sẵn)
    if (!GHI_TICH || !cont || !cont.isConnected || NUT_PHA.test(tenBam) || /^(sua|chinh sua|cap nhat|dieu chinh)( |$)/.test(norm(tenBam))) return;
    const khoa = 'GUI|' + man + '|' + tenBam; if (KO_DA.has(khoa)) return; KO_DA.add(khoa);
    const CC_GUI = 'lệnh ghi đã gửi thật (ô «✍ Ghi thật» đã xác nhận) + chữ mới hiện trên màn sau khi gửi';
    const ghi = (kq, ca, gt, mong, qs, cc) => KO_KQ.push({ kq, man, form: tenBam, o: '(cả form)', name: '', ca, gia_tri: gt, mong_doi: mong, quan_sat: qs, can_cu: cc || CC_GUI });
    const tuyen = chuanTuyen(location.href);
    const nhanForm = deepAll(cont, FIELD_SEL).map(e => nhanTruong(e, innerInput(e) || e).t).filter(t => t && t.length >= 3);
    const dongChu = () => new Set(String(cont.isConnected ? cont.innerText : '').split('\n').map(s => s.trim()).filter(Boolean));
    // phần tử nhỏ nhất chứa câu báo: trong form trước, không có thì cả trang (thông báo nổi), bỏ bảng của công cụ
    const choBao = dong => { for (const goc of [cont, document.body]) { if (!goc.isConnected) continue; const e = [...goc.querySelectorAll('*')].filter(x => vis(x) && !x.closest('#' + PANEL) && txt(x).includes(dong)).pop(); if (e) return e; } return null; };
    const bam = async () => {
      const n = timNutGui(cont, tenBam); if (!n || khoaNut(n)) return null;
      const g0 = GHI_DA_GUI.length, t0 = dongChu(), l0 = new Set([...document.querySelectorAll(CHO_LOI)].filter(vis).map(txt)), y0 = n.getBoundingClientRect().top;
      NUT_BAM = tenBam + ' › gửi'; HIENTAI = man + ' › form «' + tenBam + '» › gửi';
      try { n.click(); await settle(400); } finally { NUT_BAM = ''; }
      const moi = [...new Set([...[...document.querySelectorAll(CHO_LOI)].filter(vis).map(txt).filter(t => t && !l0.has(t)), ...[...dongChu()].filter(t => !t0.has(t))])];
      return { lenh: GHI_DA_GUI.slice(g0).filter(x => x.nut !== 'app tự gửi'), bao: moi.slice(0, 3).map(t => t.slice(0, 160)).join(' / '),
        el: moi.length ? choBao(moi[0]) : null, dy: n.isConnected && vis(n) ? Math.abs(n.getBoundingClientRect().top - y0) : null };
    };
    let daB = false;
    const kiemB = (r, gt) => {   // phép B, một lần mỗi form
      if (!r || !r.bao || daB) return; daB = true;
      const cb = '«' + r.bao.slice(0, 80) + '»', ccB = 'vị trí và thuộc tính của phần tử chứa câu báo, đo ngay sau khi bấm gửi';
      if (!r.el) { ghi('CHƯA KIỂM', 'BAO_LOI_TAM_NHIN', gt, 'câu báo lỗi nằm trong phần màn đang thấy', 'không tìm ra phần tử chứa câu báo ' + cb, ccB); return; }
      const thay = trongTamNhin(r.el), doc = docToDuoc(r.el);
      ghi(thay ? 'ĐẠT' : 'SAI', 'BAO_LOI_TAM_NHIN', gt, 'câu báo lỗi nằm trong phần màn đang thấy, không phải cuộn mới thấy', 'câu báo ' + cb + (thay ? ' hiện trong màn' : ' nằm ngoài phần màn đang thấy — người bấm không thấy, phải cuộn'), ccB);
      ghi(doc ? 'ĐẠT' : 'SAI', 'BAO_LOI_DOC_TO', gt, 'câu báo được trình đọc màn hình đọc to: role=alert / role=status / aria-live', 'câu báo ' + cb + (doc ? ' nằm trong vùng đọc to' : ' không có role=alert / status, không nằm trong vùng aria-live — người dùng trình đọc màn hình không biết bị từ chối'), 'WCAG 2.2 — 4.1.3 Status Messages (AA)');
      if (r.dy != null) ghi(r.dy > 24 ? 'GHI NHẬN' : 'ĐẠT', 'NUT_GUI_XE_DICH', gt, 'nút gửi không bị đẩy lệch chỗ khi câu báo hiện ra (ngưỡng 24 px, công cụ tự đặt)', 'nút gửi dịch ' + Math.round(r.dy) + ' px sau khi câu báo hiện' + (r.dy > 24 ? ' — người dùng dễ bấm trượt' : ''), 'đo vị trí nút trước và sau khi bấm; ngưỡng do công cụ đặt, chưa có tài liệu dự án');
    };
    const ma = l => parseInt(l.ma, 10) || 0, ta = l => l.lenh + ' → ' + (l.ma || '?') + (l.phan_hoi ? ' ' + l.phan_hoi : '');
    const laBB = x => x.i.required || x.i.getAttribute('aria-required') === 'true' || x.e.getAttribute('aria-required') === 'true' || nhanTruong(x.e, x.i).sao || bbAn.includes(x.i);
    const trong = deepAll(cont, FIELD_SEL).map(e => ({ e, i: innerInput(e) || e })).filter(x => visField(x.e, x.i) && !x.i.disabled && !x.i.readOnly && !x.i.value && laBB(x));
    if (trong.length) {
      const ten = trong.slice(0, 3).map(x => nhanTruong(x.e, x.i).t || x.i.name).join(', '), mong = 'ô bắt buộc trống: màn chặn, không gửi';
      const r = await bam();
      if (!r) ghi('ĐẠT', 'GUI_TRONG_BAT_BUOC', '(để trống)', mong, 'nút gửi khoá khi còn trống «' + ten + '»');
      else if (r.lenh.some(l => ma(l) >= 200 && ma(l) < 300)) { ghi('SAI', 'GUI_TRONG_BAT_BUOC', '(để trống)', mong, 'máy chủ NHẬN lệnh khi còn trống «' + ten + '»: ' + r.lenh.map(ta).join(' | ')); return; }
      else if (r.lenh.length) ghi('GHI NHẬN', 'GUI_TRONG_BAT_BUOC', '(để trống)', mong, 'màn để gửi khi còn trống «' + ten + '», máy chủ chặn: ' + r.lenh.map(ta).join(' | ') + (r.bao ? '; màn báo: ' + r.bao : ''));
      else ghi(r.bao ? 'ĐẠT' : 'GHI NHẬN', 'GUI_TRONG_BAT_BUOC', '(để trống)', mong, 'không gửi lệnh ghi' + (r.bao ? '; màn báo: ' + r.bao : '; công cụ không thấy chữ báo nào'));
      kiemB(r, '(để trống)');
      if (!cont.isConnected) return;
    }
    const khongDien = dienBatBuoc(cont);
    for (const i of bbAn) if (i.isConnected && !i.value) datGT(i, giaTriThat(i, ''));
    await sleep(200);
    const mong = 'điền đủ ô bắt buộc bằng dữ liệu như thật rồi gửi: máy chủ nhận, hoặc từ chối kèm lý do hiện trên màn';
    const them = khongDien.length ? '; ô bắt buộc công cụ chưa điền được: ' + khongDien.slice(0, 4).join(', ') : '';
    const r = await bam();
    if (!r) { ghi('CHƯA KIỂM', 'GUI_DU', '(dữ liệu như thật)', mong, 'nút gửi vẫn khoá sau khi điền' + them); return; }
    const l = r.lenh.find(x => ma(x)) || r.lenh[0];
    if (!l) { ghi('GHI NHẬN', 'GUI_DU', '(dữ liệu như thật)', mong, 'bấm gửi nhưng không có lệnh ghi' + (r.bao ? '; màn báo: ' + r.bao : '') + them); kiemB(r, '(dữ liệu như thật)'); return; }
    const s = ma(l);
    if (s >= 200 && s < 300) ghi('ĐẠT', 'GUI_DU', '(dữ liệu như thật)', mong, 'máy chủ nhận: ' + ta(l));
    else if (s >= 500) ghi('SAI', 'GUI_DU', '(dữ liệu như thật)', mong, 'máy chủ lỗi: ' + ta(l) + (r.bao ? '; màn báo: ' + r.bao : '') + them);
    else if (s >= 400) ghi(r.bao ? 'GHI NHẬN' : 'SAI', 'GUI_DU', '(dữ liệu như thật)', mong, 'máy chủ từ chối: ' + ta(l) + (r.bao ? '; màn báo: ' + r.bao : '; màn KHÔNG báo gì — người dùng không biết vì sao') + them);
    else ghi('CHƯA KIỂM', 'GUI_DU', '(dữ liệu như thật)', mong, 'chưa thấy máy chủ trả lời: ' + ta(l) + them);
    if (s >= 400) kiemB(r, '(dữ liệu như thật)');
    // phép A: chỉ khi công cụ điền được đủ ô (không thì có thể máy chủ chê đúng ô còn thiếu)
    if (s >= 400 && s < 500 && s !== 401 && s !== 403 && !khongDien.length) {
      const loiChu = canon(r.bao + ' ' + (l.phan_hoi || '')), neuO = nhanForm.filter(t => loiChu.includes(canon(t)));
      const mongA = 'hồ sơ không đủ điều kiện thì nút «' + tenBam + '» phải khoá từ đầu, kèm lý do — không để người dùng điền xong mới từ chối';
      const lyDo = (r.bao || l.phan_hoi || '').slice(0, 200);
      if (neuO.length) ghi('ĐẠT', 'NUT_SANG_HO_SO_CHAN', '(dữ liệu như thật)', mongA, 'máy chủ chê dữ liệu nhập (câu báo nêu ô «' + neuO.slice(0, 2).join('», «') + '»), không phải điều kiện của hồ sơ');
      else {
        const b = BUOC_MAY.find(x => x.tuyen === tuyen && canon(x.label) === canon(tenBam)), ccA = 'danh sách bước máy chủ trả khi mở hồ sơ + lệnh ghi bị từ chối; câu báo không nêu ô nào của form';
        // [1.10.5] câu báo nói về chính hồ sơ (không nêu ô, không nhắc giá trị đã điền, không đòi nhập / chọn thêm) → SAI cả khi không có danh sách bước:
        //   người dùng điền xong cả form mới biết hồ sơ không làm được bước này. Câu đòi nhập thêm / chê giá trị → vẫn GHI NHẬN (có thể do dữ liệu công cụ điền).
        const daDien = deepAll(cont, FIELD_SEL).map(e => String((innerInput(e) || e).value || '').trim()).filter(v => v.length >= 4);
        const doiNhap = /thiếu|bắt buộc|chọn|nhập|không hợp lệ|không tìm thấy|kiểm lại|sai định dạng/i.test(lyDo) || /\b[a-z]+[A-Z]\w*\b/.test(lyDo) || daDien.some(v => lyDo.includes(v));
        if (b) ghi('SAI', 'NUT_SANG_HO_SO_CHAN', '(dữ liệu như thật)', mongA, 'lúc mở trang máy chủ báo bước «' + b.action + '» ' + (b.allowed && b.ready ? 'ĐƯỢC LÀM' : b.allowed ? 'được làm nhưng chưa sẵn sàng' : 'KHÔNG được làm') + ', nút vẫn bấm được; điền đủ rồi gửi thì bị từ chối vì điều kiện của hồ sơ: ' + s + ' «' + lyDo + '»', ccA);
        else if (lyDo && !doiNhap) ghi('SAI', 'NUT_SANG_HO_SO_CHAN', '(dữ liệu như thật)', mongA, 'nút «' + tenBam + '» bấm được, điền đủ form rồi gửi thì máy chủ từ chối vì điều kiện của chính hồ sơ: ' + s + ' «' + lyDo + '» — màn phải báo trước, không để điền xong mới từ chối', 'lệnh ghi bị từ chối; câu báo không nêu ô nào của form, không nhắc giá trị đã điền, không đòi nhập / chọn thêm');
        else ghi('GHI NHẬN', 'NUT_SANG_HO_SO_CHAN', '(dữ liệu như thật)', mongA, 'máy chủ từ chối, câu báo không nêu ô nào của form — có thể do điều kiện của hồ sơ: ' + s + ' «' + lyDo + '» (không thấy danh sách bước của máy chủ cho nút này)', ccA);
      }
    }
  }
  async function kiemO(cont, man, nut) {
    if (!cont || !cont.isConnected) return;
    const o = deepAll(cont, FIELD_SEL).map(e => ({ e, i: innerInput(e) || e })).filter(x => visField(x.e, x.i));
    for (const { e, i } of o) {
      if (!/^(INPUT|TEXTAREA)$/.test(i.tagName) || !/^(text|search|tel|email|url|number|textarea)$/.test(i.type || 'text')) continue;
      await kiemCo();
      const ten = i.getAttribute('name') || '', nhan = nhanTruong(e, i).t || ten;
      const ds = GH && ten ? GH.o[ten] : null;
      if (!ds) {   // [1.4] không có khai báo của app cho ô này → thử theo chính thuộc tính trên ô
        if (GH) { if (!ten) KO_DEM.o_khong_name++; else KO_DEM.o_khong_khai++; }
        try { await thuBienDom(e, i, man, nut, nhan); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }
        continue;
      }
      KO_DEM.o_da_xet++;
      const ghi = (kq, ca, gt, mong, qs, k) => KO_KQ.push({ kq, man, form: nut, o: nhan, name: ten, ca, gia_tri: gt == null ? '' : hienGT(gt), mong_doi: mong, quan_sat: qs, can_cu: canCuO(ten, k ? [k] : ds) });
      const { k, theoO } = chonKhai(ds, i);
      if (!k) { if (!KO_DA.has(man + '|' + nut + '|' + ten)) { KO_DA.add(man + '|' + nut + '|' + ten); ghi('CHƯA KIỂM', 'KHAI_BAO', null, '', 'tên ô có ' + ds.length + ' khai báo khác nhau, thuộc tính trên ô không khớp đúng một khai báo'); } continue; }
      if (i.disabled || i.readOnly) { ghi('CHƯA KIỂM', 'GO_THU', null, '', 'ô đang khoá, không gõ được', k); continue; }
      const so = k.kind === 'number';
      // (1) thuộc tính trên ô so với khai báo — mỗi form một lần
      if (!theoO && !KO_DA.has(man + '|' + nut + '|' + ten)) {
        KO_DA.add(man + '|' + nut + '|' + ten);
        const lech = [];
        const xet = (ten2, tren, khai) => { if (khai != null && tren !== String(khai)) lech.push(ten2 + ' trên ô: ' + (tren || 'không có') + ', khai báo ' + khai); };
        if (so) { xet('min', i.getAttribute('min'), k.minimum); xet('max', i.getAttribute('max'), k.maximum); xet('step', i.getAttribute('step'), k.multipleOf); }
        else {
          xet('maxlength', i.maxLength > 0 ? String(i.maxLength) : '', k.maxLength); xet('minlength', i.minLength > 0 ? String(i.minLength) : '', k.minLength);
          if (k.pattern && !i.getAttribute('pattern')) lech.push('ô không có pattern, khai báo có');
        }
        ghi(lech.length ? 'KHÁC KHAI BÁO' : 'ĐẠT', 'KHAI_BAO', null, 'ô mang đúng giới hạn đã khai', lech.length ? lech.join('; ') : 'thuộc tính trên ô khớp khai báo', k);
      }
      // (2) gõ thử — mỗi khai báo một lần mỗi lượt chạy
      const khoa = ten + '|' + JSON.stringify(k);
      if (KO_DA.has(khoa)) continue;
      KO_DA.add(khoa);
      const goc = i.value, ca = (ma, gt, mong, kq, qs) => ghi(kq, ma, gt, mong, qs + (theoO ? ' (' + theoO + ')' : ''), k);
      try {
        if (so) {
          const b = k.multipleOf || 1, d = leTP(b) + 1;
          for (const [ma, x, sai, tn] of [['BIEN_MIN', k.minimum, false], ['BIEN_MAX', k.maximum, false], ['DUOI_MIN', k.minimum - b, true, 'rangeUnderflow'],
            ['TREN_MAX', k.maximum + b, true, 'rangeOverflow'], ['SAI_BUOC', k.multipleOf ? k.minimum + b / 2 : null, true, 'stepMismatch']]) {
            if (x == null || !isFinite(x)) continue;
            const v = soChu(x, d), r = await thuO(e, i, v);
            if (!sai) ca(ma, v, 'nhận, không báo', r.chan ? 'KHÁC KHAI BÁO' : 'ĐẠT', r.chan ? 'giá trị trong khoảng đã khai nhưng ' + r.chan : 'ô nhận, không báo');
            else ca(ma, v, 'báo không hợp lệ', r.chan ? 'ĐẠT' : 'KHÁC KHAI BÁO', r.chan || 'ô nhận ' + v + ', rời ô không báo; máy chủ sẽ từ chối khi bấm Lưu');
          }
          continue;
        }
        const max = k.maxLength, mp = k.pattern && (GH.mau_pattern || {})[k.pattern];
        // ô có pattern: chuỗi dài lấy từ mẫu đúng nối thêm ký tự `dem` (bộ sinh đã đối chiếu với pattern), để chỉ thử độ dài
        const chuoiDai = n => mp ? (mp.dung[0] + (mp.dem || '').repeat(n)).slice(0, n) : lapChu(n);
        if (max && chuoiDai(max).length === max) {
          let r = await thuO(e, i, chuoiDai(max));
          ca('DUNG_TOI_DA', chuoiDai(max), 'nhận đủ ' + max + ' ký tự, không báo', r.sau.length === max && !r.chan ? 'ĐẠT' : 'KHÁC KHAI BÁO',
            r.sau.length < max ? 'ô chỉ giữ ' + r.sau.length + ' ký tự' : r.chan ? 'giá trị đúng tối đa nhưng ' + r.chan : 'ô nhận đủ ' + max + ' ký tự');
          r = await thuO(e, i, chuoiDai(max) + (mp ? mp.dem || '1' : 'x'));
          ca('QUA_DAI', chuoiDai(max) + (mp ? mp.dem || '1' : 'x'), 'ô cắt còn ' + max + ' ký tự hoặc báo', r.sau.length <= max || r.chan ? 'ĐẠT' : r.gia ? 'KHÁC KHAI BÁO' : 'CHƯA KIỂM',
            r.sau.length <= max ? 'ô cắt còn ' + r.sau.length + ' ký tự' : r.chan || (r.gia ? 'ô nhận ' + (max + 1) + ' ký tự, rời ô không báo; máy chủ chỉ nhận ' + max + ' nên người dùng chỉ biết khi bấm Lưu'
              : 'không giả lập được gõ phím trên ô này (đã gán thẳng giá trị); trình duyệt không áp maxlength cho giá trị gán thẳng'));
        }
        if (k.minLength > 1) {
          const v = lapChu(k.minLength - 1), r = await thuO(e, i, v);
          // trình duyệt chỉ xét minlength khi chính người dùng gõ phím; gõ giả lập không đủ để nó báo — ô mang đúng minlength thì để CHƯA KIỂM
          const coMin = i.minLength === k.minLength;
          ca('QUA_NGAN', v, 'báo chưa đủ ' + k.minLength + ' ký tự', r.chan ? 'ĐẠT' : coMin ? 'CHƯA KIỂM' : 'KHÁC KHAI BÁO',
            r.chan || (coMin ? 'rời ô không thấy báo; ô có minlength=' + k.minLength + ' đúng khai báo nhưng trình duyệt chỉ xét khi người dùng gõ phím thật (giả lập không đủ) và thường chỉ báo lúc bấm Lưu'
              : 'ô nhận ' + v.length + ' ký tự, rời ô không báo, ô không mang minlength'));
        }
        if (k.pattern) {
          const m = (GH.mau_pattern || {})[k.pattern];
          if (!m) ca('MAU', null, '', 'CHƯA KIỂM', 'khai báo có pattern ' + k.pattern + ' nhưng bộ dữ liệu chưa có mẫu thử');
          else {
            for (const v of m.dung) { const r = await thuO(e, i, v); ca('DUNG_MAU', v, 'nhận, không báo', r.chan ? 'KHÁC KHAI BÁO' : 'ĐẠT', r.chan ? 'mẫu đúng nhưng ' + r.chan : 'ô nhận, không báo'); }
            for (const [v, lyDo] of m.sai) { const r = await thuO(e, i, v); ca('SAI_MAU', v, 'báo không hợp lệ (' + lyDo + ')', r.chan ? 'ĐẠT' : 'KHÁC KHAI BÁO', r.chan || 'ô nhận «' + v + '» (' + lyDo + '), rời ô không báo'); }
          }
        } else {
          const v = catChu(GH.chuoi_dac_biet || '', max || 300), r = await thuO(e, i, v);
          ca('KY_TU_DAC_BIET', v, 'giữ nguyên chuỗi, không báo (khai báo không giới hạn loại ký tự)', r.sau === v && !r.chan ? 'ĐẠT' : 'KHÁC KHAI BÁO',
            r.sau !== v ? 'ô đổi chuỗi thành ' + hienGT(r.sau) : r.chan ? r.chan : 'ô giữ nguyên chuỗi, không báo');
        }
      } finally { goO(i, goc); if (i.value !== goc) datGT(i, goc); }
    }
  }
  /* ---------- [1.4] bước 17b: thử biên ô theo khai báo trên chính ô (DOM) ----------
   * Dùng khi không có gioi-han-o.json / TC cho ô (dự án chưa có tài liệu). Căn cứ: thuộc tính app tự đặt trên ô
   * (required, min, max, step, maxlength, minlength, pattern, type email/url). Không bấm Lưu; trả giá trị cũ sau khi thử.
   * Kết quả: ĐẠT (ô nhận đúng / báo ngay trên màn) · GHI NHẬN (chỉ trình duyệt đánh dấu, màn không hiện thông báo; hoặc ô không khai gì)
   * · KHÁC KHAI BÁO (ô tự khai giới hạn mà vẫn nhận giá trị sai, không báo; hoặc báo sai giá trị hợp lệ) · CHƯA KIỂM (gõ giả lập không đủ). */
  const B17 = Object.assign({ kd: [], kdDa: [], kdDem: { o_da_xet: 0, o_khong_khai: 0 }, bb: [], bbDa: [], ct: [], ctDa: [] }, (trangThaiTiep && trangThaiTiep.b17) || {});
  const KD_DA = new Set(B17.kdDa), BB_DA = new Set(B17.bbDa), CT_DA = new Set(B17.ctDa);
  const b17Luu = () => Object.assign(B17, { kdDa: [...KD_DA], bbDa: [...BB_DA], ctDa: [...CT_DA] });
  const MAX_CA_DOM = 400;   // giới hạn số dòng thử biên DOM mỗi lượt (báo cáo không phình)
  const chuMau = n => 'a'.repeat(Math.max(0, n));
  function reMau(p) { for (const f of ['v', 'u', '']) { try { return new RegExp('^(?:' + p + ')$', f); } catch (e) {} } return null; }
  async function thuBienDom(e, i, man, nut, nhan) {
    if (i.disabled || i.readOnly || B17.kd.length >= MAX_CA_DOM) return;
    const ten = i.getAttribute('name') || '', khoa = [man, nut, nhan || ten, i.type].map(norm).join('|');
    if (KD_DA.has(khoa)) return; KD_DA.add(khoa);
    const so = i.type === 'number', at = x => i.getAttribute(x);
    const req = !!(i.required || at('aria-required') === 'true' || e.getAttribute('aria-required') === 'true');
    const mn = at('min'), mx = at('max'), st = at('step'), ml = i.maxLength > 0 ? i.maxLength : 0, nl = i.minLength > 0 ? i.minLength : 0, pt = at('pattern');
    const khai = [req && 'required', so && mn != null && mn !== '' && 'min ' + mn, so && mx != null && mx !== '' && 'max ' + mx, so && st && st !== 'any' && 'step ' + st,
      ml && 'maxlength ' + ml, nl && 'minlength ' + nl, pt && 'pattern ' + pt, /^(email|url)$/.test(i.type) && 'type ' + i.type].filter(Boolean);
    const canCu = 'thuộc tính trên ô: ' + (khai.join(', ') || 'không có');
    const ghi = (kq, ca, gt, mong, qs) => B17.kd.push({ kq, man, form: nut, o: nhan || ten || '(ô không nhãn)', name: ten, ca, gia_tri: gt == null ? '' : hienGT(gt), mong_doi: mong, quan_sat: qs, can_cu: canCu });
    if (!khai.length) { B17.kdDem.o_khong_khai++; ghi('GHI NHẬN', 'KHONG_KHAI', null, '', 'ô không khai giới hạn nào (required, maxlength, min / max, pattern): không có căn cứ để thử biên'); return; }
    B17.kdDem.o_da_xet++;
    // giá trị hợp lệ theo khai báo: không được bị báo
    const hopLe = async (ca, v) => { const r = await thuO(e, i, v); ghi(r.chan ? 'KHÁC KHAI BÁO' : 'ĐẠT', ca, v, 'nhận, không báo', r.chan ? 'giá trị hợp lệ theo khai báo của ô nhưng ' + r.chan : 'ô nhận, không báo'); };
    // giá trị sai theo khai báo: ô phải báo (hoặc không nhận)
    const phaiChan = async (ca, v, mong, khongNhan, khongGoDuoc) => {
      const r = await thuO(e, i, v);
      if (r.bao) return ghi('ĐẠT', ca, v, mong, 'ô báo ngay trên màn: ' + r.bao);
      if (khongNhan && khongNhan(r.sau)) return ghi('ĐẠT', ca, v, mong, 'ô không nhận: còn ' + hienGT(r.sau));
      if (r.tn.length) return ghi('GHI NHẬN', ca, v, mong, 'chỉ trình duyệt đánh dấu không hợp lệ (' + r.tn.join(', ') + '), màn không hiện thông báo khi rời ô — người dùng chỉ biết khi bấm Lưu');
      if (khongGoDuoc && !r.gia) return ghi('CHƯA KIỂM', ca, v, mong, khongGoDuoc);
      ghi('KHÁC KHAI BÁO', ca, v, mong, 'ô nhận ' + hienGT(r.sau) + ', rời ô không báo, trình duyệt không đánh dấu');
    };
    const goc = i.value;
    try {
      if (req) await phaiChan('BAT_BUOC_TRONG', '', 'báo ô bắt buộc');
      if (so) {
        const b = st && st !== 'any' && isFinite(+st) && +st > 0 ? +st : 1, d = leTP(b) + 1, a = mn !== null && mn !== '' && isFinite(+mn) ? +mn : null, z = mx !== null && mx !== '' && isFinite(+mx) ? +mx : null;
        if (a != null) { await hopLe('BIEN_MIN', soChu(a, d)); await phaiChan('DUOI_MIN', soChu(a - b, d), 'báo nhỏ hơn ' + mn); }
        if (z != null) { await hopLe('BIEN_MAX', soChu(z, d)); await phaiChan('TREN_MAX', soChu(z + b, d), 'báo lớn hơn ' + mx); }
        if (st && st !== 'any' && isFinite(+st) && +st > 0) await phaiChan('SAI_BUOC', soChu((a != null ? a : 0) + b / 2, d + 1), 'báo sai bước ' + st);
      } else {
        if (ml && !pt) {
          await hopLe('DUNG_TOI_DA', chuMau(ml));
          await phaiChan('QUA_DAI', chuMau(ml + 1), 'ô cắt còn ' + ml + ' ký tự hoặc báo', x => x.length <= ml, 'không giả lập được gõ phím trên ô này (đã gán thẳng giá trị); trình duyệt không áp maxlength cho giá trị gán thẳng');
        }
        if (nl > 1 && !pt) {
          const v = chuMau(nl - 1), r = await thuO(e, i, v);
          ghi(r.chan ? 'ĐẠT' : 'CHƯA KIỂM', 'QUA_NGAN', v, 'báo chưa đủ ' + nl + ' ký tự', r.chan || 'rời ô không thấy báo; trình duyệt chỉ xét minlength khi người dùng gõ phím thật (giả lập không đủ)');
        }
        if (pt) {
          const re = reMau(pt), sai = re && ['@@ ##', 'a', '0', 'Ω', '-'].find(v => !re.test(v));
          if (!re) ghi('CHƯA KIỂM', 'SAI_MAU', null, '', 'pattern trên ô không đọc được bằng biểu thức chính quy');
          else if (sai == null) ghi('CHƯA KIỂM', 'SAI_MAU', null, '', 'công cụ không tìm được giá trị sai mẫu để thử');
          else await phaiChan('SAI_MAU', sai, 'báo sai định dạng');
        }
        if (i.type === 'email') await phaiChan('SAI_EMAIL', 'abc', 'báo sai định dạng email');
        if (i.type === 'url') await phaiChan('SAI_URL', 'abc', 'báo sai định dạng địa chỉ web');
      }
    } finally { goO(i, goc); if (i.value !== goc) datGT(i, goc); }
  }

  // mid = null khi đang ở trang hồ sơ chi tiết (quay lại bằng lùi trang)
  async function moCacForm(mid, path, man) {
    if (!(C.kiemKeTruong && C.moFormDeKiemKe && (chanGhi || GHI_TICH))) return;   // [1.8.1] chặn ghi hoặc đã xác nhận ghi thật
    await moBoLoc(man);
    const goc = GOC || man.split(' › ')[0];
    const trangGoc = location.href;
    const tatCaNut = [...new Set(nutForm(mainEl()).map(tenNut))].filter(t => !DA_MO_FORM.has(goc + '|' + norm(t)));
    const nuts = [...tatCaNut.filter(t => NUT_DACTA.has(norm(t))), ...tatCaNut.filter(t => !NUT_DACTA.has(norm(t))).slice(0, C.maxFormMoiMan)];
    for (const t of nuts) {
      await kiemCo();
      DA_MO_FORM.add(goc + '|' + norm(t));
      let e = nutForm(mainEl()).find(x => tenNut(x) === t);
      if (!e && location.href !== trangGoc) { if (mid) await restore(mid, path); else { try { history.back(); } catch (x) {} await settle(); } e = nutForm(mainEl()).find(x => tenNut(x) === t); }
      if (!e) continue;
      const laThuong = khopNut(e, C.nutMoForm) && !khopNut(e, CAM_FORM);
      const vungF = (laThuong ? 'form «' : 'form nghiệp vụ «') + t + '»';
      if (SAP_TEN.has(man + ' › ' + vungF)) { skipped.push({ man, chu: t, ly_do: 'lần trước form này làm ứng dụng báo lỗi / tải lại — bỏ qua' }); continue; }
      try { await moVaQuetForm(e, mid, path, man, vungF); }
      catch (x) { if (x === DUNG || x === SAP_MAN) throw x; skipped.push({ man, chu: t, ly_do: 'lỗi khi mở form: ' + x.message }); }
    }
  }

  // Nút "Lọc", "Lọc theo xã", "Trạng thái: …", "Diện" mở bảng lọc nổi → quét trường trong đó rồi đóng
  const LOC = /^(lọc|bộ lọc|lọc .{1,30}|diện|trạng thái: .{1,50}|tìm kiếm nâng cao|lọc nâng cao)$/i;
  const POP_MO = DIALOG_SEL + ',' + POPUP_SEL + ',[role=menu],[class*=popover],[class*=Popover],[class*=dropdown-menu],[class*=DropdownMenu],[data-radix-popper-content-wrapper],[class*=popper],[class*=Popper],[class*=filter-panel],[class*=FilterPanel]';
  const DA_MO_LOC = new Set();
  const LOC_COT = /^((\d+\s*)?cột( ẩn)?|\d+\s*cột ẩn|chọn cột|hiển thị cột)$/i;

  // Bấm nút mở bảng nổi; trả về khung bảng nổi (hoặc null nếu không thấy)
  async function moPop(e) {
    const truoc = new Set([...document.querySelectorAll(POP_MO)].filter(vis));
    const oTruoc = new Set(deepAll(document.body, FIELD_SEL).filter(x => visField(x, innerInput(x) || x)));
    e.click(); await settle(150);
    let pop = [...document.querySelectorAll(POP_MO)].filter(p => vis(p) && !truoc.has(p) && !trongMenu(p) && !p.closest('#' + PANEL)).pop();
    if (!pop) {
      // thư viện lạ: các ô mới hiện ra sau khi bấm → khung chung nhỏ nhất chứa chúng
      const moi = deepAll(document.body, FIELD_SEL).filter(x => !oTruoc.has(x) && visField(x, innerInput(x) || x) && !trongMenu(x) && !x.closest('#' + PANEL));
      if (moi.length) { let c = moi[0].parentElement; while (c && c !== document.body && !moi.every(x => c.contains(x))) c = c.parentElement; if (c && c !== document.body && !c.contains(mainEl())) pop = c; }
    }
    return pop || null;
  }
  async function dongPop(pop, e) {
    if (!pop || !pop.isConnected || !vis(pop)) return;
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true }));
    await sleep(200);
    if (pop.isConnected && vis(pop) && e && e.isConnected) { e.click(); await sleep(200); }
  }
  // Các mục chọn trong bảng nổi — mỗi mục tính một lần (ô đánh dấu nằm trong nhãn, nhãn nằm trong mục menu…)
  const layMuc = pop => {
    const els = [...pop.querySelectorAll('input[type=checkbox],input[type=radio],[role=menuitemcheckbox],[role=menuitemradio],[role=menuitem],[role=option]')]
      .filter(x => vis(x) || vis(x.closest('label') || x.parentElement))
      .map(x => x.closest('[role=menuitemcheckbox],[role=menuitemradio],[role=menuitem],[role=option]') || x.closest('label') || x);
    const uniq = [...new Set(els)];
    return uniq.filter(a => !uniq.some(b => b !== a && b.contains(a)));
  };

  async function moBoLoc(man) {
    if (!C.kiemKeTruong || !C.moRongMuc) return;
    const lay = re => [...mainEl().querySelectorAll('button,[role=button]')].filter(e => vis(e) && !inDialog(e) && !trongMenu(e) && !e.closest('table,[role=grid]') && re.test(tenNut(e)));
    // 1) bảng lọc
    for (const t of [...new Set(lay(LOC).map(tenNut))].slice(0, 6)) {
      await kiemCo();
      const k = man + '|' + norm(t); if (DA_MO_LOC.has(k)) continue; DA_MO_LOC.add(k);
      const e = lay(LOC).find(x => tenNut(x) === t); if (!e) continue;
      const href0 = location.href;
      const pop = await moPop(e);
      if (pop) {
        // bảng lọc chỉ gồm các mục chọn → ghi thành MỘT trường lọc có danh sách lựa chọn
        const muc = layMuc(pop);
        const coONhap = pop.querySelector('input[type=text],input[type=search],input:not([type]),select,textarea,input[type=date]');
        if (muc.length >= 2 && !coONhap) {
          const ds = muc.map(x => txt(x)).filter(Boolean);
          const dup = ds.filter((x, i) => ds.indexOf(x) !== i);
          ghiTruong(mkTruong(man, 'bộ lọc', { nhan: t.replace(/:.*/, ''), nguon_nhan: 'chữ trên nút lọc', loai: 'chọn (bảng lọc)', so_lua_chon: ds.length, lua_chon: ds.slice(0, C.maxLuaChon).join('; ').slice(0, 800), gia_tri: /:/.test(t) ? t.split(':').slice(1).join(':').trim() : '', loi: [dup.length && 'lựa chọn trùng tên: ' + [...new Set(dup)].slice(0, 3).join(', '), strange(ds.join(' \n ')) && 'chữ lạ: ' + strange(ds.join(' \n '))].filter(Boolean).join(' | ') }), new Set());
        } else await quetVung(pop, man, 'bộ lọc «' + t + '»');
        await dongPop(pop, e);
      } else {
        await quetVung(mainEl(), man, null);    // bảng lọc mở ngay trên màn: chỉ thêm trường mới lộ ra
        if (location.href !== href0) { try { history.back(); } catch (x) {} await settle(); }
      }
    }
    // 2) bảng chọn cột: cột đang ẩn vẫn là trường của danh sách → ghi lại
    for (const t of [...new Set(lay(LOC_COT).map(tenNut))].slice(0, 2)) {
      await kiemCo();
      const k = man + '|cot|' + norm(t); if (DA_MO_LOC.has(k)) continue; DA_MO_LOC.add(k);
      const e = lay(LOC_COT).find(x => tenNut(x) === t); if (!e) continue;
      const pop = await moPop(e); if (!pop) continue;
      const local = new Set();
      for (const m of layMuc(pop)) {
        const inp = m.matches('input') ? m : m.querySelector('input[type=checkbox]');
        const dang = inp ? inp.checked : m.getAttribute('aria-checked') === 'true';
        const ten = txt(m).replace(/\s*trống ở trang này\s*$/i, '').trim();
        if (!ten) continue;
        ghiTruong(mkTruong(man, 'cột bảng', { nhan: ten, nguon_nhan: 'bảng chọn cột', loai: 'cột bảng', ghi_chu: dang ? 'đang hiện' : 'cột có sẵn nhưng đang ẩn' + (/trống ở trang này/i.test(txt(m)) ? ' (trống ở trang này)' : '') }), local);
      }
      await dongPop(pop, e);
    }
  }

  // Mở một hồ sơ cho MỖI trạng thái (theo nút lọc trạng thái có số đếm) — mỗi trạng thái có nút và form khác nhau
  const DEM = /^(.*?)\s+(\d[\d.]*)$/;
  const LOC_TT = /^(lọc|lọc trạng thái|trạng thái: .{1,50})$/i;
  const DA_TT = new Set();
  async function moHoSoTheoTrangThai(mid, path, man) {
    if (!C.kiemKeTruong || !C.moHoSoMoiTrangThai || !C.moHoSoDau) return;
    const nutLoc = () => [...mainEl().querySelectorAll('button,[role=button]')].find(e => vis(e) && !inDialog(e) && !trongMenu(e) && !e.closest('table,[role=grid]') && LOC_TT.test(tenNut(e)));
    let n = nutLoc(); if (!n) return;
    // cùng một danh sách (cùng đường dẫn) chỉ duyệt trạng thái một lần, dù đi tới từ menu hay từ tab
    const khoaTT = location.pathname + '|' + norm(tenNut(n));
    if (DA_TT.has(khoaTT)) return; DA_TT.add(khoaTT);
    let pop = await moPop(n); if (!pop) return;
    const opts = layMuc(pop).map(m => { const k = DEM.exec(txt(m)); return k ? { ten: k[1].trim(), dem: viNum(k[2]) } : null; })
      .filter(o => o && o.dem > 0 && !/^(toàn bộ|tất cả|mọi)/i.test(o.ten));
    await dongPop(pop, n);
    if (opts.length < 2) return;          // chỉ một trạng thái có dữ liệu: hồ sơ đầu đã đại diện
    for (const o of opts.slice(0, C.maxTrangThai)) {
      await kiemCo();
      await restore(mid, path);           // về danh sách gốc, bỏ lọc cũ
      n = nutLoc(); if (!n) break;
      pop = await moPop(n); if (!pop) break;
      const m = layMuc(pop).find(x => norm(txt(x)).startsWith(norm(o.ten)));
      if (!m) { await dongPop(pop, n); continue; }
      const inp = m.matches('input') ? m : m.querySelector('input');
      (inp || m).click(); await settle(300);
      await dongPop(pop, nutLoc());
      CO.tienDo = man + ' › trạng thái «' + o.ten + '»';
      try { await openFirstRow(mid, man + ' › «' + o.ten + '»', path); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; }
      // lọc kiểu đánh dấu nhiều lựa chọn: bỏ đánh dấu lại để lần sau không cộng dồn
      if (inp && inp.type === 'checkbox') {
        const n2 = nutLoc(); const p2 = n2 && await moPop(n2);
        const m2 = p2 && layMuc(p2).find(x => norm(txt(x)).startsWith(norm(o.ten)));
        const i2 = m2 && (m2.matches('input') ? m2 : m2.querySelector('input'));
        if (i2 && i2.checked) { i2.click(); await settle(200); }
        if (p2) await dongPop(p2, n2);
      }
    }
    await restore(mid, path);
  }

  /* --- 3.6: chế độ thăm dò — chỉ xem công cụ nhận ra cấu trúc thế nào, không bấm gì --- */
  if (C.__thamDo) {
    try {
      const rows = [], add = (muc, ket_qua, ok, goi_y) => rows.push({ '': ok ? '✔' : '⚠', muc, ket_qua, goi_y: ok ? '' : goi_y });
      const mo = e => !e ? '(không có)' : e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + ((e.getAttribute('class') || '').trim() ? '.' + e.getAttribute('class').trim().split(/\s+/).slice(0, 2).join('.') : '');
      const sb = menuTrai() || thanhTren(), mucMenu = sb ? [...sb.querySelectorAll('a[href],[role=link],[role=menuitem]')].filter(vis) : [];
      add('Lá chắn', LC && LC.som ? 'có từ đầu trang' : 'cài lúc dán Console', !!(LC && LC.som), 'Nút nghiệp vụ và tự chạy tiếp sẽ tắt; lệnh đi vòng (nếu có) được ghi lại');
      add('Thanh menu', sb ? mo(sb) + ' · ' + mucMenu.length + ' mục · vd: ' + mucMenu.slice(0, 4).map(txt).filter(Boolean).map(x => cut(x, 18)).join(', ') : '(không thấy)', !!sb && mucMenu.length >= 3, 'Không có menu trái / thanh điều hướng trên: công cụ sẽ đi theo link nội bộ trên trang đầu, không có link thì chỉ kiểm màn hiện tại');
      const m = mainEl(); add('Vùng chính', mo(m), m !== document.body, 'Đang dùng cả trang — menu/header có thể bị tính vào nội dung');
      const t = [...m.querySelectorAll('table')].filter(x => vis(x) && !inDialog(x)).sort((a, b) => b.rows.length - a.rows.length)[0];
      add('Bảng dữ liệu', t ? 'table · ' + t.querySelectorAll('tbody tr').length + ' dòng' : '(màn này không có)', true, '');
      const boxes = [...m.querySelectorAll('input[type=search],input[type=text],input:not([type])')].filter(e => vis(e) && /tìm|lọc|search|tra cứu|họ tên|mã|số/i.test(labelOf(e)));
      add('Ô tìm', boxes.length ? boxes.map(b => '"' + cut(labelOf(b), 30) + '"').join(', ') : '(màn này không có)', true, '');
      const tk = taiKhoan(); add('Tài khoản', tk || '(không nhận ra)', !!tk, 'Khai ita.dat({ dacTa: { vaiChon: "selector ô tên vai" } }) để kết quả tách đúng theo tài khoản');
      if (C.dacTa) add('Đặc tả quy trình', (C.dacTa.trangThai || []).length + ' trạng thái · ' + (C.dacTa.quyTac || []).length + ' quy tắc', true, '');
      add('Kiểm thiết kế / ngôn từ', (C.kiemThietKe ? 'bật' : 'tắt') + ' / ' + (C.kiemNgonTu ? 'bật' : 'tắt'), true, '');
      return rows;
    } finally { goHook(); }
  }

  /* --- chế độ quét tay: chỉ màn / hộp thoại đang mở, không duyệt menu --- */
  if (C.__chiManNay) {
    try {
      const dlg = topDialog();
      GOC = C.__tenMan || ('màn ' + location.pathname);
      await quetCoTab(() => (dlg && dlg.isConnected && vis(dlg)) ? dlg : mainEl(), GOC, dlg ? 'hộp thoại' : null);
    } finally { goHook(); }
    return TRUONG;
  }

  /* ---------- LỚP KIỂM QUY TRÌNH (chỉ đọc) ---------- */
  // Nhận ra vai đang đăng nhập
  function doccVai() {
    const d = C.dacTa; if (!d) return '';
    if (d.vaiChon) { const e = document.querySelector(d.vaiChon); if (e && vis(e)) return txt(e).slice(0, 60); }
    if (d.vaiText) { const m = (document.body.innerText || '').match(d.vaiText); if (m) return (m[1] || m[0]).trim().slice(0, 60); }
    return '';
  }
  // Trạng thái hồ sơ đang mở = từ khớp danh mục, ưu tiên chip/nhãn ngắn
  function doccTrangThai() {
    const d = C.dacTa; if (!d || !d.trangThai) return { tt: '', la: '' };
    const m = mainEl();
    const chips = [...m.querySelectorAll('[class*=status],[class*=Status],[class*=badge],[class*=tag],[class*=chip],[class*=label],[class*=state]')].filter(vis);
    for (const c of chips) { const t = txt(c); const hit = d.trangThai.find(s => norm(t) === norm(s) || norm(t).includes(norm(s))); if (hit) return { tt: hit, la: '' }; if (t && t.length < 24) { } }
    // không thấy trong chip: tìm trong toàn văn
    const text = m.innerText || '';
    const found = d.trangThai.find(s => new RegExp('(?<![\\p{L}])' + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'iu').test(text));
    // phát hiện chip trạng thái mang chữ KHÔNG nằm trong danh mục
    let la = '';
    for (const c of chips) { const t = txt(c); if (t && t.length < 24 && /trạng thái|status/i.test((c.className || '') + ' ' + (c.previousElementSibling ? txt(c.previousElementSibling) : '')) && !d.trangThai.some(s => norm(t).includes(norm(s)))) { la = t; break; } }
    return { tt: found || '', la };
  }
  // Nút hành động đang hiện trong vùng chính (không bấm)
  function nutHanhDong() {
    return [...mainEl().querySelectorAll('button,a[href],[role=button]')]
      .filter(e => vis(e) && !inDialog(e) && SKIP.test(txt(e)) && txt(e).length < 30)
      .map(txt);
  }
  function kiemQuyTrinh(label) {
    const d = C.dacTa; if (!d) return null;
    const vai = doccVai(), st = doccTrangThai();
    const nut = nutHanhDong();
    const loi = [];
    if (st.la) loi.push('trạng thái "' + st.la + '" không có trong danh mục');
    if (d.quyTac && st.tt) {
      const ap = d.quyTac.filter(q => norm(q.trangThai) === norm(st.tt) && (!q.vai || (q.vai instanceof RegExp ? q.vai.test(vai) : norm(vai).includes(norm(q.vai)))));
      for (const q of ap) {
        for (const b of (q.phaiCo || [])) if (!nut.some(n => norm(n).includes(norm(b)))) loi.push('thiếu nút "' + b + '" (' + st.tt + (vai ? ' · ' + vai : '') + ')');
        for (const b of (q.khongDuocCo || [])) if (nut.some(n => norm(n).includes(norm(b)))) loi.push('⚠ thừa nút "' + b + '" — vai này ở trạng thái này không được làm (' + st.tt + (vai ? ' · ' + vai : '') + ')');
      }
      if (!ap.length && d.quyTac.some(q => norm(q.trangThai) === norm(st.tt))) loi.push('có quy tắc cho "' + st.tt + '" nhưng không khớp vai "' + vai + '"');
    }
    if (d.quaHan && d.quaHan.nhan) {
      const text = mainEl().innerText || '';
      if (/quá hạn|trễ hạn|chậm/i.test(text) && !d.quaHan.nhan.test(text)) loi.push('hồ sơ có dấu hiệu trễ hạn nhưng không thấy nhãn quá hạn');
    }
    return { vai, trangThai: st.tt, nut: nut.join(', '), loi: loi.join(' | ') };
  }

  /* ---------- kiểm một màn ---------- */
  /* ---------- kiểm một màn ---------- */
  // [1.8] M1 (mức lỗi) — nguyên văn, dời từ phần «Phân loại mức độ» lên trước vòng kiểm để chụp ảnh màn lỗi (45-chup-anh.js) hỏi được mức ngay tại màn;
  // chụp ảnh chỉ ĐỌC mucDo / mucCua, không tự tính mức
  const CAO = ['api_loi', 'js_loi', 'du_lieu_nhay_cam'], TB = ['rong_nhung_api_loi', 'so_dong_vuot_tong', 'quy_trinh_loi', 'gia_loi_doc'], THAP = ['chu_la', 'phan_tram_vo_ly', 'van_dang_tai', 'tran_ngang', 'tieu_de_bi_cat', 'o_khong_nhan', 'truong_loi', 'wcag_loi', 'gio_khong_chuan'];
  // 3.6: chỉ THÊM khoá mới vào danh sách sẵn có — mức của khoá cũ giữ nguyên
  THAP.push('ma_enum_lo', 'cat_chu_khong_tooltip', 'chuoi_dai_khong_ngat', 'dinh_dang_ngay_tron', 'dinh_dang_so_tron', 'tieu_de_lech_menu', 'nut_chinh_nhieu');
  const CAN_XN = {
    nghi_ngo_so_lech: () => 'số trên màn có thể do giao diện tự tính',
    chan_ghi: v => String(v).split(' | ').every(x => x.startsWith('[công cụ bấm')) ? 'lệnh ghi do CÔNG CỤ bấm nút gửi ngay (không hỏi xác nhận) — không phải màn tự gửi' : 'màn tự gửi lệnh ghi khi chỉ mở xem — có thể là đánh dấu đã đọc/thống kê',
    api_loi: v => (String(v).split(' | ').every(x => /^404 /.test(x)) ? '404 có thể chỉ là "chưa có dữ liệu" — mở màn xem vùng đó hiển thị gì'
      : String(v).split(' | ').some(x => /^(401|419|440) /.test(x) && PHIEN_CON.has(dichVu(x.replace(/^\d+ /, '')))) ? '401 ở dịch vụ phụ, phiên chính vẫn còn — thường do cấu hình xác thực / quyền của dịch vụ đó' : ''),
    dinh_dang_so_tron: () => 'dấu chấm/phẩy có thể là số thập phân',
    tieu_de_lech_menu: () => 'tên khác nhưng có thể cùng nghĩa',
    nut_chinh_nhieu: () => 'kiểm bằng mắt nút nào là hành động chính',
  };
  const canXN = r => Object.keys(CAN_XN).filter(k => r[k]).map(k => { const x = CAN_XN[k](r[k]); return x ? k + ': ' + x : ''; }).filter(Boolean).join(' | ');
  const coXss = r => /XSS|5xx/.test((r.quy_trinh_loi || '') + (r.api_loi || ''));
  // [3.26.1] chỉ phép kiểm có căn cứ mới được tính mức; còn lại là «ghi nhận»
  const khongChac = (k, v) => !!(CAN_XN[k] && CAN_XN[k](v));   // [tầng] ITA không chắc → «Cần xem», không tính mức (chỉ hạ, không nâng)
  const coCC = (r, k) => r[k] && coCanCu(k, r[k]) && !khongChac(k, r[k]);
  const klCua = (k, v) => ketLuanCC(k, v, khongChac(k, v));
  // [1.1] lỗi WCAG lấy mức theo axe: critical → cao, serious → trung bình, còn lại → thấp (trước: luôn thấp)
  const wcagMuc = v => /\(nghiêm trọng nhất/.test(v) ? 'cao' : /\(nghiêm trọng[,)]/.test(v) ? 'trung bình' : 'thấp';
  const mucDo0 = r => (CAO.some(k => coCC(r, k)) || coXss(r) || /⚠/.test(r.quy_trinh_loi || '')) ? 'cao' : TB.some(k => coCC(r, k)) ? 'trung bình' : THAP.some(k => coCC(r, k)) ? 'thấp' : '';
  const HANG_MUC = { 'cao': 3, 'trung bình': 2, 'thấp': 1, '': 0 };
  const mucDo = r => { const a = mucDo0(r), b = coCC(r, 'wcag_loi') ? wcagMuc(r.wcag_loi) : ''; return HANG_MUC[b] > HANG_MUC[a] ? b : a; };
  const CHECK = [...CAO, ...TB, ...THAP, 'chan_ghi', 'nghi_ngo_so_lech'];
  const mucCua = (k, v) => !coCanCu(k, v) || khongChac(k, v) ? 'ghi nhận' : k === 'wcag_loi' ? wcagMuc(v) : CAO.includes(k) || (k === 'quy_trinh_loi' && /⚠/.test(v)) ? 'cao' : TB.includes(k) ? 'trung bình' : THAP.includes(k) ? 'thấp' : 'nghi ngờ';
  const PHAN_TU_AXE = new Map();   // [1.8] man → phần tử vi phạm axe nghiêm trọng, chỉ giữ tạm cho ảnh chụp, bỏ sau khi chụp; không vào AXE_KQ / điểm dừng / kết quả
  const CHUP = taoChup({ PANEL, sleep, nk, vis: e => vis(e), bangChinh: () => bangChinh(), mucDo, mucCua, CHECK, coCC });
  async function audit(name, ms, coTab) {
    try { const sg = chuKyMan(); if (!SIG_MAN.has(sg)) SIG_MAN.set(sg, name); } catch (e) {}   // [1.1]
    const main = mainEl(), text = main.innerText || '';
    const ae = apiErrs();
    const pct = [...new Set((text.match(/-?\d[\d.,]*\s?%/g) || []).filter(p => { const n = viNum(p); return n > 100 || n < 0; }))].slice(0, 4).join(', ');
    const nums = new Set();
    const walk = (o, d) => {
      if (d > 8 || o == null) return;
      if (typeof o === 'number') { nums.add(o); nums.add(Math.round(o)); }
      else if (typeof o === 'string' && /^-?\d+(\.\d+)?$/.test(o)) nums.add(+o);
      else if (Array.isArray(o)) { nums.add(o.length); o.slice(0, 500).forEach(x => walk(x, d + 1)); }
      else if (typeof o === 'object') Object.values(o).forEach(x => walk(x, d + 1));
    };
    LOG.forEach(l => walk(l.j, 0));
    const big = [...main.querySelectorAll('*')].filter(e => e.children.length === 0 && vis(e) && /^-?[\d.,]+$/.test(txt(e)) && parseFloat(getComputedStyle(e).fontSize) >= 22);
    const labOf = e => { let p = e.parentElement; for (let i = 0; p && p !== main && i < 4; p = p.parentElement, i++) { const t = txt(p); if (t.length > txt(e).length + 2) return t.slice(0, 45); } return ''; };
    const lech = big.map(e => ({ v: txt(e), n: viNum(txt(e)), lab: labOf(e) })).filter(k => !isNaN(k.n) && k.n >= 10 && LOG.length && !nums.has(k.n));
    const charts = [...main.querySelectorAll('svg')].filter(s => vis(s) && s.getBoundingClientRect().width > 80 && s.querySelectorAll('path,rect,circle').length >= 2);
    const chartClick = charts.filter(s => [...s.querySelectorAll('path,rect,circle')].some(pointer) || [...(s.parentElement.parentElement || s.parentElement).querySelectorAll('li,[class*=legend] *')].some(pointer)).length;
    const overflowTitles = [...main.querySelectorAll('h1,h2,h3,[class*=title]')].filter(e => vis(e) && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible').map(txt).slice(0, 3);
    const noLabel = [...main.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea')].filter(e => vis(e) && !inDialog(e) && !(e.getAttribute('aria-label') || e.getAttribute('aria-labelledby') || e.title || (e.id && document.querySelector('label[for="' + CSS.escape(e.id) + '"]')) || e.closest('label')));
    const out = output();
    const qt = kiemQuyTrinh(name);
    VISITED.add(location.pathname + location.search);
    // kiểm kê trường của màn (hoặc hộp thoại đang mở); coTab = quét cả tab con trong hồ sơ
    let soTruong = '', loiTruong = '';
    if (C.kiemKeTruong) {
      try {
        const n0 = TRUONG.length, dlg = topDialog();
        const layCont = () => (dlg && dlg.isConnected && vis(dlg)) ? dlg : mainEl();
        if (coTab || dlg) await quetCoTab(layCont, name, dlg ? 'hộp thoại' : null); else await quetVung(mainEl(), name, null);
        const moi = TRUONG.slice(n0); soTruong = moi.length || ''; loiTruong = moi.filter(f => f.loi).length || '';
      } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; }
    }
    // dữ liệu nhạy cảm hiện trên màn (ghi bản đã che)
    const ncam = timNhayCam(text);
    let them36 = { r: {}, tp: {} }; try { them36 = kiemThem(name, text); } catch (e) {}   // 3.6
    // [11b] KHUNG-CHUNG.KHONG_TREO_TAI: «không còn phần tử đang tải sau 10 giây» — còn đang tải thì chờ cho đủ 10 giây rồi xét lại
    let dangTai = isLoading(); if (dangTai) { const t0 = Date.now(), cho = Math.max(0, 10000 - (ms || 0)); while (isLoading() && Date.now() - t0 < cho) await sleep(250); dangTai = isLoading(); }
    let axeMan = null; try { const dl = topDialog(); axeMan = await chayAxe(name, dl && vis(dl) ? dl : null, true); } catch (e) {}   // [11a]
    const chanBl = BLOCK.splice(0).slice(0, 3);
    res.push(Object.assign({
      tab: name, url: location.pathname + location.search, tai_ms: ms, api: LOG.length,
      du_lieu_nhay_cam: ncam.map(x => x.loai + ' «' + cheMot(x.mau) + '»' + (x.so > 1 ? ' ×' + x.so : '')).join(' | '),
      api_loi: ae.slice(0, 4).join(' | '),
      api_cham: LOG.filter(l => l.ms > C.slowMs).map(l => Math.round(l.ms) + 'ms ' + l.u.replace(location.origin, '').split('?')[0].slice(0, 400)).slice(0, 3).join(' | '),   // [1.7.1] trước 50 ký tự: cắt giữa mã UUID
      chan_ghi: chanBl.join(' | '), chan_ghi_noi_dung: noiDungChan(chanBl),
      js_loi: ERR.slice(0, 2).join(' | ').slice(0, 220),
      chu_la: strange(text), phan_tram_vo_ly: pct,
      rong_nhung_api_loi: ae.length && out.empty ? 'Hiện "trống" trong khi API lỗi' : '',
      van_dang_tai: dangTai ? 'còn phần tử đang tải sau 10 giây' : '',
      tran_ngang: document.documentElement.scrollWidth > innerWidth + 2 ? (document.documentElement.scrollWidth - innerWidth) + 'px' : '',
      tieu_de_bi_cat: overflowTitles.join(' | '),
      wcag_loi: tomAxe(axeMan),   // [11a] vi phạm WCAG 2.2 A/AA theo axe-core
      o_khong_nhan: noLabel.length ? noLabel.length + ' ô: ' + noLabel.slice(0, 3).map(e => e.placeholder || e.name || e.tagName.toLowerCase()).join(', ') : '',
      bieu_do: charts.length ? chartClick + '/' + charts.length + ' bấm được' : '',
      so_dong: out.rows || '',
      so_dong_vuot_tong: (out.total != null && out.rows > out.total) ? out.rows + ' > ' + out.total : '',
      // SỬA LỖI 6: đổi tên, hạ xuống "nghi ngờ", không tính là lỗi nặng
      nghi_ngo_so_lech: lech.map(k => k.lab + ' = ' + k.v).slice(0, 5).join(' | ').slice(0, 260),
      // lớp quy trình
      quy_trinh_vai: qt ? qt.vai : '',
      quy_trinh_trang_thai: qt ? qt.trangThai : '',
      quy_trinh_loi: qt ? qt.loi : '',
      // kiểm kê trường
      so_truong: soTruong,
      truong_loi: loiTruong ? loiTruong + ' trường có lỗi (xem danh mục trường)' : '',
      // các nút đang hiện trên màn — để biết vì sao form không được mở (tên nút khác dự kiến, hoặc vai không có quyền)
      nut_tren_man: [...new Set([...mainEl().querySelectorAll('button,[role=button],a[class*=btn],a[class*=button]')]
        .filter(e => vis(e) && !inDialog(e) && !trongMenu(e) && !e.closest('table,[role=grid],nav')).map(tenNut).filter(x => x && x.length < 40))].slice(0, 20).join(' · '),
    }, them36.r));
    Object.defineProperty(res[res.length - 1], '__tp', { value: them36.tp, enumerable: false });   // 3.6: thành phần — để gom theo mẫu lỗi
    if (window.__itaShot) { try { res[res.length - 1].anh = await window.__itaShot(name); } catch (e) {} }
    // [1.8] chụp ảnh màn lỗi ngay lúc kiểm (M2–M4); không bao giờ ném lỗi, không đổi bản ghi
    if (window.__itaChup) { const dl = topDialog(); await CHUP.chupNeuLoi(res[res.length - 1], { goc: dl && vis(dl) ? dl : mainEl(), axe: PHAN_TU_AXE.get(name) || [] }); }
    PHAN_TU_AXE.delete(name);
  }

  /* ---------- tìm tab con ---------- */
  const TABCLS = /(^|[\s_-])(tabs?|tab-?(bar|list|nav|group|s)|segment(ed)?(-?control)?|chips?|pills?|filter-?(bar|chips|tabs|group)|toggle-?group|btn-group|button-group|sub-?nav|subnav)([\s_-]|$)/i;
  // [1.8.1] đường dẫn của mục menu trái đang kiểm. App chuyển mục menu sang trang con đầu (PMS «Cài đặt»: /87/settings → /87/settings/general)
  // thì các link anh em trong menu con của nội dung (/87/settings/agenda…) KHÔNG nằm dưới đường dẫn hiện tại → trước đây bị bỏ, cả menu con không được kiểm.
  // Chỉ áp ở TRANG ĐẦU của mục menu (trang app chuyển tới): trên trang chi tiết hồ sơ (/87/motions/5) link sang hồ sơ khác (/87/motions/6) không phải tab.
  let TUYEN_MUC = '', TRANG_MUC = '';
  const MENU_CON = new WeakSet();   // link của menu con nằm trong <nav>: là trang (vd «Xuất» → /87/settings/export), không xét chữ hành động
  function tabCands() {
    const m = mainEl(), nav = side(), set = new Set();
    m.querySelectorAll('[role=tab],[aria-pressed],[role=tablist] a,[role=tablist] button').forEach(e => set.add(e));
    m.querySelectorAll('[class]').forEach(c => { if (TABCLS.test(cls(c))) c.querySelectorAll(':scope > a, :scope > button, :scope > [role=button], :scope > li > a, :scope > li > button, :scope > div > a, :scope > div > button').forEach(e => set.add(e)); });
    m.querySelectorAll('a[href]').forEach(a => { let u; try { u = new URL(a.href, location.href); } catch (e) { return; } if (u.origin !== location.origin || a.closest('table,[role=grid],[role=row],[role=rowgroup]') || laTuyenMenu(u)) return; if ((u.pathname === location.pathname && u.search !== location.search) || u.pathname.startsWith(location.pathname.replace(/\/$/, '') + '/')) set.add(a);
      else if (TUYEN_MUC && TUYEN_MUC !== '/' && TRANG_MUC === location.pathname.replace(/\/+$/, '') && TRANG_MUC.startsWith(TUYEN_MUC + '/') && u.pathname !== location.pathname && u.pathname.startsWith(TUYEN_MUC + '/')) { set.add(a); if (a.closest('nav,[role=navigation]')) MENU_CON.add(a); } });   // [1.8.1] anh em dưới đường dẫn mục menu
    m.querySelectorAll('button').forEach(b => { if (/\s\d[\d.]*$/.test(txt(b)) && b.parentElement.querySelectorAll(':scope > button').length >= 2) set.add(b); });
    // [1.1] không phải tab: ô chỉ có số (ô lịch, số trang) và phần tử nằm trong lịch / phân trang
    return [...set].filter(e => vis(e) && !(nav && nav.contains(e)) && !inDialog(e) && !trongMenu(e) && !e.closest('table,thead,[role=grid]') && !/^\s*\d{1,4}\s*$/.test(txt(e))
      && !e.closest('[class*=calendar],[class*=Calendar],[class*=datepicker],[class*=date-picker],[class*=pagination],[class*=Pagination],[class*=paginator],[class*=pager]'));
  }
  // [1.1] link trỏ tới đúng đường dẫn của một mục menu (thẻ «điều hướng nhanh» trên trang chủ…) không phải tab: vòng menu sẽ ghé
  // [1.3] so CẢ đường dẫn + tham số: link có bộ lọc (/members?status=…) là màn khác mục menu (/members) — vẫn là tab («Xem danh sách» theo bộ lọc)
  const tuyenGon = x => { try { const u = new URL(x, location.href); return u.pathname.replace(/\/+$/, '') + u.search; } catch (e) { return String(x); } };
  const laTuyenMenu = u => { try { const p = u.pathname.replace(/\/+$/, '') + u.search; return p !== location.pathname.replace(/\/+$/, '') + location.search && menuItems.some(mi => mi.href && tuyenGon(mi.href) === p); } catch (e) { return false; } };
  // [1.1] chữ ký nội dung màn: bấm tab mà ra đúng nội dung một màn đã kiểm (thẻ số liệu và tab lọc cùng một bộ lọc) → không kiểm lại
  const SIG_MAN = new Map();
  const chuKyMan = () => location.pathname + '|' + bam(sigOf(mainEl()).slice(0, 20000));
  const keyOf = e => txt(e) + '|' + (e.getAttribute('href') || '');
  const findCand = k => tabCands().find(e => keyOf(e) === k);

  /* ---------- menu — SỬA LỖI 3: định danh theo đường dẫn, không theo chữ ---------- */
  // [1.4] nguồn menu theo thứ tự: menu trái → thanh điều hướng trên → link nội bộ trên trang đầu → chỉ màn hiện tại
  // (trước 1.4: không có menu trái thì dừng hẳn — app chỉ có thanh trên hoặc không có menu (ITIM, web tiếng Anh) không chạy được)
  const TRANG_DAU = location.pathname + location.search;
  const PHAM_VI_CH = phamViCuocHop();   // [1.7.2]
  const expandAll = async () => { const g0 = menuEl(); if (!g0) return; for (let k = 0; k < 3; k++) { const closed = [...g0.querySelectorAll('[aria-expanded=false]')].filter(vis); if (!closed.length) break; for (const g of closed) { try { g.click(); } catch (e) {} await sleep(120); } } };
  const MENU_SEL = 'a[href],[role=link],[role=menuitem],button,[class*=nav-item],[class*=menu-item],li';

  // Gắn mã định danh cho từng mục menu, kèm tên nhóm cha (để phân biệt mục trùng tên)
  const menuItems = [];
  let NGUON_MENU = '';
  function chuanBiMenu(goc) {
    let cand = [...goc.querySelectorAll('a[href]')];
    if (cand.length < 3) cand = [...goc.querySelectorAll(MENU_SEL)].filter(e => !e.querySelector('a,button,[role=menuitem]') || e.matches('a,button'));
    const seen = new Set(); let id = menuItems.length;
    for (const e of cand) {
      const t = txt(e).replace(/\s\d+$/, '');
      { const lg = e.closest('header,[class*=logo],[class*=brand]'); if (lg && lg !== goc && goc.contains(lg)) continue; }   // logo / header NẰM TRONG menu; thanh trên (17a) chính là header nên không bị bỏ
      if (!t || t.length > 60 || NAV_SKIP.test(t) || e.getAttribute('aria-expanded') !== null) continue;
      if (C.chiMenu && !C.chiMenu.test(t)) continue; if (C.boQuaMenu && C.boQuaMenu.test(t)) continue;
      // [1.7.2] bắt đầu trong cuộc họp: mục dẫn ra ngoài cuộc họp không bấm (bấm là rời cuộc họp, mất menu, các mục sau không mở được)
      if (PHAM_VI_CH && e.getAttribute('href') && !trongPhamVi(PHAM_VI_CH, e.getAttribute('href'))) { skipped.push({ man: '(tìm menu)', chu: t, ly_do: 'mục menu dẫn ra ngoài cuộc họp ' + PHAM_VI_CH + ' (' + e.getAttribute('href') + '): bấm vào là rời cuộc họp — không kiểm trong lần chạy này; muốn kiểm màn đó, dán công cụ ở màn đó' }); continue; }
      // tên nhóm cha gần nhất (nếu menu có nhóm)
      let nhom = ''; for (let p = e.parentElement, i = 0; p && p !== goc && i < 6; p = p.parentElement, i++) { const h = p.querySelector(':scope > [aria-expanded], :scope > .group-title, :scope > [class*=group], :scope > [class*=heading]'); if (h && h !== e) { nhom = txt(h).replace(/\s\d+$/, '').replace(/\s*của tôi\s*$/i, '').trim(); break; } }   // [S1] bỏ nhãn động
      const ten = nhom && nhom !== t ? nhom + ' › ' + t : t;
      const key = (e.getAttribute('href') || '') + '|' + ten;
      if (seen.has(key)) continue; seen.add(key);
      const mid = 'm' + (id++); try { e.dataset.itaMenu = mid; } catch (x) {}
      menuItems.push({ mid, ten, href: e.getAttribute('href') || '' });
    }
  }
  // [1.4] không có menu: link nội bộ trên trang đầu (một lần mỗi đường dẫn + tham số), bỏ link hành động / nguy hiểm / trong bảng
  function chuanBiLienKet() {
    const daCo = new Set([TRANG_DAU.replace(/\/+$/, '')]); let id = menuItems.length, boQua = 0;
    menuItems.push({ mid: 'm' + (id++), ten: (txt(document.querySelector('h1') || document.createElement('i')) || document.title || 'Trang đầu').slice(0, 60), href: TRANG_DAU, dau: true });
    for (const a of linkNoiBo(document.body)) {
      if (a.closest('table,[role=grid],[role=row],#' + PANEL)) continue;
      const t = txt(a).replace(/\s\d+$/, ''), u = new URL(a.getAttribute('href'), location.href), k = u.pathname.replace(/\/+$/, '') + u.search;
      if (!t || t.length > 60 || daCo.has(k)) continue;
      if (NAV_SKIP.test(t) || SKIP_DAU.test(t) || duongHanhDong(a) || duongNguyHiem(a)) { skipped.push({ man: '(tìm menu)', chu: t, ly_do: 'link hành động: không dùng làm mục menu' }); boQua++; continue; }
      if (C.chiMenu && !C.chiMenu.test(t)) continue; if (C.boQuaMenu && C.boQuaMenu.test(t)) continue;
      daCo.add(k); const mid = 'm' + (id++); try { a.dataset.itaMenu = mid; } catch (x) {}
      menuItems.push({ mid, ten: t, href: a.getAttribute('href'), lienKet: true });
      if (menuItems.length >= 41) break;   // trang đầu + tối đa 40 link
    }
  }
  if (menuTrai()) { MENU_KIEU = 'trai'; await expandAll(); chuanBiMenu(side()); NGUON_MENU = 'menu trái'; }
  else if (thanhTren()) { MENU_KIEU = 'tren'; await expandAll(); chuanBiMenu(thanhTren()); NGUON_MENU = 'thanh điều hướng trên'; }
  else if (side()) { MENU_KIEU = 'trai'; chuanBiMenu(side()); NGUON_MENU = 'menu trái (ít mục)'; }   // giữ cách cũ: khối menu trái có mục không phải a/button
  if (!menuItems.length) {
    MENU_KIEU = 'lien-ket'; chuanBiLienKet();
    if (menuItems.length > 1) NGUON_MENU = 'link nội bộ trên trang đầu (không có menu trái / thanh điều hướng trên)';
    else { MENU_KIEU = 'man'; NGUON_MENU = 'chỉ màn hiện tại (không có menu, không có link nội bộ)'; }
  }
  console.log('[ita] Nguồn menu: ' + NGUON_MENU + ' — ' + menuItems.length + ' mục');
  const findByMid = mid => { const g = menuEl(); return (g && g.querySelector('[data-ita-menu="' + mid + '"]')) || document.querySelector('[data-ita-menu="' + mid + '"]'); };
  // [1.4] về trang đầu bằng điều hướng trong app (pushState + popstate, như hồ sơ mẫu); app không nghe popstate thì không về được
  async function veTrangDau() {
    if (location.pathname + location.search === TRANG_DAU) return true;
    try { history.pushState({}, '', TRANG_DAU); dispatchEvent(new PopStateEvent('popstate', { state: {} })); } catch (e) {}
    await settle(200); return location.pathname + location.search === TRANG_DAU;
  }
  async function openMenu(mid) {
    const mi = menuItems.find(x => x.mid === mid) || {};
    if (mi.dau || MENU_KIEU === 'man') { const ok = await veTrangDau(); if (ok) nk('mở menu', mi.ten || TRANG_DAU); return ok; }
    let it = findByMid(mid);
    // link nằm ở trang đầu: về trang đầu rồi tìm lại — theo đường dẫn + chữ, vì app dựng lại trang thì mất dấu data-ita-menu
    if (!it && mi.lienKet) { await veTrangDau(); it = findByMid(mid) || linkNoiBo(document.body).find(a => a.getAttribute('href') === mi.href && txt(a).replace(/\s\d+$/, '') === mi.ten && !a.closest('table,[role=grid],#' + PANEL)) || null; }
    if (!it) { await expandAll(); it = findByMid(mid); }
    // [1.7.2] lỡ rời trang (một nút / mục menu dẫn ra ngoài) thì mất menu: quay về trang bắt đầu, chờ menu dựng lại rồi tìm theo đường dẫn + chữ
    // (app dựng lại menu thì mất dấu data-ita-menu). Trước 1.7.2: không thấy là bỏ luôn, mọi mục sau cũng «không mở được».
    if (!it && !mi.lienKet && await veTrangDau()) {   // đã ở trang bắt đầu thì veTrangDau trả true ngay: menu có thể chỉ mất dấu gắn do app dựng lại
      const chu = (mi.ten || '').split(' › ').pop();
      for (let k = 0; k < 12 && !it; k++) {
        await sleep(250); await expandAll();
        it = findByMid(mid) || [...(menuEl() || document).querySelectorAll('a[href]')].find(a => a.getAttribute('href') === mi.href && txt(a).replace(/\s\d+$/, '') === chu) || null;
      }
      if (it) { try { it.dataset.itaMenu = mid; } catch (x) {} nk('quay về trang bắt đầu', TRANG_DAU + ' → tìm lại «' + chu + '»'); }
    }
    if (!it) return false;
    it.scrollIntoView({ block: 'center' }); nk('mở menu', txt(it).slice(0, 80)); it.click();
    // ứng dụng hỏi "rời trang khi chưa lưu?" (do form vừa mở để kiểm kê) → đồng ý rời, không lưu
    await sleep(200);
    const d = topDialog();
    if (d && txt(d).length < 300 && /rời|thoát|chưa lưu|không lưu|thay đổi/i.test(txt(d))) {
      const ok = [...d.querySelectorAll('button')].filter(vis).find(b => /^(đồng ý|có|ok|rời đi|thoát|bỏ thay đổi|không lưu|yes)$/i.test(txt(b)));
      if (ok) { ok.click(); await sleep(250); }
    }
    return true;
  }
  /* ---------- [bước 2] giả lỗi đọc dữ liệu (trạng thái lỗi / mất mạng) ----------
   * Màn đã kiểm xong: rời sang mục khác, làm hỏng các lệnh GET dữ liệu RIÊNG của màn (như mất mạng), mở lại màn, xem màn phản ứng.
   * Chỉ đọc: lệnh hỏng không tới máy chủ. Không dùng settle() (nó coi màn báo lỗi là màn sập) — màn báo lỗi ở đây là kết quả ĐÚNG. */
  const GLD = [], DEM_DUONG = new Map();   // DEM_DUONG: đường GET → số màn đã gọi (gọi ở ≥ 2 màn trước = dùng chung: phiên, cấu hình → không làm hỏng)
  // ponytail: đoán đường «phiên / cấu hình» theo tên cho màn đầu tiên (chưa có màn trước để đếm); app đặt tên khác thì dựa vào bộ đếm từ màn thứ 3
  const DUONG_CHUNG = /auth|login|logout|session|token|who-?am-?i|\/me\b|user|profile|permission|quyen|config|setting|i18n|locale|translat|notif|thong-?bao|health|ping|version/i;
  const BAO_LOI = /lỗi|không (thể )?(tải|kết nối|lấy|truy cập)|thất bại|thử lại|mất kết nối|ngoại tuyến|gián đoạn|error|failed|try again|offline|network|unable/i;
  const choYenGL = async () => {
    const t0 = Date.now(); await sleep(400);
    while (Date.now() - t0 < C.waitMax && (inflight > 0 || pendingJson > 0 || Date.now() - lastNet < C.idle)) { if (CO.dung) throw DUNG; await sleep(150); }
    const t1 = Date.now(); while (isLoading() && Date.now() - t1 < 10000) { if (CO.dung) throw DUNG; await sleep(250); }
    return !isLoading();
  };
  async function thuLoiDoc(mi, r0) {
    const ghi = (kq, qs) => GLD.push({ man: mi.ten, kq, quan_sat: qs });
    const doc = [...new Set(LOG.filter(l => /^GET$/i.test(l.m || 'GET') && l.j != null && l.s >= 200 && l.s < 300 && !/\.(js|mjs|css|png|jpe?g|gif|svg|woff2?|ttf|ico|map)$/i.test(duongCua(l.u))).map(l => duongCua(l.u)))];
    const rieng = doc.filter(d => (DEM_DUONG.get(d) || 0) < 2 && !DUONG_CHUNG.test(d));
    doc.forEach(d => DEM_DUONG.set(d, (DEM_DUONG.get(d) || 0) + 1));
    if (!rieng.length) return ghi('CHƯA THỬ', doc.length ? 'màn chỉ đọc dữ liệu qua đường dùng chung (phiên, cấu hình): làm hỏng sẽ hỏng cả app' : 'màn không đọc dữ liệu JSON qua fetch / XHR (có thể qua WebSocket hoặc dữ liệu có sẵn): ITA không giả lỗi được');
    const khac = danhSach.find(x => x.mid !== mi.mid && x.ten !== mi.ten && !SAP_TEN.has(x.ten));
    if (!khac || !(await openMenu(khac.mid))) return ghi('CHƯA THỬ', 'không rời được màn để mở lại');
    await choYenGL();
    const thay = [], panel = document.getElementById('ita-panel-host');
    const mo = new MutationObserver(ms => { for (const x of ms) for (const n of x.addedNodes) { const el = n.nodeType === 1 ? n : n.parentElement; if (!el || (panel && panel.contains(el))) continue;
      const t = (n.innerText || n.textContent || '').trim(); if (t && t.length < 300 && BAO_LOI.test(t)) thay.push(t.replace(/\s+/g, ' ').slice(0, 80)); } });
    const err0 = ERR.length, api0 = DEM_API, ne0 = DEM_NETERR;
    GIA_LOI = { duong: new Set(rieng), trung: 0 };
    try {
      mo.observe(document.body, { childList: true, subtree: true });
      if (!(await openMenu(mi.mid))) return ghi('CHƯA THỬ', 'không mở lại được màn');
      const het = await choYenGL();
      const o = output(), trang = (o.text || '').replace(/\s+/g, '').length < 20 && !o.rows;
      const baoLoi = thay.length ? thay[0] : ((o.text || '').split('\n').find(d => d.length < 200 && BAO_LOI.test(d)) || '');
      const dsHong = [...GIA_LOI.duong].slice(0, 3).join(', ') + (GIA_LOI.duong.size > 3 ? '…' : '');
      if (!GIA_LOI.trung) return ghi('CHƯA THỬ', 'mở lại màn, app không đọc lại dữ liệu (dùng dữ liệu đã nhớ) — không có lệnh nào để làm hỏng');
      let v = '';
      if (!het) v = 'treo «đang tải» quá 10 giây sau khi lệnh đọc đã thất bại';
      else if (o.empty && !baoLoi) v = 'hiện «trống» khi tải dữ liệu thất bại';
      else if (trang && !baoLoi) v = 'màn trắng khi tải dữ liệu thất bại';
      else if (!baoLoi) v = 'không thấy thông báo lỗi khi tải dữ liệu thất bại (màn có thể đang hiện dữ liệu cũ)';
      const qs = 'làm hỏng ' + GIA_LOI.trung + ' lệnh đọc (' + dsHong + ')';
      if (!v) return ghi('ĐẠT', qs + ' → màn báo: «' + baoLoi + '»');
      const row = res.slice(r0).find(r => r.tab === mi.ten) || res[r0];
      if (row) row.gia_loi_doc = v;
      ghi(coCanCu('gia_loi_doc', v) ? 'SAI' : 'CẦN XEM', qs + ' → ' + v);
    } finally {
      mo.disconnect(); GIA_LOI = null; ERR.length = err0; DEM_API = api0; DEM_NETERR = ne0;
      // trả màn về bình thường để mục sau không gặp màn báo lỗi do công cụ gây ra
      if (await openMenu(mi.mid)) { await choYenGL(); if (coManLoi()) VUA_PHUC_HOI = mi.ten; }
    }
  }
  async function restore(mid, path) { if (!(await openMenu(mid))) return false; await settle(); for (const k of path) { const e = findCand(k); if (!e) return false; e.click(); await settle(); } return true; }

  /* ---------- duyệt tab nhiều tầng ---------- */
  // [1.4] danh sách không xếp thành bảng (thẻ, hàng div): nhiều link CÙNG CHỮ trỏ ≥ 2 đường dẫn khác nhau = link mở từng mục.
  // Trả Map chữ → [link theo thứ tự trên màn]. Cùng đường dẫn, chỉ khác tham số lọc («Xem danh sách» ?status=…) không tính: đó là tab lọc.
  const nhomLinkMuc = ds => { const m = new Map();
    for (const a of ds) { if (!a.matches('a[href]')) continue; const t = txt(a); if (!t || t.length > 50) continue;
      let p; try { const u = new URL(a.getAttribute('href'), location.href); if (u.origin !== location.origin) continue; p = u.pathname.replace(/\/+$/, ''); } catch (e) { continue; }
      const g = m.get(t) || []; g.push({ a, p }); m.set(t, g); }
    for (const [t, g] of m) if (new Set(g.map(x => x.p)).size < 2) m.delete(t); else m.set(t, g.map(x => x.a));
    return m; };
  // link mở mục đầu của danh sách dạng thẻ: nhóm đông nhất, bỏ link hành động / trong bảng / menu / hộp thoại
  const linkMucDau = () => { const ds = [...mainEl().querySelectorAll('a[href]')].filter(a => vis(a) && !inDialog(a) && !trongMenu(a) && !a.closest('table,[role=grid]') && !SKIP.test(txt(a)) && !duongHanhDong(a));
    const g = [...nhomLinkMuc(ds).values()].sort((x, y) => y.length - x.length)[0]; return g ? g[0] : null; };
  async function explore(mid, path, label, depth, known) {
    const here = tabCands(); const keys = [], lap = nhomLinkMuc(here), daGhiLap = new Set();
    for (const e of here) {
      const k = keyOf(e), t = txt(e);
      if (known.has(k)) continue; known.add(k);
      if (!t || t.length > 50) continue;
      // bản 3.5: link không còn được miễn; chỉ tab trạng thái ("Đã huỷ 2", role=tab…) được vào dù có chữ hành động
      const laTabTT = MENU_CON.has(e) || e.matches('[role=tab]') || !!e.closest('[role=tablist]') || /^(đã|chờ|đang|chưa|quá hạn|sắp|hết|bị|tất cả)(\s|$)/i.test(canon(t)) || /\s\d[\d.]*$/.test(t);
      if (NAV_SKIP.test(t)) { skipped.push({ man: label, chu: t, ly_do: 'đăng xuất' }); continue; }
      if (duongHanhDong(e)) { skipped.push({ man: label, chu: t, ly_do: 'đường dẫn hành động' }); continue; }
      if ((e.matches('a[href]') ? SKIP_DAU.test(t) : SKIP.test(t)) && !laTabTT) { skipped.push({ man: label, chu: t, ly_do: 'nút/link hành động' }); continue; }   // [1.1] link: chỉ xét chữ đầu
      // [1.4] link mở từng mục của danh sách dạng thẻ (mỗi thẻ một nút cùng chữ → /…/<mã mục>/…): không phải tab; mục đầu mở ở openFirstRow như hồ sơ đầu
      if (lap.has(t)) { if (!daGhiLap.has(t)) { daGhiLap.add(t); skipped.push({ man: label, chu: t, ly_do: 'link mở từng mục của danh sách (' + lap.get(t).length + ' link cùng chữ, khác đường dẫn): không coi là tab, mục đầu mở như hồ sơ đầu' }); } continue; }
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
      const name = label + ' › ' + (/^(xem|xem danh sách|xem tất cả|chi tiết)$/i.test(t0) && hf ? t0 + ' (' + boGoc(hf) + ')' : t0);
      if (SAP_TEN.has(name) || (hf && SAP_TUYEN.has(chuanTuyen(hf)))) { const sx = SAP.find(x => x.man === name || x.duong_dan === chuanTuyen(hf)) || {}; skipped.push({ man: label, chu: t0, ly_do: 'màn sập ở lần trước (' + (sx.duong_dan || '') + ')' + (sx.loi_da_biet ? ' — LỖI ĐÃ BIẾT ' + sx.loi_da_biet.ma : '') + ' — bỏ qua' }); continue; }
      HIENTAI = name;
      resetLog(); nk('mở tab', name); e.click(); const ms = await settle();
      { const sg = chuKyMan(), cu = SIG_MAN.get(sg); if (cu && cu !== name) { skipped.push({ man: label, chu: t0, ly_do: 'nội dung trùng màn «' + cu + '» (cùng đường dẫn, cùng nội dung): không kiểm lại' }); nk('màn trùng', name + ' = ' + cu); continue; } }   // [1.1]
      await audit(name, ms); CO.tienDo = name;
      await closeDialog();
      await moCacForm(mid, [...path, k], name);   // form riêng của tab (nếu có)
      // mở hồ sơ đầu của tab (tab "Chờ duyệt 3", "Bị trả lại 1"… có nút và form khác tab chính); bỏ tab đếm 0
      if (C.kiemKeTruong && C.moHoSoMoiTrangThai && C.moHoSoDau && !/\s0$/.test(t0)) {
        try { await openFirstRow(mid, name, [...path, k]); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }
        // tab có nút lọc trạng thái riêng (vd "Vụ việc ứng phó", "Văn bản đi"): mở thêm hồ sơ theo từng trạng thái
        try { await moHoSoTheoTrangThai(mid, [...path, k], name); } catch (x) { if (x === DUNG || x === SAP_MAN) throw x; }
      }
      if (depth < C.doSauTab) await explore(mid, [...path, k], name, depth + 1, known);
    }
  }
  async function closeDialog() { if (topDialog()) await dongForm(location.href, null, []); }

  /* ---------- mở hồ sơ đầu tiên — SỬA LỖI 4: quay lại bằng restore, không history.back ---------- */
  // path: chuỗi tab để trở lại đúng danh sách (mở hồ sơ ở từng tab / từng trạng thái)
  // Cột trạng thái của danh sách (Trạng thái / Tình trạng / Chặng): dùng để mở thêm một hồ sơ cho mỗi trạng thái khi màn không có nút lọc trạng thái
  const COT_TT = /^(trạng thái|tình trạng|chặng|trạng thái hồ sơ)$/i;
  const bangChinh = () => [...mainEl().querySelectorAll('table')].filter(x => vis(x) && !inDialog(x)).sort((a, b) => b.rows.length - a.rows.length)[0];
  const cotTT = t => { if (!t) return -1; const th = [...t.querySelectorAll('thead th, thead td')]; return th.findIndex(x => COT_TT.test(txt(x).trim())); };
  // chỉ lấy dòng đầu của ô (ô trạng thái hay có thêm dòng loại hồ sơ bên dưới: "Đã nộp đơn / Ốm đau")
  const ttDong = (r, i) => { if (i < 0 || !r.cells[i]) return ''; const c = r.cells[i]; const t = String(c.innerText || c.textContent || '').split(/\n/).map(x => x.trim()).filter(Boolean)[0] || ''; return t.replace(/\s+/g, ' ').slice(0, 60); };
  // mở một hồ sơ (dòng bảng / thẻ), kiểm, mở form trên trang hồ sơ, rồi về lại danh sách. false: không mở được
  async function moHoSoDau(target, mid, path, label) {
    if (SAP_TEN.has(label + ' › [hồ sơ đầu]')) { skipped.push({ man: label, chu: '[hồ sơ đầu]', ly_do: 'lần trước hồ sơ này làm ứng dụng báo lỗi / tải lại — bỏ qua' }); return false; }
    HIENTAI = label + ' › [hồ sơ đầu]';
    const before = location.href; resetLog(); nk('mở hồ sơ', label + ' — ' + txt(target).slice(0, 60)); target.click(); const ms = await settle();
    if (location.href === before && !topDialog()) return false;
    await audit(label + ' › [hồ sơ đầu]', ms, true); CO.tienDo = label + ' › [hồ sơ đầu]';   // true: quét cả các tab trong hồ sơ
    // nút trên trang hồ sơ (Sửa thông tin…, Ghi nhận…, Phê duyệt, Trả lại…) — mở form từng bước rồi đóng
    if (location.href !== before && !topDialog()) { try { await moCacForm(null, [], label + ' › [hồ sơ đầu]'); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; } }
    await closeDialog();
    // về lại danh sách: lùi một bước (giữ bộ lọc đang chọn); không được thì mở lại bằng menu + tab
    if (location.href !== before) { try { history.back(); } catch (x) {} await settle(); }
    if (location.href !== before) await restore(mid, path);
    return true;
  }
  async function openFirstRow(mid, label, path = [], chiTT = null) {
    const layDong = () => {
      const t = bangChinh();
      const ds = t ? [...t.querySelectorAll('tbody tr')].filter(r => vis(r) && r.cells.length > 1) : [];
      if (chiTT == null) return ds[0];
      const i = cotTT(t); return ds.find(r => ttDong(r, i) === chiTT);
    };
    let row = layDong();
    if (!row) { const a = chiTT == null && linkMucDau(); if (a) await moHoSoDau(a, mid, path, label); return; }
    // ghi trạng thái của hồ sơ vào tên màn («…»), để đối chiếu đặc tả biết hồ sơ đang ở chặng nào
    const iTT = cotTT(bangChinh()), ttRow = ttDong(row, iTT);
    const labelGoc = label;
    if (ttRow && !/«[^»]+»$/.test(label)) label = label + ' › «' + ttRow + '»';
    // form Sửa của dòng đầu (thường có trường khác form Thêm mới và có giá trị điền sẵn)
    if (C.kiemKeTruong && C.moFormDeKiemKe && (chanGhi || GHI_TICH)) {
      const sua = [...row.querySelectorAll('button,a,[role=button],[title],[aria-label]')].find(e => vis(e) && khopNut(e, /^(sửa|chỉnh sửa|cập nhật|sửa thông tin|edit)$/i));
      if (sua) {
        try { await moVaQuetForm(sua, mid, path, label, 'form «' + tenNut(sua) + '» dòng đầu'); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; }
        row = layDong(); if (!row) { await restore(mid, path); row = layDong(); }
        if (!row) return;
      }
    }
    const link = [...row.querySelectorAll('a[href]')].find(a => !SKIP.test(txt(a)) && !duongHanhDong(a));
    const target = link || (pointer(row.cells[0]) || pointer(row) ? (row.cells[1] || row.cells[0]) : null);
    if (!target || !(await moHoSoDau(target, mid, path, label))) return;
    // danh sách có cột trạng thái mà không có nút lọc trạng thái: mở thêm một hồ sơ cho mỗi trạng thái khác (tối đa maxTrangThai)
    // màn có nút lọc trạng thái thì moHoSoTheoTrangThai đã mở theo từng trạng thái: không mở lặp
    const coLocTT = [...mainEl().querySelectorAll('button,[role=button]')].some(e => vis(e) && !inDialog(e) && !trongMenu(e) && LOC_TT.test(tenNut(e)));
    if (chiTT == null && iTT >= 0 && C.moHoSoMoiTrangThai && !coLocTT && !/«[^»]+»$/.test(labelGoc)) {
      const t = bangChinh(), i = cotTT(t);
      const cacTT = [...new Set((t ? [...t.querySelectorAll('tbody tr')] : []).filter(r => vis(r) && r.cells.length > 1).map(r => ttDong(r, i)).filter(Boolean))]
        .filter(x => x !== ttRow).slice(0, Math.max(0, (C.maxTrangThai || 6) - 1));
      for (const st of cacTT) {
        await kiemCo();
        CO.tienDo = labelGoc + ' › hồ sơ «' + st + '»';
        try { await openFirstRow(mid, labelGoc + ' › «' + st + '»', path, st); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; }
      }
    }
  }

  /* ---------- thử ô nhập / ô chọn ---------- */
  /* ---------- [1.4] bước 17c: bất biến của danh sách — sắp xếp, phân trang (chỉ đọc: bấm tiêu đề cột, nút trang) ----------
   * Căn cứ là chính màn: dòng «Tổng N», mũi tên aria-sort, danh sách trước khi bấm. Lệnh lấy dữ liệu bị bộ chặn ghi chặn → CHƯA KIỂM. */
  const MAX_COT_SAP = 2, MAX_TRANG = 5;
  const chupDS = () => { const t = bangChinh(), o = output(); const rows = t ? [...t.querySelectorAll('tbody tr')].filter(r => vis(r) && r.cells.length > 1) : []; return { t, rows, chu: rows.map(r => [...r.cells].map(c => txt(c)).join(' · ')), total: o.total, n: rows.length }; };
  const ghiBB = (kq, man, phep, dt, qs, cc) => B17.bb.push({ kq, man, phep, doi_tuong: dt, quan_sat: qs, can_cu: cc });
  const giongThuTu = (a, b) => a.length === b.length && a.every((x, k) => x === b[k]);
  const giongTapHop = (a, b) => giongThuTu(a.slice().sort(), b.slice().sort());
  // kiểu cột theo giá trị: số, ngày (dd/mm/yyyy [hh:mm], yyyy-mm-dd), chữ
  const NGAY_VN = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/, NGAY_ISO = /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2}))?/;
  function giaTriCot(ds) {
    const v = ds.map(x => x.split(/\n/)[0].trim()).filter(Boolean);
    if (v.length && v.every(x => /^-?[\d.,]+\s?%?$/.test(x))) return { kieu: 'số', v: v.map(viNum) };
    if (v.length && v.every(x => NGAY_VN.test(x))) return { kieu: 'ngày', v: v.map(x => { const m = NGAY_VN.exec(x); return Date.UTC(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)); }) };
    if (v.length && v.every(x => NGAY_ISO.test(x))) return { kieu: 'ngày', v: v.map(x => { const m = NGAY_ISO.exec(x); return Date.UTC(+m[1], m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0)); }) };
    return { kieu: 'chữ', v };
  }
  const SS_VI = new Intl.Collator('vi', { sensitivity: 'base', numeric: true }).compare, SS_MA = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const theoThuTu = (v, ss, chieu) => v.every((x, k) => !k || (chieu > 0 ? ss(v[k - 1], x) <= 0 : ss(v[k - 1], x) >= 0));
  // xét thứ tự một cột: trả { ok, chieu, ghiChu }
  function xetThuTu(chuCot, aria) {
    const { kieu, v } = giaTriCot(chuCot);
    if (new Set(v.map(String)).size < 3) return { ok: null, ghiChu: 'cột có ít hơn 3 giá trị khác nhau trên trang' };
    const ss = kieu === 'chữ' ? SS_VI : (a, b) => a - b;
    const chieuCan = aria === 'ascending' ? [1] : aria === 'descending' ? [-1] : [1, -1];
    for (const c of chieuCan) if (theoThuTu(v, ss, c)) return { ok: true, chieu: c, kieu };
    if (kieu === 'chữ') for (const [ss2, ten] of [[SS_MA, 'bảng mã (chữ hoa trước, «Đ» sau «Z»)'], [(a, b) => SS_MA(a.toLowerCase(), b.toLowerCase()), 'bảng mã không phân biệt hoa thường']])
      for (const c of chieuCan) if (theoThuTu(v, ss2, c)) return { ok: 'ma', chieu: c, kieu, ghiChu: 'theo ' + ten + ', không theo thứ tự chữ cái tiếng Việt' };
    return { ok: false, kieu, chieuCan };
  }
  const nutSapXep = th => th.querySelector('button,[role=button],a') || th;
  const coSapXep = th => th.hasAttribute('aria-sort') || /sort/i.test(cls(th)) || !!th.querySelector('[class*=sort],[class*=Sort],[aria-sort]') || (!!th.querySelector('button') && !th.querySelector('input'));
  async function bamChoDoi(el) { const b0 = BLOCK.length; resetLog(); el.click(); await settle(300); return { chan: BLOCK.length > b0 ? BLOCK.slice(b0, b0 + 1).join('') : '', loi: apiErrs()[0] || '' }; }
  async function kiemSapXep(mid, path, label) {
    const d0 = chupDS(); if (!d0.t || d0.n < 3) return;
    const ths = [...d0.t.querySelectorAll('thead th,thead [role=columnheader]')].filter(th => vis(th) && txt(th) && coSapXep(th));
    const coPhanTrang = d0.total != null && d0.total > d0.n;
    for (const th0 of ths.slice(0, MAX_COT_SAP)) {
      await kiemCo();
      const ten = txt(th0).slice(0, 40), idx = th0.cellIndex, dt = 'cột «' + ten + '»';
      const ccGoc = 'tiêu đề cột có nút sắp xếp' + (th0.hasAttribute('aria-sort') ? ' (aria-sort)' : '') + '; danh sách trước khi bấm' + (d0.total != null ? '; dòng «Tổng ' + d0.total + '» của màn' : '');
      let doi = false, ketLuan = null;
      for (let lan = 1; lan <= 2 && !ketLuan; lan++) {
        const th = [...(bangChinh() || d0.t).querySelectorAll('thead th,thead [role=columnheader]')].find(x => txt(x).slice(0, 40) === ten); if (!th) { ketLuan = ['CHƯA KIỂM', 'không tìm lại được tiêu đề cột sau lần bấm ' + (lan - 1)]; break; }
        const r = await bamChoDoi(nutSapXep(th)); nk('sắp xếp', label + ' › ' + ten + ' (lần ' + lan + ')');
        if (r.chan) { ketLuan = ['CHƯA KIỂM', 'lệnh lấy dữ liệu bị bộ chặn ghi chặn: ' + r.chan]; break; }
        const d = chupDS(); if (!d.t) { ketLuan = ['LỆCH', 'bấm sắp xếp, bảng biến mất' + (r.loi ? ' (API lỗi: ' + r.loi + ')' : '')]; break; }
        if (r.loi) { ketLuan = ['LỆCH', 'API lỗi khi sắp xếp: ' + r.loi]; break; }
        if (d.n !== d0.n) { ketLuan = ['LỆCH', 'lần bấm ' + lan + ': số dòng đổi ' + d0.n + ' → ' + d.n]; break; }
        if (d0.total != null && d.total != null && d.total !== d0.total) { ketLuan = ['LỆCH', 'lần bấm ' + lan + ': tổng đổi ' + d0.total + ' → ' + d.total]; break; }
        if (!coPhanTrang && !giongTapHop(d.chu, d0.chu)) { ketLuan = ['LỆCH', 'lần bấm ' + lan + ': danh sách không còn đúng các dòng cũ (mất / thêm dòng) dù không phân trang']; break; }
        if (!giongThuTu(d.chu, d0.chu)) doi = true;
        const thMoi = [...d.t.querySelectorAll('thead th,thead [role=columnheader]')].find(x => txt(x).slice(0, 40) === ten);
        const tt = xetThuTu(d.rows.map(rw => rw.cells[idx] ? txt(rw.cells[idx]) : ''), thMoi && thMoi.getAttribute('aria-sort'));
        if (tt.ok === false) { ketLuan = ['LỆCH', 'lần bấm ' + lan + ': cột (' + tt.kieu + ') không theo thứ tự ' + (tt.chieuCan.length === 1 ? (tt.chieuCan[0] > 0 ? 'tăng (aria-sort ascending)' : 'giảm (aria-sort descending)') : 'tăng hay giảm')]; break; }
        if (tt.ok === 'ma') { ketLuan = ['GHI NHẬN', 'lần bấm ' + lan + ': cột sắp ' + tt.ghiChu]; break; }
        if (tt.ok === null) { ketLuan = ['CHƯA KIỂM', tt.ghiChu]; break; }
      }
      if (!ketLuan) ketLuan = doi ? ['ĐẠT', 'hai lần bấm: số dòng, tổng giữ nguyên' + (coPhanTrang ? '' : ', đúng các dòng cũ') + '; cột theo thứ tự tăng / giảm'] : giaTriCot(d0.rows.map(rw => rw.cells[idx] ? txt(rw.cells[idx]) : '')).v.length < 3 ? ['CHƯA KIỂM', 'ít giá trị'] : ['LỆCH', 'bấm tiêu đề cột hai lần, thứ tự danh sách không đổi'];
      ghiBB(ketLuan[0], label, 'sắp xếp', dt, ketLuan[1], ccGoc);
      // trả về thứ tự ban đầu: bấm tiếp tối đa 2 lần, không được thì mở lại màn
      for (let k = 0; k < 2 && !giongThuTu(chupDS().chu, d0.chu); k++) { const th = [...((bangChinh() || {}).querySelectorAll ? bangChinh().querySelectorAll('thead th,thead [role=columnheader]') : [])].find(x => txt(x).slice(0, 40) === ten); if (!th) break; await bamChoDoi(nutSapXep(th)); }
      if (!giongThuTu(chupDS().chu, d0.chu)) { if (mid) await restore(mid, path); }
    }
  }
  const PAGER = '[class*=pagination],[class*=Pagination],[class*=paginator],[class*=Paginator],[class*=pager],[class*=Pager],nav[aria-label*=pag i],[role=navigation][aria-label*=trang i]';
  const nutTrangSau = () => { const m = mainEl(); const ds = [...m.querySelectorAll(PAGER)].filter(vis).flatMap(p => [...p.querySelectorAll('button,a,[role=button],li')]);
    return ds.find(b => vis(b) && !inDialog(b) && (/^(›|»|>|sau|tiếp|trang sau|next|next page)$/i.test(txt(b)) || /next|trang sau|tiếp/i.test(b.getAttribute('aria-label') || '') || b.getAttribute('rel') === 'next' || /(^|[\s_-])next([\s_-]|$)/i.test(cls(b)))) || null; };
  const khoaNut = b => !b || b.disabled || b.getAttribute('aria-disabled') === 'true' || /(^|[\s_-])(disabled|is-disabled)([\s_-]|$)/i.test(cls(b)) || /(^|[\s_-])disabled([\s_-]|$)/i.test(cls(b.parentElement || b));
  async function kiemPhanTrang(mid, path, label) {
    const d0 = chupDS(); let nut = nutTrangSau(); if (!d0.t || !d0.n || !nut || khoaNut(nut)) return;
    const cc = 'nút trang sau trên màn; trang trước đó' + (d0.total != null ? '; dòng «Tổng ' + d0.total + '» của màn' : '');
    const daThay = new Set(d0.chu), trungTrong = d0.chu.length !== daThay.size; let tong = d0.n, truoc = d0, ketLuan = null, trang = 1, het = false;
    while (trang < MAX_TRANG && !ketLuan) {
      await kiemCo();
      const r = await bamChoDoi(nut); trang++; nk('phân trang', label + ' › trang ' + trang);
      if (r.chan) { ketLuan = ['CHƯA KIỂM', 'lệnh lấy trang bị bộ chặn ghi chặn: ' + r.chan]; break; }
      if (r.loi) { ketLuan = ['LỆCH', 'API lỗi khi sang trang ' + trang + ': ' + r.loi]; break; }
      const d = chupDS(); if (!d.t) { ketLuan = ['LỆCH', 'sang trang ' + trang + ', bảng biến mất']; break; }
      if (giongThuTu(d.chu, truoc.chu)) { ketLuan = ['LỆCH', 'bấm sang trang ' + trang + ', danh sách không đổi']; break; }
      if (d0.total != null && d.total != null && d.total !== d0.total) { ketLuan = ['LỆCH', 'trang ' + trang + ': tổng đổi ' + d0.total + ' → ' + d.total]; break; }
      const trung = trungTrong ? [] : d.chu.filter(x => daThay.has(x));
      if (trung.length) { ketLuan = ['LỆCH', trung.length + ' dòng ở trang ' + trang + ' đã có ở trang trước (vd «' + cut(trung[0], 50) + '»)']; break; }
      d.chu.forEach(x => daThay.add(x)); tong += d.n; truoc = d;
      nut = nutTrangSau(); if (!nut || khoaNut(nut)) { het = true; break; }
    }
    if (!ketLuan) ketLuan = het && d0.total != null ? (tong === d0.total ? ['ĐẠT', trang + ' trang, cộng ' + tong + ' dòng = tổng ' + d0.total + ', không dòng trùng'] : ['LỆCH', 'cộng ' + trang + ' trang ra ' + tong + ' dòng, màn ghi tổng ' + d0.total])
      : ['ĐẠT', 'đã xét ' + trang + ' trang' + (het ? '' : ' (dừng ở ' + MAX_TRANG + ' trang)') + ': mỗi trang đổi nội dung, không dòng trùng' + (d0.total == null ? '; màn không ghi tổng để cộng' : '')];
    ghiBB(ketLuan[0], label, 'phân trang', 'danh sách', ketLuan[1], cc);
    if (mid) await restore(mid, path);   // về trang 1
  }
  async function kiemDanhSach(mid, path, label) {
    if (BB_DA.has(label)) return; BB_DA.add(label);
    // xoá lọc không về danh sách cũ (lỗi đã ghi ở phép lọc): mở lại màn để sắp xếp / phân trang xét trên danh sách gốc
    if (mid && B17.bb.some(x => x.man === label && x.phep === 'lọc' && x.kq === 'LỆCH')) { await restore(mid, path); nk('mở lại màn', label + ' — danh sách còn kẹt bộ lọc'); }
    await kiemSapXep(mid, path, label);
    await kiemPhanTrang(mid, path, label);
  }

  async function tryInputs(label) {
    const m = mainEl();
    const boxes = [...m.querySelectorAll('input[type=search],input[type=text],input:not([type])')].filter(e => vis(e) && !inDialog(e) && !e.readOnly && !e.disabled && /tìm|lọc|search|tra cứu|họ tên|mã|số/i.test(labelOf(e)));
    if (C.thuOTim) for (const box of boxes.slice(0, 2)) {
      const lab = labelOf(box).slice(0, 40), orig = box.value; const base = output(); const got = {};
      const vals = [...C.giaTriTim];
      if (C.thuBaoMat) vals.push({ giaTri: '"><img src=x onerror="window.__itaXss=1">', ten: 'XSS', xss: true }, { giaTri: "' OR '1'='1", ten: 'SQL' }, { giaTri: 'a'.repeat(600), ten: 'chuỗi rất dài' });
      for (const v of vals) {
        await kiemCo();
        resetLog(); window.__itaXss = 0;
        setVal(box, v.giaTri); const ms = await settle(900); const o = output();
        const loi = [];
        if (apiErrs().length) loi.push('API lỗi: ' + apiErrs()[0]);
        if (ERR.length) loi.push('JS lỗi: ' + ERR[0].slice(0, 80));
        { const truoc = new Set(strange(base.text).split(', ')); const s = strange(o.text).split(', ').filter(x => x && !truoc.has(x)).join(', '); if (s) loi.push('chữ lạ: ' + s); }   // 3.6: chỉ chữ lạ MỚI
        if (v.phaiRong && o.rows > 0) loi.push('chuỗi không tồn tại vẫn ra ' + o.rows + ' dòng' + (o.rows === base.rows ? ' (danh sách không lọc)' : ''));
        if (v.phaiRong && o.rows === 0 && !o.empty) loi.push('0 dòng nhưng không có thông báo trống');
        if (v.phaiRaNhuCoDau) { const ref = got[v.phaiRaNhuCoDau]; if (ref && ref.rows > 0 && o.rows === 0) loi.push('ra 0 dòng trong khi "' + v.phaiRaNhuCoDau + '" ra ' + ref.rows); }
        if (!v.phaiRong && !v.xss && o.rows > 0 && v.giaTri.trim().length > 2 && !v.phaiRaNhuCoDau && !o.rowText.some(r => norm(r).includes(norm(v.giaTri)))) loi.push('không dòng nào chứa từ khoá (có thể tìm theo cột ẩn)');
        // 3.6: kiểm chặt hơn — từng dòng, và nội dung màn trước/sau
        if (v.phaiRaNhuCoDau) { const ref = got[v.phaiRaNhuCoDau]; if (ref && ref.rows > 0 && o.rows > 0 && (o.rows !== ref.rows || (o.total != null && ref.total != null && o.total !== ref.total))) loi.push('ra ' + o.rows + ' dòng, khác "' + v.phaiRaNhuCoDau + '" (' + ref.rows + ' dòng)'); }
        if (!v.phaiRong && !v.xss && v.ten !== 'SQL' && v.ten !== 'chuỗi rất dài' && o.rows > 0 && v.giaTri.trim().length > 2) {
          const kw = norm(v.giaTri), khongChua = o.rowText.filter(t => !norm(t).includes(kw)).length;
          if (khongChua && khongChua < o.rowText.length) loi.push('[cần xác nhận] ' + khongChua + '/' + o.rowText.length + ' dòng không chứa từ khoá (có thể tìm theo cột khác)');
          if (o.sig === base.sig) loi.push('[cần xác nhận] nội dung màn giống hệt lúc chưa tìm — ô tìm có thể không lọc');
        }
        if (v.xss && (window.__itaXss || m.querySelector('img[src="x"]'))) loi.push('⚠ XSS: chuỗi gõ vào được chạy như HTML');
        if (v.ten === 'SQL' && apiErrs().some(a => /^5/.test(a))) loi.push('⚠ máy chủ lỗi 5xx với dấu nháy — kiểm tra xử lý đầu vào');
        got[v.giaTri] = o;
        inputs.push({ man: label, o: lab, loai: 'tìm · ' + v.ten, gia_tri: v.giaTri.slice(0, 40), so_dong_truoc: base.rows, so_dong_sau: o.rows, tong_ghi: o.total, ms, loi: loi.join(' | ') });
      }
      setVal(box, orig); await settle(500);
      { const o2 = output(), v = o2.rows === base.rows && (base.total == null || o2.total == null || o2.total === base.total);   // [1.4] 17c
        ghiBB(v ? 'ĐẠT' : 'LỆCH', label, 'lọc', 'ô «' + lab + '»', v ? 'xoá từ khoá: về đúng ' + base.rows + ' dòng' + (base.total != null ? ', tổng ' + base.total : '') : 'xoá từ khoá: ' + base.rows + ' → ' + o2.rows + ' dòng' + (base.total != null ? ', tổng ' + base.total + ' → ' + o2.total : ''), 'danh sách trước khi gõ từ khoá'); }
    }
    if (C.thuOChon > 0) for (const sel of [...m.querySelectorAll('select')].filter(e => vis(e) && !inDialog(e) && !e.disabled).slice(0, 4)) {
      const lab = labelOf(sel).slice(0, 40) || 'ô chọn', orig = sel.value, base = output();
      const opts = [...sel.options].filter(o => o.value !== orig && !o.disabled).slice(0, C.thuOChon);
      let khongDoi = 0;   // 3.6
      for (const op of opts) {
        await kiemCo();
        resetLog(); setVal(sel, op.value); const ms = await settle(400); const o = output();
        const loi = [];
        if (apiErrs().length) loi.push('API lỗi: ' + apiErrs()[0]);
        if (ERR.length) loi.push('JS lỗi: ' + ERR[0].slice(0, 80));
        { const truoc = new Set(strange(base.text).split(', ')); const s = strange(o.text).split(', ').filter(x => x && !truoc.has(x)).join(', '); if (s) loi.push('chữ lạ: ' + s); }   // 3.6: chỉ chữ lạ MỚI
        if (o.sig === base.sig) khongDoi++;
        if (o.rows === 0 && !o.empty && base.rows > 0) loi.push('0 dòng nhưng không có thông báo trống');
        if (o.total != null && o.rows > o.total) loi.push('số dòng (' + o.rows + ') lớn hơn tổng ghi (' + o.total + ')');
        inputs.push({ man: label, o: lab, loai: 'chọn', gia_tri: txt(op).slice(0, 40), so_dong_truoc: base.rows, so_dong_sau: o.rows, tong_ghi: o.total, ms, loi: loi.join(' | ') });
      }
      // 3.6: mọi lựa chọn đều không làm màn đổi → bộ lọc có thể không có tác dụng (gộp 1 dòng cho cả ô)
      if (opts.length >= 2 && khongDoi === opts.length) inputs.push({ man: label, o: lab, loai: 'chọn · tổng hợp', gia_tri: opts.map(txt).slice(0, 4).join(', '), so_dong_truoc: base.rows, so_dong_sau: base.rows, tong_ghi: base.total, ms: 0,
        loi: '[cần xác nhận] thử ' + opts.length + ' lựa chọn, nội dung màn không đổi lần nào — bộ lọc có thể không có tác dụng' });
      setVal(sel, orig); await settle(300);
      if (opts.length) { const o2 = output(), v = o2.rows === base.rows && (base.total == null || o2.total == null || o2.total === base.total);   // [1.4] 17c
        ghiBB(v ? 'ĐẠT' : 'LỆCH', label, 'lọc', 'ô chọn «' + lab + '»', v ? 'trả lựa chọn cũ: về đúng ' + base.rows + ' dòng' : 'trả lựa chọn cũ: ' + base.rows + ' → ' + o2.rows + ' dòng' + (base.total != null ? ', tổng ' + base.total + ' → ' + o2.total : ''), 'danh sách trước khi đổi lựa chọn'); }
    }
  }

  /* ---------- [1.9] GHI THẬT — THEO VAI (bộ «ghi-that», đã xác nhận, đúng tên miền ghi_that) ----------
   * Lượt ngang: các màn đã mở trong vòng menu, màn nào mở lâu hơn C.nguongMoMan → «Cần xem», mức vừa (ngưỡng do người dùng đặt, PM chưa có số).
   * Lượt dọc: với mỗi bước máy chủ cho tài khoản này làm (BUOC_MAY: allowed, ready) mà tài liệu quy trình có (QT_TL, theo mã bước app),
   *   mở lại hồ sơ, bấm nút của bước, điền ô bắt buộc bằng dữ liệu như người dùng nhập, gửi — cửa ghi chỉ mở trong cú bấm này (GHI_THAT.mo).
   *   Đi đúng: chặng của hồ sơ sau bước (suy từ danh sách bước máy chủ trả lại: giao «từ chặng» của các bước) phải là «sang chặng» tài liệu ghi.
   *   Tốc độ: từ lúc bấm gửi tới lúc máy chủ trả lời lệnh ghi > C.nguongBuoc → «Cần xem», mức vừa.
   * Đúng vai: bước máy chủ cho làm mà tài liệu giao vai khác → SAI, không bấm. Chặn đúng: hộp của bước còn ô bắt buộc trống thì bấm gửi một lần trước khi điền.
   * Cửa ghi chỉ cho qua lệnh mang mã của bước đang bấm; lệnh ghi khác trong lúc đó vẫn bị chặn. */
  const GT_KQ = (trangThaiTiep && trangThaiTiep.gtKq) || [], GT_DA = new Set((trangThaiTiep && trangThaiTiep.gtDa) || []), GT_ID = (trangThaiTiep && trangThaiTiep.gtId) || [];
  const BUOC_TL = new Map(), CHANG_TL = new Map();   // BUOC_TL: mã bước → [bước tài liệu] (một mã có thể ở nhiều quy trình)
  for (const d of (QT_TL || [])) {
    for (const c of d.chang || []) if (c.ma && !CHANG_TL.has(d.ma + '|' + c.ma)) CHANG_TL.set(d.ma + '|' + c.ma, c);
    for (const b of d.buoc || []) if (b.ma) { const a = BUOC_TL.get(b.ma) || []; a.push(Object.assign({ qt: d.ma, tep: d.tep }, b)); BUOC_TL.set(b.ma, a); }
  }
  const buocTL = (ma, qt) => { const a = BUOC_TL.get(ma); return a ? (a.find(b => b.qt === qt) || (qt ? null : a[0])) : null; };
  // quy trình của một hồ sơ: quy trình có nhiều mã bước nhất trong danh sách bước máy chủ trả cho hồ sơ đó
  const qtCuaDs = ds => { const dem = new Map(); for (const x of ds) for (const b of BUOC_TL.get(x.action) || []) dem.set(b.qt, (dem.get(b.qt) || 0) + 1);
    let qt = '', n = 0; for (const [k, v] of dem) if (v > n) { qt = k; n = v; } return qt; };
  const canCuGT = b => 'qt-' + b.qt + ' bước ' + b.so + ' (' + b.tep + ' dòng ' + b.dong + ')';
  const nhanChang = (qt, ma) => '«' + ((CHANG_TL.get(qt + '|' + ma) || {}).nhan || ma) + '»';
  const ghiGT = (b, tuyen, kq, muc, qs, ms) => GT_KQ.push({ luot: 'dọc', qt: b.qt, buoc: b.so + ' ' + b.ten, ma: b.ma, can_cu: canCuGT(b), ho_so: tuyen, kq, muc, quan_sat: qs, ms: ms == null ? '' : Math.round(ms) });
  // mọi mảng {action, allowed} trong thân một phản hồi (như ghiBuocMay, nhưng đọc lại mỗi lần, không bỏ trùng)
  const buocTrongThan = j => { const ra = [];
    const di = (o, sau) => { if (!o || typeof o !== 'object' || sau > 6) return;
      if (Array.isArray(o)) { if (o.length && o.every(x => x && typeof x === 'object' && typeof x.action === 'string' && 'allowed' in x)) { ra.push(...o); return; } for (const x of o.slice(0, 200)) di(x, sau + 1); return; }
      for (const k in o) di(o[k], sau + 1); };
    try { di(j, 0); } catch (e) {} return ra; };
  // danh sách bước của hồ sơ: lệnh GET đúng đường api của hồ sơ (nơi máy chủ trả danh sách bước lúc đầu), từ thời điểm tu, mới nhất trước;
  // null = chưa thấy lệnh đó. Không gộp danh sách bước của hồ sơ khác cùng nằm trong một phản hồi danh sách.
  const buocHoSo = (api, tu) => { for (let i = LOG.length - 1; i >= 0; i--) { const l = LOG[i]; if (l.t < tu || !/^GET$/i.test(l.m || 'GET') || !l.j || duongCua(l.u) !== api) continue;
    return buocTrongThan(l.j); }
    return null; };
  // chặng suy từ danh sách bước: giao «từ chặng» của mọi bước tài liệu (cùng quy trình) có ghi chặng
  const changTu = (ds, qt) => { let s = null; for (const x of ds) { const b = buocTL(x.action, qt); if (!b || !(b.tu || []).length) continue; const t = new Set(b.tu); s = s ? new Set([...s].filter(m => t.has(m))) : t; } return s; };
  // dữ liệu như người dùng nhập: theo mẫu của app (gioi-han-o.json) trước, rồi theo kiểu ô và nhãn. Không bao giờ có tên công cụ.
  const HO_VN = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Phan', 'Vũ', 'Đặng', 'Bùi', 'Đỗ'], DEM_VN = ['Văn', 'Thị', 'Đức', 'Minh', 'Thanh', 'Quốc'], TEN_VN = ['Hùng', 'Lan', 'Dũng', 'Hà', 'Tuấn', 'Hương', 'Nam', 'Thảo'];
  const chon1 = a => a[Math.floor(Math.random() * a.length)];
  const LO_TEN = /ita|kiem.?tra|\btest\b/i;
  function giaTriThat(i, nhan) {
    const n = norm(nhan + ' ' + (i.name || '')), t = (i.type || 'text').toLowerCase(), g = window.__itaGioiHanO || {};
    const khai = (((g.o || {})[i.name]) || [])[0] || {}, pt = i.getAttribute('pattern') || khai.pattern, mau = pt && (g.mau_pattern || {})[pt];
    const homNay = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString();
    let v;
    if (mau && (mau.dung || [])[0]) v = mau.dung[0];
    else if (t === 'date') v = homNay.slice(0, 10);
    else if (t === 'datetime-local') v = homNay.slice(0, 16);
    else if (t === 'month') v = homNay.slice(0, 7);
    else if (t === 'time') v = '08:00';
    else if (t === 'number' || khai.kind === 'number') v = String(Math.max(1, +i.min || 1));
    else if (t === 'tel' || /dien thoai/.test(n)) v = '09' + String(Math.floor(10000000 + Math.random() * 89999999));
    else if (t === 'email') v = 'bchqs.xa' + Math.floor(10 + Math.random() * 89) + '@donvi.internal';   // tên miền không có thật: thư báo không tới người lạ
    else if (/ho( va)? ten|ho ten|nguoi (ky|lap|nhan)|can bo/.test(n)) v = chon1(HO_VN) + ' ' + chon1(DEM_VN) + ' ' + chon1(TEN_VN);
    else if (/ly do|ghi chu|noi dung|mo ta|y kien|trich yeu|ket luan|de xuat/.test(n)) v = 'Thực hiện theo kế hoạch của đơn vị';
    else if (/so (van ban|quyet dinh|hieu|ky hieu)|ky hieu/.test(n)) v = Math.floor(10 + Math.random() * 89) + '/QĐ-BCH';
    else v = String(g.chuoi_mau || 'Ban chỉ huy quân sự xã').trim();
    if (LO_TEN.test(v)) v = 'Thực hiện theo kế hoạch của đơn vị';   // bất biến: dữ liệu ghi lên app không lộ công cụ
    return i.maxLength > 0 ? v.slice(0, i.maxLength) : v;
  }
  const PDF_THAT = () => new File(['%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF\n'], 'to-trinh.pdf', { type: 'application/pdf' });
  // điền các ô bắt buộc đang trống trong vùng cont. Trả danh sách ô bắt buộc không điền được (ô chọn tự vẽ…)
  function dienBatBuoc(cont) {
    const khong = [];
    for (const e of deepAll(cont, FIELD_SEL)) {
      const i = innerInput(e) || e; if (!i || !visField(e, i) || i.disabled || i.readOnly) continue;
      const nh = nhanTruong(e, i), bb = i.required || i.getAttribute('aria-required') === 'true' || e.getAttribute('aria-required') === 'true' || nh.sao;
      if (!bb) continue;
      const t = (i.type || '').toLowerCase();
      try {
        if (i.tagName === 'SELECT') { if (!i.value) { const op = [...i.options].find(o => o.value && !o.disabled); if (op) { i.value = op.value; i.dispatchEvent(new Event('change', { bubbles: true })); } else khong.push(nh.t || i.name); } }
        else if (t === 'file') { if (!i.files || !i.files.length) { const dt = new DataTransfer(); dt.items.add(PDF_THAT()); i.files = dt.files; i.dispatchEvent(new Event('change', { bubbles: true })); } }
        else if (t === 'checkbox' || t === 'radio') { if (!cont.querySelector('input[name="' + CSS.escape(i.name || '') + '"]:checked') && !i.checked) i.click(); }
        else if (/^(INPUT|TEXTAREA)$/.test(i.tagName)) { if (!i.value) datGT(i, giaTriThat(i, nh.t || '')); }
        else khong.push(nh.t || i.name || '(ô tự vẽ)');
      } catch (x) { khong.push((nh.t || i.name || '?') + ' (' + x.message + ')'); }
    }
    return khong;
  }
  const NUT_THOI = /^(huỷ|hủy|đóng|quay lại|thôi|bỏ qua|cancel|close|×|x)$/i;
  const NUT_GUI = /^(xác nhận|đồng ý|lưu|lưu lại|gửi|ghi|ghi nhận|trình|trình ký|duyệt|phê duyệt|ok|hoàn thành|cập nhật|tạo|thêm)/i;
  const NUT_PHA = /(xoá|xóa|huỷ|hủy|rút|thu hồi|giải thể|kết thúc|đóng hồ sơ)/i;
  async function moLaiHoSo(tuyen) {
    try { history.pushState({}, '', tuyen); dispatchEvent(new PopStateEvent('popstate', { state: {} })); } catch (e) {}
    await settle(300); return chuanTuyen(location.href) === tuyen;
  }
  async function luotGhiThat() {
    // lượt ngang: thời gian mở màn
    for (const r of res) if (r.tai_ms > C.nguongMoMan && !GT_DA.has('NGANG|' + r.tab)) { GT_DA.add('NGANG|' + r.tab);
      GT_KQ.push({ luot: 'ngang', qt: '', buoc: '', ma: '', can_cu: 'ngưỡng mở màn ' + C.nguongMoMan + ' ms (người dùng đặt; PM chưa có số)', ho_so: r.url, kq: 'CẦN XEM', muc: 'vừa', quan_sat: 'mở màn «' + r.tab + '» mất ' + r.tai_ms + ' ms', ms: r.tai_ms }); }
    // lượt dọc — cùng điều kiện an toàn với việc bấm nút nghiệp vụ (chưa thấy lệnh đi vòng bộ chặn, chưa ngừng bấm)
    if (!nvOk()) { GT_KQ.push({ luot: 'dọc', qt: '', buoc: '', ma: '', can_cu: '', ho_so: '', kq: 'CHƯA KIỂM', muc: '', quan_sat: 'không bấm bước nào: đã thấy lệnh mạng đi vòng bộ chặn hoặc đã ngừng bấm nút nghiệp vụ ở lần chạy này', ms: '' }); return; }
    const tenVai = (GT_PHIEN || {}).ten_vai || [], vaiTa = new Set(tenVai.map(canon));
    const cuaTa = b => vaiCuaBuoc(b).some(v => vaiTa.has(canon(v)));
    // quy trình của từng hồ sơ đã mở (theo danh sách bước máy chủ trả)
    const qtTuyen = new Map(); { const theo = new Map(); for (const x of BUOC_MAY) { const a = theo.get(x.tuyen) || []; a.push(x); theo.set(x.tuyen, a); } for (const [t, a] of theo) qtTuyen.set(t, qtCuaDs(a)); }
    const ung = new Map();   // mã bước → nơi máy chủ cho làm (hồ sơ đầu tiên)
    for (const x of BUOC_MAY) { const qt = qtTuyen.get(x.tuyen), b = buocTL(x.action, qt);
      if (!b || !x.allowed || !x.ready || ['done', 'n/a'].includes(x.kind) || ung.has(x.action) || HE_TU_LAM_GT.test(tenAi(b.ai))) continue;
      // đúng vai: máy chủ cho tài khoản làm bước tài liệu giao cho vai khác → SAI, không bấm
      if (!cuaTa(b)) { if (!GT_DA.has('VAI|' + b.ma)) { GT_DA.add('VAI|' + b.ma);
        ghiGT(b, x.tuyen, 'SAI', 'cao', 'máy chủ cho tài khoản (vai ' + (tenVai.join(', ') || '?') + ') làm bước tài liệu giao cho ' + vaiCuaBuoc(b).join(', ') + ' — công cụ không bấm'); } continue; }
      ung.set(x.action, { b, x }); }
    const ds = [...ung.values()].sort((p, q) => (NUT_PHA.test(p.b.ten) - NUT_PHA.test(q.b.ten)) || String(p.b.qt).localeCompare(String(q.b.qt)) || (+p.b.so || 0) - (+q.b.so || 0));   // bước xoá / huỷ / rút để cuối
    const demQT = new Map(), cuaVai = buocCuaVai(tenVai), qtVai = new Set(cuaVai.map(b => b.qt));
    // bước tài liệu giao cho vai này mà máy chủ chưa lần nào cho làm: chưa gặp hồ sơ ở đúng chặng
    for (const b of cuaVai) if (!HE_TU_LAM_GT.test(tenAi(b.ai)) && !ung.has(b.ma) && !GT_DA.has('CHUA|' + b.qt + '|' + b.ma)) { GT_DA.add('CHUA|' + b.qt + '|' + b.ma);
      ghiGT(b, '', 'CHƯA KIỂM', '', 'chưa gặp hồ sơ ở chặng ' + (b.tu || []).map(m => nhanChang(b.qt, m)).join(', ') + ' mà máy chủ cho tài khoản này làm bước «' + b.ten + '»'); }
    // bước hệ thống tự làm trong các quy trình của vai: không do người bấm
    for (const d of QT_TL || []) if (qtVai.has(d.ma)) for (const b0 of d.buoc || []) if (b0.ma && HE_TU_LAM_GT.test(tenAi(b0.ai)) && !GT_DA.has('HT|' + d.ma + '|' + b0.ma)) { GT_DA.add('HT|' + d.ma + '|' + b0.ma);
      ghiGT(Object.assign({ qt: d.ma, tep: d.tep }, b0), '', 'CHƯA KIỂM', '', 'không do người bấm (hệ thống tự làm)'); }
    const loiChu = l => { const j = l && l.j; return j && typeof j === 'object' ? String(j.message || j.error || j.loi || j.code || '').slice(0, 160) : ''; };
    const lenhBuoc = (ma, tu) => LOG.filter(l => l.t >= tu - 50 && !/^(GET|HEAD|OPTIONS)$/i.test(l.m || 'GET') && khopMaBuoc(duongCua(l.u), ma));
    const nutBat = e => vis(e) && !(e.disabled || e.getAttribute('aria-disabled') === 'true');
    let matMang = false;
    for (const { b, x } of ds) {
      await kiemCo();
      if (GT_DA.has('DOC|' + b.ma)) continue;
      if ((demQT.get(b.qt) || 0) >= C.soHoSoMoiQT) continue;
      GT_DA.add('DOC|' + b.ma); demQT.set(b.qt, (demQT.get(b.qt) || 0) + 1);
      HIENTAI = '[ghi thật] qt-' + b.qt + ' › ' + b.ten; TG_MUC = HIENTAI; CO.tienDo = HIENTAI; capNhatBang(); nk('ghi thật', b.ma + ' ở ' + x.tuyen);
      resetLog(); const tMo = Date.now();
      if (!(await moLaiHoSo(x.tuyen))) { ghiGT(b, x.tuyen, 'CHƯA KIỂM', '', 'không mở lại được hồ sơ (app chuyển sang ' + location.pathname + ')'); continue; }
      const truoc = buocHoSo(x.api, tMo) || [], tt0 = changTu(truoc, b.qt);
      const conCho = truoc.find(y => y.action === b.ma);
      if (!conCho || !conCho.allowed) { ghiGT(b, x.tuyen, 'CHƯA KIỂM', '', 'mở lại hồ sơ thì máy chủ không còn cho làm bước này (hồ sơ đã đổi chặng ở bước trước?)'); continue; }
      const nhanNut = [conCho.label, b.ten].filter(Boolean), nut = [...mainEl().querySelectorAll('button,[role=button],a')].filter(e => nutBat(e) && !inDialog(e))
        .find(e => nhanNut.some(l => canon(tenNut(e)) === canon(l)));
      if (!nut) { ghiGT(b, x.tuyen, 'CHƯA KIỂM', '', 'máy chủ cho làm bước nhưng không thấy nút đúng chữ «' + nhanNut.join('» / «') + '» trên màn'); continue; }
      let tGui = Date.now(), conMo = '', khongDien = [], trongQua = '';
      GHI_THAT.ma = b.ma; GHI_THAT.mo = true;   // cửa chỉ cho qua lệnh ghi mang mã bước này (10-la-chan.js)
      try {
        nut.click(); await settle(300);
        const dlg = topDialog();
        if (dlg) {
          const timGui = () => { const gui = [...dlg.querySelectorAll('button,[role=button],input[type=submit]')].filter(e => nutBat(e) && !NUT_THOI.test(tenNut(e) || e.value || ''));
            return gui.find(e => nhanNut.some(l => canon(tenNut(e)) === canon(l))) || gui.filter(e => NUT_GUI.test(tenNut(e) || e.value || '') || e.type === 'submit').pop(); };
          // chặn đúng: còn ô bắt buộc trống thì bấm gửi một lần trước khi điền — app gửi được lệnh ghi là SAI
          const trong = deepAll(dlg, FIELD_SEL).map(e => [e, innerInput(e) || e]).filter(([e, i]) => i && visField(e, i) && !i.disabled && !i.readOnly && !i.value && (i.required || i.getAttribute('aria-required') === 'true' || nhanTruong(e, i).sao)).map(([e, i]) => nhanTruong(e, i).t || i.name);
          const g0 = trong.length && timGui();
          if (g0) { const t0 = Date.now(); g0.click(); await settle(300); const lo = lenhBuoc(b.ma, t0).find(l => typeof l.s === 'number' && l.s < 400); if (lo) { trongQua = trong.slice(0, 3).join(', '); tGui = t0; } }
          if (!trongQua && dlg.isConnected) {
            khongDien = dienBatBuoc(dlg); await sleep(200);
            const g = timGui();
            if (g) { tGui = Date.now(); g.click(); await settle(300); } else conMo = 'form mở ra nhưng không thấy nút gửi';
            if (!conMo && topDialog() === dlg && dlg.isConnected) conMo = 'form vẫn mở sau khi bấm gửi';
          }
        }
      } finally { GHI_THAT.mo = false; GHI_THAT.ma = ''; }
      if (topDialog()) await closeDialog();
      const ghiL = lenhBuoc(b.ma, tGui), chanKhac = BLOCK.filter(u => !khopMaBuoc(duongCua(String(u).replace(/^\S+\s+/, '')), b.ma)).length;
      const them = (conMo ? '; ' + conMo : '') + (khongDien.length ? '; ô bắt buộc công cụ chưa điền được: ' + khongDien.slice(0, 4).join(', ') : '');
      if (!ghiL.length) { ghiGT(b, x.tuyen, 'CHƯA KIỂM', '', 'bấm «' + tenNut(nut) + '» nhưng không thấy lệnh ghi mang mã bước «' + b.ma + '»' + (chanKhac ? ' (đã chặn ' + chanKhac + ' lệnh ghi khác — đường dẫn không mang mã bước)' : '') + them); continue; }
      const w = ghiL[0], ms = (w.t || Date.now()) - tGui, dd = duongCua(w.u);
      if (w.s === 'NETERR') { ghiGT(b, x.tuyen, 'CHƯA KIỂM', '', 'mất kết nối khi gửi ' + w.m + ' ' + dd + ' — dừng lượt dọc, không tính là lỗi máy chủ'); matMang = true; break; }
      if (trongQua) { ghiGT(b, x.tuyen, 'SAI', 'cao', 'gửi được bước khi ô bắt buộc còn trống («' + trongQua + '»): ' + w.s + ' ' + dd, ms); continue; }
      if (w.s >= 500) { ghiGT(b, x.tuyen, 'SAI', 'cao', 'máy chủ lỗi ' + w.s + ' ở ' + w.m + ' ' + dd + (loiChu(w) ? ' — ' + loiChu(w) : '') + them, ms); continue; }
      if (w.s === 401 || w.s === 403) { ghiGT(b, x.tuyen, 'SAI', 'cao', 'máy chủ chìa bước này cho tài khoản (allowed) nhưng từ chối lệnh ghi: ' + w.s + ' ' + dd + (loiChu(w) ? ' — ' + loiChu(w) : ''), ms); continue; }
      if (w.s >= 400) { ghiGT(b, x.tuyen, 'CẦN XEM', '', 'app không nhận dữ liệu công cụ điền: ' + w.s + ' ' + dd + (loiChu(w) ? ' — ' + loiChu(w) : '') + them, ms); continue; }
      { const j = w.j || {}, id = j.id || (j.data && j.data.id) || ''; GT_ID.push({ qt: b.qt, buoc: b.ma, ho_so: x.tuyen, lenh: w.m + ' ' + dd, ma: String(id).slice(0, 80), luc: new Date().toLocaleString('vi-VN') }); }
      if (ms > C.nguongBuoc) ghiGT(b, x.tuyen, 'CẦN XEM', 'vừa', 'bấm gửi tới lúc máy chủ trả lời mất ' + Math.round(ms) + ' ms (ngưỡng ' + C.nguongBuoc + ' ms, người dùng đặt)', ms);
      // đi đúng: đọc lại chặng
      let sau = buocHoSo(x.api, tGui);
      if (sau === null) { await moLaiHoSo(TRANG_DAU); resetLog(); const t2 = Date.now(); await moLaiHoSo(x.tuyen); sau = buocHoSo(x.api, t2); }
      const mong = b.giu_nguyen ? tt0 : (b.sang ? new Set([b.sang]) : null), tenMong = mong ? [...mong].map(m => nhanChang(b.qt, m)).join(' / ') : '';
      if (!mong || !mong.size) { ghiGT(b, x.tuyen, 'CHƯA KIỂM', '', 'đã ghi (' + w.s + ' ' + dd + '); tài liệu không ghi chặng sau bước' + (b.giu_nguyen ? ' và không suy được chặng trước bước' : ''), ms); continue; }
      if (sau === null) { ghiGT(b, x.tuyen, 'CHƯA KIỂM', '', 'đã ghi (' + w.s + ' ' + dd + ') nhưng mở lại hồ sơ không thấy danh sách bước, không đọc được chặng', ms); continue; }
      if (!sau.length) {
        const ketThuc = [...mong].some(m => (CHANG_TL.get(b.qt + '|' + m) || {}).ket_thuc);
        ghiGT(b, x.tuyen, ketThuc ? 'ĐẠT' : 'CHƯA KIỂM', '', 'đã ghi (' + w.s + ' ' + dd + '); hồ sơ không còn bước nào' + (ketThuc ? ' — khớp chặng kết thúc ' + tenMong : '; tài liệu ghi sang ' + tenMong + ' (chưa phải chặng kết thúc)'), ms); continue; }
      const tt1 = changTu(sau, b.qt);
      if (!tt1 || !tt1.size) { ghiGT(b, x.tuyen, 'CHƯA KIỂM', '', 'đã ghi; danh sách bước sau đó không suy ra được một chặng của tài liệu (' + sau.map(y => y.action).slice(0, 5).join(', ') + ')', ms); continue; }
      const khop = [...tt1].some(m => mong.has(m)), tenThay = [...tt1].map(m => nhanChang(b.qt, m)).join(' / ');
      if (khop) ghiGT(b, x.tuyen, 'ĐẠT', '', 'đã ghi (' + w.s + ' ' + dd + ', ' + Math.round(ms) + ' ms); hồ sơ ở chặng ' + tenMong + (b.giu_nguyen ? ' (giữ nguyên, đúng tài liệu)' : ''), ms);
      else ghiGT(b, x.tuyen, 'SAI', 'cao', 'sau bước, hồ sơ ở chặng ' + tenThay + '; tài liệu ghi ' + (b.giu_nguyen ? 'giữ nguyên ' : 'sang ') + tenMong, ms);
      if (khop && (demQT.get(b.qt) || 0) < C.soHoSoMoiQT) {
        for (const step of sau) {
          const next = buocTL(step.action, b.qt);
          if (!next || !step.allowed || !step.ready || ['done', 'n/a'].includes(step.kind) || HE_TU_LAM_GT.test(tenAi(next.ai)) || ung.has(step.action) || GT_DA.has('DOC|' + next.ma)) continue;
          if (!cuaTa(next)) {
            if (!GT_DA.has('VAI|' + next.ma)) {
              GT_DA.add('VAI|' + next.ma);
              ghiGT(next, x.tuyen, 'SAI', 'cao', 'máy chủ cho tài khoản (vai ' + (tenVai.join(', ') || '?') + ') làm bước tài liệu giao cho ' + vaiCuaBuoc(next).join(', ') + ' — công cụ không bấm');
            }
            continue;
          }
          const item = { b: next, x: Object.assign({}, x, step, { tuyen: x.tuyen, api: x.api }) };
          ung.set(step.action, item);
          ds.push(item);
          const key = 'CHUA|' + next.qt + '|' + next.ma;
          if (GT_DA.delete(key)) {
            for (let i = GT_KQ.length - 1; i >= 0; i--) if (GT_KQ[i].qt === next.qt && GT_KQ[i].ma === next.ma && GT_KQ[i].kq === 'CHƯA KIỂM' && !GT_KQ[i].ho_so && String(GT_KQ[i].quan_sat).startsWith('chưa gặp hồ sơ ở chặng ')) GT_KQ.splice(i, 1);
          }
        }
      }
      luuCkpt();
    }
    if (tenVai.length && !matMang) ghiVaiDaChay(tenVai, (GT_PHIEN || {}).ten || TK);   // vai «đã chạy» chỉ khi lượt dọc đi hết
  }

  /* ---------- kịch bản (mức 2) ---------- */
  const findField = (name, tag) => { const n = norm(name); return [...mainEl().querySelectorAll(tag)].filter(vis).find(e => norm(labelOf(e)).includes(n)); };
  const match = (re, s) => re instanceof RegExp ? re.test(s) : String(s).toLowerCase().includes(String(re).toLowerCase());
  async function runScenario(k) {
    const r = { man: k.man, buoc: [] };
    const mi = menuItems.find(x => x.ten === k.man || x.ten.endsWith('› ' + k.man));
    if (!mi || !(await openMenu(mi.mid))) { r.buoc.push({ buoc: 'mở ' + k.man, ok: false, ghi_chu: 'không thấy mục menu' }); scen.push(r); return; }
    resetLog(); await settle();
    for (const b of k.buoc) {
      const st = { buoc: JSON.stringify(b).slice(0, 120), ok: true, ghi_chu: '' };
      try {
        if (b.nhap) { const e = findField(b.nhap, 'input,textarea'); if (!e) throw new Error('không thấy ô "' + b.nhap + '"'); setVal(e, b.giaTri); await settle(700); }
        else if (b.chon) { const e = findField(b.chon, 'select'); if (!e) throw new Error('không thấy ô chọn "' + b.chon + '"'); const op = [...e.options].find(o => norm(txt(o)).includes(norm(b.giaTri))); if (!op) throw new Error('không có lựa chọn "' + b.giaTri + '"'); setVal(e, op.value); await settle(400); }
        else if (b.bam) { if (SKIP.test(b.bam) && !b.choPhep) throw new Error('nút hành động bị cấm bấm (thêm choPhep:true nếu chắc)'); const e = [...mainEl().querySelectorAll('a,button,[role=tab],[role=button]')].find(x => vis(x) && norm(txt(x)).startsWith(norm(b.bam))); if (!e) throw new Error('không thấy "' + b.bam + '"'); e.click(); await settle(); }
        else if (b.cho) await sleep(b.cho);
        if (b.kiemTra) {
          const q = b.kiemTra, o = output(), bad = [];
          if (q.coChu && !match(q.coChu, o.text)) bad.push('thiếu chữ ' + q.coChu);
          if (q.khongCoChu && match(q.khongCoChu, o.text)) bad.push('có chữ ' + q.khongCoChu);
          if (q.soDongToiThieu != null && o.rows < q.soDongToiThieu) bad.push('chỉ ' + o.rows + ' dòng < ' + q.soDongToiThieu);
          if (q.soDongToiDa != null && o.rows > q.soDongToiDa) bad.push(o.rows + ' dòng > ' + q.soDongToiDa);
          if (q.moiDongChua) { const lech = o.rowText.filter(t => !norm(t).includes(norm(q.moiDongChua))); if (lech.length) bad.push(lech.length + ' dòng không chứa "' + q.moiDongChua + '"'); }
          if (q.trangThai) { const st2 = doccTrangThai(); if (norm(st2.tt) !== norm(q.trangThai)) bad.push('trạng thái là "' + st2.tt + '", mong đợi "' + q.trangThai + '"'); }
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
  if (trangThaiTiep && trangThaiTiep.chiLoi) {   // chayLaiLoi: chỉ các màn có lỗi lần trước
    const tenLoi = new Set(trangThaiTiep.chiLoi);
    danhSach = menuItems.filter(mi => [...tenLoi].some(t => t === mi.ten || t.startsWith(mi.ten + ' ›')));
    res.length = 0; // chạy lại thì thay kết quả cũ
  }
  console.log('%c[ita] Bắt đầu: ' + danhSach.length + ' mục menu', 'color:#b00;font-weight:bold');
  if (choGhiMoiTruong) console.log('%c[ita] GHI THẬT: ' + host + ' — tài khoản «' + TK + '» nằm trong ghi.tai_khoan của hồ sơ «' + (DU_AN.ten || '') + '», đã xác nhận', 'color:#b60;font-weight:bold');

  let idx = 0, dungGiuaChung = false;
  const MENU_TUYEN = new Map();   // [1.1] đường dẫn + tham số → tên mục menu đã kiểm
  try {
    for (const mi of (C.chiChayKichBan ? [] : danhSach)) {
      const khMenu = (() => { try { const u = new URL(mi.href, location.href); return mi.href ? u.pathname.replace(/\/+$/, '') + u.search + (/^#!?\//.test(u.hash) ? u.hash.replace(/\/+$/, '') : '') : ''; } catch (e) { return ''; } })();   // [GĐ 8] app định tuyến bằng # (#/a, #!/a): phần # là đường dẫn — bỏ nó thì mọi mục menu «cùng đường dẫn», chỉ kiểm mục đầu
      if (DA_XONG.has(mi.ten)) { if (khMenu && !MENU_TUYEN.has(khMenu)) MENU_TUYEN.set(khMenu, mi.ten); idx++; continue; }   // [1.1] chạy tiếp: vẫn nhớ đường dẫn của mục đã xong
      const tuyenMi = mi.href ? chuanTuyen(mi.href) : '';
      if (SAP_TEN.has(mi.ten) || (tuyenMi && SAP_TUYEN.has(tuyenMi))) { idx++; const sx = SAP.find(x => x.man === mi.ten || x.duong_dan === tuyenMi) || {}; missing.push(mi.ten + ' (bỏ qua: màn sập ' + (sx.duong_dan || '') + (sx.loi_da_biet ? ' — LỖI ĐÃ BIẾT ' + sx.loi_da_biet.ma + (sx.loi_da_biet.yc ? '/' + sx.loi_da_biet.yc : '') : '') + ')'); DA_XONG.add(mi.ten); continue; }
      // [1.1] mục menu trỏ ĐÚNG cùng đường dẫn + tham số với mục đã kiểm (tên tổ chức và «Trang chủ» cùng một trang) → không kiểm lại
      { const kh = khMenu;
        const cu = kh && MENU_TUYEN.get(kh); if (cu) { idx++; skipped.push({ man: mi.ten, chu: mi.ten, ly_do: 'mục menu cùng đường dẫn với «' + cu + '» đã kiểm: không kiểm lại' }); DA_XONG.add(mi.ten); continue; }
        if (kh) MENU_TUYEN.set(kh, mi.ten); }
      GOC = mi.ten; DANG = mi.ten; HIENTAI = mi.ten; TG_MUC = mi.ten; luuCkpt();
      TUYEN_MUC = (() => { try { return mi.href ? new URL(mi.href, location.href).pathname.replace(/\/+$/, '') : ''; } catch (e) { return ''; } })();   // [1.8.1] menu con trong nội dung
      const tMuc = Date.now();
      CO.tienDo = (++idx) + '/' + danhSach.length + ' ' + mi.ten;
      console.log('[ita] ' + CO.tienDo);
      // Mất kết nối máy chủ (phần lớn lệnh gọi lỗi mạng) → bỏ kết quả của mục này, chờ rồi thử lại; quá 3 lần thì ghi "chưa kiểm được"
      let matMang = false;
      try {   // [S1] màn sập giữa chừng → thoát mục này, chạy tiếp mục sau
      for (let lanThu = 0; lanThu < 4; lanThu++) {
        const r0 = res.length, i0 = inputs.length, t0 = TRUONG.length, s0 = skipped.length;
        const v0 = new Set(VISITED), f0 = new Set(DA_MO_FORM), l0 = new Set(DA_MO_LOC), tt0 = new Set(DA_TT);
        DEM_API = 0; DEM_NETERR = 0;
        resetLog();
        if (!(await openMenu(mi.mid))) { missing.push(mi.ten + ' (không thấy mục menu — trang đang ở ' + chuanTuyen(location.href) + '; đã thử quay về trang bắt đầu ' + TRANG_DAU + ')'); break; }   // [1.7.2] kèm lý do
        if (VUA_PHUC_HOI) {   // [S1] sau màn sập: chờ màn báo lỗi biến mất; còn hiện ở màn khác → app kẹt, phải tải lại trang
          const t0k = Date.now(); while (coManLoi() && Date.now() - t0k < 5000) await sleep(250);
          if (coManLoi()) { APP_SAP = mi.ten; nk('app kẹt màn báo lỗi', VUA_PHUC_HOI + ' → ' + chuanTuyen(location.href)); CO.dung = true; throw DUNG; }
          VUA_PHUC_HOI = '';
        }
        const ms = await settle(); TRANG_MUC = location.pathname.replace(/\/+$/, ''); await audit(mi.ten, ms);   // [1.8.1] trang app chuyển mục menu tới
        try { await tryInputs(mi.ten); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; inputs.push({ man: mi.ten, loi: 'lỗi khi thử ô: ' + e.message }); }
        try { await kiemDanhSach(mi.mid, [], mi.ten); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; skipped.push({ man: mi.ten, chu: 'danh sách', ly_do: 'lỗi khi kiểm sắp xếp / phân trang: ' + e.message }); }   // [1.4] 17c
        await moCacForm(mi.mid, [], mi.ten);   // mở form Thêm mới… của màn để kiểm kê trường
        try { await kiemCongTac(mi.ten); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; }   // [P004 M5]
        if (C.moHoSoDau) { try { await openFirstRow(mi.mid, mi.ten); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; } }
        try { await moHoSoTheoTrangThai(mi.mid, [], mi.ten); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; skipped.push({ man: mi.ten, chu: 'trạng thái', ly_do: 'lỗi khi mở hồ sơ theo trạng thái: ' + e.message }); }
        try { await explore(mi.mid, [], mi.ten, 1, new Set()); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; skipped.push({ man: mi.ten, chu: '*', ly_do: 'lỗi khi duyệt tab: ' + e.message }); }
        await closeDialog();
        matMang = DEM_API >= 2 && DEM_NETERR / DEM_API >= 0.6;
        if (!matMang) { if (C.thuLoiDoc) { try { await thuLoiDoc(mi, r0); } catch (e) { if (e === DUNG) throw e; GIA_LOI = null; GLD.push({ man: mi.ten, kq: 'CHƯA THỬ', quan_sat: 'lỗi công cụ: ' + (e && e.message || e) }); } } break; }
        // hoàn lại mọi thứ ghi trong lần thử hỏng
        res.length = r0; inputs.length = i0; skipped.length = s0;
        TRUONG.splice(t0).forEach(f => DA_GHI_TRUONG.delete(f.khoa));
        [[VISITED, v0], [DA_MO_FORM, f0], [DA_MO_LOC, l0], [DA_TT, tt0]].forEach(([a, b]) => { a.clear(); b.forEach(x => a.add(x)); });
        const cho = (window.__itaChoThu || 20) * (lanThu + 1);
        nk('mất kết nối', mi.ten + ' — ' + DEM_NETERR + '/' + DEM_API + ' lệnh lỗi mạng, chờ ' + cho + ' giây rồi thử lại');
        console.warn('[ita] Mất kết nối máy chủ ở "' + mi.ten + '" (' + DEM_NETERR + '/' + DEM_API + ' lệnh lỗi mạng). Chờ ' + cho + ' giây rồi thử lại (lần ' + (lanThu + 1) + '/3).');
        if (lanThu < 3) { CO.tienDo = '⏳ Mất kết nối máy chủ — chờ ' + cho + ' giây rồi thử lại "' + mi.ten + '"'; capNhatBang(); for (let k = 0; k < cho * 4; k++) { await sleep(250); await kiemCo(); } }
      }
      } catch (e) {
        if (e !== SAP_MAN) throw e;
        const sx = SAP_MOI || {}; SAP_MOI = null; VUA_PHUC_HOI = sx.duong_dan || chuanTuyen(location.href);
        missing.push(mi.ten + ' (màn sập ở ' + (sx.man || '') + ' — ' + (sx.duong_dan || '') + (sx.loi_da_biet ? ' — LỖI ĐÃ BIẾT ' + sx.loi_da_biet.ma + (sx.loi_da_biet.yc ? '/' + sx.loi_da_biet.yc : '') : '') + '; đã bỏ qua, chạy tiếp)');
        try { await closeDialog(); } catch (x) {}
      }
      if (matMang) missing.push(mi.ten + ' (chưa kiểm được: mất kết nối máy chủ sau 4 lần thử)');
      tgMuc().tong_ms += Date.now() - tMuc;
      DA_XONG.add(mi.ten);
      luuCkpt();   // lưu điểm dừng sau mỗi mục
    }
    // [1.1] hồ sơ mẫu (dataset của dự án): mở thẳng từng hồ sơ, kiểm như hồ sơ đầu (kể cả form của nút); không mở được thì ghi lý do
    for (const hm of (C.chiChayKichBan ? [] : (HO_SO_MAU || []))) {
      await kiemCo();
      const ten = '[hồ sơ mẫu] ' + hm.ma + (hm.nhan_chang ? ' › «' + hm.nhan_chang + '»' : '');
      if (hm.tai_khoan && !String(TK || '').toLowerCase().includes(String(hm.tai_khoan).toLowerCase())) { HSM_KQ.push({ ma: hm.ma, duong_dan: hm.duong_dan, ket_qua: 'không mở', ly_do: 'hồ sơ mẫu dành cho tài khoản «' + hm.tai_khoan + '»' }); continue; }
      if (DA_XONG.has(ten)) continue;
      HIENTAI = ten; TG_MUC = ten; CO.tienDo = ten; resetLog(); nk('mở hồ sơ mẫu', hm.ma + ' ' + hm.duong_dan);
      try { history.pushState({}, '', hm.duong_dan); dispatchEvent(new PopStateEvent('popstate', { state: {} })); } catch (e) {}
      const ms = await settle(300), toi = chuanTuyen(location.href) === chuanTuyen(hm.duong_dan), loiApi = apiErrs();
      if (!toi) { HSM_KQ.push({ ma: hm.ma, duong_dan: hm.duong_dan, ket_qua: 'không mở được', ly_do: 'app chuyển sang ' + location.pathname + ' (hồ sơ không còn, sai quyền, hoặc app không nhận điều hướng)' }); DA_XONG.add(ten); continue; }
      try { await audit(ten, ms, true); await moCacForm(null, [], ten); await closeDialog(); }
      catch (e) { if (e === DUNG) throw e; if (e !== SAP_MAN) throw e; SAP_MOI = null; }
      HSM_KQ.push({ ma: hm.ma, duong_dan: hm.duong_dan, ket_qua: loiApi.length ? 'đã mở, có lỗi API' : 'đã mở', ly_do: loiApi.slice(0, 2).join(' | ') });
      DA_XONG.add(ten); luuCkpt();
    }
    // [1.9] ghi thật — theo vai: sau vòng menu và hồ sơ mẫu (đã gom đủ danh sách bước máy chủ của các hồ sơ đã mở)
    if (C.__bo === 'ghi-that') { if (GHI_THAT.duyet) { try { await luotGhiThat(); } catch (e) { if (e === DUNG || e === SAP_MAN) throw e; GT_KQ.push({ luot: 'dọc', qt: '', buoc: '', ma: '', can_cu: '', ho_so: location.pathname, kq: 'CHƯA KIỂM', muc: '', quan_sat: 'lỗi công cụ ở lượt dọc: ' + (e && e.message || e), ms: '' }); } finally { GHI_THAT.mo = false; } }
      else GT_KQ.push({ luot: 'dọc', qt: '', buoc: '', ma: '', can_cu: '', ho_so: '', kq: 'CHƯA KIỂM', muc: '', quan_sat: 'cửa ghi đang đóng (chưa xác nhận ở lần chạy này): không bấm bước nào', ms: '' }); }
    for (const k of C.kichBan || []) { console.log('[ita] Kịch bản: ' + k.man); await runScenario(k); }
  } catch (e) {
    if (e === SAP_MAN) { dungGiuaChung = true; SAP_MOI = null; nk('dừng', 'màn sập ngoài vòng menu (kịch bản)'); }
    else if (e === DUNG) { dungGiuaChung = true; if (APP_SAP) { nk('dừng do ứng dụng sập', APP_SAP); console.warn('[ita] DỪNG: ứng dụng báo màn hình hỏng ở "' + APP_SAP + '" — tải lại trang rồi chạy tiếp, bỏ qua màn này.'); } else if (MAT_PHIEN) { nk('dừng do mất phiên', MAT_PHIEN); console.warn('[ita] DỪNG HẲN (không tự chạy tiếp): ' + MAT_PHIEN_LY_DO + (MAT_PHIEN_LAP ? ' — LẶP LẠI ở cùng màn.' : '') + ' — '); console.warn('[ita] DỪNG: mất phiên đăng nhập — ' + MAT_PHIEN + '. Đăng nhập lại cùng tài khoản rồi bấm Chạy để chạy tiếp.'); } else console.log('%c[ita] Đã dừng theo yêu cầu', 'color:#b60'); }
    else throw e;
  } finally {
    goHook();
    // gỡ dấu định danh menu
    document.querySelectorAll('[data-ita-menu]').forEach(e => { try { delete e.dataset.itaMenu; } catch (x) {} });
  }

  function luuCkpt() {
    const goc = { origin: location.origin, tk: TK, ts: Date.now(), ghiTich: GHI_TICH, daGhi: DA_GHI_TRUOC, ghiDaGui: GHI_DA_GUI, luot: LUOT, matKq: MAT_KQ, dang: DANG, sap: SAP, boQuaDoTaiLai: BO_DO_TAI_LAI, ngungBam: DUNG_BAM || NGUNG_BAM_TRUOC, xong: [...DA_XONG], visited: [...VISITED], ds: DS, nt: NT, doTg: DO_TG };
    let chu = '';
    try { chu = hoaChuoi(Object.assign({ res, inputs, truong: TRUONG, tcKq: TC_KQ, tcDa: [...TC_DA], koKq: KO_KQ, koDa: [...KO_DA], koDem: KO_DEM, buocMay: BUOC_MAY, hoc: HOC_LUOT, gtKq: GT_KQ, gtDa: [...GT_DA], gtId: GT_ID, axeKq: AXE_KQ, b17: b17Luu() }, goc)); localStorage.setItem(ckptKey(), chu); CKPT_GON = false; return; } catch (e) {}
    // [10a] localStorage hết chỗ: bản đầy đủ sang IndexedDB (kho lớn), localStorage chỉ giữ bản gọn để biết tiến độ
    if (chu) luuCkptLon(ckptKey(), chu).catch(e => nk('điểm dừng đầy đủ không lưu được', String(e && e.message || e)));
    // [S2] đầy chỗ: vẫn giữ tiến độ + màn sập (bản gọn) để tải lại không chạy lại từ đầu; kết quả chi tiết chỉ còn trong trang
    try { localStorage.setItem(ckptKey(), hoaChuoi(Object.assign({ gon: true }, goc))); if (!CKPT_GON) { CKPT_GON = true; nk('điểm dừng gọn', 'trình duyệt hết chỗ lưu'); console.warn('[ita] Trình duyệt gần hết chỗ lưu: kết quả chi tiết của điểm dừng chuyển sang kho lớn của trình duyệt (IndexedDB), tải lại trang vẫn chạy tiếp đủ.'); } } catch (e) {}
  }

  // So với danh mục trường mong đợi (nếu anh khai truongMongDoi)
  const thieuTruong = [];
  for (const [man, ds] of Object.entries(C.truongMongDoi || {})) {
    const co = TRUONG.filter(f => norm(f.man).includes(norm(man)));
    for (const t of ds || []) if (!co.some(f => norm(f.nhan) === norm(t) || norm(f.nhan).includes(norm(t)))) thieuTruong.push({ man, truong: t, so_truong_da_thay_o_man: co.length });
  }

  // Gộp các màn trùng (cùng tên màn + URL): xảy ra khi chạy tiếp sau tải lại, mục menu đang dở được chạy lại;
  // lần chạy lại không thu thêm trường đã có nên hiện "0 trường" — giữ bản có nhiều trường nhất, bổ sung ô còn trống.
  const resG = (() => {
    const m = new Map();
    for (const r of res) {
      const k = r.tab + '\u0001' + r.url, cu = m.get(k);
      if (!cu) { m.set(k, Object.assign({}, r)); continue; }
      const [goc, phu] = (+r.so_truong || 0) > (+cu.so_truong || 0) ? [Object.assign({}, r), cu] : [cu, r];
      for (const [kk, v] of Object.entries(phu)) if ((goc[kk] === '' || goc[kk] == null) && v !== '' && v != null) goc[kk] = v;
      const nut = [...new Set([goc.nut_tren_man, phu.nut_tren_man].filter(Boolean).join(' · ').split(' · ').filter(Boolean))].join(' · ');
      if (nut) goc.nut_tren_man = nut;
      m.set(k, goc);
    }
    return [...m.values()];
  })();
  const issues = resG.filter(r => CHECK.some(k => r[k])).map(r => { const o = Object.fromEntries(Object.entries(r).filter(([, v]) => v !== '' && v != null)); o.muc_do = mucDo(r) || 'ghi nhận'; const kl = CHECK.filter(k => coCC(r, k)).map(k => klCua(k, r[k])); o.ket_luan = o.muc_do === 'ghi nhận' ? 'Cần xem' : !kl.length || kl.includes('Sai') ? 'Sai' : 'Lệch chuẩn'; o.can_cu = CHECK.filter(k => r[k]).map(k => k + ': ' + canCuKiem(k, r[k]).join(' — ')).join(' | '); const xn = canXN(r); if (xn) o.can_xac_nhan = xn; return o; });
  const inputIssues = inputs.filter(i => i.loi);

  // 3.6: gom theo mẫu lỗi / thành phần — một lỗi component trên nhiều màn = 1 dòng
  const MAU = {}; let ccHien = '';   // căn cứ của mẫu đang gom (đặt trước mỗi lượt gọi themMau)
  const themMau = (khoa, loai, muc, chiTiet, man, xn) => {
    const kl = muc === 'ghi nhận' ? 'Cần xem' : KL_CC[ccHien.split(' — ')[0]] || 'Sai';
    const o = MAU[khoa] || (MAU[khoa] = { loai, ket_luan: kl, muc_do: muc, chi_tiet: chiTiet, nguyen_tac: NGUYEN_TAC[loai] || '', can_cu: ccHien, so_man: 0, vi_du_man: [], can_xac_nhan: xn || '', _m: new Set(), _cung: new Set() });
    if (!o._m.has(man)) { o._m.add(man); o.so_man++; if (o.vi_du_man.length < 4) o.vi_du_man.push(man); }
    return o;
  };
  // [tầng] một chỗ chỉ ra một dòng: cùng một thành phần trên một màn trúng nhiều phép kiểm → giữ phép có kết luận mạnh nhất, phép kia ghi phụ «cũng»
  const thangTP = r => { const g = {}; for (const k of THEO_TP) if (r[k] && r.__tp) for (const tp of new Set(r.__tp[k] || [])) (g[tp] = g[tp] || []).push(k);
    for (const tp in g) g[tp].sort((a, b) => HANG_KL[klCua(b, r[b])] - HANG_KL[klCua(a, r[a])]); return g; };   // g[tp][0] thắng, còn lại ghi «cũng»
  // [1.7.1] gom mã (UUID, số) TRƯỚC rồi mới cắt: cắt trước thì mã bị cắt dở không gom được, mỗi lệnh thành một mẫu
  const dongMau = x => { const s = duongMau(x); return s.length > 200 ? s.slice(0, 199) + '…' : s; };
  const duongMau = x => String(x).replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, ':id').replace(/\/\d+(?=\/|$)/g, '/:id');
  const THEO_TP = ['tieu_de_bi_cat', 'cat_chu_khong_tooltip', 'chuoi_dai_khong_ngat', 'ma_enum_lo'];
  for (const r of res) { const g = thangTP(r); for (const k of CHECK) {
    if (!r[k]) continue;
    const muc = mucCua(k, r[k]), xn = CAN_XN[k] ? CAN_XN[k](r[k]) : ''; ccHien = canCuKiem(k, r[k]).join(' — ');
    if (THEO_TP.includes(k) && r.__tp && (r.__tp[k] || []).length) { for (const tp of new Set(r.__tp[k])) if (g[tp][0] === k) { const o = themMau(k + '·' + tp, k, muc, 'thành phần ' + tp, r.tab, xn); g[tp].slice(1).forEach(x => o._cung.add(x)); } }
    else if (k === 'api_loi' || k === 'api_cham' || k === 'chan_ghi') { for (const p of String(r[k]).split(' | ')) { const c = dongMau(p.replace(/^\d+ms /, '')); ccHien = canCuKiem(k, p).join(' — '); const o = themMau(k + '·' + c, k, mucCua(k, p), c, r.tab, k === 'api_loi' ? (CAN_XN.api_loi(p) || '') : xn); if (k === 'chan_ghi' && /^\[công cụ bấm/.test(c)) o.nguyen_tac = NGUYEN_TAC.chan_ghi_nut; } }   // [1.7.1] lệnh ghi do công cụ bấm nút gửi ngay ≠ màn tự gửi
    else if (k === 'chu_la') { for (const p of String(r[k]).split(', ')) themMau(k + '·' + p, k, muc, p, r.tab, xn); }
    else if (k === 'du_lieu_nhay_cam') { for (const p of String(r[k]).split(' | ')) themMau(k + '·' + p.split(' «')[0], k, muc, p.split(' «')[0], r.tab, xn); }
    else if (k === 'wcag_loi') { for (const p of String(r[k]).split(' · ')) themMau(k + '·' + p.split(' ')[0], k, mucCua(k, p), p.replace(/ ×\d+$/, ''), r.tab, xn); }   // [1.1] mức theo từng luật   // [11a] mỗi luật axe một mẫu
    else if (['js_loi', 'quy_trinh_loi', 'dinh_dang_ngay_tron', 'dinh_dang_so_tron', 'rong_nhung_api_loi', 'tieu_de_lech_menu', 'phan_tram_vo_ly', 'truong_loi'].includes(k)) { const ct = String(r[k]).replace(/\s+/g, ' ').slice(0, 120); themMau(k + '·' + ct.replace(/\d+/g, 'N'), k, muc, ct, r.tab, xn); }
    else themMau(k, k, muc, '', r.tab, xn);
  } }
  for (const i of inputIssues) for (const p of String(i.loi).split(' | ')) {
    const xn = /^\[cần xác nhận\]/.test(p) ? 'kiểm bằng mắt' : '';
    const ct = p.replace(/^\[cần xác nhận\] /, '').replace(/\b(?!0\b)\d+/g, 'N').replace(/"[^"]*"/g, '"…"');
    // [3.26.1] lỗi máy chủ / trang khi tìm và số dòng vượt tổng là sự việc; còn lại là kỳ vọng tìm kiếm do công cụ đặt (vd gõ không dấu phải ra như có dấu)
    const muc = /⚠|^API lỗi|^JS lỗi/.test(p) ? 'cao' : /lớn hơn tổng/.test(ct) ? 'trung bình' : 'ghi nhận';
    ccHien = muc === 'ghi nhận' ? TU_DAT + ' — kỳ vọng tìm kiếm / lọc do công cụ đặt' : SU_VIEC + ' — ' + (muc === 'cao' ? 'máy chủ hoặc trang báo lỗi khi tìm' : 'số dòng lớn hơn tổng do chính màn ghi');
    themMau('o_nhap·' + i.loai + '·' + ct, 'o_nhap', muc, i.loai + ' — ' + ct, i.man + ' · ' + i.o, xn);
  }
  const RANK = { 'cao': 3, 'trung bình': 2, 'thấp': 1, 'nghi ngờ': 0, 'ghi nhận': -1 };
  // [tầng gom] ds_man: ĐỦ mọi màn của mẫu lỗi; vi_du_man: 4 màn đầu, chỉ cho bảng điều khiển gọn
  const mau_loi = Object.values(MAU).map(o => { o.ds_man = [...o._m]; o.cung = [...o._cung]; delete o._m; delete o._cung; return o; }).sort((a, b) => (RANK[b.muc_do] - RANK[a.muc_do]) || (b.so_man - a.so_man));
  // 3.6: hệ thống thiết kế & ngôn từ toàn app
  // [tầng gom] giữ ĐỦ mọi giá trị và mọi màn (giá trị hiếm — thứ cần tìm — không bị cắt); thứ tự: dùng nhiều trước
  const xep = bangGT => Object.entries(bangGT).map(([gt, o]) => ({ gia_tri: gt, lan: o.n, so_man: o.so_man, man: o.man || [] })).sort((a, b) => b.lan - a.lan);
  const dsKq = !C.kiemThietKe ? {} : {
    co_chu: { so_luong: Object.keys(DS.coChu).length, chuan_toi_da: chuanDS.coChuToiDa, pho_bien: xep(DS.coChu) },
    mau_chu: { so_luong: Object.keys(DS.mauChu).length, chuan_toi_da: chuanDS.mauChuToiDa, pho_bien: xep(DS.mauChu) },
    mau_nen: { so_luong: Object.keys(DS.mauNen).length, chuan_toi_da: chuanDS.mauNenToiDa, pho_bien: xep(DS.mauNen) },
    bo_goc: { so_luong: Object.keys(DS.boGoc).length, chuan_toi_da: chuanDS.boGocToiDa, pho_bien: xep(DS.boGoc) },
    do_bong: { so_luong: Object.keys(DS.doBong).length, chuan_toi_da: chuanDS.doBongToiDa, pho_bien: xep(DS.doBong) },
    lech_luoi: { luoi: chuanDS.luoi, so_gia_tri: Object.keys(DS.lechLuoi).length, pho_bien: xep(DS.lechLuoi) },
    nut_cung_nhan_khac_kieu: Object.values(DS.nut).filter(o => Object.keys(o.kieu).length > 1).map(o => ({ nhan: o.nhan, so_kieu: Object.keys(o.kieu).length, kieu: xep(o.kieu) })).sort((a, b) => b.so_kieu - a.so_kieu),
  };
  if (C.kiemThietKe) {
    // [1.7.1] hai loại căn cứ, hai khối: trái quy cách dự án (giá trị được phép, ngưỡng dự án tự khai ở quy-cach.json chuanDS) → «Sai»;
    // ngưỡng đếm của công cụ (chuanDS mặc định) → «Cần xem», kể cả khi đã nạp quy cách. Trước đây nạp quy cách là cả khối thành «Sai».
    const qcDS = (QUY_CACH && QUY_CACH.chuanDS) || {}, vuotQC = [], vuotNg = [];
    for (const [k, ten, khoa] of [['co_chu', 'cỡ chữ', 'coChuToiDa'], ['mau_chu', 'màu chữ', 'mauChuToiDa'], ['mau_nen', 'màu nền', 'mauNenToiDa'], ['bo_goc', 'bo góc', 'boGocToiDa'], ['do_bong', 'đổ bóng', 'doBongToiDa']])
      if (dsKq[k].chuan_toi_da && dsKq[k].so_luong > dsKq[k].chuan_toi_da) (khoa in qcDS ? vuotQC : vuotNg).push(dsKq[k].so_luong + ' ' + ten + ' (chuẩn ≤ ' + dsKq[k].chuan_toi_da + ')');
    if (dsKq.lech_luoi.so_gia_tri) ('luoi' in qcDS ? vuotQC : vuotNg).push(dsKq.lech_luoi.so_gia_tri + ' giá trị khoảng cách lệch lưới ' + chuanDS.luoi + 'px');
    if (dsKq.nut_cung_nhan_khac_kieu.length) vuotNg.push(dsKq.nut_cung_nhan_khac_kieu.length + ' nhãn nút có nhiều kiểu');
    const vuot = vuotQC;   // giá trị ngoài quy cách (bên dưới) cũng là trái quy cách dự án
    if (QUY_CACH) {   // [13e] giá trị ngoài danh sách được phép của quy cách dự án (số px; viền bo nhiều giá trị thì xét từng giá trị)
      for (const [k, ten, bang] of [['co_chu_px', 'cỡ chữ', DS.coChu], ['bo_goc_px', 'bo góc', DS.boGoc]]) if (Array.isArray(QUY_CACH[k])) { const n = ngoaiQuyCach(bang, QUY_CACH[k]); if (n.length) vuot.push(n.length + ' giá trị ' + ten + ' ngoài quy cách (' + QUY_CACH[k].join(', ') + '): ' + n.slice(0, 8).join(' · ')); }
      dsKq.can_cu = 'quy cách dự án — ' + (QUY_CACH.nguon || 'quy-cach.json');
    } else dsKq.can_cu = TU_DAT + ' — ngưỡng chuanDS của công cụ; chưa có quy cách thiết kế của dự án nên chỉ ghi nhận';
    dsKq.vuot_quy_cach = vuotQC; dsKq.vuot_nguong = vuotNg; dsKq.vuot_chuan = [...vuotQC, ...vuotNg];   // vuot_chuan: giữ cho bảng điều khiển / dữ liệu cũ
  }
  const nhieu = (bangGT, loc) => Object.values(bangGT).map(o => Object.entries(o)).filter(e => e.length > 1 && (!loc || loc(e)))
    .map(e => ({ cach_viet: e.map(([w, o]) => w + ' (' + o.so_man + ' màn)'), man: [...new Set(e.flatMap(([, o]) => o.man))] }));
  const giuDau = x => { let t = String(x).normalize('NFC'); for (const [a, b] of DAU_CU_MOI) t = t.split(a).join(b); return t; };
  const ntKq = !C.kiemNgonTu ? {} : {
    mot_tu_nhieu_cach_viet: nhieu(NT.tu, e => new Set(e.map(([w]) => w)).size > 1),
    khac_hoa_thuong: nhieu(NT.nhan, e => new Set(e.map(([w]) => giuDau(w))).size > 1 && new Set(e.map(([w]) => giuDau(w).toLowerCase())).size === 1),
    lan_tieng_nuoc_ngoai: xep(NT.ngoai), unicode_to_hop: xep(NT.nfd), dinh_dang_ngay_dung: xep(NT.ngay),
  };

  const ketQua = {
    url: location.origin, luc: new Date().toLocaleString('vi-VN'), thoi_gian_s: Math.round((Date.now() - tStart) / 1000),
    thoi_gian_theo_muc: Object.entries(DO_TG).map(([muc, o]) => Object.assign({ muc }, o)).sort((a, b) => (b.tong_ms || b.cho_ms) - (a.tong_ms || a.cho_ms)),   // [1.4c]
    dung_giua_chung: dungGiuaChung, ly_do_dung: !dungGiuaChung ? '' : (APP_SAP ? 'app kẹt ở màn báo lỗi sau khi một màn sập ("' + APP_SAP + '"): đã tải lại trang. Bản dán Console: dán lại đúng tệp bundle để chạy tiếp các mục chưa chạy.' : MAT_PHIEN ? 'DỪNG HẲN vì mất phiên đăng nhập (' + MAT_PHIEN + '). Căn cứ: ' + (MAT_PHIEN_LY_DO || 'mã 401') + '.'
      + (MAT_PHIEN_LAP ? ' LẶP LẠI: lần chạy trước (' + MAT_PHIEN_LAP + ') cũng mất phiên đúng ở màn này — đăng nhập lại rồi chạy tiếp sẽ lặp lại; kiểm tay màn này (có thể màn gọi đăng xuất / xoá phiên, hoặc tài khoản bị khoá) hoặc loại nó bằng ita.chay({ boQuaMenu: /…/ }).' : '')
      + ' Công cụ KHÔNG tự chạy tiếp (tránh vòng lặp). Muốn chạy phần còn lại: đăng nhập lại cùng tài khoản rồi bấm Chạy.' : 'dừng theo lệnh người chạy hoặc lỗi công cụ.'), menu_chua_chay: danhSach.map(x => x.ten).filter(t => !DA_XONG.has(t)), tai_khoan: TK || '(không nhận ra — khai chon_tai_khoan trong hồ sơ hoặc dacTa.vaiChon)', quyen_may_chu: QUYEN_MAY_CHU,
    nguon_menu: NGUON_MENU,   // [1.4]
    du_lieu_du_an: tomTatDuLieu(), tep_khong_nap_duoc: khongNhanGanNhat().slice(0, 50),   // [1.3]
    cau_hinh: { bo: C.__bo, khac_mac_dinh: Object.entries(C.__nguon || {}).map(([k, n]) => ({ khoa: k, gia_tri: hoaChuoi(C[k]).slice(0, 120), nguon: n })), da_luu: Object.keys(docCfgLuu()) },   // [1.2]
    mat_phien: MAT_PHIEN, mat_phien_can_cu: MAT_PHIEN_LY_DO, mat_phien_lap_lai: MAT_PHIEN_LAP, loi_403: MA403.slice(0, 100),
    ghi_tich: GHI_TICH, ghi_truoc_do: !GHI_TICH && DA_GHI_TRUOC, lenh_ghi_da_gui: GHI_DA_GUI.slice(),   // [1.8.1]
    dich_vu_401: DV401.map(x => Object.assign({ phien_chinh_con: PHIEN_CON.has(x.dv) }, x)), ho_so_mau: HSM_KQ.slice(), giao_dien_thuan: !!DU_AN.giao_dien_thuan,   // [1.1]
    ghi_that: C.__bo === 'ghi-that' ? { phien: GT_PHIEN, ket_qua: GT_KQ, ho_so_da_ghi: GT_ID, vai_da_chay: docVaiDaChay(), moi_vai: moiVaiTL(), nguong: { mo_man_ms: C.nguongMoMan, buoc_ms: C.nguongBuoc, so_ho_so_moi_qt: C.soHoSoMoiQT } } : null,
    man_loi_nang: SAP, man_sap: SAP, diem_dung_gon: CKPT_GON, muc_mat_ket_qua: MAT_KQ, buoc_may_chu: BUOC_MAY, quy_tac: (window.__itaQuyTac || {}).meta || null, thao_tac_cuoi: docNK().slice(-15),
    muc_quy_trinh: 1, co_dac_ta: !!C.dacTa, mo_ghi: choGhiMoiTruong,
    phien_ban: PHIEN_BAN, cach_nap: 'dán Console',
    ten_mien: location.hostname, cua_so: innerWidth + '×' + innerHeight + ' (tỉ lệ ' + (window.devicePixelRatio || 1) + ')',
    danh_sach_menu: danhSach.map(x => x.ten), di_vong_bo_chan: DI_VONG.slice(), ngung_bam_do_di_vong: DUNG_BAM || NGUNG_BAM_TRUOC,
    gia_loi_doc: GLD.slice(),   // [bước 2] mỗi màn một dòng: ĐẠT / SAI / CẦN XEM / CHƯA THỬ
    du_lieu_nap: NAP_DA_DUNG.slice(), mau_loi, he_thong_thiet_ke: dsKq, ngon_tu: ntKq, la_chan_tu_dau_trang: !!(LC && LC.som), nut_nghiep_vu_da_bat: nvOk(),
    lenh_di_vong_bo_chan: [...new Set(BYPASS)].slice(0, 20),
    so_muc_menu: danhSach.length, so_man_da_kiem: resG.length, man_co_van_de: issues.length,
    man_cao: issues.filter(r => r.muc_do === 'cao').length,
    man_trung_binh: issues.filter(r => r.muc_do === 'trung bình').length,
    man_ghi_nhan: issues.filter(r => r.muc_do === 'ghi nhận').length,
    dem_ket_luan: Object.fromEntries(Object.keys(HANG_KL).map(k => [k, mau_loi.filter(m => m.ket_luan === k).length])),   // [tầng] số mẫu lỗi theo chữ kết luận
    o_nhap_da_thu: inputs.length, o_nhap_co_loi: inputIssues.length,
    menu_khong_mo_duoc: missing,
    bieu_do_chua_bam_duoc: resG.filter(r => { const m = /^(\d+)\/(\d+)/.exec(r.bieu_do || ''); return m && +m[1] < +m[2]; }).map(r => r.tab + ' (' + r.bieu_do + ')'),
    van_de: issues, loi_o_nhap: inputIssues, kich_ban: scen, bo_qua_khong_bam: skipped,
    da_kiem: resG.map(r => r.tab + ' — ' + r.url), thu_o_nhap: inputs,
    // kiểm kê trường
    so_truong: TRUONG.length, truong_co_loi: TRUONG.filter(f => f.loi).length,
    so_form_da_mo: [...new Set(TRUONG.filter(f => /^form( nghiệp vụ)? «/.test(f.vung)).map(f => f.man + ' | ' + f.vung.split(' › ')[0].split(' · ')[0]))].length,
    form_da_mo: [...new Set(TRUONG.filter(f => /^form( nghiệp vụ)? «/.test(f.vung)).map(f => f.man + ' | ' + f.vung.split(' › ')[0].split(' · ')[0]))],
    tc_nhap_kq: TC_KQ,
    kiem_o: GH || DU_AN.kiem_luu ? { nguon: GH ? GH._nguon : null, dem: KO_DEM, dong: dongKiemO() } : null,   // [1.10.1] dự án không có gioi-han-o.json (PMS) vẫn phải thấy kết quả Lưu thử
    bien_o_dom: { dem: B17.kdDem, dong: B17.kd },   // [1.4] 17b
    bat_bien_ds: B17.bb,   // [1.4] 17c
    o_chon_tuy_bien: B17.ct,   // [1.4] 17d
    kiem_tro_nang: window.axe ? { cong_cu: 'axe-core ' + window.axe.version, bo_luat: AXE_THE, ds: AXE_KQ } : null,   // [11a]
    do_phu_quy_trinh: DO_PHU,   // bước 9: tài liệu × app × TC v7 × rà soát (70-nap.js, bo-doc/90)
    o_chon_cot_bo_qua: SO_CHON_COT,
    man_da_kiem: resG.map(r => ({ tab: r.tab, url: r.url, so_truong: r.so_truong, nut_tren_man: r.nut_tren_man, tieu_de_man: r.tieu_de_man || '' })),
    thieu_truong_so_voi_mong_doi: thieuTruong,
    danh_muc_truong: TRUONG.map(f => { const o = Object.assign({}, f); delete o.khoa; return o; }),
  };
  // đối chiếu với bảng đặc tả quy trình đã nạp (nếu có)
  const dsDT = docDacTa();
  if (dsDT.length) { try { ketQua.doi_chieu_dac_ta = doiChieuDacTa(ketQua, dsDT); } catch (e) { console.warn('[ita] Lỗi khi đối chiếu đặc tả: ' + e.message); } }
  if (ketQua.doi_chieu_dac_ta) { try { ketQua.phu_danh_muc_tc = phuDanhMucTC(ketQua, ketQua.doi_chieu_dac_ta); } catch (e) { console.warn('[ita] Lỗi khi đối chiếu danh mục TC: ' + e.message); } }
  try { ketQua.nghiem_thu = tinhNghiemThu(ketQua, DU_AN.nghiem_thu); } catch (e) { console.warn('[ita] Tiêu chí nghiệm thu: ' + e.message); }   // [1.10.4] luật trong hồ sơ dự án
  try { ketQua.ho_so_hoc = hocKetThuc(ketQua.man_da_kiem); } catch (e) { console.warn('[ita] Tự học hồ sơ: ' + e.message); }   // [1.10] chỉ đề xuất, không áp
  window.__ITA_AUDIT = { res, inputs, scen, skipped, ketQua };
  // lưu kết quả; nếu vượt dung lượng trình duyệt thì lưu bản rút gọn (bỏ danh sách lựa chọn)
  // lưu "kết quả gần nhất" chung và một bản riêng của tài khoản này (để đổi tài khoản không mất kết quả cũ)
  const luuKQ = key => { try { localStorage.setItem(key, hoaChuoi(ketQua)); return true; } catch (e) { try { localStorage.setItem(key, hoaChuoi(Object.assign({}, ketQua, { danh_muc_truong: ketQua.danh_muc_truong.map(f => Object.assign({}, f, { lua_chon: '' })), thu_o_nhap: [] }))); return true; } catch (x) { return false; } } };
  if (!luuKQ(KEY_LAST)) console.warn('[ita] Kết quả quá lớn để lưu vào trình duyệt; vẫn xuất được ngay bây giờ bằng ita.xuat()');
  luuKQ(lastKeyTK());
  if (!dungGiuaChung) { try { localStorage.removeItem(ckptKey()); } catch (e) {} xoaCkptLon(ckptKey()); }   // xong thì xoá điểm dừng của tài khoản này
  // tự tải báo cáo HTML khi chạy xong, để kết quả không bị mất khi đổi tài khoản / tải lại trang
  // [3.25] dừng vì app kẹt màn lỗi / mất phiên: vẫn tải báo cáo phần đã chạy TRƯỚC khi trang tải lại, để lỗi không bị mất
  if (C.tuTaiBaoCao && (!dungGiuaChung || APP_SAP || MAT_PHIEN)) { try { taiTep('ita-' + slugTK() + '-' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + (dungGiuaChung ? '-DANG-DO' : '') + '.html', sangHTML(ketQua), 'text/html'); } catch (e) {} }

  console.log('%c[ita] Xong: ' + res.length + ' màn · ' + issues.length + ' có vấn đề (mẫu lỗi: ' + (Object.entries(ketQua.dem_ket_luan || {}).filter(([, n]) => n).map(([k, n]) => k + ' ' + n).join(' · ') || 'không') + ') · ' + inputs.length + ' lần thử ô (' + inputIssues.length + ' lỗi)', 'color:#070;font-weight:bold');
  console.table(issues.map(r => ({ màn: r.tab, mức: r.muc_do, api_lỗi: r.api_loi || '', js: r.js_loi || '', quy_trình: r.quy_trinh_loi || '' })));
  console.log('%c[ita] Kiểm kê: ' + TRUONG.length + ' trường · ' + ketQua.truong_co_loi + ' trường có lỗi · ' + ketQua.so_form_da_mo + ' form đã đọc được' + ((DUNG_BAM || NGUNG_BAM_TRUOC) ? ' (CÓ PHẦN CHẠY Ở CHẾ ĐỘ NGỪNG BẤM NÚT NGHIỆP VỤ vì có yêu cầu mạng đi vòng — form chưa đọc đủ)' : '') + (thieuTruong.length ? ' · THIẾU ' + thieuTruong.length + ' trường so với danh mục mong đợi' : '') + '. Xuất: ita.xuat("truong")', 'color:#0b3d66;font-weight:bold');
  if (ketQua.doi_chieu_dac_ta) {
    const d = ketQua.doi_chieu_dac_ta;
    console.log('%c[ita] Đối chiếu đặc tả ' + gonMaDT(d.quy_trinh.map(q => q.ma)) + ':\n  ' + demBang(d).join('\n  '), 'color:#6a1b9a;font-weight:bold');
    const cl = d.ket_qua.filter(k => (k.kq === 'LỆCH' || k.kq === 'CẢNH BÁO') && k.loai_bang !== 'khung');
    if (cl.length) console.table(cl.map(k => ({ 'kết quả': k.kq, 'mã ca': k.ma, 'diễn giải': k.dg })));
    const clK = d.ket_qua.filter(k => k.kq === 'CẢNH BÁO' && k.loai_bang === 'khung').length;
    if (clK) console.log('[ita] Bảng khung: ' + clK + ' chỗ khác mốc, xem trong báo cáo HTML hoặc ita.xuat("dacta").');
  }
  capNhatBang();
  return ketQua;
}
