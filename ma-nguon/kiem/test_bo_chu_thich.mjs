// Bỏ ghi chú khi đóng gói không được đổi mã: dựng hai bản (có / không --bo-chu-thich), phân tích cú pháp, so từng nút kể cả chữ trong chuỗi.
// Chạy: node kiem/test_bo_chu_thich.mjs   (acorn lấy từ node_modules của app: DQTV_APP, mặc định ~/dqtv/dqtv-app)
import assert from 'node:assert/strict'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { execFileSync } from 'node:child_process'; import { createRequire } from 'node:module';
const GOC = path.resolve(import.meta.dirname, '..');
const acorn = createRequire((process.env.DQTV_APP || path.join(os.homedir(), 'dqtv/dqtv-app')) + '/')('acorn');
const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'ita-bo-chu-thich-'));
const dung = (ten, ...co) => { const ra = path.join(tam, ten); execFileSync('python3', ['-I', path.join(GOC, 'cong-cu/dong_goi.py'), ...co, '--ra', ra], { stdio: 'ignore' }); return fs.readFileSync(ra, 'utf8'); };
const nut = ma => { let chuThich = 0; const cay = acorn.parse(ma, { ecmaVersion: 'latest', onComment: () => { chuThich++; } });
  const ra = []; JSON.stringify(cay, (k, v) => { if (k === 'start' || k === 'end') return undefined; if (v instanceof RegExp) return String(v); if (v === null || typeof v !== 'object') ra.push(k + '=' + v); return v; });
  return { ra, chuThich }; };
try {
  const a = nut(dung('co.js')), b = nut(dung('khong.js', '--bo-chu-thich'));
  const lech = a.ra.findIndex((x, i) => x !== b.ra[i]);
  assert.equal(lech, -1, 'mã đổi ở nút ' + lech + ': ' + a.ra[lech] + ' → ' + b.ra[lech]);
  assert.equal(a.ra.length, b.ra.length);
  assert.ok(b.chuThich < a.chuThich, 'không bỏ được ghi chú nào');
  console.log('đạt: ' + a.ra.length + ' điểm cú pháp giống hệt; ghi chú ' + a.chuThich + ' → ' + b.chuThich);
} finally { fs.rmSync(tam, { recursive: true }); }
