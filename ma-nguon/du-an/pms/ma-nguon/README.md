# Nguồn riêng ITA PMS

Nguồn máy kiểm và bộ đọc được chụp từ bản chung 1.10.8 để duy trì bản PMS độc lập. Thay đổi trong thư mục này không cập nhật bản chung hoặc DQTV.

Đóng gói từ gốc kho bằng `python3 -I ma-nguon/du-an/pms/dong_goi.py`. Dùng `--ra <đường-dẫn>` để dựng bản thử. Gói gồm hồ sơ PMS, thư viện axe và `quy-cach.json`; quy cách do người dùng tự nạp sẽ thay quy cách đóng gói.

Quy cách dựa trên `openslides-client/CLAUDE.md` mục 3 của kho PMS, bao gồm mức bo góc 12 px cho thẻ, hộp thoại, ngăn kéo và menu thả. Máy kiểm hiện chỉ so giá trị bo góc, chưa kiểm loại phần tử áp dụng từng mức.

Tài liệu `DOCS/features/README.md` của PMS ghi nhiều đặc tả là bản dự thảo và có các mã thư mục F0xx trùng nhau. Các tài liệu này chưa được chuyển thành bộ ca ITA; không coi việc đóng gói là đã chạy hoặc chấm test case nghiệp vụ. Đọc quyền OpenSlides hiện hiển thị nhóm và quyền máy chủ trả; không suy ra toàn bộ quyền hiệu lực của quản lý đơn vị, trạng thái khóa hoặc các dịch vụ Task/Drive.
