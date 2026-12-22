import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def replace_once(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f'Không tìm thấy đúng một vị trí: {old[:80]}')
    return text.replace(old, new, 1)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('bundle', nargs='?', type=Path, default=ROOT / 'dist/rieng/ita-dqtv.js')
    args = parser.parse_args()
    script = (ROOT / 'kiem/test_ghi_that.py').read_text(encoding='utf-8')
    script = script[:script.index("k = chay('sach', HS)")]
    script = replace_once(script, "GOC = pathlib.Path(__file__).resolve().parent.parent", f'GOC = pathlib.Path({str(ROOT)!r})')
    script = replace_once(script, "subprocess.run([sys.executable, '-I', str(GOC / 'cong-cu/dong_goi.py'), '--ra', str(t / 'tool.js')], check=True, stdout=subprocess.DEVNULL)", "(t / 'tool.js').write_bytes(pathlib.Path(sys.argv[1]).read_bytes())")
    script = replace_once(script, "if state == 'CHO': return [{'action': 'approve', 'label': 'Duyệt', 'allowed': False, 'ready': True}]", "if state == 'CHO': return [{'action': 'approve', 'label': 'Duyệt', 'allowed': True, 'ready': True}]")
    script = replace_once(script, "if self.path.endswith('/submit') and mode != 'sai_chang': tt['state'] = 'CHO'", "if self.path.endswith('/submit') and mode != 'sai_chang': tt['state'] = 'CHO'\n                if self.path.endswith('/approve'): tt['state'] = 'XONG'")
    # Như DQTV: địa chỉ lệnh ghi khác mã bước; màn danh sách cũng trả danh sách bước; một cú bấm kèm lệnh của hồ sơ khác và lệnh đo đếm.
    script = replace_once(script, "endswith('/submit')", "endswith('/1/gui-duyet')")
    script = replace_once(script, "endswith('/approve')", "endswith('/1/duyet')")
    script = replace_once(script, "await fetch('/api/hs/1/actions/' + b.dataset.hd, {", "const dc = { submit: 'gui-duyet', approve: 'duyet' }[b.dataset.hd]; for (const u of ['/api/hs/2/' + dc, '/api/do-dem']) await fetch(u, { method: 'POST', body: '{}' }).catch(() => {}); await fetch(MODE === 'ma_trong_than' ? '/api/hs/' + dc : '/api/hs/1/' + dc, {")
    script = replace_once(script, '<a href="/hs/1">Hồ sơ kế hoạch</a>', '<a href="/ds">Danh sách kế hoạch</a><a href="/hs/1">Hồ sơ kế hoạch</a>')
    script = replace_once(script, "if (location.pathname !== '/hs/1') {", "if (location.pathname === '/ds') { document.getElementById('tde').textContent = 'Danh sách kế hoạch'; await fetch('/api/hs').then(r => r.json()); nd.innerHTML = '<p>1 kế hoạch</p>'; return; }\n    if (location.pathname !== '/hs/1') {")
    script = replace_once(script, "if p.startswith('/api/'): return self.gui(404", "if p == '/api/hs': return self.gui(200, {'items': [{'id': 1, 'nextActions': hanh_dong(tt['state'])}]})\n                if p.startswith('/api/'): return self.gui(404")
    bundle = args.bundle.read_text(encoding='utf-8')
    for name in ('HoSo', 'GioiHanO', 'GoiSan', 'TrangThaiQT'):
        prefix = f'window.__ita{name} = '
        if prefix not in bundle:
            raise ValueError(f'Không thấy dữ liệu đóng gói: {name}')
        bundle = bundle.replace(prefix, prefix + f'window.__ita{name} || ', 1)
    checks = {
        'hai_chang': "assert sum('/1/duyet' in p for p in k['post']) == 1, k['post']\nassert any(x.get('ma') == 'approve' and x.get('kq') == 'ĐẠT' for x in k['gt']['ket_qua']), k['gt']['ket_qua']\n",
        'sai_vai': "assert not any('/1/duyet' in p for p in k['post']), k['post']\nassert any(x.get('ma') == 'approve' and x.get('kq') == 'SAI' for x in k['gt']['ket_qua']), k['gt']['ket_qua']\n",
        'quay_vong': "assert sum('/1/duyet' in p for p in k['post']) == 1, k['post']\nassert any(x.get('ma') == 'approve' and x.get('kq') == 'SAI' for x in k['gt']['ket_qua']), k['gt']['ket_qua']\n",
    }
    # Tài liệu và app khai khác nhau (lech_app của trang-thai-quy-trinh.json) → «Cần xem», nêu cả hai nguồn; không nguồn nào khai như thế → vẫn «Sai».
    # (ca, nền của ca, chỗ lệch, số lần bấm approve, kết quả của approve, chữ phải có)
    lech = [
        ('vai_app_khai_them', 'sai_vai', {'approve': {'vai_khac': ['AC-TL']}, 'buocCu': {'khong_co': True}}, 0, 'CẦN XEM', 'app-thử khai thêm vai Trợ lý'),
        ('vai_cap_khac', 'sai_vai', {'approve': {'vai_cap': ['AC-TL']}}, 1, 'ĐẠT', 'Đã duyệt'),
        ('chang_theo_app', 'quay_vong', {'approve': {'den': 'NHAP'}}, 1, 'CẦN XEM', 'app-thử khai sang «Nháp»'),
        ('chang_khong_theo_ai', 'quay_vong', {'approve': {'den': 'KHAC'}}, 1, 'SAI', 'tài liệu ghi sang «Đã duyệt»'),
    ]
    with tempfile.TemporaryDirectory(prefix='ita-dqtv-hai-chang-') as directory:
        temp = Path(directory)
        adapted = temp / 'tool.js'
        adapted.write_text(bundle, encoding='utf-8')
        # lệnh chỉ mang mã hồ sơ trong thân: không đi, và báo cáo nêu địa chỉ đã chặn
        runner = temp / 'ma_trong_than.py'
        runner.write_text(script + "\nk = chay('ma_trong_than', HS)\nassert k['post'] == [], k['post']\nassert [x['kq'] for x in doc(k)] == ['CHƯA KIỂM'] and '/api/hs/2/gui-duyet' in doc(k)[0]['quan_sat'], doc(k)\nprint('ma_trong_than: đạt')\n", encoding='utf-8')
        subprocess.run([sys.executable, '-I', str(runner), str(adapted)], check=True)
        for case, nen, app, so_bam, kq, chu in lech:
            source = script
            if nen == 'quay_vong':
                source = replace_once(source, '| 2 | Duyệt | `approve` | Chỉ huy (`ch`) |', '| 2 | Duyệt | `approve` | Trợ lý (`tl`) |')
                source = replace_once(source, "if self.path.endswith('/1/duyet'): tt['state'] = 'XONG'", "if self.path.endswith('/1/duyet'): tt['state'] = 'NHAP'")
            source = replace_once(source, '<!-- hết: buoc -->\n"""', '| 4 | Bước cũ | `buocCu` | Trợ lý (`tl`) | `NHAP` | `CHO` | — | — |\n<!-- hết: buoc -->\n"""')
            source = replace_once(source, 'window.__itaHoSo = %s;', 'window.__itaTrangThaiQT = ' + json.dumps({'_nguon': {'app': 'app-thử', 'commit': 'abc12345'}, 'lech_app': {'90': app}}) + '; window.__itaHoSo = %s;')
            source = replace_once(source, "'ten': 'fullName'}, 'vai'", "'ten': 'fullName'}, 'duong_ban': '/api/version', 'vai'")
            source = replace_once(source, "if p == '/api/hs/1': tt['su']", "if p == '/api/version': return self.gui(200, {'commit': 'abc1234', 'build': '7', 'builtAt': ''})\n                if p == '/api/hs/1': tt['su']")
            source += "\nk = chay('kiem_lech_app', HS)\nd = [x for x in k['gt']['ket_qua'] if x['ma'] == 'approve' and x['ho_so']]\n"
            source += f"assert sum('/1/duyet' in p for p in k['post']) == {so_bam}, k['post']\nassert [x['kq'] for x in d] == [{kq!r}] and {chu!r} in d[0]['quan_sat'], d\nassert k['gt']['phien']['ban']['commit'] == 'abc1234', k['gt']['phien']\n"
            source += f"cu = [x['kq'] for x in k['gt']['ket_qua'] if x['ma'] == 'buocCu']\nassert cu == [{'CẦN XEM' if 'buocCu' in app else 'CHƯA KIỂM'!r}], cu\nprint({case!r} + ': đạt')\n"
            runner = temp / f'{case}.py'
            runner.write_text(source, encoding='utf-8')
            subprocess.run([sys.executable, '-I', str(runner), str(adapted)], check=True)
        for case, expected in checks.items():
            source = script
            if case != 'sai_vai':
                source = replace_once(source, '| 2 | Duyệt | `approve` | Chỉ huy (`ch`) |', '| 2 | Duyệt | `approve` | Trợ lý (`tl`) |')
            if case == 'quay_vong':
                source = replace_once(source, "if self.path.endswith('/1/duyet'): tt['state'] = 'XONG'", "if self.path.endswith('/1/duyet'): tt['state'] = 'NHAP'")
            source += "\nk = chay('kiem_hai_chang', HS)\nassert sum('/1/gui-duyet' in p for p in k['post']) == 1, k['post']\nassert all(p.startswith('/api/hs/1/') for p in k['post']), ('lệnh khác lọt cửa ghi', k['post'])\n" + expected + f"print({case!r} + ': đạt')\n"
            runner = temp / f'{case}.py'
            runner.write_text(source, encoding='utf-8')
            subprocess.run([sys.executable, '-I', str(runner), str(adapted)], check=True)


if __name__ == '__main__':
    main()
