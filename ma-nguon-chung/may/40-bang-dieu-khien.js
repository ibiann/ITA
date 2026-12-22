/* ============================================================= *
 * 5. BẢNG ĐIỀU KHIỂN (Shadow DOM) + CÁC LỆNH ita.*              *
 * ============================================================= */
let host, root;
function moBang() {
  if (host) { host.style.display = host.style.display === 'none' ? 'block' : 'none'; return; }
  host = document.createElement('div'); host.id = 'ita-panel-host';
  // "all:initial" phải đứng TRƯỚC, nếu đứng sau sẽ xoá position/top/right/z-index → bảng nằm ngoài màn hình
  host.style.cssText = 'all:initial;position:fixed;top:12px;right:12px;z-index:2147483647;display:block';
  (document.documentElement || document.body).appendChild(host);
  root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = `
  <style>
    :host{all:initial}
    .w{font:13px/1.4 system-ui,Segoe UI,Arial;width:400px;max-width:calc(100vw - 24px);box-sizing:border-box;max-height:min(80vh,calc(100dvh - 24px));display:flex;flex-direction:column;
        background:#fff;color:#1a1a1a;border:1px solid #fff;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,.2);overflow:hidden}
    .w.gon .tabs,.w.gon .body{display:none}
    .h{display:flex;align-items:center;gap:6px;padding:8px 10px;background:#fff;color:#1a1a1a;border-bottom:1px solid #e3e3e3;cursor:move}
    .h b{flex:1;font-size:13px}
    .h button{background:transparent;border:0;color:#1a1a1a;cursor:pointer;font-size:14px;padding:2px 6px;border-radius:4px}.h button:hover{background:#f0f0f0}
    .tabs{display:flex;border-bottom:1px solid #ddd}
    .tabs button{flex:1;padding:7px;border:0;background:#f4f4f4;cursor:pointer;font:inherit}
    .tabs button.on{background:#fff;font-weight:600;box-shadow:inset 0 -2px 0 #0b3d66}
    .body{padding:12px;min-height:0;overflow:auto;overflow-wrap:anywhere}
    .section{display:flex;flex-direction:column;gap:6px;margin-top:14px;padding-top:12px;border-top:1px solid #ececec}.section:first-child{margin-top:0;padding-top:0;border-top:0}.section-title{font-weight:600}.section .r{margin:2px 0}
    .actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.actions #r-chay{grid-column:1/-1}.actions button{min-width:0}.body>div{min-width:0}
    .r{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
    button.b{padding:6px 10px;border:1px solid #0b3d66;background:#0b3d66;color:#fff;border-radius:5px;cursor:pointer;font:inherit}
    button.g{padding:6px 10px;border:1px solid #bbb;background:#fff;color:#1a1a1a;border-radius:5px;cursor:pointer;font:inherit}
    button:disabled{opacity:.45;cursor:default}
    textarea{width:100%;height:150px;font:12px/1.4 ui-monospace,Consolas,monospace;border:1px solid #ccc;border-radius:5px;padding:6px;box-sizing:border-box}
    .prog{font-size:12px;color:#444;margin:6px 0;min-height:18px}
    table{display:block;width:100%;max-width:100%;overflow-x:auto;overflow-wrap:normal;box-sizing:border-box;border-collapse:collapse;font-size:12px}th{white-space:nowrap}
    th,td{border:1px solid #e3e3e3;padding:4px 5px;text-align:left;vertical-align:top}
    tr.cao td{background:#fdecea}tr.tb td{background:#fff6e5}tr.row{cursor:pointer}tr.row:hover td{background:#eef5ff}
    .muted{color:#777;font-size:12px}
    .pill{display:inline-block;padding:1px 6px;border-radius:9px;font-size:11px}
    .pills{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}.pills .pill{cursor:pointer;font-size:12px;padding:2px 8px}
    .pill.cao{background:#c62828;color:#fff}.pill.tb{background:#e08600;color:#fff}.pill.thap{background:#777;color:#fff}
    select,input{font:inherit;padding:4px;border:1px solid #ccc;border-radius:4px;box-sizing:border-box;max-width:100%}
    label:has(>select){display:flex;flex-direction:column;gap:6px;align-items:stretch;width:100%}label:has(>input[type=checkbox]){display:flex;align-items:flex-start;gap:6px}input[type=checkbox]{flex-shrink:0;margin:2px 0 0}button:focus-visible,select:focus-visible,textarea:focus-visible,input:focus-visible{outline:2px solid #0b3d66;outline-offset:2px}
    .organize h2{font-size:16px;margin:0 0 4px}.organize h3{font-size:12px;color:#4d6271;text-transform:uppercase;letter-spacing:.04em;margin:0 0 8px}.organize .block{padding:12px 0;border-bottom:1px solid #e5ebef}.organize .block:first-child{padding-top:0}.organize .block:last-child{border:0}.organize textarea{height:260px;margin-top:8px}.organize .r{gap:8px}.organize .summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0}.organize .stat{background:#f2f6f8;border-radius:6px;padding:8px}.organize .stat strong{display:block;font-size:18px;color:#153e59}.organize .stat span{font-size:11px;color:#536977}.organize details summary{cursor:pointer;font-weight:600;color:#0b3d66}.organize #c-msg:not(:empty){margin-top:8px;padding:8px;background:#f2f6f8;border-radius:5px}.organize #res-tbl{margin-top:12px}
    @media(max-width:380px){.actions{grid-template-columns:repeat(2,minmax(0,1fr))}}
  </style>
  <div class="w">
    <div class="h" id="h"><b>ITA · kiểm giao diện</b><button id="min" title="Thu gọn — bấm lại để mở (Alt+Shift+D: ẩn / hiện cả bảng)" aria-expanded="true">▁</button></div>
    <div class="tabs">
      <button data-t="run" class="on">Chạy</button>
      <button data-t="cfg">Cấu hình</button>
      <button data-t="res">Kết quả</button>
    </div>
    <div class="body" id="body"></div>
  </div>`;
  // kéo thả
  (function keo() {
    const h = root.getElementById('h'); let sx, sy, ox, oy, on = false;
    h.addEventListener('mousedown', e => { if (e.target.tagName === 'BUTTON') return; on = true; sx = e.clientX; sy = e.clientY; const r = host.getBoundingClientRect(); ox = r.left; oy = r.top; host.style.left = ox + 'px'; host.style.top = oy + 'px'; host.style.right = 'auto'; e.preventDefault(); });
    addEventListener('mousemove', e => { if (!on) return; host.style.left = (ox + e.clientX - sx) + 'px'; host.style.top = (oy + e.clientY - sy) + 'px'; });
    addEventListener('mouseup', () => on = false);
  })();
  // [1.9] thu gọn còn thanh tiêu đề (bấm lại để mở); trước đây ẩn cả bảng, chỉ Alt+Shift+D mới hiện lại
  root.getElementById('min').onclick = () => { const w = root.querySelector('.w'), gon = w.classList.toggle('gon'), b = root.getElementById('min');
    b.textContent = gon ? '▢' : '▁'; b.title = gon ? 'Mở lại bảng' : 'Thu gọn — bấm lại để mở (Alt+Shift+D: ẩn / hiện cả bảng)'; b.setAttribute('aria-expanded', String(!gon)); };
  root.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { root.querySelectorAll('.tabs button').forEach(x => x.classList.remove('on')); b.classList.add('on'); veThe(b.dataset.t); });
  veThe('run');
}

