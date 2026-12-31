import argparse
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

PROJECT = Path(__file__).resolve().parent
ROOT = PROJECT.parents[2]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--ra', type=Path, default=ROOT / 'dist/rieng/ita-pms.js')
    destination = parser.parse_args().ra.resolve()
    with tempfile.TemporaryDirectory(prefix='ita-pms-dong-goi-') as directory:
        stage = Path(directory)
        (stage / 'cong-cu').mkdir()
        source = (ROOT / 'ma-nguon/chung/cong-cu/dong_goi.py').read_text(encoding='utf-8')
        old = '    gs = goi_san(a.du_an) if a.du_an else []\n'
        extra = '''    if a.du_an == 'pms':
        qc = GOC / 'du-an/pms/quy-cach.json'
        b = qc.read_bytes()
        gs.append({'ten': 'quy-cach.json', 'gz': base64.b64encode(gzip.compress(b, 9, mtime=0)).decode('ascii'),
                   'bam': hashlib.sha256(b).hexdigest()[:12],
                   'luc': datetime.datetime.fromtimestamp(qc.stat().st_mtime).strftime('%d/%m/%Y %H:%M')})
'''
        if source.count(old) != 1:
            raise RuntimeError('Không tìm thấy vị trí đóng gói dữ liệu')
        (stage / 'cong-cu/dong_goi.py').write_text(source.replace(old, old + extra), encoding='utf-8')
        for name in ('may', 'bo-doc'):
            (stage / name).symlink_to(PROJECT / 'ma-nguon' / name, target_is_directory=True)
        (stage / 'thu-vien').symlink_to(ROOT / 'ma-nguon/chung/thu-vien', target_is_directory=True)
        project = stage / 'du-an/pms'
        project.mkdir(parents=True)
        for name in ('ho-so.json', 'quy-cach.json'):
            (project / name).symlink_to(PROJECT / name)
        built = stage / 'ita-pms.js'
        subprocess.run([sys.executable, '-I', str(stage / 'cong-cu/dong_goi.py'), '--du-an', 'pms', '--bo-chu-thich', '--ra', str(built)], check=True)
        subprocess.run(['node', '--check', str(built)], check=True)
        destination.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=destination.parent, prefix='.ita-pms-', delete=False) as output:
            pending = Path(output.name)
        try:
            shutil.copyfile(built, pending)
            os.chmod(pending, 0o644)
            os.replace(pending, destination)
        finally:
            pending.unlink(missing_ok=True)
    print(f'Đã đóng gói PMS: {destination}')


if __name__ == '__main__':
    main()
