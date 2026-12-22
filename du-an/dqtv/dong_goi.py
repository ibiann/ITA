import argparse
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

PROJECT = Path(__file__).resolve().parent
ROOT = PROJECT.parent.parent


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--ra', type=Path, default=ROOT / 'dist/rieng/ita-dqtv.js')
    args = parser.parse_args()
    destination = args.ra.resolve()
    with tempfile.TemporaryDirectory(prefix='ita-dqtv-dong-goi-') as directory:
        stage = Path(directory)
        (stage / 'cong-cu').mkdir()
        shutil.copy2(ROOT / 'ma-nguon-chung/cong-cu/dong_goi.py', stage / 'cong-cu/dong_goi.py')
        for name in ('may', 'bo-doc'):
            (stage / name).symlink_to(PROJECT / 'ma-nguon' / name, target_is_directory=True)
        (stage / 'thu-vien').symlink_to(ROOT / 'ma-nguon-chung/thu-vien', target_is_directory=True)
        project = stage / 'du-an/dqtv'
        project.mkdir(parents=True)
        for name in ('ho-so.json', 'loi-da-biet.json', 'gioi-han-o.json', 'trang-thai-quy-trinh.json', 'ho-so-mau.json'):
            source = PROJECT / name
            if source.is_file():
                (project / name).symlink_to(source)
        if (PROJECT / 'quy-trinh').is_dir():
            (project / 'quy-trinh').symlink_to(PROJECT / 'quy-trinh', target_is_directory=True)
        built = stage / 'ita-dqtv.js'
        subprocess.run([sys.executable, '-I', str(stage / 'cong-cu/dong_goi.py'), '--du-an', 'dqtv', '--bo-chu-thich', '--ra', str(built)], check=True)
        subprocess.run(['node', '--check', str(built)], check=True)
        destination.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=destination.parent, prefix='.ita-dqtv-', delete=False) as output:
            pending = Path(output.name)
        try:
            shutil.copyfile(built, pending)
            os.chmod(pending, 0o644)
            os.replace(pending, destination)
        finally:
            pending.unlink(missing_ok=True)
    print(f'Đã đóng gói DQTV: {destination}')


if __name__ == '__main__':
    main()
