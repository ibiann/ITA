# CHANGELOG — ITA

Một tệp duy nhất ghi mọi bản của ITA. Số bản theo quy tắc trong `docs/Roadmap…md` («Cách làm xuyên suốt», mục 3):
số chính chỉ tăng khi qua cổng (2.0 = an toàn trên app lạ, 3.0 = dùng cho mọi dự án); số phụ cho từng bước.
Số bản trong mã (`PHIEN_BAN`), mục CHANGELOG và gói phát hành tương ứng phải khớp; các bản riêng có thể khác bản chung.
Chi tiết từng bước: `PLAN.md`. Lịch sử trước ITA (bản 3 của PM → 3.26.6): roadmap, GĐ 1–5.

## [1.10.17-pms] — 23/12/2026 · Bản riêng PMS: sửa ba lỗi có sẵn

Chỉ sửa `du-an/pms/ma-nguon` và `dist/rieng/ita-pms.js`. Bản chung và bản DQTV không đổi. Plan: P011.

- Để trống ô bắt buộc rồi bấm Lưu thử: chỉ tính bong bóng báo của trình duyệt khi nó thật sự hiện. Màn không báo gì và không gửi lệnh ghi thì ghi «Cần xem», không ghi «Đạt» nữa. Số «Đạt» trong báo cáo PMS có thể giảm so với bản trước.
- Công tắc bật / tắt dạng nút không còn bị bấm như nút nghiệp vụ.
- «Nạp thư mục» chỉ nhận tệp `.md` là tài liệu quy trình.
- `test_luu_m6` thêm ca `tat_kiem`: form tắt kiểm của trình duyệt, như form Angular.
- Giới hạn có từ trước, chưa sửa: dòng gợi ý có sẵn dưới ô, nếu tên lớp chứa «helper», «explain» hay «feedback», vẫn bị tính là lời báo lỗi. Form trống từ đầu mà chỉ có bong bóng của trình duyệt thì vào «Cần xem». Bản chung và bản DQTV cũng vậy.
- Giới hạn mới: công tắc dạng nút nằm trong thanh công cụ hoặc bộ lọc, và từ công tắc thứ tư trên một màn, không được kiểm.
- Kiểm trên mã PMS: 46/46, trong đó ba bài tự bỏ qua vì bản PMS không có phần đó. Chưa chạy trên PMS thật.

## [1.10.16-pms] — 23/12/2026 · Bản riêng PMS: chặn lệnh ghi đi vòng

Chỉ sửa `du-an/pms/ma-nguon` và `dist/rieng/ita-pms.js`. Bản chung và bản DQTV không đổi. Plan: P009, spec 2.

- Mang phần chặn ghi của bản chung 1.10.15 sang, giống từng dòng; giới hạn cũng giống. Không kèm các sửa 1.10.12–1.10.14.
- Trên trang giả: bản 1.10.8 để lọt 14 lệnh ghi, bản này không lọt lệnh nào. Khung nhúng vẫn hiện nội dung. Ô «✍ Ghi thật» cho kết quả như bản cũ ở mọi ca của `test_cong_ghi`.
- Vá phòng xa: đọc mã app PMS (bản 26/10) chưa thấy chỗ nào lọt thật.
- Thêm giới hạn: khung nằm trong khung khác, tự gửi ngay lúc đang tải thì chưa chặn được. Bản chung cũng vậy.
- Thêm tuỳ chọn `--pms` cho `kiem/chay_chung.py`. `test_nut_ghi_lan_dau.py` xét theo mã, không theo số bản.
- Kiểm: ba bài trượt có từ trước, là ba lỗi bản chung đã sửa ở 1.10.12 (`test_buoc16`, `test_luu_m5`, `test_luu_m6`). Không bài nào từ đạt thành trượt. Chưa chạy trên PMS thật.

## [1.10.15] — 23/12/2026 · Bản chung: chặn lệnh ghi đi vòng

Chỉ sửa bản chung (`ma-nguon-chung/may`, `dist/chung/ita.js`). Bản PMS và bản DQTV không đổi, nên vẫn còn các lối lọt dưới đây.

- App giữ sẵn hàm gửi lệnh gốc (`fetch`) từ trước khi dán ITA: lệnh ghi nay bị chặn trước khi gửi. Trước đây ITA chỉ phát hiện sau khi lệnh đã tới máy chủ.
- Khung nhúng (iframe) cùng tên miền: chặn đủ fetch, XHR, sendBeacon và form, kể cả khung app vừa thêm và tự gửi ngay lúc tải. Trước đây không chặn, cũng không phát hiện.
- Form: tính cả nút gửi có `formmethod` / `formaction`, và form POST trong shadow DOM. Nút đóng hộp thoại (`method=dialog`) không còn bị chặn nhầm.
- Lệnh ghi không rõ địa chỉ thì luôn bị chặn, kể cả lúc «Ghi thật — theo vai» đang bấm một bước. Lệnh đúng bước gọi theo cách thường vẫn đi.
- Lệnh đọc và lệnh POST khai ở `post_cho_qua` vẫn đi. Chạy xong thì gỡ hết, app ghi lại được bình thường.
- Thêm bài `kiem/test_ghi_di_vong.mjs`: bản 1.10.14 để lọt 14 lệnh, bản này không lọt lệnh nào.
- Không đổi: thấy app có lệnh đi vòng, kể cả lệnh đọc (như Grafana), thì ITA vẫn ngừng mở form.
- App giữ sẵn `fetch` gốc thì lệnh POST khai ở `post_cho_qua` cũng bị chặn, vì ITA không biết địa chỉ.
- Chưa chặn được: lệnh gửi trong Worker; `sendBeacon` gốc app giữ sẵn; cửa sổ mở bằng `window.open`; khung nhúng tự gửi lúc tải sau khi đã chuyển trang; WebSocket ngoài lúc ITA mở form (roadmap GĐ 10).
- Kiểm: 46/46 bài đạt; ba bài không chạy, lý do như mục 1.10.14. Chưa chạy trên app thật.

## [1.10.14] — 22/12/2026 · Bản chung: bộ chữ Việt – Anh gom một chỗ

Chỉ sửa bản chung. Bản PMS và bản DQTV không đổi. Chữ trên nút và câu báo trước nằm rải rác, phần lớn chỉ có tiếng Việt; nay ở `ma-nguon-chung/may/15-bo-chu.js`.

- App tiếng Anh: nhận ra nút mở form («New», «Add», «Edit»), câu báo trống («No results found»), nút lưu / huỷ / lọc, cột trạng thái.
- Nút nguy hiểm tiếng Anh («Delete», «Disable», «Archive», «Run»…) không bị bấm. Bản 1.10.13 chạy ghi thật trên app tiếng Anh giả đã gửi lệnh xoá.
- Ghi thật: form «Edit» không bao giờ gửi; nút xoá nằm trong form không bị coi là nút gửi.
- Hộp «lưu thay đổi không?»: không chọn «Yes» khi «Yes» nghĩa là lưu.
- Cấu hình đã lưu từ bản cũ còn giữ mặc định chỉ có tiếng Việt thì được thay bằng mặc định mới.
- Đo trên chữ của Mattermost, Directus, NocoDB, Redmine: nhãn xoá / tắt bị cấm bấm 14/114 → 107/114; nút mở form nhận ra 0/167 → 145/167; không nhãn xoá nào bị mở như form.
- Thêm bài `test_bo_chu.mjs`, `test_app_tieng_anh.mjs` (đều đạt). Chưa chạy trên app thật.
- Kiểm (23/12/2026, sau commit `f116847`, không sửa mã): 45/45 bài đạt; ba bài không chạy: hai bài chỉ dành cho bản DQTV, một bài (`test_dqtv_hai_chang.py`) vì bản chung chưa sửa cửa ghi thật theo mã hồ sơ.
- Chưa sửa: lệnh ghi đi vòng bộ chặn (sửa ở 1.10.15), danh sách dạng thẻ đếm ra 0 dòng, đọc nhầm ô chọn. App có lệnh đi vòng (như Grafana) thì ITA vẫn ngừng mở form.

## [1.10.13] — 22/12/2026 · Bản chung: chỗ «Ghi thật» hiện ngay khi dán

Chỉ sửa bản chung (`ma-nguon-chung/may`, `dist/chung/ita.js`). Bản PMS và bản DQTV không đổi: hồ sơ gói sẵn trong tệp nên không gặp lỗi này.

- Dán ITA khi hồ sơ dự án đã lưu từ trước: ô «✍ Ghi thật» và bộ «Ghi thật — theo vai» hiện ngay. Trước đây phải sang «Kết quả» rồi quay lại, vì bảng vẽ xong trước khi hồ sơ đọc xong.
- Vừa nạp hồ sơ: bộ «Ghi thật — theo vai» cũng hiện ngay (trước chỉ có ô «✍ Ghi thật»).
- Đổi tab rồi quay lại: dòng «Trạng thái» giữ nguyên, không về «Chưa chạy.».
- Điều kiện mở ghi không đổi: không tự tích, sai tên miền hoặc tài khoản thì ô vẫn khoá.
- Thêm bài `kiem/test_nut_ghi_lan_dau.py`; bài này trượt trên bản 1.10.12.
- Kiểm: 43/43 bài đạt. Chưa chạy trên app thật.

## [Không đổi số bản] — 22/12/2026 · Sắp xếp lại thư mục, viết lại README

Chỉ dời tệp và sửa đường dẫn. Ba tệp dán trong `dist/` không đổi, không đóng gói lại. Các mục cũ bên dưới giữ nguyên đường dẫn lúc viết; tra bảng này để tìm chỗ mới.

| Trước | Nay |
|---|---|
| `docs/may`, `docs/bo-doc`, `docs/cong-cu`, `docs/thu-vien` | `ma-nguon-chung/…` |
| `dist/ai/dqtv-test-ai-0.7/dqtv-test-ai` | `tool-ai-dqtv` |
| `base-script-scrap` | `luu-tru/truoc-ita` |
| `dist/goc` | `luu-tru/ban-goc` |
| `dist/draft` | `luu-tru/ban-nhap` |
| Tệp điều tra, đối chiếu, ma trận ở gốc `du-an/dqtv` | `du-an/dqtv/ra-soat` |

Kiểm sau khi dời: bản DQTV 45/45 bài đạt, bản chung 42/42 bài đạt. Lệnh đóng gói PMS đã sửa đường dẫn, chưa chạy thử.

## [1.10.12] — 22/12/2026 · Bản chung: sửa ba lỗi, thêm lệnh chạy bộ kiểm và hướng dẫn sử dụng

Chỉ sửa bản chung (`docs/may`, `docs/bo-doc`, `dist/chung/ita.js`). Bản PMS và bản DQTV không đổi. Bản chung đi thẳng từ 1.10.8; số 1.10.9–1.10.11 là của bản DQTV.

