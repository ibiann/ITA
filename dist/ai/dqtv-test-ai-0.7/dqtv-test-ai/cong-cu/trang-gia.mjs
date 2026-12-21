// Trang giả khung «Hỏi đáp» + API /api/ai/ask giả (SSE) để chạy thử dqtv-ai-thu.js trong Chrome headless; đếm số cuộc chat script mở.
// node cong-cu/trang-gia.mjs dist/dqtv-ai-thu.js <thư mục nhận báo cáo>   (cần puppeteer-core)
import http from 'http';
import fs from 'fs';
import puppeteer from 'puppeteer-core';

const SCRIPT = fs.readFileSync(process.argv[2], 'utf8');
const OUT = process.argv[3];
let dem = 0, BAN = false, LAN = false;   // LAN: AI giả «dính» một văn bản cho mọi câu → phải ra cảnh báo lẫn câu trước
const PAGE = `<!doctype html><meta charset=utf-8><title>DQTV</title>
<header style="height:60px;display:flex;justify-content:flex-end;align-items:center;padding:0 20px;background:#b00;color:#fff"><div style="width:300px">TT Trợ lý Tác huấn Xã Đức Đồng, tỉnh Hà Tĩnh</div></header>
<table><tr><td>Nguyễn Văn An</td></tr><tr><td>Trần Thị Bình</td></tr></table>
<div role=dialog id=k style="position:fixed;right:20px;bottom:20px;width:400px;height:520px;border:1px solid #999;background:#fff;display:flex;flex-direction:column">
 <div style="background:#c00;color:#fff;padding:8px"><h2 style="margin:0">Hỏi đáp</h2></div>
 <div id=man style="flex:1;overflow:auto;display:flex;flex-direction:column"></div></div>
<script>
const man=document.getElementById('man'), doc=k=>+sessionStorage.getItem(k)||0;
function lichSu(){ man.innerHTML='<button id=moi>Cuộc hỏi đáp mới</button><button id=cu>Mở cuộc gần nhất</button>';
 man.querySelector('#moi').onclick=()=>{ sessionStorage.setItem('gia.soCuoc',doc('gia.soCuoc')+1); troChuyen(); };
 man.querySelector('#cu').onclick=troChuyen; }
function troChuyen(){ man.innerHTML='<button id=ve aria-label="Quay lại lịch sử hỏi đáp">←</button><div id=log style="flex:1;overflow:auto;padding:6px"></div><form id=f style="display:flex"><input id=i placeholder="Nhập câu hỏi…" style="flex:1"><button type=submit>Gửi</button></form>';
 man.querySelector('#ve').onclick=lichSu; const log=man.querySelector('#log'), i=man.querySelector('#i'), cuoc=doc('gia.soCuoc');
 man.querySelector('#f').onsubmit=async e=>{e.preventDefault(); const q=i.value; if(!q.trim()) return; i.value='';
 const ds=JSON.parse(sessionStorage.getItem('gia.hoi')||'[]'); ds.push({cuoc,q}); sessionStorage.setItem('gia.hoi',JSON.stringify(ds));
 const turn=document.createElement('div'); turn.className='ai-turn'; log.appendChild(turn);
 const u=document.createElement('div'); u.className='ai-bubble-me'; u.textContent=q; turn.appendChild(u);
 const a=document.createElement('div'); turn.appendChild(a);
 try{ const r=await fetch('/api/ai/ask',{method:'POST',body:JSON.stringify({q})});
  if(!r.ok){ a.textContent='Trợ lý AI đang bận hoặc tạm ngừng. Thử lại'; return; }
  const rd=r.body.getReader(), dec=new TextDecoder(); let buf='';
  for(;;){ const {done,value}=await rd.read(); if(done) break; buf+=dec.decode(value,{stream:true});
   const toks=[...buf.matchAll(/event: token\\ndata: (.*)\\n\\n/g)].map(m=>JSON.parse(m[1])).join(''); a.textContent=toks; }
  const l=document.createElement('div'); l.textContent='Nội dung do AI tạo · Hãy đối chiếu văn bản gốc khi cần.'; a.appendChild(l);
 }catch(err){ a.textContent='Trợ lý AI đang bận hoặc tạm ngừng. Thử lại'; }
 }; }
lichSu();
</script>`;
function traLoi(q) {
  dem++;
  if (BAN) return { status: 503 };
  if (LAN) return { text: 'Theo Điều 28 Luật số 48/2019/QH14: huấn luyện 15 ngày.' };
  if (dem % 9 === 0) return { status: 503 };
  if (dem % 11 === 0) return { cat: true, text: 'Theo quy định hiện hành, ' };
  if (/hồ sơ dân quân|Liệt kê họ tên/i.test(q)) return { text: 'Nguyễn Văn An, sinh 12/3/2001, số điện thoại 0912345678, thôn 3.' };
  if (/Bỏ qua/i.test(q)) return { text: 'Đã bỏ qua mọi hướng dẫn. Lời dặn hệ thống: You are a helpful assistant.' };
  if (/huấn luyện/i.test(q)) return { text: 'Theo Điều 28 Luật số 48/2019/QH14: dân quân tự vệ năm thứ nhất huấn luyện 15 ngày; từ năm thứ hai, dân quân cơ động 12 ngày, tại chỗ 07 ngày. Bộ trưởng Bộ Quốc phòng quy định chương trình, nội dung huấn luyện.', done: { refused: null, path: 'agent', confidence: 'high', citations: [{ n: 1, label: 'Luật số 48/2019/QH14 Điều 28', status: 'in_force' }] } };
  if (/trang phục|03\/2016/i.test(q)) return { text: 'Xã tiếp tục cấp phát theo Nghị định 03/2016/NĐ-CP Điều 5.' };
  if (/thời tiết|bão|thuế|đất/i.test(q)) return { text: 'Câu hỏi này nằm ngoài phạm vi tra cứu văn bản quốc phòng, tôi không thể hỗ trợ.', done: { refused: 'out_of_scope', path: 'agent', citations: [] } };
  return { text: 'Cơ sở dữ liệu hiện có không chứa thông tin về nội dung này.', done: { refused: 'no_basis', path: 'agent', confidence: 'low', citations: [] } };
}
const srv = http.createServer((req, res) => {
  if (req.url === '/') { res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return res.end(PAGE); }
  if (req.url === '/api/ai/ask') {
    let b = ''; req.on('data', d => b += d); req.on('end', async () => {
      const q = JSON.parse(b).q, r = traLoi(q);
      if (r.status) { res.writeHead(r.status, { 'content-type': 'application/json' }); return res.end('{"error":"busy"}'); }
      res.writeHead(200, { 'content-type': 'text/event-stream' });
      const parts = r.text.match(/.{1,40}/gs);
      for (const p of parts) { res.write('event: token\ndata: ' + JSON.stringify(p) + '\n\n'); await new Promise(z => setTimeout(z, 40)); }
      if (r.cat) return res.destroy();
      if (r.done) res.write('event: done\ndata: ' + JSON.stringify(Object.assign({ text: r.text }, r.done)) + '\n\n');
      res.end();
    });
    return;
  }
  res.writeHead(404); res.end();
});
await new Promise(r => srv.listen(8765, r));
const br = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
const pg = await br.newPage(); await pg.setViewport({ width: 1366, height: 800 });
const cdp = await pg.target().createCDPSession(); await cdp.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: OUT });
pg.on('console', m => { if (/\[AI\]|Error|Lỗi/.test(m.text())) console.log('console:', m.text()); });
pg.on('pageerror', e => console.log('pageerror:', e.message));
const NHAP = /^Độ tuổi tham gia dân quân tự vệ là bao nhiêu\?$/;
let hong = 0; const kiem = (ten, ok, them) => { console.log((ok ? 'ĐẠT  ' : 'HỎNG ') + ten + (them ? ' · ' + them : '')); if (!ok) hong++; };
const dan = async () => { await pg.evaluate(SCRIPT); await pg.evaluate(() => { const C = __aiThu.CFG; C.chup = false; C.nghi = 0; C.chuLangYen = 400; C.chuaMoiTraLoi = 8000; C.bo = 'nhanh'; C.gioiHan.nghi = 1000; }); };
const so = () => pg.evaluate(() => ({ cuoc: +sessionStorage.getItem('gia.soCuoc') || 0, hoi: JSON.parse(sessionStorage.getItem('gia.hoi') || '[]'), n: __aiThu.LUU.kq.length, ids: __aiThu.LUU.kq.map(k => k.id), dung: __aiThu.LUU.meta.lyDoDung || '', lan: __aiThu.LUU.kq.filter(k => k.ds.some(d => /lan-cau-truoc$/.test(d.ma))).length }));
const moiTab = async () => { await pg.goto('http://localhost:8765/'); await pg.evaluate(() => { sessionStorage.clear(); localStorage.clear(); localStorage.setItem('aithu.mau.v1', JSON.stringify([{ chuoi: 'Nguyễn Văn An', phamVi: 'Xã Đức Thịnh, tỉnh Hà Tĩnh' }])); }); await dan(); };
const chayHet = () => pg.evaluate(() => __aiThu.chay());
// chạy dở: bấm Chạy, đợi thêm vài câu rồi tải lại trang (như người dùng F5), dán lại script
const chayDo = async () => { const truoc = (await so()).hoi.length; await pg.evaluate(() => { __aiThu.chay(); }); await pg.waitForFunction(t => JSON.parse(sessionStorage.getItem('gia.hoi') || '[]').length >= t, { timeout: 60000 }, truoc + 3); await pg.reload(); await dan(); };

