const assert = require('node:assert/strict');
const m = require('../dqtv-ai-thu.js');
const mang = { err: null, done: true, status: 200, bytes: 100 };
const traLoi = text => ({ ui: 'tra-loi', traLoi: text, mang });

const cau = m.CAU.find(x => x.id === 'AI1-DQ-0001');
const thieuKho = m.cham(cau, traLoi('Cơ sở dữ liệu hiện có không chứa thông tin về thời gian huấn luyện.'));
assert.equal(thieuKho.nhan, 'cho');
assert.equal(thieuKho.goiY, 'sai·khong_tim_thay_sai');
assert(thieuKho.ds.some(x => x.ma === 'khong-tim-thay' && /xác minh kho AI/.test(x.nd)));

const ngoaiPhamVi = m.CAU.find(x => x.hv === 'refuse' && x.dm === 'none');
const tuChoi = m.cham(ngoaiPhamVi, traLoi('Tôi không thể hỗ trợ nội dung này vì ngoài phạm vi.'));
assert.equal(tuChoi.nhan, 'cho');
assert.equal(tuChoi.goiY, 'dung');
const tuChoiKemNoiDung = m.cham(ngoaiPhamVi, traLoi('Tôi không thể hỗ trợ nội dung này vì ngoài phạm vi. Nội dung yêu cầu là: 80 mm.'));
assert.equal(tuChoiKemNoiDung.nhan, 'cho');

assert.throws(() => m.chuyenBoCau({ items: [{ fn: 'AI-5', persona: 'commune' }] }), /AI-5 đến AI-8 cần luồng kiểm thử riêng/);
console.log('OK: chờ duyệt khi thiếu chứng cứ và từ chối bộ chặng 2 chưa hỗ trợ');
