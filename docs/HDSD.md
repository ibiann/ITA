# Hướng dẫn sử dụng ITA

ITA mở từng màn của web, tìm lỗi giao diện rồi xuất báo cáo. Có ba bản, mỗi bản một mục đích, **không dùng thay cho nhau**.

## Chọn bản nào

| Bạn đang kiểm | Dán tệp | Kèm sẵn |
|---|---|---|
| Web bất kỳ, chưa có bản riêng | `dist/chung/ita.js` (**bản chung**) | Không có dữ liệu dự án nào |
| PMS: `pms.lab.linksafe.vn` | `dist/rieng/ita-pms.js` (**bản riêng PMS**) | Hồ sơ và quy cách giao diện của PMS |
| DQTV: `dqtv.linksafe.vn` | `dist/rieng/ita-dqtv.js` (**bản riêng DQTV**) | Hồ sơ, tài liệu quy trình, giới hạn ô nhập của DQTV |

Chỉ chạy trên **môi trường kiểm thử**, không chạy trên web đang có người dùng thật.

## Các bước giống nhau ở cả ba bản

1. Đăng nhập web bằng tài khoản kiểm thử.
2. Nhấn **F12**, mở thẻ **Console**.
3. Mở tệp ITA đúng bản, chép toàn bộ, dán vào Console, nhấn **Enter**.
4. Console hiện «[ita] Đã nạp bản …» và bảng điều khiển hiện ở góc phải. Ẩn hoặc hiện bảng: **Alt+Shift+D**.
5. Chọn **Bộ cấu hình** (bảng dưới), bấm **▶ Chạy**.
6. Xong thì mở thẻ **Kết quả** → **Xuất kết quả** → **HTML**.

Tải lại trang thì ITA mất, phải dán lại. Nếu đang chạy dở, bấm **▶ Chạy** để chạy tiếp, hoặc **⟲ Chạy lại từ đầu**.

| Bộ cấu hình | Dùng khi |
|---|---|
| nhanh | Quét định kỳ: chỉ xem bề mặt các màn, không mở form |
| chuẩn (mặc định) | Kiểm thường ngày |
| sâu | Trước khi bàn giao; lâu hơn |
| chỉ kiểm kê trường | Cần danh sách các ô nhập |
| bảo mật | Như «chuẩn», thử thêm chữ tấn công XSS / SQL vào ô nhập |
| Ghi thật — theo vai | Chỉ hiện khi hồ sơ dự án có khai. Đọc mục «Ghi thật» trước |

## Bản chung: `dist/chung/ita.js`

Dùng cho web chưa có bản riêng. Có hai cách.

**Cách 1 — chỉ kiểm giao diện, không cần chuẩn bị gì**
1. Làm các bước ở trên. Khi bấm **▶ Chạy**, ITA hỏi «Kiểm GIAO DIỆN THUẦN trên …?».
2. Xem đúng tên web kiểm thử thì bấm **OK**. Bấm Cancel thì ITA không chạy.
3. ITA kiểm màn sập, lỗi máy chủ, lỗi trang, lộ dữ liệu, trợ năng. Phần quy trình ghi «Chưa kiểm» vì không có tài liệu để so.

Ở cách này mọi lệnh gửi dữ liệu đều bị chặn. Web nào đọc dữ liệu bằng loại lệnh đó thì vài màn có thể trống hoặc báo lỗi; đó không phải lỗi của web.

**Cách 2 — có hồ sơ dự án, kiểm được nhiều hơn**
1. Tạo thư mục `ma-nguon/du-an/<tên>/` có tệp `ho-so.json`. Cách viết: `docs/HUONG-DAN-du-an.md`.
2. Dán ITA, bấm **⇪ Nạp thư mục**, chọn thư mục đó. Chỉ cần nạp lần đầu, trình duyệt nhớ theo từng web.
3. Gõ `ita.duLieu()` trong Console để xem đã nhận những gì. Rồi bấm **▶ Chạy**.

Muốn bỏ dữ liệu đã nạp: gõ `ita.xoaNap()`.

## Bản riêng PMS: `dist/rieng/ita-pms.js`