// [1.7.2] dùng <template>: trong <div>, trình duyệt vứt <tr>/<td> đứng ngoài <table> → hàng bảng kết quả chỉ còn cái nhãn rơi ra ngoài bảng
function el(html) { const d = document.createElement('template'); d.innerHTML = html.trim(); return d.content.firstElementChild; }
function esc(s) { return cheChuoi(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function veThe(t) {
  const body = root.getElementById('body'); body.innerHTML = '';
  if (t === 'run') {
    body.appendChild(el(`<div>
      <div class="section"><span class="section-title">Điều khiển</span>
      <div class="actions">
        <button class="b" id="r-chay">▶ Chạy</button><button class="g" id="r-tham">🔍 Thăm dò</button>
        <button class="g" id="r-tam">⏸ Tạm dừng</button>
        <button class="g" id="r-dung">■ Dừng</button>
        <button class="g" id="r-loi">↻ Chạy lại mục lỗi</button>
        <button class="g" id="r-tay" title="Tự mở form / hồ sơ / hộp thoại rồi bấm để quét trường của nó">⌖ Quét màn này</button>
        <button class="g" id="r-dau" title="Bỏ điểm dừng của tài khoản này, chạy lại toàn bộ">⟲ Chạy lại từ đầu</button>
      </div></div>
      <div class="section"><span class="section-title">Tài liệu và nhật ký</span><div class="r">
        <button class="g" id="r-nk" title="Tải nhật ký các thao tác gần nhất (giữ qua tải lại trang)">☰ Nhật ký</button>
        <button class="g" id="r-nap" title="Chọn tệp quy trình / UC / TC để đối chiếu. Tệp công cụ không nhận ra sẽ được báo, không dùng">⇪ Nạp tệp</button>
        <button class="g" id="r-napthu" title="Chọn cả một thư mục; công cụ đọc từng tệp bên trong">⇪ Nạp thư mục</button>
        <button class="g" id="r-naptc" title="Chọn CSV hoặc ZIP chứa CSV test case được hỗ trợ">⇪ Nạp test case</button>
      </div>
      </div>
      <div class="section"><span class="section-title">Tuỳ chọn chạy</span>
      <div class="r"><label>Bộ cấu hình:
        <select id="r-hoso"><option value="chuan">chuẩn (mặc định)</option><option value="nhanh">nhanh — bề mặt mọi màn</option><option value="sau">sâu — trước bàn giao</option><option value="kiem-ke-truong">chỉ kiểm kê trường</option><option value="bao-mat">bảo mật (thêm XSS/SQL)</option><option value="ghi-that" id="r-gt-chon" hidden>Ghi thật — theo vai</option></select></label><div class="muted" id="r-gt-chu" style="width:100%;display:none">Ghi thật: chỉ bấm bước của vai đang đăng nhập; vai khác cần đăng nhập vai đó. Một người dùng, không thử tải nhiều người.</div>
      </div>
      <div class="r" id="r-ghi-dong" style="display:none"><label title="Cổng ghi của hồ sơ dự án: chỉ bật khi đúng tên miền và tài khoản trong mục «ghi» của hồ sơ, rồi bấm Chạy và xác nhận. Không lưu: tải lại trang là tắt." style="color:#b71c1c;font-weight:600"><input type="checkbox" id="r-ghi"> ✍ Ghi thật (lệnh ghi không bị chặn)</label> <span class="muted" id="r-ghi-ly"></span></div>
      <div class="r"><label title="Chụp ngay lúc kiểm, chỉ màn lỗi mức cao / trung bình, có khung đánh dấu chỗ lỗi. Trình duyệt sẽ hỏi chia sẻ tab: chọn tab hiện tại. Không tắt chia sẻ cho tới hết lần chạy."><input type="checkbox" id="r-chup"> 📷 Chụp ảnh màn lỗi (cao / trung bình)</label></div>
      </div>
      <div class="section"><span class="section-title">Ảnh lỗi</span>
      <div class="r"><button class="g" id="r-anh" disabled title="Tải một tệp ảnh có khung đánh dấu chỗ lỗi (riêng, không nằm trong báo cáo chính). Ảnh được lưu trong trình duyệt, giữ qua tải lại trang.">📷 Tải ảnh lỗi (0)</button><button class="g" id="r-xanh" disabled title="Xoá ảnh lỗi đã lưu của tài khoản này">🗑 Xoá ảnh</button></div>
      </div>
      <div class="section"><span class="section-title">Trạng thái</span>
      <div class="prog" id="r-prog"></div>
      <div class="muted" id="r-note"></div>
      </div>
    </div>`));
    // [1.8] ô «📷»: xin quyền chia sẻ tab NGAY trong cú bấm (đồng bộ, trước mọi await), xong mới chạy; không được quyền thì vẫn chạy, không ảnh
    const batChupNeuChon = () => root.getElementById('r-chup').checked ? ita.batChup() : Promise.resolve(true);
    // [1.8.1] cổng ghi: chỉ cú bấm THẬT của người (isTrusted) khi ô «✍ Ghi thật» đang tích mới đặt GHI_BAM; đọc xong bỏ tích (không lưu)
    const xinGhi = ev => { const o = root.getElementById('r-ghi'); GHI_BAM = (ev && ev.isTrusted && o && o.checked && root.getElementById('r-ghi-dong').style.display !== 'none') ? Date.now() : 0; if (o) o.checked = false; };
    root.getElementById('r-chay').onclick = ev => { xinGhi(ev); const h = root.getElementById('r-hoso').value; batChupNeuChon().then(() => ita.chay(h ? { __bo: h } : undefined)); };   // [1.2] bộ áp cho lần chạy, không lưu
    root.getElementById('r-tham').onclick = async () => {   // 3.6
      const rows = await ita.thamDo(); if (!rows) return;
      let box = root.getElementById('r-thamdo'); if (!box) { box = document.createElement('div'); box.id = 'r-thamdo'; root.getElementById('r-note').parentElement.appendChild(box); }
      box.innerHTML = '<table><thead><tr><th></th><th>Mục</th><th>Công cụ nhận ra</th></tr></thead><tbody>' + rows.map(r => '<tr><td>' + esc(r['']) + '</td><td>' + esc(r.muc) + '</td><td>' + esc(r.ket_qua) + (r.goi_y ? '<div class="muted">' + esc(r.goi_y) + '</div>' : '') + '</td></tr>').join('') + '</tbody></table>';
    };
    root.getElementById('r-tam').onclick = () => { if (CO.tamDung) { ita.tiep(); root.getElementById('r-tam').textContent = '⏸ Tạm dừng'; } else { ita.tamDung(); root.getElementById('r-tam').textContent = '▶ Tiếp'; } };
    root.getElementById('r-dung').onclick = () => ita.dung();
    root.getElementById('r-loi').onclick = ev => { xinGhi(ev); batChupNeuChon().then(() => ita.chayLaiLoi()); };
    root.getElementById('r-nk').onclick = () => { const ds = docNK(); taiTep('ita-nhat-ky-' + slugTK() + '-' + new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-') + '.csv', '\ufeffgiờ,tài khoản,loại,nội dung,url\n' + ds.map(x => [x.t, x.tk, x.loai, x.nd, x.url].map(v => '"' + String(v || '').replace(/"/g, '""') + '"').join(',')).join('\n'), 'text/csv'); ita.nhatKy(); };
    root.getElementById('r-nap').onclick = () => ita.nap();
    root.getElementById('r-napthu').onclick = () => ita.napThuMuc();
    root.getElementById('r-naptc').onclick = () => ita.napTC();
    root.getElementById('r-dau').onclick = ev => { xinGhi(ev); const h = root.getElementById('r-hoso').value; (root.getElementById('r-chup').checked ? ita.batChup(undefined, true) : Promise.resolve(true)).then(() => ita.chayLaiTuDau(h ? { __bo: h } : undefined)); };   // [1.8] chạy lại từ đầu: bỏ ảnh đã lưu
    root.getElementById('r-anh').onclick = () => ita.taiAnhLoi();
    root.getElementById('r-xanh').onclick = () => { const d = demAnh(); if (window.confirm('Xoá ' + d.n + ' ảnh lỗi đã lưu của tài khoản này?')) ita.xoaAnhLoi(); };
    root.getElementById('r-prog').textContent = dongTrangThai() || 'Chưa chạy.';   // [1.10.13] đổi tab rồi quay lại vẫn giữ dòng trạng thái
    capNhatNutAnh(); capNhatOGhi();   // [1.8.1]
    root.getElementById('r-tay').onclick = async () => { const n = root.getElementById('r-note'); n.textContent = 'Đang quét màn này…'; const ds = await ita.quetManNay(); n.textContent = 'Quét tay: ' + (ds ? ds.length : 0) + ' trường. Gom được ' + docTay().length + ' trường. Xuất: ita.xuat("truong-tay")'; };
    // gợi ý tiếp tục nếu có điểm dừng
    TK = taiKhoan();
    let note = 'Tài khoản: ' + (TK || '(không nhận ra)') + '.';
    try { const c = localStorage.getItem(ckptKey()); if (c) { const ck = doChuoi(c); if (ck.origin === location.origin && ck.tk === TK) note += ' Có điểm dừng lúc ' + new Date(ck.ts).toLocaleString('vi-VN') + ' (' + ck.xong.length + ' mục đã xong): bấm Chạy để tiếp, hoặc "Chạy lại từ đầu".'; } } catch (e) {}
    root.getElementById('r-note').textContent = note;
  }
  if (t === 'cfg') {
    const cur = cfgHienTai();
    const show = Object.fromEntries(Object.keys(KIEU).map(k => [k, cur[k]]));
    body.appendChild(el(`<div class="organize">
      <div class="block"><h2>Cấu hình</h2><div class="muted">Sửa cú pháp JavaScript; có thể dùng /regex/. Bấm Áp dụng để lưu.</div>
      <label for="c-txt" class="muted">Giá trị cấu hình</label><textarea id="c-txt" spellcheck="false"></textarea>
      <div class="r">
        <button class="b" id="c-ap">Áp dụng &amp; lưu</button>
        <button class="g" id="c-lai">Về mặc định</button>
      </div><div class="muted" id="c-msg" role="status"></div></div>
      <div class="block"><h3>Chuyển cấu hình</h3><div class="muted">Xuất vào ô phía trên để sao chép, hoặc dán cấu hình vào ô để nhập.</div><div class="r">
        <button class="g" id="c-xuat">Xuất</button>
        <button class="g" id="c-nhap">Nhập</button>
      </div></div>
    </div>`));
    root.getElementById('c-txt').value = jsLiteral(show);
    root.getElementById('c-ap').onclick = () => {
      try { const o = new Function('return (' + root.getElementById('c-txt').value + ')')(); const err = []; for (const k in o) { const e = kiemKieu(k, o[k]); if (e) err.push(e); } if (err.length) { root.getElementById('c-msg').textContent = '⚠ ' + err.join('; '); return; } ita.dat(o); root.getElementById('c-msg').textContent = '✔ Đã lưu.'; } catch (e) { root.getElementById('c-msg').textContent = '⚠ Sai cú pháp: ' + e.message; }
    };
    root.getElementById('c-lai').onclick = () => { ita.datLai(); veThe('cfg'); };
    root.getElementById('c-xuat').onclick = () => { root.getElementById('c-txt').value = ita.xuatCauHinh(); root.getElementById('c-msg').textContent = 'Đã đưa cấu hình ra ô trên, copy để chuyển máy.'; };
    root.getElementById('c-nhap').onclick = () => { try { ita.nhapCauHinh(root.getElementById('c-txt').value); root.getElementById('c-msg').textContent = '✔ Đã nhập.'; veThe('cfg'); } catch (e) { root.getElementById('c-msg').textContent = '⚠ ' + e.message; } };
  }
  if (t === 'res') {
    let kq; try { kq = doChuoi(localStorage.getItem(KEY_LAST) || 'null'); } catch (e) {}
    kq = (window.__ITA_AUDIT && window.__ITA_AUDIT.ketQua) || kq;
    if (!kq) { body.appendChild(el('<div class="muted">Chưa có kết quả.</div>')); return; }
    const head = el(`<div class="organize">
      <div class="block"><h2>Kết quả kiểm tra</h2><div class="muted">${esc(kq.luc)}</div>
      <div class="summary"><div class="stat"><strong>${esc(kq.so_man_da_kiem)}</strong><span>Màn đã kiểm</span></div><div class="stat"><strong>${esc(kq.man_co_van_de)}</strong><span>Màn có vấn đề</span></div><div class="stat"><strong>${esc(kq.o_nhap_co_loi)}</strong><span>Ô nhập có lỗi</span></div></div>
      <div class="muted">Kiểm kê: ${kq.so_truong || 0} trường · ${kq.truong_co_loi || 0} trường có lỗi · ${kq.so_form_da_mo || 0} form đã mở${(kq.thieu_truong_so_voi_mong_doi || []).length ? ' · <b style="color:#c62828">thiếu ' + kq.thieu_truong_so_voi_mong_doi.length + ' trường</b>' : ''}</div></div>
      <div class="block"><h3>Danh sách kết quả</h3><div class="r">
        <label>Lọc: <select id="f-muc"><option value="">tất cả</option><option>Sai</option><option>Lệch chuẩn</option><option>Không thống nhất</option><option>Cần xem</option><option value="__truong">trường có lỗi</option><option value="__thieu">thiếu trường</option><option value="__mau">theo mẫu lỗi</option><option value="__ds">thiết kế &amp; ngôn từ</option></select></label>
      </div><div class="r"><button class="g" id="x-gon" title="Đổi giữa bảng đầy đủ và chỉ dải trạng thái (rê chuột lên nhãn để thấy tên màn, bấm để mở màn)"></button></div></div>
      <details class="block"><summary>Xuất kết quả</summary><div class="r">
        <button class="g" id="x-json">JSON</button><button class="g" id="x-csv">CSV</button><button class="g" id="x-html">HTML</button><button class="g" id="x-mau">Mẫu lỗi (CSV)</button><button class="b" id="x-truong">Danh mục trường (CSV)</button>${kq.ho_so_hoc ? '<button class="g" id="x-hoso" title="Bản nháp ho-so.json ITA tự soạn từ những gì thấy khi chạy, mỗi mục kèm căn cứ. Chỉ là đề xuất: duyệt rồi mới lưu vào du-an/&lt;tên dự án&gt;/">⤓ Hồ sơ tự học (' + kq.ho_so_hoc.dong.length + ' mục)</button>' : ''}
      </div></details></div>`);
    let gon = false;   // mở bảng chi tiết trước; có thể chuyển sang dải trạng thái
    body.appendChild(head);
    const wrap = el('<div id="res-tbl"></div>'); body.appendChild(wrap);
    const render = () => {
      const f = root.getElementById('f-muc').value;
      const nx = root.getElementById('x-gon'); nx.textContent = gon ? '▤ Mở rộng bảng' : '▭ Gọn: chỉ trạng thái'; nx.disabled = f.startsWith('__');
      if (f === '__mau' || f === '__ds') {   // 3.6
        if (f === '__ds') { wrap.innerHTML = htmlThietKe(kq) || '<div class="muted">Không có dữ liệu (bản chạy cũ hoặc đã tắt).</div>'; return; }
        const ml = kq.mau_loi || []; wrap.innerHTML = ml.length ? '' : '<div class="muted">Không có mục khớp.</div>'; if (!ml.length) return;
        const tb3 = el('<table><thead><tr><th>Kết luận</th><th>Mẫu lỗi</th><th>Số màn</th></tr></thead><tbody></tbody></table>');
        ml.forEach(m => tb3.querySelector('tbody').appendChild(el(`<tr><td>${esc(m.ket_luan || m.muc_do)}</td><td><b>${esc(m.loai)}</b>${m.chi_tiet ? ' — ' + esc(m.chi_tiet) : ''}<div class="muted">${esc(m.nguyen_tac)}${m.can_xac_nhan ? ' · cần xác nhận: ' + esc(m.can_xac_nhan) : ''}</div><div class="muted">vd: ${esc((m.vi_du_man || []).join(' · '))}${m.so_man > (m.vi_du_man || []).length ? ' (+' + (m.so_man - (m.vi_du_man || []).length) + ' màn — đủ danh sách trong báo cáo)' : ''}</div></td><td>${esc(m.so_man)}</td></tr>`)));
        wrap.appendChild(tb3); return;
      }
      if (f === '__truong' || f === '__thieu') {
        const ds = f === '__truong'
          ? (kq.danh_muc_truong || []).filter(x => x.loi).slice(0, 300).map(x => [x.man, (x.vung ? x.vung + ' · ' : '') + (x.nhan || '(không nhãn)') + ' [' + x.loai + ']', x.loi])
          : (kq.thieu_truong_so_voi_mong_doi || []).map(x => [x.man, x.truong, 'không thấy trên giao diện (' + x.so_truong_da_thay_o_man + ' trường đã thấy ở màn)']);
        wrap.innerHTML = ds.length ? '' : '<div class="muted">Không có mục khớp.</div>';
        if (!ds.length) return;
        const tb2 = el('<table><thead><tr><th>Màn</th><th>Trường</th><th>Vấn đề</th></tr></thead><tbody></tbody></table>');
        ds.forEach(d => tb2.querySelector('tbody').appendChild(el(`<tr><td>${esc(d[0])}</td><td>${esc(d[1])}</td><td>${esc(d[2])}</td></tr>`)));
        wrap.appendChild(tb2); return;
      }
      const rows = (kq.van_de || []).filter(r => !f || r.ket_luan === f);
      wrap.innerHTML = rows.length ? '' : '<div class="muted">Không có mục khớp.</div>';
      if (!rows.length) return;
      if (gon) {
        const dai = el('<div class="pills"></div>');
        rows.forEach(r => { const sp = el(`<span class="pill ${r.ket_luan === 'Sai' ? 'cao' : r.ket_luan === 'Lệch chuẩn' ? 'tb' : 'thap'}" title="${esc(r.tab)}">${esc(r.ket_luan || r.muc_do)}</span>`); sp.onclick = () => ita.moMan(r.url, r.tab); dai.appendChild(sp); });
        wrap.appendChild(dai); return;
      }
      const tb = el('<table><thead><tr><th>Màn</th><th>Kết luận</th><th>Vấn đề</th></tr></thead><tbody></tbody></table>');
      const body2 = tb.querySelector('tbody');
      rows.forEach(r => {
        const cls = r.ket_luan === 'Sai' ? 'cao' : r.ket_luan === 'Lệch chuẩn' ? 'tb' : '';
        const pill = cls || 'thap';
        const van = [r.api_loi && 'API: ' + r.api_loi, r.js_loi && 'JS: ' + r.js_loi, r.quy_trinh_loi && 'Quy trình: ' + r.quy_trinh_loi, r.rong_nhung_api_loi, r.o_khong_nhan && 'Ô không nhãn: ' + r.o_khong_nhan, r.tieu_de_bi_cat && 'Tiêu đề cắt: ' + r.tieu_de_bi_cat, r.nghi_ngo_so_lech && 'Nghi số lệch: ' + r.nghi_ngo_so_lech,
          r.du_lieu_nhay_cam && 'Dữ liệu nhạy cảm: ' + r.du_lieu_nhay_cam, r.ma_enum_lo && 'Mã lộ ra: ' + r.ma_enum_lo, r.cat_chu_khong_tooltip && 'Chữ cắt không tooltip: ' + r.cat_chu_khong_tooltip,
          r.chuoi_dai_khong_ngat && 'Chuỗi dài không ngắt: ' + r.chuoi_dai_khong_ngat, r.dinh_dang_ngay_tron && 'Ngày trộn: ' + r.dinh_dang_ngay_tron, r.dinh_dang_so_tron && 'Số trộn: ' + r.dinh_dang_so_tron,
          r.tieu_de_lech_menu && 'Tiêu đề lệch menu: ' + r.tieu_de_lech_menu, r.nut_chinh_nhieu && 'Nhiều nút chính: ' + r.nut_chinh_nhieu, r.can_xac_nhan && 'Cần xác nhận: ' + r.can_xac_nhan].filter(Boolean).map(esc).join('<br>');   // 3.5: escape dữ liệu lấy từ trang
        const tr = el(`<tr class="row ${cls}"><td>${esc(r.tab)}</td><td><span class="pill ${pill}">${esc(r.ket_luan || r.muc_do)}</span></td><td>${van}</td></tr>`);
        tr.onclick = () => ita.moMan(r.url, r.tab);
        body2.appendChild(tr);
      });
      wrap.appendChild(tb);
    };
    root.getElementById('f-muc').onchange = render;
    root.getElementById('x-gon').onclick = () => { gon = !gon; render(); };
    root.getElementById('x-json').onclick = () => ita.xuat('json');
    root.getElementById('x-csv').onclick = () => ita.xuat('csv');
    root.getElementById('x-html').onclick = () => ita.xuat('html');
    root.getElementById('x-mau').onclick = () => ita.xuat('mau');
    root.getElementById('x-truong').onclick = () => ita.xuat('truong');
    if (kq.ho_so_hoc) root.getElementById('x-hoso').onclick = () => ita.xuat('ho-so');   // [1.10] seam: bỏ nút này là bỏ lối tải trên bảng (báo cáo HTML và ita.xuat('ho-so') vẫn còn)
    render();
  }
}

