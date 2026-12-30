# Tổng kết P008: ITA bản DQTV đã làm được gì

Ngày 22/12/2026. Bản ITA hiện tại: **1.10.11**.

**Kết quả:** bốn trên năm bước đã xong. ITA giờ có thể đăng nhập theo vai, bấm bước thật, gửi thật, đọc lại hồ sơ và so với quy trình. Tất cả mới kiểm trên app giả (45/45 bài đạt), **chưa chạy trên web DQTV thật**. Bước còn lại là bạn chạy thật một vai.

## Mục tiêu

Trả lời một câu hỏi: web có dẫn người dùng đi đúng quy trình nghiệp vụ không? Cách kiểm là ghi thật theo vai:

> Đăng nhập một vai → mở hồ sơ → bấm đúng bước → gửi thật → đọc lại hồ sơ → so với quy trình → báo cáo

## Đã làm

| Bước | Trước | Bây giờ |
|---|---|---|
| **B1. Dựng lại bộ kiểm** | Bộ kiểm của ITA hỏng, 34/44 bài đạt | Một lệnh chạy hết; khi xong B1 đạt 44/44, nay thêm bài là 45/45 |
| **B2. Dọn ghi chú trong mã** | Bản dán nặng 2,90 MB, nhiều ghi chú cũ | Bỏ khoảng 120 KB ghi chú, cách chạy không đổi |
| **B3. Sửa cửa ghi** | Phần lớn lệnh ghi của DQTV bị ITA tự chặn | Lệnh của đúng hồ sơ đang bấm thì được gửi |
| **B4. Cập nhật đáp án** | Đáp án lấy từ app đầu tháng 11 | Lấy từ app ngày 21/12, có đối chiếu với tài liệu |
| **B5. Chạy thật một vai** | | **Chờ bạn** |

Sau B4 bản dán nặng 2,85 MB, vì có thêm dữ liệu đáp án.

### B1: sửa bốn lỗi của ITA mà bộ kiểm chỉ ra
- Công tắc bật / tắt bị bấm nhầm như nút thường.
- Ô bắt buộc để trống được chấm «Đạt» dù màn hình không báo gì. Nay là «Cần xem».
- Nạp thư mục thì nhận nhầm tệp mã thành tài liệu quy trình.
- Báo cáo ghi sai tên bộ ca kiểm («TC v7»).

### B3: cửa ghi
- ITA từng đòi địa chỉ lệnh trùng tên bước, trong khi DQTV đặt tên khác. Vì vậy lệnh bị chặn oan.
- Nay lệnh được gửi khi mang mã đúng hồ sơ đang bấm. Lệnh của hồ sơ khác vẫn bị chặn.
- Ba lớp an toàn vẫn giữ: bạn bấm xác nhận, đúng tên miền `dqtv.linksafe.vn`, cửa chỉ mở trong lúc bấm một bước.
- ITA cũng không còn tìm nút ở màn danh sách rồi bỏ qua bước đó.

### B4: đáp án
Tài liệu quy trình (05/11) và app (21/12) có chỗ nói khác nhau. ITA không tự chọn bên: ghi «Cần xem» và nêu cả hai nguồn.

| Khác nhau ở đâu | Số bước | ITA xử lý |
|---|---|---|
| Tài liệu có, app không khai | 41 | «Cần xem» |
| Hồ sơ chuyển sang chặng khác tài liệu | 26 | «Cần xem» nếu hồ sơ đi đúng như app khai; không theo bên nào thì «Sai» |
| App cho làm từ chặng khác tài liệu | 37 | Đọc chặng của hồ sơ theo app |
| App khai thêm vai mà tài liệu không ghi | 39 | «Cần xem», không bấm |
| Vai chỉ biết lúc web chạy | 13 | «Cần xem» nếu khác vai trong tài liệu, không bấm |

Tài liệu chỉ ghi tên vai cấp xã. Nay ITA hiểu 434 bước còn do người giữ đúng vai ấy ở cấp khác làm (tỉnh, quân khu, Cục…), nên tài khoản các cấp đó không bị báo «Sai vai» oan.

