# Bài học khi làm ITA

Đọc trước khi sửa ITA. Mỗi bài: chuyện đã xảy ra → lần sau làm gì. Gặp vấn đề mới thì thêm một bài; bài đã có thì sửa bài cũ, không ghi trùng.

## 1. Chép mã thành nhiều bản (21/12/2026)
- **Chuyện gì:** tách mã riêng cho DQTV và PMS bằng cách chép cả bộ. Ba bản gần y hệt, DQTV chỉ khác thật khoảng 50 dòng.
- **Lần sau:** không chép thêm bản mới khi chỉ khác dữ liệu; phần riêng của dự án để trong hồ sơ, dữ liệu hoặc một tệp nhỏ riêng. Các bản đang có thì mỗi bản một mục đích (bài 12): không tự gộp, không tự sửa đồng loạt.

## 2. Dời thư mục mà không chạy lại bài kiểm (11/12/2026)
- **Chuyện gì:** `cong-cu/`, `may/`, `bo-doc/` dời vào `docs/` (commit `3a8b12d`), còn 32 bài trong `kiem/` vẫn trỏ chỗ cũ. Rà ngày 22/12 mới thấy.
- **Lần sau:** dời hoặc đổi tên thì tìm mọi nơi đang trỏ tới, sửa cùng lượt, rồi chạy cả bộ kiểm.

## 3. Nhồi thêm vào một hàm lớn
- **Chuyện gì:** `itaAudit` dài 3.105 dòng, gần trọn `30-loi-kiem.js`. Sửa một chỗ khó biết ảnh hưởng tới đâu.
- **Lần sau:** việc mới là hàm riêng, một trách nhiệm, đặt ngoài `itaAudit`. Tìm hàm đã có trước khi viết hàm mới.

## 4. Dọn ghi chú nửa chừng
- **Chuyện gì:** bỏ nhãn bước cũ nhưng để lại 24 dấu `//` rỗng, và khoảng 90 nhãn khác vẫn còn.
- **Lần sau:** ghi chú chỉ nêu lý do; lịch sử để ở git và CHANGELOG. Dọn xong thì tìm lại xem còn sót không.

## 5. Nạp được chưa phải là kiểm được
- **Chuyện gì:** ITA nạp 34.532 ca H1 nhưng mới tra cứu được, chưa chạy hay chấm ca nào.
- **Lần sau:** trước khi thêm dữ liệu, ghi rõ nó giúp ra kết luận nào trong báo cáo. Chưa có thì nói rõ «chỉ tra cứu».

## 6. Giữ bản cũ và bản nháp trong kho
- **Chuyện gì:** `dist/draft` và `base-script-scrap` chiếm khoảng 20 MB, có tệp trùng hệt trong `dist/goc`.
- **Nay (22/12/2026):** đã gom vào `luu-tru/` (`ban-nhap`, `truoc-ita`, `ban-goc`), chưa xoá tệp nào.
- **Lần sau:** bản cũ lấy lại từ git. Chỉ giữ tệp mà bài kiểm hoặc công cụ đang dùng.

## 7. Tin bản chụp nguồn mà không đo lại
- **Chuyện gì:** danh sách «bước app không có» của ITA chụp ngày 06/11, đến 22/12 thiếu 30 bước, nên có thể báo oan. Bảng bước chụp ngày 21/12 thì hôm sau đã lệch (1.406 so với 1.425).
- **Lần sau:** dữ liệu lấy từ app phải ghi commit. Trước khi kiểm thì so commit; lệch thì sinh lại hoặc hạ kết luận về «Cần xem». Căn cứ: `du-an/dqtv/CAN-CU-NGHIEP-VU.md`.

## 8. Bớt dữ liệu trong gói mà không xem còn chạy được gì
- **Chuyện gì:** ngày 21/12 bỏ bộ TC v7 khỏi gói DQTV. Bảng đặc tả ghép từ tài liệu và TC, nên gói còn 0 bảng: phần đối chiếu quy trình không chạy khi mở ra dùng ngay.
- **Lần sau:** bỏ hay thêm dữ liệu trong gói thì chạy `python3 -I kiem/chay_dqtv.py test_buoc16.mjs` và so số bảng đặc tả trước, sau.

## 9. Để bài kiểm trượt lâu thành quen
- **Chuyện gì:** ba bài kiểm Lưu form trượt từ 26/11, CHANGELOG ghi «hỏng sẵn từ trước» qua nhiều bản. Trong đó có hai lỗi thật của ITA (bấm nhầm công tắc, ghi «Đạt» sai).
- **Lần sau:** bài trượt thì tìm ra bên nào sai rồi sửa ngay, không ghi «hỏng sẵn» rồi đi tiếp. Sửa bài xong thì chạy lại trên mã cũ để chắc bài vẫn bắt được lỗi.

## 10. App giả dễ hơn app thật
- **Chuyện gì:** cửa ghi thật đòi địa chỉ lệnh trùng mã bước. App giả đặt địa chỉ đúng như vậy nên bài kiểm luôn đạt, còn DQTV đặt tên khác nên phần lớn bước bị chặn.
- **Lần sau:** app giả phải chép cách đặt địa chỉ, màn danh sách và lệnh kèm theo từ mã app thật. Viết bài xong thì cố ý phá mã một lần; bài vẫn đạt nghĩa là bài chưa kiểm được gì.

## 11. Đọc bảng mà bỏ qua câu ghi dưới bảng
- **Chuyện gì:** bảng bước của tài liệu ghi tên vai cấp xã, và câu ngay dưới bảng vai nói hồ sơ cấp khác thì người giữ vai ấy ở cấp đó làm. ITA chỉ đọc bảng, nên tài khoản tỉnh, quân khu sẽ bị báo «Sai vai» ở hàng trăm bước.
- **Lần sau:** trước khi lấy một bảng làm đáp án thì đọc cả phần chú thích của bảng. Quy tắc nào app đã có hàm tính thì gọi hàm đó, không chép bảng.

## 12. Thấy mã giống nhau thì coi hai bản là một (22/12/2026)
- **Chuyện gì:** so thấy mã bản chung và bản PMS chỉ khác số bản, rồi gộp hai bản khi báo lỗi, như thể sửa bản này là phải sửa bản kia. Người dùng chỉ ra hai bản khác hẳn nhau và chưa cho phép sửa cả hai giống nhau.
- **Đúng là:** bản chung (`dist/chung/ita.js`) dùng cho mọi app, không kèm dữ liệu dự án. Bản PMS (`dist/rieng/ita-pms.js`) chỉ phục vụ dự án PMS. Bản DQTV (`dist/rieng/ita-dqtv.js`) chỉ phục vụ DQTV.
- **Lần sau:** mỗi bản xét riêng, kiểm riêng, báo riêng và xin phép riêng. Được phép sửa một bản thì chỉ sửa bản đó. Lỗi tìm thấy ở bản này chỉ là gợi ý để kiểm bản kia, không phải lý do để sửa theo.