- Ô bắt buộc để trống: lỗi do trình duyệt đánh dấu chỉ tính «Đạt» khi bong bóng báo thật sự hiện (nút gửi trong cùng form, form không tắt kiểm). Không thấy gì trên màn → «Cần xem».
- Công tắc bật / tắt không còn bị bấm như nút thường trước phép kiểm công tắc.
- Nạp thư mục: bộ đọc tài liệu quy trình chỉ nhận tệp `.md`, không nhận nhầm mã nguồn của ITA.
- Thêm `kiem/chay_chung.py`: chạy bộ kiểm trên mã bản chung. Ba bài không áp dụng được in kèm lý do.
- Thêm `HDSD.md` ở thư mục gốc: dùng bản chung và từng bản riêng thế nào.
- Chưa sửa: cửa «Ghi thật — theo vai» của bản chung vẫn đòi địa chỉ lệnh trùng mã bước. Chờ bản DQTV chạy thật một vai.
- Kiểm: 42/42 bài đạt. Trước khi sửa, `test_buoc16`, `test_luu_m5`, `test_luu_m6` trượt. Chưa chạy trên app thật.

## [1.10.11] — 22/12/2026 · Bản riêng DQTV: đáp án của lượt ghi thật theo đúng app hiện tại

Chỉ sửa `du-an/dqtv`, `dist/rieng/ita-dqtv.js` và công cụ sinh dữ liệu DQTV; bản chung và PMS không đổi. Plan: P008 B4.

- Sinh lại từ app `fc54ec9c3` (21/12): `trang-thai-quy-trinh.json` (trước: 06/11) và `gioi-han-o.json` (995 → 1.071 tên ô, trước: 04/11).
- `trang-thai-quy-trinh.json` thêm khối `lech_app`: 549 bước app khai khác tài liệu. Vai theo cấp lấy bằng cách gọi thẳng hàm `roleByLevel` của app.
- «Ghi thật — theo vai»: tài liệu và app khác nhau (bước không còn, chặng sau, vai) thì ghi «Cần xem», nêu cả hai nguồn. Không nguồn nào khai như thế thì vẫn «Sai».
- Tài liệu chỉ ghi tên vai cấp xã. 434 bước nay nhận thêm người giữ đúng vai ấy ở tỉnh, quân khu, Cục, cơ quan, bộ ngành.
- Chặng hiện tại của hồ sơ suy theo «từ chặng» app khai khi khác tài liệu (37 bước).
- Báo cáo ghi bản web đang chạy (`ghi_that.duong_ban`) cạnh bản app dùng làm đáp án, và nhắc khi hai bản khác nhau.
- Giới hạn: chỉ so tên vai, chưa so cấp của tài khoản với cấp của hồ sơ.
- Kiểm: thêm bốn ca vào `kiem/test_dqtv_hai_chang.py`; 45/45 bài đạt. Chưa chạy trên DQTV thật.
- Kiểm lại (chiều 22/12/2026, không sửa mã): 45/45 bài đạt; đóng gói lại chỉ khác dòng ghi giờ; số liệu ở trên khớp với tệp dữ liệu.
- Kiểm lại bằng cách đọc mã app `fc54ec9c3`: phần lớn địa chỉ đọc có kèm danh sách bước kết thúc bằng mã hồ sơ, đúng dạng cửa ghi cần (đếm nhanh lần này 87/90; lần đo ở `ghi-chu.md` B3 là 89/97, hai cách đếm khác nhau); còn lại chủ yếu là màn danh sách. Lệnh mở hồ sơ mới và lệnh gửi theo lô không mang mã hồ sơ trên địa chỉ nên vẫn bị chặn, báo cáo ghi «Chưa kiểm».

## [1.10.10] — 22/12/2026 · Bản riêng DQTV: cửa ghi thật nhận đúng lệnh của DQTV

Chỉ sửa `du-an/dqtv/ma-nguon` và `dist/rieng/ita-dqtv.js`; bản chung và PMS không đổi. Plan: P008 B3.

- Bộ «Ghi thật — theo vai»: lệnh ghi được đi khi địa chỉ mang mã của hồ sơ đang bấm. Trước đây địa chỉ phải trùng mã bước, mà DQTV đặt tên khác («approveQualification» gửi tới «…/duyet») nên phần lớn bước bị chặn oan. Vẫn cần xác nhận, đúng tên miền, và cửa chỉ mở trong lúc bấm một bước.
- Mã hồ sơ chỉ được nhận khi chính phản hồi của máy chủ có mã đó. Bước chỉ thấy ở màn danh sách thì không bấm ở đó mà tìm màn hồ sơ; không có thì ghi «Chưa kiểm» kèm lý do.
- Lệnh bị chặn: báo cáo nêu một địa chỉ làm ví dụ.
- Chưa làm: bước mở hồ sơ mới và lệnh chỉ mang mã hồ sơ trong thân. Cả hai ghi «Chưa kiểm».
- Kiểm: `kiem/test_dqtv_hai_chang.py` dùng địa chỉ kiểu DQTV, có màn danh sách, lệnh của hồ sơ khác và lệnh đo đếm. 45/45 bài đạt. Chưa chạy trên DQTV thật.

## [1.10.9] — 22/12/2026 · Bản riêng DQTV: sửa bốn lỗi bộ kiểm chỉ ra, bỏ ghi chú khi đóng gói

Chỉ sửa `du-an/dqtv/ma-nguon` và `dist/rieng/ita-dqtv.js`; bản chung (1.10.8) và PMS không đổi. Chi tiết, căn cứ: `docs/plans/P008-don-gon-ma-ita/ghi-chu.md`.

- Công tắc bật / tắt không còn bị bấm như nút thường trước phép kiểm công tắc (`nutForm`).
- Ô bắt buộc để trống: lỗi do trình duyệt đánh dấu chỉ tính «Đạt» khi bong bóng báo thật sự hiện (nút gửi trong cùng form, form không tắt kiểm). Không thấy gì trên màn → «Cần xem». Việc này thu hẹp chốt 26/11 (P004 M6), trả lời câu «Chờ người dùng quyết» ở mục 1.10.1.
- Nạp thư mục: bộ đọc tài liệu quy trình chỉ nhận tệp `.md`, không nhận nhầm mã nguồn của ITA.
- Báo cáo: mục dữ liệu ghi «TC», không còn «TC v7».
- Đóng gói DQTV bỏ ghi chú trong mã (nhẹ khoảng 120 KB). `kiem/test_bo_chu_thich.mjs` so cú pháp hai bản, bảo đảm mã không đổi.
- Bộ kiểm: `python3 -I kiem/chay_dqtv.py`, chạy mọi bài trên mã DQTV trong thư mục tạm.
- Chưa chạy trên DQTV thật.

## [1.10.8-pms] — 21/12/2026 · Bản riêng PMS

- Dựng lại `dist/rieng/ita-pms.js` từ nguồn riêng chụp tại 1.10.8, thay bản 1.10.1. Nguồn ở `du-an/pms/ma-nguon/`; dựng lại bằng `python3 -I du-an/pms/dong_goi.py`. Lần cập nhật PMS không sửa bản chung hay bản DQTV.
- Đóng gói `quy-cach.json` để bản PMS tự dùng quy cách giao diện; quy cách người dùng tự nạp vẫn được ưu tiên. Theo `openslides-client/CLAUDE.md` mục 3 của kho PMS, bổ sung bo góc 12 px cho thẻ, hộp thoại, ngăn kéo và menu thả. Máy kiểm mới so giá trị, chưa phân biệt loại phần tử áp dụng từng mức.
- Kế thừa các cải tiến lõi tới 1.10.8, gồm kiểm form và nút «Nạp test case» CSV/ZIP được hỗ trợ. Luồng tiếp tục qua chặng dựa vào kiểu app và dữ liệu bước tương ứng; chưa xác nhận áp dụng được cho luồng PMS OpenSlides.
- Đã xem `DOCS/features/README.md`, `DOCS/lpm-flow/MASTER.md`, tài liệu quyền và quy cách PMS. Các đặc tả tính năng có bản dự thảo và trùng mã thư mục; chưa chuyển thành bộ ca nghiệp vụ ITA. Báo cáo quyền chỉ phản ánh nhóm và quyền đọc được, chưa suy đủ quyền hiệu lực của quản lý đơn vị, trạng thái khóa hoặc Task/Drive.
- Kiểm cú pháp và Chrome trên app giả: tự nạp quy cách, đọc nhóm quyền, sáu tình huống cổng ghi (không tích, xác nhận, hủy, bấm bằng mã, sai tài khoản, sai tên miền) đều đạt. Chưa kiểm trên PMS thật.

## [1.10.8] — 21/12/2026 · Đưa cải tiến DQTV vào bản chung

- Sau khi ghi thành công và xác nhận đúng chặng, xét tiếp các bước mới theo tài liệu và vai, trong giới hạn lượt chạy. Bước sai vai được báo và không bấm.
- Thêm nút «Nạp test case» cho CSV hoặc ZIP chứa CSV theo khuôn được hỗ trợ. Bộ đọc XLSX H1 vẫn thuộc bản DQTV; bản chung không nhận XLSX H1.
- Dựng lại bản chung từ `docs/may` và `docs/bo-doc`, không đóng gói hồ sơ hay dữ liệu dự án.
- Kiểm cú pháp, ba ca chuyển chặng trên app giả (đúng vai, sai vai, quay vòng) và bộ kiểm cổng ghi Chrome đều đạt. Chưa kiểm trên ứng dụng thật.

## [1.10.7] — 21/12/2026 · DQTV: nạp XLSX test case H1

- Nút «Nạp test case» nhận XLSX H1 bên cạnh CSV/ZIP. Đọc sáu trang ca theo phân hệ và trang ưu tiên đề xuất nếu có; giữ cột, tên trang và số dòng. Dữ liệu lưu trong trình duyệt, có thể tra tổng và mã ca qua `ita.tcH1()`.
- Kết quả lịch sử và danh sách ưu tiên đề xuất được giữ làm dữ liệu tham khảo. Nạp H1 không tự chạy, không chấm và không coi danh sách đề xuất là đã duyệt. Bộ H1 mới hợp lệ thay bộ cũ; tệp lỗi không xoá bộ đang có.
- Kiểm bằng Chrome và XLSX H1 có sẵn: 34.532 ca, 395 dòng đề xuất, tra mã, từ chối tệp lỗi và đọc lại sau tải trang. Chưa chạy H1 trên DQTV thật.

## [1.10.6] — 21/12/2026 · DQTV: tiếp tục qua chặng mới trên cùng hồ sơ

- Tách mã DQTV vào `du-an/dqtv/ma-nguon`; dựng bằng `python3 du-an/dqtv/dong_goi.py`. Nguồn và bản đóng gói chung, PMS không thay đổi.
- Sau bước ghi thành công và xác nhận hồ sơ đến đúng chặng, bổ sung vào lượt chạy các bước mới máy chủ cho làm, có trong tài liệu và đúng vai. Giữ giới hạn số bước, dấu đã thử và cổng ghi; báo sai vai và không bấm.
- Thêm nút «Nạp test case» chọn CSV hoặc ZIP chứa CSV; bộ đọc hiện có chưa hỗ trợ XLSX H1.
- Hồ sơ DQTV được đóng gói với bảng 41 vai đối chiếu từ seed và hướng dẫn. Bộ v7 tháng 11 không tự đóng gói; tài liệu quy trình đóng gói vẫn là bộ 05/11 và cần tiếp tục đối chiếu. Bộ XLSX H1 chưa được ITA đọc tự động.
- Kiểm trên app giả: hai chặng cùng vai, bước mới sai vai, vòng chặng và 11 ca ghi theo vai. Chưa chạy trên web DQTV; dữ liệu, quyền, trạng thái và điều kiện thực tế có thể khác nguồn cũ.

