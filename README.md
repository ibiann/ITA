# ITA — Interface Testing Agent

ITA là công cụ kiểm giao diện web, chạy ngay trong trình duyệt. Bạn dán một tệp vào Console, ITA tự mở từng màn, tìm lỗi và xuất báo cáo có ghi căn cứ cho từng kết luận.

ITA ra đời để người đặt hàng phần mềm tự kiểm giao diện trước khi gửi yêu cầu sửa cho bên làm. Công cụ bắt hai loại lỗi: **lỗi của giao diện** (màn sập, chữ bị cắt, ô thiếu nhãn…) và **lỗi quy trình** (thiếu nút, sai bước, sai vai).

**Cách dùng từng bước: [HDSD.md](HDSD.md).**

## Ba bản, ba mục đích

| Bản | Tệp để dán | Số bản | Dùng cho |
|---|---|---|---|
| Chung | [dist/chung/ita.js](dist/chung/ita.js) | 1.10.15 | Web bất kỳ, không kèm dữ liệu dự án |
| PMS | [dist/rieng/ita-pms.js](dist/rieng/ita-pms.js) | 1.10.16-pms | Chỉ `pms.lab.linksafe.vn` |
| DQTV | [dist/rieng/ita-dqtv.js](dist/rieng/ita-dqtv.js) | 1.10.11 | Chỉ `dqtv.linksafe.vn` |

Ba bản có mã nguồn riêng. Sửa bản này không làm đổi bản kia.

## Cách hoạt động

1. **Dán và cài lá chắn.** Lá chắn đứng giữa web và máy chủ. Khi ITA đang kiểm, lệnh ghi dữ liệu bị chặn trước khi gửi đi.
2. **Nhận dữ liệu dự án, nếu có.** Hồ sơ dự án cho biết tên web được phép chạy và lệnh nào chỉ để đọc. Có thêm tài liệu quy trình, quy cách giao diện hay giới hạn ô nhập thì ITA kiểm được nhiều hơn.
3. **Đi qua các màn.** ITA nhận ra tài khoản đang đăng nhập, đi theo menu, mở thẻ, danh sách và form như người dùng.
4. **Kiểm từng màn.** Gồm màn sập, lỗi máy chủ, bố cục, chữ, ô nhập, tìm và lọc, trợ năng, và cách màn phản ứng khi không đọc được dữ liệu.
5. **So với tài liệu quy trình, nếu có.** ITA xem vai này có đúng nút, đúng bước, đúng ô nhập không.
6. **Xuất báo cáo.** Mỗi lỗi có kết luận, căn cứ và màn gặp lỗi. Chỗ không kiểm được thì ghi «Chưa kiểm» kèm lý do, không tính là đạt.

Trang tải lại giữa chừng thì phải dán lại ITA. Trong vòng 6 giờ, đúng tài khoản cũ, ITA chạy tiếp từ chỗ dở.

## Dựa vào đâu để kết luận

ITA chỉ nói «Sai» khi có căn cứ rõ. Căn cứ yếu hơn thì kết luận nhẹ hơn:

| Căn cứ | Kết luận |
|---|---|
| Sự việc thấy được, ví dụ màn sập hoặc máy chủ báo lỗi | Sai |
| Chuẩn WCAG 2.2 mức A và AA, phần lớn đo bằng thư viện axe-core | Sai |
| Tài liệu của chính dự án | Sai |
| Cách làm chung của ít nhất ba hệ thiết kế | Lệch chuẩn |
| Số đông các màn trong cùng web | Không thống nhất |
| Ngưỡng do ITA tự đặt, hoặc ITA không chắc | Cần xem |

## An toàn

- Chỉ chạy trên **môi trường kiểm thử**.
- Bình thường mọi lệnh ghi đều bị chặn. Riêng lệnh POST chỉ để đọc, đã khai trong hồ sơ dự án, thì được đi.
- **Ghi thật** chỉ mở khi hồ sơ dự án có khai và bạn xác nhận. Dữ liệu đã ghi thì ITA không hoàn tác được.
- Giới hạn đã biết: dữ liệu gửi qua WebSocket chỉ bị chặn trong lúc ITA mở form, không bị chặn suốt lần chạy.

## Tình trạng

ITA đang ở giai đoạn **alpha**: đã chạy thật trên DQTV và PMS, tính năng vẫn còn thay đổi. Bộ «Ghi thật — theo vai» của DQTV mới kiểm trên app giả, chưa chạy trên web thật (tính đến 22/12/2026).

## Trong kho có gì

| Thư mục | Chứa gì | Khi nào mở |
|---|---|---|
| [dist/](dist/) | Ba tệp ITA đã đóng gói | Cần tệp để dán |
| [du-an/](du-an/) | Hồ sơ, tài liệu và mã riêng của DQTV, PMS | Làm việc với một dự án |
| [ma-nguon-chung/](ma-nguon-chung/) | Mã của bản chung và công cụ đóng gói dùng cho cả ba bản | Sửa bản chung |
| [kiem/](kiem/) | Bộ bài kiểm của chính ITA | Sau khi sửa mã |
| [docs/](docs/) | Tài liệu: hướng dẫn, lịch sử, bài học | Cần đọc thêm |
| [tool-ai-dqtv/](tool-ai-dqtv/) | Công cụ khác, dùng để kiểm khung hỏi đáp AI của DQTV | Kiểm phần AI |
| [luu-tru/](luu-tru/) | Bản cũ và bản nháp, **không dùng để chạy** | Tra lại lịch sử |

Bên trong `ma-nguon-chung/`: `may` là máy kiểm, `bo-doc` là phần đọc dữ liệu dự án, `cong-cu` là công cụ đóng gói và sinh dữ liệu, `thu-vien` là axe-core.

## Đọc tiếp

- [HDSD.md](HDSD.md): cách chạy, đọc kết quả, xử lý trục trặc, lệnh đóng gói.
- [docs/HUONG-DAN-du-an.md](docs/HUONG-DAN-du-an.md): làm hồ sơ cho một dự án mới.
- [docs/BAI-HOC.md](docs/BAI-HOC.md): đọc trước khi sửa ITA.
- [docs/CHANGELOG.md](docs/CHANGELOG.md): lịch sử từng bản.
- [docs/roadmap-ita-tu-so-khai-den-1.10.md](docs/roadmap-ita-tu-so-khai-den-1.10.md): ITA đã phát triển thế nào.
