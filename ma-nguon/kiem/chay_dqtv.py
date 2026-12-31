# Chạy bộ kiểm trên mã DQTV (ma-nguon/du-an/dqtv/ma-nguon). Chạy: python3 -I ma-nguon/kiem/chay_dqtv.py [tên bài …]
# Các bài viết theo bố cục cũ (cong-cu/, may/, bo-doc/ ở gốc kho), nên dựng lại bố cục đó trong thư mục tạm rồi chạy ở đấy:
# không phải sửa từng bài, và bài nào có ghi tệp cũng không đụng cây làm việc.
import os, shutil, subprocess, sys, tempfile, time, zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

GOC = Path(__file__).resolve().parents[2]
CHAY = {'.py': [sys.executable, '-I'], '.mjs': ['node'], '.sh': ['bash']}
GOI_TU_SH = {'test_buoc14.mjs', 'test_buoc17.mjs'}
THAM_SO = {'test_cong_ghi.mjs': ['dist/chung/ita.js'],   # có tham số thì bài bỏ phần so với bản đóng gói PMS
           'test_buoc7.mjs': ['tc_all.csv']}   # mặc định bài đọc ở ~/Downloads; ở đây lấy từ du-an/dqtv/tc
GHI_DU_LIEU = ['test_buoc8.py', 'test_buoc9.py']   # sinh lại du-an/dqtv/*.json trong bản tạm: chạy sau cùng, lần lượt, để bài khác không đọc phải
HET_GIO = 900


def dung(t):
    shutil.copytree(GOC / 'ma-nguon/kiem', t / 'kiem', ignore=shutil.ignore_patterns('__pycache__'))
    shutil.copytree(GOC / 'ma-nguon/chung/cong-cu', t / 'cong-cu')
    shutil.copytree(GOC / 'ma-nguon/chung/thu-vien', t / 'thu-vien')
    for ten in ('may', 'bo-doc'):
        shutil.copytree(GOC / 'ma-nguon/du-an/dqtv/ma-nguon' / ten, t / ten)
    shutil.copytree(GOC / 'ma-nguon/du-an', t / 'du-an', ignore=shutil.ignore_patterns('ket-qua'))
    shutil.copytree(GOC / 'docs/dqtv', t / 'du-an/dqtv', dirs_exist_ok=True)   # tài liệu DQTV nằm ở docs/, bài kiểm đọc chung chỗ với gói dự án
    shutil.copytree(GOC / 'luu-tru/ban-goc', t / 'dist/goc')
    (t / 'node_modules').symlink_to(GOC / 'node_modules')
    with zipfile.ZipFile(GOC / 'ma-nguon/du-an/dqtv/tc/MaTran_UC_TC_DQTV_02112026_v7.zip') as z:
        (t / 'tc_all.csv').write_bytes(z.read('tc_all.csv'))
    (t / 'dist/chung').mkdir()
    for lenh in ([t / 'cong-cu/dong_goi.py', '--ra', t / 'dist/chung/ita.js'],
                 [GOC / 'ma-nguon/du-an/dqtv/dong_goi.py', '--ra', t / 'dist/rieng/ita-dqtv.js']):   # bản DQTV: đúng công cụ dùng để phát hành
        subprocess.run([sys.executable, '-I', *map(str, lenh)], check=True, stdout=subprocess.DEVNULL)


def chay(t, bai):
    luc = time.time()
    with open(t / (bai + '.log'), 'w+', encoding='utf-8') as nk:
        try:
            ma = subprocess.run([*CHAY[Path(bai).suffix], 'kiem/' + bai, *THAM_SO.get(bai, [])], cwd=t, stdout=nk, stderr=subprocess.STDOUT,
                                timeout=HET_GIO, env={**os.environ, 'NODE_PATH': str(GOC / 'node_modules')}).returncode
        except subprocess.TimeoutExpired:
            ma = 'quá giờ'
        nk.seek(0)
        dong = [x.strip() for x in nk.read().split('\n') if x.strip()]
    print('%-6s %-32s %4d giây  %s' % ('ĐẠT' if ma == 0 else 'TRƯỢT', bai, time.time() - luc, '' if ma == 0 else (dong or [''])[-1][:200]), flush=True)
    return ma == 0


def main():
    if not (GOC / 'node_modules').is_dir():
        sys.exit('Chưa có node_modules: chạy npm ci ở ' + str(GOC))
    co = sorted(p.name for p in (GOC / 'ma-nguon/kiem').glob('test_*') if p.name not in GOI_TU_SH)
    chon = sys.argv[1:] or co
    if la := set(chon) - set(co):
        sys.exit('Không có bài: ' + ', '.join(sorted(la)))
    t = Path(tempfile.mkdtemp(prefix='ita-kiem-dqtv-'))
    dung(t)
    with ThreadPoolExecutor(3) as nhom:
        kq = list(nhom.map(lambda b: chay(t, b), [b for b in chon if b not in GHI_DU_LIEU]))
    kq += [chay(t, b) for b in chon if b in GHI_DU_LIEU]
    print('%d/%d bài đạt' % (sum(kq), len(kq)))
    if all(kq):
        shutil.rmtree(t)
    else:
        sys.exit('Nhật ký từng bài: ' + str(t))


if __name__ == '__main__':
    main()