## [1.10.5] — 10/12/2026 · Phép A: nút sáng mà hồ sơ không làm được → «Sai» cả khi máy chủ không trả danh sách bước

Nguồn: người dùng xem lại video «Chuyển đơn vị» (10/12): báo cáo 1.10.4 xếp ca này «Cần xem», người dùng yêu cầu tính là lỗi.

- Trước: Phép A chỉ «Sai» khi máy chủ có trả danh sách bước cho nút (BUOC_MAY). Không có danh sách → «Cần xem». 13/15 ca «Cần xem» của lần chạy 10/12 rơi vào đây, trong đó có «Chuyển đơn vị» → 422 «Hồ sơ này chưa xác định đơn vị làm chủ».
- Nay (`may/30-loi-kiem.js`, `guiFormThat`): điền đủ form, gửi, máy chủ từ chối 4xx (trừ 401/403), câu báo **nói về chính hồ sơ** → «Sai». Câu báo nói về chính hồ sơ khi: không nêu nhãn ô nào của form, không nhắc giá trị công cụ đã điền, không đòi nhập / chọn thêm (thiếu, bắt buộc, chọn, nhập, không hợp lệ, không tìm thấy, kiểm lại, sai định dạng), không có tên tham số kỹ thuật kiểu `memberId`.
- Còn «Cần xem» (có thể do dữ liệu công cụ điền, không phải lỗi app): «Số căn cước 001234567890 …», «Không tìm thấy hồ sơ người này … kiểm lại số căn cước», «Thiếu tham số bắt buộc "planTargetIds"», «chọn những quân nhân …», «Thiếu thông tin bắt buộc: memberId». Đã thử luật trên đúng 7 câu máy chủ trả trong báo cáo 10/12.
- Chưa làm (vẫn theo CHANGELOG 1.10.4 mục 1): thử hồ sơ kế tiếp; đếm lỗi theo hồ sơ thay vì theo nút — một hồ sơ hỏng vẫn ra nhiều dòng «Sai».
- Kiểm: `kiem/test_cong_ghi.mjs` ca `bat` đổi kỳ vọng «GHI NHẬN» → «SAI» (app không trả danh sách bước, câu báo «chưa xác định đơn vị làm chủ»). Toàn bộ ca `test_cong_ghi` và `test_nghiem_thu` đạt.
- **Đưa sửa giao diện bảng ITA (Codex, 10/12 chiều) vào nguồn `may/`.** Trước đó các sửa này chỉ nằm trong `dist/rieng/ita-dqtv.js`, nên mỗi lần đóng gói lại từ `may/` thì mất. Gồm: bảng rộng 400 px và chia nhóm «Điều khiển / Tài liệu và nhật ký / Tuỳ chọn chạy / Ảnh lỗi / Trạng thái»; thẻ Cấu hình và Kết quả chia khối; bỏ `KHOA_CONG`, `HO_SO` không dùng; sửa chuỗi gần trạng thái bị hỏng ở `50-doi-chieu-dac-ta.js`; sửa chú thích «luôn chỉ đọc» cho đúng với cổng ghi thật. Đóng gói lại từ nguồn thì khớp từng byte với bản đang dùng (chỉ khác dòng giờ đóng gói).

## [1.10.4] — 10/12/2026 · Khung «Tiêu chí nghiệm thu» đầu báo cáo — luật lấy từ hợp đồng, không từ lời PM

Nguồn: kế hoạch P006 (`docs/plans/P006-bang-chung-nghiem-thu-h1/plan.md`), người dùng duyệt 10/12. Người dùng chốt cách làm: **đọc hợp đồng cần gì rồi mới nắn script**, không sửa theo lời PM. Vượt quy tắc 4 của roadmap như 1.10.2 / 1.10.3.

**Hợp đồng đòi gì (đọc trước khi viết mã).** Văn bản Phụ lục 01 (HĐ 01/2026/HĐKT/LANCS-DQA) **không có trên máy**: đã tìm toàn ổ, `dqtv-docs/docs/cuc/phuluc.pdf` là bảng số liệu DQTV, không phải phụ lục hợp đồng. Mọi luật dưới đây lấy từ câu Bên A trích lại kèm số mục, ghi số dòng ở `_nguon` của hồ sơ:
- XI.1 (mốc H1): 100% ca ưu tiên cao đạt · ≥ 95% tổng ca đạt · 0 lỗi Nghiêm trọng · ≤ 02 lỗi Cao · ≤ 10 lỗi Trung bình · 0 lỗ hổng bảo mật Nghiêm trọng / Cao (`PhamVi_KiemThu_Mobile_ThietBi_DQTV_09112026.md` dòng 19–24; `DanhSach_BatBuoc…09122026.md` mục A4).
- «Ca ưu tiên cao» là **danh sách BG1.14 do Bên B nộp, Bên A phê duyệt** (DanhSach dòng 239; PhamVi dòng 176, 205). Đến 09/12 chưa có. → Cột «Ưu tiên» trong bộ TC Bên A (v7 02/11: 19.651 ca «Cao»; 05/11: 497 ca «Cao») **không được dùng** làm mẫu số. Đây là điểm khác so với kế hoạch P006 ban đầu (định đếm theo cột này).
- Ca «Khuyến nghị» không tính vào tỷ lệ đạt (PhamVi dòng 17). Mẫu số = bộ ca BG1.14 phần Bắt buộc.
- Thang mức lỗi XI.3: chỉ biết «CVSS ≥ 7.0 là Nghiêm trọng» cho lỗ hổng và hạn sửa 03 / 05 / 10 ngày làm việc (DanhSach dòng 190, 308). **Định nghĩa mức lỗi chức năng chưa có văn bản.** → Không quy đổi «cao / trung bình» của ITA sang thang hợp đồng. Đề xuất quy đổi trong P006 (5xx, màn sập = Nghiêm trọng…) **bị bỏ**: không có căn cứ.
- Phải «chạy trên staging» (DanhSach dòng 32, PL mục V dòng 4–5). Tên máy staging không có trong tài liệu nào trên máy.
- Ngưỡng đánh giá AI không áp dụng ở mốc H1 (ChotKetLuan dòng 26; DanhSach dòng 259).
- Bên A được tự kiểm thử lại; lỗi Bên A phát hiện được phân loại và xử lý như lỗi Bên B phát hiện (PhamVi dòng 208, mục XI) → báo cáo ITA là **số đối chứng của Bên A**, không thay BG1.14 / BG1.16.

**Script nắn theo đó:**
- Bộ máy chung: hàm `tinhNghiemThu` (`may/50-doi-chieu-dac-ta.js`) không giữ ngưỡng hay luật nào. Mọi thứ đọc từ khối `nghiem_thu` của hồ sơ dự án: `staging`, `ca_uu_tien_cao`, `bo_ca`, `nguong`, `quy_doi_muc`, `ngoai_tam`, `khong_ap_dung`, `_nguon`. Hồ sơ không có khối này thì báo cáo không hiện khung.
- Năm chữ kết luận: **Đạt / Không đạt** chỉ khi đủ đầu vào · **Chưa đủ căn cứ** kèm lý do (thiếu danh sách được duyệt, thiếu định nghĩa mức, thiếu tên máy staging) · **Ngoài tầm ITA** (CVSS, ASVS: cần quét bảo mật và rà mã) · **Không áp dụng ở mốc này**.
- Tỷ lệ ca: so mã ca hồ sơ khai với kết quả đối chiếu đặc tả của lần chạy. Ca chưa chạy tính là chưa đạt. Kết luận «Không đạt» sớm khi kể cả mọi ca chưa chạy đều đạt cũng không tới ngưỡng.
- Lỗi còn tồn: ITA chỉ thấy lỗi ở phần nó chạm tới, nên **chỉ chứng minh được «Không đạt»** (đếm vượt ngưỡng), không bao giờ ra «Đạt». Đơn vị lỗi: một mẫu lỗi «Sai» (một lỗi thành phần ở nhiều màn = một lỗi) + một dòng đặc tả «LỆCH». «Cần xem» không tính.
- Nơi chạy: tên máy khác staging thì dòng đầu ghi «Không đạt — số liệu không dùng làm bằng chứng nghiệm thu được».
- Báo cáo: khung «Tiêu chí nghiệm thu — DQTV-BBBG-H1» ngay trên «Việc cần sửa», mỗi dòng có cột Căn cứ.
- Hồ sơ DQTV: khai đủ năm ngưỡng XI.1 kèm căn cứ từng dòng. Để trống có chủ ý `staging`, `ca_uu_tien_cao`, `bo_ca`, `quy_doi_muc` — hôm nay khung ra 6 dòng «Chưa đủ căn cứ», 1 «Ngoài tầm ITA», 1 «Không áp dụng».
- Kiểm: `kiem/test_nghiem_thu.mjs` (mới) — sát ngưỡng hai phía: 95/100 đạt → Đạt, 94 + 6 lệch → Không đạt, 94 + 1 lệch + 5 chưa chạy → Chưa đủ căn cứ, 50 + 6 lệch + 44 chưa chạy → Không đạt; ưu tiên cao một ca lệch → Không đạt; 2 / 3 lỗi Cao, 10 / 11 Trung bình; lỗi còn tồn không bao giờ «Đạt»; «Cần xem» không tính; hồ sơ DQTV có căn cứ từng luật. `kiem/test_cong_ghi.mjs` ca `tat`: báo cáo thật (bản đóng gói chạy trong Chrome) có khung.
- Đóng gói lại `dist/rieng/ita-dqtv.js`. Sau đó (10/12, người dùng: «quay về việc chính») đóng gói lại cả `dist/chung/ita.js` từ `may/` — bản chung nay có đủ 1.10.1 → 1.10.4 (trước: 1.10, ngày 03/12). Không thêm mã cho bản chung. Còn 4 chỗ chữ «DQTV» trong bản chung, đều là chú thích ghi căn cứ, không đổi cách chạy. `dist/rieng/ita-pms.js` chưa dựng lại (vẫn 1.10.1).

**Bài học cho bộ máy chung — lần chạy thật đầu tiên có ghi thật (10/12, bản 1.10.4)**

Nguồn: báo cáo `ita-tq-tro-ly-quan-luc-…-2026-12-10-04-38.html` (người dùng chạy trên dqtv.linksafe.vn, 1 tài khoản, 37 lệnh ghi đã gửi, 1.029 giây). DQTV chỉ là nơi thử, việc dưới đây là của bộ máy chung. **Chưa sửa gì**: ghi lại để xếp vào GĐ 9 «kiểm chứng ITA trên app thật» (quy tắc 4 của roadmap).

