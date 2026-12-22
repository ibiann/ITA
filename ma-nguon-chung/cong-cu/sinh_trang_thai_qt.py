# Sinh du-an/<dự án>/trang-thai-quy-trinh.json: tài liệu quy trình (du-an/<dự án>/quy-trinh/) đối chiếu khai báo quy trình của app
# (core/processes/*/workflow/*.yaml), kèm số báo cáo rà soát có nhắc tới từng mục (thư mục hoặc tệp zip báo cáo 196–235).
# Chỉ so điều đọc được chắc chắn từ hai bên; không suy app sai hay tài liệu sai.
#   - tai_lieu_app_khong_co: tài liệu trỏ tới tệp khai báo app không còn
#   - buoc_app_khong_co: mã bước của tài liệu không có trong khai báo app (theo tên bước app, hoặc «useCase: sổ <mã> · step:<mã bước>»)
#   - chang_khac_app: «Từ chặng» của bước trong tài liệu khác «from» trong tệp khai báo của chính tài liệu
#   - app_chua_co_tai_lieu: tệp khai báo app không tài liệu nào trỏ tới
#   - lech_app: { mã tài liệu: { mã bước: {…} } } — đáp án của app ở chỗ khác tài liệu, cho bộ «Ghi thật — theo vai» (38-ghi-that.js). Chỉ ghi khoá nào khác:
#       khong_co (app không khai bước) · tu, den («từ chặng», «sang chặng» app khai; den rỗng = giữ nguyên)
#       vai_cap (mã vai giữ đúng vai ấy ở cấp khác: tài liệu chỉ ghi tên vai cấp xã) · vai_khac (vai app khai mà tài liệu không ghi) · vai_mo (vai lấy lúc chạy)
# Chạy: python3 -I cong-cu/sinh_trang_thai_qt.py [--app ~/dqtv/dqtv-app] [--ra-soat ~/Downloads/RA-QT-TOAN-BO.zip] [--du-an dqtv]
import argparse, datetime, json, pathlib, re, subprocess, sys, zipfile
import yaml

GOC = pathlib.Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('--app', default=str(pathlib.Path.home() / 'dqtv/dqtv-app'))
RA_SOAT = 'RA-QT-TOAN-BO.zip'
ap.add_argument('--ra-soat', default=str(next((pathlib.Path.home() / 'Downloads').rglob(RA_SOAT), RA_SOAT)))   # tệp có thể nằm trong thư mục con của Downloads
ap.add_argument('--du-an', default='dqtv')
a = ap.parse_args()
APP = pathlib.Path(a.app)
QP = APP / 'core/processes'
if not QP.is_dir():   # [GĐ 8] không có mã nguồn app thì trước đây vẫn sinh ra tệp thiếu nguồn và GHI ĐÈ tệp tốt trong du-an/ → dừng, không ghi gì
    sys.exit('THIẾU mã nguồn app: không thấy %s (đặt --app <thư mục app>). Không sinh lại, giữ nguyên du-an/%s/trang-thai-quy-trinh.json.' % (QP, a.du_an))

def git(*x):
    try: return subprocess.run(['git', '-C', str(APP), *x], capture_output=True, text=True).stdout.strip()
    except Exception: return ''

# 1. khai báo app
tep_app, theo_uc, theo_ten = {}, {}, {}
for f in sorted(QP.glob('*/workflow/*.yaml')):
    rel = str(f.relative_to(QP))
    y = yaml.safe_load(f.read_text(encoding='utf-8')) or {}
    ts = [t for t in (y.get('transitions') or []) if isinstance(t, dict)]
    tep_app[rel] = {'entity': y.get('entity'), 'buoc': [t.get('action') for t in ts]}
    for t in ts:
        t = dict(t, __tep=rel)
        theo_ten.setdefault(t.get('action'), []).append(t)
        for m in re.finditer(r'sổ\s+(\S+)\s*·\s*step:(\w+)', str(t.get('useCase', ''))):
            theo_uc.setdefault((m.group(1), m.group(2)), []).append(t)

