import hashlib
import subprocess
import tempfile
from pathlib import Path

ROOT = Path('/home/trungpch/dqtv/dqtv-app')
RULES = ROOT / 'core/processes/tasking/server/rules.ts'
MISSION = ROOT / 'core/processes/tasking/server/functions/mission-tasking.ts'
INCOMING = ROOT / 'core/processes/tasking/server/functions/incoming-document.ts'


def fragment(path, start, end):
    content = path.read_text(encoding='utf-8')
    return content[content.index(start):content.index(end, content.index(start))]


def main():
    placement = fragment(RULES, 'const GAP_KINDS =', '\n/*\n  ⭐ BẢNG `raise-handler`')
    quantity = fragment(MISSION, 'const MAX_TARGET_QTY =', '\nconst TASKING_KINDS =')
    dates = fragment(INCOMING, 'const isCivilDate =', '\nconst required =')
    program = "import { asText } from '" + (ROOT / 'libs/types/as-text.ts').as_uri() + "';\n"
    program += "import assert from 'node:assert/strict';\n" + placement + '\n' + quantity + '\n' + dates
    program += r'''
const cases = [
  [{}, 'choice-missing'], [{servesObligation:'  '}, 'choice-missing'],
  [{servesObligation:'x'}, 'on-line'], [{servesObligation:' x '}, 'on-line'],
  [{servesObligation:'x', obligationGap:'thieu_dong'}, 'both-chosen'],
  [{obligationGap:'x', obligationGapReason:'r'}, 'gap-kind-invalid'],
  [{obligationGap:'thieu_dong'}, 'reason-missing'],
  [{obligationGap:'ngoai_nhiem_vu', obligationGapReason:'  '}, 'reason-missing'],
  [{obligationGap:'thieu_dong', obligationGapReason:'thiếu'}, 'outside-catalogue'],
  [{obligationGap:'ngoai_nhiem_vu', obligationGapReason:'ngoài'}, 'outside-catalogue'],
  [{servesObligation:null, obligationGap:null}, 'choice-missing']
];
for (const [value, expected] of cases) assert.equal(placementVerdict(value), expected, JSON.stringify(value));
assert.equal(placementVerdict({obligationGap:'thieu_dong'}, ' lý do '), 'outside-catalogue');
for (const [value, good] of [[1,true],[100000000,true],[0,false],[-1,false],[1.5,false],[100000001,false],[Infinity,false],['abc',false]]) assert.equal(qtyError(value) === null, good, String(value));
for (const [value, good] of [['',true],[null,true],['2024-02-29',true],['2026-02-28',true],['2026-02-29',false],['2026-13-01',false],['2026-02-30',false],['01/01/2026',false]]) assert.equal(recallDueDateProblem(value) === null, good, String(value));
for (const [value, good] of [[{},true],[{startDate:'2026-05-01',dueDate:'2026-04-30'},false],[{startDate:'2026-01-01',periodFrom:'2026-02-01'},false],[{dueDate:'2026-12-31',periodTo:'2026-11-30'},false],[{startDate:'2026-02-01',dueDate:'2026-11-30',periodFrom:'2026-02-01',periodTo:'2026-11-30'},true]]) assert.equal(dateWindowError(value) === null, good, JSON.stringify(value));
console.log('placementVerdict 12/12; qtyError 8/8; recallDueDateProblem 8/8; dateWindowError 5/5');
'''
    with tempfile.TemporaryDirectory(prefix='ita-dqtv-ham-', dir='/tmp') as directory:
        test = Path(directory) / 'kiem.ts'
        test.write_text(program, encoding='utf-8')
        subprocess.run(['node', str(test)], cwd=directory, check=True)
    for path in (RULES, MISSION, INCOMING, ROOT / 'libs/types/as-text.ts'):
        print(f'{path.relative_to(ROOT)} sha256={hashlib.sha256(path.read_bytes()).hexdigest()}')


if __name__ == '__main__':
    main()
