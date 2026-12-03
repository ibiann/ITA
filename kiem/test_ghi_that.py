# [1.9] Bộ «Ghi thật — theo vai» trên app giả kiểu rest-buoc (máy chủ thật trong bài thử, nhận lệnh ghi).
# Tài liệu giả qt-90: bước 1 «Gửi duyệt» (Trợ lý, Nháp → Chờ duyệt), bước 2 «Duyệt» (Chỉ huy, Chờ duyệt → Đã duyệt, kết thúc).
# Tài khoản thử có vai AC-TL = «Trợ lý». Hồ sơ /hs/1 ở chặng Nháp; bấm «Gửi duyệt» mở hộp có ô «Lý do *» bắt buộc, «Xác nhận» gửi POST.
#  - sach:      máy chủ chuyển sang Chờ duyệt                       → dòng ĐẠT, có đúng 1 POST, dữ liệu gửi không lộ tên công cụ
#  - sai_chang: máy chủ ghi nhận nhưng hồ sơ vẫn ở Nháp (ca cài lỗi) → dòng SAI mức cao, căn cứ «qt-90 bước 1»
#  - loi_500:   máy chủ trả 500                                      → dòng SAI mức cao
#  - cham:      máy chủ trả lời sau 2,5 giây                        → dòng CẦN XEM mức vừa (ngưỡng 2000 ms) + ĐẠT
#  - huy:       người dùng bấm Cancel ở hộp xác nhận                 → không chạy, 0 POST
#  - mien_khac: tên miền không có trong ghi_that.ten_mien            → không chạy, 0 POST
#  - chuan:     bộ «chuẩn» (chỉ đọc) trên cùng app                   → 0 POST, không có mục ghi thật
# Vai «Chỉ huy» chưa chạy → có trong «vai chưa chạy».
# Chạy: python3 -I kiem/test_ghi_that.py   (cần google-chrome)
import base64, gzip, json, os, signal, urllib.parse, pathlib, re, subprocess, sys, tempfile, threading, time
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

GOC = pathlib.Path(__file__).resolve().parent.parent
QT = """# Duyệt kế hoạch thử
| **Mã trong sổ** | `qt-90` |
<!-- máy sinh: vai-tro -->
| Vai trong sổ | Tên trong app | Điều kiện | Làm những bước |
|---|---|---|---|
| `tl` | Trợ lý (`tl`) |  | Gửi duyệt |
| `ch` | Chỉ huy (`ch`) |  | Duyệt |
<!-- hết: vai-tro -->
<!-- máy sinh: chang -->
| Chặng | Tên hiển thị | Vào bằng bước | Kết thúc? |
|---|---|---|---|
| `NHAP` | Nháp | — |  |
| `CHO` | Chờ duyệt | Gửi duyệt |  |
| `XONG` | Đã duyệt | Duyệt | kết thúc |
<!-- hết: chang -->
<!-- máy sinh: buoc -->
| # | Bước | Mã bước | Ai thực hiện | Từ chặng | Sang chặng | Phải có trước | Ghi lại |
|---|---|---|---|---|---|---|---|
| 1 | Gửi duyệt | `submit` | Trợ lý (`tl`) | `NHAP` | `CHO` | — | — |
| 2 | Duyệt | `approve` | Chỉ huy (`ch`) | `CHO` | `XONG` | — | — |
<!-- hết: buoc -->
"""
TRANG = """<!doctype html><meta charset="utf-8"><body>
<nav class="navigation" style="position:fixed;left:0;top:0;width:180px;height:900px"><a href="/">Trang chủ</a><a href="/hs/1">Hồ sơ kế hoạch</a></nav>
<main style="margin-left:200px"><h1 id="tde">Trang chủ</h1><div id="nd"></div></main>
<div id="hop"></div>
<script>
  const MODE = %s; window.__THONG_BAO = [];
  window.confirm = () => MODE !== 'huy'; window.alert = m => { window.__THONG_BAO.push(String(m)); };
  async function ve() {
    const nd = document.getElementById('nd');
    if (location.pathname !== '/hs/1') { document.getElementById('tde').textContent = 'Trang chủ'; nd.innerHTML = '<p>Chào mừng</p>'; return; }
    document.getElementById('tde').textContent = 'Hồ sơ kế hoạch';
    const j = await (await fetch('/api/hs/1')).json();
    nd.innerHTML = '<p>Chặng: ' + j.state + '</p>' + j.nextActions.filter(a => a.allowed).map(a => '<button data-a="' + a.action + '">' + a.label + '</button>').join(' ');
  }
  document.addEventListener('click', async e => {
    const a = e.target.closest('a[href]'); if (a) { e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); ve(); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a) { document.getElementById('hop').innerHTML = '<div role="dialog" style="position:fixed;top:100px;left:300px;background:#fff;border:1px solid #000;padding:20px"><label>Lý do * <textarea name="ly_do" required></textarea></label> <button id="xn" data-hd="' + b.dataset.a + '">Xác nhận</button> <button id="huy">Hủy</button></div>'; return; }
    if (b.id === 'huy') { document.getElementById('hop').innerHTML = ''; return; }
    if (b.id === 'xn') { const ly = document.querySelector('[name=ly_do]').value; if (!ly) return;
      try { await fetch('/api/hs/1/actions/' + b.dataset.hd, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ly_do: ly }) }); } catch (x) {}
      document.getElementById('hop').innerHTML = ''; ve(); }
  }, true);
  addEventListener('popstate', ve); ve();
</script>
<script>window.__itaHoSo = %s; window.__itaGioiHanO = { o: {}, _nguon: { tep: 'thử', ban: '', ghi_chu: '' } }; window.__itaGoiSan = %s;</script>
<script src="/tool.js"></script>
<script>
  addEventListener('load', () => setTimeout(async () => {
    let error = '';
    try { await ita.chay({ __bo: %s, tenMienDuocChay: null, kiemThietKe: false, kiemNgonTu: false, thuOTim: false, moHoSoDau: false, tuTaiBaoCao: false, kiemTroNang: false }); } catch (e) { error = e.message; }
    const kq = (window.__ITA_AUDIT && window.__ITA_AUDIT.ketQua) || {};
    const gt = kq.ghi_that ? { ket_qua: kq.ghi_that.ket_qua, phien: kq.ghi_that.phien, moi_vai: kq.ghi_that.moi_vai, vai_da_chay: kq.ghi_that.vai_da_chay, ho_so_da_ghi: kq.ghi_that.ho_so_da_ghi } : null;
    const d = JSON.stringify({ error, gt, thong_bao: window.__THONG_BAO, co_kq: !!kq.url });
    fetch('/__kq?d=' + encodeURIComponent(d)).catch(() => {});   // GET: lá chắn để qua
  }, 300));
</script></body>"""