# Vai của từng bước ở từng cấp: gọi thẳng hàm roleByLevel của app (libs/process/index.ts), không chép bảng vai. → { tệp: { bước: { khoá vai: [mã vai] } } }
VAI_CAP_JS = r'''
import { registerHooks } from 'node:module'
import fs from 'node:fs'
registerHooks({ resolve: (ten, ctx, tiep) => { try { return tiep(ten, ctx) } catch (e) { if (!ten.startsWith('@dqtv/')) throw e; return tiep(ten.replace('@dqtv/', '@dqa-ai-solutions/'), ctx) } } })
const { roleByLevel } = await import(process.argv[1])
const ra = {}
for (const [tep, p] of Object.entries(JSON.parse(fs.readFileSync(0, 'utf8')))) for (const t of p.transitions || []) for (const role of [t.role, ...(t.alsoRoles || [])]) {
  const ma = new Set()
  for (const cap of ['commune', 'province', 'region', 'central', 'organization', 'ministry', 'centre']) {
    const data = { level: cap, ownerLevel: cap, fromLevel: cap, assignerLevel: cap }
    for (const k of ['levelFrom', 'roleAtLevelOf']) if (t[k]) data[t[k]] = cap
    // from giả: bước tạo mới (from rỗng) và mobilizationLine giải vai theo cấp của phiên; ở đây thay phiên bằng cấp đang xét
    const v = roleByLevel({ process: p.process === 'mobilizationLine' ? { ...p, process: 'industrialFacility' } : p, transition: { ...t, role, from: ['x'] }, record: { data } })
    if (v) for (const x of v.split('/')) ma.add(x)   // app có vai ghi gộp «AC-CHT/AC-CTV/…»
  }
  ((ra[tep] ??= {})[t.action] ??= {})[role] = [...ma]
}
console.log(JSON.stringify(ra))
'''
khai = {str(f.relative_to(QP)): yaml.safe_load(f.read_text(encoding='utf-8')) or {} for f in sorted(QP.glob('*/workflow/*.yaml'))}
vai_theo_cap = json.loads(subprocess.run(['node', '--input-type=module', '-e', VAI_CAP_JS, (APP / 'libs/process/index.ts').as_uri()], input=json.dumps(khai, default=str), capture_output=True, text=True, check=True).stdout)
ten_vai = json.loads((GOC / 'du-an' / a.du_an / 'ho-so.json').read_text(encoding='utf-8')).get('ghi_that', {}).get('vai', {})
ten_cua = lambda ma_vai: ten_vai.get(ma_vai, ma_vai).lower()

# 2. tài liệu (bảng máy sinh mục 7)
def bang_buoc(chu):
    a0 = chu.find('<!-- máy sinh: buoc -->')
    if a0 < 0: return []
    khoi = chu[a0:chu.find('<!-- hết: buoc -->', a0)].split('\n')
    cot, ra = None, []
    for l in khoi[1:]:
        if not l.startswith('|'):
            if cot: break
            continue
        if re.match(r'^\|[\s:|-]+\|?\s*$', l): continue
        o = [x.strip() for x in l.strip().strip('|').split(' | ')]
        if cot is None: cot = o; continue
        ra.append(dict(zip(cot, o)))
    return ra

tai_lieu = {}
for f in sorted((GOC / 'du-an' / a.du_an / 'quy-trinh').rglob('*.md')):
    chu = f.read_text(encoding='utf-8')
    if '<!-- máy sinh: buoc -->' not in chu: continue
    so = re.match(r'# (\S+)', chu).group(1)
    m = re.search(r'khai báo của app: `(?:dqtv-app/)?core/processes/([^`]+)`', chu)
    tai_lieu[so] = {'tep': f.name, 'tep_app': m.group(1) if m else None, 'buoc': bang_buoc(chu)}

ma = lambda so: so[3:] if so.startswith('qt-') else so   # khớp cột «Quy trình» của v7 và mã của bộ đọc quy-trinh-md
ds_from = lambda t: sorted([t.get('from')] if isinstance(t.get('from'), str) else (t.get('from') or []))
ra = {'tai_lieu_app_khong_co': [], 'buoc_app_khong_co': {}, 'chang_khac_app': {}, 'app_chua_co_tai_lieu': [], 'lech_app': {}}

