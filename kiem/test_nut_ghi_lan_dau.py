# [1.10.13] Chỗ «Ghi thật» hiện ngay khi dán, không đợi đổi tab; dòng trạng thái không mất khi đổi tab. Chạy: python3 -I kiem/test_nut_ghi_lan_dau.py [tệp ITA.js]
# Bảng vẽ trước khi hồ sơ dự án đọc xong từ kho trình duyệt, nên bản trước 1.10.13 giấu ô «✍ Ghi thật» và bộ «Ghi thật — theo vai» tới khi đổi tab.
import json, pathlib, re, socket, subprocess, sys, tempfile, time

GOC = pathlib.Path(__file__).resolve().parent.parent
tep = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else GOC / 'dist/chung/ita.js'
ma = tep.read_text(encoding='utf-8')
ban = tuple(map(int, re.search(r"const PHIEN_BAN = '(\d+)\.(\d+)\.(\d+)", ma).groups()))
if len(sys.argv) < 2 and ban < (1, 10, 13):   # bản DQTV có mã riêng, hồ sơ gói sẵn nên không gặp lỗi này
    print('BỎ: bản %d.%d.%d chưa có phần sửa 1.10.13 (chỉ sửa bản chung)' % ban)
    sys.exit(0)

with tempfile.TemporaryDirectory() as t:
    t = pathlib.Path(t)
    (t / 'tool.js').write_text(ma, encoding='utf-8')
    (t / 'thu.html').write_text((GOC / 'kiem/thu_nut_ghi_lan_dau.html').read_text(encoding='utf-8'), encoding='utf-8')
    so = socket.socket(); so.bind(('127.0.0.1', 0)); cong = so.getsockname()[1]; so.close()
    mc = subprocess.Popen([sys.executable, '-I', '-m', 'http.server', str(cong), '--bind', '127.0.0.1', '--directory', str(t)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    def mo(buoc, ho_so_chrome):
        r = subprocess.run(['node', str(GOC / 'kiem/mo_chrome.mjs'), 'http://127.0.0.1:%d/thu.html?buoc=%d' % (cong, buoc), str(t / ho_so_chrome), '60'],
                           capture_output=True, text=True, timeout=100)
        assert r.returncode == 0 and r.stdout, 'Chrome không trả kết quả (lần %d): %s' % (buoc, r.stderr[-300:])
        k = json.loads(r.stdout); print('lần %d:' % buoc, json.dumps(k, ensure_ascii=False))
        assert k['loi_js'] == 'không' and 'loi_trang_thu' not in k, k
        return k
    try:
        time.sleep(0.8)
        k1 = mo(1, 'p'); k2 = mo(2, 'p'); k3 = mo(3, 'q')
    finally:
        mc.terminate()

hien = lambda x: (x['o'], x['bo'])
assert hien(k1['vua_dan']) == (False, False), 'chưa có hồ sơ thì không được hiện chỗ ghi thật'
assert hien(k1['vua_nap']) == (True, True), 'vừa nạp hồ sơ phải hiện cả hai chỗ ghi thật'
assert hien(k2['vua_dan']) == (True, True), 'dán lại khi hồ sơ đã lưu phải hiện cả hai chỗ ghi thật'
assert not k2['vua_dan']['khoa'], k2
assert k3['vua_nap']['o'] and k3['vua_nap']['khoa'], 'sai tên miền thì ô phải khoá'
assert all(not x['tich'] and x['chon'] == 'chuan' for x in (k1['vua_nap'], k1['doi_tab'], k2['vua_dan'], k3['vua_nap'])), 'không được tự tích / tự chọn ghi thật'
assert k1['vua_nap']['trang_thai'].startswith('Đã nạp 1 tệp') and k1['doi_tab']['trang_thai'] == k1['vua_nap']['trang_thai'], 'đổi tab làm mất dòng trạng thái'
assert k2['vua_dan']['trang_thai'] == 'Chưa chạy.', k2
print('đạt: chỗ ghi thật hiện ngay, không tự bật, sai tên miền vẫn khoá; dòng trạng thái giữ qua đổi tab')