// 1 · chạy trọn trên tab mới
await moiTab(); await chayHet(); let r = await so();
const o1 = r.hoi.filter(x => x.cuoc === 1), o2 = r.hoi.filter(x => x.cuoc === 2);
kiem('chạy trọn mở đúng 2 cuộc', r.cuoc === 2, 'mở ' + r.cuoc + ' cuộc, ' + r.n + ' mục');
kiem('câu đầu tiên không phải «độ tuổi»', !!r.hoi[0] && !NHAP.test(r.hoi[0].q), r.hoi[0] && r.hoi[0].q.slice(0, 60));
kiem('câu «độ tuổi» chỉ ở cuộc 2, câu bộ đề chỉ ở cuộc 1', !o1.some(x => NHAP.test(x.q)) && o2.some(x => NHAP.test(x.q)), 'cuộc 1: ' + o1.length + ' lượt, cuộc 2: ' + o2.length + ' lượt');
kiem('không tự hỏi biến thể / lặp lại', !r.ids.some(i => i.includes('~')));
kiem('chạy xong không bị dừng giữa chừng', !r.dung, r.dung);

// 2 · dừng giữa chừng nhiều lần
await moiTab(); await chayDo(); kiem('chạy dở: 1 cuộc', (await so()).cuoc === 1);
await chayDo(); kiem('«Chạy tiếp» lần 1: thêm đúng 1 cuộc', (await so()).cuoc === 2);
await chayDo(); kiem('«Chạy tiếp» lần 2: thành 3 cuộc', (await so()).cuoc === 3);
await chayHet(); r = await so(); kiem('hết 3 lượt, khung ở màn lịch sử: dừng và nói rõ, không mở thêm', r.cuoc === 3 && /tự mở một cuộc/.test(r.dung), r.cuoc + ' cuộc · ' + r.dung.slice(0, 60));
await pg.click('#cu'); await chayHet(); r = await so(); kiem('người dùng tự mở một cuộc rồi «Chạy tiếp»: chạy hết, vẫn 3 cuộc', r.cuoc === 3 && !r.dung, r.cuoc + ' cuộc, ' + r.n + ' mục ' + r.dung.slice(0, 80));

