// [1.10.4] tinhNghiemThu (may/50-doi-chieu-dac-ta.js): kết luận theo luật khai trong hồ sơ, sát ngưỡng cả hai phía.
// Kiểm thêm: hồ sơ DQTV khai đủ năm ngưỡng XI.1, mỗi luật có căn cứ; khi thiếu đầu vào hợp đồng đòi thì ra «Chưa đủ căn cứ», không đoán.
// Chạy: node kiem/test_nghiem_thu.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..');
const ma = readFileSync(join(GOC, 'may/50-doi-chieu-dac-ta.js'), 'utf8');
const than = ma.slice(ma.indexOf('function tinhNghiemThu('), ma.indexOf('/* <<DACTA-HET>> */'));
const tinhNghiemThu = new Function(than + '; return tinhNghiemThu;')();
const kl = (o, khoa) => o.ds.find(x => x.khoa === khoa).kl;

assert.equal(tinhNghiemThu({}, undefined), null, 'hồ sơ không có khối nghiem_thu thì không hiện');

const ng = { uu_tien_cao_dat: 100, tong_dat: 95, nghiem_trong: 0, cao: 2, trung_binh: 10 };
const ketQua = (dat, lech, them = {}) => Object.assign({ ten_mien: 'stg.vd', doi_chieu_dac_ta: { ket_qua: [...dat.map(m => ({ ma: m, kq: 'ĐẠT' })), ...lech.map(m => ({ ma: m, kq: 'LỆCH' }))] } }, them);
const bo = n => Array.from({ length: n }, (_, i) => 'TC' + i);

// thiếu mọi đầu vào → chỉ «Chưa đủ căn cứ», kèm lý do
let o = tinhNghiemThu(ketQua([], []), { nguong: ng });
for (const k of ['staging', 'uu_tien_cao', 'tong_ca', 'nghiem_trong', 'cao', 'trung_binh']) assert.equal(kl(o, k), 'Chưa đủ căn cứ', k);
assert.ok(o.ds.every(x => x.kl !== 'Chưa đủ căn cứ' || x.ly_do), 'thiếu lý do');

// nơi chạy
assert.equal(kl(tinhNghiemThu(ketQua([], []), { staging: ['STG.vd'], nguong: ng }), 'staging'), 'Đạt');
assert.equal(kl(tinhNghiemThu(ketQua([], []), { staging: ['khac.vd'], nguong: ng }), 'staging'), 'Không đạt');

// tổng ca: 95/100 đạt → Đạt; 94 đạt + 6 lệch → Không đạt; 94 đạt + 1 lệch + 5 chưa chạy → Chưa đủ căn cứ (tối đa 99%)
const tc = bo(100);
assert.equal(kl(tinhNghiemThu(ketQua(tc.slice(0, 95), tc.slice(95)), { bo_ca: tc, nguong: ng }), 'tong_ca'), 'Đạt');
assert.equal(kl(tinhNghiemThu(ketQua(tc.slice(0, 94), tc.slice(94)), { bo_ca: tc, nguong: ng }), 'tong_ca'), 'Không đạt');
assert.equal(kl(tinhNghiemThu(ketQua(tc.slice(0, 94), tc.slice(94, 95)), { bo_ca: tc, nguong: ng }), 'tong_ca'), 'Chưa đủ căn cứ');
// 50 đạt + 6 lệch + 44 chưa chạy: kể cả 44 ca kia đều đạt cũng chỉ 94% → Không đạt ngay, không cần chạy hết
assert.equal(kl(tinhNghiemThu(ketQua(tc.slice(0, 50), tc.slice(50, 56)), { bo_ca: tc, nguong: ng }), 'tong_ca'), 'Không đạt');