def chay(mode, ho_so, bo='ghi-that'):
    tt = {'state': 'NHAP', 'post': []}

    def hanh_dong(state):
        if state == 'NHAP': return [{'action': 'submit', 'label': 'Gửi duyệt', 'allowed': True, 'ready': True}]
        if state == 'CHO': return [{'action': 'approve', 'label': 'Duyệt', 'allowed': False, 'ready': True}]
        return []

    with tempfile.TemporaryDirectory() as t:
        t = pathlib.Path(t)
        subprocess.run([sys.executable, '-I', str(GOC / 'cong-cu/dong_goi.py'), '--ra', str(t / 'tool.js')], check=True, stdout=subprocess.DEVNULL)
        tool = (t / 'tool.js').read_bytes()
        goi = [{'ten': 'qt-90.md', 'gz': base64.b64encode(gzip.compress(QT.encode())).decode(), 'bam': 'x', 'luc': ''}]
        trang = (TRANG % (json.dumps(mode), json.dumps(ho_so, ensure_ascii=False), json.dumps(goi), json.dumps(bo))).encode()

        class H(BaseHTTPRequestHandler):
            def log_message(self, *a): pass
            def gui(self, code, body, ct='application/json'):
                b = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
                self.send_response(code); self.send_header('content-type', ct); self.send_header('content-length', str(len(b))); self.end_headers(); self.wfile.write(b)
            def do_GET(self):
                p = self.path.split('?')[0]
                if p == '/__kq':
                    tt['kq'] = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query)['d'][0]; return self.gui(200, {})
                if p == '/tool.js': return self.gui(200, tool, 'text/javascript')
                if p == '/api/session': return self.gui(200, {'fullName': 'Nguyễn Văn Hùng', 'roles': ['AC-TL']})
                if p == '/api/hs/1': return self.gui(200, {'id': 1, 'state': tt['state'], 'nextActions': hanh_dong(tt['state'])})
                if p.startswith('/api/'): return self.gui(404, {'message': 'không có'})
                return self.gui(200, trang, 'text/html; charset=utf-8')
            def do_POST(self):
                n = int(self.headers.get('content-length') or 0); than = self.rfile.read(n).decode('utf-8', 'replace')
                tt['post'].append(self.path + ' ' + than)
                if mode == 'loi_500': return self.gui(500, {'message': 'Lỗi máy chủ'})
                if mode == 'cham': time.sleep(2.5)
                if self.path.endswith('/submit') and mode != 'sai_chang': tt['state'] = 'CHO'
                return self.gui(200, {'id': 1})

        sv = ThreadingHTTPServer(('127.0.0.1', 0), H); cong = sv.server_address[1]
        threading.Thread(target=sv.serve_forever, daemon=True).start()
        # thời gian thật (không dùng --virtual-time-budget: IndexedDB của trình duyệt treo dưới đồng hồ ảo, tài liệu nạp sẵn không vào được)
        try:
            with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as hs:
                cr = subprocess.Popen(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu', '--mute-audio', '--no-first-run', '--remote-debugging-port=0',
                                       '--user-data-dir=' + hs, 'http://127.0.0.1:%d/' % cong], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
                try:
                    het = time.time() + 300
                    while 'kq' not in tt and time.time() < het: time.sleep(0.5)
                finally:
                    try: os.killpg(cr.pid, signal.SIGKILL)
                    except ProcessLookupError: pass
                    cr.wait(10)
        finally:
            sv.shutdown()
    assert 'kq' in tt, 'Chrome chưa gửi kết quả sau 300 giây (%s)' % mode
    k = json.loads(tt['kq'])
    assert not k['error'], (mode, k['error'])
    k['post'] = tt['post']
    return k


