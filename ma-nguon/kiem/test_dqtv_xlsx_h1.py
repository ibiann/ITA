import argparse
import json
import shutil
import subprocess
import tempfile
import threading
import xml.etree.ElementTree as ET
from zipfile import ZIP_DEFLATED, ZipFile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
XLSX = ROOT / 'du-an/dqtv/nguon-h1-2026-12/test-cases-h1/DQTV-TC-H1-v1.0.xlsx'


def mau_doc_lap():
    result = {}
    with ZipFile(XLSX) as archive:
        for number in range(2, 8):
            with archive.open(f'xl/worksheets/sheet{number}.xml') as stream:
                head = None
                for _, row in ET.iterparse(stream, events=['end']):
                    if not row.tag.endswith('}row'):
                        continue
                    cells = {}
                    for cell in row:
                        ref = cell.get('r', '')
                        column = ''.join(c for c in ref if c.isalpha())
                        cells[column] = ''.join(cell.itertext())
                    if row.get('r') == '1':
                        head = cells
                    elif row.get('r') == '2':
                        values = {label: cells.get(column, '') for column, label in head.items()}
                        result[values['Mã ca']] = values
                        break
    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('bundle', nargs='?', type=Path, default=ROOT / 'dist/rieng/ita-dqtv.js')
    args = parser.parse_args()
    page = '''<!doctype html><meta charset="utf-8"><body><main>Kiểm nạp H1</main>
<script>
const oldShadow=Element.prototype.attachShadow;
Element.prototype.attachShadow=function(x){const r=oldShadow.call(this,x);if(this.id==='ita-panel-host')window.panel=r;return r};
</script><script src="/tool.js"></script><script>
addEventListener('load',()=>setTimeout(async()=>{
try {
  if (!sessionStorage.getItem('daNapH1')) {
    const raw=await (await fetch('/h1.xlsx')).arrayBuffer();
    const k=await ita.napTep([new File([raw],'h1.xlsx')]);
    const summary=ita.tcH1(), detail=ita.tcH1('DQTV-TC-DC-00001');
    const bad=await ita.napTep([new File([new Uint8Array([80,75,0,0])],'hong.xlsx')]);
    const cut=await (await fetch('/cut.xlsx')).arrayBuffer();
    const truncated=await ita.napTep([new File([cut],'cut.xlsx')]);
    const after=ita.tcH1();
    sessionStorage.setItem('daNapH1',JSON.stringify({k,summary,detail,bad,truncated,after}));
    location.reload(); return;
  }
  let summary=null;
  for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,500));summary=ita.tcH1();if(summary)break}
  const saved=JSON.parse(sessionStorage.getItem('daNapH1'));
  const expected=await (await fetch('/expected.json')).json();
  const samples=Object.fromEntries(Object.keys(expected).map(ma=>[ma,ita.tcH1(ma)]));
  const panelText=window.panel.getElementById('r-tc-h1').textContent;
  document.body.setAttribute('data-kq',JSON.stringify({saved,summary,samples,panelText}));
} catch(e) { document.body.setAttribute('data-kq',JSON.stringify({error:String(e&&e.stack||e)})); }
},1200));
</script></body>'''
    with tempfile.TemporaryDirectory(prefix='ita-dqtv-xlsx-h1-') as directory:
        temp = Path(directory)
        shutil.copyfile(args.bundle, temp / 'tool.js')
        shutil.copyfile(XLSX, temp / 'h1.xlsx')
        with ZipFile(XLSX) as source, ZipFile(temp / 'cut.xlsx', 'w', ZIP_DEFLATED) as target:
            for name in ('xl/workbook.xml', 'xl/_rels/workbook.xml.rels'):
                target.writestr(name, source.read(name))
            first = source.read('xl/worksheets/sheet2.xml').decode('utf-8').split('</row>', 1)[0] + '</row>'
            target.writestr('xl/worksheets/sheet2.xml', first + '<row r="2"><c r="A2"></sheetData></worksheet>')
            for number in range(3, 9):
                target.writestr(f'xl/worksheets/sheet{number}.xml', '<worksheet><sheetData></sheetData></worksheet>')
        expected = mau_doc_lap()
        (temp / 'expected.json').write_text(json.dumps(expected, ensure_ascii=False), encoding='utf-8')
        (temp / 'index.html').write_text(page, encoding='utf-8')
        class Handler(SimpleHTTPRequestHandler):
            def __init__(self, *a, **kw):
                super().__init__(*a, directory=str(temp), **kw)
            def log_message(self, *a):
                pass
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            run = subprocess.run(['node', str(ROOT / 'kiem/mo_chrome.mjs'), f'http://127.0.0.1:{server.server_address[1]}/', str(temp / 'chrome'), '240'], capture_output=True, text=True, timeout=270, check=True)
        finally:
            server.shutdown()
            server.server_close()
    result = json.loads(run.stdout)
    assert not result.get('error'), result.get('error')
    saved = result['saved']
    assert len(saved['k']['dung']) == 1 and not saved['k']['khong_nhan'], saved['k']
    assert saved['summary']['so_ca'] == 34532 and saved['summary']['so_uu_tien_de_xuat'] == 395, saved['summary']
    assert saved['detail']['cot']['Mã gốc'].startswith('qt-1/guard/step:raiseTaskingFromDocument'), saved['detail']
    assert saved['detail']['trang'] == 'TC-DC' and saved['detail']['dong'] == 2, saved['detail']
    assert len(saved['bad']['khong_nhan']) == 1 and saved['after']['so_ca'] == 34532, saved['bad']
    assert len(saved['truncated']['khong_nhan']) == 1 and 'không đầy đủ' in saved['truncated']['khong_nhan'][0]['ly_do'], saved['truncated']
    assert result['summary']['so_ca'] == 34532 and '34532' in result['panelText'], result
    for ma, cells in expected.items():
        assert result['samples'][ma]['cot'] == cells, ma
    print('Đạt: 34.532 ca, 395 dòng đề xuất; sáu mẫu đối chiếu XML, từ chối XLSX lỗi và khôi phục sau tải lại.')


if __name__ == '__main__':
    main()