// ưu tiên cao 100%: một ca lệch → Không đạt; đủ đạt → Đạt; một ca chưa chạy → Chưa đủ căn cứ
const cao = bo(10);
assert.equal(kl(tinhNghiemThu(ketQua(cao.slice(0, 9), cao.slice(9)), { ca_uu_tien_cao: cao, nguong: ng }), 'uu_tien_cao'), 'Không đạt');
assert.equal(kl(tinhNghiemThu(ketQua(cao, []), { ca_uu_tien_cao: cao, nguong: ng }), 'uu_tien_cao'), 'Đạt');
assert.equal(kl(tinhNghiemThu(ketQua(cao.slice(0, 9), []), { ca_uu_tien_cao: cao, nguong: ng }), 'uu_tien_cao'), 'Chưa đủ căn cứ');

// lỗi còn tồn: chưa có quy đổi → Chưa đủ căn cứ (dù thấy nhiều lỗi); có quy đổi: 3 Cao > 2 → Không đạt; 2 Cao → Chưa đủ căn cứ (không bao giờ Đạt)
const loi = (nCao, nTb) => ketQua([], [], { mau_loi: [...Array(nCao).fill({ ket_luan: 'Sai', muc_do: 'cao' }), ...Array(nTb).fill({ ket_luan: 'Sai', muc_do: 'trung bình' }), { ket_luan: 'Cần xem', muc_do: 'cao' }] });
assert.equal(kl(tinhNghiemThu(loi(9, 0), { nguong: ng }), 'cao'), 'Chưa đủ căn cứ');
const qd = { quy_doi_muc: { cao: 'Cao', 'trung bình': 'Trung bình' }, nguong: ng };
assert.equal(kl(tinhNghiemThu(loi(3, 0), qd), 'cao'), 'Không đạt');
assert.equal(kl(tinhNghiemThu(loi(2, 0), qd), 'cao'), 'Chưa đủ căn cứ');
assert.equal(kl(tinhNghiemThu(loi(0, 11), qd), 'trung_binh'), 'Không đạt');
assert.equal(kl(tinhNghiemThu(loi(0, 10), qd), 'trung_binh'), 'Chưa đủ căn cứ');
assert.ok(!tinhNghiemThu(loi(0, 0), qd).ds.some(x => /^(nghiem_trong|cao|trung_binh)$/.test(x.khoa) && x.kl === 'Đạt'), 'lỗi còn tồn không được ra «Đạt»');
assert.equal(tinhNghiemThu(loi(2, 0), qd).ds.find(x => x.khoa === 'cao').do_duoc.startsWith('2 '), true, '«Cần xem» không được tính là lỗi');

// hồ sơ DQTV: đủ ngưỡng XI.1, mỗi luật có căn cứ, các đầu vào hợp đồng đòi để trống có chủ ý
const hs = JSON.parse(readFileSync(join(GOC, 'du-an/dqtv/ho-so.json'), 'utf8')).nghiem_thu;
assert.deepEqual(hs.nguong, ng, 'ngưỡng XI.1 của DQTV');
for (const k of ['staging', 'uu_tien_cao', 'tong_ca', 'nghiem_trong', 'cao', 'trung_binh', 'bao_mat', 'ai', 'quy_doi_muc']) assert.ok(hs._nguon[k], 'thiếu căn cứ: ' + k);
o = tinhNghiemThu({ ten_mien: 'dqtv.linksafe.vn' }, hs);
assert.deepEqual(o.ds.map(x => x.kl), ['Chưa đủ căn cứ', 'Chưa đủ căn cứ', 'Chưa đủ căn cứ', 'Chưa đủ căn cứ', 'Chưa đủ căn cứ', 'Chưa đủ căn cứ', 'Ngoài tầm ITA', 'Không áp dụng ở mốc này']);
assert.ok(o.ds.every(x => x.can_cu), 'dòng thiếu căn cứ trong báo cáo');

console.log('đạt: nghiệm thu — sát ngưỡng hai phía (95/94%, 100%, 2/3 lỗi Cao, 10/11 Trung bình), thiếu đầu vào thì «Chưa đủ căn cứ», lỗi còn tồn không bao giờ «Đạt», hồ sơ DQTV có căn cứ từng luật');