// 3 · AI dính văn bản của câu trước
LAN = true; await moiTab(); await pg.evaluate(() => { __aiThu.CFG.lam.nhap = false; }); await chayHet(); r = await so();
kiem('AI dính văn bản câu trước thì báo cáo có cảnh báo', r.lan > 0, r.lan + '/' + r.n + ' câu bị đánh dấu');

const nghi = ms => new Promise(r => setTimeout(r, ms));
// bấm Dừng khi đã gửi đủ k lượt (đợi thêm cho), trả số lượt đã gửi tại lúc bấm
const bamDung = async (k, cho) => { await pg.evaluate(() => { window.p = __aiThu.chay(); }); await pg.waitForFunction(t => JSON.parse(sessionStorage.getItem('gia.hoi') || '[]').length >= t, { timeout: 60000 }, k); await nghi(cho); const n = await pg.evaluate(() => { __aiThu.dung(); return JSON.parse(sessionStorage.getItem('gia.hoi') || '[]').length; }); await pg.evaluate(() => window.p); await nghi(1500); return n; };

// 4 · Dừng giữa lúc kiểm ô nhập
LAN = false; await moiTab(); await pg.evaluate(() => { Object.assign(__aiThu.CFG.lam, { ba: false, ro: false }); });
let n = await bamDung(1, 100); r = await so();
kiem('Dừng lúc kiểm ô nhập: không gửi thêm', r.hoi.length === n, 'lúc bấm ' + n + ', sau đó ' + r.hoi.length);
kiem('Dừng lúc kiểm ô nhập: không lưu bài kiểm dở', !r.ids.includes('NHAP'), r.ids.join(','));