const dongTrangThai = () => CO.dangChay ? 'Đang: ' + CO.tienDo : CO.tienDo;
function capNhatBang() {
  if (!root) return;
  const p = root.getElementById('r-prog'); if (p) p.textContent = dongTrangThai() || 'Xong.';
  const onRes = root.querySelector('.tabs button[data-t=res].on'); if (onRes) veThe('res');
  capNhatNutAnh();   // [1.8]
  capNhatOGhi();   // [1.8.1]
}
// [1.8.1] ô «✍ Ghi thật»: chỉ hiện khi hồ sơ khai «ghi»; khoá (kèm lý do) khi sai tên miền / tài khoản
// [1.10.13] kèm bộ «Ghi thật — theo vai» (hồ sơ khai «ghi_that»). Hồ sơ đọc xong SAU khi vẽ bảng, nên 90-khoi-dong gọi lại hàm này
function capNhatOGhi() {
  if (!root) return;
  const d = root.getElementById('r-ghi-dong'); if (!d) return;
  const gt = root.getElementById('r-gt-chon'), coGT = !!(window.__itaHoSo || {}).ghi_that;
  gt.hidden = !coGT; root.getElementById('r-gt-chu').style.display = coGT ? '' : 'none'; if (!coGT && gt.selected) root.getElementById('r-hoso').value = 'chuan';
  const dk = dieuKienGhi(taiKhoan()); d.style.display = dk.co ? '' : 'none';
  const o = root.getElementById('r-ghi'); if (o) { o.disabled = !dk.ok || !!CO.dangChay; if (!dk.ok) o.checked = false; }
  const ly = root.getElementById('r-ghi-ly'); if (ly) ly.textContent = dk.co && !dk.ok ? '(không bật được: ' + dk.ly_do + ')' : '';
}

