# ĐẶC TẢ YÊU CẦU PHẦN MỀM — PHÂN HỆ 03 MẢNG CÔNG TÁC: MẢNG 1. DÂN QUÂN TỰ VỆ (DQTV) (BG1.2)

| | |
|---|---|
| **Mã tài liệu** | DQTV-SRS-MCT1-v1.0 |
| **Hạng mục bàn giao** | BG1.2 — Đặc tả yêu cầu 03 mảng công tác (Phụ lục 01, mục VIII) |
| **Dự án** | Hệ thống Dân quân tự vệ — Hợp đồng số 01/2026/HĐKT/LANCS-DQA |
| **Phiên bản** | v1.0 |
| **Ngày** | 10/12/2026 |
| **Bên lập** | Bên B |
| **Người lập** | |
| **Người kiểm tra** | |
| **Người phê duyệt** | |

**Lịch sử thay đổi**

| Phiên bản | Ngày | Nội dung | Người thực hiện |
|---|---|---|---|
| v1.0 | 10/12/2026 | Bản đầu, trình Bên A phê duyệt | |

**Tóm tắt số lượng**

| Nội dung | Số lượng |
|---|---|
| Quy trình nghiệp vụ của mảng | 33 |
| Loại hồ sơ | 64 |
| Bước | 809 |
| Mã yêu cầu | 78 |
| Ca sử dụng | 64 |
| Mẫu báo cáo | 17 |

---

## Mục lục

- 1. Giới thiệu
    - 1.1. Mục đích
    - 1.2. Phạm vi
    - 1.3. Thuật ngữ
    - 1.4. Căn cứ
- 2. Tác nhân và vai trò
- 3. Yêu cầu chức năng và quy trình nghiệp vụ
    - 3.0. Danh sách quy trình của mảng
    - 3.1. Yêu cầu chức năng chung của mảng
    - 3.2. Yêu cầu chức năng riêng của mảng
    - 3.3. Đặc tả quy trình nghiệp vụ
    - QT-MCT1-01. Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ
    - QT-MCT1-02. Tuyển chọn vào dân quân tự vệ
    - QT-MCT1-03. Hoàn thành nghĩa vụ tham gia dân quân tự vệ
    - QT-MCT1-04. Công nhận hoàn thành nghĩa vụ quân sự tại ngũ cho dân quân thường trực
    - QT-MCT1-05. Quyết định về một người
    - QT-MCT1-06. Chức vụ của công dân
    - QT-MCT1-07. Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV
    - QT-MCT1-08. Kiện toàn tổ chức, bổ nhiệm, miễn nhiệm chỉ huy
    - QT-MCT1-09. Mở rộng lực lượng dân quân tự vệ
    - QT-MCT1-10. Đào tạo Chỉ huy trưởng Ban CHQS cấp xã
    - QT-MCT1-11. Trình độ đào tạo, bồi dưỡng của cán bộ
    - QT-MCT1-12. Huấn luyện, diễn tập, tập huấn, hội thi
    - QT-MCT1-13. Điều động lực lượng DQTV khi bình thường
    - QT-MCT1-14. Điều động DQTV trong tình trạng đặc biệt
    - QT-MCT1-15. Giải quyết chế độ, chính sách theo hồ sơ từng người
    - QT-MCT1-16. Chi trả chế độ theo đợt
    - QT-MCT1-17. Mức trợ cấp ngày công theo tỉnh
    - QT-MCT1-18. Ngân sách: dự toán, chấp hành, quyết toán
    - QT-MCT1-19. Phong trào thi đua
    - QT-MCT1-20. Khen thưởng
    - QT-MCT1-21. Xử lý kỷ luật dân quân tự vệ
    - QT-MCT1-22. Tiếp công dân, giải quyết đơn khiếu nại, tố cáo, kiến nghị, phản ánh
    - QT-MCT1-23. Nhu cầu, đề nghị bảo đảm vật chất
    - QT-MCT1-24. Mua sắm trang bị
    - QT-MCT1-25. Nhập kho, vào sổ
    - QT-MCT1-26. Cấp phát xuống cấp dưới
    - QT-MCT1-27. Cấp phát, thu hồi cho người, cho đợt
    - QT-MCT1-28. Theo dõi tình trạng, bảo dưỡng, sửa chữa trang bị
    - QT-MCT1-29. Sự cố mất, hỏng, bồi thường
    - QT-MCT1-30. Kiểm kê
    - QT-MCT1-31. Thu hồi, thanh lý, loại biên
    - QT-MCT1-32. Báo cáo định kỳ
    - QT-MCT1-33. Báo cáo đột xuất
    - 3.4. Quy tắc nghiệp vụ chung
- 4. Ca sử dụng
    - UC-MCT1-001. Xử lý hồ sơ "Sổ nghĩa vụ"
    - UC-MCT1-002. Xử lý hồ sơ "Chiến sĩ dân quân tự vệ"
    - UC-MCT1-003. Xử lý hồ sơ "Đăng ký nghĩa vụ quân sự"
    - UC-MCT1-004. Xử lý hồ sơ "Đăng ký quân nhân dự bị"
    - UC-MCT1-005. Xử lý hồ sơ "Dòng quyết định cho thôi, đưa ra khỏi danh sách"
    - UC-MCT1-006. Xử lý hồ sơ "Dòng quyết định kéo dài"
    - UC-MCT1-007. Xử lý hồ sơ "Chương trình huấn luyện"
    - UC-MCT1-008. Xử lý hồ sơ "Kỳ tuyển chọn"
    - UC-MCT1-009. Xử lý hồ sơ "Đợt hoàn thành nghĩa vụ"
    - UC-MCT1-010. Xử lý hồ sơ "Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ"
    - UC-MCT1-011. Xử lý hồ sơ "Dòng quyết định về một người"
    - UC-MCT1-012. Xử lý hồ sơ "Chức vụ của công dân"
    - UC-MCT1-013. Xử lý hồ sơ "Hồ sơ tổ chức lại Ban chỉ huy quân sự cấp xã"
    - UC-MCT1-014. Xử lý hồ sơ "Ban chỉ huy quân sự cấp xã"
    - UC-MCT1-015. Xử lý hồ sơ "Hồ sơ giải thể tổ chức"
    - UC-MCT1-016. Xử lý hồ sơ "Hồ sơ thành lập tổ chức"
    - UC-MCT1-017. Xử lý hồ sơ "Hồ sơ thẩm định dùng chung (nhận, kiểm đủ, thẩm định, thông báo)"
    - UC-MCT1-018. Xử lý hồ sơ "Đơn vị dân quân tự vệ"
    - UC-MCT1-019. Xử lý hồ sơ "Bảng chi trả phụ cấp chức vụ tháng"
    - UC-MCT1-020. Xử lý hồ sơ "Chức vụ chỉ huy dân quân tự vệ"
    - UC-MCT1-021. Xử lý hồ sơ "Nhân sự Ban chỉ huy quân sự cấp xã"
    - UC-MCT1-022. Xử lý hồ sơ "Đợt mở rộng lực lượng"
    - UC-MCT1-023. Xử lý hồ sơ "Học viên đào tạo Chỉ huy trưởng"
    - UC-MCT1-024. Xử lý hồ sơ "Trình độ đào tạo, bồi dưỡng"
    - UC-MCT1-025. Xử lý hồ sơ "Dân quân tham gia huấn luyện do cấp trên tổ chức"
    - UC-MCT1-026. Xử lý hồ sơ "Sự kiện — huấn luyện, hội thi, diễn tập, hội nghị"
    - UC-MCT1-027. Xử lý hồ sơ "Lệnh điều động"
    - UC-MCT1-028. Xử lý hồ sơ "Điều động trong tình trạng đặc biệt"
    - UC-MCT1-029. Xử lý hồ sơ "Hồ sơ chế độ chính sách"
    - UC-MCT1-030. Xử lý hồ sơ "Lần đề nghị khép hồ sơ"
    - UC-MCT1-031. Xử lý hồ sơ "Hồ sơ bồi thường thiệt hại"
    - UC-MCT1-032. Xử lý hồ sơ "Bảng thanh toán trợ cấp"
    - UC-MCT1-033. Xử lý hồ sơ "Phiếu chi"
    - UC-MCT1-034. Xử lý hồ sơ "Danh mục, tham số"
    - UC-MCT1-035. Xử lý hồ sơ "Dự toán ngân sách năm"
    - UC-MCT1-036. Xử lý hồ sơ "Dự toán ngân sách năm"
    - UC-MCT1-037. Xử lý hồ sơ "Đề nghị cấp kinh phí"
    - UC-MCT1-038. Xử lý hồ sơ "Phong trào thi đua"
    - UC-MCT1-039. Xử lý hồ sơ "Một lượt đề nghị huỷ quyết định khen thưởng, thu hồi"
    - UC-MCT1-040. Xử lý hồ sơ "Một vòng xử lý hồ sơ khen thưởng ở cấp trên"
    - UC-MCT1-041. Xử lý hồ sơ "Hồ sơ khen thưởng"
    - UC-MCT1-042. Xử lý hồ sơ "Hồ sơ Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng""
    - UC-MCT1-043. Xử lý hồ sơ "Khiếu nại quyết định kỷ luật"
    - UC-MCT1-044. Xử lý hồ sơ "Lượt trình đề nghị kỷ luật lên cấp có thẩm quyền"
    - UC-MCT1-045. Xử lý hồ sơ "Vụ việc kỷ luật"
    - UC-MCT1-046. Xử lý hồ sơ "Đơn khiếu nại, tố cáo, kiến nghị, phản ánh"
    - UC-MCT1-047. Xử lý hồ sơ "Danh mục bảo đảm"
    - UC-MCT1-048. Xử lý hồ sơ "Đề nghị trang bị"
    - UC-MCT1-049. Xử lý hồ sơ "Đợt mua sắm"
    - UC-MCT1-050. Xử lý hồ sơ "Phiếu nhập kho"
    - UC-MCT1-051. Xử lý hồ sơ "Phiếu nhập kho trang phục"
    - UC-MCT1-052. Xử lý hồ sơ "Đợt cấp phát xuống dưới"
    - UC-MCT1-053. Xử lý hồ sơ "Trang phục cá nhân"
    - UC-MCT1-054. Xử lý hồ sơ "Phiếu cấp phát huấn luyện"
    - UC-MCT1-055. Xử lý hồ sơ "Phiếu xuất kho trang phục"
    - UC-MCT1-056. Xử lý hồ sơ "Trang phục, sao mũ, phù hiệu"
    - UC-MCT1-057. Xử lý hồ sơ "Trang bị, phương tiện"
    - UC-MCT1-058. Xử lý hồ sơ "Sự cố trang phục"
    - UC-MCT1-059. Xử lý hồ sơ "Dòng đếm kiểm kê"
    - UC-MCT1-060. Xử lý hồ sơ "Đợt kiểm kê"
    - UC-MCT1-061. Xử lý hồ sơ "Đợt thu hồi, thanh lý"
    - UC-MCT1-062. Xử lý hồ sơ "Báo cáo định kỳ, đột xuất"
    - UC-MCT1-063. Xử lý hồ sơ "Báo cáo đột xuất"
    - UC-MCT1-064. Xử lý hồ sơ "Yêu cầu báo cáo cấp trên"
- 5. Danh sách mẫu báo cáo
    - 5.1. Bảng chỉ tiêu tự tính của báo cáo định kỳ cấp xã (BC-MCT1-01)
- 6. Thống kê, bảng điều khiển và xuất dữ liệu
    - 6.1. Bảng điều khiển của mảng
    - 6.2. Thống kê, tra cứu
    - 6.3. Xuất tệp
- 7. Yêu cầu phi chức năng
- Phụ lục A. Quy trình cần Bên A xác nhận mảng
- Phụ lục B. Bảng mã yêu cầu

---

## 1. Giới thiệu

### 1.1. Mục đích

Tài liệu đặc tả yêu cầu phần mềm cho mảng công tác Dân quân tự vệ (DQTV) thuộc Phân hệ 03 mảng công tác (Phụ lục 01, mục II.1.2). Tài liệu là hạng mục bàn giao BG1.2 (Phụ lục 01, mục VIII), gồm: tác nhân và vai trò; ca sử dụng; quy tắc nghiệp vụ; luồng nghiệp vụ; danh sách mẫu báo cáo; yêu cầu phi chức năng.
Sau khi Bên A phê duyệt, tài liệu là căn cứ xây dựng, kiểm thử và nghiệm thu mảng công tác này.

### 1.2. Phạm vi

- Các quy trình nghiệp vụ riêng của mảng DQTV (mục 3).
- Quy trình dùng chung với mảng khác: mô tả đầy đủ ở một tài liệu, các tài liệu còn lại dẫn chiếu (mục 3.0).
- Phần dùng chung toàn hệ thống (tài khoản, phân quyền, danh mục, văn bản, cấu hình quy trình, nhật ký) thuộc tài liệu DQTV-SRS-DC (BG1.1). Ứng dụng di động thuộc DQTV-SRS-MOB (BG1.3).

### 1.3. Thuật ngữ

| Thuật ngữ | Nghĩa |
|---|---|
| Hồ sơ | Một đối tượng nghiệp vụ được theo dõi từ khi mở tới khi kết thúc (ví dụ: một lệnh điều động, một khoá bồi dưỡng) |
| Chặng | Trạng thái của hồ sơ. Hồ sơ chỉ chuyển chặng qua một bước được phép |
| Bước | Một việc do người giữ vai thực hiện, hoặc hệ thống tự thực hiện; có thể đổi chặng hoặc giữ chặng |
| Chặng kết thúc | Chặng không còn bước nào chuyển hồ sơ sang chặng khác |
| Đơn vị quản lý hồ sơ | Đơn vị (xã, tỉnh, quân khu, Cục, bộ, ngành, cơ quan, tổ chức) chịu trách nhiệm về hồ sơ |
| Văn bản ký ngoài hệ thống | Văn bản do người không có tài khoản (ví dụ Chủ tịch UBND) ký trên giấy; hệ thống ghi số, ngày, người ký và bản chụp |
| Ban CHQS | Ban chỉ huy quân sự |
| Bộ CHQS | Bộ chỉ huy quân sự |
| DQTV | Dân quân tự vệ |
| GDQP&AN | Giáo dục quốc phòng và an ninh |
| QP&AN | Quốc phòng và an ninh |
| UBND, HĐND | Uỷ ban nhân dân, Hội đồng nhân dân |

### 1.4. Căn cứ

- Hợp đồng số 01/2026/HĐKT/LANCS-DQA và Phụ lục 01: mục II.1.2 (Phân hệ 03 mảng công tác), mục II.1.1 (chức năng dùng chung mà mảng sử dụng), mục IV (yêu cầu phi chức năng), mục VIII dòng BG1.2.
- Tài liệu phân tích nghiệp vụ do Bên A bàn giao và văn bản quy phạm pháp luật đang có hiệu lực của mảng:
    - Luật Dân quân tự vệ số 48/2019/QH14, sửa đổi, bổ sung bởi Luật số 98/2025/QH15
    - Luật Quốc phòng số 22/2018/QH14, sửa đổi, bổ sung bởi Luật số 98/2025/QH15
    - Luật Nghĩa vụ quân sự số 78/2015/QH13, sửa đổi, bổ sung bởi Luật số 98/2025/QH15
    - Luật Thi đua, khen thưởng số 06/2022/QH15; Nghị định số 98/2023/NĐ-CP
    - Nghị định số 72/2020/NĐ-CP quy định chi tiết Luật Dân quân tự vệ về tổ chức xây dựng lực lượng và chế độ, chính sách, sửa đổi, bổ sung bởi Nghị định số 16/2025/NĐ-CP và Nghị định số 220/2025/NĐ-CP
    - Nghị quyết số 66.12/2026/NQ-CP quy định về tổ chức và hoạt động của Ban chỉ huy quân sự cấp xã
    - Thông tư số 93/2024/TT-BQP về thi đua, khen thưởng dân quân tự vệ, sửa đổi, bổ sung bởi Thông tư số 62/2025/TT-BQP
    - Thông tư số 83/2025/TT-BQP sửa đổi, bổ sung một số thông tư của Bộ trưởng Bộ Quốc phòng khi tổ chức chính quyền địa phương hai cấp
    - Luật Khiếu nại số 02/2011/QH13; Luật Tố cáo số 25/2018/QH14; Luật Tiếp công dân số 42/2013/QH13
    - Luật Ngân sách nhà nước hiện hành và văn bản hướng dẫn về ngân sách quốc phòng
    - Nghị định số 30/2020/NĐ-CP về công tác văn thư

Khi văn bản quy định thay đổi, quy trình và quy tắc được cập nhật bằng phiên bản cấu hình mới, gắn văn bản căn cứ và ngày hiệu lực (Phụ lục 01, mục II.1.1 điểm 10).

## 2. Tác nhân và vai trò

Tác nhân là người giữ vai trên hệ thống, hoặc hệ thống tự thực hiện. Một người giữ được nhiều vai. Quyền theo vai, theo đơn vị và theo cấp (Phụ lục 01, mục II.1.1 điểm 2). Quy trình chạy ở nhiều cấp thì vai giải theo cấp của hồ sơ.

| # | Tác nhân | Cấp | Số bước tham gia trong mảng |
|---|---|---|---|
| 1 | Trợ lý Quân lực | Xã | 191 |
| 2 | Chỉ huy trưởng Ban CHQS cấp xã | Xã | 120 |
| 3 | Trợ lý Tác huấn | Xã | 100 |
| 4 | Chính trị viên Ban CHQS cấp xã | Xã | 74 |
| 5 | Bộ CHQS cấp tỉnh | Tỉnh | 60 |
| 6 | Ban Dân quân tự vệ | Theo cấp của hồ sơ | 50 |
| 7 | Nhân viên tài chính kiêm hậu cần | Xã | 49 |
| 8 | Nhân viên quân khí kiêm thủ kho | Xã | 49 |
| 9 | Chỉ huy Bộ CHQS cấp tỉnh | Tỉnh | 41 |
| 10 | Nhân viên văn thư cấp xã | Xã | 36 |
| 11 | Chỉ huy Cục Dân quân tự vệ | Trung ương | 33 |
| 12 | Cán bộ tài chính Bộ CHQS cấp tỉnh | Tỉnh | 18 |
| 13 | Phòng Dân quân tự vệ | Theo cấp của hồ sơ | 13 |
| 14 | quân khu | Quân khu | 13 |
| 15 | Phòng Chính trị | Theo cấp của hồ sơ | 10 |
| 16 | Phòng Kế hoạch tổng hợp | Theo cấp của hồ sơ | 9 |
| 17 | Cục Dân quân tự vệ | Trung ương | 9 |
| 18 | Văn thư Bộ CHQS cấp tỉnh | Tỉnh | 9 |
| 19 | Văn thư quân khu | Quân khu | 5 |
| 20 | Phó Chỉ huy trưởng Ban CHQS cơ quan | Theo cấp của hồ sơ | 1 |
| 21 | tổ chức | Theo cấp của hồ sơ | 1 |
| 22 | Tư lệnh quân khu | Quân khu | 1 |

Người không có tài khoản (Chủ tịch UBND, HĐND, cấp uỷ, cấp có thẩm quyền ngoài hệ thống) tham gia qua văn bản ký ngoài hệ thống; cán bộ trên hệ thống ghi lại kết quả kèm bản chụp.

## 3. Yêu cầu chức năng và quy trình nghiệp vụ

### 3.0. Danh sách quy trình của mảng

| Mã quy trình | Tên quy trình | Nhóm chức năng | Số hồ sơ | Số bước |
|---|---|---|---|---|
| QT-MCT1-01 | Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ | Hồ sơ DQTV theo vòng đời | 7 | 66 |
| QT-MCT1-02 | Tuyển chọn vào dân quân tự vệ | Hồ sơ DQTV theo vòng đời | 1 | 11 |
| QT-MCT1-03 | Hoàn thành nghĩa vụ tham gia dân quân tự vệ | Hồ sơ DQTV theo vòng đời | 1 | 7 |
| QT-MCT1-04 | Công nhận hoàn thành nghĩa vụ quân sự tại ngũ cho dân quân thường trực | Hồ sơ DQTV theo vòng đời | 1 | 10 |
| QT-MCT1-05 | Quyết định về một người | Hồ sơ DQTV theo vòng đời | 1 | 2 |
| QT-MCT1-06 | Chức vụ của công dân | Hồ sơ DQTV theo vòng đời | 1 | 9 |
| QT-MCT1-07 | Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV | Tổ chức, biên chế đơn vị DQTV | 6 | 101 |
| QT-MCT1-08 | Kiện toàn tổ chức, bổ nhiệm, miễn nhiệm chỉ huy | Tổ chức, biên chế đơn vị DQTV | 3 | 83 |
| QT-MCT1-09 | Mở rộng lực lượng dân quân tự vệ | Tổ chức, biên chế đơn vị DQTV | 1 | 9 |
| QT-MCT1-10 | Đào tạo Chỉ huy trưởng Ban CHQS cấp xã | Tổ chức, biên chế đơn vị DQTV | 1 | 16 |
| QT-MCT1-11 | Trình độ đào tạo, bồi dưỡng của cán bộ | Tổ chức, biên chế đơn vị DQTV | 1 | 7 |
| QT-MCT1-12 | Huấn luyện, diễn tập, tập huấn, hội thi | Huấn luyện và hoạt động của lực lượng | 2 | 38 |
| QT-MCT1-13 | Điều động lực lượng DQTV khi bình thường | Huấn luyện và hoạt động của lực lượng | 1 | 26 |
| QT-MCT1-14 | Điều động DQTV trong tình trạng đặc biệt | Huấn luyện và hoạt động của lực lượng | 1 | 15 |
| QT-MCT1-15 | Giải quyết chế độ, chính sách theo hồ sơ từng người | Chế độ chính sách | 3 | 42 |
| QT-MCT1-16 | Chi trả chế độ theo đợt | Chế độ chính sách | 2 | 8 |
| QT-MCT1-17 | Mức trợ cấp ngày công theo tỉnh | Chế độ chính sách | 1 | 5 |
| QT-MCT1-18 | Ngân sách: dự toán, chấp hành, quyết toán | Chế độ chính sách | 3 | 46 |
| QT-MCT1-19 | Phong trào thi đua | Thi đua, khen thưởng, kỷ luật | 1 | 7 |
| QT-MCT1-20 | Khen thưởng | Thi đua, khen thưởng, kỷ luật | 4 | 52 |
| QT-MCT1-21 | Xử lý kỷ luật dân quân tự vệ | Thi đua, khen thưởng, kỷ luật | 3 | 66 |
| QT-MCT1-22 | Tiếp công dân, giải quyết đơn khiếu nại, tố cáo, kiến nghị, phản ánh | Thi đua, khen thưởng, kỷ luật | 1 | 40 |
| QT-MCT1-23 | Nhu cầu, đề nghị bảo đảm vật chất | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 2 | 21 |
| QT-MCT1-24 | Mua sắm trang bị | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 1 | 11 |
| QT-MCT1-25 | Nhập kho, vào sổ | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 2 | 12 |
| QT-MCT1-26 | Cấp phát xuống cấp dưới | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 1 | 6 |
| QT-MCT1-27 | Cấp phát, thu hồi cho người, cho đợt | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 4 | 23 |
| QT-MCT1-28 | Theo dõi tình trạng, bảo dưỡng, sửa chữa trang bị | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 1 | 23 |
| QT-MCT1-29 | Sự cố mất, hỏng, bồi thường | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 1 | 6 |
| QT-MCT1-30 | Kiểm kê | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 2 | 9 |
| QT-MCT1-31 | Thu hồi, thanh lý, loại biên | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | 1 | 7 |
| QT-MCT1-32 | Báo cáo định kỳ | Báo cáo của mảng | 1 | 13 |
| QT-MCT1-33 | Báo cáo đột xuất | Báo cáo của mảng | 2 | 12 |

Cộng: 33 quy trình, 64 loại hồ sơ, 809 bước.

**Quy trình dùng chung, mô tả ở tài liệu khác:**

| Quy trình | Mô tả tại | Mảng sử dụng thế nào |
|---|---|---|
| Kế hoạch, văn kiện | DQTV-SRS-MCT2 | Kế hoạch xây dựng, huấn luyện, hoạt động DQTV; kế hoạch, văn kiện của Ban CHQS cấp xã. |
| Giao chỉ tiêu hai bậc | DQTV-SRS-MCT2 | Chỉ tiêu xây dựng lực lượng, huấn luyện DQTV giao xuống cấp dưới. |
| Thanh tra, kiểm tra, giám sát | DQTV-SRS-MCT2 | Kiểm tra công tác DQTV. |
| Vụ việc ứng phó | DQTV-SRS-MCT2 | Lực lượng DQTV tham gia ứng phó; ngày công làm căn cứ chế độ. |
| Nhiệm vụ trên giao kèm văn bản đến, đi | DQTV-SRS-DC (BG1.1) | Mỗi việc của mảng mở từ văn bản đến hoặc khép bằng văn bản đi. |
| Hồ sơ lưu trữ | DQTV-SRS-DC (BG1.1) | Hồ sơ đã xong tự đưa vào lưu trữ. |
| Tài khoản ứng dụng di động; đề nghị sửa thông tin hồ sơ từ ứng dụng di động | DQTV-SRS-MOB (BG1.3) | Chiến sĩ trong sổ được cấp tài khoản ứng dụng; đề nghị sửa thông tin vào hồ sơ chiến sĩ. |

### 3.1. Yêu cầu chức năng chung của mảng

| Mã | Yêu cầu | Đáp ứng bằng |
|---|---|---|
| YC-MCT1-001 | **Quản lý hồ sơ, dữ liệu nghiệp vụ.** Thêm, sửa, tra cứu, lọc hồ sơ của mảng theo đơn vị, cấp, chặng, thời gian. Màn sửa mở sẵn giá trị đang có. Dữ liệu đã có trên hệ thống không bắt nhập lại ở bước, cấp hoặc phân hệ khác. Không xoá hồ sơ đã phát sinh nghiệp vụ; chỉ huỷ hoặc kết thúc có lý do. | Mọi quy trình mục 3.3 |
| YC-MCT1-002 | **Lập kế hoạch và theo dõi thực hiện.** Lập kế hoạch của mảng, giao chỉ tiêu xuống cấp dưới, theo dõi số thực hiện so với chỉ tiêu theo kỳ. | Kế hoạch, văn kiện; Giao chỉ tiêu (DQTV-SRS-MCT2) |
| YC-MCT1-003 | **Quy trình xử lý và phê duyệt.** Mỗi hồ sơ đi theo bảng bước mục 3.3: đúng vai, đúng đơn vị, đúng chặng; trình, duyệt, trả lại, từ chối, chuyển tiếp, ký; ghi nhận văn bản ký ngoài hệ thống. Bước, người xử lý và điều kiện chuyển chặng cấu hình được bằng tệp cấu hình, không sửa mã nguồn (Phụ lục 01, mục I, đoạn "Cấu hình bằng tệp"). | Mọi quy trình mục 3.3 |
| YC-MCT1-004 | **Báo cáo theo mẫu quy định.** Báo cáo định kỳ, báo cáo đột xuất lập trên hệ thống theo mục 5. Báo cáo định kỳ cấp xã có bảng chỉ tiêu do hệ thống tự tính từ dữ liệu (mục 5.1); cán bộ đối chiếu rồi chốt, số đã chốt giữ nguyên. Báo cáo cấp tỉnh ghi số đơn vị cấp dưới đã nộp, chưa nộp. Văn bản báo cáo do cán bộ soạn, tải lên PDF để trình ký, phát hành; bản đã ký tải về được. | Mục 5, mục 6 |
| YC-MCT1-005 | **Thống kê, bảng điều khiển của mảng.** Bảng điều khiển riêng của mảng theo các chỉ tiêu tại mục 6.1; lọc theo đơn vị, cấp, kỳ. | Mục 6 |

### 3.2. Yêu cầu chức năng riêng của mảng

| Mã | Yêu cầu (Phụ lục 01, mục II.1.2) | Quy trình đáp ứng |
|---|---|---|
| YC-MCT1-006 | Hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV) | QT-MCT1-01, QT-MCT1-02, QT-MCT1-03, QT-MCT1-04, QT-MCT1-05, QT-MCT1-06 |
| YC-MCT1-007 | Tổ chức, biên chế đơn vị DQTV | QT-MCT1-07, QT-MCT1-08, QT-MCT1-09, QT-MCT1-10, QT-MCT1-11 |
| YC-MCT1-008 | Kế hoạch và kết quả huấn luyện, điểm danh huấn luyện | QT-MCT1-12, QT-MCT1-13, QT-MCT1-14 |
| YC-MCT1-009 | Chế độ chính sách | QT-MCT1-15, QT-MCT1-16, QT-MCT1-17, QT-MCT1-18 |
| YC-MCT1-010 | Khen thưởng, kỷ luật | QT-MCT1-19, QT-MCT1-20, QT-MCT1-21, QT-MCT1-22 |
| YC-MCT1-011 | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | QT-MCT1-23, QT-MCT1-24, QT-MCT1-25, QT-MCT1-26, QT-MCT1-27, QT-MCT1-28, QT-MCT1-29, QT-MCT1-30, QT-MCT1-31 |

### 3.3. Đặc tả quy trình nghiệp vụ

Mỗi quy trình gồm: mục đích; căn cứ; tác nhân; với từng loại hồ sơ: các chặng, luồng chính (sơ đồ BPMN dạng rút gọn), bảng bước (luồng đầy đủ: ai làm, từ chặng nào, sang chặng nào, điều kiện chuyển, dữ liệu bắt buộc) và kết quả. Mỗi quy trình có một mã yêu cầu riêng.

### QT-MCT1-01. Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ

**Mã yêu cầu:** YC-MCT1-012.

**Mục đích.** Quản lý sổ nghĩa vụ của công dân và hồ sơ chiến sĩ DQTV từ khi vào lực lượng tới khi hoàn thành nghĩa vụ, thôi hoặc ra khỏi danh sách; ghi quyết định kéo dài, cho thôi; danh mục chương trình huấn luyện. Sổ đăng ký nghĩa vụ quân sự và quân nhân dự bị dùng chung với mảng CTQP.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV).

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 8, 9, 10, 11, 12, 13, 15, 16, 28, 46); Thông tư số 10/2026/TT-BGDĐT (Điều 13); Luật số 53/2019/QH14 (Điều 3); Luật số 78/2015/QH13 (Điều 16, 17, 18, 19, 27, 34, 42, 44, 45); Luật số 98/2025/QH15 (Điều 4); Luật số 98/2025 (Điều 10); Nghị định số 72/2020/NĐ-CP (Điều 14); Nghị định số 218/2025/NĐ-CP (Điều 17); Nghị định số 220/2025/NĐ-CP (Điều 7); Thông tư số 69/2020/TT-BQP (Điều 6); và các văn bản khác nêu tại mục 1.4.

**Hồ sơ quy trình quản lý:** *Sổ nghĩa vụ* (28 bước); *Chiến sĩ dân quân tự vệ* (16 bước); *Đăng ký nghĩa vụ quân sự* (7 bước); *Đăng ký quân nhân dự bị* (7 bước); *Dòng quyết định cho thôi, đưa ra khỏi danh sách* (3 bước); *Dòng quyết định kéo dài* (3 bước); *Chương trình huấn luyện* (2 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 42 | Cập nhật sổ theo dữ liệu dân cư; Dựng hồ sơ người từ danh sách bồi dưỡng; Vào sổ nghĩa vụ từ danh sách bồi dưỡng; Rời sổ vì quá độ tuổi — người trong danh sách bồi dưỡng |
| Chỉ huy trưởng Ban CHQS cấp xã | 22 | Cho tạm hoãn thực hiện nghĩa vụ; Đối chiếu quyết định đã ký; Đánh dấu quyết định đã dùng; Ghi miễn |
| Chỉ huy Cục Dân quân tự vệ | 2 | Ghi chương trình bắt đầu hiệu lực; Đánh dấu chương trình đã bị thay thế |

#### QT-MCT1-01.1. Hồ sơ "Sổ nghĩa vụ"

**Các chặng:** Trong sổ · Đã khám sức khoẻ · Tạm hoãn · Được miễn · Đang tại ngũ · Đã rời sổ · Trong danh sách bồi dưỡng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Cập nhật sổ theo dữ liệu dân cư] → *Trong sổ* → [Cho tạm hoãn thực hiện nghĩa vụ] → *Tạm hoãn* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Cập nhật sổ theo dữ liệu dân cư | Trợ lý Quân lực | (mở hồ sơ) | Trong sổ | Bắt buộc nhập: ngày ghi vào sổ nghĩa vụ |
| 2 | Dựng hồ sơ người từ danh sách bồi dưỡng | Trợ lý Quân lực | (mở hồ sơ) | Trong danh sách bồi dưỡng | Bắt buộc nhập: công dân, họ và tên, mã xã, ngày hồ sơ người được dựng từ danh sách bồi dưỡng kiến thức QP&AN |
| 3 | Vào sổ nghĩa vụ từ danh sách bồi dưỡng | Trợ lý Quân lực | Trong danh sách bồi dưỡng | Trong sổ | Bắt buộc nhập: ngày ghi vào sổ nghĩa vụ |
| 4 | Rời sổ vì quá độ tuổi — người trong danh sách bồi dưỡng | Trợ lý Quân lực | Trong danh sách bồi dưỡng | Đã rời sổ |  |
| 5 | Nhận danh sách quân nhân dự bị | Trợ lý Quân lực | (mở hồ sơ) | Trong sổ | Bắt buộc nhập: ngày ghi vào sổ nghĩa vụ |
| 6 | Tiếp nhận đơn xin tạm hoãn của công dân | Trợ lý Quân lực | Trong sổ, Đã khám sức khoẻ | giữ chặng | Bắt buộc nhập: ngày công dân nộp đơn đề nghị tạm hoãn, đơn xin tạm hoãn của công dân; Làm lặp được |
| 7 | Cho tạm hoãn thực hiện nghĩa vụ | Chỉ huy trưởng Ban CHQS cấp xã | Đã khám sức khoẻ, Trong sổ | Tạm hoãn | Chặn khi Chưa có đơn xin tạm hoãn của công dân — tiếp nhận đơn trước, kèm ảnh bản gốc |
| 8 | Kết thúc thời gian tạm hoãn | Trợ lý Quân lực | Tạm hoãn | Trong sổ |  |
| 9 | Xác nhận quyết định miễn, tạm hoãn đã ký, đính kèm ảnh | Trợ lý Quân lực | Trong sổ, Đã khám sức khoẻ | giữ chặng | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 10 | Đối chiếu quyết định đã ký | Chỉ huy trưởng Ban CHQS cấp xã | Trong sổ, Đã khám sức khoẻ | giữ chặng | Làm lặp được |
| 11 | Đánh dấu quyết định đã dùng | Chỉ huy trưởng Ban CHQS cấp xã | Tạm hoãn, Được miễn, Đã rời sổ | giữ chặng | Làm lặp được |
| 12 | Ghi miễn | Chỉ huy trưởng Ban CHQS cấp xã | Trong sổ, Đã khám sức khoẻ | Được miễn |  |
| 13 | Ghi miễn đăng ký | Chỉ huy trưởng Ban CHQS cấp xã | Trong sổ, Đã khám sức khoẻ, Tạm hoãn | Đã rời sổ |  |
| 14 | Hết căn cứ miễn, đưa về sổ | Chỉ huy trưởng Ban CHQS cấp xã | Được miễn | Trong sổ | Bắt buộc nhập: vì sao hết căn cứ miễn, ảnh chụp giấy làm căn cứ hết miễn |
| 15 | Ghi quyết định kéo dài độ tuổi | Chỉ huy trưởng Ban CHQS cấp xã | Trong sổ, Đã khám sức khoẻ, Tạm hoãn | giữ chặng | Bắt buộc nhập: kéo dài độ tuổi thực hiện nghĩa vụ tới hết ngày này, văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 16 | Ghi kết quả khám tuyển chọn | Trợ lý Quân lực | Trong sổ | Đã khám sức khoẻ | Bắt buộc nhập: kết quả khám sức khoẻ, ngày khám sức khoẻ, ảnh chụp giấy xác nhận sức khoẻ của cơ sở y tế cho lượt khám này |
| 17 | Kết nạp từ kỳ tuyển chọn | Chỉ huy trưởng Ban CHQS cấp xã | Đã khám sức khoẻ | Trong sổ |  |
| 18 | Trả người không kết nạp về sổ khi kỳ tuyển chọn khép | Chỉ huy trưởng Ban CHQS cấp xã | Đã khám sức khoẻ | Trong sổ |  |
| 19 | Ghi đơn vị dự kiến cho người đã khám | Trợ lý Quân lực | Đã khám sức khoẻ | giữ chặng | Bắt buộc nhập: đơn vị; Làm lặp được |
| 20 | Đưa ra khỏi sổ | Trợ lý Quân lực | Trong sổ, Đã khám sức khoẻ, Tạm hoãn, Được miễn | Đã rời sổ | Bắt buộc nhập: căn cứ rời sổ |
| 21 | Đưa ra khỏi sổ vì đã chết | Chỉ huy trưởng Ban CHQS cấp xã | Trong sổ, Đã khám sức khoẻ, Tạm hoãn, Được miễn | Đã rời sổ |  |
| 22 | Ghi quyết định đưa ra khỏi sổ — người đang tại ngũ đã chết | Trợ lý Quân lực | Đang tại ngũ | Đã rời sổ | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 23 | Sang chặng Đang tại ngũ — giao quân | Trợ lý Quân lực | Trong sổ, Đã khám sức khoẻ, Tạm hoãn, Được miễn | Đang tại ngũ | Bắt buộc nhập: ngày vào tại ngũ |
| 24 | Sang chặng Đang tại ngũ — trúng tuyển trường Quân đội | Trợ lý Quân lực | Trong sổ, Đã khám sức khoẻ, Tạm hoãn, Được miễn | Đang tại ngũ | Bắt buộc nhập: ngày vào tại ngũ |
| 25 | Sang chặng Đang tại ngũ — hiện trạng khi đưa hệ vào dùng | Trợ lý Quân lực | Trong sổ, Đã khám sức khoẻ, Tạm hoãn, Được miễn | Đang tại ngũ | Bắt buộc nhập: ngày vào tại ngũ |
| 26 | Về lại sổ — xuất ngũ | Trợ lý Quân lực | Đang tại ngũ | Trong sổ | Bắt buộc nhập: ngày thôi tại ngũ về lại sổ |
| 27 | Về lại sổ — đơn vị nhận quân trả về | Trợ lý Quân lực | Đang tại ngũ | Trong sổ | Bắt buộc nhập: ngày thôi tại ngũ về lại sổ |
| 28 | Đưa vào lại sổ | Trợ lý Quân lực | Đã rời sổ | Trong sổ | Bắt buộc nhập: ngày đưa vào lại sổ, ảnh chụp giấy làm căn cứ đưa vào lại sổ |

**Kết quả:** hồ sơ "Sổ nghĩa vụ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-01.2. Hồ sơ "Chiến sĩ dân quân tự vệ"

**Các chặng:** Đang thực hiện nghĩa vụ · Đã hoàn thành nghĩa vụ · Đã thôi trước thời hạn · Đã đưa ra khỏi danh sách · Đã hết căn cứ đưa ra.

**Chặng kết thúc:** Đã hoàn thành nghĩa vụ · Đã thôi trước thời hạn · Đã hết căn cứ đưa ra.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Kết nạp từ sổ nghĩa vụ] → *Đang thực hiện nghĩa vụ* → [Đưa ra khỏi danh sách dân quân tự vệ] → *Đã đưa ra khỏi danh sách* → [Ghi hết căn cứ đưa ra khỏi danh sách] → *Đã hết căn cứ đưa ra* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Kết nạp từ sổ nghĩa vụ | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đang thực hiện nghĩa vụ | Bắt buộc nhập: công dân, chỉ tiêu kế hoạch, đơn vị, ngày bắt đầu thực hiện nghĩa vụ |
| 2 | Kết nạp trong đợt mở rộng lực lượng | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đang thực hiện nghĩa vụ | Bắt buộc nhập: công dân, đơn vị, ngày bắt đầu thực hiện nghĩa vụ, lần tham gia này vào từ nhóm nguồn nào khi mở rộng lực lượng |
| 3 | Xác nhận quyết định đã ký, đính kèm ảnh | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chỉ huy trưởng Bộ CHQS cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: chiến sĩ, văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 4 | Chuyển sang đơn vị khác | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng | Bắt buộc nhập: chiến sĩ, đơn vị; Làm lặp được |
| 5 | Ghi nhận tai nạn khi làm nhiệm vụ | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng | Bắt buộc nhập: chiến sĩ, ngày xảy ra vụ tai nạn GẦN NHẤT, diễn biến vụ GẦN NHẤT; Làm lặp được |
| 6 | Cho thôi thực hiện nghĩa vụ trước thời hạn | Chỉ huy trưởng Ban CHQS cấp xã | Đang thực hiện nghĩa vụ | Đã thôi trước thời hạn | Bắt buộc nhập: chiến sĩ, ngày hoàn thành nghĩa vụ |
| 7 | Đưa ra khỏi danh sách dân quân tự vệ | Chỉ huy trưởng Ban CHQS cấp xã | Đang thực hiện nghĩa vụ | Đã đưa ra khỏi danh sách | Bắt buộc nhập: chiến sĩ, ngày hoàn thành nghĩa vụ |
| 8 | Cắm cờ chờ quyết định cho thôi, đưa ra khỏi danh sách | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng | Chặn khi Lần tham gia này đã có cờ chờ quyết định cho thôi, đưa ra khỏi danh sách; Bắt buộc nhập: căn cứ cho thôi / đưa ra vừa phát sinh trên hệ, ngày hệ cắm cờ chờ quyết định cho thôi / đưa ra |
| 9 | Gỡ cờ chờ quyết định cho thôi — căn cứ không còn | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng | Chặn khi Lần tham gia này không có cờ chờ quyết định cho thôi, đưa ra |
| 10 | Hoàn thành nghĩa vụ theo đợt | Chỉ huy trưởng Ban CHQS cấp xã | Đang thực hiện nghĩa vụ | Đã hoàn thành nghĩa vụ | Bắt buộc nhập: ngày hoàn thành nghĩa vụ |
| 11 | Ghi nhận tạm vắng | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng | Bắt buộc nhập: chiến sĩ, tạm vắng từ ngày, lý do tạm vắng; Làm lặp được |
| 12 | Kết thúc tạm vắng, trở lại đơn vị | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng | Bắt buộc nhập: chiến sĩ, ngày thực tế trở lại |
| 13 | Đề nghị khen thưởng | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng | Bắt buộc nhập: chiến sĩ, ngày đề nghị khen thưởng, danh hiệu, hình thức khen thưởng đề nghị, thành tích đề nghị khen thưởng; Làm lặp được |
| 14 | Kéo dài độ tuổi, thời hạn thực hiện nghĩa vụ | Chỉ huy trưởng Ban CHQS cấp xã | Đang thực hiện nghĩa vụ | giữ chặng | Bắt buộc nhập: chiến sĩ, ngày quyết định kéo dài; Làm lặp được |
| 15 | Ghi hết căn cứ đưa ra khỏi danh sách | Trợ lý Quân lực | Đã đưa ra khỏi danh sách | Đã hết căn cứ đưa ra | Bắt buộc nhập: chiến sĩ, ngày hết căn cứ đưa ra khỏi danh sách |
| 16 | Đề nghị xử lý vi phạm tự ý thôi nghĩa vụ | Trợ lý Quân lực | Đang thực hiện nghĩa vụ | giữ chặng |  |

**Kết quả:** hồ sơ "Chiến sĩ dân quân tự vệ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-01.3. Hồ sơ "Đăng ký nghĩa vụ quân sự"

**Các chặng:** Đã báo danh sách · Đã gọi đăng ký · Đã đăng ký · Đang chuyển đi · Đã đưa ra khỏi đăng ký.

**Chặng kết thúc:** Đã đưa ra khỏi đăng ký.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Báo danh sách công dân đến tuổi đăng ký] → *Đã báo danh sách* → [Đưa ra khỏi đăng ký nghĩa vụ quân sự] → *Đã đưa ra khỏi đăng ký* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Báo danh sách công dân đến tuổi đăng ký | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đã báo danh sách | Bắt buộc nhập: công dân, bản danh sách công dân đến tuổi đăng ký đã báo cấp trên |
| 2 | Ghi quyết định gọi đăng ký | Trợ lý Quân lực | Đã báo danh sách | Đã gọi đăng ký | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 3 | Đăng ký, cấp giấy chứng nhận | Trợ lý Quân lực | Đã gọi đăng ký | Đã đăng ký | Bắt buộc nhập: số giấy chứng nhận đăng ký, hình thức đăng ký |
| 4 | Báo cáo kết quả đăng ký | Chỉ huy trưởng Ban CHQS cấp xã | Đã đăng ký, Đã gọi đăng ký | giữ chặng | Làm lặp được |
| 5 | Chuyển đăng ký đi xã khác | Trợ lý Quân lực | Đã đăng ký | Đang chuyển đi | Bắt buộc nhập: mã xã nơi công dân chuyển đến, số giấy giới thiệu di chuyển nơi đi cấp khi chuyển đăng ký |
| 6 | Nhận đăng ký chuyển đến | Trợ lý Quân lực | Đang chuyển đi | Đã đăng ký | Bắt buộc nhập: số giấy giới thiệu di chuyển công dân xuất trình ở xã nơi đến, công dân đến đăng ký ở xã nơi đến trực tiếp hay trực tuyến |
| 7 | Đưa ra khỏi đăng ký nghĩa vụ quân sự | Trợ lý Quân lực | Đã báo danh sách, Đã gọi đăng ký, Đã đăng ký, Đang chuyển đi | Đã đưa ra khỏi đăng ký | Bắt buộc nhập: căn cứ đưa ra khỏi đăng ký, văn bản đến (chọn từ sổ văn bản đến) |

**Kết quả:** hồ sơ "Đăng ký nghĩa vụ quân sự" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-01.4. Hồ sơ "Đăng ký quân nhân dự bị"

**Các chặng:** Đã đăng ký · Đã đưa ra khỏi sổ.

**Chặng kết thúc:** Đã đưa ra khỏi sổ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Vào sổ quân nhân dự bị từ xuất ngũ] → *Đã đăng ký* → [Đưa ra khỏi sổ quân nhân dự bị] → *Đã đưa ra khỏi sổ* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Vào sổ quân nhân dự bị từ xuất ngũ | Trợ lý Quân lực | (mở hồ sơ) | Đã đăng ký | Bắt buộc nhập: ngày đăng ký ngạch dự bị, số giấy chứng nhận đăng ký quân nhân dự bị, bản quét phiếu quân nhân dự bị |
| 2 | Đăng ký quân nhân dự bị | Trợ lý Quân lực | (mở hồ sơ) | Đã đăng ký | Bắt buộc nhập: ngày đăng ký ngạch dự bị, số giấy chứng nhận đăng ký quân nhân dự bị, bản quét phiếu quân nhân dự bị |
| 3 | Nhận quân nhân dự bị chuyển đến | Trợ lý Quân lực | (mở hồ sơ) | Đã đăng ký | Bắt buộc nhập: ngày đăng ký ngạch dự bị, số giấy chứng nhận đăng ký quân nhân dự bị, bản quét phiếu quân nhân dự bị |
| 4 | Đưa ra khỏi sổ quân nhân dự bị | Trợ lý Quân lực | Đã đăng ký | Đã đưa ra khỏi sổ | Bắt buộc nhập: căn cứ đưa ra khỏi sổ quân nhân dự bị, văn bản đến (chọn từ sổ văn bản đến) |
| 5 | Đóng sổ quân nhân dự bị khi chuyển đi | Trợ lý Quân lực | Đã đăng ký | Đã đưa ra khỏi sổ | Bắt buộc nhập: ảnh chụp giấy làm căn cứ đưa ra |
| 6 | Ghi thời gian đã huấn luyện trước khi có hệ | Trợ lý Quân lực | Đã đăng ký | giữ chặng | Bắt buộc nhập: số tháng đã huấn luyện trước khi có hệ, căn cứ: phiếu quân nhân dự bị, sổ đăng ký, quyết định gọi huấn luyện… |
| 7 | Ghi người đã chết — mở việc trình Chủ tịch xã quyết định | Trợ lý Quân lực | Đã đăng ký | giữ chặng | Chặn khi dòng này đã ghi người đã chết — việc trình Chủ tịch xã quyết định đã mở; Bắt buộc nhập: ngày có xác nhận công dân chết của cấp có thẩm quyền, giấy xác nhận công dân chết mà hệ đã thấy |

**Kết quả:** hồ sơ "Đăng ký quân nhân dự bị" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-01.5. Hồ sơ "Dòng quyết định cho thôi, đưa ra khỏi danh sách"

**Các chặng:** Đã ghi · Đã đối chiếu · Đã áp dụng.

**Chặng kết thúc:** Đã áp dụng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi quyết định cho thôi, đưa ra khỏi danh sách] → *Đã ghi* → [Đối chiếu quyết định cho thôi, đưa ra khỏi danh sách] → *Đã đối chiếu* → [Đánh dấu đã áp dụng] → *Đã áp dụng* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi quyết định cho thôi, đưa ra khỏi danh sách | Trợ lý Quân lực | (mở hồ sơ) | Đã ghi | Bắt buộc nhập: cho thôi trước thời hạn (Đ.12 k1) hay đưa ra khỏi danh sách (Đ.12 k2), trường hợp của người này ghi trong quyết định, điểm căn cứ ghi trên quyết định, văn bản đến (chọn từ sổ văn bản đến), trường hợp dựa trên chứng cứ nào |
| 2 | Đối chiếu quyết định cho thôi, đưa ra khỏi danh sách | Chỉ huy trưởng Ban CHQS cấp xã | Đã ghi | Đã đối chiếu |  |
| 3 | Đánh dấu đã áp dụng | Chỉ huy trưởng Ban CHQS cấp xã | Đã đối chiếu | Đã áp dụng |  |

**Kết quả:** hồ sơ "Dòng quyết định cho thôi, đưa ra khỏi danh sách" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-01.6. Hồ sơ "Dòng quyết định kéo dài"

**Các chặng:** Đã ghi · Đã đối chiếu · Đã áp dụng.

**Chặng kết thúc:** Đã áp dụng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi quyết định kéo dài] → *Đã ghi* → [Đối chiếu quyết định kéo dài] → *Đã đối chiếu* → [Đánh dấu đã áp dụng] → *Đã áp dụng* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi quyết định kéo dài | Trợ lý Quân lực | (mở hồ sơ) | Đã ghi | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), hạn mới của người này, nhóm của người này |
| 2 | Đối chiếu quyết định kéo dài | Chỉ huy trưởng Ban CHQS cấp xã | Đã ghi | Đã đối chiếu |  |
| 3 | Đánh dấu đã áp dụng | Chỉ huy trưởng Ban CHQS cấp xã | Đã đối chiếu | Đã áp dụng |  |

**Kết quả:** hồ sơ "Dòng quyết định kéo dài" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-01.7. Hồ sơ "Chương trình huấn luyện"

**Các chặng:** Đang hiệu lực · Đã bị thay thế.

**Chặng kết thúc:** Đã bị thay thế.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi chương trình bắt đầu hiệu lực] → *Đang hiệu lực* → [Đánh dấu chương trình đã bị thay thế] → *Đã bị thay thế* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi chương trình bắt đầu hiệu lực | Chỉ huy Cục Dân quân tự vệ | (mở hồ sơ) | Đang hiệu lực | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), chương trình áp dụng cho đối tượng nào, phụ lục ban hành chương trình, thứ tự nội dung trong chương trình, tên nội dung huấn luyện, cấp tổ chức huấn luyện nội dung này, … |
| 2 | Đánh dấu chương trình đã bị thay thế | Chỉ huy Cục Dân quân tự vệ | Đang hiệu lực | Đã bị thay thế |  |

**Kết quả:** hồ sơ "Chương trình huấn luyện" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-02. Tuyển chọn vào dân quân tự vệ

**Mã yêu cầu:** YC-MCT1-013.

**Mục đích.** Tổ chức kỳ tuyển chọn công dân vào DQTV: xét, khám, trình quyết định, đối chiếu và khép kỳ; người trúng tuyển vào sổ chiến sĩ.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV).

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 10); Nghị quyết số 66.12/2026 (Điều 4); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19); Luật số 98/2025.

**Hồ sơ quy trình quản lý:** *Kỳ tuyển chọn* (11 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 8 | Mở kỳ tuyển chọn; Đưa vào diện xét tuyển chọn; Chốt danh sách, chuyển sang khám sức khoẻ; Ghi kết quả khám của kỳ |
| Nhân viên văn thư cấp xã | 1 | Gửi Chủ tịch Uỷ ban nhân dân cấp xã |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Đối chiếu bản ký gốc; Kết nạp vào Dân quân tự vệ |

#### QT-MCT1-02.1. Hồ sơ "Kỳ tuyển chọn"

**Các chặng:** Đang xét · Đang khám · Đã trình ký · Đã có quyết định · Đã đối chiếu · Đã khép kỳ.

**Chặng kết thúc:** Đã khép kỳ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở kỳ tuyển chọn] → *Đang xét* → [Chốt danh sách, chuyển sang khám sức khoẻ] → *Đang khám* → [Gửi Chủ tịch Uỷ ban nhân dân cấp xã] → *Đã trình ký* → [Ghi quyết định tuyển chọn đã ký, đính kèm ảnh] → *Đã có quyết định* → [Đối chiếu bản ký gốc] → *Đã đối chiếu* → [Kết nạp vào Dân quân tự vệ] → *Đã khép kỳ* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở kỳ tuyển chọn | Trợ lý Quân lực | (mở hồ sơ) | Đang xét | Bắt buộc nhập: năm của kỳ, ngày mở kỳ, chỉ tiêu kế hoạch, nhiệm vụ được giao |
| 2 | Đưa vào diện xét tuyển chọn | Trợ lý Quân lực | Đang xét | giữ chặng | Làm lặp được |
| 3 | Chốt danh sách, chuyển sang khám sức khoẻ | Trợ lý Quân lực | Đang xét | Đang khám |  |
| 4 | Ghi kết quả khám của kỳ | Trợ lý Quân lực | Đang khám | giữ chặng | Làm lặp được |
| 5 | Ghi đơn vị cho người trong kỳ | Trợ lý Quân lực | Đang khám | giữ chặng | Làm lặp được |
| 6 | Trình ký tờ trình tuyển chọn | Trợ lý Quân lực | Đang khám | giữ chặng |  |
| 7 | Gửi Chủ tịch Uỷ ban nhân dân cấp xã | Nhân viên văn thư cấp xã | Đang khám | Đã trình ký |  |
| 8 | Ghi quyết định tuyển chọn đã ký, đính kèm ảnh | Trợ lý Quân lực | Đã trình ký | Đã có quyết định | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Người đứng đầu cơ quan, tổ chức; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), chức danh người ký quyết định công nhận vào DQTV |
| 9 | Đối chiếu bản ký gốc | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định | Đã đối chiếu | Phải có văn bản quyết định đã ký |
| 10 | Đổi đơn vị dự kiến cho người vướng đơn vị giải thể | Trợ lý Quân lực | Đã đối chiếu | giữ chặng | Làm lặp được |
| 11 | Kết nạp vào Dân quân tự vệ | Chỉ huy trưởng Ban CHQS cấp xã | Đã đối chiếu | Đã khép kỳ | Phải có văn bản quyết định đã ký |

**Kết quả:** hồ sơ "Kỳ tuyển chọn" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-03. Hoàn thành nghĩa vụ tham gia dân quân tự vệ

**Mã yêu cầu:** YC-MCT1-014.

**Mục đích.** Lập đợt công nhận hoàn thành nghĩa vụ tham gia DQTV cho nhiều chiến sĩ, trình UBND quyết định, ghi kết quả vào hồ sơ từng người.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV).

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 8, 13); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19).

**Hồ sơ quy trình quản lý:** *Đợt hoàn thành nghĩa vụ* (7 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 4 | Lập đợt hoàn thành nghĩa vụ; Trình ký tờ trình hoàn thành nghĩa vụ; Ghi Uỷ ban trả lại tờ trình; Ghi quyết định công nhận hoàn thành nghĩa vụ đã ký, đính… |
| Nhân viên văn thư cấp xã | 1 | Gửi Chủ tịch Uỷ ban nhân dân cấp xã |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Trả lại quyết định đã ghi; Đối chiếu bản ký gốc, hoàn thành nghĩa vụ |

#### QT-MCT1-03.1. Hồ sơ "Đợt hoàn thành nghĩa vụ"

**Các chặng:** Đã lập đợt · Đã gửi Uỷ ban · Đã có quyết định · Đã hoàn thành.

**Chặng kết thúc:** Đã hoàn thành.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập đợt hoàn thành nghĩa vụ] → *Đã lập đợt* → [Gửi Chủ tịch Uỷ ban nhân dân cấp xã] → *Đã gửi Uỷ ban* → [Ghi quyết định công nhận hoàn thành nghĩa vụ đã ký, đính…] → *Đã có quyết định* → [Đối chiếu bản ký gốc, hoàn thành nghĩa vụ] → *Đã hoàn thành* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập đợt hoàn thành nghĩa vụ | Trợ lý Quân lực | (mở hồ sơ) | Đã lập đợt | Bắt buộc nhập: danh sách chiến sĩ, tên đợt, năm của đợt, nhiệm vụ được giao |
| 2 | Trình ký tờ trình hoàn thành nghĩa vụ | Trợ lý Quân lực | Đã lập đợt | giữ chặng |  |
| 3 | Gửi Chủ tịch Uỷ ban nhân dân cấp xã | Nhân viên văn thư cấp xã | Đã lập đợt | Đã gửi Uỷ ban |  |
| 4 | Ghi Uỷ ban trả lại tờ trình | Trợ lý Quân lực | Đã gửi Uỷ ban | Đã lập đợt | Bắt buộc nhập: lý do lần trả lại gần nhất (tờ trình, hay Uỷ ban trả về, hay quyết… |
| 5 | Ghi quyết định công nhận hoàn thành nghĩa vụ đã ký, đính kèm ảnh | Trợ lý Quân lực | Đã gửi Uỷ ban | Đã có quyết định | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), chức danh người ký quyết định công nhận |
| 6 | Trả lại quyết định đã ghi | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định | Đã gửi Uỷ ban | Bắt buộc nhập: lý do lần trả lại gần nhất (tờ trình, hay Uỷ ban trả về, hay quyết… |
| 7 | Đối chiếu bản ký gốc, hoàn thành nghĩa vụ | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định | Đã hoàn thành | Phải có văn bản quyết định đã ký |

**Kết quả:** hồ sơ "Đợt hoàn thành nghĩa vụ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-04. Công nhận hoàn thành nghĩa vụ quân sự tại ngũ cho dân quân thường trực

**Mã yêu cầu:** YC-MCT1-015.

**Mục đích.** Đề nghị và ghi nhận quyết định công nhận hoàn thành nghĩa vụ quân sự tại ngũ cho dân quân thường trực.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV).

**Căn cứ áp dụng (trích từ các bước):** Luật số 78/2015/QH13 (Điều 4); Luật số 98/2025/QH15 (Điều 4); Nghị định số 30/2020/NĐ-CP (Điều 13); Luật số 48/2019/QH14 (Điều 34); Nghị định số 72/2020/NĐ-CP (Điều 12).

**Hồ sơ quy trình quản lý:** *Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ* (10 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 7 | Lập bản trình đề nghị công nhận hoàn thành nghĩa vụ quân sự…; Trình ký văn bản trình Chủ tịch UBND xã đề nghị công nhận; Ghi đã trình Chủ tịch UBND xã — văn bản trình đã phát hành; Ghi đề nghị Chủ tịch xã đã ký |
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Trả lại Trợ lý Quân lực |
| Chỉ huy Bộ CHQS cấp tỉnh | 2 | Công nhận hoàn thành nghĩa vụ quân sự tại ngũ; Trả lại xã |

#### QT-MCT1-04.1. Hồ sơ "Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ"

**Các chặng:** Chờ Chủ tịch xã ký đề nghị · Đã ký, chờ gửi tỉnh · Đã gửi Bộ CHQS tỉnh · Đã công nhận · Bị trả lại.

**Chặng kết thúc:** Đã công nhận · Bị trả lại.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập bản trình đề nghị công nhận hoàn thành nghĩa vụ quân sự…] → *Chờ Chủ tịch xã ký đề nghị* → [Ghi đề nghị Chủ tịch xã đã ký] → *Đã ký, chờ gửi tỉnh* → [Gửi đề nghị Chủ tịch xã đã ký lên Bộ CHQS tỉnh] → *Đã gửi Bộ CHQS tỉnh* → [Công nhận hoàn thành nghĩa vụ quân sự tại ngũ] → *Đã công nhận* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập bản trình đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ | Trợ lý Quân lực | (mở hồ sơ) | Chờ Chủ tịch xã ký đề nghị | Bắt buộc nhập: danh sách chiến sĩ, ngày Trợ lý Quân lực lập bản trình, tên bản trình đọc được, nhiệm vụ được giao |
| 2 | Trình ký văn bản trình Chủ tịch UBND xã đề nghị công nhận | Trợ lý Quân lực | Chờ Chủ tịch xã ký đề nghị | giữ chặng |  |
| 3 | Ghi đã trình Chủ tịch UBND xã — văn bản trình đã phát hành | Trợ lý Quân lực | Chờ Chủ tịch xã ký đề nghị | giữ chặng | Chặn khi đã trình Chủ tịch UBND xã rồi |
| 4 | Ghi đề nghị Chủ tịch xã đã ký | Trợ lý Quân lực | Chờ Chủ tịch xã ký đề nghị | Đã ký, chờ gửi tỉnh | Chặn khi văn bản trình Chủ tịch UBND xã chưa phát hành — Chỉ huy trưởng ký, văn thư phát hành trước, rồi mới ghi đề nghị đã ký; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người ký đề nghị |
| 5 | Gửi đề nghị Chủ tịch xã đã ký lên Bộ CHQS tỉnh (hệ thống tự làm) | Trợ lý Quân lực | Đã ký, chờ gửi tỉnh | Đã gửi Bộ CHQS tỉnh |  |
| 6 | Trả lại Trợ lý Quân lực | Chỉ huy trưởng Ban CHQS cấp xã | Chờ Chủ tịch xã ký đề nghị, Đã ký, chờ gửi tỉnh | Bị trả lại | Bắt buộc nhập: vì sao trả lại |
| 7 | Công nhận hoàn thành nghĩa vụ quân sự tại ngũ | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi Bộ CHQS tỉnh | Đã công nhận | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: người ký quyết định công nhận |
| 8 | Trình ký văn bản trả lại bản trình công nhận | Trợ lý Quân lực | Đã gửi Bộ CHQS tỉnh | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: vì sao trả lại |
| 9 | Trả lại xã | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi Bộ CHQS tỉnh | Bị trả lại |  |
| 10 | Lập hồ sơ trợ cấp một lần | Trợ lý Quân lực | Đã công nhận | giữ chặng |  |

**Kết quả:** hồ sơ "Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-05. Quyết định về một người

**Mã yêu cầu:** YC-MCT1-016.

**Mục đích.** Ghi và đối chiếu các quyết định về một người trong sổ: tạm hoãn, miễn, kéo dài độ tuổi, cho thôi, đưa ra khỏi danh sách.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV).

**Căn cứ áp dụng (trích từ các bước):** Luật số 78/2015/QH13 (Điều 41, 42); Luật số 14/2026/QH16 (Điều 3).

**Hồ sơ quy trình quản lý:** *Dòng quyết định về một người* (2 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 1 | Ghi quyết định về một người |
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Đối chiếu quyết định về một người |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-05.1. Hồ sơ "Dòng quyết định về một người"

**Các chặng:** Đã ghi · Đã đối chiếu.

**Chặng kết thúc:** Đã đối chiếu.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi quyết định về một người] → *Đã ghi* → [Đối chiếu quyết định về một người] → *Đã đối chiếu* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi quyết định về một người | Trợ lý Quân lực | (mở hồ sơ) | Đã ghi | Bắt buộc nhập: loại quyết định về một người, văn bản đến (chọn từ sổ văn bản đến), số quyết định đã ký, ngày ký quyết định, bản chụp quyết định đã ký |
| 2 | Đối chiếu quyết định về một người | Chỉ huy trưởng Ban CHQS cấp xã | Đã ghi | Đã đối chiếu |  |

**Kết quả:** hồ sơ "Dòng quyết định về một người" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-06. Chức vụ của công dân

**Mã yêu cầu:** YC-MCT1-017.

**Mục đích.** Ghi chức vụ một công dân đang giữ, duyệt giữ chức và thôi giữ chức.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV).

**Hồ sơ quy trình quản lý:** *Chức vụ của công dân* (9 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 5 | Ghi chức vụ của công dân; Gửi Chỉ huy trưởng duyệt; Rút về để sửa; Đề nghị thôi giữ chức |
| Chỉ huy trưởng Ban CHQS cấp xã | 4 | Trả lại để sửa; Duyệt chức vụ; Trả lại đề nghị thôi giữ chức; Duyệt thôi giữ chức |

#### QT-MCT1-06.1. Hồ sơ "Chức vụ của công dân"

**Các chặng:** Đang lập · Chờ Chỉ huy trưởng duyệt · Đang giữ chức · Chờ duyệt thôi giữ chức · Đã thôi giữ chức.

**Chặng kết thúc:** Đã thôi giữ chức.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi chức vụ của công dân] → *Đang lập* → [Gửi Chỉ huy trưởng duyệt] → *Chờ Chỉ huy trưởng duyệt* → [Duyệt chức vụ] → *Đang giữ chức* → [Hết hạn giữ chức] → *Đã thôi giữ chức* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi chức vụ của công dân | Trợ lý Quân lực | (mở hồ sơ) | Đang lập | Bắt buộc nhập: loại chức vụ, ngày bắt đầu giữ chức, văn bản làm căn cứ giữ chức (số, ngày, cơ quan ban hành) |
| 2 | Gửi Chỉ huy trưởng duyệt | Trợ lý Quân lực | Đang lập | Chờ Chỉ huy trưởng duyệt |  |
| 3 | Rút về để sửa | Trợ lý Quân lực | Chờ Chỉ huy trưởng duyệt | Đang lập |  |
| 4 | Trả lại để sửa | Chỉ huy trưởng Ban CHQS cấp xã | Chờ Chỉ huy trưởng duyệt | Đang lập | Bắt buộc nhập: lý do Chỉ huy trưởng trả lại (ghi chức vụ, hoặc đề nghị thôi giữ chức) |
| 5 | Duyệt chức vụ | Chỉ huy trưởng Ban CHQS cấp xã | Chờ Chỉ huy trưởng duyệt | Đang giữ chức |  |
| 6 | Đề nghị thôi giữ chức | Trợ lý Quân lực | Đang giữ chức | Chờ duyệt thôi giữ chức | Bắt buộc nhập: ngày hết hạn giữ chức |
| 7 | Trả lại đề nghị thôi giữ chức | Chỉ huy trưởng Ban CHQS cấp xã | Chờ duyệt thôi giữ chức | Đang giữ chức | Bắt buộc nhập: lý do Chỉ huy trưởng trả lại (ghi chức vụ, hoặc đề nghị thôi giữ chức) |
| 8 | Duyệt thôi giữ chức | Chỉ huy trưởng Ban CHQS cấp xã | Chờ duyệt thôi giữ chức | Đã thôi giữ chức |  |
| 9 | Hết hạn giữ chức | Trợ lý Quân lực | Đang giữ chức, Chờ duyệt thôi giữ chức | Đã thôi giữ chức |  |

**Kết quả:** hồ sơ "Chức vụ của công dân" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-07. Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV

**Mã yêu cầu:** YC-MCT1-018.

**Mục đích.** Lập đề án, thẩm định, quyết định thành lập, tổ chức lại hoặc giải thể tổ chức, đơn vị DQTV và Ban CHQS cấp xã; giữ danh mục đơn vị đang hoạt động. Dùng chung cho Ban CHQS cơ quan, tổ chức (mảng CTQP) và trung tâm GDQP&AN (mảng GDQP&AN).

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV.

**Căn cứ áp dụng (trích từ các bước):** Luật số 14/2026/QH16 (Điều 9); Luật số 48/2019/QH14 (Điều 10, 15, 20, 21, 22, 23, 29); Luật số 14/2026; Nghị định số 30/2020/NĐ-CP (Điều 3, 10, 13, 15, 16, 18, 19, 20, 21, 22); Nghị quyết số 66/2026/UBTVQH15 (Điều 3, 6); Thông tư liên tịch số 83/2010 (Điều 8); Nghị định số 220/2025/NĐ-CP (Điều 5); Quyết định số 2910/2020; Luật số 98/2025; Quyết định số 10/2025/QĐ-TTg (Điều 6, 8, 9); và các văn bản khác nêu tại mục 1.4.

**Hồ sơ quy trình quản lý:** *Hồ sơ tổ chức lại Ban chỉ huy quân sự cấp xã* (2 bước); *Ban chỉ huy quân sự cấp xã* (12 bước); *Hồ sơ giải thể tổ chức* (25 bước); *Hồ sơ thành lập tổ chức* (48 bước); *Hồ sơ thẩm định dùng chung (nhận, kiểm đủ, thẩm định, thông báo)* (12 bước); *Đơn vị dân quân tự vệ* (2 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 15 | Ghi quyết định tổ chức lại Ban chỉ huy quân sự cấp xã; Ghi quyết định thành lập Ban chỉ huy quân sự cấp xã; Ghi ý kiến của Bộ CHQS tỉnh về giải thể; Ghi thu hồi con dấu |
| Chỉ huy Bộ CHQS cấp tỉnh | 11 | Đối chiếu quyết định tổ chức lại với bản gốc; Đối chiếu quyết định thành lập với bản gốc; Sửa thông tin Ban chỉ huy quân sự; Đóng Ban chỉ huy quân sự cấp xã theo quyết định giải thể |
| Nhân viên văn thư cấp xã | 8 | Ghi nhận con dấu, đăng ký mẫu dấu; Đổi con dấu; Gửi tờ trình giải thể; Vào sổ, phát hành quyết định giải thể |
| Nhân viên tài chính kiêm hậu cần | 2 | Ghi nhận tài khoản riêng; Ghi nhận trụ sở, thao trường |
| Trợ lý Quân lực | 30 | Xác nhận đã bố trí đủ chức danh; Trình ký tờ trình giải thể; Sửa lại hồ sơ giải thể; Huỷ đề nghị giải thể |
| Chỉ huy Cục Dân quân tự vệ | 22 | Công nhận xã trọng điểm về quốc phòng; Thôi công nhận xã trọng điểm về quốc phòng; Đánh dấu hồ sơ giải thể quá hạn; Nhận hồ sơ đề nghị trung tâm GDQP&AN |
| Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | 3 | Nhận hồ sơ giải thể trung tâm GDQP&AN; Ghi quyết định giải thể của cấp có thẩm quyền; Ghi không đồng ý giải thể của cấp có thẩm quyền |
| Phòng Dân quân tự vệ, quân khu | 4 | Trình ký văn bản trả hồ sơ (quân khu); Trả hồ sơ đã tiếp nhận về cấp đề nghị (quân khu); Trình ký quyết định thành lập (quân khu); Trình ký văn bản không đồng ý thành lập (quân khu) |
| Văn thư Bộ CHQS cấp tỉnh | 2 | Vào sổ, cấp số và phát hành quyết định thành lập (Bộ CHQS…; Vào sổ, phát hành văn bản không đồng ý thành lập (Bộ CHQS… |
| Văn thư quân khu | 2 | Vào sổ, cấp số và phát hành quyết định thành lập (quân khu); Vào sổ, phát hành văn bản không đồng ý thành lập (quân khu) |
| Phó Chỉ huy trưởng Ban CHQS cơ quan, tổ chức | 1 | Ghi con dấu của Ban (Ban tự ghi) |
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Chuyển trạng thái sẵn sàng chiến đấu |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-07.1. Hồ sơ "Hồ sơ tổ chức lại Ban chỉ huy quân sự cấp xã"

**Các chặng:** Đã ghi, chờ đối chiếu · Đã đối chiếu.

**Chặng kết thúc:** Đã đối chiếu.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi quyết định tổ chức lại Ban chỉ huy quân sự cấp xã] → *Đã ghi, chờ đối chiếu* → [Đối chiếu quyết định tổ chức lại với bản gốc] → *Đã đối chiếu* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi quyết định tổ chức lại Ban chỉ huy quân sự cấp xã | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đã ghi, chờ đối chiếu | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày quyết định tổ chức lại có hiệu lực (trống: ngày ký) |
| 2 | Đối chiếu quyết định tổ chức lại với bản gốc | Chỉ huy Bộ CHQS cấp tỉnh | Đã ghi, chờ đối chiếu | Đã đối chiếu |  |

**Kết quả:** hồ sơ "Hồ sơ tổ chức lại Ban chỉ huy quân sự cấp xã" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-07.2. Hồ sơ "Ban chỉ huy quân sự cấp xã"

**Các chặng:** Đã thành lập · Tỉnh đã xác nhận · Đã giải thể.

**Chặng kết thúc:** Đã giải thể.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi quyết định thành lập Ban chỉ huy quân sự cấp xã] → *Đã thành lập* → [Đóng Ban chỉ huy quân sự cấp xã theo quyết định giải thể] → *Đã giải thể* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi quyết định thành lập Ban chỉ huy quân sự cấp xã | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đã thành lập | Bắt buộc nhập: mã xã, văn bản đến (chọn từ sổ văn bản đến) |
| 2 | Đối chiếu quyết định thành lập với bản gốc | Chỉ huy Bộ CHQS cấp tỉnh | Đã thành lập | Tỉnh đã xác nhận | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 3 | Ghi nhận con dấu, đăng ký mẫu dấu | Nhân viên văn thư cấp xã | Tỉnh đã xác nhận | giữ chặng | Chặn khi đã ghi nhận con dấu rồi — sai sót thì sửa hồ sơ pháp nhân, không ghi nhận lại; Bắt buộc nhập: số giấy chứng nhận đăng ký mẫu dấu, cơ quan quân sự cấp giấy chứng nhận mẫu dấu, ngày đăng ký mẫu dấu |
| 4 | Đổi con dấu | Nhân viên văn thư cấp xã | Tỉnh đã xác nhận | giữ chặng | Chặn khi Ban chưa có con dấu nào — ghi nhận con dấu trước; Bắt buộc nhập: số giấy chứng nhận đăng ký mẫu dấu, cơ quan quân sự cấp giấy chứng nhận mẫu dấu, ngày đăng ký mẫu dấu, lý do đổi con dấu, ngày nộp lại dấu cũ và giấy chứng nhận cũ; Làm lặp được |
| 5 | Ghi nhận tài khoản riêng | Nhân viên tài chính kiêm hậu cần | Đã thành lập, Tỉnh đã xác nhận | giữ chặng | Chặn khi đã ghi nhận tài khoản riêng rồi — sai sót thì sửa hồ sơ pháp nhân; Bắt buộc nhập: số tài khoản của Ban chỉ huy quân sự cấp xã, kho bạc Nhà nước hoặc ngân hàng mở tài khoản, ngày mở tài khoản |
| 6 | Ghi nhận trụ sở, thao trường | Nhân viên tài chính kiêm hậu cần | Đã thành lập, Tỉnh đã xác nhận | giữ chặng | Chặn khi đã ghi nhận trụ sở rồi — sai sót thì sửa hồ sơ pháp nhân; Bắt buộc nhập: địa chỉ trụ sở làm việc, ngày bố trí xong trụ sở, đã có thao trường, bãi tập hay chưa |
| 7 | Xác nhận đã bố trí đủ chức danh | Trợ lý Quân lực | Đã thành lập, Tỉnh đã xác nhận | giữ chặng | Chặn khi đã xác nhận đủ chức danh rồi — bố trí thay đổi thì sửa hồ sơ pháp nhân; Bắt buộc nhập: ngày xác nhận đã bố trí đủ chức danh |
| 8 | Công nhận xã trọng điểm về quốc phòng | Chỉ huy Cục Dân quân tự vệ | Đã thành lập, Tỉnh đã xác nhận | giữ chặng | Bắt buộc nhập: số quyết định công nhận xã trọng điểm về quốc phòng, ngày công nhận xã trọng điểm về quốc phòng, ảnh/bản quét quyết định công nhận (thôi công nhận) xã trọng điểm về…; Làm lặp được |
| 9 | Thôi công nhận xã trọng điểm về quốc phòng | Chỉ huy Cục Dân quân tự vệ | Đã thành lập, Tỉnh đã xác nhận | giữ chặng | Bắt buộc nhập: số quyết định công nhận xã trọng điểm về quốc phòng, ngày thôi công nhận xã trọng điểm, ảnh/bản quét quyết định công nhận (thôi công nhận) xã trọng điểm về…; Làm lặp được |
| 10 | Sửa thông tin Ban chỉ huy quân sự | Chỉ huy Bộ CHQS cấp tỉnh | Đã thành lập, Tỉnh đã xác nhận | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 11 | Đóng Ban chỉ huy quân sự cấp xã theo quyết định giải thể | Chỉ huy Bộ CHQS cấp tỉnh | Đã thành lập, Tỉnh đã xác nhận | Đã giải thể | Bắt buộc nhập: ngày quyết định giải thể Ban chỉ huy quân sự cấp xã |
| 12 | Ghi tổ chức lại Ban chỉ huy quân sự cấp xã theo quyết định | Chỉ huy Bộ CHQS cấp tỉnh | Đã thành lập, Tỉnh đã xác nhận | giữ chặng | Bắt buộc nhập: ngày quyết định tổ chức lại Ban chỉ huy quân sự cấp xã có hiệu lực; Làm lặp được |

**Kết quả:** hồ sơ "Ban chỉ huy quân sự cấp xã" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-07.3. Hồ sơ "Hồ sơ giải thể tổ chức"

**Các chặng:** Bản nháp · Đã gửi, chờ tiếp nhận · Đã tiếp nhận, chờ quyết định · Đã trả cấp đề nghị · Đang thẩm định · Đã giải thể · Không được giải thể · Đã huỷ đề nghị.

**Chặng kết thúc:** Đã giải thể · Không được giải thể · Đã huỷ đề nghị.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Trình ký tờ trình giải thể] → *Bản nháp* → [Gửi tờ trình giải thể] → *Đã gửi, chờ tiếp nhận* → [Vào sổ, phát hành quyết định giải thể] → *Đã giải thể* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Trình ký tờ trình giải thể | Trợ lý Quân lực | (mở hồ sơ) | Bản nháp | Bắt buộc nhập: tên tổ chức, đơn vị đề nghị giải thể |
| 2 | Gửi tờ trình giải thể | Nhân viên văn thư cấp xã | Bản nháp | Đã gửi, chờ tiếp nhận | Hạn: Cơ quan tiếp nhận kiểm tính hợp lệ của hồ sơ và trình cấp có thẩm quyền trong 10 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 2 |
| 3 | Sửa lại hồ sơ giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã trả cấp đề nghị | Bản nháp |  |
| 4 | Huỷ đề nghị giải thể | Trợ lý Quân lực | Bản nháp, Đã trả cấp đề nghị | Đã huỷ đề nghị | Bắt buộc nhập: đơn vị lập huỷ đề nghị giải thể vì sao |
| 5 | Ghi nhận ý kiến Chủ tịch UBND xã về giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Bắt buộc nhập: ngày Chủ tịch UBND cấp xã cho ý kiến, văn bản ý kiến của Chủ tịch UBND cấp xã (ảnh/bản quét); Làm lặp được |
| 6 | Ghi ý kiến của Bộ CHQS tỉnh về giải thể | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Làm lặp được |
| 7 | Tiếp nhận hồ sơ đề nghị giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận | Đã tiếp nhận, chờ quyết định | Người làm thuộc cấp quyết định |
| 8 | Trình ký văn bản trả hồ sơ cho cấp đề nghị | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: cấp quyết trả lại hồ sơ vì sao, cần bổ sung gì |
| 9 | Trả hồ sơ cho cấp đề nghị | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | Đã trả cấp đề nghị |  |
| 10 | Trả lại tờ trình giải thể về cấp đề nghị khi văn thư cấp nhận trả văn bản | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận | Đã trả cấp đề nghị |  |
| 11 | Trình ký quyết định giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 12 | Trình ký quyết định giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 13 | Trình ký quyết định giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 14 | Vào sổ, phát hành quyết định giải thể | Nhân viên văn thư cấp xã | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | Đã giải thể | Người làm thuộc cấp quyết định |
| 15 | Nhận hồ sơ giải thể trung tâm GDQP&AN | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | (mở hồ sơ) | Đang thẩm định | Bắt buộc nhập: loại tổ chức bị giải thể, nhà trường chủ quản đề nghị giải thể trung tâm (ngoài hệ), phương án xử lý khi giải thể trung tâm GDQP&AN, tóm tắt phương án xử lý khi giải thể trung tâm GDQP&AN, văn bản đến (chọn từ sổ văn bản đến) |
| 16 | Ghi quyết định giải thể của cấp có thẩm quyền | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định, Đang thẩm định | Đã giải thể | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 17 | Ghi quyết định giải thể Ban chỉ huy quân sự cấp xã | Trợ lý Quân lực | (mở hồ sơ) | Đã giải thể | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 18 | Trình ký văn bản không đồng ý giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: lý do không đồng ý giải thể; Hạn: Cấp có thẩm quyền ra quyết định (đồng ý hoặc không đồng ý) trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 19 | Trình ký văn bản không đồng ý giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: lý do không đồng ý giải thể; Hạn: Cấp có thẩm quyền ra quyết định (đồng ý hoặc không đồng ý) trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 20 | Trình ký văn bản không đồng ý giải thể | Trợ lý Quân lực | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: lý do không đồng ý giải thể; Hạn: Cấp có thẩm quyền ra quyết định (đồng ý hoặc không đồng ý) trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 21 | Vào sổ, phát hành văn bản không đồng ý giải thể | Nhân viên văn thư cấp xã | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | Không được giải thể | Người làm thuộc cấp quyết định |
| 22 | Ghi không đồng ý giải thể của cấp có thẩm quyền | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định, Đang thẩm định | Không được giải thể | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 23 | Ghi thu hồi con dấu | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã giải thể | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: biên bản, giấy tờ thu hồi con dấu (ảnh/bản quét) |
| 24 | Khoá tài khoản của Ban CHQS cơ quan, tổ chức | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã giải thể | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 25 | Đánh dấu hồ sơ giải thể quá hạn | Chỉ huy Cục Dân quân tự vệ | Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định | giữ chặng | Chặn khi hồ sơ không có hạn nào đang chạy; Chặn khi hồ sơ đã được ghi quá hạn cho hạn đang chạy |

**Kết quả:** hồ sơ "Hồ sơ giải thể tổ chức" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-07.4. Hồ sơ "Hồ sơ thành lập tổ chức"

**Các chặng:** Đang lập đề án · Đã gửi, chờ xác nhận hồ sơ · Hồ sơ hợp lệ, chờ quyết định · Đang thẩm định · Đã thành lập · Không được thành lập · Đã huỷ đề nghị.

**Chặng kết thúc:** Đã thành lập · Không được thành lập · Đã huỷ đề nghị.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập đề án thành lập tổ chức] → *Đang lập đề án* → [Vào sổ, cấp số và phát hành quyết định thành lập (Bộ CHQS…] → *Đã thành lập* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập đề án thành lập tổ chức | Trợ lý Quân lực | (mở hồ sơ) | Đang lập đề án | Bắt buộc nhập: tên tổ chức, đơn vị đề nghị thành lập, nhiệm vụ được giao |
| 2 | Sửa đề án thành lập | Trợ lý Quân lực | Đang lập đề án | giữ chặng | Làm lặp được |
| 3 | Trình ký tờ trình thành lập | Trợ lý Quân lực | Đang lập đề án | giữ chặng |  |
| 4 | Huỷ đề nghị thành lập | Trợ lý Quân lực | Đang lập đề án | Đã huỷ đề nghị | Bắt buộc nhập: đơn vị lập huỷ đề nghị thành lập vì sao |
| 5 | Gửi tờ trình thành lập | Nhân viên văn thư cấp xã | Đang lập đề án | Đã gửi, chờ xác nhận hồ sơ | Hạn: Cơ quan tiếp nhận kiểm tính hợp lệ của hồ sơ và trình cấp có thẩm quyền trong 10 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 2 |
| 6 | Rút tờ trình đã gửi về sửa | Trợ lý Quân lực | Đã gửi, chờ xác nhận hồ sơ | Đang lập đề án |  |
| 7 | Xác nhận hồ sơ đề nghị hợp lệ | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi, chờ xác nhận hồ sơ | Hồ sơ hợp lệ, chờ quyết định | Người làm thuộc cấp quyết định; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3 |
| 8 | Yêu cầu bổ sung hồ sơ | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi, chờ xác nhận hồ sơ | Đang lập đề án | Người làm thuộc cấp quyết định; Bắt buộc nhập: cấp quyết định yêu cầu bổ sung gì |
| 9 | Trả hồ sơ đã tiếp nhận về để bổ sung | Trợ lý Quân lực | Hồ sơ hợp lệ, chờ quyết định | Đang lập đề án | Người làm thuộc cấp quyết định; Bắt buộc nhập: cấp quyết trả hồ sơ đã tiếp nhận về cấp đề nghị vì sao, cần bổ sung gì |
| 10 | Trình ký văn bản trả hồ sơ (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: cấp quyết trả hồ sơ đã tiếp nhận về cấp đề nghị vì sao, cần bổ sung gì |
| 11 | Trả hồ sơ đã tiếp nhận về cấp đề nghị (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Hồ sơ hợp lệ, chờ quyết định | Đang lập đề án |  |
| 12 | Trả lại tờ trình thành lập về cấp đề nghị khi văn thư cấp nhận trả văn bản | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi, chờ xác nhận hồ sơ, Hồ sơ hợp lệ, chờ quyết định | Đang lập đề án |  |
| 13 | Trình ký văn bản trả hồ sơ (quân khu) | Phòng Dân quân tự vệ, quân khu | Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: cấp quyết trả hồ sơ đã tiếp nhận về cấp đề nghị vì sao, cần bổ sung gì |
| 14 | Trả hồ sơ đã tiếp nhận về cấp đề nghị (quân khu) | Phòng Dân quân tự vệ, quân khu | Hồ sơ hợp lệ, chờ quyết định | Đang lập đề án |  |
| 15 | Ghi nhận ý kiến Chủ tịch UBND xã | Trợ lý Quân lực | Đã gửi, chờ xác nhận hồ sơ, Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Bắt buộc nhập: ngày Chủ tịch UBND cấp xã cho ý kiến, văn bản ý kiến của Chủ tịch UBND cấp xã (ảnh/bản quét); Làm lặp được |
| 16 | Ghi ý kiến của Bộ CHQS tỉnh | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi, chờ xác nhận hồ sơ, Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Làm lặp được |
| 17 | Nhận hồ sơ đề nghị trung tâm GDQP&AN | Chỉ huy Cục Dân quân tự vệ | (mở hồ sơ) | Đang thẩm định | Bắt buộc nhập: tên tổ chức, đơn vị đề nghị thành lập, nhiệm vụ được giao, thành lập, tổ chức lại hay đổi tên, nhà trường chủ quản của trung tâm GDQP&AN, văn bản đến (chọn từ sổ văn bản đến) |
| 18 | Trình ký quyết định thành lập | Trợ lý Quân lực | Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3 |
| 19 | Vào sổ, phát hành quyết định thành lập | Nhân viên văn thư cấp xã | Hồ sơ hợp lệ, chờ quyết định | Đã thành lập | Người làm thuộc cấp quyết định |
| 20 | Trình ký quyết định thành lập (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Hồ sơ hợp lệ, chờ quyết định, Đang lập đề án | giữ chặng | Người làm thuộc cấp quyết định; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 21 | Vào sổ, cấp số và phát hành quyết định thành lập (Bộ CHQS cấp tỉnh) | Văn thư Bộ CHQS cấp tỉnh | Hồ sơ hợp lệ, chờ quyết định, Đang lập đề án | Đã thành lập | Người làm thuộc cấp quyết định |
| 22 | Trình ký quyết định thành lập (quân khu) | Phòng Dân quân tự vệ, quân khu | Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 23 | Vào sổ, cấp số và phát hành quyết định thành lập (quân khu) | Văn thư quân khu | Hồ sơ hợp lệ, chờ quyết định | Đã thành lập | Người làm thuộc cấp quyết định |
| 24 | Trình ký văn bản không đồng ý thành lập | Trợ lý Quân lực | Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: lý do không đồng ý thành lập; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 25 | Vào sổ, phát hành văn bản không đồng ý thành lập | Nhân viên văn thư cấp xã | Hồ sơ hợp lệ, chờ quyết định | Không được thành lập | Người làm thuộc cấp quyết định |
| 26 | Trình ký văn bản không đồng ý thành lập (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: lý do không đồng ý thành lập; Hạn: Cấp có thẩm quyền ra quyết định (đồng ý hoặc không đồng ý) trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 27 | Vào sổ, phát hành văn bản không đồng ý thành lập (Bộ CHQS cấp tỉnh) | Văn thư Bộ CHQS cấp tỉnh | Hồ sơ hợp lệ, chờ quyết định | Không được thành lập | Người làm thuộc cấp quyết định |
| 28 | Trình ký văn bản không đồng ý thành lập (quân khu) | Phòng Dân quân tự vệ, quân khu | Hồ sơ hợp lệ, chờ quyết định | giữ chặng | Người làm thuộc cấp quyết định; Bắt buộc nhập: lý do không đồng ý thành lập; Hạn: Cấp có thẩm quyền ra quyết định (đồng ý hoặc không đồng ý) trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 3; Làm lặp được |
| 29 | Vào sổ, phát hành văn bản không đồng ý thành lập (quân khu) | Văn thư quân khu | Hồ sơ hợp lệ, chờ quyết định | Không được thành lập | Người làm thuộc cấp quyết định |
| 30 | Ghi nhận quyết định thành lập của cấp trên | Trợ lý Quân lực | Đã gửi, chờ xác nhận hồ sơ, Hồ sơ hợp lệ, chờ quyết định | Đã thành lập | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày quyết định thành lập có hiệu lực |
| 31 | Ghi quyết định thành lập của cấp Bộ trở lên | Chỉ huy Cục Dân quân tự vệ | Đã gửi, chờ xác nhận hồ sơ, Hồ sơ hợp lệ, chờ quyết định, Đang thẩm định | Đã thành lập | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày quyết định thành lập có hiệu lực |
| 32 | Ghi văn bản không đồng ý thành lập của cấp trên | Trợ lý Quân lực | Đã gửi, chờ xác nhận hồ sơ, Hồ sơ hợp lệ, chờ quyết định, Đang thẩm định | Không được thành lập | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), lý do không đồng ý thành lập |
| 33 | Ghi văn bản không đồng ý thành lập của cấp Bộ trở lên | Chỉ huy Cục Dân quân tự vệ | Đã gửi, chờ xác nhận hồ sơ, Hồ sơ hợp lệ, chờ quyết định, Đang thẩm định | Không được thành lập | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), lý do không đồng ý thành lập |
| 34 | Ghi ngày công bố quyết định thành lập | Chỉ huy Bộ CHQS cấp tỉnh | Đã thành lập | giữ chặng | Bắt buộc nhập: ngày công bố quyết định thành lập |
| 35 | Ghi nhận đã bổ nhiệm chỉ huy | Chỉ huy Bộ CHQS cấp tỉnh | Đã thành lập | giữ chặng | Bắt buộc nhập: ngày ghi nhận đã bổ nhiệm chỉ huy của tổ chức |
| 36 | Chuyển người theo danh sách vào đơn vị mới | Trợ lý Quân lực | Đã thành lập | giữ chặng | Chặn khi tờ trình thành lập không kèm danh sách người — không có ai để chuyển; Làm lặp được |
| 37 | Ghi quy chế hoạt động của Hội đồng | Trợ lý Quân lực | Đã thành lập | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 38 | Ghi thành viên Hội đồng | Trợ lý Quân lực | Đã thành lập | giữ chặng | Bắt buộc nhập: thành viên của Hội đồng; Làm lặp được |
| 39 | Ghi con dấu của Ban CHQS cơ quan, tổ chức | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã thành lập | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: số con dấu riêng của Ban CHQS cơ quan, tổ chức, cơ quan cấp giấy chứng nhận mẫu dấu, ngày đăng ký mẫu dấu, văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 40 | Ghi con dấu của Ban (Ban tự ghi) | Phó Chỉ huy trưởng Ban CHQS cơ quan, tổ chức | Đã thành lập | giữ chặng | Bắt buộc nhập: số con dấu riêng của Ban CHQS cơ quan, tổ chức, cơ quan cấp giấy chứng nhận mẫu dấu, ngày đăng ký mẫu dấu, văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 41 | Cấp tài khoản cho Ban CHQS cơ quan, tổ chức | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã thành lập | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi đã cấp tài khoản cho Ban này — đổi người giữ thì dùng «Đổi người giữ tài khoản của Ban» |
| 42 | Ghi quyết định thành lập Hội đồng GDQP&AN cấp quân khu, trung ương | Chỉ huy Cục Dân quân tự vệ | (mở hồ sơ) | Đã thành lập | Bắt buộc nhập: tên tổ chức, đơn vị đề nghị thành lập, nhiệm vụ được giao, văn bản đến (chọn từ sổ văn bản đến), thành viên của Hội đồng |
| 43 | Ghi quyết định kiện toàn Hội đồng GDQP&AN | Chỉ huy Bộ CHQS cấp tỉnh | Đã thành lập | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), thành viên của Hội đồng; Làm lặp được |
| 44 | Đổi người giữ tài khoản của Ban | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã thành lập | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi chưa cấp tài khoản cho Ban này; Bắt buộc nhập: người giữ tài khoản của Ban; Làm lặp được |
| 45 | Trình ký báo cáo Thủ tướng danh sách thành viên Hội đồng | Chỉ huy Cục Dân quân tự vệ | Đã thành lập | giữ chặng | Chặn khi chưa ghi danh sách thành viên Hội đồng |
| 46 | Báo cáo Thủ tướng danh sách thành viên Hội đồng | Chỉ huy Cục Dân quân tự vệ | Đã thành lập | giữ chặng | Chặn khi đã ghi rồi |
| 47 | Ghi trung tâm vào danh mục | Chỉ huy Cục Dân quân tự vệ | Đã thành lập | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 48 | Đánh dấu hồ sơ thành lập quá hạn | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi, chờ xác nhận hồ sơ, Hồ sơ hợp lệ, chờ quyết định, Đang lập đề án, Đã thành lập | giữ chặng | Chặn khi hồ sơ không có hạn nào đang chạy; Chặn khi hồ sơ đã được ghi quá hạn cho hạn đang chạy |

**Kết quả:** hồ sơ "Hồ sơ thành lập tổ chức" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-07.5. Hồ sơ "Hồ sơ thẩm định dùng chung (nhận, kiểm đủ, thẩm định, thông báo)"

**Các chặng:** Đã nhận hồ sơ, chờ kiểm đủ · Chờ bên đề nghị bổ sung · Hồ sơ đủ, chờ thẩm định · Chờ bên đề nghị hoàn thiện · Đang thẩm định lại · Đã thẩm định, chờ thông báo · Đã thông báo kết quả thẩm định.

**Chặng kết thúc:** Đã thông báo kết quả thẩm định.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Nhận hồ sơ đề nghị để thẩm định] → *Đã nhận hồ sơ, chờ kiểm đủ* → [Xác nhận hồ sơ đủ thành phần] → *Hồ sơ đủ, chờ thẩm định* → [Ghi kết luận thẩm định] → *Đã thẩm định, chờ thông báo* → [Ghi thông báo kết quả thẩm định] → *Đã thông báo kết quả thẩm định* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Nhận hồ sơ đề nghị để thẩm định | Chỉ huy Cục Dân quân tự vệ | (mở hồ sơ) | Đã nhận hồ sơ, chờ kiểm đủ | Bắt buộc nhập: ngày cơ quan thẩm định nhận hồ sơ đề nghị; Hạn: Kiểm hồ sơ đủ thành phần trong 03 ngày làm việc kể từ ngày nhận hồ sơ |
| 2 | Xác nhận hồ sơ đủ thành phần | Chỉ huy Cục Dân quân tự vệ | Đã nhận hồ sơ, chờ kiểm đủ | Hồ sơ đủ, chờ thẩm định | Hạn: Thẩm định trong 30 ngày làm việc kể từ khi nhận đủ hồ sơ |
| 3 | Ghi kết luận thẩm định | Chỉ huy Cục Dân quân tự vệ | Hồ sơ đủ, chờ thẩm định, Đang thẩm định lại | Đã thẩm định, chờ thông báo |  |
| 4 | Trình ký văn bản thông báo kết quả thẩm định | Chỉ huy Cục Dân quân tự vệ | Đã thẩm định, chờ thông báo | giữ chặng | Hạn: Cấp có thẩm quyền quyết định trong 25 ngày làm việc kể từ ngày thông báo kết quả thẩm định; Làm lặp được |
| 5 | Ghi thông báo kết quả thẩm định | Chỉ huy Cục Dân quân tự vệ | Đã thẩm định, chờ thông báo | Đã thông báo kết quả thẩm định |  |
| 6 | Trình ký văn bản yêu cầu bổ sung hồ sơ | Chỉ huy Cục Dân quân tự vệ | Đã nhận hồ sơ, chờ kiểm đủ | giữ chặng | Bắt buộc nhập: cơ quan thẩm định yêu cầu bổ sung, hoàn thiện những gì |
| 7 | Yêu cầu bên đề nghị bổ sung hồ sơ | Chỉ huy Cục Dân quân tự vệ | Đã nhận hồ sơ, chờ kiểm đủ | Chờ bên đề nghị bổ sung | Hạn: Bên đề nghị bổ sung hồ sơ trong 15 ngày làm việc kể từ ngày phát hành văn bản yêu cầu — chỉ nhắc |
| 8 | Ghi đã nhận hồ sơ bổ sung | Chỉ huy Cục Dân quân tự vệ | Chờ bên đề nghị bổ sung | Đã nhận hồ sơ, chờ kiểm đủ | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Hạn: Kiểm hồ sơ bổ sung đủ thành phần trong 03 ngày làm việc kể từ ngày nhận — Quyết định 10/2025/QĐ-TTg, Điều 6 |
| 9 | Trình ký văn bản yêu cầu hoàn thiện hồ sơ sau thẩm định | Chỉ huy Cục Dân quân tự vệ | Hồ sơ đủ, chờ thẩm định, Đang thẩm định lại | giữ chặng | Bắt buộc nhập: cơ quan thẩm định yêu cầu bổ sung, hoàn thiện những gì |
| 10 | Yêu cầu bên đề nghị hoàn thiện hồ sơ sau thẩm định | Chỉ huy Cục Dân quân tự vệ | Hồ sơ đủ, chờ thẩm định, Đang thẩm định lại | Chờ bên đề nghị hoàn thiện | Hạn: Bên đề nghị hoàn thiện hồ sơ trong 15 ngày làm việc kể từ ngày phát hành văn bản yêu cầu — chỉ nhắc |
| 11 | Ghi đã nhận hồ sơ hoàn thiện | Chỉ huy Cục Dân quân tự vệ | Chờ bên đề nghị hoàn thiện | Đang thẩm định lại | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Hạn: Thẩm định lại hồ sơ đã hoàn thiện trong 15 ngày làm việc kể từ ngày nhận |
| 12 | Đánh dấu hồ sơ thẩm định quá hạn | Chỉ huy Cục Dân quân tự vệ | Đã nhận hồ sơ, chờ kiểm đủ, Hồ sơ đủ, chờ thẩm định, Đã thông báo kết quả thẩm định, Chờ bên đề nghị bổ sung, Chờ bên đề nghị hoàn thiện, Đang thẩm định lại | giữ chặng | Chặn khi hồ sơ không có hạn nào đang chạy; Chặn khi hồ sơ đã được ghi quá hạn cho hạn đang chạy |

**Kết quả:** hồ sơ "Hồ sơ thẩm định dùng chung (nhận, kiểm đủ, thẩm định, thông báo)" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-07.6. Hồ sơ "Đơn vị dân quân tự vệ"

**Các chặng:** Đã thành lập, đang hoạt động · Đã giải thể.

**Chặng kết thúc:** Đã thành lập, đang hoạt động · Đã giải thể.

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Chuyển trạng thái sẵn sàng chiến đấu | Chỉ huy trưởng Ban CHQS cấp xã | Đã thành lập, đang hoạt động | giữ chặng | Bắt buộc nhập: trục sẵn sàng chiến đấu, số lệnh chuyển trạng thái sẵn sàng chiến đấu; Làm lặp được |
| 2 | Chuyển đơn vị con theo quyết định giải thể đơn vị cấp trên | Chỉ huy Bộ CHQS cấp tỉnh | Đã thành lập, đang hoạt động | giữ chặng | Làm lặp được |

**Kết quả:** hồ sơ "Đơn vị dân quân tự vệ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-08. Kiện toàn tổ chức, bổ nhiệm, miễn nhiệm chỉ huy

**Mã yêu cầu:** YC-MCT1-019.

**Mục đích.** Quy hoạch nguồn, bổ nhiệm, miễn nhiệm, cách chức chức vụ chỉ huy DQTV và nhân sự Ban CHQS cấp xã; lập bảng phụ cấp chức vụ tháng.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 72/2020/NĐ-CP (Điều 4, 7, 9, 10); Luật số 48/2019/QH14 (Điều 15, 19, 23, 33, 38, 48); Luật số 98/2025/QH15 (Điều 10); Quyết định số 2910/2020; Nghị định số 30/2020/NĐ-CP (Điều 3, 10, 13, 15, 16, 18, 20, 21); Nghị định số 168/2018/NĐ-CP (Điều 5); Thông tư số 179/2019/TT-BQP; Nghị định số 220/2025/NĐ-CP (Điều 5); Luật số 14/2026/QH16 (Điều 2, 9); Thông tư liên tịch số 01/2013/TTLT-BNV-BQP (Điều 19).

**Hồ sơ quy trình quản lý:** *Bảng chi trả phụ cấp chức vụ tháng* (7 bước); *Chức vụ chỉ huy dân quân tự vệ* (67 bước); *Nhân sự Ban chỉ huy quân sự cấp xã* (9 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Nhân viên tài chính kiêm hậu cần | 5 | Lập bảng chi trả phụ cấp tháng; Điều chỉnh một dòng của bảng; Trình bảng phụ cấp cho Chỉ huy trưởng duyệt; Huỷ bảng phụ cấp |
| Chỉ huy trưởng Ban CHQS cấp xã | 13 | Duyệt bảng chi trả phụ cấp tháng; Trả lại bảng phụ cấp để sửa; Giáng chức, cách chức; Hết hiệu lực kỷ luật, trở lại giữ chức |
| Trợ lý Quân lực | 19 | Đưa vào quy hoạch nguồn chỉ huy; Mở hồ sơ bổ nhiệm theo danh sách kèm tờ trình thành lập đơn…; Sửa thông tin quy hoạch; Trình ký tờ trình xin ý kiến bổ nhiệm |
| Nhân viên văn thư cấp xã | 7 | Gửi tờ trình xin ý kiến Chủ tịch UBND xã và Bộ CHQS tỉnh; Gửi tờ trình đề nghị bổ nhiệm lên cấp có thẩm quyền; Vào sổ, phát hành quyết định bổ nhiệm; Vào sổ, phát hành quyết định miễn nhiệm |
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 15 | Ghi ý kiến của Bộ CHQS tỉnh; Tiếp nhận hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh); Trình ký văn bản trả lại hồ sơ đề nghị bổ nhiệm (Bộ CHQS…; Trả lại hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh) — văn bản… |
| Văn thư Bộ CHQS cấp tỉnh | 4 | Vào sổ, cấp số và phát hành quyết định bổ nhiệm (Bộ CHQS…; Vào sổ, cấp số và phát hành quyết định miễn nhiệm (Bộ CHQS…; Trả hồ sơ đề nghị bổ nhiệm về đơn vị khi văn thư cấp quyết…; Trả hồ sơ đề nghị miễn nhiệm về đơn vị khi văn thư cấp… |
| Phòng Dân quân tự vệ, quân khu | 8 | Tiếp nhận hồ sơ đề nghị bổ nhiệm (quân khu); Trình ký văn bản trả lại hồ sơ đề nghị bổ nhiệm (quân khu); Trả lại hồ sơ đề nghị bổ nhiệm (quân khu) — văn bản trả lại…; Trình ký quyết định bổ nhiệm (quân khu) |
| Văn thư quân khu | 2 | Vào sổ, cấp số và phát hành quyết định bổ nhiệm (quân khu); Vào sổ, cấp số và phát hành quyết định miễn nhiệm (quân khu) |
| Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | 6 | Ghi quyết định bổ nhiệm của Bộ trưởng Bộ Quốc phòng (Cục…; Ghi quyết định miễn nhiệm của Bộ trưởng Bộ Quốc phòng (Cục…; Tiếp nhận hồ sơ đề nghị bổ nhiệm (Cục Dân quân tự vệ — hồ…; Trình ký văn bản trả hồ sơ đề nghị bổ nhiệm (Cục Dân quân… |
| Chỉ huy Cục Dân quân tự vệ | 2 | Trả hồ sơ đề nghị bổ nhiệm về đơn vị đề nghị (Cục Dân quân…; Trả hồ sơ đề nghị miễn nhiệm về đơn vị đề nghị (Cục Dân… |
| Chỉ huy Bộ CHQS cấp tỉnh | 2 | Đối chiếu quyết định bổ nhiệm với bản gốc; Ghi quyết định miễn nhiệm Phó chỉ huy trưởng dư |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-08.1. Hồ sơ "Bảng chi trả phụ cấp chức vụ tháng"

**Các chặng:** Đang lập · Chờ CHT duyệt · Đã duyệt, chờ chi · Đã chi, khoá kỳ · Đã huỷ.

**Chặng kết thúc:** Đã chi, khoá kỳ · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập bảng chi trả phụ cấp tháng] → *Đang lập* → [Trình bảng phụ cấp cho Chỉ huy trưởng duyệt] → *Chờ CHT duyệt* → [Duyệt bảng chi trả phụ cấp tháng] → *Đã duyệt, chờ chi* → [Ghi nhận đã chi phụ cấp tháng] → *Đã chi, khoá kỳ* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập bảng chi trả phụ cấp tháng | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Đang lập | Bắt buộc nhập: năm của kỳ chi trả, tháng của kỳ chi trả, 1–12 |
| 2 | Điều chỉnh một dòng của bảng | Nhân viên tài chính kiêm hậu cần | Đang lập | giữ chặng | Làm lặp được |
| 3 | Trình bảng phụ cấp cho Chỉ huy trưởng duyệt | Nhân viên tài chính kiêm hậu cần | Đang lập | Chờ CHT duyệt |  |
| 4 | Duyệt bảng chi trả phụ cấp tháng | Chỉ huy trưởng Ban CHQS cấp xã | Chờ CHT duyệt | Đã duyệt, chờ chi |  |
| 5 | Trả lại bảng phụ cấp để sửa | Chỉ huy trưởng Ban CHQS cấp xã | Chờ CHT duyệt | Đang lập | Bắt buộc nhập: lý do CHT trả lại lần gần nhất |
| 6 | Huỷ bảng phụ cấp | Nhân viên tài chính kiêm hậu cần | Đang lập | Đã huỷ | Bắt buộc nhập: lý do NVTC huỷ bảng còn nháp |
| 7 | Ghi nhận đã chi phụ cấp tháng | Nhân viên tài chính kiêm hậu cần | Đã duyệt, chờ chi | Đã chi, khoá kỳ | Bắt buộc nhập: chứng từ chi trả |

**Kết quả:** hồ sơ "Bảng chi trả phụ cấp chức vụ tháng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-08.2. Hồ sơ "Chức vụ chỉ huy dân quân tự vệ"

**Các chặng:** Trong quy hoạch nguồn · Chờ đồng thuận hai bên · Chờ cấp trên quyết định · Đã tiếp nhận hồ sơ bổ nhiệm · Đã gửi đề nghị miễn nhiệm · Đã tiếp nhận hồ sơ miễn nhiệm · Đang giữ chức · Bị giáng chức, cách chức · Đã thôi giữ chức.

**Chặng kết thúc:** Đã thôi giữ chức.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Đưa vào quy hoạch nguồn chỉ huy] → *Trong quy hoạch nguồn* → [Vào sổ, phát hành quyết định bổ nhiệm] → *Đang giữ chức* → [Vào sổ, phát hành quyết định miễn nhiệm] → *Đã thôi giữ chức* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Đưa vào quy hoạch nguồn chỉ huy | Trợ lý Quân lực | (mở hồ sơ) | Trong quy hoạch nguồn | Bắt buộc nhập: chức vụ chỉ huy đơn vị Dân quân tự vệ, nhiệm vụ được giao |
| 2 | Mở hồ sơ bổ nhiệm theo danh sách kèm tờ trình thành lập đơn vị | Trợ lý Quân lực | (mở hồ sơ) | Trong quy hoạch nguồn | Bắt buộc nhập: chiến sĩ, chức vụ chỉ huy đơn vị Dân quân tự vệ, đơn vị, hạn của việc đang chạy ở cấp có thẩm quyền quyết định |
| 3 | Sửa thông tin quy hoạch | Trợ lý Quân lực | Trong quy hoạch nguồn | giữ chặng |  |
| 4 | Trình ký tờ trình xin ý kiến bổ nhiệm | Trợ lý Quân lực | Trong quy hoạch nguồn | giữ chặng |  |
| 5 | Gửi tờ trình xin ý kiến Chủ tịch UBND xã và Bộ CHQS tỉnh | Nhân viên văn thư cấp xã | Trong quy hoạch nguồn | Chờ đồng thuận hai bên |  |
| 6 | Gửi tờ trình đề nghị bổ nhiệm lên cấp có thẩm quyền | Nhân viên văn thư cấp xã | Trong quy hoạch nguồn | Chờ cấp trên quyết định | Hạn: Cơ quan tiếp nhận kiểm tính hợp lệ của hồ sơ và trình cấp có thẩm quyền trong 10 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3,… |
| 7 | Ghi nhận ý kiến Chủ tịch UBND xã | Trợ lý Quân lực | Chờ đồng thuận hai bên | giữ chặng | Bắt buộc nhập: ngày Chủ tịch UBND cấp xã cho ý kiến, văn bản ý kiến của Chủ tịch UBND cấp xã (ảnh/bản quét); Làm lặp được |
| 8 | Ghi ý kiến của Bộ CHQS tỉnh | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ đồng thuận hai bên | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Làm lặp được |
| 9 | Trình ký quyết định bổ nhiệm | Trợ lý Quân lực | Chờ đồng thuận hai bên | giữ chặng |  |
| 10 | Vào sổ, phát hành quyết định bổ nhiệm | Nhân viên văn thư cấp xã | Chờ đồng thuận hai bên, Chờ cấp trên quyết định, Trong quy hoạch nguồn | Đang giữ chức |  |
| 11 | Trình ký quyết định bổ nhiệm (đơn vị tự quyết định, không qua tờ trình) | Trợ lý Quân lực | Trong quy hoạch nguồn | giữ chặng |  |
| 12 | Ghi nhận quyết định bổ nhiệm của cấp trên | Trợ lý Quân lực | Chờ cấp trên quyết định | Đang giữ chức | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày có quyết định bổ nhiệm |
| 13 | Rút hồ sơ về quy hoạch | Trợ lý Quân lực | Chờ đồng thuận hai bên, Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | Trong quy hoạch nguồn | Bắt buộc nhập: điều kiện, lý do kèm theo ý kiến |
| 14 | Tiếp nhận hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ cấp trên quyết định | Đã tiếp nhận hồ sơ bổ nhiệm | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 15 | Trình ký văn bản trả lại hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: hồ sơ đề nghị bổ nhiệm thiếu gì, cần bổ sung thế nào |
| 16 | Trả lại hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh) — văn bản trả lại đã phát hành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | Trong quy hoạch nguồn |  |
| 17 | Trình ký quyết định bổ nhiệm (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi chưa tiếp nhận, kiểm hồ sơ đề nghị bổ nhiệm thì chưa trình ký quyết định được; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3, bước 3; Làm lặp được |
| 18 | Vào sổ, cấp số và phát hành quyết định bổ nhiệm (Bộ CHQS cấp tỉnh) | Văn thư Bộ CHQS cấp tỉnh | Đã tiếp nhận hồ sơ bổ nhiệm | Đang giữ chức | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 19 | Tiếp nhận hồ sơ đề nghị bổ nhiệm (quân khu) | Phòng Dân quân tự vệ, quân khu | Chờ cấp trên quyết định | Đã tiếp nhận hồ sơ bổ nhiệm | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 20 | Trình ký văn bản trả lại hồ sơ đề nghị bổ nhiệm (quân khu) | Phòng Dân quân tự vệ, quân khu | Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Bắt buộc nhập: hồ sơ đề nghị bổ nhiệm thiếu gì, cần bổ sung thế nào |
| 21 | Trả lại hồ sơ đề nghị bổ nhiệm (quân khu) — văn bản trả lại đã phát hành | Phòng Dân quân tự vệ, quân khu | Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | Trong quy hoạch nguồn |  |
| 22 | Trình ký quyết định bổ nhiệm (quân khu) | Phòng Dân quân tự vệ, quân khu | Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi chưa tiếp nhận, kiểm hồ sơ đề nghị bổ nhiệm thì chưa trình ký quyết định được; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3, bước 3; Làm lặp được |
| 23 | Vào sổ, cấp số và phát hành quyết định bổ nhiệm (quân khu) | Văn thư quân khu | Đã tiếp nhận hồ sơ bổ nhiệm | Đang giữ chức | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 24 | Giáng chức, cách chức | Chỉ huy trưởng Ban CHQS cấp xã | Đang giữ chức | Bị giáng chức, cách chức |  |
| 25 | Hết hiệu lực kỷ luật, trở lại giữ chức | Chỉ huy trưởng Ban CHQS cấp xã | Bị giáng chức, cách chức | Đang giữ chức |  |
| 26 | Trình ký quyết định miễn nhiệm | Trợ lý Quân lực | Đang giữ chức, Bị giáng chức, cách chức | giữ chặng | Bắt buộc nhập: căn cứ thôi giữ chức, lý do thôi giữ chức vụ |
| 27 | Vào sổ, phát hành quyết định miễn nhiệm | Nhân viên văn thư cấp xã | Đang giữ chức, Bị giáng chức, cách chức | Đã thôi giữ chức |  |
| 28 | Ghi nhận quyết định miễn nhiệm của cấp trên | Trợ lý Quân lực | Đang giữ chức, Bị giáng chức, cách chức, Đã gửi đề nghị miễn nhiệm | Đã thôi giữ chức | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày có quyết định thôi giữ chức, căn cứ thôi giữ chức, lý do thôi giữ chức vụ |
| 29 | Trình ký quyết định miễn nhiệm (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang giữ chức, Bị giáng chức, cách chức, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: căn cứ thôi giữ chức, lý do thôi giữ chức vụ; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3, bước 3; Làm lặp được |
| 30 | Vào sổ, cấp số và phát hành quyết định miễn nhiệm (Bộ CHQS cấp tỉnh) | Văn thư Bộ CHQS cấp tỉnh | Đang giữ chức, Bị giáng chức, cách chức, Đã tiếp nhận hồ sơ miễn nhiệm | Đã thôi giữ chức | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 31 | Trình ký quyết định miễn nhiệm (quân khu) | Phòng Dân quân tự vệ, quân khu | Đang giữ chức, Bị giáng chức, cách chức, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: căn cứ thôi giữ chức, lý do thôi giữ chức vụ; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3, bước 3; Làm lặp được |
| 32 | Vào sổ, cấp số và phát hành quyết định miễn nhiệm (quân khu) | Văn thư quân khu | Đang giữ chức, Bị giáng chức, cách chức, Đã tiếp nhận hồ sơ miễn nhiệm | Đã thôi giữ chức | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 33 | Trình ký tờ trình đề nghị miễn nhiệm | Trợ lý Quân lực | Đang giữ chức, Bị giáng chức, cách chức | giữ chặng | Bắt buộc nhập: căn cứ thôi giữ chức, lý do thôi giữ chức vụ |
| 34 | Vào sổ, gửi tờ trình đề nghị miễn nhiệm lên cấp có thẩm quyền | Nhân viên văn thư cấp xã | Đang giữ chức, Bị giáng chức, cách chức | Đã gửi đề nghị miễn nhiệm | Hạn: Cơ quan tiếp nhận kiểm tính hợp lệ của hồ sơ và trình cấp có thẩm quyền trong 10 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3,… |
| 35 | Tiếp nhận hồ sơ đề nghị miễn nhiệm (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi đề nghị miễn nhiệm | Đã tiếp nhận hồ sơ miễn nhiệm | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 36 | Trình ký văn bản trả lại hồ sơ đề nghị miễn nhiệm (Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi chưa có tờ trình đề nghị miễn nhiệm nào gửi tới; Bắt buộc nhập: hồ sơ đề nghị miễn nhiệm thiếu gì, cần bổ sung thế nào |
| 37 | Trả lại hồ sơ đề nghị miễn nhiệm (Bộ CHQS cấp tỉnh) — văn bản trả lại đã phát hành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Làm lặp được |
| 38 | Tiếp nhận hồ sơ đề nghị miễn nhiệm (quân khu) | Phòng Dân quân tự vệ, quân khu | Đã gửi đề nghị miễn nhiệm | Đã tiếp nhận hồ sơ miễn nhiệm | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 39 | Trình ký văn bản trả lại hồ sơ đề nghị miễn nhiệm (quân khu) | Phòng Dân quân tự vệ, quân khu | Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Chặn khi chưa có tờ trình đề nghị miễn nhiệm nào gửi tới; Bắt buộc nhập: hồ sơ đề nghị miễn nhiệm thiếu gì, cần bổ sung thế nào |
| 40 | Trả lại hồ sơ đề nghị miễn nhiệm (quân khu) — văn bản trả lại đã phát hành | Phòng Dân quân tự vệ, quân khu | Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Làm lặp được |
| 41 | Ghi nhận ý kiến Chủ tịch UBND xã về hồ sơ đề nghị của cơ quan, tổ chức (Ban CHQS cấp xã) | Trợ lý Quân lực | Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Chặn khi chưa tiếp nhận hồ sơ đề nghị của cơ quan, tổ chức thì chưa ghi ý kiến được; Bắt buộc nhập: ngày Chủ tịch UBND cấp xã cho ý kiến, văn bản ý kiến của Chủ tịch UBND cấp xã (ảnh/bản quét); Làm lặp được |
| 42 | Ghi ý kiến của Bộ CHQS tỉnh về hồ sơ đề nghị của cơ quan, tổ chức gửi Ban CHQS cấp xã | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi Ban CHQS xã chưa tiếp nhận hồ sơ đề nghị của cơ quan, tổ chức thì chưa ghi ý kiến được; Làm lặp được |
| 43 | Tiếp nhận hồ sơ đề nghị bổ nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức) | Trợ lý Quân lực | Chờ cấp trên quyết định | Đã tiếp nhận hồ sơ bổ nhiệm |  |
| 44 | Trình ký văn bản trả hồ sơ đề nghị bổ nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức) | Trợ lý Quân lực | Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Bắt buộc nhập: hồ sơ đề nghị bổ nhiệm thiếu gì, cần bổ sung thế nào |
| 45 | Trả hồ sơ đề nghị bổ nhiệm về đơn vị đề nghị (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ… | Chỉ huy trưởng Ban CHQS cấp xã | Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | Trong quy hoạch nguồn |  |
| 46 | Trình ký quyết định bổ nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức) | Trợ lý Quân lực | Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Chặn khi chưa tiếp nhận, kiểm hồ sơ đề nghị bổ nhiệm thì chưa trình ký quyết định được; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3, bước 3; Làm lặp được |
| 47 | Vào sổ, cấp số và phát hành quyết định bổ nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ… | Nhân viên văn thư cấp xã | Đã tiếp nhận hồ sơ bổ nhiệm | Đang giữ chức |  |
| 48 | Trình ký quyết định miễn nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức) | Trợ lý Quân lực | Đang giữ chức, Bị giáng chức, cách chức, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Bắt buộc nhập: căn cứ thôi giữ chức, lý do thôi giữ chức vụ; Hạn: Cấp có thẩm quyền ra quyết định trong 05 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3, bước 3; Làm lặp được |
| 49 | Vào sổ, cấp số và phát hành quyết định miễn nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan,… | Nhân viên văn thư cấp xã | Đang giữ chức, Bị giáng chức, cách chức, Đã tiếp nhận hồ sơ miễn nhiệm | Đã thôi giữ chức |  |
| 50 | Tiếp nhận hồ sơ đề nghị miễn nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức) | Trợ lý Quân lực | Đã gửi đề nghị miễn nhiệm | Đã tiếp nhận hồ sơ miễn nhiệm |  |
| 51 | Trình ký văn bản trả hồ sơ đề nghị miễn nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ… | Trợ lý Quân lực | Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Chặn khi chưa có tờ trình đề nghị miễn nhiệm nào gửi tới; Bắt buộc nhập: hồ sơ đề nghị miễn nhiệm thiếu gì, cần bổ sung thế nào |
| 52 | Trả hồ sơ đề nghị miễn nhiệm về đơn vị đề nghị (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ… | Chỉ huy trưởng Ban CHQS cấp xã | Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng |  |
| 53 | Ghi quyết định bổ nhiệm của Bộ trưởng Bộ Quốc phòng (Cục Dân quân tự vệ) | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Đã tiếp nhận hồ sơ bổ nhiệm | Đang giữ chức | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày có quyết định bổ nhiệm |
| 54 | Ghi quyết định miễn nhiệm của Bộ trưởng Bộ Quốc phòng (Cục Dân quân tự vệ) | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Đã tiếp nhận hồ sơ miễn nhiệm | Đã thôi giữ chức | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày có quyết định thôi giữ chức, căn cứ thôi giữ chức, lý do thôi giữ chức vụ |
| 55 | Tiếp nhận hồ sơ đề nghị bổ nhiệm (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ, ngành) | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Chờ cấp trên quyết định | Đã tiếp nhận hồ sơ bổ nhiệm |  |
| 56 | Trình ký văn bản trả hồ sơ đề nghị bổ nhiệm (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ,… | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | giữ chặng | Bắt buộc nhập: hồ sơ đề nghị bổ nhiệm thiếu gì, cần bổ sung thế nào |
| 57 | Trả hồ sơ đề nghị bổ nhiệm về đơn vị đề nghị (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ,… | Chỉ huy Cục Dân quân tự vệ | Chờ cấp trên quyết định, Đã tiếp nhận hồ sơ bổ nhiệm | Trong quy hoạch nguồn |  |
| 58 | Tiếp nhận hồ sơ đề nghị miễn nhiệm (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ, ngành) | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Đã gửi đề nghị miễn nhiệm | Đã tiếp nhận hồ sơ miễn nhiệm |  |
| 59 | Trình ký văn bản trả hồ sơ đề nghị miễn nhiệm (Cục Dân quân tự vệ — hồ sơ của Ban CHQS… | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Chặn khi chưa có tờ trình đề nghị miễn nhiệm nào gửi tới; Bắt buộc nhập: hồ sơ đề nghị miễn nhiệm thiếu gì, cần bổ sung thế nào |
| 60 | Trả hồ sơ đề nghị miễn nhiệm về đơn vị đề nghị (Cục Dân quân tự vệ — hồ sơ của Ban CHQS… | Chỉ huy Cục Dân quân tự vệ | Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng |  |
| 61 | Trả hồ sơ đề nghị bổ nhiệm về đơn vị khi văn thư cấp quyết định trả lại tờ trình | Văn thư Bộ CHQS cấp tỉnh | Chờ cấp trên quyết định | Trong quy hoạch nguồn |  |
| 62 | Trả hồ sơ đề nghị miễn nhiệm về đơn vị khi văn thư cấp quyết định trả lại tờ trình | Văn thư Bộ CHQS cấp tỉnh | Đã gửi đề nghị miễn nhiệm | giữ chặng | Chặn khi chưa có tờ trình đề nghị miễn nhiệm nào gửi đi |
| 63 | Thôi giữ chức do bị cách chức | Chỉ huy trưởng Ban CHQS cấp xã | Bị giáng chức, cách chức | Đã thôi giữ chức | Bắt buộc nhập: ngày có quyết định thôi giữ chức, căn cứ thôi giữ chức, lý do thôi giữ chức vụ |
| 64 | Đánh dấu hồ sơ bổ nhiệm, miễn nhiệm quá hạn | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Trong quy hoạch nguồn, Chờ đồng thuận hai bên, Chờ cấp trên quyết định, Đang giữ chức, Bị giáng chức, cách chức, Đã tiếp nhận hồ sơ bổ nhiệm, Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Chặn khi hồ sơ không có hạn nào đang chạy; Chặn khi hồ sơ đã được ghi quá hạn cho hạn đang chạy |
| 65 | Ghi người giữ chức đã thôi làm dân quân — mở việc miễn nhiệm | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang giữ chức, Bị giáng chức, cách chức, Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Chặn khi hồ sơ đã ghi người giữ chức thôi làm dân quân — việc miễn nhiệm đã mở; Bắt buộc nhập: người giữ chức thôi làm dân quân theo đường nào: cho thôi trước thời… |
| 66 | Ghi người giữ chức đã chuyển đơn vị — mở việc miễn nhiệm | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang giữ chức, Bị giáng chức, cách chức, Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | giữ chặng | Chặn khi hồ sơ đã ghi người giữ chức không còn ở đơn vị — việc miễn nhiệm đã mở |
| 67 | Thôi giữ chức theo quyết định giải thể đơn vị | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang giữ chức, Bị giáng chức, cách chức, Đã gửi đề nghị miễn nhiệm, Đã tiếp nhận hồ sơ miễn nhiệm | Đã thôi giữ chức | Bắt buộc nhập: ngày có quyết định thôi giữ chức |

**Kết quả:** hồ sơ "Chức vụ chỉ huy dân quân tự vệ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-08.3. Hồ sơ "Nhân sự Ban chỉ huy quân sự cấp xã"

**Các chặng:** Đã bố trí · Đã ghi quyết định, chờ đối chiếu · Đã bổ nhiệm · Đang bàn giao · Đã đóng.

**Chặng kết thúc:** Đã đóng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Bố trí người vào chức danh] → *Đã bố trí* → [Ghi nhận quyết định bổ nhiệm] → *Đã ghi quyết định, chờ đối chiếu* → [Đối chiếu quyết định bổ nhiệm với bản gốc] → *Đã bổ nhiệm* → [Chuyển công tác, bắt đầu bàn giao] → *Đang bàn giao* → [Đóng hồ sơ chức danh] → *Đã đóng* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Bố trí người vào chức danh | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đã bố trí | Bắt buộc nhập: tên chức danh, họ tên người giữ chức danh |
| 2 | Sửa thông tin bố trí | Chỉ huy trưởng Ban CHQS cấp xã | Đã bố trí | giữ chặng | Bắt buộc nhập: họ tên người giữ chức danh |
| 3 | Ghi nhận quyết định bổ nhiệm | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã bố trí | Đã ghi quyết định, chờ đối chiếu | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 4 | Đối chiếu quyết định bổ nhiệm với bản gốc | Chỉ huy Bộ CHQS cấp tỉnh | Đã ghi quyết định, chờ đối chiếu | Đã bổ nhiệm | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 5 | Chuyển công tác, bắt đầu bàn giao | Chỉ huy trưởng Ban CHQS cấp xã | Đã bổ nhiệm | Đang bàn giao | Bắt buộc nhập: lý do đóng: chuyển công tác, nghỉ, thay đổi biên chế, diện rời ghế |
| 6 | Ghi quyết định miễn nhiệm Phó chỉ huy trưởng dư | Chỉ huy Bộ CHQS cấp tỉnh | Đã bổ nhiệm | Đang bàn giao | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày quyết định miễn nhiệm có hiệu lực |
| 7 | Đóng hồ sơ chức danh | Chỉ huy trưởng Ban CHQS cấp xã | Đang bàn giao | Đã đóng | Bắt buộc nhập: ngày bàn giao |
| 8 | Ghi nhận thay đổi, chuyển công tác | Chỉ huy trưởng Ban CHQS cấp xã | Đã bổ nhiệm | giữ chặng | Bắt buộc nhập: ngày chuyển công tác, chuyển đi đâu, giữ chức gì, căn cứ chuyển công tác; Làm lặp được |
| 9 | Chốt số tháng công tác tính thâm niên | Chỉ huy trưởng Ban CHQS cấp xã | Đã bổ nhiệm | giữ chặng | Bắt buộc nhập: số tháng công tác tính thâm niên, chốt số tháng công tác tới ngày |

**Kết quả:** hồ sơ "Nhân sự Ban chỉ huy quân sự cấp xã" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-09. Mở rộng lực lượng dân quân tự vệ

**Mã yêu cầu:** YC-MCT1-020.

**Mục đích.** Thực hiện lệnh mở rộng lực lượng DQTV: trình ký, quyết định, đối chiếu, khép đợt hoặc giải thể lực lượng mở rộng.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 10, 13, 16, 22); Luật số 22/2018/QH14 (Điều 18, 19); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19).

**Hồ sơ quy trình quản lý:** *Đợt mở rộng lực lượng* (9 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 4 | Xác nhận lệnh mở rộng đã ký, mở đợt; Chọn người từ sổ nghĩa vụ; Chốt danh sách, trình ký; Xác nhận quyết định đã ký, đính kèm ảnh |
| Nhân viên văn thư cấp xã | 1 | Gửi Chủ tịch Uỷ ban nhân dân cấp xã |
| Chỉ huy trưởng Ban CHQS cấp xã | 4 | Đối chiếu bản ký gốc; Gọi vào lực lượng, khép đợt; Giải thể lực lượng mở rộng theo lệnh bãi bỏ; Huỷ đợt mở rộng |

#### QT-MCT1-09.1. Hồ sơ "Đợt mở rộng lực lượng"

**Các chặng:** Đã có lệnh · Đã trình ký · Đã có quyết định · Đã đối chiếu · Đã khép đợt · Đã giải thể · Đã huỷ.

**Chặng kết thúc:** Đã giải thể · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Xác nhận lệnh mở rộng đã ký, mở đợt] → *Đã có lệnh* → [Gửi Chủ tịch Uỷ ban nhân dân cấp xã] → *Đã trình ký* → [Xác nhận quyết định đã ký, đính kèm ảnh] → *Đã có quyết định* → [Đối chiếu bản ký gốc] → *Đã đối chiếu* → [Gọi vào lực lượng, khép đợt] → *Đã khép đợt* → [Giải thể lực lượng mở rộng theo lệnh bãi bỏ] → *Đã giải thể* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Xác nhận lệnh mở rộng đã ký, mở đợt | Trợ lý Quân lực | (mở hồ sơ) | Đã có lệnh | Ghi quyết định ký ngoài hệ thống của Chủ tịch nước, Bộ trưởng Bộ Quốc phòng; đính kèm bản chụp; Bắt buộc nhập: căn cứ mở rộng, ngày nhận lệnh, mở đợt, văn bản đến (chọn từ sổ văn bản đến), nhiệm vụ được giao |
| 2 | Chọn người từ sổ nghĩa vụ | Trợ lý Quân lực | Đã có lệnh | giữ chặng | Làm lặp được |
| 3 | Chốt danh sách, trình ký | Trợ lý Quân lực | Đã có lệnh | giữ chặng |  |
| 4 | Gửi Chủ tịch Uỷ ban nhân dân cấp xã | Nhân viên văn thư cấp xã | Đã có lệnh | Đã trình ký |  |
| 5 | Xác nhận quyết định đã ký, đính kèm ảnh | Trợ lý Quân lực | Đã trình ký | Đã có quyết định | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 6 | Đối chiếu bản ký gốc | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định | Đã đối chiếu | Phải có văn bản quyết định đã ký |
| 7 | Gọi vào lực lượng, khép đợt | Chỉ huy trưởng Ban CHQS cấp xã | Đã đối chiếu | Đã khép đợt | Phải có văn bản quyết định đã ký; Bắt buộc nhập: ngày khép đợt, đã gọi xong |
| 8 | Giải thể lực lượng mở rộng theo lệnh bãi bỏ | Chỉ huy trưởng Ban CHQS cấp xã | Đã khép đợt | Đã giải thể | Bắt buộc nhập: ngày giải thể lực lượng mở rộng theo lệnh bãi bỏ |
| 9 | Huỷ đợt mở rộng | Chỉ huy trưởng Ban CHQS cấp xã | Đã có lệnh, Đã trình ký, Đã có quyết định, Đã đối chiếu | Đã huỷ | Bắt buộc nhập: vì sao huỷ đợt |

**Kết quả:** hồ sơ "Đợt mở rộng lực lượng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-10. Đào tạo Chỉ huy trưởng Ban CHQS cấp xã

**Mã yêu cầu:** YC-MCT1-021.

**Mục đích.** Theo dõi học viên đào tạo chức danh Chỉ huy trưởng Ban CHQS cấp xã: đào tạo, tốt nghiệp, cam kết công tác.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV.

**Căn cứ áp dụng (trích từ các bước):** Luật số 14/2026/QH16 (Điều 9, 10); Thông tư số 87/2011/TT-BQP (Điều 3, 12, 15); Thông tư số 107/2010/TT-BQP; Luật số 48/2019/QH14 (Điều 49); Thông tư liên tịch số 01/2013/TTLT-BNV-BQP (Điều 19, 20).

**Hồ sơ quy trình quản lý:** *Học viên đào tạo Chỉ huy trưởng* (16 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 10 | Ghi nhận học viên đang học; Ghi nhận hợp đồng đào tạo, nhập học; Ghi nhận kết quả năm học; Ghi nhận buộc thôi học |
| Nhân viên tài chính kiêm hậu cần | 1 | Ghi nhận đã thanh toán cho nhà trường |
| Chỉ huy Bộ CHQS cấp tỉnh | 2 | Phong quân hàm thiếu úy sĩ quan dự bị; Ghi nhận học viên mất ghế vì xã dư Phó |
| Chỉ huy trưởng Ban CHQS cấp xã | 3 | Ghi nhận học viên rời ghế theo diện được miễn 36 tháng; Ghi nhận học viên rời ghế trước hạn cam kết; Ghi nhận học viên rời ghế không do lỗi |

#### QT-MCT1-10.1. Hồ sơ "Học viên đào tạo Chỉ huy trưởng"

**Các chặng:** Đang đào tạo · Đã tốt nghiệp · Đang trong cam kết công tác · Đã hoàn thành cam kết · Kết thúc sớm.

**Chặng kết thúc:** Đã hoàn thành cam kết · Kết thúc sớm.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi nhận học viên đang học] → *Đang đào tạo* → [Ghi nhận tốt nghiệp] → *Đã tốt nghiệp* → [Bố trí sử dụng, bắt đầu cam kết công tác] → *Đang trong cam kết công tác* → [Xác nhận hoàn thành cam kết công tác] → *Đã hoàn thành cam kết* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi nhận học viên đang học | Trợ lý Quân lực | (mở hồ sơ) | Đang đào tạo | Bắt buộc nhập: họ tên học viên, trình độ đào tạo, chỉ tiêu kế hoạch, nhà trường quân đội đào tạo, ngày có kết quả trúng tuyển, thôn, tổ dân phố nơi cư trú, … |
| 2 | Ghi nhận hợp đồng đào tạo, nhập học | Trợ lý Quân lực | Đang đào tạo | giữ chặng | Chặn khi hồ sơ này đã ghi nhận hợp đồng đào tạo rồi; Bắt buộc nhập: số hợp đồng đào tạo, ngày ký hợp đồng đào tạo, ngày nhập học, ảnh/bản quét hợp đồng đào tạo đã ký, số tiền ghi trong hợp đồng đào tạo |
| 3 | Ghi nhận đã thanh toán cho nhà trường | Nhân viên tài chính kiêm hậu cần | Đang đào tạo | giữ chặng | Bắt buộc nhập: ngày thanh toán gần nhất cho nhà trường; Làm lặp được |
| 4 | Ghi nhận kết quả năm học | Trợ lý Quân lực | Đang đào tạo | giữ chặng | Bắt buộc nhập: năm học gần nhất nhà trường đã báo kết quả (năm dương lịch); Làm lặp được |
| 5 | Ghi nhận buộc thôi học | Trợ lý Quân lực | Đang đào tạo | Kết thúc sớm | Chặn khi chưa có kết quả năm học của nhà trường — ghi nhận kết quả năm học trước khi ghi nhận buộc thôi học; Bắt buộc nhập: lý do kết thúc sớm, ngày kết thúc sớm, diễn giải việc kết thúc sớm |
| 6 | Ghi nhận tốt nghiệp | Trợ lý Quân lực | Đang đào tạo | Đã tốt nghiệp | Chặn khi chưa có kết quả năm học của nhà trường — ghi nhận kết quả năm học trước khi ghi nhận tốt nghiệp; Bắt buộc nhập: ngày tốt nghiệp |
| 7 | Phong quân hàm thiếu úy sĩ quan dự bị | Chỉ huy Bộ CHQS cấp tỉnh | Đã tốt nghiệp | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: ngày phong quân hàm thiếu úy sĩ quan dự bị, văn bản đến (chọn từ sổ văn bản đến), số quyết định phong quân hàm |
| 8 | Bố trí sử dụng, bắt đầu cam kết công tác | Trợ lý Quân lực | Đã tốt nghiệp | Đang trong cam kết công tác |  |
| 9 | Ghi nhận học viên mất ghế vì xã dư Phó | Chỉ huy Bộ CHQS cấp tỉnh | Đang trong cam kết công tác | Đã tốt nghiệp | Bắt buộc nhập: ngày ghế bị miễn nhiệm vì xã dư Phó, số tháng đã công tác ở ghế cũ |
| 10 | Ghi nhận học viên rời ghế theo diện được miễn 36 tháng | Chỉ huy trưởng Ban CHQS cấp xã | Đang trong cam kết công tác | Đã tốt nghiệp | Bắt buộc nhập: ngày ghế bị miễn nhiệm vì xã dư Phó, số tháng đã công tác ở ghế cũ |
| 11 | Ghi nhận số căn cước của học viên | Trợ lý Quân lực | Đang đào tạo, Đã tốt nghiệp, Đang trong cam kết công tác | giữ chặng |  |
| 12 | Ghi nhận học viên rời ghế trước hạn cam kết | Chỉ huy trưởng Ban CHQS cấp xã | Đang trong cam kết công tác | Kết thúc sớm | Bắt buộc nhập: ngày kết thúc sớm, diễn giải việc kết thúc sớm |
| 13 | Ghi nhận học viên rời ghế không do lỗi | Chỉ huy trưởng Ban CHQS cấp xã | Đang trong cam kết công tác | Kết thúc sớm | Bắt buộc nhập: ngày kết thúc sớm, diễn giải việc kết thúc sớm |
| 14 | Xác nhận hoàn thành cam kết công tác | Trợ lý Quân lực | Đang trong cam kết công tác | Đã hoàn thành cam kết | Bắt buộc nhập: ngày xác nhận hoàn thành cam kết |
| 15 | Ghi nhận vi phạm cam kết công tác | Trợ lý Quân lực | Đang trong cam kết công tác | Kết thúc sớm | Bắt buộc nhập: lý do kết thúc sớm, ngày kết thúc sớm, diễn giải việc kết thúc sớm |
| 16 | Ghi nhận nghĩa vụ bồi hoàn chi phí đào tạo | Trợ lý Quân lực | Kết thúc sớm | giữ chặng | Chặn khi hồ sơ này đã ghi nhận nghĩa vụ bồi hoàn rồi — ghi lần hai là đòi bồi hoàn hai lượt; Bắt buộc nhập: ngày ghi nhận nghĩa vụ bồi hoàn, diễn giải nghĩa vụ bồi hoàn |

**Kết quả:** hồ sơ "Học viên đào tạo Chỉ huy trưởng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-11. Trình độ đào tạo, bồi dưỡng của cán bộ

**Mã yêu cầu:** YC-MCT1-022.

**Mục đích.** Ghi nhận và duyệt trình độ, chứng chỉ đào tạo, bồi dưỡng của cán bộ quân sự.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV.

**Căn cứ áp dụng (trích từ các bước):** Thông tư số 87/2011/TT-BQP.

**Hồ sơ quy trình quản lý:** *Trình độ đào tạo, bồi dưỡng* (7 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 3 | Ghi nhận trình độ đào tạo, bồi dưỡng; Ghi trình độ khi học viên tốt nghiệp; Gửi lại để duyệt |
| Chỉ huy Bộ CHQS cấp tỉnh | 2 | Duyệt trình độ; Trả lại để sửa |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Duyệt trình độ của trợ lý, nhân viên; Trả lại trình độ để sửa |

#### QT-MCT1-11.1. Hồ sơ "Trình độ đào tạo, bồi dưỡng"

**Các chặng:** Chờ duyệt · Đã ghi nhận · Bị trả lại.

**Chặng kết thúc:** Đã ghi nhận.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi nhận trình độ đào tạo, bồi dưỡng] → *Chờ duyệt* → [Duyệt trình độ] → *Đã ghi nhận* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi nhận trình độ đào tạo, bồi dưỡng | Trợ lý Quân lực | (mở hồ sơ) | Chờ duyệt | Bắt buộc nhập: công dân, loại trình độ, mức đạt được |
| 2 | Ghi trình độ khi học viên tốt nghiệp | Trợ lý Quân lực | (mở hồ sơ) | Đã ghi nhận | Bắt buộc nhập: công dân, học viên, loại trình độ, mức đạt được |
| 3 | Duyệt trình độ | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt | Đã ghi nhận | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 4 | Trả lại để sửa | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt | Bị trả lại | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do trả lại lần gần nhất |
| 5 | Gửi lại để duyệt | Trợ lý Quân lực | Bị trả lại | Chờ duyệt | Bắt buộc nhập: loại trình độ, mức đạt được |
| 6 | Duyệt trình độ của trợ lý, nhân viên | Chỉ huy trưởng Ban CHQS cấp xã | Chờ duyệt | Đã ghi nhận |  |
| 7 | Trả lại trình độ để sửa | Chỉ huy trưởng Ban CHQS cấp xã | Chờ duyệt | Bị trả lại | Bắt buộc nhập: lý do trả lại lần gần nhất |

**Kết quả:** hồ sơ "Trình độ đào tạo, bồi dưỡng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-12. Huấn luyện, diễn tập, tập huấn, hội thi

**Mã yêu cầu:** YC-MCT1-023.

**Mục đích.** Lập, trình duyệt kế hoạch đợt huấn luyện (cả diễn tập, tập huấn, hội thi, hội thao); triệu tập, điểm danh, ghi kết quả, chốt ngày công; cử dân quân dự huấn luyện do cấp trên tổ chức. Phần diễn tập dùng chung với mảng CTQP.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: kế hoạch và kết quả huấn luyện, điểm danh huấn luyện.

**Căn cứ áp dụng (trích từ các bước):** Thông tư số 87/2011/TT-BQP; Luật số 48/2019/QH14 (Điều 27, 28, 34, 38); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19); Thông tư số 69/2020/TT-BQP (Điều 3, 6, 7, 8, 10); Thông tư số 47/2024; Thông tư số 83/2025; Nghị định số 72/2020/NĐ-CP (Điều 11); Nghị định số 218/2025/NĐ-CP (Điều 18).

**Hồ sơ quy trình quản lý:** *Dân quân tham gia huấn luyện do cấp trên tổ chức* (3 bước); *Sự kiện — huấn luyện, hội thi, diễn tập, hội nghị* (35 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 23 | Đưa người đi; Rút lại; Lập kế hoạch huấn luyện; Sửa kế hoạch |
| Trợ lý Quân lực | 3 | Nhận kết quả về hồ sơ; Lập đề nghị trợ cấp ngày công; Ghi kết quả vào hồ sơ chiến sĩ |
| Nhân viên văn thư cấp xã | 1 | Gửi Bộ CHQS tỉnh |
| Chỉ huy Bộ CHQS cấp tỉnh | 5 | Phê duyệt kế hoạch huấn luyện; Phê duyệt kế hoạch huấn luyện của tỉnh; Phê duyệt kế hoạch của cấp mình; Phê duyệt nội dung, thời gian huấn luyện |
| Chỉ huy trưởng Ban CHQS cấp xã | 3 | Trả lại kế hoạch huấn luyện; Trả lại nội dung, thời gian huấn luyện; Duyệt kết quả huấn luyện |
| Nhân viên quân khí kiêm thủ kho | 1 | Xác nhận bảo đảm vật chất |
| Nhân viên tài chính kiêm hậu cần | 2 | Lập dự trù kinh phí; Xác nhận bảo đảm kinh phí |

#### QT-MCT1-12.1. Hồ sơ "Dân quân tham gia huấn luyện do cấp trên tổ chức"

**Các chặng:** Đã cử · Đã nhận kết quả · Đã rút.

**Chặng kết thúc:** Đã nhận kết quả · Đã rút.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Đưa người đi] → *Đã cử* → [Nhận kết quả về hồ sơ] → *Đã nhận kết quả* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Đưa người đi | Trợ lý Tác huấn | (mở hồ sơ) | Đã cử | Bắt buộc nhập: chỉ tiêu kế hoạch, danh sách chiến sĩ, ngày xã cử |
| 2 | Rút lại | Trợ lý Tác huấn | Đã cử | Đã rút | Bắt buộc nhập: lý do rút |
| 3 | Nhận kết quả về hồ sơ | Trợ lý Quân lực | Đã cử | Đã nhận kết quả | Bắt buộc nhập: kết quả của người được cử, theo kết quả đợt do cấp tổ chức ghi |

**Kết quả:** hồ sơ "Dân quân tham gia huấn luyện do cấp trên tổ chức" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-12.2. Hồ sơ "Sự kiện — huấn luyện, hội thi, diễn tập, hội nghị"

**Các chặng:** Bản nháp · Đã trình cấp trên · Chờ quân khu phê duyệt nội dung, thời gian · Đã trình quân khu nội dung, thời gian · Đã phê duyệt · Đã triệu tập · Đang huấn luyện · Đã báo cáo kết quả · Đã khoá số ngày.

**Chặng kết thúc:** Đã khoá số ngày.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập kế hoạch huấn luyện] → *Bản nháp* → [Phê duyệt kế hoạch của cấp mình] → *Đã phê duyệt* → [Triệu tập chiến sĩ] → *Đã triệu tập* → [Điểm danh, bắt đầu huấn luyện] → *Đang huấn luyện* → [Báo cáo kết quả huấn luyện] → *Đã báo cáo kết quả* → [Khóa số ngày tham gia] → *Đã khoá số ngày* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập kế hoạch huấn luyện | Trợ lý Tác huấn | (mở hồ sơ) | Bản nháp | Bắt buộc nhập: tên đợt, huấn luyện, hội thi, hội thao, diễn tập, tập huấn/bồi dưỡng, giao…, cấp tổ chức huấn luyện, từ ngày, đến ngày, chỉ tiêu kế hoạch, … |
| 2 | Sửa kế hoạch | Trợ lý Tác huấn | Bản nháp | Bản nháp |  |
| 3 | Trình ký tờ trình kế hoạch huấn luyện | Trợ lý Tác huấn | Bản nháp | giữ chặng |  |
| 4 | Gửi Bộ CHQS tỉnh | Nhân viên văn thư cấp xã | Bản nháp | Đã trình cấp trên |  |
| 5 | Xác nhận văn bản cho phép dùng đạn thật | Trợ lý Tác huấn | Bản nháp, Đã trình cấp trên | giữ chặng | Chặn khi Đợt này đã có văn bản cho phép dùng đạn thật rồi; Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 6 | Phê duyệt kế hoạch huấn luyện | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình cấp trên | Đã phê duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 7 | Phê duyệt kế hoạch huấn luyện của tỉnh | Chỉ huy Bộ CHQS cấp tỉnh | Bản nháp | Chờ quân khu phê duyệt nội dung, thời gian |  |
| 8 | Phê duyệt kế hoạch của cấp mình | Chỉ huy Bộ CHQS cấp tỉnh | Bản nháp | Đã phê duyệt |  |
| 9 | Ghi phê duyệt của cấp trên | Trợ lý Tác huấn | Bản nháp | Đã phê duyệt | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 10 | Ghi cấp trên không duyệt | Trợ lý Tác huấn | Bản nháp | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), lý do cấp trên trực tiếp không duyệt kế hoạch tập huấn, bồi dưỡng của…; Làm lặp được |
| 11 | Trình ký văn bản trả lại kế hoạch huấn luyện | Trợ lý Tác huấn | Đã trình cấp trên | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 12 | Trả lại kế hoạch huấn luyện | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình cấp trên | Bản nháp |  |
| 13 | Nhận lại để sửa | Trợ lý Tác huấn | Đã trình cấp trên, Chờ quân khu phê duyệt nội dung, thời gian, Đã trình quân khu nội dung, thời gian, Đã phê duyệt | Bản nháp |  |
| 14 | Trình ký tờ trình nội dung, thời gian huấn luyện | Trợ lý Tác huấn | Chờ quân khu phê duyệt nội dung, thời gian | giữ chặng |  |
| 15 | Gửi tờ trình nội dung, thời gian lên quân khu | Trợ lý Tác huấn | Chờ quân khu phê duyệt nội dung, thời gian | Đã trình quân khu nội dung, thời gian | Chặn khi tờ trình nội dung, thời gian đã gửi quân khu |
| 16 | Phê duyệt nội dung, thời gian huấn luyện | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình quân khu nội dung, thời gian | Đã phê duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi nội dung, thời gian huấn luyện của đợt này đã được phê duyệt rồi; Phải có văn bản quyết định đã ký |
| 17 | Trình ký văn bản trả lại nội dung, thời gian huấn luyện | Trợ lý Tác huấn | Đã trình quân khu nội dung, thời gian | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do cấp trên trực tiếp (quân khu) trả lại nội dung, thời gian huấn… |
| 18 | Trả lại nội dung, thời gian huấn luyện | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình quân khu nội dung, thời gian | Bản nháp | Bắt buộc nhập: lý do cấp trên trực tiếp (quân khu) trả lại nội dung, thời gian huấn… |
| 19 | Triệu tập chiến sĩ | Trợ lý Tác huấn | Đã phê duyệt | Đã triệu tập | Phải có văn bản quyết định đã ký |
| 20 | Xác nhận bảo đảm vật chất | Nhân viên quân khí kiêm thủ kho | Đã phê duyệt, Đã triệu tập | giữ chặng | Chặn khi đợt này đã xác nhận bảo đảm vật chất rồi; Phải có văn bản quyết định đã ký |
| 21 | Lập dự trù kinh phí | Nhân viên tài chính kiêm hậu cần | Bản nháp, Đã trình cấp trên, Chờ quân khu phê duyệt nội dung, thời gian, Đã trình quân khu nội dung, thời gian, Đã phê duyệt, Đã triệu tập, Đang huấn luyện, Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Chặn khi đợt này đã có dự trù kinh phí — cần thêm thì bấm Lập thêm dự trù kinh phí |
| 22 | Xác nhận bảo đảm kinh phí | Nhân viên tài chính kiêm hậu cần | Đã phê duyệt, Đã triệu tập | giữ chặng | Chặn khi đợt này đã xác nhận bảo đảm kinh phí rồi; Phải có văn bản quyết định đã ký |
| 23 | Điểm danh, bắt đầu huấn luyện | Trợ lý Tác huấn | Đã triệu tập, Đang huấn luyện | Đang huấn luyện | Chặn khi chưa xác nhận bảo đảm vật chất — Nhân viên quân khí kiêm thủ kho phải xác nhận trước (Thông tư 78 Điều 5 khoản 2 điểm c); Làm lặp được |
| 24 | Ghi lượt quét mã QR điểm danh | Trợ lý Tác huấn | Đã triệu tập, Đang huấn luyện, Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Bắt buộc nhập: chiến sĩ; Làm lặp được |
| 25 | Báo cáo kết quả huấn luyện | Trợ lý Tác huấn | Đang huấn luyện | Đã báo cáo kết quả | Bắt buộc nhập: kết quả chung của đợt, nội dung báo cáo kết quả, chỉ lệnh huấn luyện năm mà xếp loại này căn cứ vào |
| 26 | Duyệt kết quả huấn luyện | Chỉ huy trưởng Ban CHQS cấp xã | Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Chặn khi chưa báo cáo kết quả thì chưa có gì để duyệt — Trợ lý Tác huấn báo cáo trước (Quyết định 1126/QĐ-TM Điều 8 khoản 2); Chặn khi kết quả đợt này đã duyệt rồi — duyệt lần hai sẽ chạy lại cả ba việc phía sau |
| 27 | Khóa số ngày tham gia (hệ thống tự làm) | Trợ lý Tác huấn | Đã báo cáo kết quả | Đã khoá số ngày | Chặn khi chưa điểm danh thì chưa có số ngày để khóa; Chặn khi số ngày của đợt này đã khóa rồi — đây là căn cứ chi trả trợ cấp ngày công, sửa lại phải nêu lý do |
| 28 | Lập đề nghị trợ cấp ngày công | Trợ lý Quân lực | Đang huấn luyện, Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Chặn khi chưa khóa số ngày thì chưa có căn cứ tính trợ cấp — khóa số ngày tham gia trước; Chặn khi đợt này đã phát sinh hồ sơ trợ cấp ngày công rồi — lập lần hai là chi đúp cho cùng số ngày |
| 29 | Ghi kết quả vào hồ sơ chiến sĩ (hệ thống tự làm) | Trợ lý Quân lực | Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Chặn khi kết quả đợt này đã ghi vào hồ sơ chiến sĩ rồi — ghi lần hai sẽ cộng dồn sai số ngày huấn luyện |
| 30 | Dựng dự thảo văn bản báo cáo kết quả (hệ thống tự làm) | Trợ lý Tác huấn | Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Chặn khi đợt này đã có dự thảo văn bản báo cáo kết quả rồi |
| 31 | Trình ký quyết định trao giải hội thi, hội thao | Trợ lý Tác huấn | Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Chặn khi chưa báo cáo kết quả thì chưa xếp giải được — báo cáo kết quả trước; Bắt buộc nhập: giải đã xếp của hội thi, hội thao |
| 32 | Ghi giải hội thi, hội thao — quyết định đã phát hành | Trợ lý Tác huấn | Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng |  |
| 33 | Ghi giấy chứng nhận tập huấn | Trợ lý Tác huấn | Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Chặn khi đợt này đã ghi giấy chứng nhận rồi; Bắt buộc nhập: những người được cấp giấy chứng nhận tập huấn của đợt, nơi cấp giấy chứng nhận tập huấn |
| 34 | Ghi nhận kiểm tra công tác tổ chức | Chỉ huy Bộ CHQS cấp tỉnh | Đã triệu tập, Đang huấn luyện, Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: ngày cấp trên kiểm tra công tác tổ chức, cơ quan kiểm tra, nhận xét của cấp trên về công tác tổ chức; Làm lặp được |
| 35 | Đề nghị xử lý vi phạm người vắng huấn luyện | Trợ lý Tác huấn | Đã triệu tập, Đang huấn luyện, Đã báo cáo kết quả, Đã khoá số ngày | giữ chặng |  |

**Kết quả:** hồ sơ "Sự kiện — huấn luyện, hội thi, diễn tập, hội nghị" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-13. Điều động lực lượng DQTV khi bình thường

**Mã yêu cầu:** YC-MCT1-024.

**Mục đích.** Lập lệnh điều động DQTV làm nhiệm vụ (phòng chống thiên tai, tìm kiếm cứu nạn, giữ gìn an ninh, bảo vệ môi trường); xin nhất trí, ký lệnh, cấp số, triển khai, báo cáo, chốt ngày công.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: kế hoạch và kết quả huấn luyện, điểm danh huấn luyện.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 30, 31, 32, 34); Luật số 98/2025; Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 15, 18, 19); Nghị định số 02/2020/NĐ-CP; Luật số 18/2023/QH15 (Điều 3, 21); Nghị định số 72/2020/NĐ-CP (Điều 11); Nghị định số 218/2025/NĐ-CP (Điều 19).

**Hồ sơ quy trình quản lý:** *Lệnh điều động* (26 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy trưởng Ban CHQS cấp xã | 5 | Lập lệnh điều động; Sửa dự thảo lệnh điều động; Nhận lại dự thảo để sửa; Huỷ dự thảo lệnh điều động |
| Trợ lý Tác huấn | 15 | Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh; Trình ký tờ trình điều động; Trình ký văn bản không nhất trí lệnh điều động; Trình ký lệnh điều động |
| Nhân viên văn thư cấp xã | 2 | Vào sổ và gửi Bộ CHQS tỉnh; Cấp số lệnh điều động |
| Chỉ huy Bộ CHQS cấp tỉnh | 2 | Nhất trí lệnh điều động; Không nhất trí |
| Trợ lý Quân lực | 2 | Lập đề nghị trợ cấp ngày công; Ghi điều động vào hồ sơ chiến sĩ |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-13.1. Hồ sơ "Lệnh điều động"

**Các chặng:** Đang lập, chờ nhất trí · Đã trình Bộ CHQS tỉnh · Lệnh đã có số, chờ triển khai · Đang xếp người · Đang thực hiện nhiệm vụ · Đã hoàn thành, đã báo cáo · Đã chốt ngày công · Đã huỷ dự thảo.

**Chặng kết thúc:** Đã chốt ngày công · Đã huỷ dự thảo.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập lệnh điều động] → *Đang lập, chờ nhất trí* → [Cấp số lệnh điều động] → *Lệnh đã có số, chờ triển khai* → [Tiếp nhận, triển khai lệnh] → *Đang thực hiện nhiệm vụ* → [Hoàn thành nhiệm vụ, báo cáo] → *Đã hoàn thành, đã báo cáo* → [Khóa số ngày làm nhiệm vụ] → *Đã chốt ngày công* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập lệnh điều động | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đang lập, chờ nhất trí | Bắt buộc nhập: loại nhiệm vụ, từ ngày, đến ngày, địa bàn thực hiện, đơn vị, nhiệm vụ được giao |
| 2 | Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh | Trợ lý Tác huấn | Đang lập, chờ nhất trí | giữ chặng | Chặn khi lệnh này đã ghi nhận nhất trí của Chủ tịch UBND rồi; Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 3 | Trình ký tờ trình điều động | Trợ lý Tác huấn | Đang lập, chờ nhất trí | giữ chặng | Chặn khi chưa ghi nhận nhất trí của Chủ tịch UBND — gắn bản đã ký rồi mới trình ký tờ trình |
| 4 | Vào sổ và gửi Bộ CHQS tỉnh | Nhân viên văn thư cấp xã | Đang lập, chờ nhất trí | Đã trình Bộ CHQS tỉnh | Chặn khi Chưa có nhất trí của Chủ tịch UBND xã |
| 5 | Nhất trí lệnh điều động | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình Bộ CHQS tỉnh | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi cấp trên đã ra văn bản không nhất trí lệnh này ở lượt trình này — không nhất trí rồi thì không bấm Nhất trí nữa |
| 6 | Trình ký văn bản không nhất trí lệnh điều động | Trợ lý Tác huấn | Đã trình Bộ CHQS tỉnh | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Chặn khi cấp trên đã nhất trí lệnh này — không đổi sang không nhất trí được |
| 7 | Không nhất trí | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình Bộ CHQS tỉnh | giữ chặng | Làm lặp được |
| 8 | Trình ký lệnh điều động | Trợ lý Tác huấn | Đã trình Bộ CHQS tỉnh, Đang lập, chờ nhất trí | giữ chặng |  |
| 9 | Cấp số lệnh điều động | Nhân viên văn thư cấp xã | Đã trình Bộ CHQS tỉnh, Đang lập, chờ nhất trí | Lệnh đã có số, chờ triển khai |  |
| 10 | Sửa dự thảo lệnh điều động | Chỉ huy trưởng Ban CHQS cấp xã | Đang lập, chờ nhất trí | giữ chặng |  |
| 11 | Chủ tịch UBND xã không nhất trí | Trợ lý Tác huấn | Đang lập, chờ nhất trí | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 12 | Nhận lại dự thảo để sửa | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình Bộ CHQS tỉnh | Đang lập, chờ nhất trí | Chặn khi Bộ CHQS tỉnh chưa có ý kiến không nhất trí ở lượt trình này; Chặn khi cấp trên đã nhất trí lệnh này — xã không nhận lại dự thảo để sửa nữa; Phải có văn bản quyết định đã ký |
| 13 | Huỷ dự thảo lệnh điều động | Chỉ huy trưởng Ban CHQS cấp xã | Đang lập, chờ nhất trí, Đã trình Bộ CHQS tỉnh | Đã huỷ dự thảo | Bắt buộc nhập: vì sao dự thảo không thành |
| 14 | Tiếp nhận, triển khai lệnh | Trợ lý Tác huấn | Lệnh đã có số, chờ triển khai | Đang thực hiện nhiệm vụ | Chặn khi lệnh chưa có số — văn thư cấp số rồi mới triển khai |
| 15 | Nhận quyết định điều động của cấp trên | Trợ lý Tác huấn | (mở hồ sơ) | Đang xếp người | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), cấp quyết định điều động, loại nhiệm vụ, từ ngày, đến ngày, địa bàn thực hiện, … |
| 16 | Xếp người theo quyết định | Trợ lý Tác huấn | Đang xếp người | giữ chặng | Bắt buộc nhập: danh sách chiến sĩ; Làm lặp được |
| 17 | Xác nhận đủ người, thực hiện nhiệm vụ | Trợ lý Tác huấn | Đang xếp người | Đang thực hiện nhiệm vụ |  |
| 18 | Ghi nhận phối hợp lực lượng | Trợ lý Tác huấn | Đang thực hiện nhiệm vụ | giữ chặng | Bắt buộc nhập: lĩnh vực phối hợp; Làm lặp được |
| 19 | Trình ký đề nghị UBND huy động | Trợ lý Tác huấn | Đang thực hiện nhiệm vụ | giữ chặng | Bắt buộc nhập: đề nghị Chủ tịch UBND cấp nào, thiếu gì: người, phương tiện, hậu cần; Làm lặp được |
| 20 | Đề nghị UBND huy động | Chỉ huy trưởng Ban CHQS cấp xã | Đang thực hiện nhiệm vụ | giữ chặng | Làm lặp được |
| 21 | Ghi kết quả huy động | Trợ lý Tác huấn | Đang thực hiện nhiệm vụ | giữ chặng | Chặn khi chưa đề nghị UBND huy động thì chưa có kết quả để ghi nhận; Bắt buộc nhập: kết quả |
| 22 | Hoàn thành nhiệm vụ, báo cáo | Trợ lý Tác huấn | Đang thực hiện nhiệm vụ | Đã hoàn thành, đã báo cáo | Bắt buộc nhập: báo cáo kết quả thực hiện nhiệm vụ |
| 23 | Khóa số ngày làm nhiệm vụ | Trợ lý Tác huấn | Đã hoàn thành, đã báo cáo | Đã chốt ngày công | Chặn khi số ngày làm nhiệm vụ của lệnh này đã khóa rồi — đây là căn cứ chi trả, sửa lại phải nêu lý do |
| 24 | Lập đề nghị trợ cấp ngày công | Trợ lý Quân lực | Đã chốt ngày công | giữ chặng | Chặn khi chưa khóa số ngày thì chưa có căn cứ tính trợ cấp — khóa số ngày tham gia trước; Chặn khi nhiệm vụ này đã phát sinh hồ sơ trợ cấp ngày công rồi — lập lần hai là chi đúp cho cùng số ngày |
| 25 | Ghi điều động vào hồ sơ chiến sĩ (hệ thống tự làm) | Trợ lý Quân lực | Đã hoàn thành, đã báo cáo | giữ chặng | Chặn khi lệnh này đã ghi vào hồ sơ chiến sĩ rồi — ghi lần hai sẽ cộng dồn sai số ngày làm nhiệm vụ |
| 26 | Đề nghị xử lý vi phạm người không chấp hành điều động | Trợ lý Tác huấn | Đang thực hiện nhiệm vụ, Đã hoàn thành, đã báo cáo, Đã chốt ngày công | giữ chặng |  |

**Kết quả:** hồ sơ "Lệnh điều động" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-14. Điều động DQTV trong tình trạng đặc biệt

**Mã yêu cầu:** YC-MCT1-025.

**Mục đích.** Nhận và thực hiện lệnh điều động DQTV trong tình trạng chiến tranh, khẩn cấp về quốc phòng, khẩn cấp, thiết quân luật, giới nghiêm; chốt ngày công.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: kế hoạch và kết quả huấn luyện, điểm danh huấn luyện.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 32, 34); Nghị định số 30/2020/NĐ-CP (Điều 13, 18, 21, 22); Nghị định số 72/2020/NĐ-CP (Điều 11, 14).

**Hồ sơ quy trình quản lý:** *Điều động trong tình trạng đặc biệt* (15 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy Bộ CHQS cấp tỉnh | 2 | Ra lệnh cho xã trong tình trạng đặc biệt; Rút lệnh đã ra cho xã |
| Trợ lý Tác huấn | 9 | Nhận lệnh cấp trên; Mở hồ sơ theo lệnh cấp trên ngoài hệ; Trình ký mệnh lệnh điều động; Trình ký báo cáo tình hình lên Bộ CHQS tỉnh |
| Chỉ huy trưởng Ban CHQS cấp xã | 3 | Ra mệnh lệnh điều động; Bố trí người, vị trí, trạm; Huỷ hồ sơ |
| Trợ lý Quân lực | 1 | Lập hồ sơ chế độ ngày công |

#### QT-MCT1-14.1. Hồ sơ "Điều động trong tình trạng đặc biệt"

**Các chặng:** Chờ xã nhận lệnh · Đã nhận lệnh · Đang thực hiện · Đã kết thúc · Đã chốt ngày công · Đã huỷ.

**Chặng kết thúc:** Đã chốt ngày công · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ra lệnh cho xã trong tình trạng đặc biệt] → *Chờ xã nhận lệnh* → [Nhận lệnh cấp trên] → *Đã nhận lệnh* → [Ra mệnh lệnh điều động] → *Đang thực hiện* → [Kết thúc, nhận người và vũ khí về] → *Đã kết thúc* → [Khoá ngày công] → *Đã chốt ngày công* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ra lệnh cho xã trong tình trạng đặc biệt | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Chờ xã nhận lệnh | Bắt buộc nhập: mã xã thực hiện lệnh, tình trạng đặc biệt, ai ra lệnh, số, ký hiệu lệnh cấp trên, cấp ra lệnh |
| 2 | Nhận lệnh cấp trên | Trợ lý Tác huấn | Chờ xã nhận lệnh | Đã nhận lệnh |  |
| 3 | Rút lệnh đã ra cho xã | Chỉ huy Bộ CHQS cấp tỉnh | Chờ xã nhận lệnh | Đã huỷ | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do huỷ hồ sơ |
| 4 | Mở hồ sơ theo lệnh cấp trên ngoài hệ | Trợ lý Tác huấn | (mở hồ sơ) | Đã nhận lệnh | Bắt buộc nhập: văn bản, tình trạng đặc biệt, ai ra lệnh, cấp ra lệnh |
| 5 | Ra mệnh lệnh điều động | Chỉ huy trưởng Ban CHQS cấp xã | Đã nhận lệnh | Đang thực hiện | Bắt buộc nhập: danh sách chiến sĩ, địa bàn, vị trí làm nhiệm vụ, vũ khí, trang bị, phương tiện mang theo |
| 6 | Bố trí người, vị trí, trạm | Chỉ huy trưởng Ban CHQS cấp xã | Đang thực hiện | giữ chặng | Bắt buộc nhập: bố trí người vào vị trí, trạm, chốt; Làm lặp được |
| 7 | Trình ký mệnh lệnh điều động | Trợ lý Tác huấn | Đang thực hiện | giữ chặng |  |
| 8 | Trình ký báo cáo tình hình lên Bộ CHQS tỉnh | Trợ lý Tác huấn | Đang thực hiện | giữ chặng | Làm lặp được |
| 9 | Báo cáo tình hình lên Bộ CHQS tỉnh | Trợ lý Tác huấn | Đang thực hiện | giữ chặng | Làm lặp được |
| 10 | Gắn vào vụ việc ứng phó | Trợ lý Tác huấn | Đã nhận lệnh, Đang thực hiện, Đã kết thúc, Đã chốt ngày công | giữ chặng |  |
| 11 | Gắn văn bản lệnh cấp trên | Trợ lý Tác huấn | Đã nhận lệnh, Đang thực hiện, Đã kết thúc, Đã chốt ngày công | giữ chặng | Bắt buộc nhập: văn bản; Làm lặp được |
| 12 | Kết thúc, nhận người và vũ khí về | Trợ lý Tác huấn | Đang thực hiện | Đã kết thúc | Bắt buộc nhập: kết quả thực hiện nhiệm vụ |
| 13 | Huỷ hồ sơ | Chỉ huy trưởng Ban CHQS cấp xã | Đã nhận lệnh | Đã huỷ | Bắt buộc nhập: lý do huỷ hồ sơ |
| 14 | Khoá ngày công | Trợ lý Tác huấn | Đã kết thúc | Đã chốt ngày công | Chặn khi ngày công của lần điều động này đã khoá rồi — đây là căn cứ chi trả |
| 15 | Lập hồ sơ chế độ ngày công | Trợ lý Quân lực | Đã chốt ngày công | giữ chặng | Chặn khi chưa khoá ngày công thì chưa có căn cứ lập chế độ — khoá ngày công trước; Chặn khi lần điều động này đã lập hồ sơ chế độ rồi — lập lần hai là chi đúp |

**Kết quả:** hồ sơ "Điều động trong tình trạng đặc biệt" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-15. Giải quyết chế độ, chính sách theo hồ sơ từng người

**Mã yêu cầu:** YC-MCT1-026.

**Mục đích.** Nhận, kiểm tra, trình và giải quyết hồ sơ chế độ của từng người (trợ cấp ngày công, ốm đau, tai nạn, hy sinh, bồi thường thiệt hại); khép hồ sơ.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: chế độ chính sách.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 72/2020/NĐ-CP (Điều 11, 12, 14, 15); Luật số 48/2019/QH14 (Điều 34, 35, 38); Nghị định số 16/2025/NĐ-CP; Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19); Nghị định số 220/2025/NĐ-CP (Điều 5); Pháp lệnh số 02/2020/UBTVQH14 (Điều 8); Nghị định số 131/2021/NĐ-CP.

**Hồ sơ quy trình quản lý:** *Hồ sơ chế độ chính sách* (31 bước); *Lần đề nghị khép hồ sơ* (4 bước); *Hồ sơ bồi thường thiệt hại* (7 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 24 | Nộp đơn đề nghị hưởng chế độ; Lập đề nghị trợ cấp từ kết quả đợt; Lập đề nghị trợ cấp từ nhiệm vụ; Lập hồ sơ trợ cấp một lần từ công nhận hoàn thành NVQS tại… |
| Nhân viên văn thư cấp xã | 1 | Trình cấp có thẩm quyền |
| Chỉ huy trưởng Ban CHQS cấp xã | 11 | Khép hồ sơ theo đề nghị đã duyệt; Đối chiếu quyết định và ghi nhận mức hưởng; Chuẩn chi; Thu hồi chuẩn chi |
| Nhân viên tài chính kiêm hậu cần | 6 | Chi trả chế độ; Chi trả theo bảng thanh toán; Tiếp nhận đơn yêu cầu bồi thường; Kiểm tra tính hợp lệ |

#### QT-MCT1-15.1. Hồ sơ "Hồ sơ chế độ chính sách"

**Các chặng:** Đã nộp đơn · Chờ bổ sung hồ sơ · Hồ sơ hợp lệ · Đã chuẩn chi · Đã trình cấp có thẩm quyền · Đã kiểm hồ sơ · Đã có xác nhận · Đã có quyết định của cấp có thẩm quyền · Bị từ chối · Đã có quyết định · Đã chi trả · Đã chuyển ngành ngoài · Đã khép, không giải quyết.

**Chặng kết thúc:** Đã chi trả · Đã khép, không giải quyết.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Nộp đơn đề nghị hưởng chế độ] → *Đã nộp đơn* → [Xác nhận hồ sơ hợp lệ] → *Hồ sơ hợp lệ* → [Chuẩn chi] → *Đã chuẩn chi* → [Chi trả chế độ] → *Đã chi trả* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Nộp đơn đề nghị hưởng chế độ | Trợ lý Quân lực | (mở hồ sơ) | Đã nộp đơn | Bắt buộc nhập: chiến sĩ, loại chế độ; Hạn: Kiểm tra hợp lệ trong 03 ngày làm việc |
| 2 | Lập đề nghị trợ cấp từ kết quả đợt | Trợ lý Quân lực | (mở hồ sơ) | Hồ sơ hợp lệ | Bắt buộc nhập: đợt huấn luyện nguồn, chiến sĩ, số ngày công; Hạn: Lập hồ sơ, trình cấp thẩm quyền trong 05 ngày làm việc |
| 3 | Lập đề nghị trợ cấp từ nhiệm vụ | Trợ lý Quân lực | (mở hồ sơ) | Hồ sơ hợp lệ | Bắt buộc nhập: nhiệm vụ nguồn, chiến sĩ, số ngày công; Hạn: Lập hồ sơ, trình cấp thẩm quyền trong 05 ngày làm việc |
| 4 | Lập hồ sơ trợ cấp một lần từ công nhận hoàn thành NVQS tại ngũ | Trợ lý Quân lực | (mở hồ sơ) | Hồ sơ hợp lệ | Bắt buộc nhập: chiến sĩ, số tháng phục vụ dân quân thường trực |
| 5 | Lập đề nghị trợ cấp từ điều động trong tình trạng đặc biệt | Trợ lý Quân lực | (mở hồ sơ) | Hồ sơ hợp lệ | Bắt buộc nhập: chiến sĩ, số ngày công; Hạn: Lập hồ sơ, trình cấp thẩm quyền trong 05 ngày làm việc |
| 6 | Lập đề nghị trợ cấp từ vụ việc ứng phó | Trợ lý Quân lực | (mở hồ sơ) | Hồ sơ hợp lệ | Bắt buộc nhập: vụ việc ứng phó nguồn, chiến sĩ, số ngày công; Hạn: Lập hồ sơ, trình cấp thẩm quyền trong 05 ngày làm việc |
| 7 | Hướng dẫn bổ sung hồ sơ | Trợ lý Quân lực | Đã nộp đơn, Chờ bổ sung hồ sơ | Chờ bổ sung hồ sơ | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Bắt buộc nhập: giấy tờ còn thiếu của vòng hướng dẫn gần nhất, báo người nộp qua đường nào; Hạn: Kiểm tra lại trong 03 ngày làm việc kể từ khi nhận đủ; Làm lặp được |
| 8 | Xác nhận hồ sơ hợp lệ | Trợ lý Quân lực | Đã nộp đơn, Chờ bổ sung hồ sơ | Hồ sơ hợp lệ | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Hạn: Lập hồ sơ, trình cấp có thẩm quyền trong 05 ngày làm việc |
| 9 | Trình ký tờ trình chế độ | Trợ lý Quân lực | Hồ sơ hợp lệ | giữ chặng | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước |
| 10 | Trình cấp có thẩm quyền | Nhân viên văn thư cấp xã | Hồ sơ hợp lệ | Đã trình cấp có thẩm quyền | Bắt buộc nhập: cấp có thẩm quyền được trình lần gần nhất; Hạn: Ra quyết định trong 03 ngày làm việc; Làm lặp được |
| 11 | Ghi nhận cấp có thẩm quyền không đồng ý | Trợ lý Quân lực | Đã trình cấp có thẩm quyền, Đã kiểm hồ sơ | Bị từ chối | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ý kiến không đồng ý của lần trình gần nhất; Làm lặp được |
| 12 | Rút hồ sơ về để sửa | Trợ lý Quân lực | Bị từ chối | Hồ sơ hợp lệ | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Hạn: Sửa và trình lại trong 05 ngày làm việc; Làm lặp được |
| 13 | Khép hồ sơ theo đề nghị đã duyệt | Chỉ huy trưởng Ban CHQS cấp xã | Đã nộp đơn, Chờ bổ sung hồ sơ, Hồ sơ hợp lệ, Đã trình cấp có thẩm quyền, Đã chuyển ngành ngoài, Đã có quyết định, Đã kiểm hồ sơ, Đã có xác nhận, Đã có quyết định của cấp có thẩm quyền, Bị từ chối | Đã khép, không giải quyết |  |
| 14 | Xác nhận quyết định đã ký | Trợ lý Quân lực | Đã trình cấp có thẩm quyền | Đã có quyết định của cấp có thẩm quyền | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 15 | Đối chiếu quyết định và ghi nhận mức hưởng | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định của cấp có thẩm quyền | Đã có quyết định | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Phải có văn bản quyết định đã ký; Bắt buộc nhập: số tiền; Hạn: Chi trả trong 05 ngày làm việc |
| 16 | Chuẩn chi | Chỉ huy trưởng Ban CHQS cấp xã | Hồ sơ hợp lệ | Đã chuẩn chi | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước |
| 17 | Thu hồi chuẩn chi | Chỉ huy trưởng Ban CHQS cấp xã | Đã chuẩn chi | Hồ sơ hợp lệ |  |
| 18 | Chi trả chế độ | Nhân viên tài chính kiêm hậu cần | Đã có quyết định, Đã chuẩn chi | Đã chi trả | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Bắt buộc nhập: hình thức chi trả |
| 19 | Chuẩn chi theo bảng thanh toán | Chỉ huy trưởng Ban CHQS cấp xã | Hồ sơ hợp lệ | Đã chuẩn chi | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước |
| 20 | Thu hồi chuẩn chi theo bảng (huỷ bảng) | Chỉ huy trưởng Ban CHQS cấp xã | Đã chuẩn chi | Hồ sơ hợp lệ |  |
| 21 | Chi trả theo bảng thanh toán | Nhân viên tài chính kiêm hậu cần | Đã chuẩn chi | Đã chi trả | Bắt buộc nhập: hình thức chi trả |
| 22 | Kiểm đủ thành phần hồ sơ | Trợ lý Quân lực | Đã trình cấp có thẩm quyền | Đã kiểm hồ sơ | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước |
| 23 | Xác nhận của Chủ tịch UBND cấp xã | Trợ lý Quân lực | Đã kiểm hồ sơ | Đã có xác nhận | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 24 | Trình ký văn bản chuyển hồ sơ sang ngành Người có công | Trợ lý Quân lực | Đã có xác nhận | giữ chặng | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Phải có văn bản quyết định đã ký; Bắt buộc nhập: cơ quan tiếp nhận, thành phần hồ sơ gửi kèm văn bản chuyển ngành Người có công |
| 25 | Chuyển hồ sơ sang ngành Người có công | Trợ lý Quân lực | Đã có xác nhận | Đã chuyển ngành ngoài |  |
| 26 | Ghi nhận kết quả ngành ngoài trả về | Trợ lý Quân lực | Đã chuyển ngành ngoài | giữ chặng | Chặn khi hồ sơ chưa chuyển ra ngoài thì chưa có kết quả để ghi nhận; Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), kết quả ngành ngoài trả về; Làm lặp được |
| 27 | Ghi nhận kết quả trả về từ Người có công | Trợ lý Quân lực | Đã chuyển ngành ngoài | Đã chuyển ngành ngoài | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), kết quả trả về từ cơ quan Người có công |
| 28 | Trình ký văn bản chuyển hồ sơ sang cơ quan Bảo hiểm xã hội | Trợ lý Quân lực | Hồ sơ hợp lệ | giữ chặng | Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Bắt buộc nhập: cơ quan tiếp nhận |
| 29 | Chuyển hồ sơ sang cơ quan Bảo hiểm xã hội | Trợ lý Quân lực | Hồ sơ hợp lệ | Đã chuyển ngành ngoài |  |
| 30 | Rút hồ sơ đã chuyển về xã | Trợ lý Quân lực | Đã chuyển ngành ngoài | Hồ sơ hợp lệ | Chặn khi hồ sơ chưa chuyển ra ngoài thì không có gì để rút về; Chặn khi đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước; Bắt buộc nhập: vì sao rút hồ sơ đã chuyển về xã, văn bản đến (chọn từ sổ văn bản đến) |
| 31 | Đánh dấu hồ sơ chế độ quá hạn | Trợ lý Quân lực | Đã nộp đơn, Chờ bổ sung hồ sơ, Hồ sơ hợp lệ, Đã trình cấp có thẩm quyền, Đã kiểm hồ sơ, Đã có xác nhận, Đã có quyết định của cấp có thẩm quyền, Đã có quyết định, Đã chuẩn chi | giữ chặng | Chặn khi hồ sơ không có hạn nào đang chạy; Chặn khi hồ sơ đã được ghi quá hạn cho hạn đang chạy |

**Kết quả:** hồ sơ "Hồ sơ chế độ chính sách" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-15.2. Hồ sơ "Lần đề nghị khép hồ sơ"

**Các chặng:** Chờ Chỉ huy trưởng duyệt · Đã duyệt khép · Không đồng ý khép · Trợ lý đã rút đề nghị.

**Chặng kết thúc:** Đã duyệt khép · Không đồng ý khép · Trợ lý đã rút đề nghị.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Đề nghị khép hồ sơ] → *Chờ Chỉ huy trưởng duyệt* → [Duyệt khép hồ sơ] → *Đã duyệt khép* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Đề nghị khép hồ sơ | Trợ lý Quân lực | (mở hồ sơ) | Chờ Chỉ huy trưởng duyệt | Bắt buộc nhập: vì sao khép |
| 2 | Duyệt khép hồ sơ | Chỉ huy trưởng Ban CHQS cấp xã | Chờ Chỉ huy trưởng duyệt | Đã duyệt khép |  |
| 3 | Không đồng ý khép hồ sơ | Chỉ huy trưởng Ban CHQS cấp xã | Chờ Chỉ huy trưởng duyệt | Không đồng ý khép | Bắt buộc nhập: ý kiến của Chỉ huy trưởng khi không đồng ý khép |
| 4 | Rút đề nghị khép hồ sơ | Trợ lý Quân lực | Chờ Chỉ huy trưởng duyệt | Trợ lý đã rút đề nghị |  |

**Kết quả:** hồ sơ "Lần đề nghị khép hồ sơ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-15.3. Hồ sơ "Hồ sơ bồi thường thiệt hại"

**Các chặng:** Đã tiếp nhận · Đã kiểm tra hợp lệ · Đã lập hồ sơ trình · Đã ký quyết định chi trả · Đã thu bồi thường · Đã khép, không chi trả.

**Chặng kết thúc:** Đã ký quyết định chi trả · Đã thu bồi thường · Đã khép, không chi trả.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Tiếp nhận đơn yêu cầu bồi thường] → *Đã tiếp nhận* → [Kiểm tra tính hợp lệ] → *Đã kiểm tra hợp lệ* → [Lập hồ sơ trình quyết định chi trả] → *Đã lập hồ sơ trình* → [Ký quyết định chi trả] → *Đã ký quyết định chi trả* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Tiếp nhận đơn yêu cầu bồi thường | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Đã tiếp nhận | Bắt buộc nhập: chiến sĩ, mô tả thiệt hại phát sinh khi làm nhiệm vụ, mức thiệt hại (đồng), thiệt hại có phát sinh khi đang làm nhiệm vụ hay không, hay là mất,… |
| 2 | Kiểm tra tính hợp lệ | Nhân viên tài chính kiêm hậu cần | Đã tiếp nhận | Đã kiểm tra hợp lệ | Bắt buộc nhập: kết quả kiểm tra tính hợp lệ |
| 3 | Lập hồ sơ trình quyết định chi trả | Nhân viên tài chính kiêm hậu cần | Đã kiểm tra hợp lệ | Đã lập hồ sơ trình |  |
| 4 | Ký quyết định chi trả | Chỉ huy trưởng Ban CHQS cấp xã | Đã lập hồ sơ trình | Đã ký quyết định chi trả | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 5 | Trả lại hồ sơ để lập lại | Chỉ huy trưởng Ban CHQS cấp xã | Đã lập hồ sơ trình | Đã kiểm tra hợp lệ | Bắt buộc nhập: vì sao không ký quyết định chi trả |
| 6 | Khép hồ sơ, không chi trả | Chỉ huy trưởng Ban CHQS cấp xã | Đã tiếp nhận, Đã kiểm tra hợp lệ, Đã lập hồ sơ trình | Đã khép, không chi trả | Bắt buộc nhập: vì sao khép hồ sơ mà không chi trả |
| 7 | Ghi nhận đã thu tiền bồi thường | Nhân viên tài chính kiêm hậu cần | Đã ký quyết định chi trả | giữ chặng | Bắt buộc nhập: số tiền bồi thường thu ở lượt thu gần nhất (đồng), ảnh/bản quét chứng từ thu tiền bồi thường |

**Kết quả:** hồ sơ "Hồ sơ bồi thường thiệt hại" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-16. Chi trả chế độ theo đợt

**Mã yêu cầu:** YC-MCT1-027.

**Mục đích.** Lập bảng thanh toán trợ cấp cho nhiều người, chuẩn chi, chi trả; ghi phiếu chi.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: chế độ chính sách.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 72/2020/NĐ-CP (Điều 11); Nghị định số 131/2021/NĐ-CP; Luật số 48/2019/QH14 (Điều 34, 38).

**Hồ sơ quy trình quản lý:** *Bảng thanh toán trợ cấp* (4 bước); *Phiếu chi* (4 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 1 | Lập bảng thanh toán |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Chuẩn chi; Huỷ bảng thanh toán |
| Nhân viên tài chính kiêm hậu cần | 3 | Chi trả; Ghi phiếu chi; Huỷ phiếu chi |
| Cán bộ tài chính Bộ CHQS cấp tỉnh | 2 | Ghi phiếu chi; Huỷ phiếu chi |

#### QT-MCT1-16.1. Hồ sơ "Bảng thanh toán trợ cấp"

**Các chặng:** Đã lập · Đã chuẩn chi · Đã chi · Đã huỷ.

**Chặng kết thúc:** Đã chi · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập bảng thanh toán] → *Đã lập* → [Chuẩn chi] → *Đã chuẩn chi* → [Chi trả] → *Đã chi* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập bảng thanh toán | Trợ lý Quân lực | (mở hồ sơ) | Đã lập | Bắt buộc nhập: nguồn phát sinh, cấp bảo đảm kinh phí của cả bảng |
| 2 | Chuẩn chi | Chỉ huy trưởng Ban CHQS cấp xã | Đã lập | Đã chuẩn chi |  |
| 3 | Chi trả | Nhân viên tài chính kiêm hậu cần | Đã chuẩn chi | Đã chi | Bắt buộc nhập: hình thức chi trả mặc định cho cả bảng, ảnh biên lai, chứng từ chi trả |
| 4 | Huỷ bảng thanh toán | Chỉ huy trưởng Ban CHQS cấp xã | Đã lập, Đã chuẩn chi | Đã huỷ | Bắt buộc nhập: lý do huỷ bảng |

**Kết quả:** hồ sơ "Bảng thanh toán trợ cấp" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-16.2. Hồ sơ "Phiếu chi"

**Các chặng:** Đã chi · Đã huỷ.

**Chặng kết thúc:** Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi phiếu chi] → *Đã chi* → [Huỷ phiếu chi] → *Đã huỷ* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi phiếu chi | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Đã chi | Bắt buộc nhập: nội dung chi, số tiền THỰC CHI của phiếu, ngày chi, ảnh chụp chứng từ chi |
| 2 | Ghi phiếu chi | Cán bộ tài chính Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đã chi | Bắt buộc nhập: nội dung chi, số tiền THỰC CHI của phiếu, ngày chi, ảnh chụp chứng từ chi |
| 3 | Huỷ phiếu chi | Nhân viên tài chính kiêm hậu cần | Đã chi | Đã huỷ |  |
| 4 | Huỷ phiếu chi | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đã chi | Đã huỷ | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |

**Kết quả:** hồ sơ "Phiếu chi" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-17. Mức trợ cấp ngày công theo tỉnh

**Mã yêu cầu:** YC-MCT1-028.

**Mục đích.** Ghi nhận và duyệt mức trợ cấp ngày công lao động, mức chi theo tỉnh làm căn cứ tính chế độ.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: chế độ chính sách.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 72/2020/NĐ-CP (Điều 8, 11); Nghị định số 16/2025/NĐ-CP (Điều 1).

**Hồ sơ quy trình quản lý:** *Danh mục, tham số* (5 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 3 | Cập nhật mức trợ cấp ngày công theo tỉnh; Cập nhật mức phụ cấp Thôn đội trưởng theo tỉnh; Gửi duyệt lại |
| Chỉ huy Bộ CHQS cấp tỉnh | 2 | Duyệt mức; Trả về sửa |

#### QT-MCT1-17.1. Hồ sơ "Danh mục, tham số"

**Các chặng:** Chờ duyệt · Trả về sửa · Đã ghi nhận.

**Chặng kết thúc:** Đã ghi nhận.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Cập nhật mức trợ cấp ngày công theo tỉnh] → *Chờ duyệt* → [Duyệt mức] → *Đã ghi nhận* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Cập nhật mức trợ cấp ngày công theo tỉnh | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Chờ duyệt | Bắt buộc nhập: hiệu lực từ ngày, căn cứ pháp lý của giá trị này, văn bản đến (chọn từ sổ văn bản đến), đơn vị chủ bản ghi mức |
| 2 | Cập nhật mức phụ cấp Thôn đội trưởng theo tỉnh | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Chờ duyệt | Bắt buộc nhập: hiệu lực từ ngày, căn cứ pháp lý của giá trị này, văn bản đến (chọn từ sổ văn bản đến), đơn vị chủ bản ghi mức |
| 3 | Duyệt mức | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt | Đã ghi nhận |  |
| 4 | Trả về sửa | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt | Trả về sửa | Bắt buộc nhập: lý do Bộ CHQS tỉnh trả mức về sửa |
| 5 | Gửi duyệt lại | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Trả về sửa | Chờ duyệt |  |

**Kết quả:** hồ sơ "Danh mục, tham số" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-18. Ngân sách: dự toán, chấp hành, quyết toán

**Mã yêu cầu:** YC-MCT1-029.

**Mục đích.** Lập dự toán ngân sách năm cấp xã, cấp tỉnh; theo dõi chấp hành; đề nghị cấp kinh phí theo nhiệm vụ; khoá sổ, quyết toán. Dùng chung cho ba mảng; mỗi mảng là một khoản chi.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: chế độ chính sách.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 38, 44); Thông tư số 99/2019/TT-BQP (Điều 7); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19); Luật số 72/2025/QH15 (Điều 15, 16, 21, 22); Luật số 89/2025/QH15 (Điều 69); Nghị định số 163/2016/NĐ-CP (Điều 42).

**Hồ sơ quy trình quản lý:** *Dự toán ngân sách năm* (17 bước); *Dự toán ngân sách năm* (14 bước); *Đề nghị cấp kinh phí* (15 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Nhân viên tài chính kiêm hậu cần | 20 | Lập dự toán ngân sách năm; Thêm khoản con; Sửa khoản con; Xoá khoản con |
| Nhân viên văn thư cấp xã | 1 | Gửi Uỷ ban nhân dân cấp xã |
| Chỉ huy trưởng Ban CHQS cấp xã | 4 | Rút về điều chỉnh; Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán; Duyệt dự trù kinh phí; Duyệt quyết toán |
| Cán bộ tài chính Bộ CHQS cấp tỉnh | 16 | Lập dự toán ngân sách năm (tổng hợp các xã); Thêm khoản con; Sửa khoản con; Xoá khoản con |
| Văn thư Bộ CHQS cấp tỉnh | 1 | Gửi Uỷ ban nhân dân cấp tỉnh |
| Chỉ huy Bộ CHQS cấp tỉnh | 4 | Rút về điều chỉnh; Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán; Duyệt dự trù kinh phí; Duyệt quyết toán |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-18.1. Hồ sơ "Dự toán ngân sách năm"

**Các chặng:** Đang lập dự toán · Đã trình cấp có thẩm quyền · Đang chấp hành · Đã khoá sổ, lập quyết toán · Đã được duyệt quyết toán · Đã áp dụng vào dự toán năm.

**Chặng kết thúc:** Đã được duyệt quyết toán · Đã áp dụng vào dự toán năm.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập dự toán ngân sách năm] → *Đang lập dự toán* → [Gửi Uỷ ban nhân dân cấp xã] → *Đã trình cấp có thẩm quyền* → [Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán] → *Đang chấp hành* → [Khoá sổ, lập quyết toán] → *Đã khoá sổ, lập quyết toán* → [Đã nộp báo cáo quyết toán cho Phòng Kinh tế xã] → *Đã được duyệt quyết toán* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập dự toán ngân sách năm | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Đang lập dự toán | Bắt buộc nhập: năm ngân sách, nhiệm vụ được giao |
| 2 | Thêm khoản con | Nhân viên tài chính kiêm hậu cần | Đang lập dự toán | giữ chặng | Làm lặp được |
| 3 | Sửa khoản con | Nhân viên tài chính kiêm hậu cần | Đang lập dự toán | giữ chặng | Làm lặp được |
| 4 | Xoá khoản con | Nhân viên tài chính kiêm hậu cần | Đang lập dự toán | giữ chặng | Làm lặp được |
| 5 | Trình ký tờ trình | Nhân viên tài chính kiêm hậu cần | Đang lập dự toán | giữ chặng |  |
| 6 | Gửi Uỷ ban nhân dân cấp xã | Nhân viên văn thư cấp xã | Đang lập dự toán | Đã trình cấp có thẩm quyền |  |
| 7 | Rút về điều chỉnh | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình cấp có thẩm quyền | Đang lập dự toán | Bắt buộc nhập: cần điều chỉnh gì; Làm lặp được |
| 8 | Xác nhận UBND đã duyệt dự toán, đính kèm văn bản | Nhân viên tài chính kiêm hậu cần | Đã trình cấp có thẩm quyền | giữ chặng | Chặn khi đã xác nhận văn bản UBND duyệt dự toán rồi — đang chờ Chỉ huy trưởng bấm "Đối chiếu, chuyển sang chấp hành"; Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 9 | Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình cấp có thẩm quyền | Đang chấp hành | Phải có văn bản quyết định đã ký; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày văn bản quyết định dự toán |
| 10 | Khoá sổ, lập quyết toán | Nhân viên tài chính kiêm hậu cần | Đang chấp hành | Đã khoá sổ, lập quyết toán |  |
| 11 | Trình ký báo cáo quyết toán | Nhân viên tài chính kiêm hậu cần | Đã khoá sổ, lập quyết toán | giữ chặng |  |
| 12 | Đã nộp báo cáo quyết toán cho Phòng Kinh tế xã | Nhân viên tài chính kiêm hậu cần | Đã khoá sổ, lập quyết toán | Đã được duyệt quyết toán | Bắt buộc nhập: ngày Ban CHQS xã nộp báo cáo quyết toán cho Phòng Kinh tế xã kiểm tra |
| 13 | Lập bản điều chỉnh dự toán | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Đang lập dự toán | Bắt buộc nhập: bản điều chỉnh: id dự toán năm bị điều chỉnh |
| 14 | Áp các dòng khoản điều chỉnh vào dự toán năm | Nhân viên tài chính kiêm hậu cần | Đang chấp hành | giữ chặng | Bắt buộc nhập: dự toán năm: số lần điều chỉnh đã áp dụng (0 = chưa điều chỉnh lần… |
| 15 | Đóng ghi chi dự toán năm cũ | Nhân viên tài chính kiêm hậu cần | Đang chấp hành | giữ chặng |  |
| 16 | Mở khoảng khoá sổ dự toán | Nhân viên tài chính kiêm hậu cần | Đang chấp hành | giữ chặng |  |
| 17 | Bản điều chỉnh đã áp dụng | Nhân viên tài chính kiêm hậu cần | Đang chấp hành | Đã áp dụng vào dự toán năm | Bắt buộc nhập: bản điều chỉnh: thời điểm áp dụng vào dự toán năm (ghi một lần), bản điều chỉnh: tổng dự toán trước khi áp dụng, bản điều chỉnh: tổng dự toán sau khi áp dụng, bản điều chỉnh: tổng số đã cam kết (đã chi + đang đề nghị + dự trù đã…, bản điều chỉnh: từng khoản trước – sau – tăng/giảm – số đã cam kết… |

**Kết quả:** hồ sơ "Dự toán ngân sách năm" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-18.2. Hồ sơ "Dự toán ngân sách năm"

**Các chặng:** Đang lập dự toán · Đã trình cấp có thẩm quyền · Đang chấp hành · Đã khoá sổ, lập quyết toán · Đã được duyệt quyết toán · Đã áp dụng vào dự toán năm.

**Chặng kết thúc:** Đã được duyệt quyết toán · Đã áp dụng vào dự toán năm.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập dự toán ngân sách năm (tổng hợp các xã)] → *Đang lập dự toán* → [Gửi Uỷ ban nhân dân cấp tỉnh] → *Đã trình cấp có thẩm quyền* → [Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán] → *Đang chấp hành* → [Khoá sổ, lập quyết toán] → *Đã khoá sổ, lập quyết toán* → [Báo cáo cơ quan tài chính địa phương, đóng quyết toán] → *Đã được duyệt quyết toán* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập dự toán ngân sách năm (tổng hợp các xã) | Cán bộ tài chính Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đang lập dự toán | Bắt buộc nhập: năm ngân sách, nhiệm vụ được giao |
| 2 | Thêm khoản con | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đang lập dự toán | giữ chặng | Làm lặp được |
| 3 | Sửa khoản con | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đang lập dự toán | giữ chặng | Làm lặp được |
| 4 | Xoá khoản con | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đang lập dự toán | giữ chặng | Làm lặp được |
| 5 | Trình ký tờ trình | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đang lập dự toán | giữ chặng |  |
| 6 | Gửi Uỷ ban nhân dân cấp tỉnh | Văn thư Bộ CHQS cấp tỉnh | Đang lập dự toán | Đã trình cấp có thẩm quyền |  |
| 7 | Rút về điều chỉnh | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình cấp có thẩm quyền | Đang lập dự toán | Bắt buộc nhập: cần điều chỉnh gì; Làm lặp được |
| 8 | Xác nhận UBND tỉnh đã duyệt dự toán + định mức, đính kèm văn bản | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đã trình cấp có thẩm quyền | giữ chặng | Chặn khi đã xác nhận văn bản UBND duyệt dự toán rồi — đang chờ Chỉ huy trưởng Bộ CHQS tỉnh bấm "Đối chiếu, chuyển sang chấp hành"; Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 9 | Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình cấp có thẩm quyền | Đang chấp hành | Phải có văn bản quyết định đã ký; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày văn bản quyết định dự toán, phân cấp nhiệm vụ chi giữa NS tỉnh và NS xã |
| 10 | Khoá sổ, lập quyết toán | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đang chấp hành | Đã khoá sổ, lập quyết toán |  |
| 11 | Báo cáo cơ quan tài chính địa phương, đóng quyết toán | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đã khoá sổ, lập quyết toán | Đã được duyệt quyết toán |  |
| 12 | Lập bản điều chỉnh dự toán | Cán bộ tài chính Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đang lập dự toán | Bắt buộc nhập: bản điều chỉnh: id dự toán năm bị điều chỉnh |
| 13 | Áp các dòng khoản điều chỉnh vào dự toán năm | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đang chấp hành | giữ chặng | Bắt buộc nhập: dự toán năm: số lần điều chỉnh đã áp dụng (0 = chưa điều chỉnh lần… |
| 14 | Bản điều chỉnh đã áp dụng | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đang chấp hành | Đã áp dụng vào dự toán năm | Bắt buộc nhập: bản điều chỉnh: thời điểm áp dụng vào dự toán năm (ghi một lần), bản điều chỉnh: tổng dự toán trước khi áp dụng, bản điều chỉnh: tổng dự toán sau khi áp dụng, bản điều chỉnh: tổng số đã cam kết (đã chi + đang đề nghị + dự trù đã…, bản điều chỉnh: từng khoản trước – sau – tăng/giảm – số đã cam kết… |

**Kết quả:** hồ sơ "Dự toán ngân sách năm" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-18.3. Hồ sơ "Đề nghị cấp kinh phí"

**Các chặng:** Dự trù, chờ duyệt · Đã duyệt dự trù · Chờ ký duyệt · Đã duyệt quyết toán · Đã huỷ · Đã khoá — quá hạn quyết toán.

**Chặng kết thúc:** Đã duyệt quyết toán · Đã huỷ · Đã khoá — quá hạn quyết toán.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập dự trù kinh phí] → *Dự trù, chờ duyệt* → [Duyệt dự trù kinh phí] → *Đã duyệt dự trù* → [Chốt số thực tế, lập đề nghị thanh toán] → *Chờ ký duyệt* → [Duyệt quyết toán] → *Đã duyệt quyết toán* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập dự trù kinh phí | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Dự trù, chờ duyệt | Bắt buộc nhập: id dự toán năm, loại hồ sơ nguồn sinh ra đề nghị, tên đợt/lệnh/hồ sơ nguồn |
| 2 | Lập dự trù kinh phí | Cán bộ tài chính Bộ CHQS cấp tỉnh | (mở hồ sơ) | Dự trù, chờ duyệt | Bắt buộc nhập: id dự toán năm, loại hồ sơ nguồn sinh ra đề nghị, tên đợt/lệnh/hồ sơ nguồn |
| 3 | Duyệt dự trù kinh phí | Chỉ huy trưởng Ban CHQS cấp xã | Dự trù, chờ duyệt | Đã duyệt dự trù |  |
| 4 | Duyệt dự trù kinh phí | Chỉ huy Bộ CHQS cấp tỉnh | Dự trù, chờ duyệt | Đã duyệt dự trù | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 5 | Chốt số thực tế, lập đề nghị thanh toán | Nhân viên tài chính kiêm hậu cần | Đã duyệt dự trù | Chờ ký duyệt |  |
| 6 | Chốt số thực tế, lập đề nghị thanh toán | Cán bộ tài chính Bộ CHQS cấp tỉnh | Đã duyệt dự trù | Chờ ký duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 7 | Tự khoá dự trù quá hạn quyết toán | Nhân viên tài chính kiêm hậu cần | Dự trù, chờ duyệt, Đã duyệt dự trù | Đã khoá — quá hạn quyết toán |  |
| 8 | Huỷ dự trù | Nhân viên tài chính kiêm hậu cần | Dự trù, chờ duyệt, Đã duyệt dự trù | Đã huỷ | Bắt buộc nhập: lý do huỷ dự trù |
| 9 | Huỷ dự trù | Cán bộ tài chính Bộ CHQS cấp tỉnh | Dự trù, chờ duyệt, Đã duyệt dự trù | Đã huỷ | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do huỷ dự trù |
| 10 | Thêm dòng khoản | Nhân viên tài chính kiêm hậu cần | Dự trù, chờ duyệt | Dự trù, chờ duyệt | Bắt buộc nhập: số tiền DỰ KIẾN lúc lập dự trù |
| 11 | Thêm dòng khoản | Cán bộ tài chính Bộ CHQS cấp tỉnh | Dự trù, chờ duyệt | Dự trù, chờ duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: số tiền DỰ KIẾN lúc lập dự trù |
| 12 | Bớt dòng khoản | Nhân viên tài chính kiêm hậu cần | Dự trù, chờ duyệt | Dự trù, chờ duyệt |  |
| 13 | Bớt dòng khoản | Cán bộ tài chính Bộ CHQS cấp tỉnh | Dự trù, chờ duyệt | Dự trù, chờ duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 14 | Duyệt quyết toán | Chỉ huy trưởng Ban CHQS cấp xã | Chờ ký duyệt | Đã duyệt quyết toán |  |
| 15 | Duyệt quyết toán | Chỉ huy Bộ CHQS cấp tỉnh | Chờ ký duyệt | Đã duyệt quyết toán | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |

**Kết quả:** hồ sơ "Đề nghị cấp kinh phí" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-19. Phong trào thi đua

**Mã yêu cầu:** YC-MCT1-030.

**Mục đích.** Phát động, theo dõi, sơ kết, tổng kết phong trào thi đua.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: khen thưởng, kỷ luật.

**Căn cứ áp dụng (trích từ các bước):** Luật số 06/2022/QH15 (Điều 16, 17, 18); Thông tư số 93/2024/TT-BQP (Điều 22, 23).

**Hồ sơ quy trình quản lý:** *Phong trào thi đua* (7 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chính trị viên Ban CHQS cấp xã | 7 | Lập phong trào thi đua; Ghi nhận văn bản phát động phong trào; Theo dõi, đôn đốc tiến độ phong trào; Ban hành báo cáo sơ kết giữa đợt |

#### QT-MCT1-19.1. Hồ sơ "Phong trào thi đua"

**Các chặng:** Dự thảo · Đã phát động · Đã sơ kết, tổng kết · Đã huỷ.

**Chặng kết thúc:** Đã sơ kết, tổng kết · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập phong trào thi đua] → *Dự thảo* → [Ghi nhận văn bản phát động phong trào] → *Đã phát động* → [Ban hành báo cáo, quyết định tổng kết] → *Đã sơ kết, tổng kết* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập phong trào thi đua | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Dự thảo | Bắt buộc nhập: tên phong trào/đợt thi đua, thi đua thường xuyên hằng năm hay thi đua theo chuyên đề/đợt, mục tiêu phong trào, phạm vi tổ chức thi đua, đối tượng thi đua, nội dung thi đua |
| 2 | Ghi nhận văn bản phát động phong trào | Chính trị viên Ban CHQS cấp xã | Dự thảo | Đã phát động | Ghi quyết định ký ngoài hệ thống của Chủ tịch nước, Thủ tướng Chính phủ, Bộ trưởng Bộ Quốc phòng, Tư lệnh quân khu, Chủ tịch UBND cấp tỉnh, Chỉ huy trưởng Bộ CHQS cấp tỉnh, Chủ tịch UBND cấp xã, Chỉ huy trưởng Ban CHQS cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 3 | Theo dõi, đôn đốc tiến độ phong trào | Chính trị viên Ban CHQS cấp xã | Đã phát động | giữ chặng | Bắt buộc nhập: ghi nhận tiến độ đôn đốc, danh sách đăng ký/phê duyệt gần nhất |
| 4 | Ban hành báo cáo sơ kết giữa đợt | Chính trị viên Ban CHQS cấp xã | Đã phát động | giữ chặng |  |
| 5 | Lập hồ sơ sơ kết, tổng kết phong trào | Chính trị viên Ban CHQS cấp xã | Đã phát động | giữ chặng | Chặn khi đã lập hồ sơ sơ kết, tổng kết cho phong trào này rồi; Bắt buộc nhập: dự thảo báo cáo/quyết định sơ kết, tổng kết |
| 6 | Ban hành báo cáo, quyết định tổng kết | Chính trị viên Ban CHQS cấp xã | Đã phát động | Đã sơ kết, tổng kết | Chặn khi chưa lập dự thảo báo cáo tổng kết thì chưa ban hành được; Bắt buộc nhập: đánh giá kết quả thi đua của phong trào khi tổng kết |
| 7 | Huỷ phong trào thi đua | Chính trị viên Ban CHQS cấp xã | Dự thảo, Đã phát động | Đã huỷ | Bắt buộc nhập: vì sao huỷ phong trào |

**Kết quả:** hồ sơ "Phong trào thi đua" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-20. Khen thưởng

**Mã yêu cầu:** YC-MCT1-031.

**Mục đích.** Bình xét, lập hồ sơ, trình hoặc tự quyết định khen thưởng; công bố, trao tặng, chi thưởng; xử lý hồ sơ ở cấp trên; Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng"; huỷ quyết định và thu hồi khen thưởng.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: khen thưởng, kỷ luật.

**Căn cứ áp dụng (trích từ các bước):** Luật số 06/2022/QH15 (Điều 77, 78, 79, 82, 83, 93); Thông tư số 93/2024/TT-BQP (Điều 23, 25, 26, 27); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19, 20); Thông tư số 179/2019/TT-BQP (Điều 2); Nghị định số 152/2025/NĐ-CP (Điều 28, 50); Nghị định số 98/2023/NĐ-CP (Điều 24, 54).

**Hồ sơ quy trình quản lý:** *Một lượt đề nghị huỷ quyết định khen thưởng, thu hồi* (3 bước); *Một vòng xử lý hồ sơ khen thưởng ở cấp trên* (15 bước); *Hồ sơ khen thưởng* (24 bước); *Hồ sơ Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng"* (10 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chính trị viên Ban CHQS cấp xã | 32 | Đề nghị huỷ quyết định khen thưởng; Nối văn bản quyết định của cấp Bộ Quốc phòng, Nhà nước nhận…; Ghi nhận quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước…; Ghi nhận kết quả bình xét khen thưởng cho cá nhân |
| Phòng Chính trị, Bộ CHQS cấp tỉnh | 10 | Ghi quyết định huỷ khen thưởng; Ghi kết quả thu hồi hiện vật, tiền thưởng; Soạn đề xuất của cơ quan xét, trình người có thẩm quyền; Trình ký tờ trình tiếp hồ sơ lên cấp trên |
| Nhân viên văn thư cấp xã | 2 | Mở lượt trình lên cấp trên; Văn bản trình cấp Bộ Quốc phòng, Nhà nước đã phát hành |
| Chỉ huy Cục Dân quân tự vệ | 7 | Lập hồ sơ trình quyết định khen thưởng cấp Bộ Quốc phòng,…; Ghi nhận cấp có thẩm quyền từ chối đề nghị của Cục; Trình ký văn bản trình cấp Bộ Quốc phòng, Nhà nước; Trình ký văn bản quyết định tặng Kỷ niệm chương |
| Nhân viên tài chính kiêm hậu cần | 1 | Chi trả tiền thưởng |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-20.1. Hồ sơ "Một lượt đề nghị huỷ quyết định khen thưởng, thu hồi"

**Các chặng:** Đã đề nghị huỷ · Đã huỷ quyết định khen thưởng · Đã thu hồi hiện vật, tiền thưởng.

**Chặng kết thúc:** Đã thu hồi hiện vật, tiền thưởng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Đề nghị huỷ quyết định khen thưởng] → *Đã đề nghị huỷ* → [Ghi quyết định huỷ khen thưởng] → *Đã huỷ quyết định khen thưởng* → [Ghi kết quả thu hồi hiện vật, tiền thưởng] → *Đã thu hồi hiện vật, tiền thưởng* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Đề nghị huỷ quyết định khen thưởng | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Đã đề nghị huỷ | Bắt buộc nhập: số, ngày kết luận vi phạm làm căn cứ đề nghị huỷ quyết định khen |
| 2 | Ghi quyết định huỷ khen thưởng | Phòng Chính trị, Bộ CHQS cấp tỉnh | Đã đề nghị huỷ | Đã huỷ quyết định khen thưởng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 3 | Ghi kết quả thu hồi hiện vật, tiền thưởng | Phòng Chính trị, Bộ CHQS cấp tỉnh | Đã huỷ quyết định khen thưởng | Đã thu hồi hiện vật, tiền thưởng | Bắt buộc nhập: hiện vật khen thưởng đã thu hồi |

**Kết quả:** hồ sơ "Một lượt đề nghị huỷ quyết định khen thưởng, thu hồi" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-20.2. Hồ sơ "Một vòng xử lý hồ sơ khen thưởng ở cấp trên"

**Các chặng:** Đã nhận tờ trình · Cơ quan xét đã có đề xuất · Đã có quyết định · Đã trình tiếp lên cấp trên · Trả lại, không đủ điều kiện · Đơn vị đã rút hồ sơ.

**Chặng kết thúc:** Đã có quyết định · Đã trình tiếp lên cấp trên · Trả lại, không đủ điều kiện · Đơn vị đã rút hồ sơ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở lượt trình lên cấp trên] → *Đã nhận tờ trình* → [Soạn đề xuất của cơ quan xét, trình người có thẩm quyền] → *Cơ quan xét đã có đề xuất* → [Quyết định khen thưởng của cấp xét đã phát hành] → *Đã có quyết định* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở lượt trình lên cấp trên | Nhân viên văn thư cấp xã | (mở hồ sơ) | Đã nhận tờ trình |  |
| 2 | Soạn đề xuất của cơ quan xét, trình người có thẩm quyền | Phòng Chính trị, Bộ CHQS cấp tỉnh | Đã nhận tờ trình | Cơ quan xét đã có đề xuất | Người làm thuộc cấp thẩm định; Bắt buộc nhập: đề xuất của cơ quan xét (cơ quan thi đua, khen thưởng cấp tỉnh, quân… |
| 3 | Trình ký tờ trình tiếp hồ sơ lên cấp trên | Phòng Chính trị, Bộ CHQS cấp tỉnh | Đã nhận tờ trình | giữ chặng | Người làm thuộc cấp thẩm định |
| 4 | Trình tiếp hồ sơ lên cấp trên — tờ trình đã phát hành | Phòng Chính trị, Bộ CHQS cấp tỉnh | Đã nhận tờ trình | Đã trình tiếp lên cấp trên | Người làm thuộc cấp thẩm định |
| 5 | Trình ký quyết định khen thưởng của cấp xét | Phòng Chính trị, Bộ CHQS cấp tỉnh | Cơ quan xét đã có đề xuất | giữ chặng | Người làm thuộc cấp thẩm định |
| 6 | Quyết định khen thưởng của cấp xét đã phát hành | Phòng Chính trị, Bộ CHQS cấp tỉnh | Cơ quan xét đã có đề xuất | Đã có quyết định | Người làm thuộc cấp thẩm định |
| 7 | Lập hồ sơ trình quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước | Chỉ huy Cục Dân quân tự vệ | Cơ quan xét đã có đề xuất | giữ chặng | Người làm thuộc cấp thẩm định; Chặn khi lượt này đã lập hồ sơ trình cấp Bộ Quốc phòng, Nhà nước rồi; Bắt buộc nhập: hồ sơ Cục trình Bộ trưởng, cấp Nhà nước quyết định |
| 8 | Ghi nhận cấp có thẩm quyền từ chối đề nghị của Cục | Chỉ huy Cục Dân quân tự vệ | Cơ quan xét đã có đề xuất | giữ chặng | Người làm thuộc cấp thẩm định; Chặn khi lượt này đã ghi cấp có thẩm quyền từ chối rồi |
| 9 | Trình ký văn bản trình cấp Bộ Quốc phòng, Nhà nước | Chỉ huy Cục Dân quân tự vệ | Cơ quan xét đã có đề xuất | giữ chặng | Người làm thuộc cấp thẩm định |
| 10 | Văn bản trình cấp Bộ Quốc phòng, Nhà nước đã phát hành | Nhân viên văn thư cấp xã | Cơ quan xét đã có đề xuất | giữ chặng |  |
| 11 | Nối văn bản quyết định của cấp Bộ Quốc phòng, Nhà nước nhận về | Chính trị viên Ban CHQS cấp xã | Cơ quan xét đã có đề xuất | giữ chặng | Chặn khi lượt này đã nối văn bản quyết định nhận về rồi; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 12 | Ghi nhận quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước từ văn bản đến | Chính trị viên Ban CHQS cấp xã | Cơ quan xét đã có đề xuất | Đã có quyết định | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 13 | Ghi nhận quyết định khen thưởng của Chủ tịch UBND tỉnh từ văn bản đến | Phòng Chính trị, Bộ CHQS cấp tỉnh | Cơ quan xét đã có đề xuất | Đã có quyết định | Người làm thuộc cấp thẩm định; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 14 | Thông báo hồ sơ không đủ điều kiện, trả lại | Phòng Chính trị, Bộ CHQS cấp tỉnh | Đã nhận tờ trình, Cơ quan xét đã có đề xuất | Trả lại, không đủ điều kiện | Người làm thuộc cấp thẩm định; Bắt buộc nhập: lý do cơ quan xét báo hồ sơ không đủ điều kiện (trả lại) |
| 15 | Khép lượt trình khi đơn vị rút hồ sơ khen thưởng | Phòng Chính trị, Bộ CHQS cấp tỉnh | Đã nhận tờ trình, Cơ quan xét đã có đề xuất | Đơn vị đã rút hồ sơ |  |

**Kết quả:** hồ sơ "Một vòng xử lý hồ sơ khen thưởng ở cấp trên" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-20.3. Hồ sơ "Hồ sơ khen thưởng"

**Các chặng:** Đã bình xét · Đã lập hồ sơ đề nghị · Hội đồng đã xét · Cấp uỷ đã quyết nghị · Đã trình cấp có thẩm quyền · Đã có quyết định khen thưởng · Đã thông báo cho người được khen · Đã trao tặng · Đã thông báo kết quả · Đã chi trả tiền thưởng · Cấp trên báo không đủ điều kiện · Đã huỷ quyết định khen thưởng · Đã thu hồi hiện vật, tiền thưởng · Đã khép, không khen thưởng.

**Chặng kết thúc:** Cấp trên báo không đủ điều kiện · Đã khép, không khen thưởng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi nhận kết quả bình xét khen thưởng cho cá nhân] → *Đã bình xét* → [Lập hồ sơ đề nghị khen thưởng] → *Đã lập hồ sơ đề nghị* → [Ghi nhận biên bản họp hội đồng thi đua - khen thưởng] → *Hội đồng đã xét* → [Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh] → *Cấp uỷ đã quyết nghị* → [Hồ sơ đã được cấp trên nhận xem xét] → *Đã trình cấp có thẩm quyền* → [Lượt xét báo hồ sơ không đủ điều kiện] → *Cấp trên báo không đủ điều kiện* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi nhận kết quả bình xét khen thưởng cho cá nhân | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Đã bình xét | Bắt buộc nhập: tên cá nhân hoặc tên tập thể được đề nghị, kết quả bình xét khen thưởng, nhiệm vụ được giao |
| 2 | Ghi nhận kết quả bình xét khen thưởng cho tập thể | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Đã bình xét | Bắt buộc nhập: tên cá nhân hoặc tên tập thể được đề nghị, kết quả bình xét khen thưởng, nhiệm vụ được giao |
| 3 | Lập hồ sơ đề nghị khen thưởng | Chính trị viên Ban CHQS cấp xã | Đã bình xét | Đã lập hồ sơ đề nghị |  |
| 4 | Đính một thành phần hồ sơ | Chính trị viên Ban CHQS cấp xã | Đã bình xét, Cấp uỷ đã quyết nghị, Đã lập hồ sơ đề nghị, Hội đồng đã xét | giữ chặng | Làm lặp được |
| 5 | Gỡ một thành phần hồ sơ | Chính trị viên Ban CHQS cấp xã | Đã bình xét, Cấp uỷ đã quyết nghị, Đã lập hồ sơ đề nghị, Hội đồng đã xét | giữ chặng | Làm lặp được |
| 6 | Ghi nhận biên bản họp hội đồng thi đua - khen thưởng | Chính trị viên Ban CHQS cấp xã | Đã lập hồ sơ đề nghị | Hội đồng đã xét | Chặn khi chưa lập hồ sơ đề nghị thì chưa có gì để hội đồng thi đua - khen thưởng xét; Chặn khi đã ghi nhận biên bản họp hội đồng của hồ sơ này rồi; Bắt buộc nhập: số biên bản họp hội đồng, tổ thi đua - khen thưởng, ngày họp hội đồng, tổ thi đua - khen thưởng xem xét, đề nghị khen…, kết luận, đề nghị của hội đồng, tổ thi đua - khen thưởng, ảnh/bản quét biên bản họp hội đồng, tổ thi đua - khen thưởng |
| 7 | Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh | Chính trị viên Ban CHQS cấp xã | Hội đồng đã xét | Cấp uỷ đã quyết nghị | Chặn khi chưa ghi nhận biên bản họp hội đồng thi đua - khen thưởng thì cấp uỷ chưa có căn cứ quyết nghị; Ghi quyết định ký ngoài hệ thống của Đảng uỷ cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 8 | Cấp uỷ không nhất trí | Chính trị viên Ban CHQS cấp xã | Hội đồng đã xét | giữ chặng | Chặn khi chưa ghi nhận biên bản họp hội đồng thi đua - khen thưởng thì cấp uỷ chưa có căn cứ quyết nghị; Chặn khi đã ghi nhận ý kiến không nhất trí của cấp uỷ rồi — nếu cần sửa phải rút hồ sơ về từ đầu; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ý kiến của cấp uỷ khi không nhất trí; Làm lặp được |
| 9 | Trình ký tờ trình đề nghị khen thưởng | Chính trị viên Ban CHQS cấp xã | Cấp uỷ đã quyết nghị | giữ chặng |  |
| 10 | Công bố hồ sơ đề nghị đã ký | Chính trị viên Ban CHQS cấp xã | Cấp uỷ đã quyết nghị | giữ chặng | Chặn khi đã công bố hồ sơ đề nghị này rồi |
| 11 | Ghi nhận quyết định khen thưởng của Chủ tịch UBND xã từ văn bản đến | Chính trị viên Ban CHQS cấp xã | Cấp uỷ đã quyết nghị | Đã có quyết định khen thưởng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 12 | Ghi quyết định khen thưởng của thủ trưởng cấp mình | Chính trị viên Ban CHQS cấp xã | Cấp uỷ đã quyết nghị | Đã có quyết định khen thưởng |  |
| 13 | Thông báo cho người được khen, ghi vào hồ sơ | Chính trị viên Ban CHQS cấp xã | Đã có quyết định khen thưởng | Đã thông báo cho người được khen | Bắt buộc nhập: đã thông báo bằng cách nào, tổ chức trao ra sao; Hạn: Thông báo cho cá nhân, tập thể được khen trong 10 ngày làm việc |
| 14 | Tổ chức trao tặng, đón nhận | Chính trị viên Ban CHQS cấp xã | Đã thông báo cho người được khen | Đã trao tặng |  |
| 15 | Đóng hồ sơ, không khen thưởng | Chính trị viên Ban CHQS cấp xã | Đã bình xét, Cấp uỷ đã quyết nghị, Đã lập hồ sơ đề nghị, Hội đồng đã xét | Đã khép, không khen thưởng | Bắt buộc nhập: vì sao đóng hồ sơ không khen, diễn giải lý do đóng hoặc rút hồ sơ |
| 16 | Rút hồ sơ đã trình, không đề nghị khen nữa | Chính trị viên Ban CHQS cấp xã | Đã trình cấp có thẩm quyền | Đã khép, không khen thưởng | Bắt buộc nhập: vì sao đóng hồ sơ không khen, diễn giải lý do đóng hoặc rút hồ sơ |
| 17 | Thông báo kết quả khen thưởng | Chính trị viên Ban CHQS cấp xã | Đã trao tặng | Đã thông báo kết quả | Chặn khi đã thông báo kết quả khen thưởng cho vụ việc này rồi |
| 18 | Chi trả tiền thưởng | Nhân viên tài chính kiêm hậu cần | Đã thông báo kết quả | Đã chi trả tiền thưởng | Bắt buộc nhập: mức tiền thưởng, hình thức chi trả, đường dẫn văn bản/chứng từ chi trả tiền thưởng đính kèm |
| 19 | Khép hồ sơ đã khen xong | Chính trị viên Ban CHQS cấp xã | Đã trao tặng, Đã chi trả tiền thưởng, Đã thu hồi hiện vật, tiền thưởng, Đã thông báo kết quả | Đã khép, không khen thưởng | Bắt buộc nhập: diễn giải lý do đóng hoặc rút hồ sơ |
| 20 | Hồ sơ đã được cấp trên nhận xem xét | Chính trị viên Ban CHQS cấp xã | Cấp uỷ đã quyết nghị | Đã trình cấp có thẩm quyền |  |
| 21 | Lượt xét đã quyết định khen thưởng | Chính trị viên Ban CHQS cấp xã | Đã trình cấp có thẩm quyền | Đã có quyết định khen thưởng |  |
| 22 | Lượt xét báo hồ sơ không đủ điều kiện | Chính trị viên Ban CHQS cấp xã | Đã trình cấp có thẩm quyền | Cấp trên báo không đủ điều kiện |  |
| 23 | Quyết định huỷ khen thưởng đã ghi | Chính trị viên Ban CHQS cấp xã | Đã có quyết định khen thưởng, Đã thông báo cho người được khen, Đã trao tặng, Đã chi trả tiền thưởng, Đã thông báo kết quả | Đã huỷ quyết định khen thưởng |  |
| 24 | Đã thu hồi hiện vật, tiền thưởng | Chính trị viên Ban CHQS cấp xã | Đã huỷ quyết định khen thưởng | Đã thu hồi hiện vật, tiền thưởng |  |

**Kết quả:** hồ sơ "Hồ sơ khen thưởng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-20.4. Hồ sơ "Hồ sơ Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng""

**Các chặng:** Đang lập hồ sơ · Đã gửi đề nghị · Đã có quyết định tặng · Bị từ chối · Đã đóng.

**Chặng kết thúc:** Đã đóng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập hồ sơ đề nghị xét tặng Kỷ niệm chương] → *Đang lập hồ sơ* → [Gửi đề nghị tặng Kỷ niệm chương] → *Đã gửi đề nghị* → [Ghi quyết định tặng Kỷ niệm chương — văn bản đã phát hành] → *Đã có quyết định tặng* → [Đóng hồ sơ Kỷ niệm chương] → *Đã đóng* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập hồ sơ đề nghị xét tặng Kỷ niệm chương | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Đang lập hồ sơ | Bắt buộc nhập: họ tên cá nhân được đề nghị, số căn cước công dân (công dân Việt Nam) hoặc số hộ chiếu (người nước…, nhóm đối tượng áp dụng, nhiệm vụ được giao, tờ khai cá nhân đề nghị tặng Kỷ niệm chương đã ký, kỳ báo cáo đề nghị về Bộ Quốc phòng (qua Cục Dân quân tự vệ) |
| 2 | Trình ký văn bản quyết định tặng Kỷ niệm chương | Chỉ huy Cục Dân quân tự vệ | Đã gửi đề nghị | giữ chặng |  |
| 3 | Ghi quyết định tặng Kỷ niệm chương — văn bản đã phát hành | Chỉ huy Cục Dân quân tự vệ | Đã gửi đề nghị | Đã có quyết định tặng |  |
| 4 | Trình ký văn bản từ chối tặng Kỷ niệm chương | Chỉ huy Cục Dân quân tự vệ | Đã gửi đề nghị | giữ chặng | Bắt buộc nhập: vì sao cấp có thẩm quyền từ chối hồ sơ Kỷ niệm chương |
| 5 | Ghi từ chối tặng Kỷ niệm chương — văn bản đã phát hành | Chỉ huy Cục Dân quân tự vệ | Đã gửi đề nghị | Bị từ chối |  |
| 6 | Trình ký văn bản đề nghị tặng Kỷ niệm chương | Chính trị viên Ban CHQS cấp xã | Đang lập hồ sơ | giữ chặng |  |
| 7 | Gửi đề nghị tặng Kỷ niệm chương | Chính trị viên Ban CHQS cấp xã | Đang lập hồ sơ | Đã gửi đề nghị |  |
| 8 | Trình ký văn bản đề nghị lại tặng Kỷ niệm chương | Chính trị viên Ban CHQS cấp xã | Bị từ chối | giữ chặng | Bắt buộc nhập: nhóm đối tượng áp dụng |
| 9 | Sửa hồ sơ và đề nghị lại | Chính trị viên Ban CHQS cấp xã | Bị từ chối | Đã gửi đề nghị |  |
| 10 | Đóng hồ sơ Kỷ niệm chương | Chính trị viên Ban CHQS cấp xã | Đã có quyết định tặng, Bị từ chối | Đã đóng |  |

**Kết quả:** hồ sơ "Hồ sơ Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng"" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-21. Xử lý kỷ luật dân quân tự vệ

**Mã yêu cầu:** YC-MCT1-032.

**Mục đích.** Lập hồ sơ, xác minh, kiểm điểm, kết luận, quyết định kỷ luật; trình cấp có thẩm quyền; giải quyết khiếu nại quyết định kỷ luật; xoá kỷ luật.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: khen thưởng, kỷ luật.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 30/2020/NĐ-CP (Điều 3, 10, 13, 15, 16, 18, 21, 22).

**Hồ sơ quy trình quản lý:** *Khiếu nại quyết định kỷ luật* (13 bước); *Lượt trình đề nghị kỷ luật lên cấp có thẩm quyền* (9 bước); *Vụ việc kỷ luật* (44 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 39 | Ghi nhận đơn khiếu nại quyết định kỷ luật; Thẩm định điều kiện khiếu nại; Soạn dự thảo quyết định giải quyết khiếu nại; Trình ký quyết định giải quyết khiếu nại |
| Nhân viên văn thư cấp xã | 8 | Ghi giải quyết khiếu nại — quyết định đã phát hành; Mở lượt trình khi phát hành tờ đề nghị; Văn thư cấp trên trả lại tờ đề nghị; Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3) |
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 2 | Trình ký quyết định giải quyết khiếu nại (quyết định gốc…; Trình ký quyết định kỷ luật (khoản 8 — Bộ CHQS cấp tỉnh) |
| Văn thư Bộ CHQS cấp tỉnh | 2 | Ghi giải quyết khiếu nại (khoản 8) — quyết định đã phát hành; Phát hành quyết định kỷ luật (khoản 8) |
| Chỉ huy trưởng Ban CHQS cấp xã | 12 | Ghi nhận giải quyết khiếu nại của Chủ tịch UBND cấp xã (văn…; Ghi nhận giải quyết khiếu nại của tiểu đội trưởng (quyết…; Ghi nhận giải quyết khiếu nại của trung đội trưởng, thôn…; Bước 5/7 — Cấp ủy thông qua kết luận |
| Tư lệnh quân khu | 1 | Ghi nhận giải quyết khiếu nại của Tư lệnh quân khu (văn bản… |
| Phòng Dân quân tự vệ, quân khu | 1 | Trình ký quyết định kỷ luật (khoản 9 — quân khu) |
| Văn thư quân khu | 1 | Phát hành quyết định kỷ luật (khoản 9) |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-21.1. Hồ sơ "Khiếu nại quyết định kỷ luật"

**Các chặng:** Đang khiếu nại · Đã thẩm định điều kiện · Đã dự thảo giải quyết · Giữ nguyên quyết định · Đã sửa hình thức kỷ luật · Đã huỷ bỏ quyết định kỷ luật.

**Chặng kết thúc:** Đã dự thảo giải quyết · Giữ nguyên quyết định · Đã sửa hình thức kỷ luật · Đã huỷ bỏ quyết định kỷ luật.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi nhận đơn khiếu nại quyết định kỷ luật] → *Đang khiếu nại* → [Thẩm định điều kiện khiếu nại] → *Đã thẩm định điều kiện* → [Soạn dự thảo quyết định giải quyết khiếu nại] → *Đã dự thảo giải quyết* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi nhận đơn khiếu nại quyết định kỷ luật | Trợ lý Tác huấn | (mở hồ sơ) | Đang khiếu nại | Bắt buộc nhập: chiến sĩ khiếu nại, nội dung khiếu nại |
| 2 | Thẩm định điều kiện khiếu nại | Trợ lý Tác huấn | Đang khiếu nại | Đã thẩm định điều kiện | Chặn khi chưa ghi nhận đơn khiếu nại thì chưa thẩm định được; Bắt buộc nhập: kết quả thẩm định điều kiện khiếu nại (thời hạn, tính hợp lệ), căn cứ thẩm định điều kiện khiếu nại |
| 3 | Soạn dự thảo quyết định giải quyết khiếu nại | Trợ lý Tác huấn | Đã thẩm định điều kiện | Đã dự thảo giải quyết | Chặn khi chưa thẩm định điều kiện khiếu nại thì chưa soạn dự thảo được; Bắt buộc nhập: dự thảo quyết định giải quyết khiếu nại |
| 4 | Trình ký quyết định giải quyết khiếu nại | Trợ lý Tác huấn | Đã dự thảo giải quyết | giữ chặng | Bắt buộc nhập: kết quả giải quyết |
| 5 | Ghi giải quyết khiếu nại — quyết định đã phát hành | Nhân viên văn thư cấp xã | Đã dự thảo giải quyết | giữ chặng |  |
| 6 | Trình ký quyết định giải quyết khiếu nại (quyết định gốc khoản 8) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã dự thảo giải quyết | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: kết quả giải quyết |
| 7 | Ghi giải quyết khiếu nại (khoản 8) — quyết định đã phát hành | Văn thư Bộ CHQS cấp tỉnh | Đã dự thảo giải quyết | giữ chặng |  |
| 8 | Ghi quyết định giải quyết khiếu nại đã ký ngoài hệ thống, đính kèm ảnh | Trợ lý Tác huấn | Đã dự thảo giải quyết | giữ chặng | Chặn khi chưa ghi khoản Điều 35 đã ký quyết định gốc thì chưa xác định được cấp giải quyết khiếu nại; Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Tư lệnh quân khu, Tiểu đội trưởng, Trung đội trưởng, Người đứng đầu cơ quan, tổ chức, Chỉ huy trưởng Ban CHQS cấp xã; đính kèm bản chụp |
| 9 | Ghi nhận giải quyết khiếu nại của Chủ tịch UBND cấp xã (văn bản đến) | Chỉ huy trưởng Ban CHQS cấp xã | Đang khiếu nại, Đã thẩm định điều kiện, Đã dự thảo giải quyết | giữ chặng | Bắt buộc nhập: kết quả giải quyết, văn bản đến (chọn từ sổ văn bản đến) |
| 10 | Ghi nhận giải quyết khiếu nại của Tư lệnh quân khu (văn bản đến) | Tư lệnh quân khu | Đang khiếu nại, Đã thẩm định điều kiện, Đã dự thảo giải quyết | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: kết quả giải quyết, văn bản đến (chọn từ sổ văn bản đến) |
| 11 | Ghi nhận giải quyết khiếu nại của tiểu đội trưởng (quyết định nội bộ) | Chỉ huy trưởng Ban CHQS cấp xã | Đang khiếu nại, Đã thẩm định điều kiện, Đã dự thảo giải quyết | giữ chặng | Bắt buộc nhập: kết quả giải quyết |
| 12 | Ghi nhận giải quyết khiếu nại của trung đội trưởng, thôn đội trưởng (quyết định nội bộ) | Chỉ huy trưởng Ban CHQS cấp xã | Đang khiếu nại, Đã thẩm định điều kiện, Đã dự thảo giải quyết | giữ chặng | Bắt buộc nhập: kết quả giải quyết |
| 13 | Tạo yêu cầu báo cáo lên cấp trên | Trợ lý Tác huấn | Giữ nguyên quyết định, Đã sửa hình thức kỷ luật, Đã huỷ bỏ quyết định kỷ luật | giữ chặng |  |

**Kết quả:** hồ sơ "Khiếu nại quyết định kỷ luật" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-21.2. Hồ sơ "Lượt trình đề nghị kỷ luật lên cấp có thẩm quyền"

**Các chặng:** Cấp trên đã nhận, chờ quyết định · Cấp có thẩm quyền đã quyết định · Bị trả lại · Bị từ chối.

**Chặng kết thúc:** Cấp có thẩm quyền đã quyết định · Bị trả lại · Bị từ chối.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở lượt trình khi phát hành tờ đề nghị] → *Cấp trên đã nhận, chờ quyết định* → [Phát hành quyết định kỷ luật (khoản 8)] → *Cấp có thẩm quyền đã quyết định* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở lượt trình khi phát hành tờ đề nghị | Nhân viên văn thư cấp xã | (mở hồ sơ) | Cấp trên đã nhận, chờ quyết định |  |
| 2 | Trình ký quyết định kỷ luật (khoản 8 — Bộ CHQS cấp tỉnh) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cấp trên đã nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 3 | Phát hành quyết định kỷ luật (khoản 8) | Văn thư Bộ CHQS cấp tỉnh | Cấp trên đã nhận, chờ quyết định | Cấp có thẩm quyền đã quyết định |  |
| 4 | Trình ký quyết định kỷ luật (khoản 9 — quân khu) | Phòng Dân quân tự vệ, quân khu | Cấp trên đã nhận, chờ quyết định | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 5 | Phát hành quyết định kỷ luật (khoản 9) | Văn thư quân khu | Cấp trên đã nhận, chờ quyết định | Cấp có thẩm quyền đã quyết định |  |
| 6 | Ghi nhận quyết định của Chủ tịch UBND cấp xã từ văn bản đến (khoản 5) | Trợ lý Tác huấn | Cấp trên đã nhận, chờ quyết định | Cấp có thẩm quyền đã quyết định | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 7 | Ghi nhận quyết định của người đứng đầu cơ quan, tổ chức từ văn bản đến (khoản 5) | Trợ lý Tác huấn | Cấp trên đã nhận, chờ quyết định | Cấp có thẩm quyền đã quyết định | Ghi quyết định ký ngoài hệ thống của Người đứng đầu cơ quan, tổ chức; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 8 | Ghi nhận văn bản không đồng ý tước danh hiệu (khoản 5) | Trợ lý Tác huấn | Cấp trên đã nhận, chờ quyết định | Bị từ chối | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 9 | Văn thư cấp trên trả lại tờ đề nghị | Nhân viên văn thư cấp xã | Cấp trên đã nhận, chờ quyết định | Bị trả lại | Bắt buộc nhập: lý do cấp nhận trả lại tờ đề nghị |

**Kết quả:** hồ sơ "Lượt trình đề nghị kỷ luật lên cấp có thẩm quyền" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-21.3. Hồ sơ "Vụ việc kỷ luật"

**Các chặng:** Đã lập hồ sơ · Đã xác minh · Đã tự kiểm điểm · Đã họp kiểm điểm · Kết luận chờ cấp ủy thông qua · Cấp ủy đã thông qua kết luận · Đã kết luận, cấp ủy thông qua · Đã đề xuất hình thức kỷ luật · Đã ghi quyết định của chỉ huy phân đội · Chờ cấp có thẩm quyền quyết định · Đã có quyết định kỷ luật · Đề xuất bị từ chối · Đã ra quyết định · Đình chỉ, không xử lý kỷ luật · Tạm dừng xử lý · Đã công nhận tiến bộ (K4).

**Chặng kết thúc:** Đình chỉ, không xử lý kỷ luật · Đã công nhận tiến bộ (K4).

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập hồ sơ vụ việc kỷ luật] → *Đã lập hồ sơ* → [Xác minh hành vi vi phạm] → *Đã xác minh* → [Bước 1/7 — Tự kiểm điểm] → *Đã tự kiểm điểm* → [Bước 2/7 — Họp kiểm điểm] → *Đã họp kiểm điểm* → [Bước 4/7 — Lập kết luận vi phạm] → *Kết luận chờ cấp ủy thông qua* → [Bước 5/7 — Cấp ủy thông qua kết luận] → *Cấp ủy đã thông qua kết luận* → [Bước 6/7 — Hoàn thiện hồ sơ kết luận] → *Đã kết luận, cấp ủy thông qua* → [Đề xuất hình thức kỷ luật và cấp có thẩm quyền quyết định] → *Đã đề xuất hình thức kỷ luật* → [Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3)] → *Đã có quyết định kỷ luật* → [Đối chiếu, công bố quyết định (khoản 5), chuyển K2→K3] → *Đã ra quyết định* → [Công nhận tiến bộ khi đủ 12 tháng (khiển trách, cảnh cáo)] → *Đã công nhận tiến bộ (K4)* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập hồ sơ vụ việc kỷ luật | Trợ lý Tác huấn | (mở hồ sơ) | Đã lập hồ sơ | Bắt buộc nhập: chiến sĩ, ngày thực hiện hành vi vi phạm, ngày phát hiện hành vi vi phạm, hành vi thuộc diện không áp thời hiệu xử lý kỷ luật, mô tả hành vi vi phạm |
| 2 | Lập hồ sơ vụ việc kỷ luật của chỉ huy Ban CHQS cơ quan, tổ chức | Trợ lý Tác huấn | (mở hồ sơ) | Đã lập hồ sơ | Bắt buộc nhập: ngày thực hiện hành vi vi phạm, ngày phát hiện hành vi vi phạm, hành vi thuộc diện không áp thời hiệu xử lý kỷ luật, mô tả hành vi vi phạm |
| 3 | Mở hồ sơ kỷ luật từ đề nghị ở hồ sơ nguồn | Trợ lý Tác huấn | (mở hồ sơ) | Đã lập hồ sơ | Bắt buộc nhập: chiến sĩ, ngày thực hiện hành vi vi phạm, ngày phát hiện hành vi vi phạm, mô tả hành vi vi phạm |
| 4 | Xác minh hành vi vi phạm | Trợ lý Tác huấn | Đã lập hồ sơ | Đã xác minh | Bắt buộc nhập: kết quả xác minh hành vi vi phạm, biên bản xác minh hành vi vi phạm |
| 5 | Bước 1/7 — Tự kiểm điểm | Trợ lý Tác huấn | Đã xác minh | Đã tự kiểm điểm | Bắt buộc nhập: nội dung tự kiểm điểm, chủ thể bản tự kiểm điểm (cột tóm tắt vòng gần nhất); Làm lặp được |
| 6 | Bước 2/7 — Họp kiểm điểm | Trợ lý Tác huấn | Đã tự kiểm điểm | Đã họp kiểm điểm | Chặn khi chưa hoàn thành bước tự kiểm điểm thì chưa tổ chức họp kiểm điểm được; Chặn khi chưa ghi chủ thể bản tự kiểm điểm thì chưa tổ chức họp kiểm điểm được; Bắt buộc nhập: biên bản họp kiểm điểm; Làm lặp được |
| 7 | Bước 3/7 — Xác minh | Trợ lý Tác huấn | Đã họp kiểm điểm | giữ chặng | Chặn khi chưa họp kiểm điểm thì chưa xác minh trong khuôn kết luận vi phạm được; Chặn khi chưa ghi chủ thể bản tự kiểm điểm thì chưa xác minh trong khuôn kết luận vi phạm được; Bắt buộc nhập: kết quả xác minh trong khuôn kết luận vi phạm; Làm lặp được |
| 8 | Bước 4/7 — Lập kết luận vi phạm | Trợ lý Tác huấn | Đã họp kiểm điểm | Kết luận chờ cấp ủy thông qua | Chặn khi chưa xác minh trong khuôn kết luận vi phạm thì chưa lập kết luận được; Chặn khi chưa ghi chủ thể bản tự kiểm điểm thì chưa lập kết luận được; Bắt buộc nhập: kết luận vi phạm; Làm lặp được |
| 9 | Bước 5/7 — Cấp ủy thông qua kết luận | Chỉ huy trưởng Ban CHQS cấp xã | Kết luận chờ cấp ủy thông qua | Cấp ủy đã thông qua kết luận | Chặn khi chưa lập kết luận vi phạm (tự kiểm điểm, họp kiểm điểm, xác minh, kết luận) thì cấp ủy chưa thông qua được; Làm lặp được |
| 10 | Bước 5/7 — Cấp ủy trả lại kết luận để sửa | Chỉ huy trưởng Ban CHQS cấp xã | Kết luận chờ cấp ủy thông qua | Đã họp kiểm điểm | Chặn khi chưa lập kết luận vi phạm thì cấp ủy chưa có gì để cho ý kiến; Làm lặp được |
| 11 | Bước 6/7 — Hoàn thiện hồ sơ kết luận | Trợ lý Tác huấn | Cấp ủy đã thông qua kết luận | Đã kết luận, cấp ủy thông qua | Chặn khi cấp ủy chưa thông qua kết luận thì chưa hoàn thiện hồ sơ được |
| 12 | Đề xuất hình thức kỷ luật và cấp có thẩm quyền quyết định | Trợ lý Tác huấn | Đã kết luận, cấp ủy thông qua | Đã đề xuất hình thức kỷ luật | Chặn khi vụ việc này đã có quyết định kỷ luật đã ký — không sửa lại hình thức kỷ luật đã đề xuất; muốn đổi thì phải có quyết định thu hồi, huỷ bỏ…; Làm lặp được |
| 13 | Trình ký tờ đề nghị quyết định kỷ luật | Trợ lý Tác huấn | Đã đề xuất hình thức kỷ luật | giữ chặng | Chặn khi chưa đề xuất hình thức kỷ luật thì chưa lập tờ đề nghị được; Chặn khi chưa chọn cấp có thẩm quyền quyết định thì chưa lập tờ đề nghị được; Chặn khi vụ việc này đã có quyết định kỷ luật đã ký — không lập thêm tờ đề nghị |
| 14 | Báo cấp trên: Ban CHQS trả lại quyết định kỷ luật, cần ban hành bản thay thế | Trợ lý Tác huấn | Đã có quyết định kỷ luật, Đã ra quyết định, Đã công nhận tiến bộ (K4), Đình chỉ, không xử lý kỷ luật | giữ chặng | Bắt buộc nhập: lý do người có thẩm quyền trả lại tờ đề nghị hoặc dự thảo quyết định…; Làm lặp được |
| 15 | Trình ký quyết định kỷ luật (khoản 3) | Trợ lý Tác huấn | Đã đề xuất hình thức kỷ luật | giữ chặng | Chặn khi chưa đề xuất hình thức kỷ luật thì chưa trình ký quyết định được; Chặn khi chưa ghi chức vụ người vi phạm thì chưa trình ký quyết định được; Chặn khi vụ việc này đã có quyết định kỷ luật đã ký — không trình ký thêm một quyết định nữa |
| 16 | Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3) | Nhân viên văn thư cấp xã | Đã đề xuất hình thức kỷ luật | Đã có quyết định kỷ luật |  |
| 17 | Ghi quyết định của tiểu đội trưởng, thuyền trưởng, khẩu đội trưởng (khoản 1), đính bản đã… | Trợ lý Tác huấn | Đã đề xuất hình thức kỷ luật | Đã ghi quyết định của chỉ huy phân đội | Chặn khi chưa hoàn thiện, trình hồ sơ quyết định kỷ luật thì chưa ký được; Chặn khi chưa ghi chức vụ người vi phạm thì chưa ghi quyết định được; Chặn khi vụ việc này đã có quyết định kỷ luật ký số trong hệ thống — không ghi thêm một quyết định ngoài hệ thống mâu thuẫn với bản đã ký; Ghi quyết định ký ngoài hệ thống của Tiểu đội trưởng; đính kèm bản chụp |
| 18 | Đối chiếu, công bố quyết định (khoản 1), chuyển K2→K3 | Chỉ huy trưởng Ban CHQS cấp xã | Đã ghi quyết định của chỉ huy phân đội | Đã ra quyết định | Chặn khi vụ việc này đã có quyết định kỷ luật ký số trong hệ thống — việc còn lại là công bố, không đối chiếu thêm một quyết định khác; Phải có văn bản quyết định đã ký; Bắt buộc nhập: ngày quyết định kỷ luật có hiệu lực |
| 19 | Ghi quyết định của trung đội trưởng, thôn đội trưởng (khoản 2), đính bản đã ký | Trợ lý Tác huấn | Đã đề xuất hình thức kỷ luật | Đã ghi quyết định của chỉ huy phân đội | Chặn khi chưa hoàn thiện, trình hồ sơ quyết định kỷ luật thì chưa ký được; Chặn khi chưa ghi chức vụ người vi phạm thì chưa ghi quyết định được; Chặn khi vụ việc này đã có quyết định kỷ luật ký số trong hệ thống — không ghi thêm một quyết định ngoài hệ thống mâu thuẫn với bản đã ký; Ghi quyết định ký ngoài hệ thống của Trung đội trưởng; đính kèm bản chụp |
| 20 | Đối chiếu, công bố quyết định (khoản 2), chuyển K2→K3 | Chỉ huy trưởng Ban CHQS cấp xã | Đã ghi quyết định của chỉ huy phân đội | Đã ra quyết định | Chặn khi vụ việc này đã có quyết định kỷ luật ký số trong hệ thống — việc còn lại là công bố, không đối chiếu thêm một quyết định khác; Phải có văn bản quyết định đã ký; Bắt buộc nhập: ngày quyết định kỷ luật có hiệu lực |
| 21 | Ghi quyết định của tiểu đoàn trưởng, hải đoàn trưởng (khoản 4), đính bản đã ký | Trợ lý Tác huấn | Đã đề xuất hình thức kỷ luật | Đã ghi quyết định của chỉ huy phân đội | Chặn khi chưa hoàn thiện, trình hồ sơ quyết định kỷ luật thì chưa ký được; Chặn khi chưa ghi chức vụ người vi phạm thì chưa ghi quyết định được; Chặn khi vụ việc này đã có quyết định kỷ luật ký số trong hệ thống — không ghi thêm một quyết định ngoài hệ thống mâu thuẫn với bản đã ký; Ghi quyết định ký ngoài hệ thống của cấp có thẩm quyền; đính kèm bản chụp |
| 22 | Đối chiếu, công bố quyết định (khoản 4), chuyển K2→K3 | Chỉ huy trưởng Ban CHQS cấp xã | Đã ghi quyết định của chỉ huy phân đội | Đã ra quyết định | Chặn khi vụ việc này đã có quyết định kỷ luật ký số trong hệ thống — việc còn lại là công bố, không đối chiếu thêm một quyết định khác; Phải có văn bản quyết định đã ký; Bắt buộc nhập: ngày quyết định kỷ luật có hiệu lực |
| 23 | Đối chiếu, công bố quyết định (khoản 5), chuyển K2→K3 | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định kỷ luật | Đã ra quyết định | Chặn khi chưa ghi nhận số quyết định của Chủ tịch UBND cấp xã thì chưa đối chiếu, công bố được; Chặn khi chưa ghi nhận ngày ký quyết định của Chủ tịch UBND cấp xã thì chưa đối chiếu, công bố được; Chặn khi vụ việc này đã có quyết định kỷ luật ký số trong hệ thống — việc còn lại là công bố, không đối chiếu thêm một quyết định khác; Phải có văn bản quyết định đã ký; Bắt buộc nhập: ngày quyết định kỷ luật có hiệu lực |
| 24 | Công bố quyết định kỷ luật | Trợ lý Tác huấn | Đã có quyết định kỷ luật | Đã ra quyết định | Chặn khi quyết định kỷ luật chưa có số — chưa vào sổ, phát hành (hoặc chưa ghi nhận từ văn bản đến) thì chưa công bố được; Chặn khi chưa ghi ngày ký quyết định kỷ luật thì chưa công bố được; Chặn khi chưa ghi khoản Điều 35 đã ký quyết định thì chưa công bố được; Bắt buộc nhập: ngày quyết định kỷ luật có hiệu lực |
| 25 | Tính lại thời hạn công nhận tiến bộ | Trợ lý Tác huấn | Đã ra quyết định | giữ chặng | Bắt buộc nhập: mốc tính thời hạn công nhận tiến bộ |
| 26 | Đình chỉ vụ việc, không xử lý kỷ luật | Chỉ huy trưởng Ban CHQS cấp xã | Đã lập hồ sơ, Đã xác minh, Đã tự kiểm điểm, Đã họp kiểm điểm, Kết luận chờ cấp ủy thông qua, Cấp ủy đã thông qua kết luận, Đã kết luận, cấp ủy thông qua, Đã đề xuất hình thức kỷ luật, Đã ghi quyết định của chỉ huy phân đội, Chờ cấp có thẩm quyền quyết định, Đã có quyết định kỷ luật, Tạm dừng xử lý, Đề xuất bị từ chối | Đình chỉ, không xử lý kỷ luật | Chặn khi vụ việc đã có quyết định kỷ luật đã ký — không đình chỉ được nữa |
| 27 | Đã gửi tờ đề nghị — chờ cấp có thẩm quyền | Nhân viên văn thư cấp xã | Đã đề xuất hình thức kỷ luật | Chờ cấp có thẩm quyền quyết định |  |
| 28 | Cấp trên trả lại tờ đề nghị — nộp lại | Nhân viên văn thư cấp xã | Chờ cấp có thẩm quyền quyết định | Đã đề xuất hình thức kỷ luật | Bắt buộc nhập: lý do người có thẩm quyền trả lại tờ đề nghị hoặc dự thảo quyết định…; Làm lặp được |
| 29 | Cấp có thẩm quyền đã quyết định | Nhân viên văn thư cấp xã | Chờ cấp có thẩm quyền quyết định | Đã có quyết định kỷ luật |  |
| 30 | Cấp có thẩm quyền không đồng ý | Nhân viên văn thư cấp xã | Chờ cấp có thẩm quyền quyết định | Đề xuất bị từ chối |  |
| 31 | Đề xuất lại hình thức kỷ luật sau khi bị từ chối | Chỉ huy trưởng Ban CHQS cấp xã | Đề xuất bị từ chối | Đã đề xuất hình thức kỷ luật |  |
| 32 | Tạm dừng xử lý vụ việc | Trợ lý Tác huấn | Đã lập hồ sơ, Đã xác minh, Đã tự kiểm điểm, Đã họp kiểm điểm, Kết luận chờ cấp ủy thông qua, Cấp ủy đã thông qua kết luận, Đã kết luận, cấp ủy thông qua | Tạm dừng xử lý | Bắt buộc nhập: lý do tạm dừng xử lý kỷ luật, giấy tờ làm căn cứ tạm dừng |
| 33 | Tiếp tục xử lý — về chặng đã dừng | Trợ lý Tác huấn | Tạm dừng xử lý | giữ chặng |  |
| 34 | Gia hạn thời hạn xử lý kỷ luật | Chỉ huy trưởng Ban CHQS cấp xã | Đã lập hồ sơ, Đã xác minh, Đã tự kiểm điểm, Đã họp kiểm điểm, Kết luận chờ cấp ủy thông qua, Cấp ủy đã thông qua kết luận, Đã kết luận, cấp ủy thông qua, Đã đề xuất hình thức kỷ luật, Đã ghi quyết định của chỉ huy phân đội, Chờ cấp có thẩm quyền quyết định, Đã có quyết định kỷ luật, Tạm dừng xử lý | giữ chặng | Bắt buộc nhập: lý do gia hạn thời hạn xử lý kỷ luật, số tháng gia hạn thời hạn xử lý kỷ luật (1 hoặc 2); Làm lặp được |
| 35 | Bàn giao người/phương tiện/hồ sơ (khoản 5, Điều 32 khoản 3) | Trợ lý Tác huấn | Đã ra quyết định | giữ chặng | Bắt buộc nhập: mã tỉnh nơi người vi phạm cư trú, mã xã nơi người vi phạm cư trú |
| 36 | Miễn bàn giao (bị tòa án tuyên án phạt tù) | Trợ lý Tác huấn | Đã ra quyết định | giữ chặng | Bắt buộc nhập: lý do miễn bàn giao |
| 37 | Ghi nhận ngăn chặn khẩn cấp và báo cáo (Điều 32 khoản 1) | Trợ lý Tác huấn | Đã lập hồ sơ, Đã xác minh, Đã tự kiểm điểm, Đã họp kiểm điểm, Kết luận chờ cấp ủy thông qua, Cấp ủy đã thông qua kết luận, Đã kết luận, cấp ủy thông qua, Đã đề xuất hình thức kỷ luật, Đã ghi quyết định của chỉ huy phân đội, Chờ cấp có thẩm quyền quyết định, Đã có quyết định kỷ luật | giữ chặng | Bắt buộc nhập: biện pháp ngăn chặn đã thực hiện |
| 38 | Đánh dấu không chấp hành kiểm điểm (Điều 32 khoản 2) | Trợ lý Tác huấn | Đã tự kiểm điểm | giữ chặng | Chặn khi chưa hoàn thành bước tự kiểm điểm thì chưa đánh dấu không chấp hành được; Bắt buộc nhập: căn cứ/tính chất, mức độ vi phạm dẫn tới họp thay thế |
| 39 | Bước 2/7 (thay thế) — Họp chỉ huy, cấp ủy quyết định hình thức kỷ luật | Trợ lý Tác huấn | Đã tự kiểm điểm | Đã họp kiểm điểm | Chặn khi chưa xác nhận người vi phạm không chấp hành kiểm điểm thì chưa họp thay thế được; Bắt buộc nhập: biên bản họp kiểm điểm |
| 40 | Ghi hình thức kỷ luật mới theo quyết định giải quyết khiếu nại | Trợ lý Tác huấn | Đã ra quyết định | giữ chặng | Bắt buộc nhập: hình thức kỷ luật đề xuất/áp dụng |
| 41 | Khép vụ việc khi quyết định giải quyết khiếu nại huỷ bỏ quyết định kỷ luật | Trợ lý Tác huấn | Đã ra quyết định | Đình chỉ, không xử lý kỷ luật |  |
| 42 | Công nhận tiến bộ khi đủ 12 tháng (khiển trách, cảnh cáo) | Trợ lý Tác huấn | Đã ra quyết định | Đã công nhận tiến bộ (K4) |  |
| 43 | Công nhận tiến bộ khi đủ 24 tháng (giáng chức, cách chức) | Trợ lý Tác huấn | Đã ra quyết định | Đã công nhận tiến bộ (K4) |  |
| 44 | Đánh dấu vụ việc sắp hết thời hạn xử lý kỷ luật | Trợ lý Tác huấn | Đã lập hồ sơ, Đã xác minh, Đã tự kiểm điểm, Đã họp kiểm điểm, Kết luận chờ cấp ủy thông qua, Cấp ủy đã thông qua kết luận, Đã kết luận, cấp ủy thông qua, Đã đề xuất hình thức kỷ luật, Đã ghi quyết định của chỉ huy phân đội, Chờ cấp có thẩm quyền quyết định, Đã có quyết định kỷ luật | giữ chặng | Chặn khi vụ việc đã được đánh dấu sắp hết thời hạn xử lý |

**Kết quả:** hồ sơ "Vụ việc kỷ luật" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-22. Tiếp công dân, giải quyết đơn khiếu nại, tố cáo, kiến nghị, phản ánh

**Mã yêu cầu:** YC-MCT1-033.

**Mục đích.** Nhận đơn, phân loại, thụ lý hoặc không thụ lý, giải quyết, trả lời, chuyển đơn. Dùng chung cho ba mảng; nhận cả phản ánh gửi từ ứng dụng di động.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: khen thưởng, kỷ luật.

**Căn cứ áp dụng (trích từ các bước):** Luật số 42/2013/QH13 (Điều 28); Luật số 02/2011/QH13 (Điều 10, 11a, 11, 27, 29, 31, 32); Luật số 25/2018/QH14 (Điều 12, 24, 29, 31, 33, 34, 35); Nghị định số 28/2019/NĐ-CP (Điều 6); Nghị định số 30/2020/NĐ-CP (Điều 13); Thông tư số 05/2021/TT-TTCP (Điều 8, 14); Luật số 136/2025/QH15.

**Hồ sơ quy trình quản lý:** *Đơn khiếu nại, tố cáo, kiến nghị, phản ánh* (40 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chính trị viên Ban CHQS cấp xã | 32 | Tiếp nhận đơn; Nhận đơn gửi từ ứng dụng di động; Nhận đơn tố cáo gửi từ ứng dụng di động; Trình ký văn bản phân loại đơn |
| Trợ lý Quân lực | 8 | Ghi kết quả xác minh; Trình ký quyết định tạm đình chỉ, đình chỉ, mở lại; Tạm đình chỉ giải quyết đơn — quyết định đã phát hành; Mở lại giải quyết đơn — quyết định đã phát hành |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-22.1. Hồ sơ "Đơn khiếu nại, tố cáo, kiến nghị, phản ánh"

**Các chặng:** Đã nhận đơn · Đang giải quyết · Đã giải quyết · Đã trả lời · Tạm đình chỉ · Không thụ lý · Đã chuyển đơn · Chờ đơn vị nhận tiếp nhận · Đình chỉ · Đã thông báo · Đã rút đơn.

**Chặng kết thúc:** Đã trả lời · Đã thông báo · Đã rút đơn.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Tiếp nhận đơn] → *Đã nhận đơn* → [Xác nhận thụ lý đơn — văn bản thụ lý đã phát hành] → *Đang giải quyết* → [Ghi văn bản giải quyết đơn đã phát hành] → *Đã giải quyết* → [Gửi văn bản trả lời cho người viết đơn] → *Đã trả lời* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Tiếp nhận đơn | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Đã nhận đơn | Bắt buộc nhập: loại đơn, nội dung đơn, đơn đến qua đâu, ảnh/bản quét lá đơn |
| 2 | Nhận đơn gửi từ ứng dụng di động | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Đã nhận đơn | Bắt buộc nhập: loại đơn, nội dung đơn, tài khoản di động của người gửi, đơn vị của người gửi đơn từ ứng dụng |
| 3 | Nhận đơn tố cáo gửi từ ứng dụng di động | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Đã nhận đơn | Bắt buộc nhập: loại đơn, nội dung đơn, tài khoản di động của người gửi, đơn vị của người gửi đơn từ ứng dụng, cấp trên trực tiếp của đơn vị người gửi |
| 4 | Trình ký văn bản phân loại đơn | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | giữ chặng | Bắt buộc nhập: kết quả phân loại đề xuất trong văn bản trình ký |
| 5 | Xác nhận thụ lý đơn — văn bản thụ lý đã phát hành | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Đang giải quyết |  |
| 6 | Xác nhận không thụ lý đơn — văn bản không thụ lý đã phát hành | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Không thụ lý |  |
| 7 | Xác nhận chuyển đơn — văn bản chuyển đơn đã phát hành | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Đã chuyển đơn |  |
| 8 | Bàn giao đơn cho đơn vị nhận — văn bản chuyển đơn đã phát hành | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Chờ đơn vị nhận tiếp nhận |  |
| 9 | Tiếp nhận đơn chuyển đến | Chính trị viên Ban CHQS cấp xã | Chờ đơn vị nhận tiếp nhận | Đã nhận đơn |  |
| 10 | Trả lại đơn chuyển đến | Chính trị viên Ban CHQS cấp xã | Chờ đơn vị nhận tiếp nhận | Đã nhận đơn | Bắt buộc nhập: lý do đơn vị nhận trả lại đơn chuyển |
| 11 | Ghi gợi ý phân loại của AI | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | giữ chặng | Bắt buộc nhập: kết quả phân loại AI gợi ý, độ tin cậy của gợi ý AI (phần trăm), aI đánh dấu đơn khẩn, aI đánh dấu đơn nhạy cảm, công tắc tự chuyển đơn của Quản trị AI lúc có gợi ý, ngưỡng độ tin cậy để tự chuyển đơn lúc có gợi ý (phần trăm) |
| 12 | Tự chuyển đơn theo gợi ý của AI | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Chờ đơn vị nhận tiếp nhận | Bắt buộc nhập: đơn vị trên hệ nhận đơn chuyển, cấp của đơn vị nhận đơn chuyển |
| 13 | Rút lại đơn AI đã tự chuyển | Chính trị viên Ban CHQS cấp xã | Chờ đơn vị nhận tiếp nhận | Đã nhận đơn | Chặn khi đơn này không do hệ tự chuyển — đơn chuyển bằng văn bản thì chờ đơn vị nhận tiếp nhận hoặc trả lại; Bắt buộc nhập: lý do cán bộ rút lại đơn AI đã tự chuyển |
| 14 | Xác nhận không thụ lý khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Đã thông báo |  |
| 15 | Xác nhận chuyển đơn khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Đã thông báo |  |
| 16 | Đình chỉ giải quyết khiếu nại, tố cáo — quyết định đã phát hành, báo luôn người viết đơn | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn, Đang giải quyết, Tạm đình chỉ | Đã thông báo |  |
| 17 | Ghi thụ lý đơn kiến nghị, phản ánh | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Đang giải quyết |  |
| 18 | Ghi không thụ lý đơn kiến nghị, phản ánh | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | Không thụ lý | Bắt buộc nhập: lý do không thụ lý |
| 19 | Ghi kết quả xác minh | Trợ lý Quân lực | Đang giải quyết | giữ chặng | Bắt buộc nhập: kết quả xác minh nội dung đơn; Làm lặp được |
| 20 | Trình ký thông báo thụ lý cho người tố cáo | Chính trị viên Ban CHQS cấp xã | Đang giải quyết | giữ chặng |  |
| 21 | Ghi thông báo thụ lý cho người tố cáo đã phát hành | Chính trị viên Ban CHQS cấp xã | Đang giải quyết | giữ chặng | Chặn khi đã ghi thông báo cho người tố cáo phát hành |
| 22 | Trình ký thông báo nội dung tố cáo cho người bị tố cáo | Chính trị viên Ban CHQS cấp xã | Đang giải quyết | giữ chặng |  |
| 23 | Ghi thông báo nội dung tố cáo cho người bị tố cáo đã phát hành | Chính trị viên Ban CHQS cấp xã | Đang giải quyết | giữ chặng | Chặn khi đã ghi thông báo cho người bị tố cáo phát hành |
| 24 | Trình ký quyết định tạm đình chỉ, đình chỉ, mở lại | Trợ lý Quân lực | Đã nhận đơn, Đang giải quyết, Tạm đình chỉ | giữ chặng | Bắt buộc nhập: việc đề xuất trong quyết định trình ký |
| 25 | Tạm đình chỉ giải quyết đơn — quyết định đã phát hành | Trợ lý Quân lực | Đang giải quyết | Tạm đình chỉ |  |
| 26 | Mở lại giải quyết đơn — quyết định đã phát hành | Trợ lý Quân lực | Tạm đình chỉ | Đang giải quyết |  |
| 27 | Đình chỉ giải quyết đơn — quyết định đã phát hành | Trợ lý Quân lực | Đã nhận đơn, Đang giải quyết, Tạm đình chỉ | Đình chỉ |  |
| 28 | Ghi người viết đơn rút đơn | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn, Đang giải quyết, Tạm đình chỉ | Đã rút đơn | Bắt buộc nhập: ghi nhận người viết đơn rút đơn |
| 29 | Trình ký văn bản giải quyết đơn | Trợ lý Quân lực | Đang giải quyết | giữ chặng | Chặn khi chưa ghi kết quả xác minh |
| 30 | Ghi văn bản giải quyết đơn đã phát hành | Trợ lý Quân lực | Đang giải quyết | Đã giải quyết |  |
| 31 | Trình ký thông báo kết luận cho người tố cáo | Trợ lý Quân lực | Đã giải quyết | giữ chặng | Chặn khi chưa ghi kết quả xác minh; Bắt buộc nhập: cách gửi cho người viết đơn |
| 32 | Gửi văn bản trả lời cho người viết đơn | Chính trị viên Ban CHQS cấp xã | Đã giải quyết | Đã trả lời |  |
| 33 | Trình ký thông báo cho người viết đơn kiến nghị, phản ánh | Chính trị viên Ban CHQS cấp xã | Đang giải quyết, Không thụ lý, Đã chuyển đơn, Đình chỉ | giữ chặng | Bắt buộc nhập: cách gửi cho người viết đơn |
| 34 | Gửi thông báo cho người viết đơn | Chính trị viên Ban CHQS cấp xã | Không thụ lý, Đã chuyển đơn, Đình chỉ | Đã thông báo |  |
| 35 | Ghi nhận người viết đơn đã nhận | Chính trị viên Ban CHQS cấp xã | Đã trả lời, Đã thông báo | giữ chặng | Chặn khi đã ghi nhận người viết đơn đã nhận; Bắt buộc nhập: ai ký nhận, ngày người viết đơn ký nhận, nhận qua đâu, bằng chứng người viết đơn đã nhận |
| 36 | Nhắc đơn khiếu nại, tố cáo quá hạn phân loại | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | giữ chặng | Chặn khi đã nhắc đơn quá hạn này |
| 37 | Nhắc đơn kiến nghị, phản ánh quá hạn phân loại | Chính trị viên Ban CHQS cấp xã | Đã nhận đơn | giữ chặng | Chặn khi đã nhắc đơn quá hạn này |
| 38 | Nhắc đơn tố cáo quá hạn thông báo kết luận | Chính trị viên Ban CHQS cấp xã | Đã giải quyết | giữ chặng | Chặn khi đã nhắc đơn quá hạn này |
| 39 | Đánh dấu đơn quá hạn | Chính trị viên Ban CHQS cấp xã | Đang giải quyết | giữ chặng | Chặn khi đơn đã được ghi quá hạn ở chặng này |
| 40 | Nhắc thông báo thụ lý tố cáo quá hạn | Chính trị viên Ban CHQS cấp xã | Đang giải quyết | giữ chặng | Chặn khi đã nhắc thông báo thụ lý tố cáo quá hạn |

**Kết quả:** hồ sơ "Đơn khiếu nại, tố cáo, kiến nghị, phản ánh" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-23. Nhu cầu, đề nghị bảo đảm vật chất

**Mã yêu cầu:** YC-MCT1-034.

**Mục đích.** Lập danh mục bảo đảm, đối chiếu tồn kho, báo nhu cầu lên cấp trên; lập đề nghị trang bị và nhận quyết định.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 72/2020/NĐ-CP; Luật số 48/2019/QH14 (Điều 25); Nghị định số 30/2020/NĐ-CP (Điều 13).

**Hồ sơ quy trình quản lý:** *Danh mục bảo đảm* (11 bước); *Đề nghị trang bị* (10 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 12 | Lập danh mục bảo đảm; Thêm dòng danh mục; Gửi lại cho thủ kho; Tổng hợp danh mục cấp dưới |
| Nhân viên quân khí kiêm thủ kho | 5 | Ghi chú dòng danh mục; Đối chiếu tồn thật; Trả lại cho người lập; Trình ký văn bản báo danh mục |
| Chỉ huy trưởng Ban CHQS cấp xã | 4 | Trả lại, chưa ký; Trả lại cho người lập; Thu hồi bản đã trình; Ghi nhận quyết định trang bị của cấp trên |

#### QT-MCT1-23.1. Hồ sơ "Danh mục bảo đảm"

**Các chặng:** Đang lập · Đã đối chiếu tồn · Bị trả lại · Đã báo lên cấp trên.

**Chặng kết thúc:** Đã báo lên cấp trên.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập danh mục bảo đảm] → *Đang lập* → [Đối chiếu tồn thật] → *Đã đối chiếu tồn* → [Xác nhận đã báo danh mục lên cấp trên — văn bản báo đã phát…] → *Đã báo lên cấp trên* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập danh mục bảo đảm | Trợ lý Quân lực | (mở hồ sơ) | Đang lập | Bắt buộc nhập: năm ngân sách, loại danh mục: quân phục / vũ khí trang bị / trang thiết bị làm việc…, nhiệm vụ được giao |
| 2 | Thêm dòng danh mục | Trợ lý Quân lực | Đang lập, Bị trả lại | giữ chặng | Làm lặp được |
| 3 | Ghi chú dòng danh mục | Nhân viên quân khí kiêm thủ kho | Đang lập | giữ chặng | Bắt buộc nhập: ghi chú; Làm lặp được |
| 4 | Gửi lại cho thủ kho | Trợ lý Quân lực | Bị trả lại | Đang lập | Làm lặp được |
| 5 | Đối chiếu tồn thật | Nhân viên quân khí kiêm thủ kho | Đang lập | Đã đối chiếu tồn |  |
| 6 | Trả lại cho người lập | Nhân viên quân khí kiêm thủ kho | Đang lập | Bị trả lại | Bắt buộc nhập: lý do trả lại cho người lập; Làm lặp được |
| 7 | Trình ký văn bản báo danh mục | Nhân viên quân khí kiêm thủ kho | Đã đối chiếu tồn | giữ chặng |  |
| 8 | Trả lại, chưa ký | Chỉ huy trưởng Ban CHQS cấp xã | Đã đối chiếu tồn | Bị trả lại | Bắt buộc nhập: lý do trả lại cho người lập |
| 9 | Tổng hợp danh mục cấp dưới | Trợ lý Quân lực | Đang lập, Bị trả lại | giữ chặng | Bắt buộc nhập: tổng còn thiếu của các danh mục cấp dưới đã ký đã cộng vào; Làm lặp được |
| 10 | Nhắc cấp dưới chưa nộp | Trợ lý Quân lực | Đang lập, Bị trả lại | giữ chặng | Làm lặp được |
| 11 | Xác nhận đã báo danh mục lên cấp trên — văn bản báo đã phát hành | Trợ lý Quân lực | Đã đối chiếu tồn | Đã báo lên cấp trên |  |

**Kết quả:** hồ sơ "Danh mục bảo đảm" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-23.2. Hồ sơ "Đề nghị trang bị"

**Các chặng:** Bị trả lại · Đang lập · Đã trình · Đã có quyết định · Đã nhập kho.

**Chặng kết thúc:** Đã nhập kho.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập đề nghị trang bị] → *Đang lập* → [Xác nhận đã trình cấp trên — văn bản đề nghị đã phát hành] → *Đã trình* → [Ghi nhận quyết định trang bị của cấp trên] → *Đã có quyết định* → [Khép đề nghị — đã nhập kho đủ] → *Đã nhập kho* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập đề nghị trang bị | Trợ lý Quân lực | (mở hồ sơ) | Đang lập | Bắt buộc nhập: năm ngân sách |
| 2 | Thêm dòng đề nghị | Trợ lý Quân lực | Đang lập, Bị trả lại | giữ chặng | Làm lặp được |
| 3 | Bỏ dòng đề nghị | Trợ lý Quân lực | Đang lập, Bị trả lại | giữ chặng | Làm lặp được |
| 4 | Gửi lại cho Chỉ huy trưởng | Trợ lý Quân lực | Bị trả lại | Đang lập | Làm lặp được |
| 5 | Trình ký văn bản đề nghị trang bị | Trợ lý Quân lực | Đang lập | giữ chặng |  |
| 6 | Xác nhận đã trình cấp trên — văn bản đề nghị đã phát hành | Trợ lý Quân lực | Đang lập | Đã trình |  |
| 7 | Trả lại cho người lập | Chỉ huy trưởng Ban CHQS cấp xã | Đang lập | Bị trả lại | Bắt buộc nhập: lý do trả lại cho người lập; Làm lặp được |
| 8 | Thu hồi bản đã trình | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình | Bị trả lại | Bắt buộc nhập: lý do trả lại cho người lập |
| 9 | Ghi nhận quyết định trang bị của cấp trên | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình | Đã có quyết định | Chặn khi Đề nghị này đã có quyết định trang bị của cấp trên rồi; Ghi quyết định ký ngoài hệ thống của Chỉ huy trưởng Ban CHQS cấp xã, Chỉ huy trưởng Bộ CHQS cấp tỉnh, Tổng Tham mưu trưởng; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 10 | Khép đề nghị — đã nhập kho đủ | Nhân viên quân khí kiêm thủ kho | Đã có quyết định | Đã nhập kho |  |

**Kết quả:** hồ sơ "Đề nghị trang bị" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-24. Mua sắm trang bị

**Mã yêu cầu:** YC-MCT1-035.

**Mục đích.** Lập đợt mua sắm, gắn dự toán, xin giấy phép trang bị, ký hợp đồng, nhận hàng, thanh toán.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 38); Thông tư số 288/2017/TT-BQP; Nghị định số 30/2020/NĐ-CP (Điều 13).

**Hồ sơ quy trình quản lý:** *Đợt mua sắm* (11 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Nhân viên tài chính kiêm hậu cần | 9 | Lập đợt mua sắm; Thêm dòng mua; Ghi đơn giá dòng mua; Gắn khoản dự toán đã quyết |
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Ký hợp đồng, chọn nhà thầu |
| Nhân viên quân khí kiêm thủ kho | 1 | Nhận hàng |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-24.1. Hồ sơ "Đợt mua sắm"

**Các chặng:** Đang lập · Đã gắn dự toán · Đã có giấy phép trang bị · Đã ký hợp đồng · Đã nhận hàng · Đã thanh toán.

**Chặng kết thúc:** Đã thanh toán.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập đợt mua sắm] → *Đang lập* → [Gắn khoản dự toán đã quyết] → *Đã gắn dự toán* → [Ký hợp đồng, chọn nhà thầu] → *Đã ký hợp đồng* → [Nhận hàng] → *Đã nhận hàng* → [Thanh toán, quyết toán] → *Đã thanh toán* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập đợt mua sắm | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Đang lập | Bắt buộc nhập: năm ngân sách |
| 2 | Thêm dòng mua | Nhân viên tài chính kiêm hậu cần | Đang lập | giữ chặng | Làm lặp được |
| 3 | Ghi đơn giá dòng mua | Nhân viên tài chính kiêm hậu cần | Đang lập, Đã gắn dự toán | giữ chặng | Làm lặp được |
| 4 | Gắn khoản dự toán đã quyết | Nhân viên tài chính kiêm hậu cần | Đang lập | Đã gắn dự toán |  |
| 5 | Ghi phê duyệt danh mục mua sắm | Nhân viên tài chính kiêm hậu cần | Đã gắn dự toán | giữ chặng | Bắt buộc nhập: số văn bản phê duyệt danh mục mua sắm, người phê duyệt danh mục mua sắm, ảnh/bản quét văn bản phê duyệt danh mục mua sắm |
| 6 | Trình ký văn bản đề nghị cấp giấy phép trang bị | Nhân viên tài chính kiêm hậu cần | Đã gắn dự toán | giữ chặng | Chặn khi Chưa ghi phê duyệt danh mục mua sắm — chưa đề nghị cấp giấy phép được |
| 7 | Ghi giấy phép trang bị | Nhân viên tài chính kiêm hậu cần | Đã gắn dự toán | Đã có giấy phép trang bị | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), số giấy phép trang bị, giấy phép trang bị có hiệu lực đến ngày |
| 8 | Ghi giấy phép trang bị hết hạn | Nhân viên tài chính kiêm hậu cần | Đã có giấy phép trang bị | Đã gắn dự toán |  |
| 9 | Ký hợp đồng, chọn nhà thầu | Chỉ huy trưởng Ban CHQS cấp xã | Đã gắn dự toán, Đã có giấy phép trang bị | Đã ký hợp đồng | Chặn khi Chưa ghi phê duyệt danh mục mua sắm — chưa ký hợp đồng được; Bắt buộc nhập: số hợp đồng, ngày ký hợp đồng, nhà cung cấp, nhà thầu, ảnh/bản quét hợp đồng đã ký (lưu qua FileStore ở tầng route) |
| 10 | Nhận hàng | Nhân viên quân khí kiêm thủ kho | Đã ký hợp đồng | Đã nhận hàng |  |
| 11 | Thanh toán, quyết toán | Nhân viên tài chính kiêm hậu cần | Đã nhận hàng | Đã thanh toán | Bắt buộc nhập: số tiền thực trả (₫), số chứng từ chi / ủy nhiệm chi, ngày chi trả thực tế |

**Kết quả:** hồ sơ "Đợt mua sắm" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-25. Nhập kho, vào sổ

**Mã yêu cầu:** YC-MCT1-036.

**Mục đích.** Lập phiếu nhập kho trang bị, trang phục; vào sổ, ký xác nhận, cộng tồn.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Nghị quyết số 66.12/2026; Thông tư số 04/2015/TT-BQP (Điều 5).

**Hồ sơ quy trình quản lý:** *Phiếu nhập kho* (7 bước); *Phiếu nhập kho trang phục* (5 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Nhân viên quân khí kiêm thủ kho | 9 | Lập phiếu nhập kho; Thêm dòng vào phiếu nhập; Đính ảnh chứng từ nhập kho; Ghi nhận thiếu (biên bản) |
| Trợ lý Quân lực | 1 | Vào sổ đăng ký |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Ký xác nhận phiếu nhập; Ký xác nhận phiếu nhập, cộng tồn |

#### QT-MCT1-25.1. Hồ sơ "Phiếu nhập kho"

**Các chặng:** Đang lập phiếu · Chờ vào sổ · Đã vào sổ · Đã ký xác nhận.

**Chặng kết thúc:** Đã ký xác nhận.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập phiếu nhập kho] → *Đang lập phiếu* → [Chuyển sang ghi sổ] → *Chờ vào sổ* → [Vào sổ đăng ký] → *Đã vào sổ* → [Ký xác nhận phiếu nhập] → *Đã ký xác nhận* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập phiếu nhập kho | Nhân viên quân khí kiêm thủ kho | (mở hồ sơ) | Đang lập phiếu | Bắt buộc nhập: ngày nhập kho, nguồn cấp: trên cấp hay địa phương mua |
| 2 | Thêm dòng vào phiếu nhập | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | giữ chặng | Làm lặp được |
| 3 | Đính ảnh chứng từ nhập kho | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | giữ chặng | Bắt buộc nhập: đường dẫn ảnh chụp chứng từ đính kèm |
| 4 | Ghi nhận thiếu (biên bản) | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | giữ chặng | Bắt buộc nhập: ghi nhận phần hàng nhận thiếu so với chứng từ giao (mất, hỏng khi vận…, bản quét biên bản nhận thiếu đã ký (lưu qua FileStore ở tầng route); Làm lặp được |
| 5 | Chuyển sang ghi sổ | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | Chờ vào sổ | Chặn khi chưa đính ảnh chứng từ nhập kho (phiếu nhập có chữ ký, kèm quyết định trang cấp nếu có) |
| 6 | Vào sổ đăng ký | Trợ lý Quân lực | Chờ vào sổ | Đã vào sổ |  |
| 7 | Ký xác nhận phiếu nhập | Chỉ huy trưởng Ban CHQS cấp xã | Đã vào sổ | Đã ký xác nhận |  |

**Kết quả:** hồ sơ "Phiếu nhập kho" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-25.2. Hồ sơ "Phiếu nhập kho trang phục"

**Các chặng:** Đang lập phiếu · Đã ký, đã cộng tồn.

**Chặng kết thúc:** Đã ký, đã cộng tồn.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập phiếu nhập kho trang phục] → *Đang lập phiếu* → [Ký xác nhận phiếu nhập, cộng tồn] → *Đã ký, đã cộng tồn* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập phiếu nhập kho trang phục | Nhân viên quân khí kiêm thủ kho | (mở hồ sơ) | Đang lập phiếu | Bắt buộc nhập: ngày nhập kho, nguồn nhập: tỉnh cấp hay địa phương mua (TT04 Đ.5.5.b tiếp nhận từ… |
| 2 | Thêm dòng vào phiếu nhập | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | giữ chặng | Làm lặp được |
| 3 | Đính ảnh biên bản giao nhận | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | giữ chặng | Bắt buộc nhập: ảnh biên bản giao nhận đính kèm |
| 4 | Ghi nhận thiếu (biên bản) | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | giữ chặng | Bắt buộc nhập: ghi nhận phần hàng nhận thiếu so với chứng từ giao (mất, hỏng khi vận…, bản quét biên bản nhận thiếu đã ký (lưu qua FileStore ở tầng route); Làm lặp được |
| 5 | Ký xác nhận phiếu nhập, cộng tồn | Chỉ huy trưởng Ban CHQS cấp xã | Đang lập phiếu | Đã ký, đã cộng tồn |  |

**Kết quả:** hồ sơ "Phiếu nhập kho trang phục" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-26. Cấp phát xuống cấp dưới

**Mã yêu cầu:** YC-MCT1-037.

**Mục đích.** Lập đợt cấp phát xuống cấp dưới, ký lệnh cấp, giao, xử lý thiếu hụt, đóng đợt.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 37).

**Hồ sơ quy trình quản lý:** *Đợt cấp phát xuống dưới* (6 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 5 | Lập đợt cấp phát; Thêm dòng cấp cho xã; Giao hàng; Xử lý phần nhận thiếu |
| Chỉ huy Bộ CHQS cấp tỉnh | 1 | Ký lệnh cấp phát |

#### QT-MCT1-26.1. Hồ sơ "Đợt cấp phát xuống dưới"

**Các chặng:** Đang lập · Đã ký lệnh cấp · Đã giao · Đã đóng đợt.

**Chặng kết thúc:** Đã đóng đợt.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập đợt cấp phát] → *Đang lập* → [Ký lệnh cấp phát] → *Đã ký lệnh cấp* → [Giao hàng] → *Đã giao* → [Đóng đợt] → *Đã đóng đợt* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập đợt cấp phát | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đang lập | Bắt buộc nhập: loại hàng cấp: quân trang (sao mũ, mẫu) / vũ khí, CCHT theo quyết…, căn cứ đợt: kế hoạch năm / quyết định trang bị / đề nghị của cấp dưới |
| 2 | Thêm dòng cấp cho xã | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang lập | giữ chặng | Làm lặp được |
| 3 | Ký lệnh cấp phát | Chỉ huy Bộ CHQS cấp tỉnh | Đang lập | Đã ký lệnh cấp |  |
| 4 | Giao hàng | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã ký lệnh cấp | Đã giao | Bắt buộc nhập: ngày giao hàng, số vận đơn / công văn kèm hàng |
| 5 | Xử lý phần nhận thiếu | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã giao | giữ chặng | Bắt buộc nhập: cách tỉnh xử lý phần xã nhận thiếu: cấp bù bằng đợt khác / chuyển sự…; Làm lặp được |
| 6 | Đóng đợt | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã giao | Đã đóng đợt |  |

**Kết quả:** hồ sơ "Đợt cấp phát xuống dưới" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-27. Cấp phát, thu hồi cho người, cho đợt

**Mã yêu cầu:** YC-MCT1-038.

**Mục đích.** Cấp phát, thu hồi trang bị cho đợt huấn luyện, nhiệm vụ; cấp, đổi, thu hồi trang phục cá nhân; phiếu xuất kho trang phục.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 12, 24); Nghị định số 72/2020/NĐ-CP (Điều 6); Thông tư số 04/2015/TT-BQP (Điều 5); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19).

**Hồ sơ quy trình quản lý:** *Trang phục cá nhân* (3 bước); *Phiếu cấp phát huấn luyện* (14 bước); *Phiếu xuất kho trang phục* (2 bước); *Trang phục, sao mũ, phù hiệu* (4 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Nhân viên quân khí kiêm thủ kho | 15 | Cấp trang phục cho chiến sĩ; Cấp đổi trang phục hết niên hạn; Thu hồi trang phục cá nhân; Lập phiếu cấp phát huấn luyện |
| Chỉ huy trưởng Ban CHQS cấp xã | 3 | Chỉ huy trưởng tự duyệt; Cấp phát trang phục, sao mũ, phù hiệu; Không ký, trả lại vì dự trù không đúng |
| Nhân viên văn thư cấp xã | 1 | Gửi Bộ CHQS tỉnh |
| Chỉ huy Bộ CHQS cấp tỉnh | 3 | Duyệt phiếu cấp phát; Không duyệt, trả về sửa phiếu; Ghi người ký nhận vũ khí đã thôi phục vụ |
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 1 | Trình ký văn bản trả phiếu cấp phát về |

#### QT-MCT1-27.1. Hồ sơ "Trang phục cá nhân"

**Các chặng:** Đã cấp · Đã cấp đổi · Đã thu hồi.

**Chặng kết thúc:** Đã cấp đổi · Đã thu hồi.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Cấp trang phục cho chiến sĩ] → *Đã cấp* → [Cấp đổi trang phục hết niên hạn] → *Đã cấp đổi* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Cấp trang phục cho chiến sĩ | Nhân viên quân khí kiêm thủ kho | (mở hồ sơ) | Đã cấp | Bắt buộc nhập: chiến sĩ, mặt hàng CỤ THỂ theo định mức NĐ72 (vd 'Quần áo chiến sĩ', 'Giày da…, ngày cấp |
| 2 | Cấp đổi trang phục hết niên hạn | Nhân viên quân khí kiêm thủ kho | Đã cấp | Đã cấp đổi | Bắt buộc nhập: ngày cấp |
| 3 | Thu hồi trang phục cá nhân | Nhân viên quân khí kiêm thủ kho | Đã cấp | Đã thu hồi | Bắt buộc nhập: ngày thu hồi, lý do thu hồi |

**Kết quả:** hồ sơ "Trang phục cá nhân" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-27.2. Hồ sơ "Phiếu cấp phát huấn luyện"

**Các chặng:** Đang lập phiếu · Đã hoàn tất phiếu · Chờ tỉnh duyệt · Đã duyệt · Đã quyết toán.

**Chặng kết thúc:** Đã quyết toán.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập phiếu cấp phát huấn luyện] → *Đang lập phiếu* → [Hoàn tất phiếu] → *Đã hoàn tất phiếu* → [Chỉ huy trưởng tự duyệt] → *Đã duyệt* → [Đóng đợt, cập nhật sổ] → *Đã quyết toán* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập phiếu cấp phát huấn luyện | Nhân viên quân khí kiêm thủ kho | (mở hồ sơ) | Đang lập phiếu | Bắt buộc nhập: tên phiếu cấp phát huấn luyện, nhiệm vụ được giao |
| 2 | Thêm dòng trang bị | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | giữ chặng | Làm lặp được |
| 3 | Bỏ dòng trang bị | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | giữ chặng | Làm lặp được |
| 4 | Hoàn tất phiếu | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | Đã hoàn tất phiếu |  |
| 5 | Chỉ huy trưởng tự duyệt | Chỉ huy trưởng Ban CHQS cấp xã | Đã hoàn tất phiếu | Đã duyệt |  |
| 6 | Trình ký tờ trình phân bổ trang bị huấn luyện | Nhân viên quân khí kiêm thủ kho | Đã hoàn tất phiếu | giữ chặng |  |
| 7 | Gửi Bộ CHQS tỉnh | Nhân viên văn thư cấp xã | Đã hoàn tất phiếu | Chờ tỉnh duyệt |  |
| 8 | Duyệt phiếu cấp phát | Chỉ huy Bộ CHQS cấp tỉnh | Chờ tỉnh duyệt | Đã duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 9 | Ghi đã xuất cấp | Nhân viên quân khí kiêm thủ kho | Đã duyệt | giữ chặng |  |
| 10 | Trình ký văn bản trả phiếu cấp phát về | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ tỉnh duyệt | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: vì sao trả về |
| 11 | Không duyệt, trả về sửa phiếu | Chỉ huy Bộ CHQS cấp tỉnh | Chờ tỉnh duyệt | Đang lập phiếu |  |
| 12 | Ghi quyết toán dòng trang bị | Nhân viên quân khí kiêm thủ kho | Đã duyệt | giữ chặng | Làm lặp được |
| 13 | Ghi người ký nhận vũ khí đã thôi phục vụ | Chỉ huy Bộ CHQS cấp tỉnh | Đã duyệt | giữ chặng | Làm lặp được |
| 14 | Đóng đợt, cập nhật sổ | Nhân viên quân khí kiêm thủ kho | Đã duyệt | Đã quyết toán |  |

**Kết quả:** hồ sơ "Phiếu cấp phát huấn luyện" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-27.3. Hồ sơ "Phiếu xuất kho trang phục"

**Các chặng:** Đang lập phiếu · Đã chốt chứng từ.

**Chặng kết thúc:** Đã chốt chứng từ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập phiếu xuất kho theo lệnh cấp phát] → *Đang lập phiếu* → [Ký xuất kho, chốt chứng từ] → *Đã chốt chứng từ* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập phiếu xuất kho theo lệnh cấp phát | Nhân viên quân khí kiêm thủ kho | (mở hồ sơ) | Đang lập phiếu | Bắt buộc nhập: ngày xuất kho |
| 2 | Ký xuất kho, chốt chứng từ | Nhân viên quân khí kiêm thủ kho | Đang lập phiếu | Đã chốt chứng từ |  |

**Kết quả:** hồ sơ "Phiếu xuất kho trang phục" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-27.4. Hồ sơ "Trang phục, sao mũ, phù hiệu"

**Các chặng:** Đã dự trù · Đã ký cấp phát · Đã huỷ.

**Chặng kết thúc:** Đã ký cấp phát · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập nhu cầu, dự trù trang phục] → *Đã dự trù* → [Cấp phát trang phục, sao mũ, phù hiệu] → *Đã ký cấp phát* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập nhu cầu, dự trù trang phục | Nhân viên quân khí kiêm thủ kho | (mở hồ sơ) | Đã dự trù | Bắt buộc nhập: loại lớn của đợt, đối tượng cấp, số suất (người) của đợt, đơn vị, ngày lập dự trù |
| 2 | Cấp phát trang phục, sao mũ, phù hiệu | Chỉ huy trưởng Ban CHQS cấp xã | Đã dự trù | Đã ký cấp phát | Bắt buộc nhập: ngày cấp phát |
| 3 | Huỷ bản dự trù lập sai | Nhân viên quân khí kiêm thủ kho | Đã dự trù | Đã huỷ |  |
| 4 | Không ký, trả lại vì dự trù không đúng | Chỉ huy trưởng Ban CHQS cấp xã | Đã dự trù | Đã huỷ | Bắt buộc nhập: lý do Chỉ huy trưởng KHÔNG KÝ, trả lại bản dự trù sai |

**Kết quả:** hồ sơ "Trang phục, sao mũ, phù hiệu" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-28. Theo dõi tình trạng, bảo dưỡng, sửa chữa trang bị

**Mã yêu cầu:** YC-MCT1-039.

**Mục đích.** Giữ sổ từng trang bị, phương tiện; theo dõi tình trạng sẵn sàng, huy động, bảo dưỡng, sửa chữa, sự cố, chờ loại biên.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Luật số 42/2024/QH15 (Điều 3); Luật số 48/2019/QH14 (Điều 22, 25); Thông tư số 243/2011/TT-BQP; Nghị quyết số 66.12/2026 (Điều 4); Nghị định số 30/2020/NĐ-CP (Điều 13); Nghị định số 02/2020/NĐ-CP (Điều 20); Thông tư số 32/2026/TT-BQP (Điều 6, 38).

**Hồ sơ quy trình quản lý:** *Trang bị, phương tiện* (23 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 3 | Trang cấp, đăng ký số hiệu vũ khí; Đăng ký, lập sổ số hiệu vũ khí; Vào sổ từ phiếu nhập (chờ ký) |
| Nhân viên quân khí kiêm thủ kho | 10 | Lập phiếu đưa đi bảo dưỡng, sửa chữa; Nhận về từ bảo dưỡng; Khai báo mất, hư hỏng; Trình ký văn bản báo tỉnh việc mất vũ khí, đạn, vật liệu nổ |
| Chỉ huy trưởng Ban CHQS cấp xã | 10 | Duyệt đưa đi bảo dưỡng, sửa chữa; Không duyệt, trả về kho; Xác minh có sự cố — do lỗi cá nhân; Xác minh có sự cố — bất khả kháng |

#### QT-MCT1-28.1. Hồ sơ "Trang bị, phương tiện"

**Các chặng:** Chờ ký xác nhận · Khả dụng · Đang huy động · Giữ cho huấn luyện · Chờ duyệt bảo dưỡng · Đang bảo dưỡng, sửa chữa · Đang khóa (sự cố) · Chờ loại biên · Đã thanh lý, loại biên.

**Chặng kết thúc:** Đã thanh lý, loại biên.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Trang cấp, đăng ký số hiệu vũ khí] → *Khả dụng* → [Loại khỏi sổ theo đợt thanh lý] → *Đã thanh lý, loại biên* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Trang cấp, đăng ký số hiệu vũ khí | Trợ lý Quân lực | (mở hồ sơ) | Khả dụng | Bắt buộc nhập: tên trang bị, phương tiện, xuồng cứu sinh, phao, cưa máy, máy phát, cứu thương, thông tin,…, số lượng, văn bản đến (chọn từ sổ văn bản đến), số quyết định trang cấp của cấp có thẩm quyền, cấp trang cấp (vd Bộ CHQS tỉnh) |
| 2 | Lập phiếu đưa đi bảo dưỡng, sửa chữa | Nhân viên quân khí kiêm thủ kho | Khả dụng | Chờ duyệt bảo dưỡng |  |
| 3 | Duyệt đưa đi bảo dưỡng, sửa chữa | Chỉ huy trưởng Ban CHQS cấp xã | Chờ duyệt bảo dưỡng | Đang bảo dưỡng, sửa chữa |  |
| 4 | Không duyệt, trả về kho | Chỉ huy trưởng Ban CHQS cấp xã | Chờ duyệt bảo dưỡng | Khả dụng |  |
| 5 | Nhận về từ bảo dưỡng | Nhân viên quân khí kiêm thủ kho | Đang bảo dưỡng, sửa chữa | Khả dụng | Bắt buộc nhập: tình trạng kỹ thuật |
| 6 | Đăng ký, lập sổ số hiệu vũ khí | Trợ lý Quân lực | Khả dụng | giữ chặng | Bắt buộc nhập: số đăng ký, số vào sổ quản lý số hiệu vũ khí, ngày đăng ký, vào sổ số hiệu vũ khí; Làm lặp được |
| 7 | Khai báo mất, hư hỏng | Nhân viên quân khí kiêm thủ kho | Khả dụng | Đang khóa (sự cố) | Bắt buộc nhập: số lượng |
| 8 | Trình ký văn bản báo tỉnh việc mất vũ khí, đạn, vật liệu nổ | Nhân viên quân khí kiêm thủ kho | Đang khóa (sự cố) | giữ chặng | Chặn khi đã báo Bộ CHQS tỉnh việc mất khoản này |
| 9 | Báo tỉnh việc mất vũ khí, đạn, vật liệu nổ | Nhân viên quân khí kiêm thủ kho | Đang khóa (sự cố) | giữ chặng | Chặn khi đã báo Bộ CHQS tỉnh việc mất khoản này; Bắt buộc nhập: ngày báo Bộ CHQS tỉnh việc mất vũ khí, đạn dược, vật liệu nổ |
| 10 | Đề nghị xử lý kỷ luật người làm mất, hỏng | Nhân viên quân khí kiêm thủ kho | Đang khóa (sự cố), Chờ loại biên, Đã thanh lý, loại biên | giữ chặng |  |
| 11 | Xác minh có sự cố — do lỗi cá nhân | Chỉ huy trưởng Ban CHQS cấp xã | Đang khóa (sự cố) | Chờ loại biên |  |
| 12 | Xác minh có sự cố — bất khả kháng | Chỉ huy trưởng Ban CHQS cấp xã | Đang khóa (sự cố) | Chờ loại biên |  |
| 13 | Xác minh nhầm, trả về khả dụng | Chỉ huy trưởng Ban CHQS cấp xã | Đang khóa (sự cố) | Khả dụng |  |
| 14 | Đăng ký bổ sung khoản thừa từ kiểm kê | Nhân viên quân khí kiêm thủ kho | (mở hồ sơ) | Khả dụng | Bắt buộc nhập: tên trang bị, phương tiện, xuồng cứu sinh, phao, cưa máy, máy phát, cứu thương, thông tin,…, số lượng |
| 15 | Vào sổ từ phiếu nhập (chờ ký) | Trợ lý Quân lực | (mở hồ sơ) | Chờ ký xác nhận | Bắt buộc nhập: tên trang bị, phương tiện, xuồng cứu sinh, phao, cưa máy, máy phát, cứu thương, thông tin,…, số lượng |
| 16 | Ký xác nhận vào lực lượng (từ phiếu nhập) | Chỉ huy trưởng Ban CHQS cấp xã | Chờ ký xác nhận | Khả dụng |  |
| 17 | Huy động vào vụ việc | Chỉ huy trưởng Ban CHQS cấp xã | Khả dụng | Đang huy động |  |
| 18 | Trả về kho sau vụ việc | Chỉ huy trưởng Ban CHQS cấp xã | Đang huy động | Khả dụng |  |
| 19 | Giữ chỗ cho đợt huấn luyện | Nhân viên quân khí kiêm thủ kho | Khả dụng | Giữ cho huấn luyện |  |
| 20 | Loại khỏi sổ theo đợt thanh lý | Chỉ huy trưởng Ban CHQS cấp xã | Khả dụng, Chờ loại biên | Đã thanh lý, loại biên |  |
| 21 | Khóa khẩu mất khi huấn luyện | Nhân viên quân khí kiêm thủ kho | Giữ cho huấn luyện | Đang khóa (sự cố) |  |
| 22 | Nhận về sau huấn luyện | Nhân viên quân khí kiêm thủ kho | Giữ cho huấn luyện | Khả dụng |  |
| 23 | Giao trang bị về đơn vị nhận theo quyết định giải thể | Chỉ huy trưởng Ban CHQS cấp xã | Khả dụng, Đang huy động, Giữ cho huấn luyện, Đang khóa (sự cố), Đang bảo dưỡng, sửa chữa, Chờ duyệt bảo dưỡng, Chờ loại biên | giữ chặng | Làm lặp được |

**Kết quả:** hồ sơ "Trang bị, phương tiện" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-29. Sự cố mất, hỏng, bồi thường

**Mã yêu cầu:** YC-MCT1-040.

**Mục đích.** Báo sự cố mất, hỏng trang phục, trang bị; quyết định cấp lại hoặc bồi thường.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Thông tư số 04/2015/TT-BQP (Điều 5).

**Hồ sơ quy trình quản lý:** *Sự cố trang phục* (6 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 3 | Báo mất, hỏng trang phục; Ghi đã nộp tiền bồi thường; Đề nghị xử lý kỷ luật người làm mất, hỏng trang phục |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Chính đáng — cho cấp lại; Không chính đáng — phải bồi thường |
| Nhân viên quân khí kiêm thủ kho | 1 | Xác nhận đã cấp lại |

#### QT-MCT1-29.1. Hồ sơ "Sự cố trang phục"

**Các chặng:** Đã báo, chờ quyết định · Chờ cấp lại · Đã cấp lại · Phải bồi thường.

**Chặng kết thúc:** Đã cấp lại · Phải bồi thường.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Báo mất, hỏng trang phục] → *Đã báo, chờ quyết định* → [Chính đáng — cho cấp lại] → *Chờ cấp lại* → [Xác nhận đã cấp lại] → *Đã cấp lại* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Báo mất, hỏng trang phục | Trợ lý Quân lực | (mở hồ sơ) | Đã báo, chờ quyết định | Bắt buộc nhập: vô ý làm mất hoặc làm hư hỏng, ngày chiến sĩ báo, lý do, hoàn cảnh mất/hỏng |
| 2 | Chính đáng — cho cấp lại | Chỉ huy trưởng Ban CHQS cấp xã | Đã báo, chờ quyết định | Chờ cấp lại | Bắt buộc nhập: ngày Chỉ huy trưởng quyết định |
| 3 | Xác nhận đã cấp lại | Nhân viên quân khí kiêm thủ kho | Chờ cấp lại | Đã cấp lại | Bắt buộc nhập: phiếu ký nhận bộ cấp lại (ảnh/bản quét có chữ ký) |
| 4 | Không chính đáng — phải bồi thường | Chỉ huy trưởng Ban CHQS cấp xã | Đã báo, chờ quyết định | Phải bồi thường | Bắt buộc nhập: ngày Chỉ huy trưởng quyết định, kết luận của Chỉ huy trưởng (chính đáng/không, lý do), số tiền phải bồi thường (đồng) |
| 5 | Ghi đã nộp tiền bồi thường | Trợ lý Quân lực | Phải bồi thường | Phải bồi thường | Chặn khi chưa có số tiền phải bồi thường — Chỉ huy trưởng chưa ghi số phải đền; Bắt buộc nhập: ngày người có lỗi đã nộp tiền bồi thường, số biên lai, chứng từ nộp tiền bồi thường |
| 6 | Đề nghị xử lý kỷ luật người làm mất, hỏng trang phục | Trợ lý Quân lực | Đã báo, chờ quyết định, Phải bồi thường, Chờ cấp lại, Đã cấp lại | giữ chặng |  |

**Kết quả:** hồ sơ "Sự cố trang phục" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-30. Kiểm kê

**Mã yêu cầu:** YC-MCT1-041.

**Mục đích.** Tổ chức đợt kiểm kê, ghi kết quả đếm từng dòng, xử lý chênh lệch, trình duyệt.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19).

**Hồ sơ quy trình quản lý:** *Dòng đếm kiểm kê* (3 bước); *Đợt kiểm kê* (6 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Nhân viên quân khí kiêm thủ kho | 4 | Ghi kết quả đếm một khoản; Sửa kết quả đếm; Ghi nhận đã xử lý chênh lệch; Trình ký tờ trình kết quả kiểm kê |
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Mở đợt kiểm kê |
| Nhân viên văn thư cấp xã | 1 | Gửi Bộ CHQS tỉnh |
| Chỉ huy Bộ CHQS cấp tỉnh | 2 | Duyệt kết quả kiểm kê; Không duyệt, trả về kiểm kê lại |
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 1 | Trình ký văn bản trả về kết quả kiểm kê |

#### QT-MCT1-30.1. Hồ sơ "Dòng đếm kiểm kê"

**Các chặng:** Đã ghi kết quả đếm · Đã xử lý chênh lệch.

**Chặng kết thúc:** Đã xử lý chênh lệch.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi kết quả đếm một khoản] → *Đã ghi kết quả đếm* → [Ghi nhận đã xử lý chênh lệch] → *Đã xử lý chênh lệch* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi kết quả đếm một khoản | Nhân viên quân khí kiêm thủ kho | (mở hồ sơ) | Đã ghi kết quả đếm | Bắt buộc nhập: nhóm trang bị của khoản đếm, số thực đếm |
| 2 | Sửa kết quả đếm | Nhân viên quân khí kiêm thủ kho | Đã ghi kết quả đếm | giữ chặng |  |
| 3 | Ghi nhận đã xử lý chênh lệch | Nhân viên quân khí kiêm thủ kho | Đã ghi kết quả đếm | Đã xử lý chênh lệch |  |

**Kết quả:** hồ sơ "Dòng đếm kiểm kê" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-30.2. Hồ sơ "Đợt kiểm kê"

**Các chặng:** Đang kiểm kê · Chờ tỉnh duyệt · Đã duyệt.

**Chặng kết thúc:** Đã duyệt.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở đợt kiểm kê] → *Đang kiểm kê* → [Gửi Bộ CHQS tỉnh] → *Chờ tỉnh duyệt* → [Duyệt kết quả kiểm kê] → *Đã duyệt* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở đợt kiểm kê | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đang kiểm kê | Bắt buộc nhập: tên đợt kiểm kê, mốc kiểm kê (vd 00 giờ 01/01 hằng năm), đơn vị, nhiệm vụ được giao |
| 2 | Trình ký tờ trình kết quả kiểm kê | Nhân viên quân khí kiêm thủ kho | Đang kiểm kê | giữ chặng |  |
| 3 | Gửi Bộ CHQS tỉnh | Nhân viên văn thư cấp xã | Đang kiểm kê | Chờ tỉnh duyệt |  |
| 4 | Duyệt kết quả kiểm kê | Chỉ huy Bộ CHQS cấp tỉnh | Chờ tỉnh duyệt | Đã duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: cơ quan tỉnh duyệt kết quả |
| 5 | Trình ký văn bản trả về kết quả kiểm kê | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ tỉnh duyệt | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: vì sao trả về |
| 6 | Không duyệt, trả về kiểm kê lại | Chỉ huy Bộ CHQS cấp tỉnh | Chờ tỉnh duyệt | Đang kiểm kê |  |

**Kết quả:** hồ sơ "Đợt kiểm kê" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-31. Thu hồi, thanh lý, loại biên

**Mã yêu cầu:** YC-MCT1-042.

**Mục đích.** Lập danh mục trang bị thu hồi, thanh lý; trình cấp trên; nhận quyết định; loại biên khỏi sổ.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19); Thông tư số 32/2026/TT-BQP; Nghị định số 186/2025/NĐ-CP; Thông tư số 32/2026.

**Hồ sơ quy trình quản lý:** *Đợt thu hồi, thanh lý* (7 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Lập đợt thu hồi, thanh lý; Loại khỏi trang bị cả đợt |
| Nhân viên quân khí kiêm thủ kho | 3 | Thêm khoản vào đợt; Trình ký tờ trình thanh, xử lý; Nhận quyết định thanh lý, đính kèm ảnh |
| Nhân viên văn thư cấp xã | 1 | Gửi đề nghị thanh lý lên tỉnh |
| Chỉ huy Bộ CHQS cấp tỉnh | 1 | Chuyển đề nghị thanh lý lên cấp có thẩm quyền |

#### QT-MCT1-31.1. Hồ sơ "Đợt thu hồi, thanh lý"

**Các chặng:** Đang lập danh mục · Đã gửi tỉnh · Tỉnh đã chuyển lên · Đã có quyết định thanh lý · Đã loại biên.

**Chặng kết thúc:** Đã loại biên.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập đợt thu hồi, thanh lý] → *Đang lập danh mục* → [Gửi đề nghị thanh lý lên tỉnh] → *Đã gửi tỉnh* → [Nhận quyết định thanh lý, đính kèm ảnh] → *Đã có quyết định thanh lý* → [Loại khỏi trang bị cả đợt] → *Đã loại biên* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập đợt thu hồi, thanh lý | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đang lập danh mục | Bắt buộc nhập: tên đợt (vd Danh mục thu hồi đợt 2026-03), nhiệm vụ được giao |
| 2 | Thêm khoản vào đợt | Nhân viên quân khí kiêm thủ kho | Đang lập danh mục | giữ chặng | Bắt buộc nhập: trang bị; Làm lặp được |
| 3 | Trình ký tờ trình thanh, xử lý | Nhân viên quân khí kiêm thủ kho | Đang lập danh mục | giữ chặng |  |
| 4 | Gửi đề nghị thanh lý lên tỉnh | Nhân viên văn thư cấp xã | Đang lập danh mục | Đã gửi tỉnh |  |
| 5 | Chuyển đề nghị thanh lý lên cấp có thẩm quyền | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi tỉnh | Tỉnh đã chuyển lên | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 6 | Nhận quyết định thanh lý, đính kèm ảnh | Nhân viên quân khí kiêm thủ kho | Đã gửi tỉnh, Tỉnh đã chuyển lên | Đã có quyết định thanh lý | Chặn khi Đợt chưa ghi loại tài sản — chưa xét được ai có thẩm quyền quyết thanh lý; Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng, Tư lệnh quân khu, Chỉ huy trưởng Bộ CHQS cấp tỉnh, Chủ tịch UBND cấp tỉnh, Đơn vị quản lý tài sản; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 7 | Loại khỏi trang bị cả đợt | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định thanh lý | Đã loại biên | Chặn khi Chưa có quyết định thanh lý của cấp có thẩm quyền; Bắt buộc nhập: ngày quyết định thanh lý, loại biên |

**Kết quả:** hồ sơ "Đợt thu hồi, thanh lý" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-32. Báo cáo định kỳ

**Mã yêu cầu:** YC-MCT1-043.

**Mục đích.** Hệ thống tự tạo báo cáo theo lịch; lập, duyệt, gửi; cấp trên tiếp nhận, góp ý hoặc trả lại; tổng hợp số liệu cấp dưới; nhắc cấp dưới chưa nộp. Dùng chung cho ba mảng.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: báo cáo theo mẫu quy định.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 168/2018/NĐ-CP (Điều 15); Nghị định số 220/2025/NĐ-CP (Điều 1); Nghị định số 09/2019/NĐ-CP (Điều 8, 17); Nghị định số 30/2020/NĐ-CP (Điều 13).

**Hồ sơ quy trình quản lý:** *Báo cáo định kỳ, đột xuất* (13 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 9 | Lập báo cáo định kỳ; Ghi chỉ tiêu báo cáo; Tổng hợp báo cáo cấp dưới; Nhắc đơn vị chưa nộp |
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 4 | Tiếp nhận báo cáo; Góp ý báo cáo; Trình ký văn bản trả lại báo cáo; Trả lại đề nghị điều chỉnh |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-32.1. Hồ sơ "Báo cáo định kỳ, đột xuất"

**Các chặng:** Dự thảo · Đã gửi · Cấp trên trả lại · Cấp trên đã tiếp nhận.

**Chặng kết thúc:** Cấp trên đã tiếp nhận.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập báo cáo định kỳ] → *Dự thảo* → [Gửi báo cáo] → *Đã gửi* → [Tiếp nhận báo cáo] → *Cấp trên đã tiếp nhận* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập báo cáo định kỳ | Trợ lý Tác huấn | (mở hồ sơ) | Dự thảo | Bắt buộc nhập: khoá kỳ báo cáo, kỳ báo cáo định kỳ, ngày bắt đầu kỳ số liệu, ngày kết thúc kỳ số liệu |
| 2 | Ghi chỉ tiêu báo cáo | Trợ lý Tác huấn | Dự thảo, Cấp trên trả lại | giữ chặng |  |
| 3 | Tổng hợp báo cáo cấp dưới | Trợ lý Tác huấn | Dự thảo | giữ chặng | Làm lặp được |
| 4 | Nhắc đơn vị chưa nộp | Trợ lý Tác huấn | Dự thảo | giữ chặng | Làm lặp được |
| 5 | Đánh dấu báo cáo quá hạn nộp | Trợ lý Tác huấn | Dự thảo | giữ chặng | Chặn khi báo cáo không có hạn nộp nào đang chạy; Chặn khi báo cáo đã gửi — không còn hạn nộp nào chạy; Chặn khi báo cáo đã được ghi quá hạn nộp |
| 6 | Trình ký văn bản báo cáo định kỳ | Trợ lý Tác huấn | Dự thảo, Cấp trên trả lại | giữ chặng |  |
| 7 | Gửi báo cáo | Trợ lý Tác huấn | Dự thảo | Đã gửi |  |
| 8 | Bổ sung phụ lục, ghi chú | Trợ lý Tác huấn | Đã gửi | giữ chặng | Bắt buộc nhập: phụ lục, ghi chú bổ sung sau khi đã gửi |
| 9 | Tiếp nhận báo cáo | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi | Cấp trên đã tiếp nhận | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 10 | Góp ý báo cáo | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: ý kiến góp ý gần nhất của cấp trên; Làm lặp được |
| 11 | Trình ký văn bản trả lại báo cáo | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: cấp trên trả lại vì sao, hạn nộp lại do cấp trên ghi khi trả lại |
| 12 | Trả lại đề nghị điều chỉnh | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi | Cấp trên trả lại |  |
| 13 | Gửi lại báo cáo | Trợ lý Tác huấn | Cấp trên trả lại | Đã gửi |  |

**Kết quả:** hồ sơ "Báo cáo định kỳ, đột xuất" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT1-33. Báo cáo đột xuất

**Mã yêu cầu:** YC-MCT1-044.

**Mục đích.** Cấp trên gửi yêu cầu báo cáo; cấp dưới lập, gửi báo cáo đột xuất; cấp trên tiếp nhận hoặc trả lại. Dùng chung cho ba mảng.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 1, chức năng riêng: báo cáo theo mẫu quy định.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 168/2018/NĐ-CP (Điều 15); Nghị định số 30/2020/NĐ-CP (Điều 13, 18); Nghị định số 09/2019/NĐ-CP (Điều 8).

**Hồ sơ quy trình quản lý:** *Báo cáo đột xuất* (9 bước); *Yêu cầu báo cáo cấp trên* (3 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 5 | Lập báo cáo đột xuất; Soạn nội dung báo cáo; Trình ký văn bản báo cáo đột xuất; Gửi báo cáo đột xuất |
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 4 | Tiếp nhận báo cáo đột xuất; Góp ý báo cáo đột xuất; Trình ký văn bản trả lại báo cáo đột xuất; Trả lại báo cáo đột xuất |
| Chính trị viên Ban CHQS cấp xã | 3 | Cập nhật trạng thái theo dõi — đã phản hồi; Gắn văn bản báo cáo đã lập; Từ chối cập nhật trạng thái — chưa phản hồi |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT1-33.1. Hồ sơ "Báo cáo đột xuất"

**Các chặng:** Dự thảo · Đã gửi · Cấp trên trả lại · Cấp trên đã tiếp nhận.

**Chặng kết thúc:** Cấp trên đã tiếp nhận.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập báo cáo đột xuất] → *Dự thảo* → [Gửi báo cáo đột xuất] → *Đã gửi* → [Tiếp nhận báo cáo đột xuất] → *Cấp trên đã tiếp nhận* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập báo cáo đột xuất | Trợ lý Tác huấn | (mở hồ sơ) | Dự thảo | Bắt buộc nhập: báo cáo về việc gì, theo yêu cầu nào |
| 2 | Soạn nội dung báo cáo | Trợ lý Tác huấn | Dự thảo, Cấp trên trả lại | giữ chặng | Bắt buộc nhập: nội dung báo cáo; Làm lặp được |
| 3 | Trình ký văn bản báo cáo đột xuất | Trợ lý Tác huấn | Dự thảo, Cấp trên trả lại | giữ chặng | Chặn khi dự thảo chưa có nội dung — chưa trình ký được |
| 4 | Gửi báo cáo đột xuất | Trợ lý Tác huấn | Dự thảo, Cấp trên trả lại | Đã gửi |  |
| 5 | Đánh dấu báo cáo đột xuất quá hạn trả | Trợ lý Tác huấn | Dự thảo | giữ chặng | Chặn khi báo cáo không có hạn trả nào đang chạy; Chặn khi báo cáo đã gửi — không còn hạn trả nào chạy; Chặn khi báo cáo đã được ghi quá hạn trả |
| 6 | Tiếp nhận báo cáo đột xuất | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi | Cấp trên đã tiếp nhận | Người làm thuộc đơn vị nhận |
| 7 | Góp ý báo cáo đột xuất | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi | giữ chặng | Người làm thuộc đơn vị nhận; Bắt buộc nhập: ý kiến gần nhất của cấp trên; Làm lặp được |
| 8 | Trình ký văn bản trả lại báo cáo đột xuất | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi | giữ chặng | Người làm thuộc đơn vị nhận; Bắt buộc nhập: ý kiến gần nhất của cấp trên |
| 9 | Trả lại báo cáo đột xuất | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi | Cấp trên trả lại |  |

**Kết quả:** hồ sơ "Báo cáo đột xuất" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT1-33.2. Hồ sơ "Yêu cầu báo cáo cấp trên"

**Các chặng:** Đã gửi · Đã phản hồi.

**Chặng kết thúc:** Đã phản hồi.

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Cập nhật trạng thái theo dõi — đã phản hồi | Chính trị viên Ban CHQS cấp xã | Đã gửi | Đã phản hồi |  |
| 2 | Gắn văn bản báo cáo đã lập | Chính trị viên Ban CHQS cấp xã | Đã gửi, Đã phản hồi | giữ chặng |  |
| 3 | Từ chối cập nhật trạng thái — chưa phản hồi | Chính trị viên Ban CHQS cấp xã | Đã gửi | giữ chặng |  |

**Kết quả:** hồ sơ "Yêu cầu báo cáo cấp trên" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### 3.4. Quy tắc nghiệp vụ chung

| Mã | Quy tắc |
|---|---|
| QT1-01 | Hồ sơ chỉ chuyển chặng qua bước được phép ở chặng hiện tại; bước không được phép không hiện cho người dùng. |
| QT1-02 | Người làm phải giữ vai của bước và thuộc đơn vị quản lý hồ sơ, trừ bước dành cho cấp trên, cấp quyết định hoặc đơn vị nhận. |
| QT1-03 | Cấp trên trực tiếp thao tác trên hồ sơ của cấp dưới chỉ ở các bước dành cho cấp trên; các cấp trên nữa chỉ xem. |
| QT1-04 | Việc do người không có tài khoản quyết định (Chủ tịch UBND, HĐND, cấp uỷ, cấp có thẩm quyền ngoài hệ thống) được ghi bằng văn bản ký ngoài hệ thống: số, ngày, người ký, trích yếu, căn cứ và bản chụp. |
| QT1-05 | Văn bản đi có số do văn thư cấp khi phát hành; dự thảo không mang số. |
| QT1-06 | Bước làm một lần (khoá ngày công, lập đề nghị trợ cấp, ghi vào hồ sơ người) không làm lại được trên cùng hồ sơ. |
| QT1-07 | Huỷ, trả lại, từ chối phải ghi lý do. Không xoá hồ sơ đã phát sinh nghiệp vụ. |
| QT1-08 | Số liệu báo cáo lấy từ dữ liệu đã có trên hệ thống, theo kỳ; hết kỳ thì khoá; mở lại phải được cấp có thẩm quyền duyệt và ghi nhật ký (Phụ lục 01, mục II.1.1 điểm 11.c). |
| QT1-09 | Mọi thao tác thêm, sửa, chuyển chặng và mọi lần xem dữ liệu nhạy cảm được ghi nhật ký. |
| QT1-10 | Hồ sơ lưu kèm phiên bản quy trình, quy tắc đang áp dụng tại thời điểm xử lý. |

Quy tắc riêng của từng bước nằm ở cột "Điều kiện, dữ liệu bắt buộc" của bảng bước mục 3.3.

## 4. Ca sử dụng

Mỗi loại hồ sơ có một ca sử dụng. Tiêu chí chấp nhận viết theo dạng "Cho … khi … thì …" và dùng để kiểm thử nghiệm thu. Cộng: 64 ca sử dụng.

### UC-MCT1-001. Xử lý hồ sơ "Sổ nghĩa vụ"

- **Quy trình:** QT-MCT1-01 — Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ (yêu cầu YC-MCT1-012).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Sổ nghĩa vụ".
- **Luồng chính:**
    1. Cập nhật sổ theo dữ liệu dân cư (Trợ lý Quân lực) → Trong sổ
    2. Cho tạm hoãn thực hiện nghĩa vụ (Chỉ huy trưởng Ban CHQS cấp xã) → Tạm hoãn
- **Luồng thay thế:** Dựng hồ sơ người từ danh sách bồi dưỡng; Vào sổ nghĩa vụ từ danh sách bồi dưỡng; Rời sổ vì quá độ tuổi — người trong danh sách bồi dưỡng; Nhận danh sách quân nhân dự bị; Kết thúc thời gian tạm hoãn; Ghi miễn; Ghi miễn đăng ký; Hết căn cứ miễn, đưa về sổ; Ghi kết quả khám tuyển chọn; Kết nạp từ kỳ tuyển chọn; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Tiếp nhận đơn xin tạm hoãn của công dân; Xác nhận quyết định miễn, tạm hoãn đã ký, đính kèm ảnh; Đối chiếu quyết định đã ký; Đánh dấu quyết định đã dùng; Ghi quyết định kéo dài độ tuổi; Ghi đơn vị dự kiến cho người đã khám.
- **Hậu điều kiện:** Hồ sơ "Sổ nghĩa vụ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Cập nhật sổ theo dữ liệu dân cư" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Sổ nghĩa vụ" ở chặng "Trong sổ" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Cập nhật sổ theo dữ liệu dân cư", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã khám sức khoẻ, Trong sổ", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Cho tạm hoãn thực hiện nghĩa vụ" thì hồ sơ sang chặng "Tạm hoãn". |
| AC-05 | Bước "Cho tạm hoãn thực hiện nghĩa vụ" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Chưa có đơn xin tạm hoãn của công dân — tiếp nhận đơn trước, kèm ảnh bản gốc». |
| AC-06 | Bước "Xác nhận quyết định miễn, tạm hoãn đã ký, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-002. Xử lý hồ sơ "Chiến sĩ dân quân tự vệ"

- **Quy trình:** QT-MCT1-01 — Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ (yêu cầu YC-MCT1-012).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Chiến sĩ dân quân tự vệ".
- **Luồng chính:**
    1. Kết nạp từ sổ nghĩa vụ (Chỉ huy trưởng Ban CHQS cấp xã) → Đang thực hiện nghĩa vụ
    2. Đưa ra khỏi danh sách dân quân tự vệ (Chỉ huy trưởng Ban CHQS cấp xã) → Đã đưa ra khỏi danh sách
    3. Ghi hết căn cứ đưa ra khỏi danh sách (Trợ lý Quân lực) → Đã hết căn cứ đưa ra
- **Luồng thay thế:** Kết nạp trong đợt mở rộng lực lượng; Cho thôi thực hiện nghĩa vụ trước thời hạn; Hoàn thành nghĩa vụ theo đợt.
- **Việc làm trong chặng (không đổi chặng):** Xác nhận quyết định đã ký, đính kèm ảnh; Chuyển sang đơn vị khác; Ghi nhận tai nạn khi làm nhiệm vụ; Cắm cờ chờ quyết định cho thôi, đưa ra khỏi danh sách; Gỡ cờ chờ quyết định cho thôi — căn cứ không còn; Ghi nhận tạm vắng; Kết thúc tạm vắng, trở lại đơn vị; Đề nghị khen thưởng; …
- **Hậu điều kiện:** Hồ sơ "Chiến sĩ dân quân tự vệ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Kết nạp từ sổ nghĩa vụ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Chiến sĩ dân quân tự vệ" ở chặng "Đang thực hiện nghĩa vụ" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Kết nạp từ sổ nghĩa vụ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang thực hiện nghĩa vụ", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Đưa ra khỏi danh sách dân quân tự vệ" thì hồ sơ sang chặng "Đã đưa ra khỏi danh sách". |
| AC-05 | Khi hồ sơ ở chặng "Đã đưa ra khỏi danh sách", Trợ lý Quân lực thực hiện "Ghi hết căn cứ đưa ra khỏi danh sách" thì hồ sơ sang chặng "Đã hết căn cứ đưa ra". |
| AC-06 | Bước "Cắm cờ chờ quyết định cho thôi, đưa ra khỏi danh sách" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Lần tham gia này đã có cờ chờ quyết định cho thôi, đưa ra khỏi danh sách». |
| AC-07 | Bước "Gỡ cờ chờ quyết định cho thôi — căn cứ không còn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Lần tham gia này không có cờ chờ quyết định cho thôi, đưa ra». |
| AC-08 | Bước "Xác nhận quyết định đã ký, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã hoàn thành nghĩa vụ, Đã thôi trước thời hạn, Đã hết căn cứ đưa ra) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-003. Xử lý hồ sơ "Đăng ký nghĩa vụ quân sự"

- **Quy trình:** QT-MCT1-01 — Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ (yêu cầu YC-MCT1-012).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đăng ký nghĩa vụ quân sự".
- **Luồng chính:**
    1. Báo danh sách công dân đến tuổi đăng ký (Chỉ huy trưởng Ban CHQS cấp xã) → Đã báo danh sách
    2. Đưa ra khỏi đăng ký nghĩa vụ quân sự (Trợ lý Quân lực) → Đã đưa ra khỏi đăng ký
- **Luồng thay thế:** Ghi quyết định gọi đăng ký; Đăng ký, cấp giấy chứng nhận; Chuyển đăng ký đi xã khác; Nhận đăng ký chuyển đến.
- **Việc làm trong chặng (không đổi chặng):** Báo cáo kết quả đăng ký.
- **Hậu điều kiện:** Hồ sơ "Đăng ký nghĩa vụ quân sự" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Báo danh sách công dân đến tuổi đăng ký" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đăng ký nghĩa vụ quân sự" ở chặng "Đã báo danh sách" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Báo danh sách công dân đến tuổi đăng ký", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã báo danh sách, Đã gọi đăng ký, Đã đăng ký, Đang chuyển đi", Trợ lý Quân lực thực hiện "Đưa ra khỏi đăng ký nghĩa vụ quân sự" thì hồ sơ sang chặng "Đã đưa ra khỏi đăng ký". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã đưa ra khỏi đăng ký) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-004. Xử lý hồ sơ "Đăng ký quân nhân dự bị"

- **Quy trình:** QT-MCT1-01 — Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ (yêu cầu YC-MCT1-012).
- **Tác nhân:** Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đăng ký quân nhân dự bị".
- **Luồng chính:**
    1. Vào sổ quân nhân dự bị từ xuất ngũ (Trợ lý Quân lực) → Đã đăng ký
    2. Đưa ra khỏi sổ quân nhân dự bị (Trợ lý Quân lực) → Đã đưa ra khỏi sổ
- **Luồng thay thế:** Đăng ký quân nhân dự bị; Nhận quân nhân dự bị chuyển đến; Đóng sổ quân nhân dự bị khi chuyển đi.
- **Việc làm trong chặng (không đổi chặng):** Ghi thời gian đã huấn luyện trước khi có hệ; Ghi người đã chết — mở việc trình Chủ tịch xã quyết định.
- **Hậu điều kiện:** Hồ sơ "Đăng ký quân nhân dự bị" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Vào sổ quân nhân dự bị từ xuất ngũ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đăng ký quân nhân dự bị" ở chặng "Đã đăng ký" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Vào sổ quân nhân dự bị từ xuất ngũ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã đăng ký", Trợ lý Quân lực thực hiện "Đưa ra khỏi sổ quân nhân dự bị" thì hồ sơ sang chặng "Đã đưa ra khỏi sổ". |
| AC-05 | Bước "Ghi người đã chết — mở việc trình Chủ tịch xã quyết định" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «dòng này đã ghi người đã chết — việc trình Chủ tịch xã quyết định đã mở». |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã đưa ra khỏi sổ) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-005. Xử lý hồ sơ "Dòng quyết định cho thôi, đưa ra khỏi danh sách"

- **Quy trình:** QT-MCT1-01 — Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ (yêu cầu YC-MCT1-012).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Dòng quyết định cho thôi, đưa ra khỏi danh sách".
- **Luồng chính:**
    1. Ghi quyết định cho thôi, đưa ra khỏi danh sách (Trợ lý Quân lực) → Đã ghi
    2. Đối chiếu quyết định cho thôi, đưa ra khỏi danh sách (Chỉ huy trưởng Ban CHQS cấp xã) → Đã đối chiếu
    3. Đánh dấu đã áp dụng (Chỉ huy trưởng Ban CHQS cấp xã) → Đã áp dụng
- **Hậu điều kiện:** Hồ sơ "Dòng quyết định cho thôi, đưa ra khỏi danh sách" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Ghi quyết định cho thôi, đưa ra khỏi danh sách" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Dòng quyết định cho thôi, đưa ra khỏi danh sách" ở chặng "Đã ghi" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi quyết định cho thôi, đưa ra khỏi danh sách", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ghi", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Đối chiếu quyết định cho thôi, đưa ra khỏi danh sách" thì hồ sơ sang chặng "Đã đối chiếu". |
| AC-05 | Khi hồ sơ ở chặng "Đã đối chiếu", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Đánh dấu đã áp dụng" thì hồ sơ sang chặng "Đã áp dụng". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã áp dụng) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-006. Xử lý hồ sơ "Dòng quyết định kéo dài"

- **Quy trình:** QT-MCT1-01 — Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ (yêu cầu YC-MCT1-012).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Dòng quyết định kéo dài".
- **Luồng chính:**
    1. Ghi quyết định kéo dài (Trợ lý Quân lực) → Đã ghi
    2. Đối chiếu quyết định kéo dài (Chỉ huy trưởng Ban CHQS cấp xã) → Đã đối chiếu
    3. Đánh dấu đã áp dụng (Chỉ huy trưởng Ban CHQS cấp xã) → Đã áp dụng
- **Hậu điều kiện:** Hồ sơ "Dòng quyết định kéo dài" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Ghi quyết định kéo dài" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Dòng quyết định kéo dài" ở chặng "Đã ghi" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi quyết định kéo dài", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ghi", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Đối chiếu quyết định kéo dài" thì hồ sơ sang chặng "Đã đối chiếu". |
| AC-05 | Khi hồ sơ ở chặng "Đã đối chiếu", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Đánh dấu đã áp dụng" thì hồ sơ sang chặng "Đã áp dụng". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã áp dụng) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-007. Xử lý hồ sơ "Chương trình huấn luyện"

- **Quy trình:** QT-MCT1-01 — Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ (yêu cầu YC-MCT1-012).
- **Tác nhân:** Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Chương trình huấn luyện".
- **Luồng chính:**
    1. Ghi chương trình bắt đầu hiệu lực (Chỉ huy Cục Dân quân tự vệ) → Đang hiệu lực
    2. Đánh dấu chương trình đã bị thay thế (Chỉ huy Cục Dân quân tự vệ) → Đã bị thay thế
- **Hậu điều kiện:** Hồ sơ "Chương trình huấn luyện" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy Cục Dân quân tự vệ, khi chọn "Ghi chương trình bắt đầu hiệu lực" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Chương trình huấn luyện" ở chặng "Đang hiệu lực" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi chương trình bắt đầu hiệu lực", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang hiệu lực", Chỉ huy Cục Dân quân tự vệ thực hiện "Đánh dấu chương trình đã bị thay thế" thì hồ sơ sang chặng "Đã bị thay thế". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã bị thay thế) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-008. Xử lý hồ sơ "Kỳ tuyển chọn"

- **Quy trình:** QT-MCT1-02 — Tuyển chọn vào dân quân tự vệ (yêu cầu YC-MCT1-013).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên văn thư cấp xã; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Kỳ tuyển chọn".
- **Luồng chính:**
    1. Mở kỳ tuyển chọn (Trợ lý Quân lực) → Đang xét
    2. Chốt danh sách, chuyển sang khám sức khoẻ (Trợ lý Quân lực) → Đang khám
    3. Gửi Chủ tịch Uỷ ban nhân dân cấp xã (Nhân viên văn thư cấp xã) → Đã trình ký
    4. Ghi quyết định tuyển chọn đã ký, đính kèm ảnh (Trợ lý Quân lực) → Đã có quyết định
    5. Đối chiếu bản ký gốc (Chỉ huy trưởng Ban CHQS cấp xã) → Đã đối chiếu
    6. Kết nạp vào Dân quân tự vệ (Chỉ huy trưởng Ban CHQS cấp xã) → Đã khép kỳ
- **Việc làm trong chặng (không đổi chặng):** Đưa vào diện xét tuyển chọn; Ghi kết quả khám của kỳ; Ghi đơn vị cho người trong kỳ; Trình ký tờ trình tuyển chọn; Đổi đơn vị dự kiến cho người vướng đơn vị giải thể.
- **Hậu điều kiện:** Hồ sơ "Kỳ tuyển chọn" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Mở kỳ tuyển chọn" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Kỳ tuyển chọn" ở chặng "Đang xét" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở kỳ tuyển chọn", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang xét", Trợ lý Quân lực thực hiện "Chốt danh sách, chuyển sang khám sức khoẻ" thì hồ sơ sang chặng "Đang khám". |
| AC-05 | Khi hồ sơ ở chặng "Đang khám", Nhân viên văn thư cấp xã thực hiện "Gửi Chủ tịch Uỷ ban nhân dân cấp xã" thì hồ sơ sang chặng "Đã trình ký". |
| AC-06 | Bước "Ghi quyết định tuyển chọn đã ký, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã khép kỳ) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-009. Xử lý hồ sơ "Đợt hoàn thành nghĩa vụ"

- **Quy trình:** QT-MCT1-03 — Hoàn thành nghĩa vụ tham gia dân quân tự vệ (yêu cầu YC-MCT1-014).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên văn thư cấp xã; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt hoàn thành nghĩa vụ".
- **Luồng chính:**
    1. Lập đợt hoàn thành nghĩa vụ (Trợ lý Quân lực) → Đã lập đợt
    2. Gửi Chủ tịch Uỷ ban nhân dân cấp xã (Nhân viên văn thư cấp xã) → Đã gửi Uỷ ban
    3. Ghi quyết định công nhận hoàn thành nghĩa vụ đã ký, đính kèm ảnh (Trợ lý Quân lực) → Đã có quyết định
    4. Đối chiếu bản ký gốc, hoàn thành nghĩa vụ (Chỉ huy trưởng Ban CHQS cấp xã) → Đã hoàn thành
- **Luồng thay thế:** Ghi Uỷ ban trả lại tờ trình; Trả lại quyết định đã ghi.
- **Việc làm trong chặng (không đổi chặng):** Trình ký tờ trình hoàn thành nghĩa vụ.
- **Hậu điều kiện:** Hồ sơ "Đợt hoàn thành nghĩa vụ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Lập đợt hoàn thành nghĩa vụ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt hoàn thành nghĩa vụ" ở chặng "Đã lập đợt" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập đợt hoàn thành nghĩa vụ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã lập đợt", Nhân viên văn thư cấp xã thực hiện "Gửi Chủ tịch Uỷ ban nhân dân cấp xã" thì hồ sơ sang chặng "Đã gửi Uỷ ban". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi Uỷ ban", Trợ lý Quân lực thực hiện "Ghi quyết định công nhận hoàn thành nghĩa vụ đã ký, đính kèm ảnh" thì hồ sơ sang chặng "Đã có quyết định". |
| AC-06 | Bước "Ghi quyết định công nhận hoàn thành nghĩa vụ đã ký, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã hoàn thành) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-010. Xử lý hồ sơ "Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ"

- **Quy trình:** QT-MCT1-04 — Công nhận hoàn thành nghĩa vụ quân sự tại ngũ cho dân quân thường trực (yêu cầu YC-MCT1-015).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ".
- **Luồng chính:**
    1. Lập bản trình đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ (Trợ lý Quân lực) → Chờ Chủ tịch xã ký đề nghị
    2. Ghi đề nghị Chủ tịch xã đã ký (Trợ lý Quân lực) → Đã ký, chờ gửi tỉnh
    3. Gửi đề nghị Chủ tịch xã đã ký lên Bộ CHQS tỉnh (Trợ lý Quân lực) → Đã gửi Bộ CHQS tỉnh
    4. Công nhận hoàn thành nghĩa vụ quân sự tại ngũ (Chỉ huy Bộ CHQS cấp tỉnh) → Đã công nhận
- **Luồng thay thế:** Trả lại Trợ lý Quân lực; Trả lại xã.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản trình Chủ tịch UBND xã đề nghị công nhận; Ghi đã trình Chủ tịch UBND xã — văn bản trình đã phát hành; Trình ký văn bản trả lại bản trình công nhận; Lập hồ sơ trợ cấp một lần.
- **Hậu điều kiện:** Hồ sơ "Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Lập bản trình đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ" ở chặng "Chờ Chủ tịch xã ký đề nghị" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập bản trình đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Chờ Chủ tịch xã ký đề nghị", Trợ lý Quân lực thực hiện "Ghi đề nghị Chủ tịch xã đã ký" thì hồ sơ sang chặng "Đã ký, chờ gửi tỉnh". |
| AC-05 | Khi hồ sơ ở chặng "Đã ký, chờ gửi tỉnh", Trợ lý Quân lực thực hiện "Gửi đề nghị Chủ tịch xã đã ký lên Bộ CHQS tỉnh" thì hồ sơ sang chặng "Đã gửi Bộ CHQS tỉnh". |
| AC-06 | Bước "Ghi đã trình Chủ tịch UBND xã — văn bản trình đã phát hành" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã trình Chủ tịch UBND xã rồi». |
| AC-07 | Bước "Ghi đề nghị Chủ tịch xã đã ký" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «văn bản trình Chủ tịch UBND xã chưa phát hành — Chỉ huy trưởng ký, văn thư phát hành trước, rồi mới ghi đề nghị đã ký». |
| AC-08 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã công nhận, Bị trả lại) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-011. Xử lý hồ sơ "Dòng quyết định về một người"

- **Quy trình:** QT-MCT1-05 — Quyết định về một người (yêu cầu YC-MCT1-016).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Dòng quyết định về một người".
- **Luồng chính:**
    1. Ghi quyết định về một người (Trợ lý Quân lực) → Đã ghi
    2. Đối chiếu quyết định về một người (Chỉ huy trưởng Ban CHQS cấp xã) → Đã đối chiếu
- **Hậu điều kiện:** Hồ sơ "Dòng quyết định về một người" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Ghi quyết định về một người" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Dòng quyết định về một người" ở chặng "Đã ghi" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi quyết định về một người", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ghi", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Đối chiếu quyết định về một người" thì hồ sơ sang chặng "Đã đối chiếu". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã đối chiếu) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-012. Xử lý hồ sơ "Chức vụ của công dân"

- **Quy trình:** QT-MCT1-06 — Chức vụ của công dân (yêu cầu YC-MCT1-017).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Chức vụ của công dân".
- **Luồng chính:**
    1. Ghi chức vụ của công dân (Trợ lý Quân lực) → Đang lập
    2. Gửi Chỉ huy trưởng duyệt (Trợ lý Quân lực) → Chờ Chỉ huy trưởng duyệt
    3. Duyệt chức vụ (Chỉ huy trưởng Ban CHQS cấp xã) → Đang giữ chức
    4. Hết hạn giữ chức (Trợ lý Quân lực) → Đã thôi giữ chức
- **Luồng thay thế:** Rút về để sửa; Trả lại để sửa; Đề nghị thôi giữ chức; Trả lại đề nghị thôi giữ chức; Duyệt thôi giữ chức.
- **Hậu điều kiện:** Hồ sơ "Chức vụ của công dân" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Ghi chức vụ của công dân" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Chức vụ của công dân" ở chặng "Đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi chức vụ của công dân", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập", Trợ lý Quân lực thực hiện "Gửi Chỉ huy trưởng duyệt" thì hồ sơ sang chặng "Chờ Chỉ huy trưởng duyệt". |
| AC-05 | Khi hồ sơ ở chặng "Chờ Chỉ huy trưởng duyệt", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Duyệt chức vụ" thì hồ sơ sang chặng "Đang giữ chức". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã thôi giữ chức) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-013. Xử lý hồ sơ "Hồ sơ tổ chức lại Ban chỉ huy quân sự cấp xã"

- **Quy trình:** QT-MCT1-07 — Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV (yêu cầu YC-MCT1-018).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ tổ chức lại Ban chỉ huy quân sự cấp xã".
- **Luồng chính:**
    1. Ghi quyết định tổ chức lại Ban chỉ huy quân sự cấp xã (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã ghi, chờ đối chiếu
    2. Đối chiếu quyết định tổ chức lại với bản gốc (Chỉ huy Bộ CHQS cấp tỉnh) → Đã đối chiếu
- **Hậu điều kiện:** Hồ sơ "Hồ sơ tổ chức lại Ban chỉ huy quân sự cấp xã" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Ghi quyết định tổ chức lại Ban chỉ huy quân sự cấp xã" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ tổ chức lại Ban chỉ huy quân sự cấp xã" ở chặng "Đã ghi, chờ đối chiếu" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi quyết định tổ chức lại Ban chỉ huy quân sự cấp xã", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ghi, chờ đối chiếu", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Đối chiếu quyết định tổ chức lại với bản gốc" thì hồ sơ sang chặng "Đã đối chiếu". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã đối chiếu) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-014. Xử lý hồ sơ "Ban chỉ huy quân sự cấp xã"

- **Quy trình:** QT-MCT1-07 — Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV (yêu cầu YC-MCT1-018).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Chỉ huy Bộ CHQS cấp tỉnh; Nhân viên văn thư cấp xã; Nhân viên tài chính kiêm hậu cần; Trợ lý Quân lực; Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Ban chỉ huy quân sự cấp xã".
- **Luồng chính:**
    1. Ghi quyết định thành lập Ban chỉ huy quân sự cấp xã (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã thành lập
    2. Đóng Ban chỉ huy quân sự cấp xã theo quyết định giải thể (Chỉ huy Bộ CHQS cấp tỉnh) → Đã giải thể
- **Luồng thay thế:** Đối chiếu quyết định thành lập với bản gốc.
- **Việc làm trong chặng (không đổi chặng):** Ghi nhận con dấu, đăng ký mẫu dấu; Đổi con dấu; Ghi nhận tài khoản riêng; Ghi nhận trụ sở, thao trường; Xác nhận đã bố trí đủ chức danh; Công nhận xã trọng điểm về quốc phòng; Thôi công nhận xã trọng điểm về quốc phòng; Sửa thông tin Ban chỉ huy quân sự; …
- **Hậu điều kiện:** Hồ sơ "Ban chỉ huy quân sự cấp xã" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Ghi quyết định thành lập Ban chỉ huy quân sự cấp xã" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Ban chỉ huy quân sự cấp xã" ở chặng "Đã thành lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi quyết định thành lập Ban chỉ huy quân sự cấp xã", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã thành lập, Tỉnh đã xác nhận", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Đóng Ban chỉ huy quân sự cấp xã theo quyết định giải thể" thì hồ sơ sang chặng "Đã giải thể". |
| AC-05 | Bước "Ghi nhận con dấu, đăng ký mẫu dấu" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã ghi nhận con dấu rồi — sai sót thì sửa hồ sơ pháp nhân, không ghi nhận lại». |
| AC-06 | Bước "Đổi con dấu" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Ban chưa có con dấu nào — ghi nhận con dấu trước». |
| AC-07 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã giải thể) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-015. Xử lý hồ sơ "Hồ sơ giải thể tổ chức"

- **Quy trình:** QT-MCT1-07 — Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV (yêu cầu YC-MCT1-018).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên văn thư cấp xã; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ; Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ giải thể tổ chức".
- **Luồng chính:**
    1. Trình ký tờ trình giải thể (Trợ lý Quân lực) → Bản nháp
    2. Gửi tờ trình giải thể (Nhân viên văn thư cấp xã) → Đã gửi, chờ tiếp nhận
    3. Vào sổ, phát hành quyết định giải thể (Nhân viên văn thư cấp xã) → Đã giải thể
- **Luồng thay thế:** Sửa lại hồ sơ giải thể; Huỷ đề nghị giải thể; Tiếp nhận hồ sơ đề nghị giải thể; Trả hồ sơ cho cấp đề nghị; Trả lại tờ trình giải thể về cấp đề nghị khi văn thư cấp nhận trả văn…; Nhận hồ sơ giải thể trung tâm GDQP&AN; Ghi quyết định giải thể của cấp có thẩm quyền; Ghi quyết định giải thể Ban chỉ huy quân sự cấp xã; Vào sổ, phát hành văn bản không đồng ý giải thể; Ghi không đồng ý giải thể của cấp có thẩm quyền.
- **Việc làm trong chặng (không đổi chặng):** Ghi nhận ý kiến Chủ tịch UBND xã về giải thể; Ghi ý kiến của Bộ CHQS tỉnh về giải thể; Trình ký văn bản trả hồ sơ cho cấp đề nghị; Trình ký quyết định giải thể; Trình ký văn bản không đồng ý giải thể; Ghi thu hồi con dấu; Khoá tài khoản của Ban CHQS cơ quan, tổ chức; Đánh dấu hồ sơ giải thể quá hạn; …
- **Hậu điều kiện:** Hồ sơ "Hồ sơ giải thể tổ chức" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Trình ký tờ trình giải thể" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ giải thể tổ chức" ở chặng "Bản nháp" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Trình ký tờ trình giải thể", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Bản nháp", Nhân viên văn thư cấp xã thực hiện "Gửi tờ trình giải thể" thì hồ sơ sang chặng "Đã gửi, chờ tiếp nhận". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi, chờ tiếp nhận, Đã tiếp nhận, chờ quyết định", Nhân viên văn thư cấp xã thực hiện "Vào sổ, phát hành quyết định giải thể" thì hồ sơ sang chặng "Đã giải thể". |
| AC-06 | Bước "Đánh dấu hồ sơ giải thể quá hạn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «hồ sơ không có hạn nào đang chạy». |
| AC-07 | Bước "Đánh dấu hồ sơ giải thể quá hạn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «hồ sơ đã được ghi quá hạn cho hạn đang chạy». |
| AC-08 | Hệ thống nhắc hạn và cảnh báo quá hạn theo quy định: Cơ quan tiếp nhận kiểm tính hợp lệ của hồ sơ và trình cấp có thẩm quyền trong 10 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 2. |
| AC-09 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-10 | Hồ sơ ở chặng kết thúc (Đã giải thể, Không được giải thể, Đã huỷ đề nghị) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-016. Xử lý hồ sơ "Hồ sơ thành lập tổ chức"

- **Quy trình:** QT-MCT1-07 — Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV (yêu cầu YC-MCT1-018).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên văn thư cấp xã; Chỉ huy Bộ CHQS cấp tỉnh; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Phòng Dân quân tự vệ, quân khu; Chỉ huy Cục Dân quân tự vệ; ….
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ thành lập tổ chức".
- **Luồng chính:**
    1. Lập đề án thành lập tổ chức (Trợ lý Quân lực) → Đang lập đề án
    2. Vào sổ, cấp số và phát hành quyết định thành lập (Bộ CHQS cấp tỉnh) (Văn thư Bộ CHQS cấp tỉnh) → Đã thành lập
- **Luồng thay thế:** Huỷ đề nghị thành lập; Gửi tờ trình thành lập; Rút tờ trình đã gửi về sửa; Xác nhận hồ sơ đề nghị hợp lệ; Yêu cầu bổ sung hồ sơ; Trả hồ sơ đã tiếp nhận về để bổ sung; Trả hồ sơ đã tiếp nhận về cấp đề nghị (Bộ CHQS cấp tỉnh); Trả lại tờ trình thành lập về cấp đề nghị khi văn thư cấp nhận trả…; Trả hồ sơ đã tiếp nhận về cấp đề nghị (quân khu); Nhận hồ sơ đề nghị trung tâm GDQP&AN; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Sửa đề án thành lập; Trình ký tờ trình thành lập; Trình ký văn bản trả hồ sơ (Bộ CHQS cấp tỉnh); Trình ký văn bản trả hồ sơ (quân khu); Ghi nhận ý kiến Chủ tịch UBND xã; Ghi ý kiến của Bộ CHQS tỉnh; Trình ký quyết định thành lập; Trình ký quyết định thành lập (Bộ CHQS cấp tỉnh); …
- **Hậu điều kiện:** Hồ sơ "Hồ sơ thành lập tổ chức" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Lập đề án thành lập tổ chức" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ thành lập tổ chức" ở chặng "Đang lập đề án" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập đề án thành lập tổ chức", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Hồ sơ hợp lệ, chờ quyết định, Đang lập đề án", Văn thư Bộ CHQS cấp tỉnh thực hiện "Vào sổ, cấp số và phát hành quyết định thành lập (Bộ CHQS cấp tỉnh)" thì hồ sơ sang chặng "Đã thành lập". |
| AC-05 | Bước "Chuyển người theo danh sách vào đơn vị mới" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «tờ trình thành lập không kèm danh sách người — không có ai để chuyển». |
| AC-06 | Bước "Cấp tài khoản cho Ban CHQS cơ quan, tổ chức" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã cấp tài khoản cho Ban này — đổi người giữ thì dùng «Đổi người giữ tài khoản của Ban»». |
| AC-07 | Hệ thống nhắc hạn và cảnh báo quá hạn theo quy định: Cơ quan tiếp nhận kiểm tính hợp lệ của hồ sơ và trình cấp có thẩm quyền trong 10 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/2020, thủ tục số 3, bước 2. |
| AC-08 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã thành lập, Không được thành lập, Đã huỷ đề nghị) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-017. Xử lý hồ sơ "Hồ sơ thẩm định dùng chung (nhận, kiểm đủ, thẩm định, thông báo)"

- **Quy trình:** QT-MCT1-07 — Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV (yêu cầu YC-MCT1-018).
- **Tác nhân:** Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ thẩm định dùng chung (nhận, kiểm đủ, thẩm định, thông báo)".
- **Luồng chính:**
    1. Nhận hồ sơ đề nghị để thẩm định (Chỉ huy Cục Dân quân tự vệ) → Đã nhận hồ sơ, chờ kiểm đủ
    2. Xác nhận hồ sơ đủ thành phần (Chỉ huy Cục Dân quân tự vệ) → Hồ sơ đủ, chờ thẩm định
    3. Ghi kết luận thẩm định (Chỉ huy Cục Dân quân tự vệ) → Đã thẩm định, chờ thông báo
    4. Ghi thông báo kết quả thẩm định (Chỉ huy Cục Dân quân tự vệ) → Đã thông báo kết quả thẩm định
- **Luồng thay thế:** Yêu cầu bên đề nghị bổ sung hồ sơ; Ghi đã nhận hồ sơ bổ sung; Yêu cầu bên đề nghị hoàn thiện hồ sơ sau thẩm định; Ghi đã nhận hồ sơ hoàn thiện.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản thông báo kết quả thẩm định; Trình ký văn bản yêu cầu bổ sung hồ sơ; Trình ký văn bản yêu cầu hoàn thiện hồ sơ sau thẩm định; Đánh dấu hồ sơ thẩm định quá hạn.
- **Hậu điều kiện:** Hồ sơ "Hồ sơ thẩm định dùng chung (nhận, kiểm đủ, thẩm định, thông báo)" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy Cục Dân quân tự vệ, khi chọn "Nhận hồ sơ đề nghị để thẩm định" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ thẩm định dùng chung (nhận, kiểm đủ, thẩm định, thông báo)" ở chặng "Đã nhận hồ sơ, chờ kiểm đủ" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Nhận hồ sơ đề nghị để thẩm định", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã nhận hồ sơ, chờ kiểm đủ", Chỉ huy Cục Dân quân tự vệ thực hiện "Xác nhận hồ sơ đủ thành phần" thì hồ sơ sang chặng "Hồ sơ đủ, chờ thẩm định". |
| AC-05 | Khi hồ sơ ở chặng "Hồ sơ đủ, chờ thẩm định, Đang thẩm định lại", Chỉ huy Cục Dân quân tự vệ thực hiện "Ghi kết luận thẩm định" thì hồ sơ sang chặng "Đã thẩm định, chờ thông báo". |
| AC-06 | Bước "Đánh dấu hồ sơ thẩm định quá hạn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «hồ sơ không có hạn nào đang chạy». |
| AC-07 | Bước "Đánh dấu hồ sơ thẩm định quá hạn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «hồ sơ đã được ghi quá hạn cho hạn đang chạy». |
| AC-08 | Hệ thống nhắc hạn và cảnh báo quá hạn theo quy định: Kiểm hồ sơ đủ thành phần trong 03 ngày làm việc kể từ ngày nhận hồ sơ. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã thông báo kết quả thẩm định) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-018. Xử lý hồ sơ "Đơn vị dân quân tự vệ"

- **Quy trình:** QT-MCT1-07 — Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV (yêu cầu YC-MCT1-018).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đơn vị dân quân tự vệ".
- **Luồng chính:**
    1. Xem bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Chuyển trạng thái sẵn sàng chiến đấu; Chuyển đơn vị con theo quyết định giải thể đơn vị cấp trên.
- **Hậu điều kiện:** Hồ sơ "Đơn vị dân quân tự vệ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-02 | Hồ sơ ở chặng kết thúc (Đã thành lập, đang hoạt động, Đã giải thể) không chuyển sang chặng khác. |
| AC-03 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-019. Xử lý hồ sơ "Bảng chi trả phụ cấp chức vụ tháng"

- **Quy trình:** QT-MCT1-08 — Kiện toàn tổ chức, bổ nhiệm, miễn nhiệm chỉ huy (yêu cầu YC-MCT1-019).
- **Tác nhân:** Nhân viên tài chính kiêm hậu cần; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Bảng chi trả phụ cấp chức vụ tháng".
- **Luồng chính:**
    1. Lập bảng chi trả phụ cấp tháng (Nhân viên tài chính kiêm hậu cần) → Đang lập
    2. Trình bảng phụ cấp cho Chỉ huy trưởng duyệt (Nhân viên tài chính kiêm hậu cần) → Chờ CHT duyệt
    3. Duyệt bảng chi trả phụ cấp tháng (Chỉ huy trưởng Ban CHQS cấp xã) → Đã duyệt, chờ chi
    4. Ghi nhận đã chi phụ cấp tháng (Nhân viên tài chính kiêm hậu cần) → Đã chi, khoá kỳ
- **Luồng thay thế:** Trả lại bảng phụ cấp để sửa; Huỷ bảng phụ cấp.
- **Việc làm trong chặng (không đổi chặng):** Điều chỉnh một dòng của bảng.
- **Hậu điều kiện:** Hồ sơ "Bảng chi trả phụ cấp chức vụ tháng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên tài chính kiêm hậu cần, khi chọn "Lập bảng chi trả phụ cấp tháng" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Bảng chi trả phụ cấp chức vụ tháng" ở chặng "Đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập bảng chi trả phụ cấp tháng", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập", Nhân viên tài chính kiêm hậu cần thực hiện "Trình bảng phụ cấp cho Chỉ huy trưởng duyệt" thì hồ sơ sang chặng "Chờ CHT duyệt". |
| AC-05 | Khi hồ sơ ở chặng "Chờ CHT duyệt", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Duyệt bảng chi trả phụ cấp tháng" thì hồ sơ sang chặng "Đã duyệt, chờ chi". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã chi, khoá kỳ, Đã huỷ) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-020. Xử lý hồ sơ "Chức vụ chỉ huy dân quân tự vệ"

- **Quy trình:** QT-MCT1-08 — Kiện toàn tổ chức, bổ nhiệm, miễn nhiệm chỉ huy (yêu cầu YC-MCT1-019).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên văn thư cấp xã; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Văn thư Bộ CHQS cấp tỉnh; Phòng Dân quân tự vệ, quân khu; Văn thư quân khu; ….
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Chức vụ chỉ huy dân quân tự vệ".
- **Luồng chính:**
    1. Đưa vào quy hoạch nguồn chỉ huy (Trợ lý Quân lực) → Trong quy hoạch nguồn
    2. Vào sổ, phát hành quyết định bổ nhiệm (Nhân viên văn thư cấp xã) → Đang giữ chức
    3. Vào sổ, phát hành quyết định miễn nhiệm (Nhân viên văn thư cấp xã) → Đã thôi giữ chức
- **Luồng thay thế:** Mở hồ sơ bổ nhiệm theo danh sách kèm tờ trình thành lập đơn vị; Gửi tờ trình xin ý kiến Chủ tịch UBND xã và Bộ CHQS tỉnh; Gửi tờ trình đề nghị bổ nhiệm lên cấp có thẩm quyền; Ghi nhận quyết định bổ nhiệm của cấp trên; Rút hồ sơ về quy hoạch; Tiếp nhận hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh); Trả lại hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh) — văn bản trả lại…; Vào sổ, cấp số và phát hành quyết định bổ nhiệm (Bộ CHQS cấp tỉnh); Tiếp nhận hồ sơ đề nghị bổ nhiệm (quân khu); Trả lại hồ sơ đề nghị bổ nhiệm (quân khu) — văn bản trả lại đã phát…; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Sửa thông tin quy hoạch; Trình ký tờ trình xin ý kiến bổ nhiệm; Ghi nhận ý kiến Chủ tịch UBND xã; Ghi ý kiến của Bộ CHQS tỉnh; Trình ký quyết định bổ nhiệm; Trình ký quyết định bổ nhiệm (đơn vị tự quyết định, không qua tờ…; Trình ký văn bản trả lại hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh); Trình ký quyết định bổ nhiệm (Bộ CHQS cấp tỉnh); …
- **Hậu điều kiện:** Hồ sơ "Chức vụ chỉ huy dân quân tự vệ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Đưa vào quy hoạch nguồn chỉ huy" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Chức vụ chỉ huy dân quân tự vệ" ở chặng "Trong quy hoạch nguồn" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Đưa vào quy hoạch nguồn chỉ huy", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Chờ đồng thuận hai bên, Chờ cấp trên quyết định, Trong quy hoạch nguồn", Nhân viên văn thư cấp xã thực hiện "Vào sổ, phát hành quyết định bổ nhiệm" thì hồ sơ sang chặng "Đang giữ chức". |
| AC-05 | Khi hồ sơ ở chặng "Đang giữ chức, Bị giáng chức, cách chức", Nhân viên văn thư cấp xã thực hiện "Vào sổ, phát hành quyết định miễn nhiệm" thì hồ sơ sang chặng "Đã thôi giữ chức". |
| AC-06 | Bước "Trình ký quyết định bổ nhiệm (Bộ CHQS cấp tỉnh)" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa tiếp nhận, kiểm hồ sơ đề nghị bổ nhiệm thì chưa trình ký quyết định được». |
| AC-07 | Bước "Trình ký quyết định bổ nhiệm (quân khu)" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa tiếp nhận, kiểm hồ sơ đề nghị bổ nhiệm thì chưa trình ký quyết định được». |
| AC-08 | Hệ thống nhắc hạn và cảnh báo quá hạn theo quy định: Cơ quan tiếp nhận kiểm tính hợp lệ của hồ sơ và trình cấp có thẩm quyền trong 10 ngày làm việc kể từ ngày nhận được hồ sơ — Quyết định 2910/QĐ-BQP năm 2020 thủ tục số 3,…. |
| AC-09 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-10 | Hồ sơ ở chặng kết thúc (Đã thôi giữ chức) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-021. Xử lý hồ sơ "Nhân sự Ban chỉ huy quân sự cấp xã"

- **Quy trình:** QT-MCT1-08 — Kiện toàn tổ chức, bổ nhiệm, miễn nhiệm chỉ huy (yêu cầu YC-MCT1-019).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Nhân sự Ban chỉ huy quân sự cấp xã".
- **Luồng chính:**
    1. Bố trí người vào chức danh (Chỉ huy trưởng Ban CHQS cấp xã) → Đã bố trí
    2. Ghi nhận quyết định bổ nhiệm (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã ghi quyết định, chờ đối chiếu
    3. Đối chiếu quyết định bổ nhiệm với bản gốc (Chỉ huy Bộ CHQS cấp tỉnh) → Đã bổ nhiệm
    4. Chuyển công tác, bắt đầu bàn giao (Chỉ huy trưởng Ban CHQS cấp xã) → Đang bàn giao
    5. Đóng hồ sơ chức danh (Chỉ huy trưởng Ban CHQS cấp xã) → Đã đóng
- **Luồng thay thế:** Ghi quyết định miễn nhiệm Phó chỉ huy trưởng dư.
- **Việc làm trong chặng (không đổi chặng):** Sửa thông tin bố trí; Ghi nhận thay đổi, chuyển công tác; Chốt số tháng công tác tính thâm niên.
- **Hậu điều kiện:** Hồ sơ "Nhân sự Ban chỉ huy quân sự cấp xã" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Bố trí người vào chức danh" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Nhân sự Ban chỉ huy quân sự cấp xã" ở chặng "Đã bố trí" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Bố trí người vào chức danh", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã bố trí", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Ghi nhận quyết định bổ nhiệm" thì hồ sơ sang chặng "Đã ghi quyết định, chờ đối chiếu". |
| AC-05 | Khi hồ sơ ở chặng "Đã ghi quyết định, chờ đối chiếu", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Đối chiếu quyết định bổ nhiệm với bản gốc" thì hồ sơ sang chặng "Đã bổ nhiệm". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã đóng) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-022. Xử lý hồ sơ "Đợt mở rộng lực lượng"

- **Quy trình:** QT-MCT1-09 — Mở rộng lực lượng dân quân tự vệ (yêu cầu YC-MCT1-020).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên văn thư cấp xã; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt mở rộng lực lượng".
- **Luồng chính:**
    1. Xác nhận lệnh mở rộng đã ký, mở đợt (Trợ lý Quân lực) → Đã có lệnh
    2. Gửi Chủ tịch Uỷ ban nhân dân cấp xã (Nhân viên văn thư cấp xã) → Đã trình ký
    3. Xác nhận quyết định đã ký, đính kèm ảnh (Trợ lý Quân lực) → Đã có quyết định
    4. Đối chiếu bản ký gốc (Chỉ huy trưởng Ban CHQS cấp xã) → Đã đối chiếu
    5. Gọi vào lực lượng, khép đợt (Chỉ huy trưởng Ban CHQS cấp xã) → Đã khép đợt
    6. Giải thể lực lượng mở rộng theo lệnh bãi bỏ (Chỉ huy trưởng Ban CHQS cấp xã) → Đã giải thể
- **Luồng thay thế:** Huỷ đợt mở rộng.
- **Việc làm trong chặng (không đổi chặng):** Chọn người từ sổ nghĩa vụ; Chốt danh sách, trình ký.
- **Hậu điều kiện:** Hồ sơ "Đợt mở rộng lực lượng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Xác nhận lệnh mở rộng đã ký, mở đợt" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt mở rộng lực lượng" ở chặng "Đã có lệnh" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Xác nhận lệnh mở rộng đã ký, mở đợt", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã có lệnh", Nhân viên văn thư cấp xã thực hiện "Gửi Chủ tịch Uỷ ban nhân dân cấp xã" thì hồ sơ sang chặng "Đã trình ký". |
| AC-05 | Khi hồ sơ ở chặng "Đã trình ký", Trợ lý Quân lực thực hiện "Xác nhận quyết định đã ký, đính kèm ảnh" thì hồ sơ sang chặng "Đã có quyết định". |
| AC-06 | Bước "Xác nhận lệnh mở rộng đã ký, mở đợt" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã giải thể, Đã huỷ) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-023. Xử lý hồ sơ "Học viên đào tạo Chỉ huy trưởng"

- **Quy trình:** QT-MCT1-10 — Đào tạo Chỉ huy trưởng Ban CHQS cấp xã (yêu cầu YC-MCT1-021).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên tài chính kiêm hậu cần; Chỉ huy Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Học viên đào tạo Chỉ huy trưởng".
- **Luồng chính:**
    1. Ghi nhận học viên đang học (Trợ lý Quân lực) → Đang đào tạo
    2. Ghi nhận tốt nghiệp (Trợ lý Quân lực) → Đã tốt nghiệp
    3. Bố trí sử dụng, bắt đầu cam kết công tác (Trợ lý Quân lực) → Đang trong cam kết công tác
    4. Xác nhận hoàn thành cam kết công tác (Trợ lý Quân lực) → Đã hoàn thành cam kết
- **Luồng thay thế:** Ghi nhận buộc thôi học; Ghi nhận học viên mất ghế vì xã dư Phó; Ghi nhận học viên rời ghế theo diện được miễn 36 tháng; Ghi nhận học viên rời ghế trước hạn cam kết; Ghi nhận học viên rời ghế không do lỗi; Ghi nhận vi phạm cam kết công tác.
- **Việc làm trong chặng (không đổi chặng):** Ghi nhận hợp đồng đào tạo, nhập học; Ghi nhận đã thanh toán cho nhà trường; Ghi nhận kết quả năm học; Phong quân hàm thiếu úy sĩ quan dự bị; Ghi nhận số căn cước của học viên; Ghi nhận nghĩa vụ bồi hoàn chi phí đào tạo.
- **Hậu điều kiện:** Hồ sơ "Học viên đào tạo Chỉ huy trưởng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Ghi nhận học viên đang học" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Học viên đào tạo Chỉ huy trưởng" ở chặng "Đang đào tạo" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi nhận học viên đang học", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang đào tạo", Trợ lý Quân lực thực hiện "Ghi nhận tốt nghiệp" thì hồ sơ sang chặng "Đã tốt nghiệp". |
| AC-05 | Khi hồ sơ ở chặng "Đã tốt nghiệp", Trợ lý Quân lực thực hiện "Bố trí sử dụng, bắt đầu cam kết công tác" thì hồ sơ sang chặng "Đang trong cam kết công tác". |
| AC-06 | Bước "Ghi nhận hợp đồng đào tạo, nhập học" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «hồ sơ này đã ghi nhận hợp đồng đào tạo rồi». |
| AC-07 | Bước "Ghi nhận buộc thôi học" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa có kết quả năm học của nhà trường — ghi nhận kết quả năm học trước khi ghi nhận buộc thôi học». |
| AC-08 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã hoàn thành cam kết, Kết thúc sớm) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-024. Xử lý hồ sơ "Trình độ đào tạo, bồi dưỡng"

- **Quy trình:** QT-MCT1-11 — Trình độ đào tạo, bồi dưỡng của cán bộ (yêu cầu YC-MCT1-022).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Trình độ đào tạo, bồi dưỡng".
- **Luồng chính:**
    1. Ghi nhận trình độ đào tạo, bồi dưỡng (Trợ lý Quân lực) → Chờ duyệt
    2. Duyệt trình độ (Chỉ huy Bộ CHQS cấp tỉnh) → Đã ghi nhận
- **Luồng thay thế:** Ghi trình độ khi học viên tốt nghiệp; Trả lại để sửa; Gửi lại để duyệt; Duyệt trình độ của trợ lý, nhân viên; Trả lại trình độ để sửa.
- **Hậu điều kiện:** Hồ sơ "Trình độ đào tạo, bồi dưỡng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Ghi nhận trình độ đào tạo, bồi dưỡng" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Trình độ đào tạo, bồi dưỡng" ở chặng "Chờ duyệt" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi nhận trình độ đào tạo, bồi dưỡng", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Chờ duyệt", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Duyệt trình độ" thì hồ sơ sang chặng "Đã ghi nhận". |
| AC-05 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã ghi nhận) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-025. Xử lý hồ sơ "Dân quân tham gia huấn luyện do cấp trên tổ chức"

- **Quy trình:** QT-MCT1-12 — Huấn luyện, diễn tập, tập huấn, hội thi (yêu cầu YC-MCT1-023).
- **Tác nhân:** Trợ lý Tác huấn; Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Dân quân tham gia huấn luyện do cấp trên tổ chức".
- **Luồng chính:**
    1. Đưa người đi (Trợ lý Tác huấn) → Đã cử
    2. Nhận kết quả về hồ sơ (Trợ lý Quân lực) → Đã nhận kết quả
- **Luồng thay thế:** Rút lại.
- **Hậu điều kiện:** Hồ sơ "Dân quân tham gia huấn luyện do cấp trên tổ chức" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Đưa người đi" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Dân quân tham gia huấn luyện do cấp trên tổ chức" ở chặng "Đã cử" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Đưa người đi", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã cử", Trợ lý Quân lực thực hiện "Nhận kết quả về hồ sơ" thì hồ sơ sang chặng "Đã nhận kết quả". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã nhận kết quả, Đã rút) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-026. Xử lý hồ sơ "Sự kiện — huấn luyện, hội thi, diễn tập, hội nghị"

- **Quy trình:** QT-MCT1-12 — Huấn luyện, diễn tập, tập huấn, hội thi (yêu cầu YC-MCT1-023).
- **Tác nhân:** Trợ lý Tác huấn; Nhân viên văn thư cấp xã; Chỉ huy Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên quân khí kiêm thủ kho; Nhân viên tài chính kiêm hậu cần; ….
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Sự kiện — huấn luyện, hội thi, diễn tập, hội nghị".
- **Luồng chính:**
    1. Lập kế hoạch huấn luyện (Trợ lý Tác huấn) → Bản nháp
    2. Phê duyệt kế hoạch của cấp mình (Chỉ huy Bộ CHQS cấp tỉnh) → Đã phê duyệt
    3. Triệu tập chiến sĩ (Trợ lý Tác huấn) → Đã triệu tập
    4. Điểm danh, bắt đầu huấn luyện (Trợ lý Tác huấn) → Đang huấn luyện
    5. Báo cáo kết quả huấn luyện (Trợ lý Tác huấn) → Đã báo cáo kết quả
    6. Khóa số ngày tham gia (Trợ lý Tác huấn) → Đã khoá số ngày
- **Luồng thay thế:** Sửa kế hoạch; Gửi Bộ CHQS tỉnh; Phê duyệt kế hoạch huấn luyện; Phê duyệt kế hoạch huấn luyện của tỉnh; Ghi phê duyệt của cấp trên; Trả lại kế hoạch huấn luyện; Nhận lại để sửa; Gửi tờ trình nội dung, thời gian lên quân khu; Phê duyệt nội dung, thời gian huấn luyện; Trả lại nội dung, thời gian huấn luyện.
- **Việc làm trong chặng (không đổi chặng):** Trình ký tờ trình kế hoạch huấn luyện; Xác nhận văn bản cho phép dùng đạn thật; Ghi cấp trên không duyệt; Trình ký văn bản trả lại kế hoạch huấn luyện; Trình ký tờ trình nội dung, thời gian huấn luyện; Trình ký văn bản trả lại nội dung, thời gian huấn luyện; Xác nhận bảo đảm vật chất; Lập dự trù kinh phí; …
- **Hậu điều kiện:** Hồ sơ "Sự kiện — huấn luyện, hội thi, diễn tập, hội nghị" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Lập kế hoạch huấn luyện" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Sự kiện — huấn luyện, hội thi, diễn tập, hội nghị" ở chặng "Bản nháp" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập kế hoạch huấn luyện", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Bản nháp", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Phê duyệt kế hoạch của cấp mình" thì hồ sơ sang chặng "Đã phê duyệt". |
| AC-05 | Khi hồ sơ ở chặng "Đã phê duyệt", Trợ lý Tác huấn thực hiện "Triệu tập chiến sĩ" thì hồ sơ sang chặng "Đã triệu tập". |
| AC-06 | Bước "Xác nhận văn bản cho phép dùng đạn thật" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Đợt này đã có văn bản cho phép dùng đạn thật rồi». |
| AC-07 | Bước "Gửi tờ trình nội dung, thời gian lên quân khu" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «tờ trình nội dung, thời gian đã gửi quân khu». |
| AC-08 | Bước "Xác nhận văn bản cho phép dùng đạn thật" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-10 | Hồ sơ ở chặng kết thúc (Đã khoá số ngày) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-027. Xử lý hồ sơ "Lệnh điều động"

- **Quy trình:** QT-MCT1-13 — Điều động lực lượng DQTV khi bình thường (yêu cầu YC-MCT1-024).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Trợ lý Tác huấn; Nhân viên văn thư cấp xã; Chỉ huy Bộ CHQS cấp tỉnh; Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Lệnh điều động".
- **Luồng chính:**
    1. Lập lệnh điều động (Chỉ huy trưởng Ban CHQS cấp xã) → Đang lập, chờ nhất trí
    2. Cấp số lệnh điều động (Nhân viên văn thư cấp xã) → Lệnh đã có số, chờ triển khai
    3. Tiếp nhận, triển khai lệnh (Trợ lý Tác huấn) → Đang thực hiện nhiệm vụ
    4. Hoàn thành nhiệm vụ, báo cáo (Trợ lý Tác huấn) → Đã hoàn thành, đã báo cáo
    5. Khóa số ngày làm nhiệm vụ (Trợ lý Tác huấn) → Đã chốt ngày công
- **Luồng thay thế:** Vào sổ và gửi Bộ CHQS tỉnh; Nhận lại dự thảo để sửa; Huỷ dự thảo lệnh điều động; Nhận quyết định điều động của cấp trên; Xác nhận đủ người, thực hiện nhiệm vụ.
- **Việc làm trong chặng (không đổi chặng):** Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh; Trình ký tờ trình điều động; Nhất trí lệnh điều động; Trình ký văn bản không nhất trí lệnh điều động; Không nhất trí; Trình ký lệnh điều động; Sửa dự thảo lệnh điều động; Chủ tịch UBND xã không nhất trí; …
- **Hậu điều kiện:** Hồ sơ "Lệnh điều động" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Lập lệnh điều động" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Lệnh điều động" ở chặng "Đang lập, chờ nhất trí" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập lệnh điều động", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã trình Bộ CHQS tỉnh, Đang lập, chờ nhất trí", Nhân viên văn thư cấp xã thực hiện "Cấp số lệnh điều động" thì hồ sơ sang chặng "Lệnh đã có số, chờ triển khai". |
| AC-05 | Khi hồ sơ ở chặng "Lệnh đã có số, chờ triển khai", Trợ lý Tác huấn thực hiện "Tiếp nhận, triển khai lệnh" thì hồ sơ sang chặng "Đang thực hiện nhiệm vụ". |
| AC-06 | Bước "Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «lệnh này đã ghi nhận nhất trí của Chủ tịch UBND rồi». |
| AC-07 | Bước "Trình ký tờ trình điều động" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa ghi nhận nhất trí của Chủ tịch UBND — gắn bản đã ký rồi mới trình ký tờ trình». |
| AC-08 | Bước "Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-10 | Hồ sơ ở chặng kết thúc (Đã chốt ngày công, Đã huỷ dự thảo) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-028. Xử lý hồ sơ "Điều động trong tình trạng đặc biệt"

- **Quy trình:** QT-MCT1-14 — Điều động DQTV trong tình trạng đặc biệt (yêu cầu YC-MCT1-025).
- **Tác nhân:** Chỉ huy Bộ CHQS cấp tỉnh; Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã; Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Điều động trong tình trạng đặc biệt".
- **Luồng chính:**
    1. Ra lệnh cho xã trong tình trạng đặc biệt (Chỉ huy Bộ CHQS cấp tỉnh) → Chờ xã nhận lệnh
    2. Nhận lệnh cấp trên (Trợ lý Tác huấn) → Đã nhận lệnh
    3. Ra mệnh lệnh điều động (Chỉ huy trưởng Ban CHQS cấp xã) → Đang thực hiện
    4. Kết thúc, nhận người và vũ khí về (Trợ lý Tác huấn) → Đã kết thúc
    5. Khoá ngày công (Trợ lý Tác huấn) → Đã chốt ngày công
- **Luồng thay thế:** Rút lệnh đã ra cho xã; Mở hồ sơ theo lệnh cấp trên ngoài hệ; Huỷ hồ sơ.
- **Việc làm trong chặng (không đổi chặng):** Bố trí người, vị trí, trạm; Trình ký mệnh lệnh điều động; Trình ký báo cáo tình hình lên Bộ CHQS tỉnh; Báo cáo tình hình lên Bộ CHQS tỉnh; Gắn vào vụ việc ứng phó; Gắn văn bản lệnh cấp trên; Lập hồ sơ chế độ ngày công.
- **Hậu điều kiện:** Hồ sơ "Điều động trong tình trạng đặc biệt" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy Bộ CHQS cấp tỉnh, khi chọn "Ra lệnh cho xã trong tình trạng đặc biệt" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Điều động trong tình trạng đặc biệt" ở chặng "Chờ xã nhận lệnh" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ra lệnh cho xã trong tình trạng đặc biệt", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Chờ xã nhận lệnh", Trợ lý Tác huấn thực hiện "Nhận lệnh cấp trên" thì hồ sơ sang chặng "Đã nhận lệnh". |
| AC-05 | Khi hồ sơ ở chặng "Đã nhận lệnh", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ra mệnh lệnh điều động" thì hồ sơ sang chặng "Đang thực hiện". |
| AC-06 | Bước "Khoá ngày công" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «ngày công của lần điều động này đã khoá rồi — đây là căn cứ chi trả». |
| AC-07 | Bước "Lập hồ sơ chế độ ngày công" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa khoá ngày công thì chưa có căn cứ lập chế độ — khoá ngày công trước». |
| AC-08 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã chốt ngày công, Đã huỷ) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-029. Xử lý hồ sơ "Hồ sơ chế độ chính sách"

- **Quy trình:** QT-MCT1-15 — Giải quyết chế độ, chính sách theo hồ sơ từng người (yêu cầu YC-MCT1-026).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên văn thư cấp xã; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên tài chính kiêm hậu cần.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ chế độ chính sách".
- **Luồng chính:**
    1. Nộp đơn đề nghị hưởng chế độ (Trợ lý Quân lực) → Đã nộp đơn
    2. Xác nhận hồ sơ hợp lệ (Trợ lý Quân lực) → Hồ sơ hợp lệ
    3. Chuẩn chi (Chỉ huy trưởng Ban CHQS cấp xã) → Đã chuẩn chi
    4. Chi trả chế độ (Nhân viên tài chính kiêm hậu cần) → Đã chi trả
- **Luồng thay thế:** Lập đề nghị trợ cấp từ kết quả đợt; Lập đề nghị trợ cấp từ nhiệm vụ; Lập hồ sơ trợ cấp một lần từ công nhận hoàn thành NVQS tại ngũ; Lập đề nghị trợ cấp từ điều động trong tình trạng đặc biệt; Lập đề nghị trợ cấp từ vụ việc ứng phó; Hướng dẫn bổ sung hồ sơ; Trình cấp có thẩm quyền; Ghi nhận cấp có thẩm quyền không đồng ý; Rút hồ sơ về để sửa; Khép hồ sơ theo đề nghị đã duyệt; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Trình ký tờ trình chế độ; Trình ký văn bản chuyển hồ sơ sang ngành Người có công; Ghi nhận kết quả ngành ngoài trả về; Trình ký văn bản chuyển hồ sơ sang cơ quan Bảo hiểm xã hội; Đánh dấu hồ sơ chế độ quá hạn.
- **Hậu điều kiện:** Hồ sơ "Hồ sơ chế độ chính sách" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Nộp đơn đề nghị hưởng chế độ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ chế độ chính sách" ở chặng "Đã nộp đơn" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Nộp đơn đề nghị hưởng chế độ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã nộp đơn, Chờ bổ sung hồ sơ", Trợ lý Quân lực thực hiện "Xác nhận hồ sơ hợp lệ" thì hồ sơ sang chặng "Hồ sơ hợp lệ". |
| AC-05 | Khi hồ sơ ở chặng "Hồ sơ hợp lệ", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Chuẩn chi" thì hồ sơ sang chặng "Đã chuẩn chi". |
| AC-06 | Bước "Hướng dẫn bổ sung hồ sơ" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước». |
| AC-07 | Bước "Xác nhận hồ sơ hợp lệ" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đang có đề nghị khép hồ sơ chờ Chỉ huy trưởng quyết — duyệt, không đồng ý, hoặc trợ lý rút đề nghị trước». |
| AC-08 | Bước "Xác nhận quyết định đã ký" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Hệ thống nhắc hạn và cảnh báo quá hạn theo quy định: Kiểm tra hợp lệ trong 03 ngày làm việc. |
| AC-10 | Hồ sơ ở chặng kết thúc (Đã chi trả, Đã khép, không giải quyết) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-030. Xử lý hồ sơ "Lần đề nghị khép hồ sơ"

- **Quy trình:** QT-MCT1-15 — Giải quyết chế độ, chính sách theo hồ sơ từng người (yêu cầu YC-MCT1-026).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Lần đề nghị khép hồ sơ".
- **Luồng chính:**
    1. Đề nghị khép hồ sơ (Trợ lý Quân lực) → Chờ Chỉ huy trưởng duyệt
    2. Duyệt khép hồ sơ (Chỉ huy trưởng Ban CHQS cấp xã) → Đã duyệt khép
- **Luồng thay thế:** Không đồng ý khép hồ sơ; Rút đề nghị khép hồ sơ.
- **Hậu điều kiện:** Hồ sơ "Lần đề nghị khép hồ sơ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Đề nghị khép hồ sơ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Lần đề nghị khép hồ sơ" ở chặng "Chờ Chỉ huy trưởng duyệt" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Đề nghị khép hồ sơ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Chờ Chỉ huy trưởng duyệt", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Duyệt khép hồ sơ" thì hồ sơ sang chặng "Đã duyệt khép". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã duyệt khép, Không đồng ý khép, Trợ lý đã rút đề nghị) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-031. Xử lý hồ sơ "Hồ sơ bồi thường thiệt hại"

- **Quy trình:** QT-MCT1-15 — Giải quyết chế độ, chính sách theo hồ sơ từng người (yêu cầu YC-MCT1-026).
- **Tác nhân:** Nhân viên tài chính kiêm hậu cần; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ bồi thường thiệt hại".
- **Luồng chính:**
    1. Tiếp nhận đơn yêu cầu bồi thường (Nhân viên tài chính kiêm hậu cần) → Đã tiếp nhận
    2. Kiểm tra tính hợp lệ (Nhân viên tài chính kiêm hậu cần) → Đã kiểm tra hợp lệ
    3. Lập hồ sơ trình quyết định chi trả (Nhân viên tài chính kiêm hậu cần) → Đã lập hồ sơ trình
    4. Ký quyết định chi trả (Chỉ huy trưởng Ban CHQS cấp xã) → Đã ký quyết định chi trả
- **Luồng thay thế:** Trả lại hồ sơ để lập lại; Khép hồ sơ, không chi trả.
- **Việc làm trong chặng (không đổi chặng):** Ghi nhận đã thu tiền bồi thường.
- **Hậu điều kiện:** Hồ sơ "Hồ sơ bồi thường thiệt hại" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên tài chính kiêm hậu cần, khi chọn "Tiếp nhận đơn yêu cầu bồi thường" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ bồi thường thiệt hại" ở chặng "Đã tiếp nhận" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Tiếp nhận đơn yêu cầu bồi thường", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã tiếp nhận", Nhân viên tài chính kiêm hậu cần thực hiện "Kiểm tra tính hợp lệ" thì hồ sơ sang chặng "Đã kiểm tra hợp lệ". |
| AC-05 | Khi hồ sơ ở chặng "Đã kiểm tra hợp lệ", Nhân viên tài chính kiêm hậu cần thực hiện "Lập hồ sơ trình quyết định chi trả" thì hồ sơ sang chặng "Đã lập hồ sơ trình". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã ký quyết định chi trả, Đã thu bồi thường, Đã khép, không chi trả) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-032. Xử lý hồ sơ "Bảng thanh toán trợ cấp"

- **Quy trình:** QT-MCT1-16 — Chi trả chế độ theo đợt (yêu cầu YC-MCT1-027).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên tài chính kiêm hậu cần.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Bảng thanh toán trợ cấp".
- **Luồng chính:**
    1. Lập bảng thanh toán (Trợ lý Quân lực) → Đã lập
    2. Chuẩn chi (Chỉ huy trưởng Ban CHQS cấp xã) → Đã chuẩn chi
    3. Chi trả (Nhân viên tài chính kiêm hậu cần) → Đã chi
- **Luồng thay thế:** Huỷ bảng thanh toán.
- **Hậu điều kiện:** Hồ sơ "Bảng thanh toán trợ cấp" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Lập bảng thanh toán" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Bảng thanh toán trợ cấp" ở chặng "Đã lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập bảng thanh toán", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã lập", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Chuẩn chi" thì hồ sơ sang chặng "Đã chuẩn chi". |
| AC-05 | Khi hồ sơ ở chặng "Đã chuẩn chi", Nhân viên tài chính kiêm hậu cần thực hiện "Chi trả" thì hồ sơ sang chặng "Đã chi". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã chi, Đã huỷ) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-033. Xử lý hồ sơ "Phiếu chi"

- **Quy trình:** QT-MCT1-16 — Chi trả chế độ theo đợt (yêu cầu YC-MCT1-027).
- **Tác nhân:** Nhân viên tài chính kiêm hậu cần; Cán bộ tài chính Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Phiếu chi".
- **Luồng chính:**
    1. Ghi phiếu chi (Nhân viên tài chính kiêm hậu cần) → Đã chi
    2. Huỷ phiếu chi (Nhân viên tài chính kiêm hậu cần) → Đã huỷ
- **Luồng thay thế:** Ghi phiếu chi; Huỷ phiếu chi.
- **Hậu điều kiện:** Hồ sơ "Phiếu chi" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên tài chính kiêm hậu cần, khi chọn "Ghi phiếu chi" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Phiếu chi" ở chặng "Đã chi" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi phiếu chi", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã chi", Nhân viên tài chính kiêm hậu cần thực hiện "Huỷ phiếu chi" thì hồ sơ sang chặng "Đã huỷ". |
| AC-05 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã huỷ) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-034. Xử lý hồ sơ "Danh mục, tham số"

- **Quy trình:** QT-MCT1-17 — Mức trợ cấp ngày công theo tỉnh (yêu cầu YC-MCT1-028).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Danh mục, tham số".
- **Luồng chính:**
    1. Cập nhật mức trợ cấp ngày công theo tỉnh (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Chờ duyệt
    2. Duyệt mức (Chỉ huy Bộ CHQS cấp tỉnh) → Đã ghi nhận
- **Luồng thay thế:** Cập nhật mức phụ cấp Thôn đội trưởng theo tỉnh; Trả về sửa; Gửi duyệt lại.
- **Hậu điều kiện:** Hồ sơ "Danh mục, tham số" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Cập nhật mức trợ cấp ngày công theo tỉnh" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Danh mục, tham số" ở chặng "Chờ duyệt" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Cập nhật mức trợ cấp ngày công theo tỉnh", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Chờ duyệt", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Duyệt mức" thì hồ sơ sang chặng "Đã ghi nhận". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã ghi nhận) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-035. Xử lý hồ sơ "Dự toán ngân sách năm"

- **Quy trình:** QT-MCT1-18 — Ngân sách: dự toán, chấp hành, quyết toán (yêu cầu YC-MCT1-029).
- **Tác nhân:** Nhân viên tài chính kiêm hậu cần; Nhân viên văn thư cấp xã; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Dự toán ngân sách năm".
- **Luồng chính:**
    1. Lập dự toán ngân sách năm (Nhân viên tài chính kiêm hậu cần) → Đang lập dự toán
    2. Gửi Uỷ ban nhân dân cấp xã (Nhân viên văn thư cấp xã) → Đã trình cấp có thẩm quyền
    3. Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán (Chỉ huy trưởng Ban CHQS cấp xã) → Đang chấp hành
    4. Khoá sổ, lập quyết toán (Nhân viên tài chính kiêm hậu cần) → Đã khoá sổ, lập quyết toán
    5. Đã nộp báo cáo quyết toán cho Phòng Kinh tế xã (Nhân viên tài chính kiêm hậu cần) → Đã được duyệt quyết toán
- **Luồng thay thế:** Rút về điều chỉnh; Lập bản điều chỉnh dự toán; Bản điều chỉnh đã áp dụng.
- **Việc làm trong chặng (không đổi chặng):** Thêm khoản con; Sửa khoản con; Xoá khoản con; Trình ký tờ trình; Xác nhận UBND đã duyệt dự toán, đính kèm văn bản; Trình ký báo cáo quyết toán; Áp các dòng khoản điều chỉnh vào dự toán năm; Đóng ghi chi dự toán năm cũ; …
- **Hậu điều kiện:** Hồ sơ "Dự toán ngân sách năm" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên tài chính kiêm hậu cần, khi chọn "Lập dự toán ngân sách năm" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Dự toán ngân sách năm" ở chặng "Đang lập dự toán" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập dự toán ngân sách năm", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập dự toán", Nhân viên văn thư cấp xã thực hiện "Gửi Uỷ ban nhân dân cấp xã" thì hồ sơ sang chặng "Đã trình cấp có thẩm quyền". |
| AC-05 | Khi hồ sơ ở chặng "Đã trình cấp có thẩm quyền", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán" thì hồ sơ sang chặng "Đang chấp hành". |
| AC-06 | Bước "Xác nhận UBND đã duyệt dự toán, đính kèm văn bản" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã xác nhận văn bản UBND duyệt dự toán rồi — đang chờ Chỉ huy trưởng bấm "Đối chiếu, chuyển sang chấp hành"». |
| AC-07 | Bước "Xác nhận UBND đã duyệt dự toán, đính kèm văn bản" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã được duyệt quyết toán, Đã áp dụng vào dự toán năm) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-036. Xử lý hồ sơ "Dự toán ngân sách năm"

- **Quy trình:** QT-MCT1-18 — Ngân sách: dự toán, chấp hành, quyết toán (yêu cầu YC-MCT1-029).
- **Tác nhân:** Cán bộ tài chính Bộ CHQS cấp tỉnh; Văn thư Bộ CHQS cấp tỉnh; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Dự toán ngân sách năm".
- **Luồng chính:**
    1. Lập dự toán ngân sách năm (tổng hợp các xã) (Cán bộ tài chính Bộ CHQS cấp tỉnh) → Đang lập dự toán
    2. Gửi Uỷ ban nhân dân cấp tỉnh (Văn thư Bộ CHQS cấp tỉnh) → Đã trình cấp có thẩm quyền
    3. Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán (Chỉ huy Bộ CHQS cấp tỉnh) → Đang chấp hành
    4. Khoá sổ, lập quyết toán (Cán bộ tài chính Bộ CHQS cấp tỉnh) → Đã khoá sổ, lập quyết toán
    5. Báo cáo cơ quan tài chính địa phương, đóng quyết toán (Cán bộ tài chính Bộ CHQS cấp tỉnh) → Đã được duyệt quyết toán
- **Luồng thay thế:** Rút về điều chỉnh; Lập bản điều chỉnh dự toán; Bản điều chỉnh đã áp dụng.
- **Việc làm trong chặng (không đổi chặng):** Thêm khoản con; Sửa khoản con; Xoá khoản con; Trình ký tờ trình; Xác nhận UBND tỉnh đã duyệt dự toán + định mức, đính kèm văn bản; Áp các dòng khoản điều chỉnh vào dự toán năm.
- **Hậu điều kiện:** Hồ sơ "Dự toán ngân sách năm" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Cán bộ tài chính Bộ CHQS cấp tỉnh, khi chọn "Lập dự toán ngân sách năm (tổng hợp các xã)" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Dự toán ngân sách năm" ở chặng "Đang lập dự toán" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập dự toán ngân sách năm (tổng hợp các xã)", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập dự toán", Văn thư Bộ CHQS cấp tỉnh thực hiện "Gửi Uỷ ban nhân dân cấp tỉnh" thì hồ sơ sang chặng "Đã trình cấp có thẩm quyền". |
| AC-05 | Khi hồ sơ ở chặng "Đã trình cấp có thẩm quyền", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán" thì hồ sơ sang chặng "Đang chấp hành". |
| AC-06 | Bước "Xác nhận UBND tỉnh đã duyệt dự toán + định mức, đính kèm văn bản" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã xác nhận văn bản UBND duyệt dự toán rồi — đang chờ Chỉ huy trưởng Bộ CHQS tỉnh bấm "Đối chiếu, chuyển sang chấp hành"». |
| AC-07 | Bước "Xác nhận UBND tỉnh đã duyệt dự toán + định mức, đính kèm văn bản" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã được duyệt quyết toán, Đã áp dụng vào dự toán năm) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-037. Xử lý hồ sơ "Đề nghị cấp kinh phí"

- **Quy trình:** QT-MCT1-18 — Ngân sách: dự toán, chấp hành, quyết toán (yêu cầu YC-MCT1-029).
- **Tác nhân:** Nhân viên tài chính kiêm hậu cần; Cán bộ tài chính Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đề nghị cấp kinh phí".
- **Luồng chính:**
    1. Lập dự trù kinh phí (Nhân viên tài chính kiêm hậu cần) → Dự trù, chờ duyệt
    2. Duyệt dự trù kinh phí (Chỉ huy trưởng Ban CHQS cấp xã) → Đã duyệt dự trù
    3. Chốt số thực tế, lập đề nghị thanh toán (Nhân viên tài chính kiêm hậu cần) → Chờ ký duyệt
    4. Duyệt quyết toán (Chỉ huy trưởng Ban CHQS cấp xã) → Đã duyệt quyết toán
- **Luồng thay thế:** Lập dự trù kinh phí; Duyệt dự trù kinh phí; Chốt số thực tế, lập đề nghị thanh toán; Tự khoá dự trù quá hạn quyết toán; Huỷ dự trù; Thêm dòng khoản; Bớt dòng khoản; Duyệt quyết toán; các bước khác theo bảng bước.
- **Hậu điều kiện:** Hồ sơ "Đề nghị cấp kinh phí" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên tài chính kiêm hậu cần, khi chọn "Lập dự trù kinh phí" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đề nghị cấp kinh phí" ở chặng "Dự trù, chờ duyệt" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập dự trù kinh phí", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Dự trù, chờ duyệt", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Duyệt dự trù kinh phí" thì hồ sơ sang chặng "Đã duyệt dự trù". |
| AC-05 | Khi hồ sơ ở chặng "Đã duyệt dự trù", Nhân viên tài chính kiêm hậu cần thực hiện "Chốt số thực tế, lập đề nghị thanh toán" thì hồ sơ sang chặng "Chờ ký duyệt". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã duyệt quyết toán, Đã huỷ, Đã khoá — quá hạn quyết toán) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-038. Xử lý hồ sơ "Phong trào thi đua"

- **Quy trình:** QT-MCT1-19 — Phong trào thi đua (yêu cầu YC-MCT1-030).
- **Tác nhân:** Chính trị viên Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Phong trào thi đua".
- **Luồng chính:**
    1. Lập phong trào thi đua (Chính trị viên Ban CHQS cấp xã) → Dự thảo
    2. Ghi nhận văn bản phát động phong trào (Chính trị viên Ban CHQS cấp xã) → Đã phát động
    3. Ban hành báo cáo, quyết định tổng kết (Chính trị viên Ban CHQS cấp xã) → Đã sơ kết, tổng kết
- **Luồng thay thế:** Huỷ phong trào thi đua.
- **Việc làm trong chặng (không đổi chặng):** Theo dõi, đôn đốc tiến độ phong trào; Ban hành báo cáo sơ kết giữa đợt; Lập hồ sơ sơ kết, tổng kết phong trào.
- **Hậu điều kiện:** Hồ sơ "Phong trào thi đua" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chính trị viên Ban CHQS cấp xã, khi chọn "Lập phong trào thi đua" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Phong trào thi đua" ở chặng "Dự thảo" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập phong trào thi đua", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Dự thảo", Chính trị viên Ban CHQS cấp xã thực hiện "Ghi nhận văn bản phát động phong trào" thì hồ sơ sang chặng "Đã phát động". |
| AC-05 | Khi hồ sơ ở chặng "Đã phát động", Chính trị viên Ban CHQS cấp xã thực hiện "Ban hành báo cáo, quyết định tổng kết" thì hồ sơ sang chặng "Đã sơ kết, tổng kết". |
| AC-06 | Bước "Lập hồ sơ sơ kết, tổng kết phong trào" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã lập hồ sơ sơ kết, tổng kết cho phong trào này rồi». |
| AC-07 | Bước "Ban hành báo cáo, quyết định tổng kết" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa lập dự thảo báo cáo tổng kết thì chưa ban hành được». |
| AC-08 | Bước "Ghi nhận văn bản phát động phong trào" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã sơ kết, tổng kết, Đã huỷ) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-039. Xử lý hồ sơ "Một lượt đề nghị huỷ quyết định khen thưởng, thu hồi"

- **Quy trình:** QT-MCT1-20 — Khen thưởng (yêu cầu YC-MCT1-031).
- **Tác nhân:** Chính trị viên Ban CHQS cấp xã; Phòng Chính trị, Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Một lượt đề nghị huỷ quyết định khen thưởng, thu hồi".
- **Luồng chính:**
    1. Đề nghị huỷ quyết định khen thưởng (Chính trị viên Ban CHQS cấp xã) → Đã đề nghị huỷ
    2. Ghi quyết định huỷ khen thưởng (Phòng Chính trị, Bộ CHQS cấp tỉnh) → Đã huỷ quyết định khen thưởng
    3. Ghi kết quả thu hồi hiện vật, tiền thưởng (Phòng Chính trị, Bộ CHQS cấp tỉnh) → Đã thu hồi hiện vật, tiền thưởng
- **Hậu điều kiện:** Hồ sơ "Một lượt đề nghị huỷ quyết định khen thưởng, thu hồi" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chính trị viên Ban CHQS cấp xã, khi chọn "Đề nghị huỷ quyết định khen thưởng" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Một lượt đề nghị huỷ quyết định khen thưởng, thu hồi" ở chặng "Đã đề nghị huỷ" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Đề nghị huỷ quyết định khen thưởng", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã đề nghị huỷ", Phòng Chính trị, Bộ CHQS cấp tỉnh thực hiện "Ghi quyết định huỷ khen thưởng" thì hồ sơ sang chặng "Đã huỷ quyết định khen thưởng". |
| AC-05 | Khi hồ sơ ở chặng "Đã huỷ quyết định khen thưởng", Phòng Chính trị, Bộ CHQS cấp tỉnh thực hiện "Ghi kết quả thu hồi hiện vật, tiền thưởng" thì hồ sơ sang chặng "Đã thu hồi hiện vật, tiền thưởng". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã thu hồi hiện vật, tiền thưởng) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-040. Xử lý hồ sơ "Một vòng xử lý hồ sơ khen thưởng ở cấp trên"

- **Quy trình:** QT-MCT1-20 — Khen thưởng (yêu cầu YC-MCT1-031).
- **Tác nhân:** Nhân viên văn thư cấp xã; Phòng Chính trị, Bộ CHQS cấp tỉnh; Chỉ huy Cục Dân quân tự vệ; Chính trị viên Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Một vòng xử lý hồ sơ khen thưởng ở cấp trên".
- **Luồng chính:**
    1. Mở lượt trình lên cấp trên (Nhân viên văn thư cấp xã) → Đã nhận tờ trình
    2. Soạn đề xuất của cơ quan xét, trình người có thẩm quyền (Phòng Chính trị, Bộ CHQS cấp tỉnh) → Cơ quan xét đã có đề xuất
    3. Quyết định khen thưởng của cấp xét đã phát hành (Phòng Chính trị, Bộ CHQS cấp tỉnh) → Đã có quyết định
- **Luồng thay thế:** Trình tiếp hồ sơ lên cấp trên — tờ trình đã phát hành; Ghi nhận quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước từ văn…; Ghi nhận quyết định khen thưởng của Chủ tịch UBND tỉnh từ văn bản đến; Thông báo hồ sơ không đủ điều kiện, trả lại; Khép lượt trình khi đơn vị rút hồ sơ khen thưởng.
- **Việc làm trong chặng (không đổi chặng):** Trình ký tờ trình tiếp hồ sơ lên cấp trên; Trình ký quyết định khen thưởng của cấp xét; Lập hồ sơ trình quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước; Ghi nhận cấp có thẩm quyền từ chối đề nghị của Cục; Trình ký văn bản trình cấp Bộ Quốc phòng, Nhà nước; Văn bản trình cấp Bộ Quốc phòng, Nhà nước đã phát hành; Nối văn bản quyết định của cấp Bộ Quốc phòng, Nhà nước nhận về.
- **Hậu điều kiện:** Hồ sơ "Một vòng xử lý hồ sơ khen thưởng ở cấp trên" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên văn thư cấp xã, khi chọn "Mở lượt trình lên cấp trên" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Một vòng xử lý hồ sơ khen thưởng ở cấp trên" ở chặng "Đã nhận tờ trình" và ghi nhật ký. |
| AC-02 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-03 | Khi hồ sơ ở chặng "Đã nhận tờ trình", Phòng Chính trị, Bộ CHQS cấp tỉnh thực hiện "Soạn đề xuất của cơ quan xét, trình người có thẩm quyền" thì hồ sơ sang chặng "Cơ quan xét đã có đề xuất". |
| AC-04 | Khi hồ sơ ở chặng "Cơ quan xét đã có đề xuất", Phòng Chính trị, Bộ CHQS cấp tỉnh thực hiện "Quyết định khen thưởng của cấp xét đã phát hành" thì hồ sơ sang chặng "Đã có quyết định". |
| AC-05 | Bước "Lập hồ sơ trình quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «lượt này đã lập hồ sơ trình cấp Bộ Quốc phòng, Nhà nước rồi». |
| AC-06 | Bước "Ghi nhận cấp có thẩm quyền từ chối đề nghị của Cục" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «lượt này đã ghi cấp có thẩm quyền từ chối rồi». |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã có quyết định, Đã trình tiếp lên cấp trên, Trả lại, không đủ điều kiện, Đơn vị đã rút hồ sơ) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-041. Xử lý hồ sơ "Hồ sơ khen thưởng"

- **Quy trình:** QT-MCT1-20 — Khen thưởng (yêu cầu YC-MCT1-031).
- **Tác nhân:** Chính trị viên Ban CHQS cấp xã; Nhân viên tài chính kiêm hậu cần.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ khen thưởng".
- **Luồng chính:**
    1. Ghi nhận kết quả bình xét khen thưởng cho cá nhân (Chính trị viên Ban CHQS cấp xã) → Đã bình xét
    2. Lập hồ sơ đề nghị khen thưởng (Chính trị viên Ban CHQS cấp xã) → Đã lập hồ sơ đề nghị
    3. Ghi nhận biên bản họp hội đồng thi đua - khen thưởng (Chính trị viên Ban CHQS cấp xã) → Hội đồng đã xét
    4. Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh (Chính trị viên Ban CHQS cấp xã) → Cấp uỷ đã quyết nghị
    5. Hồ sơ đã được cấp trên nhận xem xét (Chính trị viên Ban CHQS cấp xã) → Đã trình cấp có thẩm quyền
    6. Lượt xét báo hồ sơ không đủ điều kiện (Chính trị viên Ban CHQS cấp xã) → Cấp trên báo không đủ điều kiện
- **Luồng thay thế:** Ghi nhận kết quả bình xét khen thưởng cho tập thể; Ghi nhận quyết định khen thưởng của Chủ tịch UBND xã từ văn bản đến; Ghi quyết định khen thưởng của thủ trưởng cấp mình; Thông báo cho người được khen, ghi vào hồ sơ; Tổ chức trao tặng, đón nhận; Đóng hồ sơ, không khen thưởng; Rút hồ sơ đã trình, không đề nghị khen nữa; Thông báo kết quả khen thưởng; Chi trả tiền thưởng; Khép hồ sơ đã khen xong; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Đính một thành phần hồ sơ; Gỡ một thành phần hồ sơ; Cấp uỷ không nhất trí; Trình ký tờ trình đề nghị khen thưởng; Công bố hồ sơ đề nghị đã ký.
- **Hậu điều kiện:** Hồ sơ "Hồ sơ khen thưởng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chính trị viên Ban CHQS cấp xã, khi chọn "Ghi nhận kết quả bình xét khen thưởng cho cá nhân" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ khen thưởng" ở chặng "Đã bình xét" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi nhận kết quả bình xét khen thưởng cho cá nhân", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã bình xét", Chính trị viên Ban CHQS cấp xã thực hiện "Lập hồ sơ đề nghị khen thưởng" thì hồ sơ sang chặng "Đã lập hồ sơ đề nghị". |
| AC-05 | Khi hồ sơ ở chặng "Đã lập hồ sơ đề nghị", Chính trị viên Ban CHQS cấp xã thực hiện "Ghi nhận biên bản họp hội đồng thi đua - khen thưởng" thì hồ sơ sang chặng "Hội đồng đã xét". |
| AC-06 | Bước "Ghi nhận biên bản họp hội đồng thi đua - khen thưởng" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa lập hồ sơ đề nghị thì chưa có gì để hội đồng thi đua - khen thưởng xét». |
| AC-07 | Bước "Ghi nhận biên bản họp hội đồng thi đua - khen thưởng" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã ghi nhận biên bản họp hội đồng của hồ sơ này rồi». |
| AC-08 | Bước "Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Hệ thống nhắc hạn và cảnh báo quá hạn theo quy định: Thông báo cho cá nhân, tập thể được khen trong 10 ngày làm việc. |
| AC-10 | Hồ sơ ở chặng kết thúc (Cấp trên báo không đủ điều kiện, Đã khép, không khen thưởng) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-042. Xử lý hồ sơ "Hồ sơ Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng""

- **Quy trình:** QT-MCT1-20 — Khen thưởng (yêu cầu YC-MCT1-031).
- **Tác nhân:** Chính trị viên Ban CHQS cấp xã; Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng"".
- **Luồng chính:**
    1. Lập hồ sơ đề nghị xét tặng Kỷ niệm chương (Chính trị viên Ban CHQS cấp xã) → Đang lập hồ sơ
    2. Gửi đề nghị tặng Kỷ niệm chương (Chính trị viên Ban CHQS cấp xã) → Đã gửi đề nghị
    3. Ghi quyết định tặng Kỷ niệm chương — văn bản đã phát hành (Chỉ huy Cục Dân quân tự vệ) → Đã có quyết định tặng
    4. Đóng hồ sơ Kỷ niệm chương (Chính trị viên Ban CHQS cấp xã) → Đã đóng
- **Luồng thay thế:** Ghi từ chối tặng Kỷ niệm chương — văn bản đã phát hành; Sửa hồ sơ và đề nghị lại.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản quyết định tặng Kỷ niệm chương; Trình ký văn bản từ chối tặng Kỷ niệm chương; Trình ký văn bản đề nghị tặng Kỷ niệm chương; Trình ký văn bản đề nghị lại tặng Kỷ niệm chương.
- **Hậu điều kiện:** Hồ sơ "Hồ sơ Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng"" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chính trị viên Ban CHQS cấp xã, khi chọn "Lập hồ sơ đề nghị xét tặng Kỷ niệm chương" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng"" ở chặng "Đang lập hồ sơ" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập hồ sơ đề nghị xét tặng Kỷ niệm chương", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập hồ sơ", Chính trị viên Ban CHQS cấp xã thực hiện "Gửi đề nghị tặng Kỷ niệm chương" thì hồ sơ sang chặng "Đã gửi đề nghị". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi đề nghị", Chỉ huy Cục Dân quân tự vệ thực hiện "Ghi quyết định tặng Kỷ niệm chương — văn bản đã phát hành" thì hồ sơ sang chặng "Đã có quyết định tặng". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã đóng) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-043. Xử lý hồ sơ "Khiếu nại quyết định kỷ luật"

- **Quy trình:** QT-MCT1-21 — Xử lý kỷ luật dân quân tự vệ (yêu cầu YC-MCT1-032).
- **Tác nhân:** Trợ lý Tác huấn; Nhân viên văn thư cấp xã; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Văn thư Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã; Tư lệnh quân khu.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Khiếu nại quyết định kỷ luật".
- **Luồng chính:**
    1. Ghi nhận đơn khiếu nại quyết định kỷ luật (Trợ lý Tác huấn) → Đang khiếu nại
    2. Thẩm định điều kiện khiếu nại (Trợ lý Tác huấn) → Đã thẩm định điều kiện
    3. Soạn dự thảo quyết định giải quyết khiếu nại (Trợ lý Tác huấn) → Đã dự thảo giải quyết
- **Việc làm trong chặng (không đổi chặng):** Trình ký quyết định giải quyết khiếu nại; Ghi giải quyết khiếu nại — quyết định đã phát hành; Trình ký quyết định giải quyết khiếu nại (quyết định gốc khoản 8); Ghi giải quyết khiếu nại (khoản 8) — quyết định đã phát hành; Ghi quyết định giải quyết khiếu nại đã ký ngoài hệ thống, đính kèm ảnh; Ghi nhận giải quyết khiếu nại của Chủ tịch UBND cấp xã (văn bản đến); Ghi nhận giải quyết khiếu nại của Tư lệnh quân khu (văn bản đến); Ghi nhận giải quyết khiếu nại của tiểu đội trưởng (quyết định nội bộ); …
- **Hậu điều kiện:** Hồ sơ "Khiếu nại quyết định kỷ luật" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Ghi nhận đơn khiếu nại quyết định kỷ luật" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Khiếu nại quyết định kỷ luật" ở chặng "Đang khiếu nại" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi nhận đơn khiếu nại quyết định kỷ luật", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang khiếu nại", Trợ lý Tác huấn thực hiện "Thẩm định điều kiện khiếu nại" thì hồ sơ sang chặng "Đã thẩm định điều kiện". |
| AC-05 | Khi hồ sơ ở chặng "Đã thẩm định điều kiện", Trợ lý Tác huấn thực hiện "Soạn dự thảo quyết định giải quyết khiếu nại" thì hồ sơ sang chặng "Đã dự thảo giải quyết". |
| AC-06 | Bước "Thẩm định điều kiện khiếu nại" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa ghi nhận đơn khiếu nại thì chưa thẩm định được». |
| AC-07 | Bước "Soạn dự thảo quyết định giải quyết khiếu nại" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa thẩm định điều kiện khiếu nại thì chưa soạn dự thảo được». |
| AC-08 | Bước "Ghi quyết định giải quyết khiếu nại đã ký ngoài hệ thống, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-10 | Hồ sơ ở chặng kết thúc (Đã dự thảo giải quyết, Giữ nguyên quyết định, Đã sửa hình thức kỷ luật, Đã huỷ bỏ quyết định kỷ luật) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-044. Xử lý hồ sơ "Lượt trình đề nghị kỷ luật lên cấp có thẩm quyền"

- **Quy trình:** QT-MCT1-21 — Xử lý kỷ luật dân quân tự vệ (yêu cầu YC-MCT1-032).
- **Tác nhân:** Nhân viên văn thư cấp xã; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Văn thư Bộ CHQS cấp tỉnh; Phòng Dân quân tự vệ, quân khu; Văn thư quân khu; Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Lượt trình đề nghị kỷ luật lên cấp có thẩm quyền".
- **Luồng chính:**
    1. Mở lượt trình khi phát hành tờ đề nghị (Nhân viên văn thư cấp xã) → Cấp trên đã nhận, chờ quyết định
    2. Phát hành quyết định kỷ luật (khoản 8) (Văn thư Bộ CHQS cấp tỉnh) → Cấp có thẩm quyền đã quyết định
- **Luồng thay thế:** Phát hành quyết định kỷ luật (khoản 9); Ghi nhận quyết định của Chủ tịch UBND cấp xã từ văn bản đến (khoản 5); Ghi nhận quyết định của người đứng đầu cơ quan, tổ chức từ văn bản…; Ghi nhận văn bản không đồng ý tước danh hiệu (khoản 5); Văn thư cấp trên trả lại tờ đề nghị.
- **Việc làm trong chặng (không đổi chặng):** Trình ký quyết định kỷ luật (khoản 8 — Bộ CHQS cấp tỉnh); Trình ký quyết định kỷ luật (khoản 9 — quân khu).
- **Hậu điều kiện:** Hồ sơ "Lượt trình đề nghị kỷ luật lên cấp có thẩm quyền" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên văn thư cấp xã, khi chọn "Mở lượt trình khi phát hành tờ đề nghị" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Lượt trình đề nghị kỷ luật lên cấp có thẩm quyền" ở chặng "Cấp trên đã nhận, chờ quyết định" và ghi nhật ký. |
| AC-02 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-03 | Khi hồ sơ ở chặng "Cấp trên đã nhận, chờ quyết định", Văn thư Bộ CHQS cấp tỉnh thực hiện "Phát hành quyết định kỷ luật (khoản 8)" thì hồ sơ sang chặng "Cấp có thẩm quyền đã quyết định". |
| AC-04 | Bước "Ghi nhận quyết định của Chủ tịch UBND cấp xã từ văn bản đến (khoản 5)" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-05 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-06 | Hồ sơ ở chặng kết thúc (Cấp có thẩm quyền đã quyết định, Bị trả lại, Bị từ chối) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-045. Xử lý hồ sơ "Vụ việc kỷ luật"

- **Quy trình:** QT-MCT1-21 — Xử lý kỷ luật dân quân tự vệ (yêu cầu YC-MCT1-032).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên văn thư cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Vụ việc kỷ luật".
- **Luồng chính:**
    1. Lập hồ sơ vụ việc kỷ luật (Trợ lý Tác huấn) → Đã lập hồ sơ
    2. Xác minh hành vi vi phạm (Trợ lý Tác huấn) → Đã xác minh
    3. Bước 1/7 — Tự kiểm điểm (Trợ lý Tác huấn) → Đã tự kiểm điểm
    4. Bước 2/7 — Họp kiểm điểm (Trợ lý Tác huấn) → Đã họp kiểm điểm
    5. Bước 4/7 — Lập kết luận vi phạm (Trợ lý Tác huấn) → Kết luận chờ cấp ủy thông qua
    6. Bước 5/7 — Cấp ủy thông qua kết luận (Chỉ huy trưởng Ban CHQS cấp xã) → Cấp ủy đã thông qua kết luận
    7. Bước 6/7 — Hoàn thiện hồ sơ kết luận (Trợ lý Tác huấn) → Đã kết luận, cấp ủy thông qua
    8. Đề xuất hình thức kỷ luật và cấp có thẩm quyền quyết định (Trợ lý Tác huấn) → Đã đề xuất hình thức kỷ luật
    9. Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3) (Nhân viên văn thư cấp xã) → Đã có quyết định kỷ luật
    10. Đối chiếu, công bố quyết định (khoản 5), chuyển K2→K3 (Chỉ huy trưởng Ban CHQS cấp xã) → Đã ra quyết định
    11. Công nhận tiến bộ khi đủ 12 tháng (khiển trách, cảnh cáo) (Trợ lý Tác huấn) → Đã công nhận tiến bộ (K4)
- **Luồng thay thế:** Lập hồ sơ vụ việc kỷ luật của chỉ huy Ban CHQS cơ quan, tổ chức; Mở hồ sơ kỷ luật từ đề nghị ở hồ sơ nguồn; Bước 5/7 — Cấp ủy trả lại kết luận để sửa; Ghi quyết định của tiểu đội trưởng, thuyền trưởng, khẩu đội trưởng…; Đối chiếu, công bố quyết định (khoản 1), chuyển K2→K3; Ghi quyết định của trung đội trưởng, thôn đội trưởng (khoản 2), đính…; Đối chiếu, công bố quyết định (khoản 2), chuyển K2→K3; Ghi quyết định của tiểu đoàn trưởng, hải đoàn trưởng (khoản 4), đính…; Đối chiếu, công bố quyết định (khoản 4), chuyển K2→K3; Công bố quyết định kỷ luật; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Bước 3/7 — Xác minh; Trình ký tờ đề nghị quyết định kỷ luật; Báo cấp trên: Ban CHQS trả lại quyết định kỷ luật, cần ban hành bản…; Trình ký quyết định kỷ luật (khoản 3); Tính lại thời hạn công nhận tiến bộ; Tiếp tục xử lý — về chặng đã dừng; Gia hạn thời hạn xử lý kỷ luật; Bàn giao người/phương tiện/hồ sơ (khoản 5, Điều 32 khoản 3); …
- **Hậu điều kiện:** Hồ sơ "Vụ việc kỷ luật" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Lập hồ sơ vụ việc kỷ luật" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Vụ việc kỷ luật" ở chặng "Đã lập hồ sơ" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập hồ sơ vụ việc kỷ luật", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã lập hồ sơ", Trợ lý Tác huấn thực hiện "Xác minh hành vi vi phạm" thì hồ sơ sang chặng "Đã xác minh". |
| AC-05 | Khi hồ sơ ở chặng "Đã xác minh", Trợ lý Tác huấn thực hiện "Bước 1/7 — Tự kiểm điểm" thì hồ sơ sang chặng "Đã tự kiểm điểm". |
| AC-06 | Bước "Bước 2/7 — Họp kiểm điểm" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa hoàn thành bước tự kiểm điểm thì chưa tổ chức họp kiểm điểm được». |
| AC-07 | Bước "Bước 2/7 — Họp kiểm điểm" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa ghi chủ thể bản tự kiểm điểm thì chưa tổ chức họp kiểm điểm được». |
| AC-08 | Bước "Ghi quyết định của tiểu đội trưởng, thuyền trưởng, khẩu đội trưởng…" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đình chỉ, không xử lý kỷ luật, Đã công nhận tiến bộ (K4)) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-046. Xử lý hồ sơ "Đơn khiếu nại, tố cáo, kiến nghị, phản ánh"

- **Quy trình:** QT-MCT1-22 — Tiếp công dân, giải quyết đơn khiếu nại, tố cáo, kiến nghị, phản ánh (yêu cầu YC-MCT1-033).
- **Tác nhân:** Chính trị viên Ban CHQS cấp xã; Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đơn khiếu nại, tố cáo, kiến nghị, phản ánh".
- **Luồng chính:**
    1. Tiếp nhận đơn (Chính trị viên Ban CHQS cấp xã) → Đã nhận đơn
    2. Xác nhận thụ lý đơn — văn bản thụ lý đã phát hành (Chính trị viên Ban CHQS cấp xã) → Đang giải quyết
    3. Ghi văn bản giải quyết đơn đã phát hành (Trợ lý Quân lực) → Đã giải quyết
    4. Gửi văn bản trả lời cho người viết đơn (Chính trị viên Ban CHQS cấp xã) → Đã trả lời
- **Luồng thay thế:** Nhận đơn gửi từ ứng dụng di động; Nhận đơn tố cáo gửi từ ứng dụng di động; Xác nhận không thụ lý đơn — văn bản không thụ lý đã phát hành; Xác nhận chuyển đơn — văn bản chuyển đơn đã phát hành; Bàn giao đơn cho đơn vị nhận — văn bản chuyển đơn đã phát hành; Tiếp nhận đơn chuyển đến; Trả lại đơn chuyển đến; Tự chuyển đơn theo gợi ý của AI; Rút lại đơn AI đã tự chuyển; Xác nhận không thụ lý khiếu nại, tố cáo — văn bản đã phát hành, báo…; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản phân loại đơn; Ghi gợi ý phân loại của AI; Ghi kết quả xác minh; Trình ký thông báo thụ lý cho người tố cáo; Ghi thông báo thụ lý cho người tố cáo đã phát hành; Trình ký thông báo nội dung tố cáo cho người bị tố cáo; Ghi thông báo nội dung tố cáo cho người bị tố cáo đã phát hành; Trình ký quyết định tạm đình chỉ, đình chỉ, mở lại; …
- **Hậu điều kiện:** Hồ sơ "Đơn khiếu nại, tố cáo, kiến nghị, phản ánh" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chính trị viên Ban CHQS cấp xã, khi chọn "Tiếp nhận đơn" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đơn khiếu nại, tố cáo, kiến nghị, phản ánh" ở chặng "Đã nhận đơn" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Tiếp nhận đơn", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã nhận đơn", Chính trị viên Ban CHQS cấp xã thực hiện "Xác nhận thụ lý đơn — văn bản thụ lý đã phát hành" thì hồ sơ sang chặng "Đang giải quyết". |
| AC-05 | Khi hồ sơ ở chặng "Đang giải quyết", Trợ lý Quân lực thực hiện "Ghi văn bản giải quyết đơn đã phát hành" thì hồ sơ sang chặng "Đã giải quyết". |
| AC-06 | Bước "Rút lại đơn AI đã tự chuyển" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đơn này không do hệ tự chuyển — đơn chuyển bằng văn bản thì chờ đơn vị nhận tiếp nhận hoặc trả lại». |
| AC-07 | Bước "Ghi thông báo thụ lý cho người tố cáo đã phát hành" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã ghi thông báo cho người tố cáo phát hành». |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã trả lời, Đã thông báo, Đã rút đơn) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-047. Xử lý hồ sơ "Danh mục bảo đảm"

- **Quy trình:** QT-MCT1-23 — Nhu cầu, đề nghị bảo đảm vật chất (yêu cầu YC-MCT1-034).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên quân khí kiêm thủ kho; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Danh mục bảo đảm".
- **Luồng chính:**
    1. Lập danh mục bảo đảm (Trợ lý Quân lực) → Đang lập
    2. Đối chiếu tồn thật (Nhân viên quân khí kiêm thủ kho) → Đã đối chiếu tồn
    3. Xác nhận đã báo danh mục lên cấp trên — văn bản báo đã phát hành (Trợ lý Quân lực) → Đã báo lên cấp trên
- **Luồng thay thế:** Gửi lại cho thủ kho; Trả lại cho người lập; Trả lại, chưa ký.
- **Việc làm trong chặng (không đổi chặng):** Thêm dòng danh mục; Ghi chú dòng danh mục; Trình ký văn bản báo danh mục; Tổng hợp danh mục cấp dưới; Nhắc cấp dưới chưa nộp.
- **Hậu điều kiện:** Hồ sơ "Danh mục bảo đảm" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Lập danh mục bảo đảm" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Danh mục bảo đảm" ở chặng "Đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập danh mục bảo đảm", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập", Nhân viên quân khí kiêm thủ kho thực hiện "Đối chiếu tồn thật" thì hồ sơ sang chặng "Đã đối chiếu tồn". |
| AC-05 | Khi hồ sơ ở chặng "Đã đối chiếu tồn", Trợ lý Quân lực thực hiện "Xác nhận đã báo danh mục lên cấp trên — văn bản báo đã phát hành" thì hồ sơ sang chặng "Đã báo lên cấp trên". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã báo lên cấp trên) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-048. Xử lý hồ sơ "Đề nghị trang bị"

- **Quy trình:** QT-MCT1-23 — Nhu cầu, đề nghị bảo đảm vật chất (yêu cầu YC-MCT1-034).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên quân khí kiêm thủ kho.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đề nghị trang bị".
- **Luồng chính:**
    1. Lập đề nghị trang bị (Trợ lý Quân lực) → Đang lập
    2. Xác nhận đã trình cấp trên — văn bản đề nghị đã phát hành (Trợ lý Quân lực) → Đã trình
    3. Ghi nhận quyết định trang bị của cấp trên (Chỉ huy trưởng Ban CHQS cấp xã) → Đã có quyết định
    4. Khép đề nghị — đã nhập kho đủ (Nhân viên quân khí kiêm thủ kho) → Đã nhập kho
- **Luồng thay thế:** Gửi lại cho Chỉ huy trưởng; Trả lại cho người lập; Thu hồi bản đã trình.
- **Việc làm trong chặng (không đổi chặng):** Thêm dòng đề nghị; Bỏ dòng đề nghị; Trình ký văn bản đề nghị trang bị.
- **Hậu điều kiện:** Hồ sơ "Đề nghị trang bị" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Lập đề nghị trang bị" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đề nghị trang bị" ở chặng "Đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập đề nghị trang bị", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập", Trợ lý Quân lực thực hiện "Xác nhận đã trình cấp trên — văn bản đề nghị đã phát hành" thì hồ sơ sang chặng "Đã trình". |
| AC-05 | Khi hồ sơ ở chặng "Đã trình", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ghi nhận quyết định trang bị của cấp trên" thì hồ sơ sang chặng "Đã có quyết định". |
| AC-06 | Bước "Ghi nhận quyết định trang bị của cấp trên" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Đề nghị này đã có quyết định trang bị của cấp trên rồi». |
| AC-07 | Bước "Ghi nhận quyết định trang bị của cấp trên" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã nhập kho) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-049. Xử lý hồ sơ "Đợt mua sắm"

- **Quy trình:** QT-MCT1-24 — Mua sắm trang bị (yêu cầu YC-MCT1-035).
- **Tác nhân:** Nhân viên tài chính kiêm hậu cần; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên quân khí kiêm thủ kho.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt mua sắm".
- **Luồng chính:**
    1. Lập đợt mua sắm (Nhân viên tài chính kiêm hậu cần) → Đang lập
    2. Gắn khoản dự toán đã quyết (Nhân viên tài chính kiêm hậu cần) → Đã gắn dự toán
    3. Ký hợp đồng, chọn nhà thầu (Chỉ huy trưởng Ban CHQS cấp xã) → Đã ký hợp đồng
    4. Nhận hàng (Nhân viên quân khí kiêm thủ kho) → Đã nhận hàng
    5. Thanh toán, quyết toán (Nhân viên tài chính kiêm hậu cần) → Đã thanh toán
- **Luồng thay thế:** Ghi giấy phép trang bị; Ghi giấy phép trang bị hết hạn.
- **Việc làm trong chặng (không đổi chặng):** Thêm dòng mua; Ghi đơn giá dòng mua; Ghi phê duyệt danh mục mua sắm; Trình ký văn bản đề nghị cấp giấy phép trang bị.
- **Hậu điều kiện:** Hồ sơ "Đợt mua sắm" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên tài chính kiêm hậu cần, khi chọn "Lập đợt mua sắm" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt mua sắm" ở chặng "Đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập đợt mua sắm", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập", Nhân viên tài chính kiêm hậu cần thực hiện "Gắn khoản dự toán đã quyết" thì hồ sơ sang chặng "Đã gắn dự toán". |
| AC-05 | Khi hồ sơ ở chặng "Đã gắn dự toán, Đã có giấy phép trang bị", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ký hợp đồng, chọn nhà thầu" thì hồ sơ sang chặng "Đã ký hợp đồng". |
| AC-06 | Bước "Trình ký văn bản đề nghị cấp giấy phép trang bị" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Chưa ghi phê duyệt danh mục mua sắm — chưa đề nghị cấp giấy phép được». |
| AC-07 | Bước "Ký hợp đồng, chọn nhà thầu" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Chưa ghi phê duyệt danh mục mua sắm — chưa ký hợp đồng được». |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã thanh toán) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-050. Xử lý hồ sơ "Phiếu nhập kho"

- **Quy trình:** QT-MCT1-25 — Nhập kho, vào sổ (yêu cầu YC-MCT1-036).
- **Tác nhân:** Nhân viên quân khí kiêm thủ kho; Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Phiếu nhập kho".
- **Luồng chính:**
    1. Lập phiếu nhập kho (Nhân viên quân khí kiêm thủ kho) → Đang lập phiếu
    2. Chuyển sang ghi sổ (Nhân viên quân khí kiêm thủ kho) → Chờ vào sổ
    3. Vào sổ đăng ký (Trợ lý Quân lực) → Đã vào sổ
    4. Ký xác nhận phiếu nhập (Chỉ huy trưởng Ban CHQS cấp xã) → Đã ký xác nhận
- **Việc làm trong chặng (không đổi chặng):** Thêm dòng vào phiếu nhập; Đính ảnh chứng từ nhập kho; Ghi nhận thiếu (biên bản).
- **Hậu điều kiện:** Hồ sơ "Phiếu nhập kho" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên quân khí kiêm thủ kho, khi chọn "Lập phiếu nhập kho" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Phiếu nhập kho" ở chặng "Đang lập phiếu" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập phiếu nhập kho", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập phiếu", Nhân viên quân khí kiêm thủ kho thực hiện "Chuyển sang ghi sổ" thì hồ sơ sang chặng "Chờ vào sổ". |
| AC-05 | Khi hồ sơ ở chặng "Chờ vào sổ", Trợ lý Quân lực thực hiện "Vào sổ đăng ký" thì hồ sơ sang chặng "Đã vào sổ". |
| AC-06 | Bước "Chuyển sang ghi sổ" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa đính ảnh chứng từ nhập kho (phiếu nhập có chữ ký, kèm quyết định trang cấp nếu có)». |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã ký xác nhận) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-051. Xử lý hồ sơ "Phiếu nhập kho trang phục"

- **Quy trình:** QT-MCT1-25 — Nhập kho, vào sổ (yêu cầu YC-MCT1-036).
- **Tác nhân:** Nhân viên quân khí kiêm thủ kho; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Phiếu nhập kho trang phục".
- **Luồng chính:**
    1. Lập phiếu nhập kho trang phục (Nhân viên quân khí kiêm thủ kho) → Đang lập phiếu
    2. Ký xác nhận phiếu nhập, cộng tồn (Chỉ huy trưởng Ban CHQS cấp xã) → Đã ký, đã cộng tồn
- **Việc làm trong chặng (không đổi chặng):** Thêm dòng vào phiếu nhập; Đính ảnh biên bản giao nhận; Ghi nhận thiếu (biên bản).
- **Hậu điều kiện:** Hồ sơ "Phiếu nhập kho trang phục" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên quân khí kiêm thủ kho, khi chọn "Lập phiếu nhập kho trang phục" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Phiếu nhập kho trang phục" ở chặng "Đang lập phiếu" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập phiếu nhập kho trang phục", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập phiếu", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ký xác nhận phiếu nhập, cộng tồn" thì hồ sơ sang chặng "Đã ký, đã cộng tồn". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã ký, đã cộng tồn) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-052. Xử lý hồ sơ "Đợt cấp phát xuống dưới"

- **Quy trình:** QT-MCT1-26 — Cấp phát xuống cấp dưới (yêu cầu YC-MCT1-037).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt cấp phát xuống dưới".
- **Luồng chính:**
    1. Lập đợt cấp phát (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đang lập
    2. Ký lệnh cấp phát (Chỉ huy Bộ CHQS cấp tỉnh) → Đã ký lệnh cấp
    3. Giao hàng (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã giao
    4. Đóng đợt (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã đóng đợt
- **Việc làm trong chặng (không đổi chặng):** Thêm dòng cấp cho xã; Xử lý phần nhận thiếu.
- **Hậu điều kiện:** Hồ sơ "Đợt cấp phát xuống dưới" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Lập đợt cấp phát" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt cấp phát xuống dưới" ở chặng "Đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập đợt cấp phát", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Ký lệnh cấp phát" thì hồ sơ sang chặng "Đã ký lệnh cấp". |
| AC-05 | Khi hồ sơ ở chặng "Đã ký lệnh cấp", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Giao hàng" thì hồ sơ sang chặng "Đã giao". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã đóng đợt) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-053. Xử lý hồ sơ "Trang phục cá nhân"

- **Quy trình:** QT-MCT1-27 — Cấp phát, thu hồi cho người, cho đợt (yêu cầu YC-MCT1-038).
- **Tác nhân:** Nhân viên quân khí kiêm thủ kho.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Trang phục cá nhân".
- **Luồng chính:**
    1. Cấp trang phục cho chiến sĩ (Nhân viên quân khí kiêm thủ kho) → Đã cấp
    2. Cấp đổi trang phục hết niên hạn (Nhân viên quân khí kiêm thủ kho) → Đã cấp đổi
- **Luồng thay thế:** Thu hồi trang phục cá nhân.
- **Hậu điều kiện:** Hồ sơ "Trang phục cá nhân" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên quân khí kiêm thủ kho, khi chọn "Cấp trang phục cho chiến sĩ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Trang phục cá nhân" ở chặng "Đã cấp" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Cấp trang phục cho chiến sĩ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã cấp", Nhân viên quân khí kiêm thủ kho thực hiện "Cấp đổi trang phục hết niên hạn" thì hồ sơ sang chặng "Đã cấp đổi". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã cấp đổi, Đã thu hồi) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-054. Xử lý hồ sơ "Phiếu cấp phát huấn luyện"

- **Quy trình:** QT-MCT1-27 — Cấp phát, thu hồi cho người, cho đợt (yêu cầu YC-MCT1-038).
- **Tác nhân:** Nhân viên quân khí kiêm thủ kho; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên văn thư cấp xã; Chỉ huy Bộ CHQS cấp tỉnh; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Phiếu cấp phát huấn luyện".
- **Luồng chính:**
    1. Lập phiếu cấp phát huấn luyện (Nhân viên quân khí kiêm thủ kho) → Đang lập phiếu
    2. Hoàn tất phiếu (Nhân viên quân khí kiêm thủ kho) → Đã hoàn tất phiếu
    3. Chỉ huy trưởng tự duyệt (Chỉ huy trưởng Ban CHQS cấp xã) → Đã duyệt
    4. Đóng đợt, cập nhật sổ (Nhân viên quân khí kiêm thủ kho) → Đã quyết toán
- **Luồng thay thế:** Gửi Bộ CHQS tỉnh; Duyệt phiếu cấp phát; Không duyệt, trả về sửa phiếu.
- **Việc làm trong chặng (không đổi chặng):** Thêm dòng trang bị; Bỏ dòng trang bị; Trình ký tờ trình phân bổ trang bị huấn luyện; Ghi đã xuất cấp; Trình ký văn bản trả phiếu cấp phát về; Ghi quyết toán dòng trang bị; Ghi người ký nhận vũ khí đã thôi phục vụ.
- **Hậu điều kiện:** Hồ sơ "Phiếu cấp phát huấn luyện" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên quân khí kiêm thủ kho, khi chọn "Lập phiếu cấp phát huấn luyện" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Phiếu cấp phát huấn luyện" ở chặng "Đang lập phiếu" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập phiếu cấp phát huấn luyện", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập phiếu", Nhân viên quân khí kiêm thủ kho thực hiện "Hoàn tất phiếu" thì hồ sơ sang chặng "Đã hoàn tất phiếu". |
| AC-05 | Khi hồ sơ ở chặng "Đã hoàn tất phiếu", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Chỉ huy trưởng tự duyệt" thì hồ sơ sang chặng "Đã duyệt". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã quyết toán) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-055. Xử lý hồ sơ "Phiếu xuất kho trang phục"

- **Quy trình:** QT-MCT1-27 — Cấp phát, thu hồi cho người, cho đợt (yêu cầu YC-MCT1-038).
- **Tác nhân:** Nhân viên quân khí kiêm thủ kho.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Phiếu xuất kho trang phục".
- **Luồng chính:**
    1. Lập phiếu xuất kho theo lệnh cấp phát (Nhân viên quân khí kiêm thủ kho) → Đang lập phiếu
    2. Ký xuất kho, chốt chứng từ (Nhân viên quân khí kiêm thủ kho) → Đã chốt chứng từ
- **Hậu điều kiện:** Hồ sơ "Phiếu xuất kho trang phục" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên quân khí kiêm thủ kho, khi chọn "Lập phiếu xuất kho theo lệnh cấp phát" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Phiếu xuất kho trang phục" ở chặng "Đang lập phiếu" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập phiếu xuất kho theo lệnh cấp phát", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập phiếu", Nhân viên quân khí kiêm thủ kho thực hiện "Ký xuất kho, chốt chứng từ" thì hồ sơ sang chặng "Đã chốt chứng từ". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã chốt chứng từ) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-056. Xử lý hồ sơ "Trang phục, sao mũ, phù hiệu"

- **Quy trình:** QT-MCT1-27 — Cấp phát, thu hồi cho người, cho đợt (yêu cầu YC-MCT1-038).
- **Tác nhân:** Nhân viên quân khí kiêm thủ kho; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Trang phục, sao mũ, phù hiệu".
- **Luồng chính:**
    1. Lập nhu cầu, dự trù trang phục (Nhân viên quân khí kiêm thủ kho) → Đã dự trù
    2. Cấp phát trang phục, sao mũ, phù hiệu (Chỉ huy trưởng Ban CHQS cấp xã) → Đã ký cấp phát
- **Luồng thay thế:** Huỷ bản dự trù lập sai; Không ký, trả lại vì dự trù không đúng.
- **Hậu điều kiện:** Hồ sơ "Trang phục, sao mũ, phù hiệu" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên quân khí kiêm thủ kho, khi chọn "Lập nhu cầu, dự trù trang phục" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Trang phục, sao mũ, phù hiệu" ở chặng "Đã dự trù" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập nhu cầu, dự trù trang phục", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã dự trù", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Cấp phát trang phục, sao mũ, phù hiệu" thì hồ sơ sang chặng "Đã ký cấp phát". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã ký cấp phát, Đã huỷ) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-057. Xử lý hồ sơ "Trang bị, phương tiện"

- **Quy trình:** QT-MCT1-28 — Theo dõi tình trạng, bảo dưỡng, sửa chữa trang bị (yêu cầu YC-MCT1-039).
- **Tác nhân:** Trợ lý Quân lực; Nhân viên quân khí kiêm thủ kho; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Trang bị, phương tiện".
- **Luồng chính:**
    1. Trang cấp, đăng ký số hiệu vũ khí (Trợ lý Quân lực) → Khả dụng
    2. Loại khỏi sổ theo đợt thanh lý (Chỉ huy trưởng Ban CHQS cấp xã) → Đã thanh lý, loại biên
- **Luồng thay thế:** Lập phiếu đưa đi bảo dưỡng, sửa chữa; Duyệt đưa đi bảo dưỡng, sửa chữa; Không duyệt, trả về kho; Nhận về từ bảo dưỡng; Khai báo mất, hư hỏng; Xác minh có sự cố — do lỗi cá nhân; Xác minh có sự cố — bất khả kháng; Xác minh nhầm, trả về khả dụng; Đăng ký bổ sung khoản thừa từ kiểm kê; Vào sổ từ phiếu nhập (chờ ký); các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Đăng ký, lập sổ số hiệu vũ khí; Trình ký văn bản báo tỉnh việc mất vũ khí, đạn, vật liệu nổ; Báo tỉnh việc mất vũ khí, đạn, vật liệu nổ; Đề nghị xử lý kỷ luật người làm mất, hỏng; Giao trang bị về đơn vị nhận theo quyết định giải thể.
- **Hậu điều kiện:** Hồ sơ "Trang bị, phương tiện" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Trang cấp, đăng ký số hiệu vũ khí" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Trang bị, phương tiện" ở chặng "Khả dụng" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Trang cấp, đăng ký số hiệu vũ khí", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Khả dụng, Chờ loại biên", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Loại khỏi sổ theo đợt thanh lý" thì hồ sơ sang chặng "Đã thanh lý, loại biên". |
| AC-05 | Bước "Trình ký văn bản báo tỉnh việc mất vũ khí, đạn, vật liệu nổ" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã báo Bộ CHQS tỉnh việc mất khoản này». |
| AC-06 | Bước "Báo tỉnh việc mất vũ khí, đạn, vật liệu nổ" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã báo Bộ CHQS tỉnh việc mất khoản này». |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã thanh lý, loại biên) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-058. Xử lý hồ sơ "Sự cố trang phục"

- **Quy trình:** QT-MCT1-29 — Sự cố mất, hỏng, bồi thường (yêu cầu YC-MCT1-040).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên quân khí kiêm thủ kho.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Sự cố trang phục".
- **Luồng chính:**
    1. Báo mất, hỏng trang phục (Trợ lý Quân lực) → Đã báo, chờ quyết định
    2. Chính đáng — cho cấp lại (Chỉ huy trưởng Ban CHQS cấp xã) → Chờ cấp lại
    3. Xác nhận đã cấp lại (Nhân viên quân khí kiêm thủ kho) → Đã cấp lại
- **Luồng thay thế:** Không chính đáng — phải bồi thường; Ghi đã nộp tiền bồi thường.
- **Việc làm trong chặng (không đổi chặng):** Đề nghị xử lý kỷ luật người làm mất, hỏng trang phục.
- **Hậu điều kiện:** Hồ sơ "Sự cố trang phục" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Báo mất, hỏng trang phục" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Sự cố trang phục" ở chặng "Đã báo, chờ quyết định" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Báo mất, hỏng trang phục", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã báo, chờ quyết định", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Chính đáng — cho cấp lại" thì hồ sơ sang chặng "Chờ cấp lại". |
| AC-05 | Khi hồ sơ ở chặng "Chờ cấp lại", Nhân viên quân khí kiêm thủ kho thực hiện "Xác nhận đã cấp lại" thì hồ sơ sang chặng "Đã cấp lại". |
| AC-06 | Bước "Ghi đã nộp tiền bồi thường" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa có số tiền phải bồi thường — Chỉ huy trưởng chưa ghi số phải đền». |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã cấp lại, Phải bồi thường) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-059. Xử lý hồ sơ "Dòng đếm kiểm kê"

- **Quy trình:** QT-MCT1-30 — Kiểm kê (yêu cầu YC-MCT1-041).
- **Tác nhân:** Nhân viên quân khí kiêm thủ kho.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Dòng đếm kiểm kê".
- **Luồng chính:**
    1. Ghi kết quả đếm một khoản (Nhân viên quân khí kiêm thủ kho) → Đã ghi kết quả đếm
    2. Ghi nhận đã xử lý chênh lệch (Nhân viên quân khí kiêm thủ kho) → Đã xử lý chênh lệch
- **Việc làm trong chặng (không đổi chặng):** Sửa kết quả đếm.
- **Hậu điều kiện:** Hồ sơ "Dòng đếm kiểm kê" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên quân khí kiêm thủ kho, khi chọn "Ghi kết quả đếm một khoản" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Dòng đếm kiểm kê" ở chặng "Đã ghi kết quả đếm" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi kết quả đếm một khoản", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ghi kết quả đếm", Nhân viên quân khí kiêm thủ kho thực hiện "Ghi nhận đã xử lý chênh lệch" thì hồ sơ sang chặng "Đã xử lý chênh lệch". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã xử lý chênh lệch) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-060. Xử lý hồ sơ "Đợt kiểm kê"

- **Quy trình:** QT-MCT1-30 — Kiểm kê (yêu cầu YC-MCT1-041).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên quân khí kiêm thủ kho; Nhân viên văn thư cấp xã; Chỉ huy Bộ CHQS cấp tỉnh; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt kiểm kê".
- **Luồng chính:**
    1. Mở đợt kiểm kê (Chỉ huy trưởng Ban CHQS cấp xã) → Đang kiểm kê
    2. Gửi Bộ CHQS tỉnh (Nhân viên văn thư cấp xã) → Chờ tỉnh duyệt
    3. Duyệt kết quả kiểm kê (Chỉ huy Bộ CHQS cấp tỉnh) → Đã duyệt
- **Luồng thay thế:** Không duyệt, trả về kiểm kê lại.
- **Việc làm trong chặng (không đổi chặng):** Trình ký tờ trình kết quả kiểm kê; Trình ký văn bản trả về kết quả kiểm kê.
- **Hậu điều kiện:** Hồ sơ "Đợt kiểm kê" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Mở đợt kiểm kê" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt kiểm kê" ở chặng "Đang kiểm kê" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở đợt kiểm kê", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang kiểm kê", Nhân viên văn thư cấp xã thực hiện "Gửi Bộ CHQS tỉnh" thì hồ sơ sang chặng "Chờ tỉnh duyệt". |
| AC-05 | Khi hồ sơ ở chặng "Chờ tỉnh duyệt", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Duyệt kết quả kiểm kê" thì hồ sơ sang chặng "Đã duyệt". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã duyệt) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-061. Xử lý hồ sơ "Đợt thu hồi, thanh lý"

- **Quy trình:** QT-MCT1-31 — Thu hồi, thanh lý, loại biên (yêu cầu YC-MCT1-042).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên quân khí kiêm thủ kho; Nhân viên văn thư cấp xã; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt thu hồi, thanh lý".
- **Luồng chính:**
    1. Lập đợt thu hồi, thanh lý (Chỉ huy trưởng Ban CHQS cấp xã) → Đang lập danh mục
    2. Gửi đề nghị thanh lý lên tỉnh (Nhân viên văn thư cấp xã) → Đã gửi tỉnh
    3. Nhận quyết định thanh lý, đính kèm ảnh (Nhân viên quân khí kiêm thủ kho) → Đã có quyết định thanh lý
    4. Loại khỏi trang bị cả đợt (Chỉ huy trưởng Ban CHQS cấp xã) → Đã loại biên
- **Luồng thay thế:** Chuyển đề nghị thanh lý lên cấp có thẩm quyền.
- **Việc làm trong chặng (không đổi chặng):** Thêm khoản vào đợt; Trình ký tờ trình thanh, xử lý.
- **Hậu điều kiện:** Hồ sơ "Đợt thu hồi, thanh lý" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Lập đợt thu hồi, thanh lý" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt thu hồi, thanh lý" ở chặng "Đang lập danh mục" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập đợt thu hồi, thanh lý", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập danh mục", Nhân viên văn thư cấp xã thực hiện "Gửi đề nghị thanh lý lên tỉnh" thì hồ sơ sang chặng "Đã gửi tỉnh". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi tỉnh, Tỉnh đã chuyển lên", Nhân viên quân khí kiêm thủ kho thực hiện "Nhận quyết định thanh lý, đính kèm ảnh" thì hồ sơ sang chặng "Đã có quyết định thanh lý". |
| AC-06 | Bước "Nhận quyết định thanh lý, đính kèm ảnh" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Đợt chưa ghi loại tài sản — chưa xét được ai có thẩm quyền quyết thanh lý». |
| AC-07 | Bước "Loại khỏi trang bị cả đợt" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Chưa có quyết định thanh lý của cấp có thẩm quyền». |
| AC-08 | Bước "Nhận quyết định thanh lý, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-10 | Hồ sơ ở chặng kết thúc (Đã loại biên) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-062. Xử lý hồ sơ "Báo cáo định kỳ, đột xuất"

- **Quy trình:** QT-MCT1-32 — Báo cáo định kỳ (yêu cầu YC-MCT1-043).
- **Tác nhân:** Trợ lý Tác huấn; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Báo cáo định kỳ, đột xuất".
- **Luồng chính:**
    1. Lập báo cáo định kỳ (Trợ lý Tác huấn) → Dự thảo
    2. Gửi báo cáo (Trợ lý Tác huấn) → Đã gửi
    3. Tiếp nhận báo cáo (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Cấp trên đã tiếp nhận
- **Luồng thay thế:** Trả lại đề nghị điều chỉnh; Gửi lại báo cáo.
- **Việc làm trong chặng (không đổi chặng):** Ghi chỉ tiêu báo cáo; Tổng hợp báo cáo cấp dưới; Nhắc đơn vị chưa nộp; Đánh dấu báo cáo quá hạn nộp; Trình ký văn bản báo cáo định kỳ; Bổ sung phụ lục, ghi chú; Góp ý báo cáo; Trình ký văn bản trả lại báo cáo.
- **Hậu điều kiện:** Hồ sơ "Báo cáo định kỳ, đột xuất" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Lập báo cáo định kỳ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Báo cáo định kỳ, đột xuất" ở chặng "Dự thảo" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập báo cáo định kỳ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Dự thảo", Trợ lý Tác huấn thực hiện "Gửi báo cáo" thì hồ sơ sang chặng "Đã gửi". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Tiếp nhận báo cáo" thì hồ sơ sang chặng "Cấp trên đã tiếp nhận". |
| AC-06 | Bước "Đánh dấu báo cáo quá hạn nộp" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «báo cáo không có hạn nộp nào đang chạy». |
| AC-07 | Bước "Đánh dấu báo cáo quá hạn nộp" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «báo cáo đã gửi — không còn hạn nộp nào chạy». |
| AC-08 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-09 | Hồ sơ ở chặng kết thúc (Cấp trên đã tiếp nhận) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-063. Xử lý hồ sơ "Báo cáo đột xuất"

- **Quy trình:** QT-MCT1-33 — Báo cáo đột xuất (yêu cầu YC-MCT1-044).
- **Tác nhân:** Trợ lý Tác huấn; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Báo cáo đột xuất".
- **Luồng chính:**
    1. Lập báo cáo đột xuất (Trợ lý Tác huấn) → Dự thảo
    2. Gửi báo cáo đột xuất (Trợ lý Tác huấn) → Đã gửi
    3. Tiếp nhận báo cáo đột xuất (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Cấp trên đã tiếp nhận
- **Luồng thay thế:** Trả lại báo cáo đột xuất.
- **Việc làm trong chặng (không đổi chặng):** Soạn nội dung báo cáo; Trình ký văn bản báo cáo đột xuất; Đánh dấu báo cáo đột xuất quá hạn trả; Góp ý báo cáo đột xuất; Trình ký văn bản trả lại báo cáo đột xuất.
- **Hậu điều kiện:** Hồ sơ "Báo cáo đột xuất" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Lập báo cáo đột xuất" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Báo cáo đột xuất" ở chặng "Dự thảo" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập báo cáo đột xuất", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Dự thảo, Cấp trên trả lại", Trợ lý Tác huấn thực hiện "Gửi báo cáo đột xuất" thì hồ sơ sang chặng "Đã gửi". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Tiếp nhận báo cáo đột xuất" thì hồ sơ sang chặng "Cấp trên đã tiếp nhận". |
| AC-06 | Bước "Trình ký văn bản báo cáo đột xuất" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «dự thảo chưa có nội dung — chưa trình ký được». |
| AC-07 | Bước "Đánh dấu báo cáo đột xuất quá hạn trả" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «báo cáo không có hạn trả nào đang chạy». |
| AC-08 | Hồ sơ ở chặng kết thúc (Cấp trên đã tiếp nhận) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT1-064. Xử lý hồ sơ "Yêu cầu báo cáo cấp trên"

- **Quy trình:** QT-MCT1-33 — Báo cáo đột xuất (yêu cầu YC-MCT1-044).
- **Tác nhân:** Chính trị viên Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Yêu cầu báo cáo cấp trên".
- **Luồng chính:**
    1. Xem bảng bước.
- **Luồng thay thế:** Cập nhật trạng thái theo dõi — đã phản hồi.
- **Việc làm trong chặng (không đổi chặng):** Gắn văn bản báo cáo đã lập; Từ chối cập nhật trạng thái — chưa phản hồi.
- **Hậu điều kiện:** Hồ sơ "Yêu cầu báo cáo cấp trên" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-02 | Hồ sơ ở chặng kết thúc (Đã phản hồi) không chuyển sang chặng khác. |
| AC-03 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

## 5. Danh sách mẫu báo cáo

Danh sách dưới đây là các mẫu báo cáo của mảng theo văn bản quy định. Cột "Nguồn số liệu" chỉ quy trình giữ số liệu của mẫu; cán bộ tra số liệu trên danh sách, hồ sơ của quy trình đó. Văn bản báo cáo (lời văn, bố cục theo mẫu) do cán bộ soạn, tải lên dạng PDF tại bước trình ký của quy trình Báo cáo định kỳ hoặc Báo cáo đột xuất; bản đã ký lưu trên hệ thống và tải về được. Hệ thống chưa tự dựng bản in theo từng mẫu và chưa tự tạo báo cáo theo lịch; soạn lời văn theo mẫu là chức năng AI-7 (Phụ lục 01, mục III.2.2, giai đoạn 2), với số liệu do nền tảng dữ liệu tính. Riêng mẫu BC-MCT1-01 ở cấp xã: hệ thống tự tính bảng chỉ tiêu (mục 5.1).

| Mã mẫu | Tên báo cáo | Kỳ | Lập → nhận | Căn cứ | Nguồn số liệu | Mã yêu cầu |
|---|---|---|---|---|---|---|
| BC-MCT1-01 | Báo cáo công tác dân quân tự vệ định kỳ (6 mục: tổng quan lực lượng; chất lượng chính trị; thành phần DQTV; phân loại địa bàn cấp xã; thôn, tổ dân phố; bố trí cán bộ Ban CHQS cấp xã) | Tháng, 6 tháng, năm | Xã → tỉnh → quân khu → Cục | Luật DQTV; quy chế làm việc của Cục DQTV; Thông tư số 58/2020/TT-BQP (thời gian chốt số liệu) | QT-MCT1-32, QT-MCT1-01, QT-MCT1-07, QT-MCT1-08 | YC-MCT1-045 |
| BC-MCT1-02 | Báo cáo đột xuất về DQTV theo yêu cầu của cấp trên | Khi có yêu cầu | Cấp dưới → cấp yêu cầu | Luật DQTV | QT-MCT1-33 | YC-MCT1-046 |
| BC-MCT1-03 | Danh sách chiến sĩ DQTV theo đơn vị, loại hình, trạng thái vòng đời | Khi cần; chốt theo kỳ | Ban CHQS cấp xã; tổng hợp lên tỉnh | Luật DQTV; Nghị định số 72/2020/NĐ-CP | QT-MCT1-01 | YC-MCT1-047 |
| BC-MCT1-04 | Danh sách công dân đến tuổi, hết thời hạn nghĩa vụ, đến hạn huấn luyện (tự lập theo vòng đời) | Theo lịch cấu hình | Hệ thống lập cho Ban CHQS cấp xã | Phụ lục 01 mục II.1.1 điểm 11.b | QT-MCT1-01 | YC-MCT1-048 |
| BC-MCT1-05 | Kết quả kỳ tuyển chọn vào DQTV; quyết định kết nạp | Theo kỳ tuyển chọn | Xã → UBND cấp xã; báo tỉnh | Luật DQTV | QT-MCT1-02 | YC-MCT1-049 |
| BC-MCT1-06 | Danh sách công nhận hoàn thành nghĩa vụ tham gia DQTV | Theo đợt | Xã → UBND cấp xã | Luật DQTV | QT-MCT1-03 | YC-MCT1-050 |
| BC-MCT1-07 | Kế hoạch huấn luyện DQTV; bảng điểm danh huấn luyện; báo cáo kết quả huấn luyện, hội thi | Theo đợt; năm | Xã → tỉnh | Luật DQTV | QT-MCT1-12 | YC-MCT1-051 |
| BC-MCT1-08 | Báo cáo kết quả điều động DQTV làm nhiệm vụ; bảng ngày công | Theo lệnh | Xã → tỉnh | Luật DQTV; Nghị định số 72/2020/NĐ-CP | QT-MCT1-13, QT-MCT1-14 | YC-MCT1-052 |
| BC-MCT1-09 | Danh sách hưởng chế độ; bảng thanh toán trợ cấp; phiếu chi | Theo đợt chi | Xã → cơ quan tài chính | Nghị định số 72/2020/NĐ-CP | QT-MCT1-15, QT-MCT1-16 | YC-MCT1-053 |
| BC-MCT1-10 | Dự toán, quyết toán ngân sách công tác DQTV | Năm | Xã → tỉnh; tỉnh → quân khu | Luật Ngân sách nhà nước; Nghị định số 72/2020/NĐ-CP | QT-MCT1-18 | YC-MCT1-054 |
| BC-MCT1-11 | Tờ trình, danh sách đề nghị khen thưởng; báo cáo thành tích tập thể, cá nhân (Mẫu số 02, 03 Nghị định số 98/2023/NĐ-CP) | Theo đợt xét | Cấp dưới → cấp quyết định | Nghị định số 98/2023/NĐ-CP; Thông tư số 93/2024/TT-BQP | QT-MCT1-20, QT-MCT1-19 | YC-MCT1-055 |
| BC-MCT1-12 | Danh sách đề nghị tặng Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng" (Mẫu số 01) | Theo đợt | Tỉnh → quân khu → Cục | Thông tư số 93/2024/TT-BQP, sửa đổi bởi Thông tư số 62/2025/TT-BQP | QT-MCT1-20 | YC-MCT1-056 |
| BC-MCT1-13 | Báo cáo tình hình xử lý kỷ luật DQTV | Năm; khi có yêu cầu | Xã → tỉnh | Luật DQTV | QT-MCT1-21 | YC-MCT1-057 |
| BC-MCT1-14 | Báo cáo tình hình tiếp công dân, giải quyết đơn | Định kỳ theo quy định | Cấp giải quyết → cấp trên | Luật Tiếp công dân; Luật Khiếu nại; Luật Tố cáo | QT-MCT1-22 | YC-MCT1-058 |
| BC-MCT1-15 | Sổ theo dõi vũ khí, trang bị, trang phục; báo cáo tình trạng kỹ thuật | Khi cần; chốt theo kỳ | Xã → tỉnh | Luật DQTV | QT-MCT1-28, QT-MCT1-27, QT-MCT1-25 | YC-MCT1-059 |
| BC-MCT1-16 | Biên bản, báo cáo kết quả kiểm kê | Theo đợt kiểm kê | Xã → tỉnh | Luật DQTV | QT-MCT1-30 | YC-MCT1-060 |
| BC-MCT1-17 | Danh mục bảo đảm vật chất; đề nghị trang bị | Năm; khi có nhu cầu | Xã → tỉnh | Luật DQTV | QT-MCT1-23 | YC-MCT1-061 |

**Lịch và thời gian chốt số liệu.** Thời gian chốt số liệu theo Thông tư số 58/2020/TT-BQP Điều 5: tháng từ ngày 15 tháng trước tới ngày 14 tháng báo cáo; 6 tháng từ 15/12 năm trước tới 14/6; năm từ 15/12 năm trước tới 14/12. Báo cáo theo quy chế riêng của cơ quan (ví dụ quy chế làm việc của Cục DQTV) dùng mốc của quy chế ấy. Báo cáo đã gửi không sửa số liệu chính; bổ sung bằng phụ lục.

### 5.1. Bảng chỉ tiêu tự tính của báo cáo định kỳ cấp xã (BC-MCT1-01)

Trên hồ sơ báo cáo định kỳ của Ban CHQS cấp xã, hệ thống tự tính 24 chỉ tiêu, chia 6 mục, từ dữ liệu của xã. Cán bộ đối chiếu, rồi bấm "Ghi chỉ tiêu báo cáo" để chốt. Số đã chốt được giữ nguyên, dữ liệu nguồn đổi sau đó không làm đổi số đã chốt. Bị cấp trên trả lại thì chốt lại.

| Mục | Chỉ tiêu |
|---|---|
| 1. Tổng quan lực lượng | Số cơ sở DQTV; tổng quân số; năm thứ nhất; năm thứ 2–4; năm thứ 5 trở đi |
| 2. Chất lượng chính trị | Đảng viên; đoàn viên; dân tộc thiểu số; đã phục viên, xuất ngũ; chi bộ, đảng bộ quân sự cấp xã (chưa tính được) |
| 3. Thành phần DQTV | Tại chỗ; cơ động; thường trực; biển; binh chủng; số tổ, tiểu đội, trung đội, đại đội |
| 4. Phân loại địa bàn cấp xã | Phân loại địa bàn quốc phòng (chưa tính được) |
| 5. Thôn, tổ dân phố | Số thôn, tổ dân phố |
| 6. Bố trí cán bộ Ban CHQS cấp xã | Định biên chức danh; đã bố trí; còn thiếu |

Chỉ tiêu chưa tính được hiện "chưa tính được" kèm lý do, không ghi 0. Báo cáo định kỳ cấp tỉnh không có bảng chỉ tiêu; bước "Tổng hợp báo cáo cấp dưới" ghi số đơn vị cấp dưới đã nộp, chưa nộp và danh sách đơn vị chưa nộp. Báo cáo định kỳ lập ở cấp xã và cấp tỉnh.

## 6. Thống kê, bảng điều khiển và xuất dữ liệu

### 6.1. Bảng điều khiển của mảng

| # | Chỉ tiêu |
|---|---|
| 1 | Quân số DQTV theo loại hình (cơ động, tại chỗ, thường trực, binh chủng), theo đơn vị, theo cấp; tỷ lệ so với dân số |
| 2 | Số người theo trạng thái vòng đời: đang thực hiện nghĩa vụ, tạm hoãn, miễn, hoàn thành, đưa ra khỏi danh sách; số sắp đến tuổi, sắp hết thời hạn |
| 3 | Chất lượng chính trị, thành phần (đảng viên, đoàn viên, dân tộc, tôn giáo); bố trí cán bộ Ban CHQS cấp xã |
| 4 | Tiến độ huấn luyện: số đợt theo kế hoạch, đã tổ chức; tỷ lệ tham gia theo điểm danh; kết quả |
| 5 | Điều động: số lệnh, quân số, ngày công theo loại nhiệm vụ |
| 6 | Chế độ chính sách: số hồ sơ theo chặng, quá hạn; số tiền đã chi theo kỳ |
| 7 | Khen thưởng, kỷ luật: số hồ sơ theo hình thức, theo cấp quyết định |
| 8 | Trang bị: số lượng theo tình trạng (khả dụng, đang huy động, bảo dưỡng, sự cố, chờ loại biên); tồn kho |
| 9 | Việc quá hạn, việc đến hạn của mảng theo đơn vị |

Mã yêu cầu: YC-MCT1-062. Lãnh đạo các cấp xem bảng điều khiển tổng hợp của cấp mình và cấp dưới; cấp dưới không xem được số liệu của đơn vị ngang cấp.

### 6.2. Thống kê, tra cứu

- YC-MCT1-063: thống kê nhiều điều kiện trên hồ sơ của mảng; đếm, cộng theo đơn vị, cấp, chặng, kỳ, loại; so sánh giữa các kỳ.
- Danh sách việc đến hạn, quá hạn của mảng theo đơn vị; tự chuyển cấp trên khi quá hạn theo cấu hình (Phụ lục 01, mục II.1.1 điểm 11.b).

### 6.3. Xuất tệp

- YC-MCT1-064: Excel: không có danh sách nào của mảng xuất ra Excel.
- YC-MCT1-065: PDF: văn bản đi đã ký (gồm văn bản báo cáo) lưu dạng PDF, tải về được; hệ thống không tự dựng bản in PDF theo mẫu.
- YC-MCT1-066: nhập hàng loạt từ Excel theo mẫu, kiểm tra và báo lỗi từng dòng trước khi ghi.
- Xuất tệp ghi nhật ký: người xuất, thời điểm, bộ lọc, số dòng. Thời gian xuất không quá 10 giây ở P95 (Phụ lục 01, mục IV).

## 7. Yêu cầu phi chức năng

| Mã | Yêu cầu | Chỉ tiêu | Điểm Phụ lục 01 |
|---|---|---|---|
| YC-MCT1-067 | Hiệu năng | Thao tác thông thường trên Web và API của mảng tối đa 3 giây ở P95; tra cứu nhiều điều kiện, báo cáo tổng hợp, xuất tệp tối đa 10 giây ở P95. | IV, Thời gian phản hồi |
| YC-MCT1-068 | Tải | Đáp ứng 3.000 tài khoản nội bộ, 300 người dùng đồng thời trên toàn hệ thống, đo trên hạ tầng theo BG1.10. | IV, Số người dùng nội bộ; Điều kiện đo hiệu năng |
| YC-MCT1-069 | Sẵn sàng | 99% theo tháng cho phần mềm do Bên B phát triển. | IV, Mức sẵn sàng |
| YC-MCT1-070 | Sao lưu, khôi phục | RPO không quá 24 giờ; RTO không quá 04 giờ. | IV, Sao lưu và khôi phục |
| YC-MCT1-071 | Bảo mật, phân quyền | Phân quyền theo vai, đơn vị, cấp; dữ liệu theo phạm vi đơn vị; đáp ứng TCVN 14423:2026 theo cấp độ được duyệt; kiểm tra theo OWASP ASVS Mức 2. Hồ sơ mật được quản lý trên hệ thống theo danh sách người được đọc; nội dung mật chỉ người được chỉ định xem, mỗi lần xem ghi nhật ký. | IV, Bảo mật; II.1.1 điểm 2 |
| YC-MCT1-072 | Nhật ký | Ghi mọi thao tác thêm, sửa, chuyển chặng, xoá và mọi lần xem dữ liệu nhạy cảm của mảng. | II.1.1 điểm 12 |
| YC-MCT1-073 | Cấu hình không sửa mã | Bước, người xử lý, điều kiện chuyển chặng, thời hạn nhắc việc, lịch báo cáo, mẫu báo cáo của mảng thay đổi được bằng cấu hình; có kiểm tra hợp lệ trước khi áp dụng, quay lui được. | I, Thay đổi thực hiện bằng cấu hình; Danh mục chức năng cấu hình |
| YC-MCT1-074 | Phiên bản quy trình | Mỗi phiên bản quy trình, quy tắc gắn văn bản căn cứ và ngày hiệu lực; hồ sơ lưu phiên bản đã áp dụng. | II.1.1 điểm 10 |
| YC-MCT1-075 | Nơi lưu dữ liệu | Toàn bộ dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định. | IV, Nơi lưu trữ dữ liệu |
| YC-MCT1-076 | Nền tảng | Chrome, Edge hai phiên bản chính gần nhất; Safari, Firefox phiên bản chính mới nhất tại ngày ký Hợp đồng. | IV, Nền tảng hỗ trợ |
| YC-MCT1-077 | Dễ dùng | Giao diện tiếng Việt; nút của bước chỉ hiện khi người dùng được làm; khi bị chặn, hiện lý do bằng lời nghiệp vụ; màn sửa mở sẵn giá trị cũ. | II.1.1 điểm 11.d |
| YC-MCT1-078 | Mất kết nối | Đơn vị mất kết nối với trung tâm vẫn làm việc theo phương án được duyệt tại BG1.4, BG1.10; dữ liệu đồng bộ lại khi có kết nối. | IV, Mô hình triển khai |

## Phụ lục A. Quy trình cần Bên A xác nhận mảng

Các quy trình dưới đây dùng cho nhiều mảng hoặc ranh giới mảng chưa rõ. Bên B xếp tạm như cột "Xếp tạm". Bên A xác nhận hoặc chỉ định lại; việc xếp mảng không đổi chức năng.

| # | Quy trình | Xếp tạm | Lý do |
|---|---|---|---|
| 1 | Kế hoạch, văn kiện; Giao chỉ tiêu hai bậc; Thanh tra, kiểm tra | CTQP (MCT2) | Dùng cho cả ba mảng. Xếp vào CTQP vì Phụ lục 01 đặt "kế hoạch công tác quốc phòng" là chức năng riêng của mảng 2. |
| 2 | Báo cáo định kỳ; Báo cáo đột xuất | DQTV (MCT1) | Dùng cho cả ba mảng; mẫu báo cáo của từng mảng nêu ở tài liệu của mảng ấy. |
| 3 | Ngân sách; Chi trả theo đợt; Mức trợ cấp ngày công | DQTV (MCT1) | Dùng cho cả ba mảng; mỗi mảng là một khoản chi. |
| 4 | Tiếp công dân, giải quyết đơn | DQTV (MCT1) | Dùng cho cả ba mảng; phản ánh từ ứng dụng di động cũng vào đây. |
| 5 | Huấn luyện, diễn tập, tập huấn, hội thi | DQTV (MCT1) | Diễn tập là chức năng riêng của CTQP; huấn luyện là chức năng riêng của DQTV. Một quy trình, loại đợt là tham số. |
| 6 | Mua sắm, nhập kho, cấp phát, bảo dưỡng, kiểm kê, thanh lý | DQTV (MCT1) | Trung tâm GDQP&AN dùng cùng quy trình cho đồ dạy học. |
| 7 | Công nhận, thôi công nhận xã trọng điểm về quốc phòng | CTQP (MCT2) | Căn cứ ở Luật Dân quân tự vệ, nhưng nội dung là công tác quốc phòng địa phương. |
| 8 | Xử lý vi phạm hành chính trong lĩnh vực quốc phòng | CTQP (MCT2) | Phát sinh từ tuyển quân, xuất ngũ (CTQP) và từ điều động DQTV (DQTV). |
| 9 | Lực lượng đóng quân trên địa bàn | CTQP (MCT2) | Việc phối hợp với lực lượng thường trực; có thể thuộc DQTV. |
| 10 | Điều động DQTV trong tình trạng đặc biệt | DQTV (MCT1) | Lực lượng là DQTV, căn cứ ở Luật Quốc phòng; có thể thuộc CTQP. |
| 11 | Sổ đăng ký nghĩa vụ quân sự, đăng ký quân nhân dự bị | DQTV (MCT1, cùng quy trình đăng ký người theo diện) | Nội dung thuộc CTQP; dùng chung một sổ người với DQTV. |
| 12 | Tuyên truyền, phổ biến kiến thức | GDQP&AN (MCT3) | Phổ biến kiến thức QP&AN thuộc GDQP&AN; tuyên truyền về DQTV, NVQS thuộc DQTV, CTQP. |
| 13 | Đào tạo Chỉ huy trưởng Ban CHQS cấp xã; Trình độ đào tạo, bồi dưỡng của cán bộ | DQTV (MCT1) | Có thể coi là đào tạo, bồi dưỡng thuộc GDQP&AN. |

## Phụ lục B. Bảng mã yêu cầu

| Mã | Nhóm | Nội dung | Quy trình | Điểm Phụ lục 01 |
|---|---|---|---|---|
| YC-MCT1-001 | Chức năng chung | Quản lý hồ sơ, dữ liệu nghiệp vụ: Thêm, sửa, tra cứu, lọc hồ sơ của mảng theo đơn vị, cấp, chặng, thời gian. Màn sửa mở sẵn giá trị đang có. Dữ liệu đã có trên hệ thống không bắt nhập lại ở bước, cấp… | Mọi quy trình mục 3.3 | II.1.2, mảng 1, chức năng chung |
| YC-MCT1-002 | Chức năng chung | Lập kế hoạch và theo dõi thực hiện: Lập kế hoạch của mảng, giao chỉ tiêu xuống cấp dưới, theo dõi số thực hiện so với chỉ tiêu theo kỳ. | Kế hoạch, văn kiện; Giao chỉ tiêu (DQTV-SRS-MCT2) | II.1.2, mảng 1, chức năng chung |
| YC-MCT1-003 | Chức năng chung | Quy trình xử lý và phê duyệt: Mỗi hồ sơ đi theo bảng bước mục 3.3: đúng vai, đúng đơn vị, đúng chặng; trình, duyệt, trả lại, từ chối, chuyển tiếp, ký; ghi nhận văn bản ký ngoài hệ thống. Bước, người… | Mọi quy trình mục 3.3 | II.1.2, mảng 1, chức năng chung |
| YC-MCT1-004 | Chức năng chung | Báo cáo theo mẫu quy định: Báo cáo định kỳ, báo cáo đột xuất lập trên hệ thống theo mục 5. Báo cáo định kỳ cấp xã có bảng chỉ tiêu do hệ thống tự tính từ dữ liệu (mục 5.1); cán bộ đối chiếu rồi chốt, số đã chốt giữ nguyên. Báo cáo cấp tỉnh ghi số đơn vị cấp dưới đã nộp, chưa nộp. Văn bản báo cáo do cán bộ soạn, tải lên PDF để trình ký, phát hành; bản đã ký tải về được. | Mục 5, mục 6 | II.1.2, mảng 1, chức năng chung |
| YC-MCT1-005 | Chức năng chung | Thống kê, bảng điều khiển của mảng: Bảng điều khiển riêng của mảng theo các chỉ tiêu tại mục 6.1; lọc theo đơn vị, cấp, kỳ. | Mục 6 | II.1.2, mảng 1, chức năng chung |
| YC-MCT1-006 | Chức năng riêng | Hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV) | QT-MCT1-01, QT-MCT1-02, QT-MCT1-03, QT-MCT1-04, QT-MCT1-05, QT-MCT1-06 | II.1.2, mảng 1, chức năng riêng |
| YC-MCT1-007 | Chức năng riêng | Tổ chức, biên chế đơn vị DQTV | QT-MCT1-07, QT-MCT1-08, QT-MCT1-09, QT-MCT1-10, QT-MCT1-11 | II.1.2, mảng 1, chức năng riêng |
| YC-MCT1-008 | Chức năng riêng | Kế hoạch và kết quả huấn luyện, điểm danh huấn luyện | QT-MCT1-12, QT-MCT1-13, QT-MCT1-14 | II.1.2, mảng 1, chức năng riêng |
| YC-MCT1-009 | Chức năng riêng | Chế độ chính sách | QT-MCT1-15, QT-MCT1-16, QT-MCT1-17, QT-MCT1-18 | II.1.2, mảng 1, chức năng riêng |
| YC-MCT1-010 | Chức năng riêng | Khen thưởng, kỷ luật | QT-MCT1-19, QT-MCT1-20, QT-MCT1-21, QT-MCT1-22 | II.1.2, mảng 1, chức năng riêng |
| YC-MCT1-011 | Chức năng riêng | Trang bị: cấp phát, thu hồi, theo dõi tình trạng | QT-MCT1-23, QT-MCT1-24, QT-MCT1-25, QT-MCT1-26, QT-MCT1-27, QT-MCT1-28, QT-MCT1-29, QT-MCT1-30, QT-MCT1-31 | II.1.2, mảng 1, chức năng riêng |
| YC-MCT1-012 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Đăng ký người theo diện và vòng đời chiến sĩ dân quân tự vệ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-01). | QT-MCT1-01 | II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV); chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-013 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Tuyển chọn vào dân quân tự vệ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-02). | QT-MCT1-02 | II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV); chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-014 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Hoàn thành nghĩa vụ tham gia dân quân tự vệ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-03). | QT-MCT1-03 | II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV); chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-015 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Công nhận hoàn thành nghĩa vụ quân sự tại ngũ cho dân quân thường trực" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-04). | QT-MCT1-04 | II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV); chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-016 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Quyết định về một người" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-05). | QT-MCT1-05 | II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV); chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-017 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Chức vụ của công dân" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-06). | QT-MCT1-06 | II.1.2, mảng 1, chức năng riêng: hồ sơ DQTV theo vòng đời (tuyển chọn, kết nạp, hoạt động, tạm hoãn hoặc miễn, hoàn thành nghĩa vụ, ra khỏi DQTV); chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-018 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Thành lập, tổ chức lại, giải thể tổ chức và đơn vị DQTV" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-07). | QT-MCT1-07 | II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-019 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Kiện toàn tổ chức, bổ nhiệm, miễn nhiệm chỉ huy" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-08). | QT-MCT1-08 | II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-020 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Mở rộng lực lượng dân quân tự vệ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-09). | QT-MCT1-09 | II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-021 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Đào tạo Chỉ huy trưởng Ban CHQS cấp xã" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-10). | QT-MCT1-10 | II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-022 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Trình độ đào tạo, bồi dưỡng của cán bộ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-11). | QT-MCT1-11 | II.1.2, mảng 1, chức năng riêng: tổ chức, biên chế đơn vị DQTV; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-023 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Huấn luyện, diễn tập, tập huấn, hội thi" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-12). | QT-MCT1-12 | II.1.2, mảng 1, chức năng riêng: kế hoạch và kết quả huấn luyện, điểm danh huấn luyện; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-024 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Điều động lực lượng DQTV khi bình thường" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-13). | QT-MCT1-13 | II.1.2, mảng 1, chức năng riêng: kế hoạch và kết quả huấn luyện, điểm danh huấn luyện; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-025 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Điều động DQTV trong tình trạng đặc biệt" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-14). | QT-MCT1-14 | II.1.2, mảng 1, chức năng riêng: kế hoạch và kết quả huấn luyện, điểm danh huấn luyện; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-026 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Giải quyết chế độ, chính sách theo hồ sơ từng người" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-15). | QT-MCT1-15 | II.1.2, mảng 1, chức năng riêng: chế độ chính sách; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-027 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Chi trả chế độ theo đợt" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-16). | QT-MCT1-16 | II.1.2, mảng 1, chức năng riêng: chế độ chính sách; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-028 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Mức trợ cấp ngày công theo tỉnh" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-17). | QT-MCT1-17 | II.1.2, mảng 1, chức năng riêng: chế độ chính sách; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-029 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Ngân sách: dự toán, chấp hành, quyết toán" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-18). | QT-MCT1-18 | II.1.2, mảng 1, chức năng riêng: chế độ chính sách; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-030 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Phong trào thi đua" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-19). | QT-MCT1-19 | II.1.2, mảng 1, chức năng riêng: khen thưởng, kỷ luật; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-031 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Khen thưởng" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-20). | QT-MCT1-20 | II.1.2, mảng 1, chức năng riêng: khen thưởng, kỷ luật; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-032 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Xử lý kỷ luật dân quân tự vệ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-21). | QT-MCT1-21 | II.1.2, mảng 1, chức năng riêng: khen thưởng, kỷ luật; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-033 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Tiếp công dân, giải quyết đơn khiếu nại, tố cáo, kiến nghị, phản ánh" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-22). | QT-MCT1-22 | II.1.2, mảng 1, chức năng riêng: khen thưởng, kỷ luật; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-034 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Nhu cầu, đề nghị bảo đảm vật chất" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-23). | QT-MCT1-23 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-035 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Mua sắm trang bị" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-24). | QT-MCT1-24 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-036 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Nhập kho, vào sổ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-25). | QT-MCT1-25 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-037 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Cấp phát xuống cấp dưới" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-26). | QT-MCT1-26 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-038 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Cấp phát, thu hồi cho người, cho đợt" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-27). | QT-MCT1-27 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-039 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Theo dõi tình trạng, bảo dưỡng, sửa chữa trang bị" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-28). | QT-MCT1-28 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-040 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Sự cố mất, hỏng, bồi thường" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-29). | QT-MCT1-29 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-041 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Kiểm kê" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-30). | QT-MCT1-30 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-042 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Thu hồi, thanh lý, loại biên" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-31). | QT-MCT1-31 | II.1.2, mảng 1, chức năng riêng: trang bị: cấp phát, thu hồi, theo dõi tình trạng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-043 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Báo cáo định kỳ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-32). | QT-MCT1-32 | II.1.2, mảng 1, chức năng riêng: báo cáo theo mẫu quy định; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-044 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Báo cáo đột xuất" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT1-33). | QT-MCT1-33 | II.1.2, mảng 1, chức năng riêng: báo cáo theo mẫu quy định; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT1-045 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-01: Báo cáo công tác dân quân tự vệ định kỳ (6 mục: tổng quan lực lượng; chất lượng chính trị; thành phần DQTV; phân loại địa bàn cấp xã; thôn, tổ dân phố; bố trí cán bộ Ban… | QT-MCT1-32, QT-MCT1-01, QT-MCT1-07, QT-MCT1-08 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-046 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-02: Báo cáo đột xuất về DQTV theo yêu cầu của cấp trên. Kỳ: Khi có yêu cầu. Cấp dưới → cấp yêu cầu. | QT-MCT1-33 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-047 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-03: Danh sách chiến sĩ DQTV theo đơn vị, loại hình, trạng thái vòng đời. Kỳ: Khi cần; chốt theo kỳ. Ban CHQS cấp xã; tổng hợp lên tỉnh. | QT-MCT1-01 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-048 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-04: Danh sách công dân đến tuổi, hết thời hạn nghĩa vụ, đến hạn huấn luyện (tự lập theo vòng đời). Kỳ: Theo lịch cấu hình. Hệ thống lập cho Ban CHQS cấp xã. | QT-MCT1-01 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-049 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-05: Kết quả kỳ tuyển chọn vào DQTV; quyết định kết nạp. Kỳ: Theo kỳ tuyển chọn. Xã → UBND cấp xã; báo tỉnh. | QT-MCT1-02 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-050 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-06: Danh sách công nhận hoàn thành nghĩa vụ tham gia DQTV. Kỳ: Theo đợt. Xã → UBND cấp xã. | QT-MCT1-03 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-051 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-07: Kế hoạch huấn luyện DQTV; bảng điểm danh huấn luyện; báo cáo kết quả huấn luyện, hội thi. Kỳ: Theo đợt; năm. Xã → tỉnh. | QT-MCT1-12 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-052 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-08: Báo cáo kết quả điều động DQTV làm nhiệm vụ; bảng ngày công. Kỳ: Theo lệnh. Xã → tỉnh. | QT-MCT1-13, QT-MCT1-14 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-053 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-09: Danh sách hưởng chế độ; bảng thanh toán trợ cấp; phiếu chi. Kỳ: Theo đợt chi. Xã → cơ quan tài chính. | QT-MCT1-15, QT-MCT1-16 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-054 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-10: Dự toán, quyết toán ngân sách công tác DQTV. Kỳ: Năm. Xã → tỉnh; tỉnh → quân khu. | QT-MCT1-18 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-055 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-11: Tờ trình, danh sách đề nghị khen thưởng; báo cáo thành tích tập thể, cá nhân (Mẫu số 02, 03 Nghị định số 98/2023/NĐ-CP). Kỳ: Theo đợt xét. Cấp dưới → cấp quyết định. | QT-MCT1-20, QT-MCT1-19 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-056 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-12: Danh sách đề nghị tặng Kỷ niệm chương "Vì sự nghiệp vũ trang quần chúng" (Mẫu số 01). Kỳ: Theo đợt. Tỉnh → quân khu → Cục. | QT-MCT1-20 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-057 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-13: Báo cáo tình hình xử lý kỷ luật DQTV. Kỳ: Năm; khi có yêu cầu. Xã → tỉnh. | QT-MCT1-21 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-058 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-14: Báo cáo tình hình tiếp công dân, giải quyết đơn. Kỳ: Định kỳ theo quy định. Cấp giải quyết → cấp trên. | QT-MCT1-22 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-059 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-15: Sổ theo dõi vũ khí, trang bị, trang phục; báo cáo tình trạng kỹ thuật. Kỳ: Khi cần; chốt theo kỳ. Xã → tỉnh. | QT-MCT1-28, QT-MCT1-27, QT-MCT1-25 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-060 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-16: Biên bản, báo cáo kết quả kiểm kê. Kỳ: Theo đợt kiểm kê. Xã → tỉnh. | QT-MCT1-30 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-061 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT1-17: Danh mục bảo đảm vật chất; đề nghị trang bị. Kỳ: Năm; khi có nhu cầu. Xã → tỉnh. | QT-MCT1-23 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT1-062 | Thống kê, bảng điều khiển | Bảng điều khiển riêng của mảng DQTV hiển thị các chỉ tiêu mục 6.1; số liệu theo phạm vi đơn vị của người xem; lọc theo đơn vị, cấp, kỳ; bấm vào con số mở danh sách hồ sơ tương ứng. | Mọi quy trình của mảng | II.1.2 (thống kê, bảng điều khiển của mảng); II.1.1 điểm 7 |
| YC-MCT1-063 | Thống kê, bảng điều khiển | Thống kê nhiều điều kiện trên hồ sơ của mảng: đếm, cộng theo đơn vị, cấp, chặng, kỳ, loại; so sánh giữa các kỳ. | Mọi quy trình của mảng | II.1.2 (thống kê); IV (tra cứu nhiều điều kiện ≤ 10 giây P95) |
| YC-MCT1-064 | Xuất dữ liệu | Excel: không có danh sách nào của mảng xuất ra Excel. | Mọi quy trình của mảng | II.1.2 |
| YC-MCT1-065 | Xuất dữ liệu | PDF: văn bản đi đã ký (gồm văn bản báo cáo) lưu dạng PDF, tải về được; hệ thống không tự dựng bản in PDF theo mẫu. | Mọi quy trình của mảng | II.1.2 |
| YC-MCT1-066 | Xuất dữ liệu | Nhập hàng loạt dữ liệu của mảng từ tệp Excel theo mẫu; kiểm tra, báo lỗi từng dòng trước khi ghi; cảnh báo hồ sơ trùng. | Hồ sơ người, đơn vị, trang bị, đối tượng bồi dưỡng | II.1.1 điểm 11.a |
| YC-MCT1-067 | Phi chức năng | Hiệu năng: Thao tác thông thường trên Web và API của mảng tối đa 3 giây ở P95; tra cứu nhiều điều kiện, báo cáo tổng hợp, xuất tệp tối đa 10 giây ở P95. | Toàn mảng | IV, Thời gian phản hồi |
| YC-MCT1-068 | Phi chức năng | Tải: Đáp ứng 3.000 tài khoản nội bộ, 300 người dùng đồng thời trên toàn hệ thống, đo trên hạ tầng theo BG1.10. | Toàn mảng | IV, Số người dùng nội bộ; Điều kiện đo hiệu năng |
| YC-MCT1-069 | Phi chức năng | Sẵn sàng: 99% theo tháng cho phần mềm do Bên B phát triển. | Toàn mảng | IV, Mức sẵn sàng |
| YC-MCT1-070 | Phi chức năng | Sao lưu, khôi phục: RPO không quá 24 giờ; RTO không quá 04 giờ. | Toàn mảng | IV, Sao lưu và khôi phục |
| YC-MCT1-071 | Phi chức năng | Bảo mật, phân quyền: Phân quyền theo vai, đơn vị, cấp; dữ liệu theo phạm vi đơn vị; đáp ứng TCVN 14423:2026 theo cấp độ được duyệt; kiểm tra theo OWASP ASVS Mức 2. Hồ sơ mật được quản lý trên hệ… | Toàn mảng | IV, Bảo mật; II.1.1 điểm 2 |
| YC-MCT1-072 | Phi chức năng | Nhật ký: Ghi mọi thao tác thêm, sửa, chuyển chặng, xoá và mọi lần xem dữ liệu nhạy cảm của mảng. | Toàn mảng | II.1.1 điểm 12 |
| YC-MCT1-073 | Phi chức năng | Cấu hình không sửa mã: Bước, người xử lý, điều kiện chuyển chặng, thời hạn nhắc việc, lịch báo cáo, mẫu báo cáo của mảng thay đổi được bằng cấu hình; có kiểm tra hợp lệ trước khi áp dụng, quay lui… | Toàn mảng | I, Thay đổi thực hiện bằng cấu hình; Danh mục chức năng cấu hình |
| YC-MCT1-074 | Phi chức năng | Phiên bản quy trình: Mỗi phiên bản quy trình, quy tắc gắn văn bản căn cứ và ngày hiệu lực; hồ sơ lưu phiên bản đã áp dụng. | Toàn mảng | II.1.1 điểm 10 |
| YC-MCT1-075 | Phi chức năng | Nơi lưu dữ liệu: Toàn bộ dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định. | Toàn mảng | IV, Nơi lưu trữ dữ liệu |
| YC-MCT1-076 | Phi chức năng | Nền tảng: Chrome, Edge hai phiên bản chính gần nhất; Safari, Firefox phiên bản chính mới nhất tại ngày ký Hợp đồng. | Toàn mảng | IV, Nền tảng hỗ trợ |
| YC-MCT1-077 | Phi chức năng | Dễ dùng: Giao diện tiếng Việt; nút của bước chỉ hiện khi người dùng được làm; khi bị chặn, hiện lý do bằng lời nghiệp vụ; màn sửa mở sẵn giá trị cũ. | Toàn mảng | II.1.1 điểm 11.d |
| YC-MCT1-078 | Phi chức năng | Mất kết nối: Đơn vị mất kết nối với trung tâm vẫn làm việc theo phương án được duyệt tại BG1.4, BG1.10; dữ liệu đồng bộ lại khi có kết nối. | Toàn mảng | IV, Mô hình triển khai |

