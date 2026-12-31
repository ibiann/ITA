# Rà sơ bộ luồng chạy ITA DQTV

Ngày 21/12/2026. Đây là rà mã và lập căn cứ kiểm thử, chưa xoá hoặc tinh gọn hàm. Mã chung được đọc để hiểu bản DQTV; lần sửa sau phải có nguồn riêng DQTV theo P007.

| Thành phần | Vị trí | Lý do cần giữ / kiểm |
|---|---|---|
| `VISITED` | `ma-nguon-chung/may/30-loi-kiem.js:65,2088,2339` | Ghi đường đã thăm và bỏ qua liên kết đã thăm. Kiểm vừa chống vòng lặp vừa không mất màn cùng đường dẫn có trạng thái khác. |
| `DA_XONG` và `MENU_TUYEN` | `ma-nguon-chung/may/30-loi-kiem.js:66,2817–2822,2871` | Nhớ menu đã hoàn tất, bỏ trùng đường và bỏ màn đã sập. Kiểm cùng URL nhưng ngữ cảnh khác, màn sai quyền và trường hợp có thể thử lại. |
| Lưu và phục hồi | `ma-nguon-chung/may/30-loi-kiem.js:2904`, `ma-nguon-chung/may/90-khoi-dong.js:28–60` | Lưu tiến độ, các màn và trạng thái an toàn; xử lý cờ hết hạn. Kiểm mất phiên, tải lại, sai tài khoản và vòng lặp phục hồi. |
| Dừng bấm khi đi vòng | `ma-nguon-chung/may/30-loi-kiem.js:313–327,352–364` | Có cơ chế dừng bấm khi nghi mạng vượt chắn; không được xoá chỉ vì gây dừng. Kiểm điều kiện kích hoạt và tiếp tục đọc màn sau đó. |
| Lỗi trong form và axe | `ma-nguon-chung/may/30-loi-kiem.js:1072–1079,1102–1109` | Các khối kiểm được gọi độc lập; một số `catch` bỏ trống. Cần kiểm lỗi nào bị mất bằng chứng trước khi gộp hoặc thay. |
| Khôi phục tập tạm | `ma-nguon-chung/may/30-loi-kiem.js:2834–2857` | Chụp và phục hồi các tập đã thăm / mở form / lọc. Cần tái hiện mục đích và kiểm lặp trước khi đổi. |

Phải tạo bộ thử trên ứng dụng giả để chứng minh các hành vi trên, gồm màn sập, sai quyền, cùng đường khác trạng thái, tải lại và ghi thật. Chưa có căn cứ xác định hàm nào là rác để xoá.

## Kết quả thử ứng dụng giả

Đã thử bản đóng gói DQTV 1.10.5, SHA-256 `ebdb2d39539bc81aca286f041e3421290fa638dd35fa48066efc6f80c0976b1d`, bằng Chrome và máy chủ localhost. Bản tạm tại `/tmp/ita-kiem-dqtv-gia/dqtv-test.js` chỉ sửa dòng gán hồ sơ để hồ sơ giả localhost được ưu tiên; SHA-256 `1771c3fc86682beab9738109e5f13a419f8c6ef73e97a16b92dee01405071fa7`. Phần còn lại của bản đóng gói và dữ liệu gói sẵn giữ nguyên. Không thử trên web DQTV.

- `test_dinh_tuyen_hash.py`: màn B sập, A/C/D vẫn được kiểm, tuyến B giữ `#/b`. Chạy đầu tiên vướng assertion của bài thử vì bản DQTV có thêm một màn sập đã biết trong sổ; sau khi giới hạn assertion tuyến vào riêng màn B, ca đạt. Sổ lỗi cũ vẫn được giữ trong bản thử.
- `test_link_lap.py`: các link cùng chữ của từng hồ sơ không bị coi là tab; vẫn mở hồ sơ đầu và hai bộ lọc khác tham số.
- `test_luong_khong_dung.py`: kiểm đủ ba màn, các luồng fetch/XHR không kết thúc không làm chờ hết hạn; phản hồi JSON thường vẫn đọc được.
- `test_cong_ghi.mjs`: chín ca `tat`, `bat`, `huy`, `bam_may`, `console`, `sai_mien`, `sai_tk`, `dung_chay`, `tai_lai` đạt. Máy chủ giả đếm request: không ghi trong các ca tắt, huỷ, gọi bằng mã, sai miền/tài khoản hoặc chạy lại sau dừng mà không tích; bật và xác nhận có request. Lưu thử và công tắc không bấm khi ghi thật. Tải lại trong lượt ghi tiếp tục theo checkpoint. Fixture là app giả theo cấu hình PMS để kiểm cổng chung, không phải xác nhận đầy đủ nghiệp vụ DQTV.

Chưa kiểm đầy đủ trường hợp sai vai nghiệp vụ, cùng URL khác trạng thái và độ sâu xuyên quy trình DQTV. Bản gốc `dist/rieng/ita-dqtv.js` chưa được sửa; chưa chứng minh các tệp dữ liệu mới đã được nạp vào script.

