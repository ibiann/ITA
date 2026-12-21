import argparse
import html
import json
import re
import subprocess
import tempfile
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('bundle', nargs='?', type=Path, default=ROOT / 'dist/rieng/ita-dqtv.js')
    args = parser.parse_args()
    code = args.bundle.read_text(encoding='utf-8')
    prefix = 'window.__itaHoSo = '
    if prefix not in code:
        raise ValueError('Không thấy hồ sơ đóng gói')
    code = code.replace(prefix, prefix + 'window.__itaHoSo || ', 1)
    page = '''<!doctype html><meta charset="utf-8"><body><main>Trang thử</main>
<script>
window.__itaHoSo={ten:'Thử',ten_mien:'127.0.0.1',post_cho_qua:[]};
const shadow=Element.prototype.attachShadow;
Element.prototype.attachShadow=function(x){const r=shadow.call(this,x);if(this.id==='ita-panel-host')window.panel=r;return r};
HTMLInputElement.prototype.click=function(){window.chon={accept:this.accept,multiple:this.multiple,directory:this.webkitdirectory}};
</script><script src="/tool.js"></script><script>
addEventListener('load',()=>setTimeout(()=>{
const b=window.panel&&window.panel.getElementById('r-naptc');
if(b)b.click();
document.body.setAttribute('data-kq',JSON.stringify({nut:!!b,chon:window.chon||null}));
},300));
</script></body>'''
    with tempfile.TemporaryDirectory(prefix='ita-dqtv-nap-tc-') as directory:
        temp = Path(directory)
        (temp / 'tool.js').write_text(code, encoding='utf-8')
        (temp / 'index.html').write_text(page, encoding='utf-8')
        class Handler(SimpleHTTPRequestHandler):
            def __init__(self, *a, **kw):
                super().__init__(*a, directory=str(temp), **kw)
            def log_message(self, *a):
                pass
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            run = subprocess.run(['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu', '--dump-dom', '--virtual-time-budget=10000', f'http://127.0.0.1:{server.server_address[1]}/'], capture_output=True, text=True, timeout=90, check=True)
        finally:
            server.shutdown()
            server.server_close()
    match = re.search(r'data-kq="([^"]*)"', run.stdout)
    if not match:
        raise AssertionError('Chrome không trả trạng thái nút nạp')
    result = json.loads(html.unescape(match.group(1)))
    assert result['nut'] and result['chon'] == {'accept': '.xlsx,.csv,.zip', 'multiple': True, 'directory': False}, result
    print('Đạt: nút Nạp test case mở hộp chọn nhiều tệp XLSX/CSV/ZIP.')


if __name__ == '__main__':
    main()