1. **Điền đủ rồi gửi: chỉ 7 / 47 lần máy chủ nhận.** 40 lần còn lại chia theo lý do (đếm theo câu máy chủ trả về):
   - **19 lần — hồ sơ chưa đủ điều kiện** (16 lần «Hồ sơ này chưa xác định đơn vị làm chủ», 3 lần sai chặng). ITA luôn lấy **hồ sơ đầu** danh sách. Hồ sơ đầu hỏng thì mọi nút của hồ sơ đó đều bị từ chối, và cùng một lỗi được đếm nhiều lần. Hướng sửa: khi máy chủ từ chối vì điều kiện của hồ sơ, thử hồ sơ kế tiếp (có giới hạn số lần) trước khi kết luận về form. Đếm lỗi «nút sáng» theo **hồ sơ**, không theo nút.
   - **10 lần — công cụ không điền được**: 6 form nút gửi vẫn khoá sau khi điền; ô chọn tự vẽ / danh sách tích chọn («Tick ít nhất một mặt hàng», «Việc gốc», «Danh mục vũ khí»); ô ngày ký không nhận. Đây là giới hạn của ITA, đúng là «Chưa thử được», không phải lỗi app.
   - **6 lần — máy chủ đòi thứ form không đánh dấu bắt buộc** (`PARAM_MISSING`: «Số lệnh gọi», `planTargetIds`, `memberId`; «Chọn loại tổ chức»; «chọn những quân nhân»). ITA chỉ điền ô có dấu bắt buộc. Hướng sửa: câu máy chủ trả về nêu đúng nhãn một ô đang hiện, mà ô đó không có dấu `*` / `required` → đó là **lỗi thiếu dấu bắt buộc có bằng chứng từ máy chủ**. Đưa vào phép dấu sao (`DAU_SAO_BAT_BUOC`) mức «Sai», vì nhanh và chắc hơn cách dò theo nút. Câu nêu tên tham số kỹ thuật (`memberId`) → «Cần xem»: lộ tên kỹ thuật cho người dùng.
   - **5 lần — dữ liệu giả đúng định dạng nhưng không có trong dữ liệu của app**: số căn cước mẫu `001234567890` không có trong kho dân cư; «Không tìm thấy hồ sơ người này»; ô chọn lấy lựa chọn đầu tiên ra sai loại («… không phải nhà trường đào tạo …»); «năm của kỳ không hợp lệ». Hướng sửa: ô cần mã đối tượng (căn cước, mã hồ sơ, năm của kỳ…) lấy giá trị từ **chính dữ liệu app đã trả về** trong lần chạy (danh sách, hồ sơ đã mở), không sinh ngẫu nhiên. Ô chọn: thử lựa chọn kế tiếp khi máy chủ chê lựa chọn đã chọn.
2. **Phép B «câu báo có tới mắt người bấm»** chạy đúng ý trên app thật. 37 form: câu báo đọc to Sai 37/37 (không `role=alert` / `aria-live`); ngoài tầm nhìn Sai 1; nút gửi xê dịch quá 24 px ở 32 form — vẫn là «Cần xem», vì ngưỡng 24 px do ITA tự đặt.
3. **Phép A «nút sáng nhưng hồ sơ không làm được»**: Sai 8 · Đạt 7 · Cần xem 15. Phần lớn số Sai và Cần xem chung một gốc với mục 1 (hồ sơ đầu thiếu đơn vị làm chủ). Sửa mục 1 thì số này mới đáng tin.
4. **Báo cáo nặng 2,7 MB**, không có ảnh: đối chiếu đặc tả in đủ 2.220 dòng (1,19 MB; 864 dòng «ngoài đặc tả»; một câu lý do lặp 699 lần), phụ lục 0,5 MB. Hướng sửa: trong báo cáo chỉ in bảng đếm theo nguyên nhân + dòng có kết luận; dòng chi tiết đã có sẵn ở CSV `ita.xuat('dacta')`.
5. **Tự học hồ sơ (1.10) — 6 lần chạy**: khớp 3 (`ten_mien`, `goc_duong_dan`, `kieu_app`); mã vai 2/18. Hai chỗ «khác»:
   - `ghi_that.phien.ten`: ITA học `username`, hồ sơ viết tay `fullName`. Đều có thật trong `/api/session`. Chưa có căn cứ chọn bên nào → ghi cả hai, để người duyệt chọn.
   - `post_cho_qua`: ITA **cố ý** để trống, nhưng bảng so lại đếm là «khác». Số «khác» bị phồng. Hướng sửa: tách cột «cố ý không đề xuất» khỏi «khác».
   - Tự học chưa biết các khối mới 1.10.2 → 1.10.4 (`ghi`, `nghiem_thu`, `kiem_luu`). Đúng: các khối đó cần văn bản cho phép / hợp đồng, máy không được tự đề xuất. Ghi vào danh sách «ITA chưa tự học được» để người duyệt biết.
6. **Số điện thoại giả** (`09` + 8 số ngẫu nhiên) có thể trùng số người thật. App có gửi tin nhắn thì tin tới người lạ. Hướng sửa: dải số dành riêng cho thử nghiệm (cần nguồn xác nhận dải không cấp cho ai), như thư điện tử đã dùng tên miền `.internal`.
7. **Không vét cạn được trong một lần chạy**: một tài khoản mỗi lần; màn chỉ vào bằng đường dẫn thẳng bị sót; nút phá (xoá, huỷ…) và Lưu form Sửa không bao giờ bấm (chủ ý). Hướng sửa đã đề xuất: mở màn còn sót theo đường dẫn trong đặc tả; mở thẳng hồ sơ đơn vị khác để kiểm phạm vi dữ liệu; gộp báo cáo nhiều vai.

**Chưa có để kết luận (cần người dùng / PM đưa vào hồ sơ):**
- Tên máy staging (`nghiem_thu.staging`; và `ten_mien` để ITA chạy được ở đó).
- Danh sách ca ưu tiên cao BG1.14 đã duyệt và bộ ca BG1.14 phần Bắt buộc — kèm việc khớp mã ca: ITA so theo mã ca của bộ TC Bên A; nếu BG1.14 dùng mã khác thì cần bảng nối mã.
- Văn bản XI.3 (định nghĩa mức lỗi chức năng) để điền `quy_doi_muc`.
- Văn bản Phụ lục 01 gốc để thay các câu trích.

## [1.10.3] — 10/12/2026 · DQTV: «nút sáng nhưng hồ sơ không làm được» · «câu báo có tới được mắt người bấm»

Nguồn: PM xác nhận 10/12 tài liệu `DQTV-docs/by date/10-12/ChuyenDonVi_NutSangMaKhongLamDuoc_10122026.html` (form «Chuyển đơn vị»: nút sáng, điền xong mới bị 422 «Hồ sơ này chưa xác định đơn vị làm chủ»; câu báo hiện ở đầu form, xa nút). Người dùng: làm cả hai phép, chỉ cho DQTV. Cùng nhánh vượt quy tắc 4 như 1.10.2.

- Phép A `NUT_SANG_HO_SO_CHAN` (`guiFormThat`, `may/30-loi-kiem.js`): điền đủ ô bằng dữ liệu như thật mà máy chủ vẫn từ chối (4xx, trừ 401/403), câu báo (trên màn + phản hồi máy chủ) không nêu nhãn ô nào của form → lỗi ở hồ sơ. Lúc mở trang máy chủ đã trả danh sách bước có nút cùng chữ (`BUOC_MAY`, kiểu app `rest-buoc`) → **Sai**, ghi rõ máy chủ báo «được làm» / «không được làm». Không có danh sách → «Cần xem». Câu báo nêu tên ô → Đạt (máy chủ chê dữ liệu nhập). Không chạy khi công cụ chưa điền được hết ô bắt buộc.
- Phép B (lần bị từ chối đầu tiên của mỗi form): `BAO_LOI_TAM_NHIN` câu báo nằm trong phần màn đang thấy (kể cả vùng cuộn của form) — ngoài → Sai; `BAO_LOI_DOC_TO` câu báo có `role=alert` / `role=status` / `aria-live` (WCAG 2.2 — 4.1.3) — không → Sai; `NUT_GUI_XE_DICH` nút gửi dịch quá 24 px sau khi câu báo hiện → Cần xem (ngưỡng công cụ tự đặt).
- Phép C `NUT_KHOA_KHONG_NOI_THIEU` (`kiemSaoTheoNut`, chạy cả khi chỉ đọc; người dùng chọn 10/12): nút gửi khoá vì ô bắt buộc còn trống (biết chắc ô nào nhờ dò theo nút gửi) mà chữ cạnh nút (title, aria-describedby, chữ ở chân form) không nêu tên ô thiếu → «Cần xem». DQTV: chỉ ghi «Chưa làm được lúc này» khi «Lý do chuyển» trống. Chữ nêu tên ô → Đạt.
- Lỗi của chính công cụ khi gửi form không còn bị nuốt im lặng: ghi một dòng «Chưa thử được» `GUI_LOI_CONG_CU` kèm lỗi.
- Đóng gói lại chỉ `dist/rieng/ita-dqtv.js`.
- Kiểm: `kiem/test_cong_ghi.mjs` — ca `bat` (không có danh sách bước): A «Cần xem», B tầm nhìn Đạt, B đọc to Sai (câu báo không `role=alert`), có số đo nút dịch. Ca mới `rest_buoc` (máy chủ trả `{action: transferUnit, label: «Chuyển đơn vị», allowed: true}` khi mở hồ sơ, câu báo có `role=alert`): A **Sai** kèm «ĐƯỢC LÀM» và câu báo 422; B đọc to Đạt; C Đạt (chữ dưới nút «Còn thiếu: Lý do chuyển»). Ca `tat` (chỉ đọc): C «Cần xem» với chữ «Chưa làm được lúc này».
- Chưa quyết: PM đề nghị biến ITA thành «thư viện, như thư viện Node». Đi ngược chốt của roadmap («Không làm: bản Playwright/Node cho web», «giữ cách chạy dán Console»). Người dùng sẽ hỏi lại PM; chưa làm.

**Chưa kiểm / giới hạn**
- Chưa chạy trên dqtv.linksafe.vn: chưa biết danh sách bước của DQTV có ghi nút «Chuyển đơn vị» đúng chữ hay không (phép A so theo chữ nút). Khác chữ → ra «Cần xem» thay vì «Sai».
- Đoán «câu báo không nêu ô nào» bằng cách tìm nhãn ô trong câu: app báo lỗi dữ liệu mà không nêu tên ô thì có thể bị tính nhầm là lỗi hồ sơ.
- Phép B chỉ kiểm câu báo đầu tiên; thông báo nổi tự tắt nhanh hơn ~1 giây có thể không bắt được.

## [1.10.2] — 10/12/2026 · DQTV: gửi form thật (ca xấu trước) · ô bắt buộc thiếu dấu * theo nút gửi

Nguồn: người dùng 10/12, kèm video form «Chuyển đơn vị» trên dqtv.linksafe.vn: (1) công cụ vẫn không gửi gì lên web, muốn gửi bằng dữ liệu như thật, kể cả ca xấu nhất; (2) công cụ không bắt được ô bắt buộc mà nhãn thiếu dấu *. **Vượt quy tắc 4 của roadmap** (gửi form thuộc GĐ 12) theo lựa chọn của người dùng («Tự điền form và bấm gửi»).

