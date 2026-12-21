import argparse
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
    bundle = args.bundle.read_text(encoding='utf-8')
    for name in ('HoSo', 'GioiHanO', 'GoiSan'):
        prefix = f'window.__ita{name} = '
        if prefix not in bundle:
            raise ValueError(f'Không thấy dữ liệu đóng gói: {name}')
        bundle = bundle.replace(prefix, prefix + f'window.__ita{name} || ', 1)
    checks = {
        'hai_chang': "assert sum('/approve' in p for p in k['post']) == 1, k['post']\nassert any(x.get('ma') == 'approve' and x.get('kq') == 'ĐẠT' for x in k['gt']['ket_qua']), k['gt']['ket_qua']\n",
        'sai_vai': "assert not any('/approve' in p for p in k['post']), k['post']\nassert any(x.get('ma') == 'approve' and x.get('kq') == 'SAI' for x in k['gt']['ket_qua']), k['gt']['ket_qua']\n",
        'quay_vong': "assert sum('/approve' in p for p in k['post']) == 1, k['post']\nassert any(x.get('ma') == 'approve' and x.get('kq') == 'SAI' for x in k['gt']['ket_qua']), k['gt']['ket_qua']\n",
    }
    with tempfile.TemporaryDirectory(prefix='ita-dqtv-hai-chang-') as directory:
        temp = Path(directory)
        adapted = temp / 'tool.js'
        adapted.write_text(bundle, encoding='utf-8')
        for case, expected in checks.items():
            source = script
            if case != 'sai_vai':
                source = replace_once(source, '| 2 | Duyệt | `approve` | Chỉ huy (`ch`) |', '| 2 | Duyệt | `approve` | Trợ lý (`tl`) |')
            if case == 'quay_vong':
                source = replace_once(source, "if self.path.endswith('/approve'): tt['state'] = 'XONG'", "if self.path.endswith('/approve'): tt['state'] = 'NHAP'")
            source += "\nk = chay('kiem_hai_chang', HS)\nassert sum('/submit' in p for p in k['post']) == 1, k['post']\n" + expected + f"print({case!r} + ': đạt')\n"
            runner = temp / f'{case}.py'
            runner.write_text(source, encoding='utf-8')
            subprocess.run([sys.executable, '-I', str(runner), str(adapted)], check=True)


if __name__ == '__main__':
    main()