def lech(b, mb, t):
    """Chỗ app khai khác một dòng bước của tài liệu; {} = giống."""
    if t is None: return {'khong_co': True}
    x, tu, sang = {}, b.get('Từ chặng', ''), b.get('Sang chặng', '')
    tu_tl = [] if tu.startswith('—') else sorted(re.findall(r'`(\w+)`', tu))
    if ds_from(t) != tu_tl: x['tu'] = ds_from(t)
    den_tl = '' if 'giữ nguyên' in sang else (re.findall(r'`(\w+)`', sang) or [None])[0]   # None = tài liệu không ghi
    if den_tl is not None and (t.get('to') or '') != den_tl: x['den'] = t.get('to') or ''
    ai = re.sub(r'\s*\([^()]*\)\s*$', '', b.get('Ai thực hiện', '').replace('`', '')).strip()
    if re.match(r'hệ thống tự làm', ai, re.I): return x
    cua_tl = {ten_cua(v.strip()) for v in (ai.split('/') if re.fullmatch(r'[A-Za-z][\w-]*(/[A-Za-z][\w-]*)+', ai) else [ai])}
    cap, tinh = vai_theo_cap[t['__tep']][t['action']], khai[t['__tep']].get('roles') or {}
    vai_cap = {v for v in cap[t['role']] if ten_cua(v) not in cua_tl}
    khac = {v for k in [t['role'], *(t.get('alsoRoles') or [])] for v in [*(tinh.get(k) or '').split('/'), *cap[k]] if v and ten_cua(v) not in cua_tl} - vai_cap
    if vai_cap: x['vai_cap'] = sorted(vai_cap)
    if khac: x['vai_khac'] = sorted(khac)
    if t.get('roleFromRecord') or (t['role'] == 'approver' and not cap['approver']): x['vai_mo'] = True   # vai ghi trên hồ sơ / bảng thẩm quyền trong CSDL
    return x
for so, d in tai_lieu.items():
    if d['tep_app'] and d['tep_app'] not in tep_app:
        ra['tai_lieu_app_khong_co'].append({'ma': ma(so), 'tep': d['tep'], 'tep_app': d['tep_app'], 'so_buoc': len(d['buoc'])})
        for mb in (b.get('Mã bước', '').strip('`') for b in d['buoc']):
            if mb and mb not in theo_ten: ra['lech_app'].setdefault(ma(so), {})[mb] = lech(None, mb, None)
        continue
    for b in d['buoc']:
        mb = b.get('Mã bước', '').strip('`')
        ts = theo_uc.get((so, mb)) or [t for t in theo_ten.get(mb, []) if t['__tep'] == d['tep_app']] or theo_ten.get(mb, [])
        t0 = next((t for t in ts if t['__tep'] == d['tep_app']), ts[0] if ts else None)
        if mb and (x := lech(b, mb, t0)): ra['lech_app'].setdefault(ma(so), {})[mb] = x
        if not ts:
            ra['buoc_app_khong_co'].setdefault(ma(so), []).append({'so': b.get('#'), 'ma_buoc': mb, 'ten': b.get('Bước', '')})
            continue
        rieng = [t for t in ts if t['__tep'] == d['tep_app']]   # chỉ so chặng với tệp khai báo của chính tài liệu
        if not rieng: continue
        tu = b.get('Từ chặng', '')
        tu_tl = [] if tu.startswith('—') else sorted(re.findall(r'`(\w+)`', tu))
        if not any(ds_from(t) == tu_tl for t in rieng):
            ra['chang_khac_app'].setdefault(ma(so), []).append({'so': b.get('#'), 'ma_buoc': mb, 'tu_tai_lieu': tu_tl, 'tu_app': ds_from(rieng[0]), 'tep_app': rieng[0]['__tep']})
dung = {d['tep_app'] for d in tai_lieu.values() if d['tep_app']}
for rel, x in tep_app.items():
    if rel not in dung: ra['app_chua_co_tai_lieu'].append({'tep_app': rel, 'entity': x['entity'], 'buoc': x['buoc']})