- Ô bắt buộc theo hành vi (`kiemSaoTheoNut`, `may/30-loi-kiem.js`): app không khai `required` / `aria-required` mà khoá nút gửi tới khi ô có chữ (DQTV «Lý do chuyển»), nên phép «bắt buộc nhưng nhãn không có dấu *» trước đây không thấy. Nay: nút gửi đang khoá → công cụ điền thử các ô chữ trống, xoá từng ô một; nút khoá lại → ô đó bắt buộc. Nhãn không có * thì ghi «bắt buộc nhưng nhãn không có dấu *» (vào mục đối chiếu `DAU_SAO_BAT_BUOC`). Trả mọi ô về trống, không bấm gửi. Chạy cả khi chỉ đọc.
- Gửi form thật (`guiFormThat`): chỉ khi đã tích «✍ Ghi thật» và bấm OK. Ca xấu trước: còn ô bắt buộc trống mà nút gửi bấm được thì bấm (máy chủ nhận → SAI). Sau đó điền ô bắt buộc bằng dữ liệu như người dùng nhập (`giaTriThat`, không lộ tên công cụ) rồi gửi: 2xx ĐẠT · 4xx có chữ báo trên màn → GHI NHẬN kèm chữ · 4xx mà màn im lặng → SAI · 5xx → SAI. Kết quả ở mục «Kiểm ô», mã `GUI_TRONG_BAT_BUOC` / `GUI_DU`. Mỗi form một lần mỗi màn.
- Không gửi: form mở từ nút phá (xoá, huỷ, rút, giải thể…), form Sửa (giữ chốt 1.10.1: ghi thật không bấm Lưu form Sửa).
- Hồ sơ DQTV: thêm khối `ghi` — `ten_mien: dqtv.linksafe.vn`, `tai_khoan: ["*"]`. Căn cứ: `dqtv-app/seed/keycloak-realm.json` (151 người dùng, đều là tài khoản dựng sẵn, mật khẩu chung `demo`), Bên B cho ghi trên bản thử (03/12). Đầu trang DQTV hiện tên vai + đơn vị, không hiện tên đăng nhập, nên không so theo danh sách tên được.
- Lõi: `ghi.tai_khoan` nhận `"*"` = mọi tài khoản trên tên miền đã khai. Ba điều còn lại của cổng giữ nguyên (đúng tên miền, tích ô bằng cú bấm thật, bấm OK).
- Hộp hỏi «CHẾ ĐỘ GHI THẬT» nói rõ: form nghiệp vụ sẽ được gửi thật.
- Kiểm: `kiem/test_cong_ghi.mjs` thêm form «Chuyển đơn vị» dáng DQTV (nhãn không *, nút khoá tới khi có lý do, máy chủ trả 422 kèm lý do). Ca `tat`: nhận ra «Lý do chuyển» thiếu *, không gửi. Ca `bat`: để trống → nút khoá (ĐẠT); điền rồi gửi đúng 1 lệnh → 422 có chữ báo (GHI NHẬN); dữ liệu gửi không lộ tên công cụ.

- Đóng gói lại chỉ `dist/rieng/ita-dqtv.js` (người dùng 10/12: «chỉ DQTV lúc này»). `dist/rieng/ita-pms.js` và `dist/chung/ita.js` vẫn 1.10.1.
- Đã chạy `node kiem/test_cong_ghi.mjs <bản chung đóng gói ra thư mục tạm>`: cả 9 ca đạt (ca `bat`: 2 lệnh ghi = «Có mặt» + 1 lần gửi «Chuyển đơn vị»). Chạy không tham số sẽ hỏng ở bước so `ita-pms.js` vì tệp đó chưa dựng lại.

**Chưa kiểm / giới hạn**
- Chưa chạy trên dqtv.linksafe.vn.
- Ô chọn tự vẽ (không phải `<select>`) không điền được → ghi «ô bắt buộc công cụ chưa điền được», có thể nút gửi vẫn khoá (CHƯA KIỂM).
- Ô bắt buộc theo hành vi chỉ dò ô chữ / số / ngày; ô chọn để trống không dò được.
- Ca xấu chỉ thử «để trống». Ca dữ liệu sai dạng / quá dài khi gửi thật chưa có.

## [1.10.1] — 04/12/2026 · bản PMS bắt kịp mã chung

Nguồn: người dùng yêu cầu 04/12: `dist/rieng/ita-pms.js` (1.8.1) quá cũ so với bản DQTV và bản chung; cải thiện có căn cứ.

- `dist/rieng/ita-pms.js` đóng gói lại từ `may/` (có 1.9 và 1.10: tự học hồ sơ dự án, bảng thu gọn «▁», viền trắng). `dist/chung/ita.js` và `dist/rieng/ita-dqtv.js` không dựng lại.
- 10/12: `dist/rieng/ita-dqtv.js` đóng gói lại từ `may/` (1.9 → 1.10.1). Hồ sơ DQTV không khai khối `ghi`, nên trên DQTV cổng «✍ Ghi thật» không mở: công cụ vẫn chỉ đọc.
- Đưa vào mã gốc hai phần trước chỉ có trong tệp PMS 1.8.1, ghép ba chiều từ chính tệp đó (nền `a7cf3e9`): cổng «✍ Ghi thật» (hồ sơ khối `ghi`, bốn điều như 1.8.1, bảng «Lệnh ghi đã gửi») và phần kiểm menu con trong nội dung (PMS «Cài đặt»).
- Đổi tên khi ghép, vì 1.9 đã dùng tên cũ: biến đúng/sai `GHI_THAT` → `GHI_TICH`; trường kết quả `ghi_that` → `ghi_tich`; khoá điểm dừng `ghiThat` → `ghiTich`.
- Khác 1.8.1: ô «✍ Ghi thật» không mở chồng lên bộ «Ghi thật — theo vai» (bộ đó có cửa ghi riêng, hẹp hơn).
- Khác 1.8.1: bảng «Lệnh ghi đã gửi» không còn liệt kê POST chỉ đọc đã khai ở `post_cho_qua` (vd `who-am-i`): đó không phải lệnh ghi.
- Hồ sơ PMS (`du-an/pms/ho-so.json`): thêm khối `ghi` (chép từ tệp 1.8.1) và `kiem_luu: true` (phép kiểm form Sửa / Lưu của P004; 26/11 chốt chỉ DQTV, 04/12 bật thêm cho PMS).
- Khi đang «Ghi thật»: phép bấm Lưu thử và đổi công tắc không chạy (nếu chạy sẽ lưu thật); báo cáo ghi một dòng «không chạy» kèm lý do.
- Sửa: dự án không có `gioi-han-o.json` (PMS) mà bật `kiem_luu` thì kết quả Lưu thử không hiện trong báo cáo. Nay hiện ở mục «Kiểm ô: lưu form · khớp dữ liệu máy chủ».
- Sửa câu chữ: phép công tắc từng ghi «màn không báo lỗi nào» cả khi thông báo cũ còn trên màn (công cụ đã bấm công tắc đó trước). Nay ghi rõ thông báo có sẵn; mức vẫn «Cần xem».
- Sửa lỗ ghi có sẵn từ 1.8.1: Dừng giữa lúc «Ghi thật» rồi bấm Chạy **không tích ô** (hoặc gọi `ita.chay()`) thì công cụ vẫn ghi và không hỏi. Nay chạy tiếp như vậy chỉ đọc; muốn ghi tiếp phải tích ô và xác nhận lại. Báo cáo có dải đỏ «CÓ PHẦN CHẠY GHI THẬT» và vẫn liệt kê lệnh đã ghi trước đó.
- Sửa: lệnh đã ghi ngay trước khi trang tự tải lại bị rơi khỏi bảng «Lệnh ghi đã gửi». Nay lưu ngay. Danh sách đầy 500 thì dải đỏ ghi «từ 500 (danh sách cắt ở 500)».
- Kiểm: `kiem/test_cong_ghi.mjs` — app giả dáng PMS, máy chủ đếm lệnh ghi, bấm chuột thật: không tích, Cancel, nút bị bấm bằng mã, gọi `ita.chay()`, sai tài khoản, sai tên máy → 0 lệnh ghi; tích + OK → lệnh ghi đi, 0 lần Lưu, 0 lần đổi công tắc; dừng rồi Chạy không tích → 0 lệnh ghi; tải lại khi công cụ nạp từ đầu trang → tự chạy tiếp vẫn ghi. Bài thử cũng đòi `dist/rieng/ita-pms.js` đúng bằng bản đóng gói lại. `verify/cong-ghi.mjs` — `dieuKienGhi` trên 616 tổ hợp.

**Chưa kiểm / giới hạn**
- Chưa chạy lần nào trên `pms.lab.linksafe.vn`.
- Ô của PMS có mang thuộc tính `name` hay không: chưa xác nhận. Không có thì phép so ô với máy chủ và «lệnh lưu mang đúng ô» ra «Chưa thử được».
- Công cụ nạp từ đầu trang (không phải dán Console), đang «Ghi thật» mà trang tự tải lại: tự chạy tiếp vẫn ghi, không hỏi lại (giữ như 1.8.1). Dán Console thì sau tải lại phải dán lại, bấm Chạy, tích ô và xác nhận.
- Cổng nhận tài khoản theo tên hiện trên đầu trang. Nếu PMS cho đổi tên hiển thị thì người đổi tên thành «ITA …» qua được điều kiện tài khoản (như 1.8.1; chưa kiểm trên PMS).
- `may/` đang là 1.10.1; lần sau dựng lại `ita.js` / `ita-dqtv.js` thì hai tệp đó cũng nhận cổng ghi và chốt «không bấm Lưu khi ghi thật».
- «Ghi thật — theo vai» chưa dùng được cho PMS.
- Bài thử hỏng sẵn từ trước, vẫn hỏng y như `d2ca265`: `test_dong_goi`, `test_luu_m1` (đòi đúng một dòng, thực tế mỗi màn một dòng, mức chấm đúng), `test_luu_m5` (thông báo cũ còn trên màn nên không ra «Đạt»), `test_luu_m6` (xem dòng dưới), `test_buoc7/14/16/17.mjs` (máy này thiếu tệp ngoài và gói `jsdom`). `test_buoc8/9` không chạy (ghi đè `du-an/dqtv/`).
- Chờ người dùng quyết: ô bắt buộc để trống, app không hiện gì, chỉ trình duyệt đánh dấu → đang chấm «Đạt» (theo chốt 26/11, P004 M6); `test_luu_m6` lại đòi «Cần xem».

## [1.10] — 03/12/2026 · ITA tự học hồ sơ dự án (chỉ đề xuất, có căn cứ)

Nguồn: người dùng chọn «tính năng mới: tự học» → «tự soạn hồ sơ dự án» (03/12). Bản nháp DQTV khôn nhờ `du-an/dqtv/ho-so.json` viết tay; trên app lạ `dist/chung/ita.js` chưa có hồ sơ nên mọi phép kiểm thiếu căn cứ. Vượt quy tắc 4 của roadmap theo lựa chọn của người dùng.