HS = {'ten': 'thử', 'ten_mien': '127.0.0.1', 'kieu_app': 'rest-buoc', 'post_cho_qua': [],
      'ghi_that': {'ten_mien': ['127.0.0.1'], 'phien': {'duong_dan': '/api/session', 'vai': 'roles', 'ten': 'fullName'}, 'vai': {'AC-TL': 'Trợ lý'}}}
doc = lambda k: [x for x in k['gt']['ket_qua'] if x['luot'] == 'dọc' and x['ma'] == 'submit']
LO = re.compile(r'ita|kiem.?tra|\btest\b', re.I)

k = chay('sach', HS)
d = doc(k)
assert len(k['post']) == 1 and k['post'][0].startswith('/api/hs/1/actions/submit'), k['post']
assert not LO.search(k['post'][0]), ('lộ tên công cụ', k['post'])
assert [x['kq'] for x in d] == ['ĐẠT'] and 'qt-90 bước 1' in d[0]['can_cu'] and 'Chờ duyệt' in d[0]['quan_sat'], d
assert k['gt']['phien']['ten_vai'] == ['Trợ lý'], k['gt']['phien']
assert 'Chỉ huy' in k['gt']['moi_vai'] and 'Chỉ huy' not in [x['ten'] for x in k['gt']['vai_da_chay']], k['gt']
assert len(k['gt']['ho_so_da_ghi']) == 1, k['gt']['ho_so_da_ghi']

k = chay('sai_chang', HS); d = doc(k)
assert [(x['kq'], x['muc']) for x in d] == [('SAI', 'cao')] and 'Nháp' in d[0]['quan_sat'] and 'Chờ duyệt' in d[0]['quan_sat'], d

k = chay('loi_500', HS); d = doc(k)
assert [(x['kq'], x['muc']) for x in d] == [('SAI', 'cao')] and '500' in d[0]['quan_sat'], d

k = chay('cham', HS); d = doc(k)
assert sorted((x['kq'], x['muc']) for x in d) == [('CẦN XEM', 'vừa'), ('ĐẠT', '')], d

k = chay('huy', HS)
assert k['post'] == [] and not k['co_kq'], k

k = chay('mien_khac', dict(HS, ghi_that=dict(HS['ghi_that'], ten_mien=['khac.vn'])))
assert k['post'] == [] and not k['co_kq'] and any('khac.vn' in x for x in k['thong_bao']), k

k = chay('chuan', HS, bo='chuan')
assert k['post'] == [] and k['gt'] is None, k
print('đạt: đi đúng chặng → ĐẠT · sai chặng → SAI cao · máy chủ 500 → SAI cao · chậm → Cần xem vừa · Cancel / khác tên miền / bộ chỉ đọc → 0 lệnh ghi · dữ liệu gửi không lộ công cụ · vai chưa chạy có «Chỉ huy»')