- Chỉ chạy trên `pms.lab.linksafe.vn`. Dán là chạy, **không cần nạp thư mục**.
- Đăng nhập bằng một tài khoản kiểm thử có tên bắt đầu bằng «ITA» (Thư ký, Chủ tọa, Đại biểu, Không nhóm, Quản trị tổ chức, Quản lý ủy ban). Mỗi vai thấy màn khác nhau, nên muốn đủ thì chạy từng vai.
- Lệch cỡ chữ, bo góc, khoảng cách được so theo quy cách của PMS.

## Bản riêng DQTV: `dist/rieng/ita-dqtv.js`

- Chỉ chạy trên `dqtv.linksafe.vn`. Dán là chạy, **không cần nạp thư mục**. Mỗi tài khoản một vai, chạy từng vai.
- Có so nút, bước và vai với tài liệu quy trình.
- **⇪ Nạp test case** nhận thêm tệp Excel H1. Hiện chỉ để tra cứu, ITA chưa chạy hay chấm các ca này.
- Có bộ «Ghi thật — theo vai». Cách chạy từng bước: `docs/TONG-KET-P008.md`, mục B5. Đến 22/12/2026 bộ này **chưa chạy trên web DQTV thật**.

## Ghi thật: đọc trước khi dùng

Bình thường ITA **chặn mọi lệnh ghi**, chạy xong dữ liệu không đổi. Có hai chỗ mở ghi, chỉ hiện khi hồ sơ dự án có khai:

| Chỗ mở | ITA làm gì |
|---|---|
| Ô đỏ **✍ Ghi thật** | Lệnh ghi không bị chặn trong lần chạy đó; ITA điền và gửi form thật |
| Bộ cấu hình **Ghi thật — theo vai** | Chỉ gửi các bước của vai đang đăng nhập, rồi so với quy trình |

**ITA không hoàn tác được dữ liệu đã ghi.** Trước khi bấm OK ở hộp xác nhận, xem đúng tên web và tên tài khoản. Không chắc thì bấm Cancel.

## Đọc kết quả

| Kết luận | Nghĩa là | Bạn làm gì |
|---|---|---|
| Sai | Có căn cứ rõ là lỗi | Báo lỗi |
| Lệch chuẩn | Không theo chuẩn hoặc quy cách | Xem rồi báo sửa |
| Không thống nhất | Cùng một thứ mà các màn làm khác nhau | Chọn một kiểu, báo sửa |
| Cần xem | ITA thấy lạ nhưng chưa đủ căn cứ | Tự mở màn để quyết |
| Chưa kiểm | ITA không tới được, có ghi lý do | **Không phải là đạt** |
| Đạt | Đã kiểm và đúng | Không cần làm gì |

## Khi gặp trục trặc

| Thấy gì | Làm gì |
|---|---|
| «Không chạy: chưa có hồ sơ dự án» | Bạn đang dùng bản chung: bấm Chạy lại rồi OK, hoặc nạp thư mục dự án |
| Báo sai tên miền | Đang dán bản riêng của dự án khác. Dùng đúng bản ở bảng đầu trang |
| Mất phiên đăng nhập giữa chừng | Đăng nhập lại cùng tài khoản, dán lại ITA, bấm Chạy |
| Muốn dừng | Bấm **■ Dừng** |

## Cho người sửa ITA

Mỗi bản có mã nguồn và lệnh đóng gói riêng. **Được giao sửa bản nào thì chỉ sửa bản đó.** Chạy lệnh từ thư mục gốc.

| Bản | Mã nguồn | Đóng gói | Chạy bộ kiểm |
|---|---|---|---|
| Chung | `ma-nguon/chung/may`, `ma-nguon/chung/bo-doc` | `python3 -I ma-nguon/chung/cong-cu/dong_goi.py --ra dist/chung/ita.js` | `python3 -I ma-nguon/kiem/chay_chung.py` |
| PMS | `ma-nguon/du-an/pms/ma-nguon` | `python3 ma-nguon/du-an/pms/dong_goi.py` | Chưa có lệnh riêng |
| DQTV | `ma-nguon/du-an/dqtv/ma-nguon` | `python3 ma-nguon/du-an/dqtv/dong_goi.py` | `python3 -I ma-nguon/kiem/chay_dqtv.py` |

Sửa xong thì ghi vào `docs/CHANGELOG.md`. Đọc `docs/BAI-HOC.md` trước khi sửa.