- Lõi (`may/39-hoc-ho-so.js`, mới): trong lúc chạy, nghe các phản hồi GET lõi đã đọc, các lệnh ghi bị chặn, các màn sập, các màn đã kiểm. Hết lần chạy thì gộp vào kho của tên máy (`ita.hoc.v1|<origin>`, nhiều lần chạy cộng dồn) và soạn bản nháp `ho-so.json`.
- Học được (mỗi mục có `_nguon` = điều thấy được + số đếm + ngưỡng): `ten_mien`; `goc_duong_dan` (≥ 3 màn khác nhau, ≥ 90 % cùng một gốc); `kieu_app` rest-buoc (GET có danh sách `{action, allowed}`) hoặc openslides (`/system/autoupdate`, `who-am-i` — cả khi bị chặn); `ghi_that.phien` {duong_dan, vai, ten} + mã vai (GET có khoá vai là mảng mã ngắn và khoá tên là chuỗi, cả khoá lồng như `user.roles`; đường dẫn có dáng phiên hoặc khoá tên người đọc ở ≥ 2 màn; xếp theo dáng phiên rồi số màn; vai dạng đối tượng `{id, name}` chưa đọc); `mau_man_loi` (≥ 2 màn sập cùng một dòng chữ, lấy từ vùng chính của màn và phải nói về lỗi).
- Không áp: bản nháp không bao giờ vào `apHoSo`, `post_cho_qua`, cửa ghi thật hay chữ kết luận. `post_cho_qua` của bản nháp luôn rỗng, các lệnh ghi đã bị chặn chỉ liệt kê trong `_nguon` để người duyệt xét. `ghi_that` của bản nháp không có `ten_mien` nên cửa ghi thật vẫn đóng.
- Không lưu dữ liệu cá nhân: chỉ tên khoá, đường dẫn, mã vai, số đếm; không lưu giá trị tên, thư, mã phiên, thân phản hồi. Đoạn đường dẫn có số, mã dài, thư, dấu chấm, ≥ 6 chữ số, hoặc đứng sau users / account / nhân viên… đổi thành `:id`. Khoá `groups` không coi là vai; mã vai trùng giá trị khác của chính đối tượng (tên đăng nhập, số điện thoại) bị bỏ. Chữ màn lỗi có tên người (≥ 2 chữ hoa liền, hoặc trùng tên vừa thấy) không học; kho chỉ giữ mã băm cho tới khi đủ 2 màn. Kho hỏng thì học lại từ đầu.
- Báo cáo: mục «Hồ sơ dự án ITA tự học — chờ duyệt»: mục · giá trị đề xuất · căn cứ; khi đã nạp hồ sơ thật thì thêm cột «so với hồ sơ đang dùng» (khớp / khác / hồ sơ chưa có; dòng «Mã vai đã thấy» so N/M mã của hồ sơ; chữ màn lỗi so bằng mẫu của hồ sơ); nút «⤓ Tải bản nháp ho-so.json» ngay trong báo cáo; dòng «ITA chưa tự học được» (tên vai, lệnh ghi an toàn, màn việc chung, tiền tố tài khoản, mã yêu cầu, kiểm lưu).
- Console: `ita.hoc()` xem bản nháp từ kho, `ita.hoc('xoa')` quên; `ita.xuat('ho-so')` tải bản nháp.
- Chạy tiếp sau tải lại trang: phần đã nghe đi theo điểm dừng.
- Kiểm: `kiem/test_hoc_ho_so.py` — hàm tìm phiên (khoá lồng, không nhận câu dài làm mã vai); app giả dáng DQTV không hồ sơ, 2 lần chạy → gốc /dqtv, rest-buoc, /api/session roles + fullName, chữ màn sập, 0 lệnh ghi tới máy chủ, hồ sơ vẫn là giao diện thuần, không lộ tên / thư / mã phiên, liên kết tải = bản nháp; app sạch → không đề xuất thêm; nạp hồ sơ DQTV thật (đổi tên máy) → khớp tên máy, gốc, kiểu app, nơi đọc vai, «2/18 mã»; khác ở `post_cho_qua` (ITA cố ý để trống). `kiem/test_hoc_tinh_chat.mjs` — 9 nhóm tính chất (trần, đếm, ngưỡng, không lộ dữ liệu riêng, hết chỗ, kho hỏng, cửa ghi không đọc bản nháp), mỗi nhóm đã thấy hỏng trên mã cố ý gài lỗi. `kiem/test_ghi_that.py` vẫn đạt.

## [1.9] — 03/12/2026 · bộ «Ghi thật — theo vai» (bấm thật các bước của vai trên bản thử được phép ghi)

Nguồn: Bên B cho phép ghi trên bản thử `dqtv.linksafe.vn` và tự làm mới dữ liệu sau khi xong (03/12). Bỏ bản vá ITA-MR của `dist/draft/ita-dqtv-nhap.js` (bản nháp nay dựng lại từ `may/`). Kế hoạch: `docs/plans/P005-ghi-that-theo-vai/plan.md`.

- Hộp chạy: «Bộ cấu hình» có thêm «Ghi thật — theo vai» — chỉ hiện khi hồ sơ dự án có khối `ghi_that`. Bấm Chạy thì hiện **một** hộp xác nhận: tên máy, tài khoản, vai theo máy chủ, số bước tài liệu giao cho vai. Cancel thì không chạy gì.
- Cửa ghi (`may/10-la-chan.js`): lệnh ghi của app chỉ đi khi đủ bốn điều — đã xác nhận ở lần chạy này, công cụ đang trong cú bấm một bước, tên máy nằm trong `ghi_that.ten_mien`, đường dẫn lệnh mang mã của đúng bước đó (`issueAllocation` ↔ `…/issue-allocation`). Lệnh ghi khác lúc đó (tự lưu, đo đếm) vẫn bị chặn. Bộ chỉ đọc không đổi.
- Không đọc được vai (lỗi `/api/session`, mã vai chưa có trong bảng): hộp xác nhận ghi «KHÔNG GHI», chỉ chạy lượt ngang.
- Lượt ngang: màn mở lâu hơn 3 giây → «Cần xem», mức vừa (ngưỡng người dùng đặt, PM chưa có số).
- Đúng vai: bước máy chủ cho tài khoản làm mà tài liệu giao cho vai khác → SAI mức cao, **không bấm**. Chặn đúng: hộp của bước còn ô bắt buộc trống thì bấm gửi một lần trước khi điền — gửi được là SAI mức cao. Bước «hệ thống tự làm» trong các quy trình của vai → dòng «không do người bấm». Mất mạng lúc gửi → dừng lượt dọc, không tính là lỗi máy chủ.
- Lượt dọc (`may/30-loi-kiem.js`, `luotGhiThat`): mỗi bước của vai mà máy chủ cho làm (nút sáng) và tài liệu qt-NN có → mở lại hồ sơ, bấm nút đúng chữ, điền ô bắt buộc bằng dữ liệu như người dùng nhập (không có tên công cụ), gửi. Đọc lại chặng từ danh sách bước máy chủ trả lại, so với «Sang chặng» của tài liệu: khác → SAI mức cao; máy chủ 5xx hoặc từ chối bước nó vừa cho → SAI cao; gửi tới lúc máy chủ trả lời quá 2 giây → «Cần xem» vừa. Mỗi quy trình tối đa 5 bước. Bước xoá / huỷ / rút để cuối.
- Báo cáo: mục «Ghi thật — theo vai» — mỗi dòng có căn cứ «qt-NN bước N (tệp dòng)», danh sách «vai chưa chạy ghi thật trên tên máy này», danh sách hồ sơ công cụ đã ghi.
- Gói DQTV (`du-an/dqtv/ho-so.json`): khối `ghi_that` — tên máy, đường đọc phiên `/api/session`, bảng 18 mã vai máy chủ → tên vai trong tài liệu (dựng từ khối `roles:` của khai báo app). Không thêm tệp dữ liệu mới.
- Một mã bước có ở nhiều quy trình: chọn quy trình theo danh sách bước của hồ sơ. Chặng đọc lại từ đúng lệnh GET của hồ sơ. Thời gian đo trên đúng lệnh ghi của bước. Vai ghép nhiều mã («AC-CHT/AC-CTV/…») tách theo «/». «Vai đã chạy» chỉ ghi khi lượt dọc đi hết. Thư điền thử dùng tên miền không có thật.
- Bảng điều khiển: nút «▁» thu gọn còn thanh tiêu đề, bấm «▢» mở lại (trước: ẩn cả bảng, chỉ Alt+Shift+D mới hiện). Thanh tiêu đề và viền bảng màu trắng (trước: xanh đậm). Dòng ghi chú giới hạn dưới «Bộ cấu hình» khi hồ sơ có `ghi_that`.
- Bộ «ghi thật» đổi giá trị Lưu thử của P004 thành câu tiếng Việt bình thường (trước là `ita-kiem-tra`).
- `cong-cu/dong_goi.py --bo-chu-thich`: dựng bản nháp không chú thích (dữ liệu gói và axe giữ nguyên).
- Kiểm: `kiem/test_ghi_that.py` — app giả kiểu rest-buoc có máy chủ thật, 11 ca: đúng chặng → ĐẠT, không dòng SAI nào; sai chặng → SAI cao; 500 → SAI cao; chậm 2,5 giây → Cần xem; vai khác → SAI, không bấm; ô bắt buộc trống gửi được → SAI; app tự POST mỗi 50 ms → 0 lệnh lọt lúc chạy; không rõ vai → «KHÔNG GHI»; Cancel, khác tên máy, bộ chỉ đọc → 0 lệnh ghi. Làm hỏng có chủ ý (đóng cửa, bỏ so chặng, bỏ lọc vai, mở cửa không theo mã bước — 405 lệnh nền lọt): bài thử đều báo lỗi.
- Bài thử hỏng sẵn từ trước 1.9 (y hệt ở cb896aa): `test_buoc8`, `test_buoc9`, `test_luu_m1`, `test_luu_m5`, `test_luu_m6`. `test_dong_goi` hỏng sẵn vì P004 chưa ghi số dòng — đã ghi bù.
- Chưa làm: bước của vai khác cần đăng nhập vai đó (danh sách «vai chưa chạy» nhắc); bước có nút chữ khác tài liệu và máy chủ thì «Chưa kiểm»; ô chọn tự vẽ chưa điền được (ghi tên ô trong dòng); không thử tải nhiều người.

## [1.8.1] — 25/11/2026 · chỉ bản PMS (`dist/rieng/ita-pms.js`) · cổng ghi thật

Ghi bù ngày 04/12: commit `138cabb` («update») không có mục CHANGELOG. Nội dung đọc lại từ mã. Thay đổi **chỉ có trong tệp đóng gói này**: `may/` và `du-an/pms/ho-so.json` không có.

- Thêm: cổng ghi thật. Mặc định vẫn chỉ đọc. Ghi chỉ bật khi đủ bốn điều: (1) hồ sơ khai `"ghi": { "ten_mien": [...], "tai_khoan": [...] }`; (2) đúng tên miền và đúng tài khoản đang đăng nhập; (3) tích ô «✍ Ghi thật» rồi bấm thật nút Chạy (lệnh Console hay `ita.dat` không bật được); (4) bấm OK ở hộp hỏi lại. Ô không lưu lại: tải lại trang là tắt.
- Hồ sơ đóng gói: `pms.lab.linksafe.vn`, 6 tài khoản «ITA Thư ký / Chủ tọa / Đại biểu / Không nhóm / Quản trị tổ chức / Quản lý ủy ban».
- Khi ghi thật vẫn không bấm: xoá / đặt lại / reset / đăng xuất, nút Lưu / gửi form.
- Khác 1.9: 1.9 dùng khối `ghi_that` (trong `may/`, cho DQTV), không dùng khối `ghi` này.

## [1.8] — 20/11/2026 · đưa lại chụp ảnh màn lỗi cho bản DQTV

Không thêm phép kiểm mới. Chụp ảnh màn lỗi (bước 19, bản 1.5 / 1.5b) vốn chỉ có ở bản DQTV riêng («dqtv-script (only)», `dqtv-kiem-thu-1.7.js` = lõi ITA 1.4 + mô-đun chụp ảnh); ITA 1.7.x chưa từng có. Nay ghép vào lõi ITA 1.7.2 để một tệp có cả hai. Mô-đun chép **nguyên văn** từ `dqtv-kiem-thu-1.7.js` (1.5b), không kèm phần đo bố cục 1.7 của bản riêng (đó là phép kiểm mới, chờ qua cổng).

