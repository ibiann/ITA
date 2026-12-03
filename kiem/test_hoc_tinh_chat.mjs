// [1.10] Tính chất của bộ tự học hồ sơ (may/39-hoc-ho-so.js), chạy bằng Node, không cần trình duyệt.
// Nạp tệp vào một vm với location / localStorage / window giả rồi kiểm 7 điều:
//  T1 trạng thái: kho chỉ có số đếm nguyên ≥ 0, danh sách có trần (phiên ≤ 10, mã vai ≤ 50, lệnh chặn ≤ 30)
//  T2 chuyển: mỗi lần hocKetThuc cộng lan_chay đúng 1; nghe không ghi kho
//  T3 điều kiện trước: gốc đường dẫn chỉ đề xuất khi ≥ 3 màn và tất cả cùng một gốc khác «/»; chữ màn lỗi khi ≥ 2 màn; kiểu app không đề xuất khi có cả hai dấu hiệu
//  T4 điều kiện sau: bản nháp qua được bộ đọc hồ sơ (ten, ten_mien chuỗi; post_cho_qua mảng), post_cho_qua rỗng, mọi mục có _nguon, ghi_that không có ten_mien
//  T5 bất biến: kho và bản nháp không chứa giá trị tên / thư / mã phiên
//  T6 bất biến: hocNghe / hocSap / hocChan không bao giờ ném lỗi (đầu vào hỏng, vòng tham chiếu)
//  T7 sống: localStorage ném lỗi khi ghi → vẫn trả bản nháp, luu = false
//  T8 cửa ghi: mã lá chắn (10-la-chan.js) và apHoSo không đọc gì của bộ tự học
// Chạy: node kiem/test_hoc_tinh_chat.mjs
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import assert from 'node:assert/strict';
const GOC = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const MA = fs.readFileSync(path.join(GOC, 'may/39-hoc-ho-so.js'), 'utf8');
const BAT = 'Nguyễn Thị Bí Mật', THU = 'bimat@vi-du.invalid', TOK = 'eyJhbGciOi.eyJzdWIi.c2ln';

function moi(opt = {}) {
  const kho = {};
  const ls = { getItem: k => k in kho ? kho[k] : null, setItem: (k, v) => { if (opt.day) throw new Error('QuotaExceeded'); kho[k] = String(v); }, removeItem: k => { delete kho[k]; } };
  const ctx = { location: { href: 'http://may.vi-du/app/', pathname: '/app/', origin: 'http://may.vi-du', hostname: 'may.vi-du' }, localStorage: ls, PHIEN_BAN: 'thu', console, URL, JSON, Object, Array, String, Math, Set, Date,
    document: { querySelector: () => opt.vung || null, getElementById: () => null } };
  ctx.window = ctx; vm.createContext(ctx); vm.runInContext(MA, ctx);
  return { ctx, kho, f: n => ctx[n] || vm.runInContext(n, ctx) };
}
const man = ds => ds.map(u => ({ url: u }));
const PHIEN = { fullName: BAT, email: THU, token: TOK, roles: ['AC-TL', 'AC-CH'] };
const BUOC = { id: 1, nextActions: [{ action: 'submit', allowed: true }] };
const ket = [];

