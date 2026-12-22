# Case thí điểm: văn bản và giao việc

Đối chiếu mã app trên máy ngày 21/12/2026; chưa chạy trên web. Mã seed chỉ đề xuất tài khoản; phải xác nhận phiên, phạm vi, quan hệ đơn vị và trạng thái hồ sơ thực tế trước khi chạy. Không dùng thông tin mật khẩu trong báo cáo. Mỗi case ghi mã hồ sơ, người làm, đơn vị, trạng thái trước/sau, kết quả giao diện và phản hồi, cùng bằng chứng liên quan.

## Vai và phạm vi cần dựng

Ở cấp xã, workflow văn bản đi khai `drafter: AC-TLQL`, `approver: AC-CHT`, `clerk: AC-NVVT`; workflow văn bản đến khai `operator: AC-NVVT`, `approver: AC-CHT`; workflow nhiệm vụ khai `operator: AC-TLTH`, `commander: AC-CHT`. Nguồn: ba tệp `core/processes/tasking/workflow/{outgoing-document,incoming-document,mission-tasking}.yaml`. Đây là khai báo tĩnh: vai thật còn phụ thuộc cấp hồ sơ, logic dịch vụ, danh sách vai và điều kiện khác.

Ví dụ tài khoản seed tại Đức Thịnh: `tlql.ductinh`, `nvvt.ductinh`, `cht.ductinh`, `tlth.ductinh`; đối chiếu khác xã cùng tỉnh qua `nvvt.ducdong`, khác tỉnh qua `nvvt.quephong`. Không mặc định một tài khoản sai vai chỉ vì tên khác: xác nhận đầy đủ vai và phạm vi của phiên. Cấp tỉnh, quân khu, Cục có văn thư seed như `nvvt.hatinh`, `nvvt.qk4`, `nvvt.cuc`; workflow khai vai văn thư tương ứng cho văn bản đi và đến. Quan hệ cấp trên/cấp dưới phải tra danh mục và hồ sơ cụ thể.

App dùng `roleByLevel`/`roleAtLevel`, trong đó bước có thể theo cấp bản ghi, cấp phiên hoặc trường khai riêng; `rolesAtLevel` có thể ghi đè bảng chung. Xem `libs/process/index.ts` dòng 2638–2644, 2708–2766. Với phát hành, dịch vụ xét vai theo cấp hồ sơ rồi trạng thái, dấu ký và các ô bắt buộc (`tasking/server/read/outgoing-document.ts` dòng 718–767). Không áp một bảng tĩnh cho mọi bước hoặc mọi cấp.

## Ca xấu ưu tiên

| Mã | Tiền điều kiện và thao tác | Kỳ vọng có căn cứ | Nguồn |
|---|---|---|---|
| VB-01 | Văn bản đi đã ký; thử phát hành bằng phiên không có vai cần theo cấp hồ sơ. | Bị từ chối `ROLE_DENIED`; không phát hành. Kiểm số và hồ sơ trước/sau. | `outgoing-document.ts` 718–744 |
| VB-02 | Tài khoản đúng vai phát hành, hồ sơ không ở `SIGNED`. | Bị từ chối `BAD_STATE`; trạng thái và số không đổi. | `outgoing-document.ts` 745–750; `outgoing-document.yaml` 405 |
| VB-03 | Đúng vai và chặng, hồ sơ thiếu dấu ký. Chỉ chạy nếu dựng được hồ sơ hợp lệ cho tình huống này. | Bị từ chối `FACT_MISSING`; không phát hành. | `outgoing-document.ts` 751–755 |
| VB-04 | Đúng vai, chặng và dấu ký; thiếu hình thức gửi hoặc nơi nhận. | Bị từ chối `PARAM_MISSING`; đối chiếu không cấp số hoặc phát hành. | `outgoing-document.ts` 762–767 |
| VB-05 | Văn bản đi chờ ký; người có quyền trả lại. | Trở về `DRAFT`; đối chiếu lý do và khả năng sửa, trình lại. Chỉ kiểm phần có thể quan sát. | `outgoing-document.yaml` 208; hướng dẫn H1 mục 5.2 |
| VB-06 | Phát hành cho đơn vị trong hệ; có cách dựng một lỗi giao tới đơn vị nhận. | Đối chiếu giao dịch thất bại: văn bản, số và bản đến không bị ghi dở. Nếu không dựng được lỗi thì ghi chưa kiểm. | `outgoing-document.ts` 780–797 |
| VB-07 | Văn bản đến có thể đọc nhưng chưa `DISTRIBUTED`; thử ghi nhận nhiệm vụ. | `WRONG_STATE`; không tạo nhiệm vụ. | `mission-tasking.ts` 689–698 |
| VB-08 | Phiên khác phạm vi thử tạo nhiệm vụ từ văn bản đến ngoài phạm vi. | Theo mã truy vấn phạm vi: `NOT_FOUND`, không tạo nhiệm vụ; phải chứng minh hồ sơ ngoài phạm vi thay vì suy từ tên tài khoản. | `mission-tasking.ts` 689–695 |
| VB-09 | Văn bản đến đã có nhiệm vụ mở; xét lại thành không giao nhiệm vụ. | `TASKING_RAISED`; cờ và nhiệm vụ không bị thay đổi. | `incoming-document.ts` 342–356 |
| VB-10 | Văn bản đã phân phối, cờ không giao nhiệm vụ; thử cửa tạo nhiệm vụ. | Dịch vụ ghi rõ cờ không chặn cửa này. So kết quả với yêu cầu được duyệt; không tự coi là lỗi. | `mission-tasking.ts` 699–701 |
| VB-11 | Hai tài khoản cùng vai, khác xã; hồ sơ thuộc xã thứ nhất, ở đúng chặng. | So quyền đọc, danh sách và thao tác theo quy tắc phạm vi cụ thể. Nếu chưa xác định được căn cứ hoặc hồ sơ, ghi chưa kiểm. | Hướng dẫn quản trị H1 mục 4.1, 4.3; workflow và dịch vụ tương ứng |

Sau các ca xấu, dùng số ca thành công cần thiết để tạo trạng thái và đối chiếu chuỗi: phát hành → văn bản đến chờ tiếp nhận → tiếp nhận → phân phối → ghi nhận và phân công nhiệm vụ. Với mỗi trạng thái đã mở, dự kiến chạy axe và lưu kết quả riêng; lỗi tải hoặc thiếu thư viện là chưa kiểm.

## Còn thiếu trước khi tự động chạy

- Chưa xác minh web đang triển khai đúng commit mã nguồn; chưa xác minh tài khoản seed còn đăng nhập được, quan hệ đơn vị hoặc hồ sơ cần thiết.
- Chưa nối đầy đủ action với nút trên màn và điều kiện dịch vụ; bảng ứng viên theo vai không đủ căn cứ để bấm tự động.
- Chưa đo gate ghi, chống lặp, tiếp tục khi sai vai hoặc màn lỗi sau khi thay đổi; phải kiểm bằng ứng dụng giả trước khi chạy ghi theo script.