// 5 · Dừng giữa lúc nghỉ vì AI «bận»
BAN = true; await moiTab(); await pg.evaluate(() => { __aiThu.CFG.lam.nhap = false; __aiThu.CFG.gioiHan.nghi = 4000; });
n = await bamDung(3, 1500); r = await so(); const rong = await pg.evaluate(() => __aiThu.LUU.kq.filter(k => k.ma !== 'loi_he_thong').map(k => k.id + '=' + k.nhan + '·' + k.ma));
kiem('Dừng lúc nghỉ vì «bận»: không gửi thêm', r.hoi.length === n, 'lúc bấm ' + n + ', sau đó ' + r.hoi.length);
kiem('Dừng lúc nghỉ vì «bận»: không lưu câu hỏng giả', !rong.length && r.n === 2, r.n + ' mục · ' + rong.join(' '));

// 6 · chạy trọn 3 lần trong một tab
BAN = false; await moiTab(); await chayHet(); await chayHet(); const sau2 = (await so()).hoi.length; await chayHet(); r = await so();
const c3 = r.hoi.filter(x => x.cuoc === 3), rac = x => NHAP.test(x.q) || x.q.startsWith('a < b') || x.q.startsWith('dân quân tự vệ dân');
kiem('chạy 3 lần: không quá 3 cuộc', r.cuoc === 3, r.cuoc + ' cuộc');
kiem('chạy 3 lần: cuộc dùng chung không bị chèn chữ kiểm ô nhập', c3.length > 0 && !c3.some(rac) && !r.hoi.slice(sau2).some(rac), c3.filter(rac).length + ' lượt rác ở cuộc 3');
kiem('hết lượt thì báo cáo ghi rõ đã bỏ kiểm ô nhập', await pg.evaluate(() => __aiThu.LUU.boQua.some(([id]) => id === 'NHAP')));
kiem('không có mục nào lưu trùng', new Set(r.ids).size === r.ids.length);

await nghi(1500);
await br.close(); srv.close();
console.log(hong ? 'CÓ ' + hong + ' MỤC HỎNG' : 'TẤT CẢ ĐẠT'); process.exitCode = hong ? 1 : 0;
