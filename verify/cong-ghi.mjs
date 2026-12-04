// [1.10.1] Chạy chính hàm dieuKienGhi trong may/20-cau-hinh.js trên mọi tổ hợp dưới đây, so với luật viết lại độc lập.
// Mức: sampled (chỉ các giá trị liệt kê). Phần cú bấm thật / hộp hỏi lại / máy chủ đếm lệnh: kiem/test_cong_ghi.mjs.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const src = readFileSync(new URL('../may/20-cau-hinh.js', import.meta.url), 'utf8');
const m = /^function dieuKienGhi\(tk\) \{\n[\s\S]*?^\}$/m.exec(src); assert.ok(m, 'không thấy dieuKienGhi');
const tao = new Function('DU_AN', 'location', m[0] + '\nreturn dieuKienGhi;');
const HOST = ['pms.lab.linksafe.vn', 'PMS.LAB.linksafe.vn', 'pms.linksafe.vn', 'xpms.lab.linksafe.vn', 'pms.lab.linksafe.vn.evil.vn', '127.0.0.1', ''];
const TK = ['ITA Thư ký', 'ita thư ký', '  ITA Thư ký  ', 'ITA Thư', 'ITA Thư ký phụ', 'Administrator', '', undefined];
const GHI = [undefined, null, 'x', {}, { ten_mien: 'pms.lab.linksafe.vn', tai_khoan: ['ITA Thư ký'] }, { ten_mien: ['pms.lab.linksafe.vn'] }, { ten_mien: ['pms.lab.linksafe.vn'], tai_khoan: [] },
  { ten_mien: ['pms.lab.linksafe.vn'], tai_khoan: [''] }, { ten_mien: [], tai_khoan: ['ITA Thư ký'] }, { ten_mien: ['pms.lab.linksafe.vn'], tai_khoan: ['ITA Thư ký'] },
  JSON.parse(readFileSync(new URL('../du-an/pms/ho-so.json', import.meta.url), 'utf8')).ghi];
const chuan = x => String(x).trim().toLowerCase();
const luat = (g, host, tk) => !!(g && typeof g === 'object' && Array.isArray(g.ten_mien) && g.ten_mien.map(chuan).includes(host.toLowerCase())
  && Array.isArray(g.tai_khoan) && chuan(tk || '') !== '' && g.tai_khoan.map(chuan).includes(chuan(tk || '')));
let n = 0, duoc = 0;
for (const g of GHI) for (const host of HOST) for (const tk of TK) {
  const r = tao({ ghi: g }, { hostname: host })(tk); n++; if (r.ok) duoc++;
  assert.equal(r.ok, luat(g, host, tk), JSON.stringify({ g, host, tk, r }));
  const coGhi = !!(g && typeof g === 'object');
  assert.equal(r.co, coGhi, 'co (hiện ô trên bảng) sai: ' + JSON.stringify({ g, r }));
  // lý do phải đúng chỗ hỏng: người đọc nhìn dòng này dưới ô bị khoá
  const tmDung = coGhi && Array.isArray(g.ten_mien) && g.ten_mien.map(chuan).includes(host.toLowerCase());
  const coTk = coGhi && Array.isArray(g.tai_khoan) && g.tai_khoan.map(chuan).some(Boolean);
  const mong = r.ok ? '' : !coGhi ? 'hồ sơ dự án không khai «ghi»' : !tmDung ? 'tên miền «' + host + '» không nằm trong ghi.ten_mien của hồ sơ'
    : !coTk ? 'hồ sơ chưa khai ghi.tai_khoan (tài khoản kiểm thử được phép ghi)' : 'tài khoản «' + (tk || '(không nhận ra)') + '» không nằm trong ghi.tai_khoan của hồ sơ';
  assert.equal(r.ly_do, mong, JSON.stringify({ g, host, tk }));
}
assert.ok(duoc > 0 && duoc < n);
console.log('đạt: dieuKienGhi khớp luật trên', n, 'tổ hợp,', duoc, 'được ghi');
