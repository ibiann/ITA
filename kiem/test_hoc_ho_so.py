# [1.10] Tự học hồ sơ dự án (may/39-hoc-ho-so.js) trên app giả, máy chủ thật trong bài thử, Chrome chạy ngầm.
#  - hoc:       app giả dáng DQTV, KHÔNG có hồ sơ (giao diện thuần): gốc /dqtv, GET /api/session {fullName, email, token, roles},
#               hồ sơ trả nextActions {action, allowed}, app tự POST /api/search khi mở màn, 2 màn sập cùng chữ báo lỗi.
#               Chạy 2 lần cùng hồ sơ trình duyệt → bản nháp: goc_duong_dan /dqtv, kieu_app rest-buoc, phien /api/session roles fullName,
#               mau_man_loi theo chữ màn sập, post_cho_qua [] + /api/search trong _nguon, lan_chay 2.
#               Không áp: hồ sơ sau lần chạy vẫn là giao diện thuần; 0 lệnh ghi tới máy chủ; không lộ tên, thư, mã phiên.
#  - sach:      app ở gốc «/», không có phiên, không có bước, không sập → chỉ ten_mien + post_cho_qua; không đề xuất gì khác.
#  - doi_chieu: nạp hồ sơ thật du-an/dqtv/ho-so.json (đổi tên máy sang 127.0.0.1) trên app giả dáng DQTV → cột «so với hồ sơ» khớp
#               ở goc_duong_dan, kieu_app, phien.duong_dan / vai / ten. Bảng so ghi ra .100x/must-not-break/hoc-doi-chieu.txt
#  - ham:       hàm thuần timPhienHoc (Node): khoá lồng «user.roles» / «user.fullName»; không nhận câu dài làm mã vai.
# Chạy: python3 -I kiem/test_hoc_ho_so.py   (cần google-chrome, node)
import json, os, pathlib, signal, subprocess, sys, tempfile, threading, time, urllib.parse
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

GOC = pathlib.Path(__file__).resolve().parent.parent
RA = GOC / '.100x' / 'must-not-break'
TEN_NGUOI, THU, MA_PHIEN = 'Trần Thị Mai Hoa', 'maihoa@vi-du.invalid', 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI0MiJ9.c2lnbmF0dXJl'
CHU_SAP = 'Màn này gặp lỗi và đã dừng lại để không hiện số liệu sai.'

TRANG = """<!doctype html><meta charset="utf-8"><title>App thử</title><body>
<nav class="navigation" style="position:fixed;left:0;top:0;width:180px;height:900px">%(menu)s</nav>
<main style="margin-left:200px"><h1 id="tde">Trang</h1><div id="nd"></div></main>
<script>
  const KIEU = %(kieu)s, GOC_APP = %(goc)s; window.__XAC = []; window.confirm = m => { window.__XAC.push(String(m)); return true; }; window.alert = () => {};
  { const C0 = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { if (this.hasAttribute('download')) return; return C0.apply(this, arguments); }; }   // bài thử: không tải tệp về ~/Downloads
  window.__F = window.fetch; window.__BLOB = null; const COU = URL.createObjectURL; URL.createObjectURL = b => { window.__BLOB = b; return COU.call(URL, b); };
  async function ve(dau) {   // dau: lần vẽ đầu khi trang tải (trước khi công cụ chạy) → không tự gửi lệnh ghi
    const p = location.pathname, nd = document.getElementById('nd'), tde = document.getElementById('tde');
    if (KIEU !== 'sach') { const s = await (await fetch('/api/session')).json(); window.__TEN = s.fullName; }
    if (/\\/sap-/.test(p)) { tde.textContent = ''; nd.innerHTML = '<p>%(sap)s</p>'; console.error('Error: Minified React error #31; visit https://react.dev/errors/31'); return; }
    if (KIEU !== 'sach' && !dau && /\\/ds$/.test(p)) fetch('/api/search', { method: 'POST', body: '{"q":""}' }).catch(() => {});   // app tự gửi lệnh tìm (ghi) khi mở màn
    if (/\\/hs\\/1$/.test(p)) { const j = await (await fetch('/api/hs/1')).json(); tde.textContent = 'Hồ sơ'; nd.innerHTML = '<p>Chặng: ' + j.state + '</p>'; return; }
    tde.textContent = 'Màn ' + p; nd.innerHTML = '<p>Nội dung ' + p + '</p><table><tr><th>Cột</th></tr><tr><td>1</td></tr></table>';
  }
  document.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (a) { e.preventDefault(); history.pushState(null, '', a.getAttribute('href')); ve(); } }, true);
  addEventListener('popstate', () => ve()); ve(true);
</script>
<script>window.__itaHoSo = %(ho_so)s;</script>
<script src="/tool.js"></script>
<script>
  addEventListener('load', () => setTimeout(async () => { for (let lan = 0; lan < %(lan)d; lan++) {   // nhiều lần chạy trong cùng trang (cùng localStorage)
    if (lan) { history.pushState(null, '', %(dau)s); await ve(true); }
    let error = '';
    try { await ita.chay({ __bo: 'chuan', tenMienDuocChay: null, kiemThietKe: false, kiemNgonTu: false, thuOTim: false, moHoSoDau: false, tuTaiBaoCao: false, kiemTroNang: false }); } catch (e) { error = e.message; }
    const kq = (window.__ITA_AUDIT && window.__ITA_AUDIT.ketQua) || {};
    let xuat = null; try { xuat = ita.xuat('ho-so'); } catch (e) { error += ' xuat: ' + e.message; }
    let html = ''; try { ita.xuat('html'); html = await window.__BLOB.text(); } catch (e) { error += ' html: ' + e.message; }
    const d = JSON.stringify({ error, hoc: kq.ho_so_hoc || null, xuat, ho_so_sau: window.__itaHoSo, kho: localStorage.getItem('ita.hoc.v1|' + location.origin), html, man: (kq.man_da_kiem || []).map(r => r.url) });
    await window.__F('/__kq', { method: 'POST', body: d });   // fetch gốc của trang, không qua công cụ
  } }, 300));
</script></body>"""