- Tệp mới `may/45-chup-anh.js`: ô «📷 Chụp ảnh màn lỗi (cao / trung bình)» trên tab Chạy; chia sẻ tab (xin ngay trong cú bấm); ảnh có khung vàng viền đen và số đánh dấu chỗ lỗi WCAG / dữ liệu nhạy cảm / bảng vượt tổng; ẩn bảng công cụ và chờ khung hình mới trước khi chụp (không lộ bảng); trần 30 ảnh; ảnh lưu IndexedDB `ita-anh` theo tên miền + tài khoản, sống qua tải lại trang; nút «📷 Tải ảnh lỗi (N)» và «🗑 Xoá ảnh»; `ita.batChup()`, `ita.taiAnhLoi()`, `ita.xoaAnhLoi()`. «Chạy lại từ đầu» bỏ ảnh cũ.
- `may/30-loi-kiem.js`: khối «Phân loại mức độ» (`CAO/TB/THAP`, `mucDo`, `mucCua`, `CHECK`…) dời **nguyên văn** lên trước hàm `audit` để chụp ảnh hỏi được mức ngay tại màn; axe giữ tạm phần tử vi phạm khi đang chụp; `audit` gọi chụp sau khi ghi dòng màn. Không đổi mức, không đổi bản ghi.
- `may/40-bang-dieu-khien.js`, `may/60-bao-cao.js`, `may/00-mo-dau.js`: ô tick, hai nút, nối vào Chạy / Chạy lại mục lỗi / Chạy lại từ đầu, tắt chia sẻ và lưu ảnh khi hết lần chạy.
- Kiểm: `kiem/test_chup_anh.py` chụp thật trong Chrome ngầm (`--auto-accept-this-tab-capture`): màn lỗi API có 1 ảnh PNG, màn sạch không có, ảnh không lộ bảng công cụ. `kiem/test_dong_goi.py`: tệp mới `45-chup-anh.js`, hằng `SO_18 = 53`. 21 test còn lại (trừ `test_buoc8`, `test_buoc9`) đạt như 1.7.2.

## [1.7.2] — 19/11/2026 · GĐ 9 · tài khoản quản trị đứng trong cuộc họp không còn bị đưa ra ngoài

Nguồn: báo cáo `ita-administrator-2026-11-19-09-19` (admin PMS, dán ở `/87`): «1 màn đã kiểm», 13 mục menu cuộc họp «chưa kiểm được», cả lần chạy 13 giây. Chỉ sửa lỗi của ITA. Kế hoạch: `docs/plans/P002-admin-trong-cuoc-hop/plan.md`.

- Menu cuộc họp của tài khoản quản trị tổ chức có thêm mục «Bảng điều hành» dẫn ra trang tổ chức `/`. ITA bấm mục đó, rời cuộc họp, menu cuộc họp mất, 13 mục còn lại không mở được. Nay (kiểu app `openslides`, bắt đầu ở `/<số>/…`): mục dẫn ra ngoài cuộc họp **không bấm**, ghi ở «Không bấm / bỏ qua» kèm lý do. Các mục trong cuộc họp được kiểm đủ.
- Lỡ rời trang bất kỳ cách nào (nút trong màn, link ngoài menu) thì mất menu. Nay ITA quay về trang bắt đầu, chờ menu dựng lại, tìm mục theo đường dẫn + chữ (app dựng lại menu thì mất dấu ITA gắn). Áp dụng cho mọi app, không riêng openslides. Trước đó: không thấy mục là bỏ luôn, mọi mục sau cũng «không mở được».
- «Mục menu chưa kiểm được» kèm lý do (trang đang ở đâu, đã thử quay về đâu). Quá nửa số mục menu không mở được thì dòng đầu báo cáo thêm dòng đỏ «CHỈ KIỂM ĐƯỢC x/y MỤC MENU».
- Chưa làm: tự vào cuộc họp mẫu khi bắt đầu ở trang tổ chức (`cuoc_hop_mau` trong hồ sơ vẫn chưa được công cụ dùng); dòng «Máy chủ» của superadmin ghi «nhóm Mặc định (6 quyền)» trong khi quyền thật là tối đa.
- Kiểm: `kiem/test_cuoc_hop_openslides.py` (trang giả `/87/` openslides, `/88/` app thường; chạy trên 1.7.1 thì thất bại đúng như báo cáo PMS: chỉ kiểm được «Bảng điều hành», 3 mục kia «không mở được»).

## [1.7.1] — 19/11/2026 · GĐ 8–9 · sửa lỗi báo cáo thấy ở lần chạy PMS 18/11

Nguồn: 4 báo cáo PMS chạy bằng 1.7 (Thư ký, Chủ tọa, Đại biểu, Không nhóm). Chỉ sửa lỗi của ITA — không thêm phép kiểm, không bỏ chức năng (roadmap quy tắc 4). Kế hoạch: `docs/plans/P001-sua-loi-bao-cao-pms/plan.md`. Test mới `kiem/test_bao_cao_ro.py` + `kiem/thu_bao_cao_ro.html` (đỏ trên 1.7, đạt trên 1.7.1). Soát cuối bởi người soát độc lập: thêm 4 sửa (gom mã trước khi cắt, dòng console, nhật ký cảnh báo một lần, tệp trùng giữ bản sau cùng).

**Báo cáo làm người đọc hiểu sai**
- Đường dẫn API lỗi bị cắt ở 60 ký tự → `…/meetings/267f8972-…-98be928` mất đuôi mã, bản tổng hợp kết luận nhầm «ID lạ, hard-code sai». Nay giữ đường dẫn gốc tới 400 ký tự; mẫu lỗi gom mã UUID / số về `:id` **trước** rồi mới rút còn 200 ký tự (cắt trước thì mã bị cắt dở, mỗi lệnh thành một mẫu). API chậm trước cắt ở 50 ký tự — cùng lỗi, sửa cùng cách.
- Dòng đầu báo cáo, bảng điều khiển, console còn «cao N, trung bình N» cạnh bốn chữ kết luận. Nay ghi «N màn có vấn đề»; console thêm «mẫu lỗi: Sai N · Cần xem N». Trường dữ liệu `man_cao`, `man_trung_binh`, `man_ghi_nhan` giữ nguyên.
- Gom mẫu lỗi ô tìm thay mọi số bằng `N` → «0 dòng nhưng không có thông báo trống» đọc thành «N dòng…». Nay giữ số 0.
- Lệnh ghi do ITA bấm nút gửi ngay («Có mặt», «Chiếu»…) mang nguyên tắc «Màn chỉ xem không nên tự gửi lệnh ghi». Nay: «Nút gửi lệnh ghi ngay khi bấm: cần hỏi xác nhận hoặc mở form». Lệnh màn tự gửi khi chỉ mở xem giữ nguyên tắc cũ.
- Nạp quy cách dự án làm cả khối thiết kế thành «Sai — lệch quy cách dự án», kể cả ngưỡng đếm của công cụ («37 màu chữ (chuẩn ≤ 8)»). Nay tách: «Sai» chỉ cho giá trị ngoài quy cách và ngưỡng dự án tự khai trong `chuanDS` của `quy-cach.json`; ngưỡng mặc định của công cụ là «Cần xem».
- Hồ sơ dự án nạp hai lần (lẻ và trong thư mục, cùng nội dung) được liệt kê hai lần. Nay tệp cùng loại cùng mã băm chỉ dùng và liệt kê một lần; giữ bản sau cùng để luật «tệp nạp sau thắng» không đổi.

**Lỗi giả (báo nhầm)**
- «ResizeObserver loop completed with undelivered notifications» (cảnh báo của trình duyệt) bị tính lỗi JS «Sai». Nay ghi nhật ký «bỏ qua cảnh báo trình duyệt» một lần mỗi lần chạy (cảnh báo này có thể bắn mỗi khung hình); lỗi thật có chữ ResizeObserver vẫn là lỗi.
- Bo góc nhiều phần có góc 0 (`0px 0px 10px 10px`) bị tính ngoài quy cách vì góc 0. Nay góc 0 bỏ qua. (`0px 0px 12px 12px`, `50%`, `999px` vẫn là lệch thật khi quy cách là 8 / 10 / 9999.)
- Nút chuyển trang khoá ở trang đầu / cuối («← Trước», «Tiếp theo →») ghi «nút đang khoá — không ghi lý do». Nay ghi «bình thường»; nút bước quy trình khoá («Tiếp theo: Trình ký») vẫn ghi như cũ.

**Test (19/11):** 20/21 `kiem/test_*.py` đạt (không chạy `test_buoc8`, `test_buoc9` vì ghi đè `du-an/dqtv/` khi máy có mã nguồn app); `test_dong_goi` vẫn thiếu 3.26 gốc như 1.7. `du-an/` không đổi.

**Chưa sửa (chờ người dùng):** cảnh báo tab bị ẩn — lần chạy Thư ký, mục Bóc băng 1.482 giây, axe ~26 giây/lần.

## [1.7] — 18/11/2026 · GĐ 8 «Dọn nền» · commit `0743b07` trên `dev`

Không thêm phép kiểm mới (roadmap quy tắc 4: chưa qua cổng thì không thêm tính năng). Chỉ sửa lỗi và dọn test.

**Số bản**
- Thống nhất số bản: mã, gói và CHANGELOG cùng ghi **1.7**. Trước đó gói GĐ 7 tên «1.6» nhưng mã vẫn ghi `1.4`.
- Bỏ qua 1.5 và 1.6 trong mã vì hai số này đã là số của gói chỉ cho DQTV («dqtv-script (only)» 1.5, 1.6, ngày 12/11); dùng lại sẽ trùng.

**Sửa**
- `ita.thamDo()` / nút «🔍 Thăm dò» chạy lại được. Lệnh mất từ bản 3.26: nút và chế độ thăm dò trong lõi (`itaAudit({ __thamDo })`) vẫn còn, chỉ thiếu lệnh `ita.thamDo`, nên bấm nút báo lỗi. Không có tệp 3.6 để chép nguyên văn; lệnh mới viết theo khuôn `ita.quetManNay` và gọi đúng chế độ thăm dò sẵn có trong lõi.
- App định tuyến bằng dấu `#` (`#/a`, `#!/a`): ITA chỉ kiểm **mục menu đầu tiên**, các mục sau bị bỏ với lý do «mục menu cùng đường dẫn». Lỗi có từ bản 1.1 (bước 14): khoá so trùng của mục menu chỉ lấy `pathname + search`, bỏ phần `#`, nên mọi mục menu của app dùng `#` trùng khoá nhau. Nay phần `#` bắt đầu bằng `/` hoặc `!/` được tính là đường dẫn (`may/30-loi-kiem.js`, `khMenu`). Tìm ra nhờ trả nợ test bước 11 (trang thử dùng `#/mau`, `#/mau-2`, `#/mau-3`): trước khi sửa chỉ kiểm 1/3 màn, sau khi sửa đủ 3/3.
- App định tuyến bằng `#`, phần thứ hai: tuyến của màn (`chuanTuyen`) cũng bỏ phần `#`, nên mọi màn chung một tuyến «/trang». Hệ quả: một màn sập thì các mục menu sau có link dạng `/trang#/x` bị bỏ như «màn sập», và báo cáo ghi tuyến của màn sập sai (`/thu.html` thay vì `/thu.html#/b`). Nay tuyến giữ phần `#/…` / `#!/…`; link chỉ có phần `#/x` được gắn vào trang hiện tại; `#` trơn và neo `#muc` giữ như cũ. Test mới `kiem/test_dinh_tuyen_hash.py` (mã gốc trượt).
- **Chạy chậm trên app có luồng phản hồi** (SSE, autoupdate, long-poll…): ITA đọc thân mọi phản hồi fetch và chờ đọc xong, luồng không bao giờ xong nên **mọi** lần «chờ trang yên» kéo tới `waitMax` (10 giây). Nay:
  - phản hồi kiểu luồng (`text/event-stream`, `ndjson`, `jsonl`, `json-seq`, `multipart/x-mixed-replace`) — fetch: không đọc thân, không chờ; XHR: thôi chờ ngay khi nhận đầu phản hồi;
  - phản hồi kiểu khác: vẫn đọc thân, nhưng thôi chờ khi ngừng nhận byte 1,5 giây hoặc quá 4 giây (huỷ bản sao ITA đọc; app vẫn nhận phản hồi gốc nguyên vẹn);
  - mỗi dịch vụ có luồng ghi một dòng «luồng không chờ» trong nhật ký.
  Test mới `kiem/test_luong_khong_dung.py` (luồng fetch giả + luồng XHR thật qua máy chủ thử): mã gốc 3/3 lần chờ hết hạn (6 giây mỗi lần); mã mới không lần nào, ~1,3 giây mỗi màn.