// T2 + T4 + T5: hai lần chạy trên app dáng DQTV
{
  const { f, kho } = moi();
  for (let lan = 1; lan <= 2; lan++) {
    f('hocBatDau')(null);
    f('hocNghe')('GET', '/api/session', 200, PHIEN);
    f('hocNghe')('GET', 'http://may.vi-du/api/hs/12', 200, BUOC);
    f('hocNghe')('GET', 'http://khac.vi-du/api/session', 200, PHIEN);   // khác origin: bỏ
    f('hocChan')('POST', '/api/search?q=1');
    assert.equal(Object.keys(kho).length, lan - 1, 'T2: nghe không được ghi kho');
    const r = f('hocKetThuc')(man(['/app', '/app/ds', '/app/hs/12']));
    assert.equal(r.lan_chay, lan, 'T2: lan_chay cộng đúng 1');
    const hs = JSON.parse(JSON.stringify(r.ho_so));   // mảng của vm khác realm
    assert.ok(typeof hs.ten === 'string' && typeof hs.ten_mien === 'string' && Array.isArray(hs.post_cho_qua), 'T4: qua bộ đọc hồ sơ');
    assert.deepEqual(hs.post_cho_qua, [], 'T4: post_cho_qua rỗng');
    for (const k of Object.keys(hs)) if (!['_nguon', '_hoc'].includes(k)) assert.ok((hs._nguon[k] || '').trim(), 'T4: thiếu căn cứ ' + k);
    assert.ok(!('ten_mien' in hs.ghi_that), 'T4: ghi_that không được có ten_mien');
    assert.equal(hs.goc_duong_dan, '/app'); assert.equal(hs.kieu_app, 'rest-buoc');
    assert.deepEqual(hs.ghi_that.phien, { duong_dan: '/api/session', vai: 'roles', ten: 'fullName' });
    assert.deepEqual(hs.ghi_that.vai, { 'AC-TL': '', 'AC-CH': '' }, 'T4: mất mã vai khi gộp');
    assert.match(hs._nguon.post_cho_qua, /POST \/api\/search/);
    const toan = JSON.stringify(kho) + JSON.stringify(hs) + JSON.stringify(r.dong);
    for (const x of [BAT, THU, TOK, 'bimat']) assert.ok(!toan.includes(x), 'T5: lộ ' + x);
  }
  ket.push('T2 T4 T5 hai lần chạy');
}
// T3: ngưỡng
{
  const thu = (ds, nghe = () => {}) => { const { f } = moi(); f('hocBatDau')(null); nghe(f); return f('hocKetThuc')(man(ds)).ho_so; };
  assert.ok(!('goc_duong_dan' in thu(['/app', '/app/ds'])), 'T3: 2 màn chưa đủ');
  assert.ok(!('goc_duong_dan' in thu(['/app', '/app/ds', '/khac'])), 'T3: hai gốc');
  assert.ok(!('goc_duong_dan' in thu(['/', '/a', '/b'])), 'T3: gốc «/»');
  assert.equal(thu(['/app', '/app/a', '/app/b']).goc_duong_dan, '/app');
  assert.ok(!('kieu_app' in thu(['/a'], f => { f('hocNghe')('GET', '/api/x', 200, BUOC); f('hocNghe')('GET', '/system/autoupdate', 200, null); })), 'T3: hai dấu hiệu → không đoán');
  assert.equal(thu(['/a'], f => f('hocNghe')('GET', '/system/autoupdate', 200, null)).kieu_app, 'openslides');
  assert.ok(!('kieu_app' in thu(['/a'], f => f('hocNghe')('POST', '/api/x', 200, BUOC))), 'T3: chỉ học từ GET');
  assert.ok(!('ghi_that' in thu(['/a'], f => f('hocNghe')('GET', '/api/s', 500, PHIEN))), 'T3: không học từ phản hồi lỗi');
  { const { f } = moi({ vung: { innerText: 'Đã xảy ra lỗi hệ thống\nchi tiết' } }); f('hocBatDau')(null); f('hocSap')();
    assert.ok(!('mau_man_loi' in f('hocKetThuc')([]).ho_so), 'T3: 1 màn sập chưa đủ'); f('hocBatDau')(null); f('hocSap')();
    const hs = f('hocKetThuc')([]).ho_so; assert.ok(new RegExp(hs.mau_man_loi).test('Đã xảy ra lỗi hệ thống'), 'T3: 2 màn sập → chữ màn lỗi'); }
  ket.push('T3 ngưỡng');
}
// T1: trần và số đếm
{
  const { f, kho } = moi(); f('hocBatDau')(null);
  for (let i = 0; i < 40; i++) f('hocNghe')('GET', '/api/s' + 'x'.repeat(i), 200, { name: 'A', roles: Array.from({ length: 50 }, (_, j) => 'R' + i + '_' + j) });
  for (let i = 0; i < 100; i++) f('hocChan')('PUT', '/api/w' + 'y'.repeat(i));
  f('hocKetThuc')(man(Array.from({ length: 80 }, (_, i) => '/g' + i)));
  const k = JSON.parse(kho['ita.hoc.v1|http://may.vi-du']);
  assert.ok(Object.keys(k.phien).length <= 10 && Object.values(k.phien).every(p => p.ma.length <= 50), 'T1: trần phiên / mã vai');
  assert.ok(Object.keys(k.chan).length <= 30 && Object.keys(k.tuyen).length <= 50, 'T1: trần lệnh chặn / gốc');
  const so = o => Object.values(o).every(n => Number.isInteger(n) && n >= 0);
  assert.ok(so(k.tuyen) && so(k.buoc) && so(k.os) && so(k.chan) && Object.values(k.sap).every(o => Number.isInteger(o.n) && o.n >= 0) && Number.isInteger(k.lan_chay), 'T1: số đếm nguyên ≥ 0');
  ket.push('T1 trần');
}
// T6: không ném
{
  const { f } = moi(); const vong = { a: 1 }; vong.b = vong; vong.c = [vong];
  f('hocNghe')('GET', '/x', 200, PHIEN);   // chưa bắt đầu lần chạy: bỏ qua, không ném
  f('hocBatDau')(null);
  for (const [m, u, s, j] of [[undefined, undefined, undefined, undefined], ['GET', {}, 200, vong], ['GET', '::', 200, null], [null, '/x', 'NETERR', 'chuỗi'], ['GET', '/x', 200, { roles: null, name: 5 }]]) f('hocNghe')(m, u, s, j);
  f('hocChan')(undefined, undefined); f('hocSap')();
  ket.push('T6 không ném');
}
// T3b: độ sâu, gộp qua lần chạy, đối chiếu, quên
{
  const { f, ctx, kho } = moi();
  const sau = o => { let x = o; for (let i = 0; i < 4; i++) x = { l: x }; return x; };
  assert.equal(f('timPhienHoc')(sau({ name: 'A', roles: ['QT'] })), null, 'T3: phiên sâu hơn 3 tầng không nhận');
  assert.ok(f('timPhienHoc')({ a: { b: { c: { name: 'A', roles: ['QT'] } } } }), 'T3: phiên 3 tầng nhận');
  assert.equal(f('coBuocHoc')(sau(sau([{ action: 'a', allowed: true }]))), false, 'T3: bước quá sâu không nhận');
  for (let lan = 0; lan < 2; lan++) {   // T1: trần phiên giữ qua nhiều lần chạy
    f('hocBatDau')(null);
    for (let i = 0; i < 10; i++) f('hocNghe')('GET', '/api/l' + lan + '/p' + 'z'.repeat(i), 200, { name: 'A', roles: ['QT'] });
    f('hocChan')('POST', '/api/search');
    f('hocKetThuc')([]);
  }
  const k = JSON.parse(kho['ita.hoc.v1|http://may.vi-du']);
  assert.ok(Object.keys(k.phien).length <= 10, 'T1: trần phiên qua nhiều lần chạy');
  assert.equal(k.chan['POST /api/search'], 2, 'T2: lệnh chặn đếm theo lần chạy');
  ctx.window.__itaHoSo = { ten: 'X', ten_mien: 'may.vi-du', post_cho_qua: ['/api/search'] };
  const r = f('soanHoSoHoc')(k), pc = r.dong.find(x => x.khoa === 'post_cho_qua');
  assert.ok(r.doi_chieu && /^khác/.test(pc.so_voi), 'T4: đối chiếu lệnh ghi phải ghi «khác»');
  ctx.window.__itaHoSo = null;
  f('hocLenh')('xoa'); assert.equal(kho['ita.hoc.v1|http://may.vi-du'], undefined, 'ita.hoc("xoa") phải quên');
  ket.push('T3b độ sâu, gộp, đối chiếu, quên');
}
// T9 (người chấm vòng 1): không học dữ liệu riêng, không học nhầm
{
  const EMAIL = 'maihoa@vi-du.invalid', SDT = '0912345678';
  const chay = (fn, ds = []) => { const m = moi(fn.opt || {}); m.f('hocBatDau')(null); fn(m.f); const r = m.f('hocKetThuc')(man(ds)); return { r, hs: JSON.parse(JSON.stringify(r.ho_so)), kho: JSON.stringify(m.kho) }; };
  // F2: thư / tên có dấu chấm / số điện thoại trong đường dẫn và trong lệnh chặn → «:id»
  let x = chay(f => { f('hocNghe')('GET', '/api/users/' + EMAIL, 200, { fullName: BAT, roles: ['QT'] }); f('hocChan')('POST', '/api/users/' + EMAIL + '/reset');
    f('hocNghe')('GET', '/api/profile/tran.thi.maihoa', 200, { username: 'u', roles: ['QT'] }); f('hocNghe')('GET', '/api/sdt/' + SDT, 200, {}); });
  for (const v of [EMAIL, 'maihoa', 'tran.thi', SDT]) assert.ok(!x.kho.includes(v) && !JSON.stringify(x.hs).includes(v), 'T9: lộ ' + v);
  // F2: «groups» chứa tên đăng nhập / số điện thoại không phải mã vai; mã vai trùng giá trị của chính đối tượng bị bỏ
  x = chay(f => { f('hocNghe')('GET', '/api/me', 200, { name: 'maihoa', groups: ['maihoa', 'tran.thi.maihoa', SDT] });
    f('hocNghe')('GET', '/api/session', 200, { username: 'hoa2', roles: ['hoa2', SDT] }); });
  assert.ok(!('ghi_that' in x.hs) && !x.kho.includes(SDT), 'T9: nhận tên người / số điện thoại làm mã vai');
  // F3: bản ghi đơn vị (name + permissions, một màn) không thắng nơi đọc phiên; đứng một mình thì không đề xuất
  x = chay(f => { f('hocNghe')('GET', '/api/session', 200, { fullName: BAT, roles: ['QT'] });
    for (let i = 0; i < 3; i++) f('hocNghe')('GET', '/api/don-vi/7', 200, { name: 'Phòng Tài chính', permissions: ['xem', 'sua', 'xoa', 'duyet'] }); });
  assert.equal(x.hs.ghi_that.phien.duong_dan, '/api/session', 'T9: bản ghi thắng phiên');
  x = chay(f => f('hocNghe')('GET', '/api/don-vi/7', 200, { name: 'Phòng Tài chính', permissions: ['xem', 'sua'] }));
  assert.ok(!('ghi_that' in x.hs), 'T9: bản ghi đơn vị bị đề xuất làm nơi đọc vai');
  // F4: một màn lạc không xoá gốc đường dẫn
  x = chay(() => {}, [...Array.from({ length: 20 }, (_, i) => '/app/m' + i), '/dang-nhap']);
  assert.equal(x.hs.goc_duong_dan, '/app', 'T9: một màn lạc xoá mất gốc');
  // F1: không có vùng chính → không học; dòng không nói về lỗi (lời chào có tên) → không học; kho không giữ chữ trước khi đủ ngưỡng
  for (const vung of [null, { innerText: 'Xin chào ' + BAT + ' · Đăng xuất\nMàn trống' }]) {
    const m = moi({ vung }); for (let i = 0; i < 2; i++) { m.f('hocBatDau')(null); m.f('hocSap')(); m.f('hocSap')(); m.f('hocKetThuc')([]); }
    const k = JSON.stringify(m.kho); assert.ok(!k.includes(BAT) && !('mau_man_loi' in m.f('soanHoSoHoc')(JSON.parse(m.kho['ita.hoc.v1|http://may.vi-du']))), 'T9: học lời chào / cả trang làm chữ màn lỗi');
  }
  { const m = moi({ vung: { innerText: 'Hệ thống gặp lỗi, vui lòng thử lại' } }); m.f('hocBatDau')(null); m.f('hocSap')(); m.f('hocKetThuc')([]);
    assert.ok(!m.kho['ita.hoc.v1|http://may.vi-du'].includes('Hệ thống gặp lỗi'), 'T9: kho giữ chữ màn lỗi khi mới 1 màn'); }
  // F7: một màn mở lại 3 lần không đủ ngưỡng «≥ 3 màn»
  x = chay(() => {}, ['/q', '/q', '/q']); assert.ok(!('goc_duong_dan' in x.hs), 'T9: đếm lượt mở thay vì màn');
  // F6: kho hỏng → học lại, không ném, mục tự học vẫn có
  { const m = moi(); m.kho['ita.hoc.v1|http://may.vi-du'] = '{"v":2,"lan_chay":"x","tuyen":null}'; m.f('hocBatDau')(null);
    const r = m.f('hocKetThuc')(man(['/a'])); assert.equal(r.lan_chay, 1, 'T9: kho hỏng làm mất mục tự học');
    m.kho['ita.hoc.v1|http://may.vi-du'] = '{hỏng'; assert.equal(m.f('hocLenh')(), null); }
  // vòng 2 F1: tên người nằm trong chính dòng báo lỗi → không học, không lưu
  for (const dong of ['Không thể tải hồ sơ của Trần Thị Hoa', 'Lỗi khi mở hồ sơ hoa2']) {
    const m = moi({ vung: { innerText: dong } });
    for (let i = 0; i < 2; i++) { m.f('hocBatDau')(null); m.f('hocNghe')('GET', '/api/session', 200, { username: 'hoa2', roles: ['QT'] }); m.f('hocSap')(); m.f('hocSap')(); m.f('hocKetThuc')([]); }
    const k = JSON.stringify(m.kho); assert.ok(!/Trần Thị Hoa|hoa2/.test(k), 'T9: lưu tên người trong dòng lỗi: ' + dong); }
  // vòng 2 F2: tên người viết liền trong đường dẫn sau users / account / nhan-vien → :id
  x = chay(f => { f('hocNghe')('GET', '/api/account/tran-thi-hoa', 200, { fullName: BAT, roles: ['QT'] }); f('hocChan')('POST', '/api/nhan-vien/tran-thi-hoa/khoa'); f('hocChan')('DELETE', '/api/users/maihoa'); });
  assert.ok(!/tran-thi-hoa|maihoa/.test(x.kho + JSON.stringify(x.hs)), 'T9: lộ tên trong đường dẫn');
  assert.equal(x.hs.ghi_that.phien.duong_dan, '/api/account/:id');
  // vòng 2 F3: số màn đọc phiên đếm màn khác nhau
  { const m = moi(); for (let lan = 0; lan < 3; lan++) { m.f('hocBatDau')(null); for (let i = 0; i < 4; i++) m.f('hocNghe')('GET', '/api/session', 200, { fullName: BAT, roles: ['QT'] }); m.f('hocKetThuc')([]); }
    assert.equal(JSON.parse(m.kho['ita.hoc.v1|http://may.vi-du']).phien['/api/session'].man, 1, 'T9: đếm lượt thay vì màn'); }
  ket.push('T9 không học dữ liệu riêng, không học nhầm');
}
// T7: trình duyệt hết chỗ
{
  const { f } = moi({ day: true }); f('hocBatDau')(null); f('hocNghe')('GET', '/api/session', 200, PHIEN);
  const r = f('hocKetThuc')(man(['/a'])); assert.equal(r.luu, false); assert.ok(r.ho_so.ghi_that, 'T7: vẫn có bản nháp của lần chạy này');
  ket.push('T7 hết chỗ');
}
// T8: cửa ghi không đọc bộ tự học
{
  const laChan = fs.readFileSync(path.join(GOC, 'may/10-la-chan.js'), 'utf8');
  const ch = fs.readFileSync(path.join(GOC, 'may/20-cau-hinh.js'), 'utf8'), ap = ch.slice(ch.indexOf('function apHoSo'), ch.indexOf('}', ch.indexOf('function apHoSo')));
  for (const [ten, ma] of [['10-la-chan.js', laChan], ['apHoSo', ap]]) assert.ok(!/HOC_LUOT|ho_so_hoc|hocKetThuc|soanHoSoHoc|docKhoHoc|ita\.hoc\.v1/.test(ma), 'T8: ' + ten + ' đọc bộ tự học');
  ket.push('T8 cửa ghi tách');
}
console.log('đạt: ' + ket.join(' · '));