# 3. báo cáo rà soát nhắc tới mục nào (số báo cáo + mã dòng nếu dòng bảng bắt đầu bằng mã)
bc = {}
p = pathlib.Path(a.ra_soat)
if p.is_dir(): bc = {f.name: f.read_text(encoding='utf-8') for f in sorted(p.glob('*.md'))}
elif p.suffix == '.zip' and p.exists():
    with zipfile.ZipFile(p) as z: bc = {n: z.read(n).decode('utf-8') for n in sorted(z.namelist()) if n.endswith('.md')}
def nhac(*tu):
    out = []
    for ten, chu in bc.items():
        so_bc = ten.split('_')[0]
        for l in chu.split('\n'):
            if any(re.search(r'(?<![\w.-])' + re.escape(t) + r'(?![\w-])', l) for t in tu if t):
                m = re.match(r'\|\s*([KLAXNI]-\d+)\b', l)
                k = so_bc + (' ' + m.group(1) if m else '')
                if k not in out: out.append(k)
    return sorted(out, key=lambda x: (x.split()[0], x))[:6]
for x in ra['tai_lieu_app_khong_co']: x['ra_soat'] = nhac(x['tep'][:-3], x['tep_app'])
for q, ds in ra['buoc_app_khong_co'].items():
    for x in ds: x['ra_soat'] = nhac(x['ma_buoc'])
for q, ds in ra['chang_khac_app'].items():
    for x in ds: x['ra_soat'] = nhac(x['ma_buoc'])
for x in ra['app_chua_co_tai_lieu']: x['ra_soat'] = nhac(x['tep_app'].split('/')[-1], *[b for b in x['buoc'] if b])

ra['_nguon'] = {
    'app': 'dqtv-app nhánh %s @ %s (%s)' % (git('rev-parse', '--abbrev-ref', 'HEAD'), git('rev-parse', '--short', 'HEAD'), git('log', '-1', '--format=%cs')),
    'commit': git('rev-parse', '--short', 'HEAD'),
    'app_core_processes_giong_dev': git('rev-parse', '--short', 'origin/dev') if not git('diff', '--stat', 'origin/dev', 'HEAD', '--', 'core/processes') else '',
    'tai_lieu': 'du-an/%s/quy-trinh (%d tài liệu có bảng bước)' % (a.du_an, len(tai_lieu)),
    'ra_soat': p.name if bc else '',
    'sinh_luc': datetime.datetime.now().isoformat(timespec='seconds'),
    'ghi_chu': 'So máy móc hai bên. «Không có trong khai báo app» chưa chứng minh app không làm việc ấy (vd bước hệ thống app làm bằng mã riêng); dùng để tool không chấm các TC đó, không phải kết luận lỗi.',
}
tep = GOC / 'du-an' / a.du_an / 'trang-thai-quy-trinh.json'
tep.write_text(json.dumps(ra, ensure_ascii=False, indent=1), encoding='utf-8')
print('Đã ghi', tep.relative_to(GOC), '—', len(tai_lieu), 'tài liệu ·', len(tep_app), 'tệp khai báo app')
print('  tài liệu app không có:', [x['ma'] for x in ra['tai_lieu_app_khong_co']])
print('  bước app không có:', sum(len(v) for v in ra['buoc_app_khong_co'].values()), 'ở', len(ra['buoc_app_khong_co']), 'tài liệu')
print('  chặng nguồn khác app:', sum(len(v) for v in ra['chang_khac_app'].values()), 'bước ở', len(ra['chang_khac_app']), 'tài liệu')
moi = [x for v in ra['lech_app'].values() for x in v.values()]
print('  đáp án lệch app:', {k: sum(k in x for x in moi) for k in ('khong_co', 'tu', 'den', 'vai_cap', 'vai_khac', 'vai_mo')})
print('  app chưa có tài liệu:', [x['tep_app'] for x in ra['app_chua_co_tai_lieu']])
print('  nguồn:', ra['_nguon']['app'], '| core/processes giống origin/dev:', ra['_nguon']['app_core_processes_giong_dev'] or 'KHÔNG')
