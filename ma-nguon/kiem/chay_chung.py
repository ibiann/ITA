# Chạy bộ kiểm trên mã BẢN CHUNG (ma-nguon/chung/may, ma-nguon/chung/bo-doc). Chạy: python3 -I ma-nguon/kiem/chay_chung.py [tên bài …]
# Thêm --pms: chạy trên mã BẢN PMS (ma-nguon/du-an/pms/ma-nguon) thay cho mã bản chung.
# Dựng bản tạm của kho, thay mã DQTV bằng mã bản chung rồi gọi ma-nguon/kiem/chay_dqtv.py ở đó. Dữ liệu dự án chỉ làm mẫu thử; không đụng cây làm việc.
import shutil, subprocess, sys, tempfile
from pathlib import Path

GOC = Path(__file__).resolve().parents[2]
PMS = '--pms' in sys.argv
chon = [x for x in sys.argv[1:] if x != '--pms']
NGUON = GOC / ('ma-nguon/du-an/pms/ma-nguon' if PMS else 'ma-nguon/chung')
# Bài không áp dụng cho bản chung, kèm lý do. In ra mỗi lần chạy để không bị quên.
BO = {'test_dqtv_nap_tc.py': 'nút nạp nhận tệp XLSX H1, chỉ bản DQTV có',
      'test_dqtv_xlsx_h1.py': 'bộ đọc XLSX H1, chỉ bản DQTV có',
      'test_dqtv_hai_chang.py': 'cửa ghi thật theo mã hồ sơ: bản chung CHƯA sửa, chờ DQTV chạy thật một vai (P008 B5)'}

co = {p.name for p in (GOC / 'ma-nguon/kiem').glob('test_*')} - {'test_buoc14.mjs', 'test_buoc17.mjs'}   # hai bài này do tệp .sh gọi
if la := set(chon) - (co - set(BO)):
    sys.exit('Không có bài hoặc bài không áp dụng cho bản chung: ' + ', '.join(sorted(la)))
with tempfile.TemporaryDirectory(prefix='ita-kiem-chung-') as d:
    t = Path(d)
    for ten in ('ma-nguon', 'docs/dqtv', 'luu-tru/ban-goc'):
        shutil.copytree(GOC / ten, t / ten, ignore=shutil.ignore_patterns('__pycache__', 'ket-qua'))
    (t / 'node_modules').symlink_to(GOC / 'node_modules')
    for ten in ('may', 'bo-doc'):
        shutil.rmtree(t / 'ma-nguon/du-an/dqtv/ma-nguon' / ten)
        shutil.copytree(NGUON / ten, t / 'ma-nguon/du-an/dqtv/ma-nguon' / ten)
    b6 = t / 'ma-nguon/kiem/test_buoc6.py'   # danh sách bộ đọc của bản chung không có bộ đọc H1
    chu = b6.read_text(encoding='utf-8')
    if chu.count("'test-case-h1', ") != 1:
        sys.exit('test_buoc6.py đã đổi: xem lại chỗ bỏ bộ đọc H1 trong kiem/chay_chung.py')
    b6.write_text(chu.replace("'test-case-h1', ", ''), encoding='utf-8')
    ma = subprocess.run([sys.executable, '-I', str(t / 'ma-nguon/kiem/chay_dqtv.py'), *(chon or sorted(co - set(BO)))]).returncode
for ten, ly in BO.items():
    print('BỎ     %-32s %s' % (ten, ly))
sys.exit(ma)
