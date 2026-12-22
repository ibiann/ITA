import hashlib
import json
from pathlib import Path

import yaml

APP = Path('/home/trungpch/dqtv/dqtv-app')
ROOT = APP / 'core/processes'
OUT = Path(__file__).resolve().parent


def build():
    files = sorted(ROOT.glob('*/workflow/*.yaml'))
    if not files:
        raise SystemExit('Không thấy workflow; không ghi dữ liệu.')
    rows = []
    for path in files:
        raw = path.read_bytes()
        doc = yaml.safe_load(raw) or {}
        tree = yaml.compose(raw)
        if not isinstance(doc, dict) or not isinstance(doc.get('transitions'), list):
            raise ValueError(f'Workflow không hợp lệ: {path}')
        transition_node = next((v for k, v in tree.value if k.value == 'transitions'), None)
        if transition_node is None or len(transition_node.value) != len(doc['transitions']):
            raise ValueError(f'Không xác định được dòng bước: {path}')
        for transition, node in zip(doc['transitions'], transition_node.value):
            if not isinstance(transition, dict) or not transition.get('action'):
                raise ValueError(f'Bước không có action: {path}:{node.start_mark.line + 1}')
            rows.append({
                'nguon': str(path.relative_to(APP)),
                'sha256': hashlib.sha256(raw).hexdigest(),
                'dong': node.start_mark.line + 1,
                'process': doc.get('process'),
                'entity': doc.get('entity'),
                'roles': doc.get('roles'),
                'rolesByLevel': doc.get('rolesByLevel'),
                'rolesAtLevel': doc.get('rolesAtLevel'),
                'buoc': transition,
            })
    return files, rows


def main():
    files, rows = build()
    content = ''.join(json.dumps(row, ensure_ascii=False, default=str) + '\n' for row in rows)
    destination = OUT / 'ma-tran-buoc-workflow.jsonl'
    temp = destination.with_suffix('.jsonl.tmp')
    temp.write_text(content, encoding='utf-8')
    temp.replace(destination)
    print(f'{len(files)} workflow, {len(rows)} bước: {destination}')


if __name__ == '__main__':
    main()
