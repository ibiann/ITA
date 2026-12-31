# Nguồn riêng ITA DQTV

Thư mục này là bản tách từ `ma-nguon/chung/may` và `ma-nguon/chung/bo-doc` ở phiên bản 1.10.5. Các sửa tiếp theo cho DQTV nằm tại đây. Bản chung và PMS không dùng thư mục này.

Ghi chú trong mã giữ ở đây; bản đóng gói bỏ ghi chú cho nhẹ. Lịch sử bản 3.5–3.26 (gồm nghĩa các nhãn `[S1]`, `[S7]`…) và danh sách lệnh Console nằm ở đầu `ma-nguon/chung/may/00-mo-dau.js`; nhãn `[1.x]`, `[GĐ 8]` tra ở `docs/CHANGELOG.md`; nhãn `[P004 …]` tra ở plan P004.

Đóng gói từ gốc kho:

```bash
python3 ma-nguon/du-an/dqtv/dong_goi.py
```

Để xuất bản thử sang vị trí khác, dùng `--ra /đường/dẫn/ita-dqtv.js`. Công cụ ghép mã DQTV riêng, thư viện axe có sẵn, hồ sơ và dữ liệu DQTV. Bộ v7 tháng 11 không được đóng gói tự động; lưu trong `ma-nguon/du-an/dqtv/tc` để tham khảo. Tài liệu quy trình đóng gói hiện vẫn là bộ 05/11 và cần tiếp tục đối chiếu với app.

Nút **Nạp test case** nhận bộ XLSX H1, CSV v7 hoặc ZIP chứa CSV. Với XLSX H1, ITA đọc sáu trang ca và trang ưu tiên đề xuất nếu có; dữ liệu lưu trong trình duyệt. Dùng `ita.tcH1()` xem tổng số, `ita.tcH1('DQTV-TC-DC-00001')` xem một ca. Kết quả chạy cũ trong tệp là dữ liệu tham khảo; việc nạp không tự chạy, chấm ca hay xác nhận danh sách đề xuất đã được duyệt. Bộ XLSX H1 hợp lệ mới thay bộ H1 trước; tệp lỗi không xoá bộ đang có.

Sau khi gửi thành công một bước và xác nhận đúng chặng, lượt ghi theo vai có thể bổ sung bước mới trên cùng hồ sơ. Bước mới phải có trong tài liệu, được máy chủ cho làm, đúng vai và nằm trong giới hạn bước; nếu sai vai, ITA báo và không bấm. Việc đọc chặng mới phụ thuộc phản hồi của app; chưa đọc hoặc chưa xác nhận được thì không tự đi tiếp.