def mo_chrome(cong, duong, hs, tt, khoa):
    cr = subprocess.Popen(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu', '--mute-audio', '--no-first-run', '--remote-debugging-port=0',
                           '--user-data-dir=' + hs, 'http://127.0.0.1:%d%s' % (cong, duong)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
    try:
        het = time.time() + 240
        while khoa not in tt and time.time() < het: time.sleep(0.5)
    finally:
        try: os.killpg(cr.pid, signal.SIGKILL)
        except ProcessLookupError: pass
        cr.wait(10)
    assert khoa in tt, 'Chrome chưa gửi kết quả sau 240 giây (%s)' % khoa


def chay(kieu, ho_so=None, so_lan=1):
    goc = '' if kieu == 'sach' else '/dqtv'
    # hoc: màn sập đi trước màn tự gửi lệnh ghi (lỗi trong 3 giây sau một lệnh bị chặn, lõi kiểm coi là do công cụ gây ra)
    # doi_chieu: hồ sơ DQTV nhận chữ màn sập → app «kẹt màn báo lỗi» thì dừng lần chạy, nên màn sập để cuối
    muc = ['/a', '/b', '/c'] if kieu == 'sach' else ['/dqtv', '/dqtv/sap-1', '/dqtv/sap-2', '/dqtv/hs/1', '/dqtv/ds'] if kieu == 'hoc' else ['/dqtv', '/dqtv/hs/1', '/dqtv/ds', '/dqtv/sap-1', '/dqtv/sap-2']
    ten = {'/dqtv': 'Trang chủ', '/dqtv/sap-1': 'Báo cáo', '/dqtv/sap-2': 'Thống kê', '/dqtv/hs/1': 'Hồ sơ', '/dqtv/ds': 'Danh sách', '/a': 'Trang chủ', '/b': 'Báo cáo', '/c': 'Thống kê'}
    menu = ''.join('<a href="%s">%s</a>' % (u, ten[u]) for u in muc)
    tt = {'post': [], 'ra': []}
    with tempfile.TemporaryDirectory() as t:
        t = pathlib.Path(t)
        subprocess.run([sys.executable, '-I', str(GOC / 'cong-cu/dong_goi.py'), '--ra', str(t / 'tool.js')], check=True, stdout=subprocess.DEVNULL)
        tool = (t / 'tool.js').read_bytes()
        trang = (TRANG % {'menu': menu, 'kieu': json.dumps(kieu), 'goc': json.dumps(goc), 'sap': CHU_SAP, 'ho_so': json.dumps(ho_so, ensure_ascii=False), 'lan': so_lan, 'dau': json.dumps(muc[0])}).encode()

        class H(BaseHTTPRequestHandler):
            def log_message(self, *a): pass
            def gui(self, code, body, ct='application/json'):
                b = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
                self.send_response(code); self.send_header('content-type', ct); self.send_header('content-length', str(len(b))); self.end_headers(); self.wfile.write(b)
            def do_GET(self):
                p = self.path.split('?')[0]
                if p == '/tool.js': return self.gui(200, tool, 'text/javascript')
                if p == '/api/session' and kieu != 'sach': return self.gui(200, {'fullName': TEN_NGUOI, 'email': THU, 'token': MA_PHIEN, 'roles': ['AC-CHT', 'AC-TLQL']})
                if p == '/api/hs/1' and kieu != 'sach': return self.gui(200, {'id': 1, 'state': 'NHAP', 'nextActions': [{'action': 'submit', 'label': 'Gửi duyệt', 'allowed': True}]})
                if p.startswith('/api/'): return self.gui(404, {'message': 'không có'})
                if p == '/favicon.ico': return self.gui(404, b'', 'text/plain')
                return self.gui(200, trang, 'text/html; charset=utf-8')
            def do_POST(self):
                n = int(self.headers.get('content-length') or 0); than = self.rfile.read(n).decode('utf-8', 'replace')
                if self.path == '/__kq': tt['ra'].append(json.loads(than)); tt['kq%d' % len(tt['ra'])] = 1; return self.gui(200, {})
                tt['post'].append(self.path)
                return self.gui(200, {})

        sv = ThreadingHTTPServer(('127.0.0.1', 0), H); cong = sv.server_address[1]
        threading.Thread(target=sv.serve_forever, daemon=True).start()
        try:
            with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as hs:
                mo_chrome(cong, muc[0], hs, tt, 'kq%d' % so_lan)
        finally:
            sv.shutdown()
    for k in tt['ra']: assert not k['error'], (kieu, k['error'])
    return tt


def kiem_khong_lo(k, kieu):
    for chu in (TEN_NGUOI, THU, MA_PHIEN, 'maihoa'):
        for ten, gt in (('kho', k['kho'] or ''), ('bản nháp', json.dumps(k['xuat'], ensure_ascii=False)), ('mục báo cáo', json.dumps(k['hoc'], ensure_ascii=False))):
            assert chu not in gt, ('lộ dữ liệu cá nhân', kieu, ten, chu)


def kiem_nguon(hs):
    for k in hs:
        if k in ('_nguon', '_hoc'): continue
        assert (hs['_nguon'].get(k) or '').strip(), ('mục không có căn cứ', k)


# --- hàm thuần (Node, không cần trình duyệt)
ma = (GOC / 'may/39-hoc-ho-so.js').read_text(encoding='utf-8')
js = ma + """
const a = timPhienHoc({ data: { user: { fullName: 'X Y', roles: ['QT', 'NV'] } } });
const b = timPhienHoc({ name: 'X', roles: ['một câu dài có khoảng trắng'] });
const c = timPhienHoc({ roles: ['QT'] });
console.log(JSON.stringify({ a, b, c, buoc: coBuocHoc({ x: [{ action: 'a', allowed: true }] }), khong: coBuocHoc({ x: [{ action: 'a' }] }) }));"""
r = json.loads(subprocess.run(['node', '-e', 'globalThis.location={href:"http://h/",origin:"http://h",hostname:"h"};' + js], capture_output=True, text=True, check=True).stdout)
assert r['a'] == {'vai': 'data.user.roles', 'ten': 'data.user.fullName', 'ma': ['QT', 'NV'], 'nguoi': True}, r['a']
assert r['b'] is None and r['c'] is None and r['buoc'] is True and r['khong'] is False, r

# --- hoc: không hồ sơ, 2 lần chạy
tt = chay('hoc', None, 2)
k1, k2 = tt['ra']
assert tt['post'] == [], ('lệnh ghi tới máy chủ', tt['post'])
for k in (k1, k2):
    assert k['ho_so_sau'] and k['ho_so_sau'].get('giao_dien_thuan') and 'goc_duong_dan' not in k['ho_so_sau'] and 'ghi_that' not in k['ho_so_sau'], ('bản học bị áp', k['ho_so_sau'])
    kiem_khong_lo(k, 'hoc')
hs = k2['xuat']
assert k1['hoc']['lan_chay'] == 1 and k2['hoc']['lan_chay'] == 2 and hs['_hoc']['lan_chay'] == 2, (k1['hoc']['lan_chay'], k2['hoc']['lan_chay'])
assert hs['ten_mien'] == '127.0.0.1' and hs['post_cho_qua'] == [] and isinstance(hs['ten'], str), hs
assert hs.get('goc_duong_dan') == '/dqtv', hs
assert hs.get('kieu_app') == 'rest-buoc', hs
assert hs.get('ghi_that') == {'phien': {'duong_dan': '/api/session', 'vai': 'roles', 'ten': 'fullName'}, 'vai': {'AC-CHT': '', 'AC-TLQL': ''}}, hs.get('ghi_that')
assert 'ten_mien' not in hs['ghi_that'], 'bản nháp mở cửa ghi thật'
assert hs.get('mau_man_loi') and __import__('re').search(hs['mau_man_loi'], CHU_SAP), hs.get('mau_man_loi')
assert 'POST /api/search' in hs['_nguon']['post_cho_qua'], hs['_nguon']['post_cho_qua']
assert '2/2 lần chạy' in hs['_nguon']['ghi_that'], hs['_nguon']['ghi_that']
kiem_nguon(hs)
assert k2['hoc']['ho_so'] == hs, 'ita.xuat("ho-so") khác mục báo cáo'
h = k2['html']
assert 'Hồ sơ dự án ITA tự học — chờ duyệt' in h and 'download="ho-so.json"' in h and 'ITA chưa tự học được' in h, 'báo cáo thiếu mục tự học'
lk = urllib.parse.unquote(h.split('download="ho-so.json" href="data:application/json;charset=utf-8,')[1].split('"')[0])
assert json.loads(lk) == hs, 'liên kết tải trong báo cáo khác bản nháp'
RA.mkdir(parents=True, exist_ok=True)
(RA / 'hoc-bao-cao.html').write_text(h, encoding='utf-8')
(RA / 'hoc-ho-so.json').write_text(json.dumps(hs, ensure_ascii=False, indent=2), encoding='utf-8')

# --- sach: app thường → không đề xuất gì ngoài tên máy
tt = chay('sach')
k = tt['ra'][0]; hs = k['xuat']
assert tt['post'] == [], tt['post']
assert set(hs) == {'ten', 'ten_mien', 'post_cho_qua', '_nguon', '_hoc'}, ('app sạch mà đề xuất thêm', {x: hs[x] for x in hs if x not in ('_nguon', '_hoc')})
assert 'Chưa thấy lệnh ghi nào' in hs['_nguon']['post_cho_qua'], hs['_nguon']
kiem_nguon(hs)

# --- doi_chieu: hồ sơ DQTV thật (đổi tên máy) → khớp
that = json.loads((GOC / 'du-an/dqtv/ho-so.json').read_text(encoding='utf-8'))
that['ten_mien'] = '127.0.0.1'; that['ghi_that']['ten_mien'] = ['127.0.0.1']
tt = chay('doi_chieu', that)
k = tt['ra'][0]
assert set(tt['post']) <= {'/api/search'}, ('chỉ lệnh hồ sơ DQTV cho qua (post_cho_qua) được tới máy chủ', tt['post'])
assert k['hoc']['doi_chieu'] is True, k['hoc']
sv = {d['khoa']: d['so_voi'] for d in k['hoc']['dong']}
assert sv.get('ghi_that.vai', '').startswith('khớp — 2/'), sv
for x in ('ten_mien', 'goc_duong_dan', 'kieu_app', 'ghi_that.phien'):
    assert sv.get(x) == 'khớp', (x, sv.get(x), sv)
assert k['ho_so_sau']['ten'] == 'DQTV', 'hồ sơ đang dùng bị thay'
(RA / 'hoc-doi-chieu.html').write_text(k['html'], encoding='utf-8')
(RA / 'hoc-doi-chieu.txt').write_text('\n'.join('%-26s %-40s %s' % (d['khoa'], d['gia_tri'][:40], d['so_voi']) for d in k['hoc']['dong']) + '\n', encoding='utf-8')
print('đạt: hàm tìm phiên (khoá lồng, bỏ câu dài) · học 2 lần trên app dáng DQTV: gốc /dqtv, rest-buoc, /api/session roles+fullName, chữ màn sập, 0 lệnh ghi, không áp, không lộ tên/thư/mã phiên, liên kết tải = bản nháp · app sạch: không đề xuất thêm · đối chiếu hồ sơ DQTV: 4/4 mục khớp (phiên gộp một dòng)')