- **Lỗi đỏ «Failed to execute 'clone' on 'Response': Response body is already used» trên PMS** (video 18/11, bản 1.7 đầu tiên, dòng 738): khi app đã đọc / đang giữ thân phản hồi trước khi tới lượt ITA, `r.clone()` ném lỗi. Lỗi có từ trước (bản cũ cũng gọi `r.clone()` sau khi đã cộng `pendingJson`), hệ quả kép: lỗi đỏ lộ ra Console của app, và `pendingJson` cộng mà không bao giờ trừ → **mọi** lần chờ trang yên sau đó kéo tới `waitMax` 10 giây (bảng ITA đứng lâu ở «1/13 Trang chủ»). Nay: thân đã đọc hoặc không clone được thì ITA bỏ qua phản hồi đó, không đếm vào bộ chờ, ghi một dòng nhật ký «không chờ phản hồi». Thêm hai ca vào `test_luong_khong_dung.py` (thân đã đọc, thân đang bị giữ): bản 1.7 vừa gửi hết hạn 3/3 lần chờ, bản sửa không lần nào và không lỗi `clone` nào lộ ra. Chưa xác định vì sao PMS trả thân đã đọc (lớp bọc fetch của app hay zone.js) — ITA nay chịu được cả hai.

**Test**
- Thêm `kiem/test_tham_do.py` (Chrome): lệnh tồn tại, nhận đúng menu / vùng chính / bảng / ô tìm, không bấm, không đổi đường dẫn, không gửi lệnh mạng. Đối chứng: mã 1.6 (`634c86e`) trượt («ita.thamDo không phải là hàm»).
- Thêm `package.json` (chỉ cho test: `jsdom` 24.1.3, `fake-indexeddb` 6.2.8). Cài: `npm install` ở thư mục gốc repo. Bản dán Console không cần gói nào.
- `kiem/test_buoc14.sh`, `kiem/test_buoc17.sh`: không đặt `NODE_PATH` thì dùng `node_modules` của repo (trước đây nhảy ra thư mục cha của repo nên không tìm thấy jsdom).
- Thêm `.gitignore` (`node_modules/`, `cong-cu/__pycache__/`).

**Trả nợ test** (test viết trước GĐ 7, chưa cập nhật theo các thay đổi cố ý của GĐ 6–7; mã không đổi, chỉ sửa kỳ vọng — mỗi chỗ sửa có ghi chú `[GĐ 8]` trỏ về commit gây đổi)
- Khoá tên miền (từ 1.2 chỉ lấy từ hồ sơ, `ita.chay({ tenMienDuocChay: null })` bị bỏ qua): bản thử của test 5, 6, 8, 9, 10, 11 và `test_dong_goi` nay đổi `ten_mien` của hồ sơ đóng gói sang `127.0.0.1` bằng hàm chung `kiem/ban_thu.py` (`doi_ten_mien`). Trước đó các test này không chạy được lần nào (ITA từ chối chạy trên 127.0.0.1) hoặc treo tới hết giờ.
- Test 13: chưa có hồ sơ thì ITA hỏi «kiểm giao diện thuần?» (từ 1.1); Chrome chạy ngầm không trả lời hộp thoại nên trang treo. Test giả người dùng chọn «Không» và kiểm thêm là câu hỏi có hiện.
- Test 14: 401 ở dịch vụ phụ khi phiên chính còn → mức «ghi nhận» / «Cần xem» kèm lý do (`b0fcecf`); giao diện thuần không bấm «Bắt đầu phiên họp» (`30e73d5`). Thêm bỏ qua lỗi mang cờ `__ita` (lỗi đọc giả do ITA cố ý tạo) ở `unhandledRejection` của test 14, 16, 17 — lỗi khác vẫn làm test trượt.
- Test 17: logo trong khối menu bị lọc hẳn (`4389a52`) → kiểm «/app chỉ một lần, logo không thành màn» thay cho bước «cùng đường dẫn».
- Test 5, 6, 11: chữ căn cứ «TC v7» → «TC của dự án <mã>» (`83bae52`, `97c8506`); mục «GHI NHẬN — không có căn cứ» → «Cần xem — đặc tả không nói gì…»; mã camelCase không có TC dự án → «tự đặt»; danh sách bộ đọc thêm 4 bộ của bước 14–16; zip giờ được giải nén nên zip hỏng ghi «không giải nén được».
- Test 11: dòng có lỗi WCAG chắc chắn thì mức của dòng theo lỗi đó; phần «tiêu đề lệch menu» được kiểm qua lý do «cần xác nhận» thay vì mức của cả dòng.
- `cong-cu/sinh_trang_thai_qt.py`: thiếu mã nguồn app thì dừng, không ghi gì. Trước đây vẫn sinh tệp thiếu nguồn và ghi đè `du-an/dqtv/trang-thai-quy-trinh.json` mỗi lần chạy test 9 — làm test 16 trượt theo.
- Kết quả cả bộ: mã gốc `cb4efef` đạt 11/21 (7 trượt vì kỳ vọng cũ); nhánh này đạt 21/24 (thêm 3 test mới, cả 3 trượt trên mã gốc). Ba test còn lại cần thứ không có trên máy sạch: `test_buoc8`, `test_buoc9` (mã nguồn `dqtv-app`), `test_dong_goi` (3.26 gốc).
- `dist/` đóng gói lại: `chung/ita.js`, `rieng/ita-dqtv.js`, `rieng/ita-pms.js` cùng ghi 1.7 (trước đó `dist/rieng/ita-dqtv.js` cũ vẫn ghi 1.4, test 5–6 đọc thẳng tệp này).

## [1.6] — 13–17/11/2026 · GĐ 7 · gói `ITA-1_6.zip`, commit cuối `634c86e` (mã ghi nhầm `1.4`)

- Gỡ vết Tampermonkey khỏi `may/` (Bước 18).
- Đo thời gian theo mục menu: chờ trang yên (số lần, lâu nhất, hết hạn, lý do), axe (Bước 19).
- Gộp nhánh 16/11: bỏ dấu xung đột trong `dist`, giữ bộ lọc tab [1.1]; chia `dist/` thành `goc/`, `chung/`, `rieng/` (`5294670`).
- Lọc logo chỉ khi khối logo / header nằm trong vùng menu: thanh menu trên không còn bị bỏ hết (`4389a52`, `kiem/test_logo_tren.py`).
- An toàn khi bấm: giao diện thuần không bấm nút nghiệp vụ; không bao giờ bấm đặt lại / khôi phục / reset (`30e73d5`, `kiem/test_nut_nghiep_vu.py`).
- Báo cáo đủ chỗ xảy ra: mẫu lỗi, bảng thiết kế, ngôn từ, CSV không còn cắt (`8f1ab7b`, `kiem/test_du_cho.py`).
- Bốn chữ kết luận theo căn cứ — Sai / Lệch chuẩn / Không thống nhất / Cần xem; ITA không chắc thì hạ về Cần xem; một thành phần một dòng (`b0fcecf`, `kiem/test_ket_luan.py`).
- Giả lỗi đọc dữ liệu từng màn: màn phải báo lỗi, không hiện trống / treo / trắng (`b7f1c52`, `kiem/test_gia_loi_doc.py`).
- Gom chữ: mọi bảng chỉ dùng bốn chữ kết luận + Đạt / Chưa thử được; 8 phép kiểm KHUNG-CHUNG theo danh mục TC dự án (`83bae52`).
- Duyệt tab: link cùng chữ khác đường dẫn chỉ mở link đầu (`b8d9785`, `kiem/test_link_lap.py`).
- Lõi bỏ tên dự án (DQTV, PMS) khỏi ghi chú và mã dùng chung (`97c8506`).
- Tải báo cáo không gắn link tải vào trang (`8744186`, `kiem/test_tai_tep.py`).
- Danh sách dạng thẻ: mở mục đầu như hồ sơ đầu, link mở từng mục không thành tab (`634c86e`).

## [1.4] — 11/11/2026 · Bước 17
- Chạy được khi không có menu trái (thanh điều hướng trên, link nội bộ, chỉ màn hiện tại); thử biên ô theo thuộc tính DOM; bất biến lọc / sắp xếp / phân trang; ô chọn tuỳ biến (`kiem/test_buoc17.sh`).

## [1.3] — 10/11/2026 · Bước 16
- Một tệp `ita.js` cho mọi dự án: «Nạp thư mục» đọc đủ như bản đóng gói (TC trong .zip, sổ lỗi, giới hạn ô, trạng thái quy trình); `ita.duLieu()` (`kiem/test_buoc16.mjs`).

## [1.2] — 10/11/2026 · Bước 15
- Khoá an toàn không đặt lại được bằng `ita.dat`; danh sách chỉ cộng thêm; kiểm khoảng giá trị; bộ cấu hình nhanh / chuẩn / sâu / kiểm kê trường / bảo mật chỉ áp cho lần chạy; báo cáo ghi cấu hình và nguồn.

## [1.1] — 10/11/2026 · Bước 14
- 401 theo dịch vụ, mất phiên thật thì dừng hẳn; sửa khám phá (link trùng menu, ô lịch / phân trang không phải tab, chữ cấm chỉ xét đầu nhãn); mức WCAG theo axe; kiểm giao diện thuần khi chưa có hồ sơ; hồ sơ mẫu `ho-so-mau.json` (`kiem/test_buoc14.sh`).

## [1.0] — 07/11/2026 · Bước 13 (13a–13e)
- Đổi `dqtv.*` → `ita.*`; hồ sơ dự án nạp được; kiểu app `rest-buoc` và `openslides`. Nền: 3.26.6.

## Nhánh không dùng
- 3.23, 3.30, 3.31, 3.31.1, ITA 5.0: `PLAN.md` (07/11) ghi «Không dùng» nhưng **không ghi lý do**. Lý do: *chờ người quyết định ghi vào đây* (roadmap GĐ 8).
