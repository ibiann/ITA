/* ============================================================= *
 * 0b. BỘ CHỮ — mọi chữ trên nút / câu báo mà máy kiểm nhận ra,    *
 * gom một chỗ, Việt (vi) và Anh (en).                             *
 *  vi, en : khớp ở bất kỳ đâu trong nhãn (nguyên từ)              *
 *  en_dau : chỉ khớp khi ĐỨNG ĐẦU nhãn («Run», không «Test run»)  *
 * Thêm nút mở form thì phải xem nhóm «pha», «cam_bam» trước: dự   *
 * án có hồ sơ được bấm mọi nút KHÔNG nằm trong «cam_bam».         *
 * Chữ Anh trùng âm tiết Việt thì không thêm («ban» ~ «Ban hành»).*
 * Nút đặt lại / khôi phục: thường tác động ngay, không bao giờ bấm.*
 * Căn cứ chữ Anh: ZAP (logout), locale của Ant Design, MUI X,     *
 * AG Grid, PrimeNG, react-admin, Grafana. Đo: kiem/test_bo_chu.mjs *
 * ============================================================= */
const BO_CHU = {
  // --- không được bấm ---
  dang_xuat: { vi: 'đăng xuất|thoát', en: 'log[ -]?out|log[ -]?off|sign[ -]?out|sign[ -]?off' },
  pha: { vi: 'xoá|xóa|huỷ|hủy|rút|thu hồi|giải thể|kết thúc|đóng hồ sơ',
    en: 'delete|remove|erase|destroy|purge|wipe|discard|revoke|uninstall|unlink|disconnect|de-?activate|disable|terminate|archive|cancel|reset|restore|revert|undo|leave (channel|team|group|project|workspace|organi[sz]ation)|roll ?back|overwrite',
    en_dau: 'force|drop|kill|stop|clear|empty|block|suspend|leave|unassign|unpublish|unsubscribe|detach' },
  cam_bam: { vi: 'đăng xuất|thoát|xuất(?=\\s*$)|xuất (excel|pdf|word|tệp|file|dữ liệu|danh sách|báo cáo)|tải|in|download|export|import|nhập danh sách|nhập từ|xoá|xóa|huỷ|hủy|đóng hồ sơ|khoá|mở khoá|mở bản|mở tờ|đã ký|xem|ẩn|hiện|trạng thái|diện|về danh sách|mở danh sách|kỳ trước|kỳ sau|tuần trước|tuần này|tuần sau|tháng trước|tháng sau|thu gọn|mở rộng|cột|bỏ lọc|lọc|nâng cao|báo cáo tổng hợp|bảng kê|tra cứu|làm mới|tải lại|đặt lại|khôi phục|reset',
    // chạy ngay / tiền / ra ngoài app / chỉ đổi cách xem
    en_dau: 'add (a |new )?filters?|run|execute|start|pause|resume|restart|retry|deploy|migrate|sync|upgrade|enable|lock|unlock|pay|buy|purchase|check ?out|place order|donate|star|unstar|follow|unfollow|like|mark (as|all)|add to (cart|bag|basket|favou?rites?|wish ?list|watch ?list)|print|upload|copy|share|open|view|show|hide|see|go to|back|next|previous|close|refresh|reload|expand|collapse|sort|filters?|columns?|search|more|select|deselect|learn|help|sign in|log ?in' },
  // --- mở form ---
  mo_form: { vi: 'thêm mới|thêm|tạo mới|tạo|khai báo|lập mới|lập|soạn|soạn thảo|khởi tạo|đăng ký mới|sửa|chỉnh sửa|cập nhật|xem chi tiết|chi tiết',
    en_dau: 'new|add|create|edit|rename|invite|register|set ?up|configure|details' },
  cam_mo_form: { vi: 'xoá|xóa|ký|trình ký|trình|gửi|lưu|duyệt|phê duyệt|xuất|tải về|tải xuống|in|nhập|import|export|download|đăng xuất|từ chối|trả lại|rút về|nộp|đồng ý|xác nhận|hoàn thành|kết thúc|đóng hồ sơ|khoá|mở khoá|khôi phục|đặt lại|chuyển|giao việc',
    en: 'save|submit|send|apply|confirm|approve|reject|decline|accept|sign|publish', en_dau: 'transfer|assign|move|merge|convert|complete|finish|return' },
  // form mở từ nút này sửa bản ghi ĐANG CÓ: ghi thật không bao giờ gửi (so trên chữ bỏ dấu, đầu nhãn)
  sua: { vi: 'sua|chinh sua|cap nhat|dieu chinh', en: 'edit|rename|update|modify|change|configure|manage|replace|adjust|settings?|details' },
  // link / tab hành động: không dùng làm màn
  hanh_dong: { vi: 'đăng xuất|thoát|xoá|xóa|ký|trình ký|trình|gửi|lưu|duyệt|phê duyệt|tạo|thêm|thêm mới|xuất|tải về|tải xuống|in|huỷ|hủy|từ chối|trả lại|rút về|nộp|đồng ý|xác nhận|chuyển|giao việc|cập nhật|sửa|nhập|import|export|download|đặt lại|khôi phục|khoá|mở khoá|đóng hồ sơ|kết thúc|hoàn thành',
    en: 'delete|remove|save|submit|create|add|approve|sign|reset|reject|decline|send|publish|discard|revoke|disable|destroy|purge|uninstall|deactivate|terminate|cancel|confirm' },
  // --- gửi / lưu / đóng ---
  gui: { vi: 'xác nhận|đồng ý|lưu|lưu lại|gửi|ghi|ghi nhận|trình|trình ký|duyệt|phê duyệt|ok|hoàn thành|cập nhật|tạo|thêm',
    en: 'save|submit|send|create|add|apply|confirm|update|register|finish|done|post|publish|invite' },
  gui_tren_trang: { vi: 'lưu|lưu dự thảo|lưu nháp|gửi|lập|tạo|ghi nhận|xác nhận|trình|phát động|tiếp nhận|cập nhật|hoàn tất|hoàn thành|đồng ý|mở đợt|mở hồ sơ|thêm',
    en: 'save|submit|send|create|add|apply|confirm|update|register|finish|done|post|publish|continue|ok' },
  luu: { vi: 'lưu|lưu lại|lưu thay đổi|cập nhật', en: 'save|save changes|update' },
  luu_ngoai_khung: { vi: 'lưu( lại| thay đổi)?', en: 'save( changes)?' },
  huy: { vi: 'hủy|huỷ|hủy bỏ|huỷ bỏ|đóng|quay lại|trở lại|thoát', en: 'cancel|close|back|go back|dismiss|×|✕' },
  thoi: { vi: 'huỷ|hủy|đóng|quay lại|thôi|bỏ qua', en: 'cancel|close|back|go back|dismiss|×|x' },
  // hộp «bỏ thay đổi chưa lưu?»: câu hỏi, nút bỏ hẳn, nút đồng ý chung
  hoi_bo: { vi: '(bỏ|hủy bỏ|huỷ bỏ)\\s+(các\\s+|mọi\\s+)?thay đổi|chưa (được )?lưu|không lưu|rời (khỏi )?(trang|màn)|thoát (mà )?không',
    en: "unsaved (changes|edits|work)|discard (your |all |the |these )?(unsaved )?(changes|edits)|(changes|edits)[^.?!]{0,30} (weren.?t|not|won.?t) (be |been )?saved|(changes|edits) (you made )?(will|may) be lost|lose (your |all |any )?(unsaved )?(changes|edits)|leave (this |the )?(page|site|form)|without saving" },
  nut_bo: { vi: 'rời đi|thoát|bỏ thay đổi|không lưu', en: 'discard|discard changes|leave|leave page|leave this page|don.?t save|leave without saving|exit without saving' },
  nut_dong_y: { vi: 'đồng ý|có', en: 'ok|yes|confirm' },
  // --- lọc / tìm / mở rộng ---
  mo_rong: { vi: 'xem thêm|mở rộng|hiện thêm|hiển thị thêm|thông tin thêm|xem đầy đủ|chi tiết hơn|tìm kiếm nâng cao|lọc nâng cao|nâng cao|bộ lọc nâng cao|hiện bộ lọc|mở bộ lọc|bộ lọc',
    en: 'show more|see more|view more|show details|more details|more options|advanced|advanced (search|options|settings)|show advanced( options)?|expand all' },
  loc: { vi: 'lọc|bộ lọc|lọc .{1,30}|diện|trạng thái: .{1,50}|tìm kiếm nâng cao|lọc nâng cao', en: 'filters?|filter by .{1,30}|(add|all|more|show) filters?|status: .{1,50}|advanced (search|filters?)' },
  loc_trang_thai: { vi: 'lọc|lọc trạng thái|trạng thái: .{1,50}', en: 'filters?|filter by (status|state)|(status|state): .{1,50}' },
  tat_ca: { vi: 'toàn bộ|tất cả|mọi', en: 'all|any' },
  cot_trang_thai: { vi: 'trạng thái|tình trạng|chặng|trạng thái hồ sơ', en: 'status|state|stage' },
  o_tim: { vi: 'tìm|lọc|tra cứu|họ tên|mã|số', en: 'search|find|look ?up' },
  // --- câu báo ---
  bao_trong: { vi: 'Chưa có|Không có (dữ liệu|kết quả|bản ghi|việc|hồ sơ)|Không tìm thấy|Không có .{0,20}khớp|0 kết quả',
    en: "\\bno (data|results?|rows?|records?|items?|entries|matches|matching|options?|content)\\b|\\bno [^.\\n]{1,60} (found|available|yet|configured|match|matched|to (show|display))\\b|\\bnothing (found|here|matche?s?|to (show|display|see))\\b|\\bnothing [^.\\n]{0,40}\\byet\\b|\\bthere (are|is) (currently )?no\\b|\\b0 (results|records|items|rows|matches)\\b|\\bhaven.?t [a-z]{3,12} any\\b" },
  bao_loi: { vi: 'lỗi|không (thể )?(tải|kết nối|lấy|truy cập)|thất bại|thử lại|mất kết nối|ngoại tuyến|gián đoạn',
    en: "error|failed|try again|retry|offline|network|unable|went wrong|(couldn.?t|could not|can.?t|cannot) (be )?(load|fetch|get|retrieve|connect|reach)|unavailable|timed out" },
  doi_nhap: { vi: 'thiếu|bắt buộc|chọn|nhập|không hợp lệ|không tìm thấy|kiểm lại|sai định dạng', en: "required|missing|invalid|not valid|must (be|have|contain)|please (enter|select|choose|provide|fill)|can(no|')t be (empty|blank)" },
};
const caHai = k => BO_CHU[k].vi + (BO_CHU[k].en ? '|' + BO_CHU[k].en : '');
const chuCo = k => new RegExp(caHai(k), 'i');                    // có ở bất kỳ đâu
const chuDung = k => new RegExp('^(' + caHai(k) + ')$', 'i');    // cả nhãn đúng bằng
// nguyên từ ở giữa nhãn; en_dau chỉ xét đầu nhãn (bỏ qua ký hiệu đứng trước: «+ New», «✎ Edit»)
const chuNguyenTu = (...ks) => {
  const giua = ks.flatMap(k => [BO_CHU[k].vi, BO_CHU[k].en]).filter(Boolean).join('|'), dau = ks.map(k => BO_CHU[k].en_dau).filter(Boolean).join('|');
  return new RegExp('(?<![\\p{L}\\d])(' + giua + ')(?![\\p{L}\\d])' + (dau ? '|^[^\\p{L}\\d]*(' + dau + ')(?![\\p{L}\\d])' : ''), 'iu');
};
// nhóm «pha» chỉ lấy chữ Anh: bộ cấm bấm tiếng Việt đã có xoá / huỷ; «kết thúc», «rút», «thu hồi» là bước nghiệp vụ, vẫn mở để đọc form
const PHA_EN = { vi: '', en: BO_CHU.pha.en, en_dau: BO_CHU.pha.en_dau }; BO_CHU.pha_en = PHA_EN;
const RE_CAM_BAM = chuNguyenTu('cam_bam', 'dang_xuat', 'pha_en'), RE_MO_FORM = chuNguyenTu('mo_form'), RE_CAM_MO_FORM = chuNguyenTu('cam_mo_form', 'pha_en');
// chữ Việt giữ cách so cũ (không cần nguyên từ), chữ Anh phải nguyên từ
const RE_PHA = new RegExp('(' + BO_CHU.pha.vi + ')|' + chuNguyenTu('pha_en').source, 'iu');
const RE_SUA = new RegExp('^[^a-z0-9]*(' + caHai('sua') + ')( |$)', 'i');   // so với norm(nhãn)
const RE_MO_FORM_CHI_VIET = '(?<![\\p{L}\\d])(' + BO_CHU.mo_form.vi + ')(?![\\p{L}\\d])';   // mặc định trước 1.10.14, để nhận ra cấu hình đã lưu từ bản cũ
// hộp «bỏ thay đổi chưa lưu?»: nút bấm được mà KHÔNG lưu. «Yes» / «OK» chỉ dùng khi câu hỏi không phải «lưu không?»
const RE_HOI_LUU = /\b(want|like|wish) to save\b|\bsave (them|it|your changes|the changes|these changes|changes)( now| first| before[^?]*)?\?/i;
function nutBoThayDoi(cacNut, cauHoi, chu) {
  const bo = chuDung('nut_bo'), dongY = chuDung('nut_dong_y');
  return cacNut.find(b => bo.test(chu(b))) || (RE_HOI_LUU.test(cauHoi) ? null : cacNut.find(b => dongY.test(chu(b)))) || null;
}