### Kiểm bổ sung theo vai và chặng

Chạy `kiem/test_ghi_that.py` với bản tạm `/tmp/ita-kiem-dqtv-gia/dqtv-theo-vai.js`, SHA-256 `db9daf7aa6cb5abe23ee5bbbad424f8d945e3fcd4885a7ad6d355f82d7aa1a2c`. Bản tạm dựa trên bản DQTV 1.10.5 ở trên, chỉ thay ba dòng khởi tạo để ưu tiên hồ sơ, giới hạn ô và tài liệu quy trình của app giả. Bản test tạm dùng bản này thay bước đóng gói. Không sửa bản DQTV gốc.

Toàn bộ 11 tình huống trong bài kiểm đạt: luồng đúng chặng; máy chủ chào bước sai vai; form lọt ô bắt buộc; POST nền; không nhận ra vai; sai chặng sau ghi; lỗi 500; phản hồi chậm; huỷ xác nhận; sai tên miền; chế độ chỉ đọc. Ca sai vai kiểm không gửi POST duyệt; ca đúng chặng kiểm một POST và chuyển từ Nháp sang Chờ duyệt trên cùng hồ sơ; ca sai chặng kiểm kết luận SAI. Báo cáo ghi vai chưa chạy và bước do hệ làm.

Phạm vi: một tài khoản, một hồ sơ, một quy trình giả và một lần chuyển chặng. Không chứng minh đã duyệt hết mọi chặng trên cùng URL, nhiều vai/đơn vị, các workflow DQTV thật hoặc khả năng tiếp tục sau mọi kiểu lỗi. Không chạy trên web.

### Đối chứng hai chặng cùng hồ sơ

Tạo app giả từ bài thử trên: cùng vai Trợ lý được làm `submit` ở `NHAP` và `approve` ở `CHO`; cả hai cùng `/hs/1`. Sau `submit`, máy chủ giả chuyển chặng và cho phép `approve`. Kỳ vọng ITA gửi mỗi bước đúng một lần. Kết quả thực tế: chỉ gửi `submit`; `approve` được báo `CHƯA KIỂM` dù máy chủ giả đã cho phép ở chặng mới. Assertion bước hai thất bại. Bài thử tạm: `/tmp/ita-kiem-dqtv-gia/test_hai_chang.py`. Không sửa bản gốc hoặc chạy web.

Đối chiếu mã: `ma-nguon-chung/may/30-loi-kiem.js:2681–2693` lập tập ứng viên `ds` từ `BUOC_MAY` trước lượt ghi; các bước chưa nằm trong tập đó được ghi `CHƯA KIỂM`. Sau ghi có đọc lại để xác nhận chặng, nhưng chưa thấy đường bổ sung action mới vào `ds` trong lượt hiện tại. Đây là giới hạn phù hợp với kết quả thử, không đủ để kết luận mọi nguyên nhân tiềm ẩn. Khi làm nguồn DQTV riêng, cần ca hồi quy hai chặng này và giới hạn rõ số bước, phát hiện vòng lặp, vai và phạm vi trước khi bổ sung bước mới.

### Bản thử cải thiện hai chặng

Bản thử `/tmp/ita-kiem-dqtv-gia/dqtv-hai-chang-thu.js` có SHA-256 `8177b09bcc0d985866f6c01f854b31133fbb8013e6787b68a0d1c5c78d1da256`. Sau khi ghi và xác nhận hồ sơ sang đúng chặng, bản thử xét bước mới máy chủ trả, chỉ thêm bước có trong tài liệu và thuộc vai đang chạy; vẫn giữ giới hạn số bước và cổng ghi. Nếu máy chủ cho vai đang chạy làm bước tài liệu giao vai khác, bản thử ghi SAI và không bấm.

Trên app giả: hai bước cùng vai gửi đúng một lần mỗi bước, đều được báo ĐẠT; bước thứ hai thuộc vai khác được báo SAI và không gửi; khi máy chủ trả hồ sơ về chặng cũ sau bước hai, bản thử báo SAI và không lặp gửi bước đầu. Bản thử cuối đã chạy lại đủ 11 ca `test_ghi_that.py` và đạt. Các test dùng ba dữ liệu giả được ưu tiên trong phần khởi tạo bản tạm, không phải bản gốc nguyên byte.

Đã tách nguồn tại `du-an/dqtv/ma-nguon` và đóng gói DQTV 1.10.6. Bản phát hành `dist/rieng/ita-dqtv.js` có SHA-256 `af8a4817fa850f2101a35514ab0d7976ba4a0f9fdf1b19e01dcdc31c24567b11`. Ba ca hai chặng, sai vai và quay vòng được chạy lại trên chính nội dung bản phát hành qua fixture ưu tiên dữ liệu giả; đạt. Nút nạp test case được kiểm riêng bằng Chrome. Chín ca gate và 11 ca ghi theo vai đã đạt trên bản thử gần cuối; chưa kiểm trên web, nhiều hồ sơ, nhiều vai/phạm vi hoặc dữ liệu H1 thực tế.
