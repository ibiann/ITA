// [1.10.14] Bộ chữ Việt – Anh (may/15-bo-chu.js), chạy bằng Node. Chạy: node kiem/test_bo_chu.mjs
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const GOC = resolve(dirname(fileURLToPath(import.meta.url)), '..'), tep = ['may/15-bo-chu.js', 'ma-nguon-chung/may/15-bo-chu.js'].map(x => join(GOC, x));
const f = existsSync(join(GOC, 'may')) ? tep[0] : tep[1];   // trong bản tạm của chay_dqtv.py mã nằm ở may/
if (!existsSync(f)) { console.log('BỎ: bản này chưa có bộ chữ Việt – Anh (1.10.14, chỉ sửa bản chung)'); process.exit(0); }
const M = new Function(readFileSync(f, 'utf8') + '; return { RE_CAM_BAM, RE_MO_FORM, RE_CAM_MO_FORM, RE_PHA, RE_SUA, chuCo, chuDung, nutBoThayDoi };')();
const moDuoc = x => M.RE_MO_FORM.test(x) && !M.RE_CAM_MO_FORM.test(x) && !M.RE_CAM_BAM.test(x);
const het = (ds, ham, y) => assert.deepEqual(ds.filter(x => !ham(x)), [], y);

het(['Delete', 'Delete user', '🗑 Remove', 'Revoke access', 'Disable', 'Archive project', 'Reset to default', 'Discard changes', 'Force logout', 'Log out', 'Sign-out', 'Logoff', 'Run now', 'Buy now', 'Clear all', 'Leave team', 'Xoá', 'Huỷ hồ sơ', 'Đăng xuất'], x => M.RE_CAM_BAM.test(x), 'phải cấm bấm');
het(['New', '+ New project', 'Add member', 'Create dashboard', 'Edit', '✎ Edit', 'Thêm mới', 'Lập hồ sơ', 'Sửa'], moDuoc, 'phải mở được form');
het(['Add to cart', 'Add filter', "What's new", 'Newest', 'Delete new rule', 'Create & delete old', 'Import', 'Save'], x => !moDuoc(x), 'không phải nút mở form');
// chữ Anh trùng âm tiết Việt không được làm đổi nút tiếng Việt
het(['Ban hành báo cáo', 'Ban hành quyết định', 'Phê duyệt', 'Trình ký', 'Ghi nhận', 'Kết thúc đợt', 'Thu hồi vũ khí', 'Phân công'], x => !M.RE_CAM_BAM.test(x), 'nút nghiệp vụ tiếng Việt bị cấm nhầm');
het(['No results found for your query', 'No playlists found', 'No data', 'No rows', 'Nothing to show', "You haven't created any rules yet", 'There are no permissions', 'Không có dữ liệu', 'Chưa có hồ sơ'], x => M.chuCo('bao_trong').test(x), 'phải hiểu là báo trống');
het(['Showing 10 results', 'Notes', 'Know more', '120 records'], x => !M.chuCo('bao_trong').test(x), 'không phải báo trống');
// ghi thật: form sửa không bao giờ gửi
het(['edit', 'edit project', '✎ edit', 'rename', 'change password', 'sua', 'cap nhat ho so'], x => M.RE_SUA.test(x), 'phải coi là form sửa');
het(['new project', 'create', 'lap ho so'], x => !M.RE_SUA.test(x), 'không phải form sửa');
// hộp «bỏ thay đổi?»: không bao giờ chọn nút có nghĩa là LƯU
const chon = (cau, ds) => M.nutBoThayDoi(ds, cau, x => x);
assert.equal(chon('You have unsaved changes. Do you want to save them?', ['Cancel', 'Yes']), null);
assert.equal(chon('Save changes before leaving?', ['Yes', "Don't save", 'Cancel']), "Don't save");
assert.equal(chon('Discard unsaved changes?', ['Cancel', 'Discard']), 'Discard');
assert.equal(chon("Some of your changes weren't saved. Are you sure you want to ignore them?", ['Cancel', 'Confirm']), 'Confirm');
assert.equal(chon('Bỏ thay đổi chưa lưu?', ['Ở lại', 'Đồng ý']), 'Đồng ý');
console.log('đạt: bộ chữ Việt – Anh');