Báo cáo có thêm một dòng cho biết web đang chạy bản nào và đáp án lấy từ bản nào. Hai bản khác nhau thì báo cáo nhắc so lại.

## Chưa làm được

- **Chưa chạy trên web thật.** Mọi kết quả trên là từ app giả và từ việc đọc mã app.
- **86 bước mở hồ sơ mới** và 2 bước gửi không kèm mã hồ sơ: ITA chưa kiểm được, báo cáo ghi «Chưa kiểm».
- **355 bước** chưa dò được địa chỉ lệnh từ mã app. Chạy thật mới biết.
- **Hồ sơ chuyển sang vai khác:** phải đăng nhập vai đó rồi chạy lại, ITA chưa tự nối.
- **Cấp của tài khoản:** ITA so tên vai, chưa so tài khoản cấp nào với hồ sơ cấp nào.

Các việc này chỉ làm tiếp nếu lần chạy thật cho thấy chúng đang cản.

## B5: bạn chạy thật thế nào

**Đọc trước khi chạy.** ITA sẽ bấm và gửi thật, dữ liệu trên web thử sẽ thay đổi và ITA không hoàn tác được. Bước xoá, huỷ, rút được để cuối nhưng vẫn bấm. App có chức năng gửi thư báo việc cho người dùng; tôi chưa biết web thử có bật hay không.

1. Đăng nhập `dqtv.linksafe.vn` bằng tài khoản **Trợ lý Quân lực** cấp xã. Tài liệu giao vai này 220 bước trong 40 quy trình.
2. Mở Console, dán toàn bộ tệp `dist/rieng/ita-dqtv.js`. Console phải hiện dòng «[ita] Đã nạp bản **1.10.11**».
3. Ở tab «Chạy», mục «Bộ cấu hình», chọn **«Ghi thật — theo vai»**. Đừng tích ô «✍ Ghi thật» màu đỏ, đó là đường cũ.
4. Bấm **▶ Chạy**. Hộp xác nhận phải ghi đúng tên miền, tên bạn và vai «Trợ lý Quân lực». Sai một trong ba thì bấm Cancel.
5. Bấm OK và để máy chạy. Mỗi quy trình bấm tối đa 5 bước.
6. Xong thì vào tab «Kết quả», bấm **HTML** để tải báo cáo và gửi lại cho tôi. Xem mục «Ghi thật — theo vai» trước.

**Cách đọc kết quả**

| Kết quả | Nghĩa là |
|---|---|
| Đạt | Gửi được, hồ sơ sang đúng chặng |
| Sai | Web làm khác cả tài liệu lẫn app khai, hoặc máy chủ lỗi, hoặc gửi được khi còn ô bắt buộc trống |
| Cần xem | Tài liệu và app khác nhau, web chậm, hoặc máy chủ không nhận dữ liệu ITA điền |
| Chưa kiểm | ITA không tới được bước đó, có ghi lý do |

## Cần bạn hoặc PM trả lời

1. Khi tài liệu và app khác nhau, ai chốt bên nào đúng?
2. Ô bắt buộc để trống mà màn hình không báo gì: chấm «Cần xem» như hiện nay có được không?

## Tệp liên quan

- Bản ITA để dán: `/home/trungpch/Downloads/ITA-1.7/ITA/dist/rieng/ita-dqtv.js`
- Kế hoạch: `/home/trungpch/Downloads/ITA-1.7/ITA/docs/plans/P008-don-gon-ma-ita/plan.md`
- Bài học rút ra: `/home/trungpch/Downloads/ITA-1.7/ITA/docs/BAI-HOC.md`
- Căn cứ nghiệp vụ: `/home/trungpch/Downloads/ITA-1.7/ITA/du-an/dqtv/CAN-CU-NGHIEP-VU.md`
- Lịch sử thay đổi: `/home/trungpch/Downloads/ITA-1.7/ITA/docs/CHANGELOG.md`

Chưa commit gì. Bản ITA dùng chung và bản PMS không bị sửa.