// In đối tượng JS có kèm /regex/ cho dễ đọc
function jsLiteral(o, ind = '') {
  if (o instanceof RegExp) return o.toString();
  if (o === null) return 'null';
  if (Array.isArray(o)) { if (!o.length) return '[]'; return '[\n' + o.map(v => ind + '  ' + jsLiteral(v, ind + '  ')).join(',\n') + '\n' + ind + ']'; }
  if (typeof o === 'object') { const ks = Object.keys(o); if (!ks.length) return '{}'; return '{\n' + ks.map(k => ind + '  ' + k + ': ' + jsLiteral(o[k], ind + '  ')).join(',\n') + '\n' + ind + '}'; }
  return JSON.stringify(o);
}

// Tải tệp
function taiTep(ten, noiDung, kieu) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([noiDung], { type: kieu })); a.download = ten;
  // không gắn link vào trang: app nào nghe click ở document để tự chuyển trang sẽ bắt link «blob:…» và chuyển trang thay vì tải
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function sangCSV(kq) {
  const rows = kq.van_de || []; const cols = ['tab', 'url', 'ket_luan', 'can_cu', 'du_lieu_nhay_cam', 'api_loi', 'js_loi', 'quy_trinh_loi', 'quy_trinh_trang_thai', 'rong_nhung_api_loi', 'gia_loi_doc', 'o_khong_nhan', 'tieu_de_bi_cat', 'chu_la', 'phan_tram_vo_ly', 'so_dong_vuot_tong', 'van_dang_tai', 'tran_ngang', 'chan_ghi', 'chan_ghi_noi_dung', 'nghi_ngo_so_lech',
    'ma_enum_lo', 'cat_chu_khong_tooltip', 'chuoi_dai_khong_ngat', 'dinh_dang_ngay_tron', 'dinh_dang_so_tron', 'tieu_de_lech_menu', 'nut_chinh_nhieu', 'can_xac_nhan'];
  const q = v => '"' + cheChuoi(v == null ? '' : v).replace(/"/g, '""') + '"';
  return '\ufeff' + cols.join(',') + '\n' + rows.map(r => cols.map(c => q(r[c])).join(',')).join('\n');
}
// Danh mục trường → CSV (mở bằng Excel, đối chiếu với đặc tả / Phụ lục)
const COT_TRUONG = [['goc', 'Mục menu'], ['man', 'Màn'], ['vung', 'Vùng'], ['nhan', 'Nhãn trường'], ['loai', 'Kiểu'], ['bat_buoc', 'Bắt buộc'],
  ['so_lua_chon', 'Số lựa chọn'], ['lua_chon', 'Các lựa chọn'], ['gia_tri', 'Giá trị đang hiện'], ['nguon_nhan', 'Nguồn nhãn'], ['ten_ma', 'name/id'], ['loi', 'Lỗi'], ['ghi_chu', 'Ghi chú']];
function sangCSVTruong(ds) {
  const q = v => '"' + cheChuoi(v == null ? '' : v).replace(/"/g, '""') + '"';
  return '﻿' + COT_TRUONG.map(c => q(c[1])).join(',') + '\n' + (ds || []).map(r => COT_TRUONG.map(c => q(r[c[0]])).join(',')).join('\n');
}
