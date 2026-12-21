# ĐẶC TẢ YÊU CẦU PHẦN MỀM — PHÂN HỆ 03 MẢNG CÔNG TÁC: MẢNG 2. CÔNG TÁC QUỐC PHÒNG (CTQP) Ở BỘ, NGÀNH, ĐỊA PHƯƠNG (BG1.2)

| | |
|---|---|
| **Mã tài liệu** | DQTV-SRS-MCT2-v1.0 |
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
| Quy trình nghiệp vụ của mảng | 22 |
| Loại hồ sơ | 31 |
| Bước | 414 |
| Mã yêu cầu | 65 |
| Ca sử dụng | 31 |
| Mẫu báo cáo | 18 |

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
    - QT-MCT2-01. Kế hoạch, văn kiện: lập, thẩm định, phê duyệt, rà soát
    - QT-MCT2-02. Giao chỉ tiêu hai bậc và theo dõi thực hiện
    - QT-MCT2-03. Thanh tra, kiểm tra, giám sát
    - QT-MCT2-04. Chuyển trạng thái sẵn sàng chiến đấu
    - QT-MCT2-05. Tin cảnh báo
    - QT-MCT2-06. Vụ việc ứng phó sự cố, thiên tai, tìm kiếm cứu nạn
    - QT-MCT2-07. Cấp độ phòng thủ dân sự
    - QT-MCT2-08. Xử lý tàu bay không người lái, phương tiện bay siêu nhẹ
    - QT-MCT2-09. Lực lượng đóng quân trên địa bàn
    - QT-MCT2-10. Tuyển quân, giao quân
    - QT-MCT2-11. Tiếp nhận quân nhân xuất ngũ
    - QT-MCT2-12. Sơ tuyển tuyển sinh quân sự
    - QT-MCT2-13. Sắp xếp quân nhân dự bị, phương tiện kỹ thuật dự bị vào đơn vị dự bị động viên
    - QT-MCT2-14. Gọi quân nhân dự bị tập trung huấn luyện, diễn tập, kiểm tra sẵn sàng
    - QT-MCT2-15. Huy động lực lượng dự bị động viên
    - QT-MCT2-16. Sổ phương tiện kỹ thuật dự bị và phương tiện trong phương án phòng thủ dân sự
    - QT-MCT2-17. Sổ cơ sở và dây chuyền động viên công nghiệp
    - QT-MCT2-18. Thông báo quyết định động viên công nghiệp, di chuyển cơ sở
    - QT-MCT2-19. Công trình, đất quốc phòng, doanh trại
    - QT-MCT2-20. Xử lý công trình trong phạm vi bảo vệ công trình quốc phòng, khu quân sự
    - QT-MCT2-21. Công nhận, thôi công nhận xã trọng điểm về quốc phòng
    - QT-MCT2-22. Xử lý vi phạm hành chính trong lĩnh vực quốc phòng
    - 3.4. Quy tắc nghiệp vụ chung
- 4. Ca sử dụng
    - UC-MCT2-001. Xử lý hồ sơ "Kế hoạch, văn kiện"
    - UC-MCT2-002. Xử lý hồ sơ "Điều chỉnh, thu hồi bản giao"
    - UC-MCT2-003. Xử lý hồ sơ "Kết quả trả lên cấp trên"
    - UC-MCT2-004. Xử lý hồ sơ "Bản giao chỉ tiêu, mốc xuống cấp dưới"
    - UC-MCT2-005. Xử lý hồ sơ "Số đạt đã báo"
    - UC-MCT2-006. Xử lý hồ sơ "Cuộc thanh tra, kiểm tra"
    - UC-MCT2-007. Xử lý hồ sơ "Trạng thái sẵn sàng chiến đấu của địa bàn"
    - UC-MCT2-008. Xử lý hồ sơ "Tin cảnh báo, báo động"
    - UC-MCT2-009. Xử lý hồ sơ "Tài sản đã huy động của dân"
    - UC-MCT2-010. Xử lý hồ sơ "Vụ việc ứng phó"
    - UC-MCT2-011. Xử lý hồ sơ "Cấp độ phòng thủ dân sự của vụ việc"
    - UC-MCT2-012. Xử lý hồ sơ "Vụ tàu bay không người lái"
    - UC-MCT2-013. Xử lý hồ sơ "Lực lượng đóng trên địa bàn"
    - UC-MCT2-014. Xử lý hồ sơ "Quyết định gọi nhập ngũ"
    - UC-MCT2-015. Xử lý hồ sơ "Đợt tuyển quân"
    - UC-MCT2-016. Xử lý hồ sơ "Tiếp nhận quân nhân xuất ngũ"
    - UC-MCT2-017. Xử lý hồ sơ "Thí sinh sơ tuyển vào trường Quân đội"
    - UC-MCT2-018. Xử lý hồ sơ "Bản sắp xếp đơn vị dự bị động viên"
    - UC-MCT2-019. Xử lý hồ sơ "Đợt gọi quân nhân dự bị"
    - UC-MCT2-020. Xử lý hồ sơ "Đợt huy động lực lượng dự bị động viên"
    - UC-MCT2-021. Xử lý hồ sơ "Phương tiện trong sổ"
    - UC-MCT2-022. Xử lý hồ sơ "Năng lực trong danh mục"
    - UC-MCT2-023. Xử lý hồ sơ "Cơ sở động viên công nghiệp"
    - UC-MCT2-024. Xử lý hồ sơ "Dây chuyền động viên công nghiệp"
    - UC-MCT2-025. Xử lý hồ sơ "Thực hiện quyết định động viên công nghiệp"
    - UC-MCT2-026. Xử lý hồ sơ "Công trình, đất đai quốc phòng"
    - UC-MCT2-027. Xử lý hồ sơ "Công trình trong phạm vi bảo vệ"
    - UC-MCT2-028. Xử lý hồ sơ "Việc rà Phó chỉ huy trưởng dư sau khi thôi trọng điểm"
    - UC-MCT2-029. Xử lý hồ sơ "Đợt đề nghị xã trọng điểm về quốc phòng"
    - UC-MCT2-030. Xử lý hồ sơ "Đề nghị của xã về xã trọng điểm quốc phòng"
    - UC-MCT2-031. Xử lý hồ sơ "Vụ việc vi phạm hành chính"
- 5. Danh sách mẫu báo cáo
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

Tài liệu đặc tả yêu cầu phần mềm cho mảng công tác Công tác quốc phòng (CTQP) ở bộ, ngành, địa phương thuộc Phân hệ 03 mảng công tác (Phụ lục 01, mục II.1.2). Tài liệu là hạng mục bàn giao BG1.2 (Phụ lục 01, mục VIII), gồm: tác nhân và vai trò; ca sử dụng; quy tắc nghiệp vụ; luồng nghiệp vụ; danh sách mẫu báo cáo; yêu cầu phi chức năng.
Sau khi Bên A phê duyệt, tài liệu là căn cứ xây dựng, kiểm thử và nghiệm thu mảng công tác này.

### 1.2. Phạm vi

- Các quy trình nghiệp vụ riêng của mảng CTQP (mục 3).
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
    - Luật Quốc phòng số 22/2018/QH14, sửa đổi, bổ sung bởi Luật số 98/2025/QH15
    - Nghị định số 168/2018/NĐ-CP về công tác quốc phòng ở bộ, ngành trung ương, địa phương, sửa đổi, bổ sung bởi Nghị định số 220/2025/NĐ-CP; Thông tư số 99/2019/TT-BQP
    - Luật Nghĩa vụ quân sự số 78/2015/QH13; Luật Lực lượng dự bị động viên số 53/2019/QH14, sửa đổi, bổ sung bởi Luật số 98/2025/QH15
    - Luật Phòng thủ dân sự số 18/2023/QH15; Nghị định số 200/2025/NĐ-CP; Thông tư số 111/2025/TT-BQP
    - Luật Quản lý, bảo vệ công trình quốc phòng và khu quân sự số 25/2023/QH15
    - Luật Công nghiệp quốc phòng, an ninh và động viên công nghiệp số 38/2024/QH15
    - Luật Thanh tra số 11/2022/QH15
    - Nghị định số 218/2025/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực quốc phòng
    - Luật Tổ chức chính quyền địa phương số 72/2025/QH15
    - Luật Dân quân tự vệ số 48/2019/QH14 (xã trọng điểm về quốc phòng), sửa đổi, bổ sung bởi Luật số 98/2025/QH15
    - Nghị định số 09/2019/NĐ-CP về chế độ báo cáo của cơ quan hành chính nhà nước; Thông tư số 58/2020/TT-BQP về chế độ báo cáo định kỳ thuộc phạm vi quản lý nhà nước của Bộ Quốc phòng

Khi văn bản quy định thay đổi, quy trình và quy tắc được cập nhật bằng phiên bản cấu hình mới, gắn văn bản căn cứ và ngày hiệu lực (Phụ lục 01, mục II.1.1 điểm 10).

## 2. Tác nhân và vai trò

Tác nhân là người giữ vai trên hệ thống, hoặc hệ thống tự thực hiện. Một người giữ được nhiều vai. Quyền theo vai, theo đơn vị và theo cấp (Phụ lục 01, mục II.1.1 điểm 2). Quy trình chạy ở nhiều cấp thì vai giải theo cấp của hồ sơ.

| # | Tác nhân | Cấp | Số bước tham gia trong mảng |
|---|---|---|---|
| 1 | Trợ lý Tác huấn | Xã | 98 |
| 2 | Chỉ huy trưởng Ban CHQS cấp xã | Xã | 85 |
| 3 | Trợ lý Quân lực | Xã | 75 |
| 4 | Chỉ huy Bộ CHQS cấp tỉnh | Tỉnh | 64 |
| 5 | Ban Dân quân tự vệ | Theo cấp của hồ sơ | 48 |
| 6 | Bộ CHQS cấp tỉnh | Tỉnh | 48 |
| 7 | Nhân viên tài chính kiêm hậu cần | Xã | 16 |
| 8 | Chỉ huy Cục Dân quân tự vệ | Trung ương | 10 |
| 9 | Người đại diện cơ sở động viên công nghiệp | Cơ sở động viên công nghiệp | 8 |
| 10 | Nhân viên văn thư cấp xã | Xã | 4 |
| 11 | Phòng Dân quân tự vệ | Theo cấp của hồ sơ | 3 |
| 12 | quân khu | Quân khu | 3 |
| 13 | Tư lệnh quân khu | Quân khu | 2 |
| 14 | Chính trị viên Ban CHQS cấp xã | Xã | 1 |
| 15 | cán bộ khác được phân quyền | Theo cấp của hồ sơ | 1 |
| 16 | Phòng Kế hoạch tổng hợp | Theo cấp của hồ sơ | 1 |
| 17 | Cục Dân quân tự vệ | Trung ương | 1 |

Người không có tài khoản (Chủ tịch UBND, HĐND, cấp uỷ, cấp có thẩm quyền ngoài hệ thống) tham gia qua văn bản ký ngoài hệ thống; cán bộ trên hệ thống ghi lại kết quả kèm bản chụp.

## 3. Yêu cầu chức năng và quy trình nghiệp vụ

### 3.0. Danh sách quy trình của mảng

| Mã quy trình | Tên quy trình | Nhóm chức năng | Số hồ sơ | Số bước |
|---|---|---|---|---|
| QT-MCT2-01 | Kế hoạch, văn kiện: lập, thẩm định, phê duyệt, rà soát | Kế hoạch công tác quốc phòng theo năm, theo kỳ và theo dõi thực hiện | 1 | 41 |
| QT-MCT2-02 | Giao chỉ tiêu hai bậc và theo dõi thực hiện | Kế hoạch công tác quốc phòng theo năm, theo kỳ và theo dõi thực hiện | 4 | 44 |
| QT-MCT2-03 | Thanh tra, kiểm tra, giám sát | Kế hoạch công tác quốc phòng theo năm, theo kỳ và theo dõi thực hiện | 1 | 13 |
| QT-MCT2-04 | Chuyển trạng thái sẵn sàng chiến đấu | Diễn tập, sẵn sàng chiến đấu, phòng thủ dân sự | 1 | 10 |
| QT-MCT2-05 | Tin cảnh báo | Diễn tập, sẵn sàng chiến đấu, phòng thủ dân sự | 1 | 5 |
| QT-MCT2-06 | Vụ việc ứng phó sự cố, thiên tai, tìm kiếm cứu nạn | Diễn tập, sẵn sàng chiến đấu, phòng thủ dân sự | 2 | 28 |
| QT-MCT2-07 | Cấp độ phòng thủ dân sự | Diễn tập, sẵn sàng chiến đấu, phòng thủ dân sự | 1 | 18 |
| QT-MCT2-08 | Xử lý tàu bay không người lái, phương tiện bay siêu nhẹ | Diễn tập, sẵn sàng chiến đấu, phòng thủ dân sự | 1 | 6 |
| QT-MCT2-09 | Lực lượng đóng quân trên địa bàn | Diễn tập, sẵn sàng chiến đấu, phòng thủ dân sự | 1 | 8 |
| QT-MCT2-10 | Tuyển quân, giao quân | Nghĩa vụ quân sự và lực lượng dự bị động viên | 2 | 24 |
| QT-MCT2-11 | Tiếp nhận quân nhân xuất ngũ | Nghĩa vụ quân sự và lực lượng dự bị động viên | 1 | 12 |
| QT-MCT2-12 | Sơ tuyển tuyển sinh quân sự | Nghĩa vụ quân sự và lực lượng dự bị động viên | 1 | 12 |
| QT-MCT2-13 | Sắp xếp quân nhân dự bị, phương tiện kỹ thuật dự bị vào đơn vị dự bị động viên | Nghĩa vụ quân sự và lực lượng dự bị động viên | 1 | 12 |
| QT-MCT2-14 | Gọi quân nhân dự bị tập trung huấn luyện, diễn tập, kiểm tra sẵn sàng | Nghĩa vụ quân sự và lực lượng dự bị động viên | 1 | 14 |
| QT-MCT2-15 | Huy động lực lượng dự bị động viên | Nghĩa vụ quân sự và lực lượng dự bị động viên | 1 | 12 |
| QT-MCT2-16 | Sổ phương tiện kỹ thuật dự bị và phương tiện trong phương án phòng thủ dân sự | Nghĩa vụ quân sự và lực lượng dự bị động viên | 1 | 11 |
| QT-MCT2-17 | Sổ cơ sở và dây chuyền động viên công nghiệp | Động viên công nghiệp | 3 | 25 |
| QT-MCT2-18 | Thông báo quyết định động viên công nghiệp, di chuyển cơ sở | Động viên công nghiệp | 1 | 15 |
| QT-MCT2-19 | Công trình, đất quốc phòng, doanh trại | Công trình, đất quốc phòng | 1 | 34 |
| QT-MCT2-20 | Xử lý công trình trong phạm vi bảo vệ công trình quốc phòng, khu quân sự | Công trình, đất quốc phòng | 1 | 9 |
| QT-MCT2-21 | Công nhận, thôi công nhận xã trọng điểm về quốc phòng | Xã trọng điểm, xử lý vi phạm | 3 | 29 |
| QT-MCT2-22 | Xử lý vi phạm hành chính trong lĩnh vực quốc phòng | Xã trọng điểm, xử lý vi phạm | 1 | 32 |

Cộng: 22 quy trình, 31 loại hồ sơ, 414 bước.

**Quy trình dùng chung, mô tả ở tài liệu khác:**

| Quy trình | Mô tả tại | Mảng sử dụng thế nào |
|---|---|---|
| Huấn luyện, diễn tập, tập huấn, hội thi | DQTV-SRS-MCT1 | Diễn tập (khu vực phòng thủ, chiến đấu phòng thủ, phòng thủ dân sự): kế hoạch, lực lượng tham gia, kết quả. |
| Thành lập, tổ chức lại, giải thể tổ chức | DQTV-SRS-MCT1 | Ban CHQS cơ quan, tổ chức; Ban CHQS bộ, ngành trung ương. |
| Kiện toàn tổ chức, bổ nhiệm chỉ huy | DQTV-SRS-MCT1 | Chỉ huy Ban CHQS cơ quan, tổ chức. |
| Đăng ký người theo diện | DQTV-SRS-MCT1 | Sổ đăng ký nghĩa vụ quân sự, đăng ký quân nhân dự bị. |
| Quyết định về một người | DQTV-SRS-MCT1 | Tạm hoãn, miễn gọi nhập ngũ; kéo dài độ tuổi; giải ngạch dự bị. |
| Báo cáo định kỳ, đột xuất | DQTV-SRS-MCT1 | Báo cáo công tác quốc phòng tháng, 6 tháng, năm. |
| Thi đua, khen thưởng; xử lý kỷ luật; đơn thư; ngân sách; chế độ chính sách; trang bị | DQTV-SRS-MCT1 | Dùng cùng quy trình, mảng là tham số. |
| Nhiệm vụ trên giao kèm văn bản đến, đi; hồ sơ lưu trữ | DQTV-SRS-DC (BG1.1) | Văn bản giao việc và văn bản khép việc. |

### 3.1. Yêu cầu chức năng chung của mảng

| Mã | Yêu cầu | Đáp ứng bằng |
|---|---|---|
| YC-MCT2-001 | **Quản lý hồ sơ, dữ liệu nghiệp vụ.** Thêm, sửa, tra cứu, lọc hồ sơ của mảng theo đơn vị, cấp, chặng, thời gian. Màn sửa mở sẵn giá trị đang có. Dữ liệu đã có trên hệ thống không bắt nhập lại ở bước, cấp hoặc phân hệ khác. Không xoá hồ sơ đã phát sinh nghiệp vụ; chỉ huỷ hoặc kết thúc có lý do. | Mọi quy trình mục 3.3 |
| YC-MCT2-002 | **Lập kế hoạch và theo dõi thực hiện.** Lập kế hoạch của mảng, giao chỉ tiêu xuống cấp dưới, theo dõi số thực hiện so với chỉ tiêu theo kỳ. | QT-MCT2-01, QT-MCT2-02 |
| YC-MCT2-003 | **Quy trình xử lý và phê duyệt.** Mỗi hồ sơ đi theo bảng bước mục 3.3: đúng vai, đúng đơn vị, đúng chặng; trình, duyệt, trả lại, từ chối, chuyển tiếp, ký; ghi nhận văn bản ký ngoài hệ thống. Bước, người xử lý và điều kiện chuyển chặng cấu hình được bằng tệp cấu hình, không sửa mã nguồn (Phụ lục 01, mục I, đoạn "Cấu hình bằng tệp"). | Mọi quy trình mục 3.3 |
| YC-MCT2-004 | **Báo cáo theo mẫu quy định.** Báo cáo của mảng lập qua quy trình Báo cáo định kỳ, Báo cáo đột xuất dùng chung (SRS-MCT1). Văn bản báo cáo do cán bộ soạn, tải lên PDF để trình ký, phát hành; bản đã ký tải về được. Mảng chưa có bảng chỉ tiêu tự tính. | Mục 5, mục 6 |
| YC-MCT2-005 | **Thống kê, bảng điều khiển của mảng.** Bảng điều khiển riêng của mảng theo các chỉ tiêu tại mục 6.1; lọc theo đơn vị, cấp, kỳ. | Mục 6 |

### 3.2. Yêu cầu chức năng riêng của mảng

| Mã | Yêu cầu (Phụ lục 01, mục II.1.2) | Quy trình đáp ứng |
|---|---|---|
| YC-MCT2-006 | Kế hoạch công tác quốc phòng theo năm và theo kỳ, theo dõi thực hiện | QT-MCT2-01, QT-MCT2-02, QT-MCT2-03 |
| YC-MCT2-007 | Diễn tập: kế hoạch, lực lượng tham gia, kết quả | QT-MCT2-04, QT-MCT2-05, QT-MCT2-06, QT-MCT2-07, QT-MCT2-08, QT-MCT2-09; Huấn luyện, diễn tập (DQTV-SRS-MCT1) |
| YC-MCT2-008 | Công tác quốc phòng tại cơ quan, tổ chức | QT-MCT2-01, QT-MCT2-02, QT-MCT2-03, QT-MCT2-17, QT-MCT2-18; Thành lập tổ chức, Kiện toàn chỉ huy (DQTV-SRS-MCT1) cho Ban CHQS cơ quan, tổ chức |

### 3.3. Đặc tả quy trình nghiệp vụ

Mỗi quy trình gồm: mục đích; căn cứ; tác nhân; với từng loại hồ sơ: các chặng, luồng chính (sơ đồ BPMN dạng rút gọn), bảng bước (luồng đầy đủ: ai làm, từ chặng nào, sang chặng nào, điều kiện chuyển, dữ liệu bắt buộc) và kết quả. Mỗi quy trình có một mã yêu cầu riêng.

### QT-MCT2-01. Kế hoạch, văn kiện: lập, thẩm định, phê duyệt, rà soát

**Mã yêu cầu:** YC-MCT2-009.

**Mục đích.** Lập dự thảo kế hoạch, văn kiện quốc phòng ở mọi cấp (xã, tỉnh, quân khu, Cục, bộ, ngành, cơ quan, tổ chức); thẩm định, cùng ký, trình, phê duyệt, ban hành; tổ chức thực hiện, rà soát, thay thế, hết hiệu lực. Dùng chung cho ba mảng.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: kế hoạch công tác quốc phòng theo năm và theo kỳ, theo dõi thực hiện.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 9, 16, 29, 30, 37, 44); Nghị quyết số 66.12/2026 (Điều 4); Nghị định số 02/2020/NĐ-CP (Điều 4, 5); Luật số 18/2023/QH15 (Điều 12); Nghị định số 30/2020/NĐ-CP (Điều 8, 10, 13, 18, 19, 21); Thông tư số 69/2020/TT-BQP (Điều 7); Luật số 53/2019/QH14 (Điều 10); Nghị định số 13/2014/NĐ-CP (Điều 4); Luật số 49/2024/QH15 (Điều 17, 19, 43); Nghị định số 21/2019/NĐ-CP (Điều 22); và các văn bản khác nêu tại mục 1.4.

**Hồ sơ quy trình quản lý:** *Kế hoạch, văn kiện* (41 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 23 | Soạn dự thảo kế hoạch, văn kiện; Sửa nội dung dự thảo; Ghi thời gian chuyển trạng thái; Ghi quy mô mở rộng |
| Chỉ huy trưởng Ban CHQS cấp xã | 11 | Ghi nhận các bên đã cùng ký; Ký phê duyệt; Triển khai, tổ chức thực hiện; Mở đợt rà soát định kỳ |
| Nhân viên văn thư cấp xã | 3 | Gửi cấp có thẩm quyền; Vào sổ, cấp số và ban hành; Xem nội dung văn kiện mật (văn thư) |
| Chỉ huy Bộ CHQS cấp tỉnh | 3 | Ghi nhận đã thẩm định; Phê duyệt kế hoạch của xã; Trả lại để bổ sung |
| Chỉ huy trưởng Ban CHQS cấp xã, Chính trị viên Ban CHQS cấp xã, cán bộ khác được phân quyền | 1 | Xem nội dung văn kiện mật (người được giao) |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT2-01.1. Hồ sơ "Kế hoạch, văn kiện"

**Các chặng:** Dự thảo · Đã chuyển bản thảo · Đã cùng ký · Đã trình, chờ cấp có thẩm quyền ký · Đã thẩm định, chờ phê duyệt · Đã phê duyệt, ban hành · Đang tổ chức thực hiện · Đang rà soát định kỳ · Hết hiệu lực · Đã bị thay thế · Đã huỷ dự thảo.

**Chặng kết thúc:** Hết hiệu lực · Đã bị thay thế · Đã huỷ dự thảo.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Soạn dự thảo kế hoạch, văn kiện] → *Dự thảo* → [Chuyển Chỉ huy trưởng — đã soạn xong] → *Đã chuyển bản thảo* → [Ký phê duyệt] → *Đã phê duyệt, ban hành* → [Kết thúc kỳ, sơ kết, lưu] → *Hết hiệu lực* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Soạn dự thảo kế hoạch, văn kiện | Trợ lý Tác huấn | (mở hồ sơ) | Dự thảo | Bắt buộc nhập: tên kế hoạch, văn kiện, loại kế hoạch, văn kiện, kỳ, nhiệm vụ được giao |
| 2 | Sửa nội dung dự thảo | Trợ lý Tác huấn | Dự thảo | giữ chặng |  |
| 3 | Ghi thời gian chuyển trạng thái | Trợ lý Tác huấn | Dự thảo, Đã phê duyệt, ban hành, Đang tổ chức thực hiện, Đang rà soát định kỳ | giữ chặng | Làm lặp được |
| 4 | Ghi quy mô mở rộng | Trợ lý Tác huấn | Dự thảo, Đã phê duyệt, ban hành, Đang tổ chức thực hiện, Đang rà soát định kỳ | giữ chặng | Bắt buộc nhập: kế hoạch mở rộng lập cho tình huống nào; Làm lặp được |
| 5 | Nối căn cứ nhiệm vụ | Trợ lý Tác huấn | Dự thảo, Đã phê duyệt, ban hành, Đang tổ chức thực hiện, Đang rà soát định kỳ | giữ chặng |  |
| 6 | Nối vào nhiệm vụ và kế hoạch cấp trên | Trợ lý Tác huấn | Dự thảo | giữ chặng |  |
| 7 | Ghi nhận các bên đã cùng ký | Chỉ huy trưởng Ban CHQS cấp xã | Đã chuyển bản thảo | Đã cùng ký | Bắt buộc nhập: ngày các bên cùng ký chịu trách nhiệm |
| 8 | Đưa dự thảo về sửa | Trợ lý Tác huấn | Đã cùng ký, Đã trình, chờ cấp có thẩm quyền ký, Đã thẩm định, chờ phê duyệt | Dự thảo | Bắt buộc nhập: lý do đưa dự thảo về sửa |
| 9 | Soạn một điều | Trợ lý Tác huấn | Dự thảo | giữ chặng | Làm lặp được |
| 10 | Sửa một điều | Trợ lý Tác huấn | Dự thảo | giữ chặng |  |
| 11 | Chọn lực lượng phối hợp | Trợ lý Tác huấn | Dự thảo | giữ chặng | Làm lặp được |
| 12 | Chuyển Chỉ huy trưởng — đã soạn xong | Trợ lý Tác huấn | Dự thảo | Đã chuyển bản thảo |  |
| 13 | Huỷ dự thảo | Trợ lý Tác huấn | Dự thảo | Đã huỷ dự thảo | Bắt buộc nhập: lý do huỷ dự thảo |
| 14 | Thu bản thảo về để sửa tiếp | Trợ lý Tác huấn | Đã chuyển bản thảo | Dự thảo |  |
| 15 | Trình ký tờ trình văn kiện | Trợ lý Tác huấn | Đã chuyển bản thảo, Đã cùng ký | giữ chặng |  |
| 16 | Ký phê duyệt | Chỉ huy trưởng Ban CHQS cấp xã | Đã chuyển bản thảo | Đã phê duyệt, ban hành |  |
| 17 | Gửi cấp có thẩm quyền | Nhân viên văn thư cấp xã | Đã chuyển bản thảo, Đã cùng ký | Đã trình, chờ cấp có thẩm quyền ký | Bắt buộc nhập: ngày trình Chủ tịch UBND xã ký |
| 18 | Cấp trên trả lại tờ trình kế hoạch về dự thảo | Trợ lý Tác huấn | Đã trình, chờ cấp có thẩm quyền ký | Dự thảo | Bắt buộc nhập: lý do đưa dự thảo về sửa |
| 19 | Ghi nhận đã thẩm định | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình, chờ cấp có thẩm quyền ký | Đã thẩm định, chờ phê duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 20 | Xác nhận phê duyệt, đính kèm ảnh | Trợ lý Tác huấn | Đã trình, chờ cấp có thẩm quyền ký, Đã thẩm định, chờ phê duyệt | Đã phê duyệt, ban hành | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chỉ huy trưởng Bộ CHQS cấp tỉnh, Chủ tịch UBND cấp tỉnh, HĐND cấp xã, HĐND cấp tỉnh, UBND cấp tỉnh, Chủ tịch Hội đồng GDQP&AN cấp xã, Chủ tịch Hội đồng GDQP&AN cấp tỉnh, Chủ tịch Hội đồng GDQP&AN quân khu, Chủ tịch Hội đồng GDQP&AN trung ương, Phó Chủ tịch thường trực Hội đồng GDQP&AN, Thường trực Hội đồng GDQP&AN, Thủ tướng Chính phủ, Người đứng đầu bộ, ngành, Người đứng đầu cơ quan, tổ chức, Các cơ quan cùng ký, Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng, Tư lệnh quân khu, Chỉ huy trưởng Ban CHQS cấp xã; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 21 | Phê duyệt kế hoạch của xã | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình, chờ cấp có thẩm quyền ký | Đã phê duyệt, ban hành | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 22 | Trình ký văn bản trả lại kế hoạch | Trợ lý Tác huấn | Đã trình, chờ cấp có thẩm quyền ký, Đã thẩm định, chờ phê duyệt | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do đưa dự thảo về sửa |
| 23 | Trả lại để bổ sung | Chỉ huy Bộ CHQS cấp tỉnh | Đã trình, chờ cấp có thẩm quyền ký, Đã thẩm định, chờ phê duyệt | Dự thảo |  |
| 24 | Vào sổ, cấp số và ban hành | Nhân viên văn thư cấp xã | Đã phê duyệt, ban hành | giữ chặng | Chặn khi kế hoạch đã ban hành |
| 25 | Ghi văn bản Uỷ ban nhân dân ban hành | Trợ lý Tác huấn | Đã phê duyệt, ban hành | giữ chặng | Chặn khi kế hoạch đã ban hành; Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, HĐND cấp xã, Chủ tịch UBND cấp tỉnh, HĐND cấp tỉnh, UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 26 | Triển khai, tổ chức thực hiện | Chỉ huy trưởng Ban CHQS cấp xã | Đã phê duyệt, ban hành | Đang tổ chức thực hiện | Chặn khi kế hoạch chưa ban hành — văn thư cấp số, ban hành (hoặc ghi văn bản ban hành của Uỷ ban) rồi mới triển khai |
| 27 | Mở đợt rà soát định kỳ | Chỉ huy trưởng Ban CHQS cấp xã | Đang tổ chức thực hiện | Đang rà soát định kỳ |  |
| 28 | Nhắc đến hạn rà soát | Chỉ huy trưởng Ban CHQS cấp xã | Đang tổ chức thực hiện | giữ chặng |  |
| 29 | Chốt số đã đạt của chỉ tiêu cuối kỳ | Chỉ huy trưởng Ban CHQS cấp xã | Đã phê duyệt, ban hành, Đang tổ chức thực hiện, Đang rà soát định kỳ, Hết hiệu lực, Đã bị thay thế | giữ chặng |  |
| 30 | Kết luận rà soát, đặt hạn kế tiếp | Chỉ huy trưởng Ban CHQS cấp xã | Đang rà soát định kỳ | Đang tổ chức thực hiện | Bắt buộc nhập: kết luận đợt rà soát, kết luận đợt rà soát gần nhất; Làm lặp được |
| 31 | Dự kiến một tình huống | Trợ lý Tác huấn | Dự thảo | giữ chặng | Làm lặp được |
| 32 | Sửa tình huống đã dự kiến | Trợ lý Tác huấn | Dự thảo | giữ chặng | Làm lặp được |
| 33 | Gỡ tình huống khỏi kế hoạch | Trợ lý Tác huấn | Dự thảo | giữ chặng | Làm lặp được |
| 34 | Kết thúc kỳ, sơ kết, lưu | Chỉ huy trưởng Ban CHQS cấp xã | Đang tổ chức thực hiện, Đang rà soát định kỳ, Đã phê duyệt, ban hành | Hết hiệu lực | Bắt buộc nhập: ngày hết hiệu lực |
| 35 | Mở bản điều chỉnh | Trợ lý Tác huấn | (mở hồ sơ) | Dự thảo | Bắt buộc nhập: lý do điều chỉnh |
| 36 | Thay bằng bản điều chỉnh | Chỉ huy trưởng Ban CHQS cấp xã | Đang tổ chức thực hiện, Đang rà soát định kỳ | Đã bị thay thế |  |
| 37 | Giao người được xem văn kiện mật | Chỉ huy trưởng Ban CHQS cấp xã | Dự thảo, Đã chuyển bản thảo, Đã cùng ký, Đã trình, chờ cấp có thẩm quyền ký, Đang rà soát định kỳ, Đã thẩm định, chờ phê duyệt, Đã phê duyệt, ban hành, Đang tổ chức thực hiện | giữ chặng | Bắt buộc nhập: người được giao xem văn kiện mật |
| 38 | Xem nội dung văn kiện mật (người soạn) | Trợ lý Tác huấn | Dự thảo, Đã chuyển bản thảo, Đã cùng ký, Đã trình, chờ cấp có thẩm quyền ký, Đang rà soát định kỳ, Đã thẩm định, chờ phê duyệt, Đã phê duyệt, ban hành, Đang tổ chức thực hiện | giữ chặng |  |
| 39 | Xem nội dung văn kiện mật (người ký) | Chỉ huy trưởng Ban CHQS cấp xã | Dự thảo, Đã chuyển bản thảo, Đã cùng ký, Đã trình, chờ cấp có thẩm quyền ký, Đang rà soát định kỳ, Đã thẩm định, chờ phê duyệt, Đã phê duyệt, ban hành, Đang tổ chức thực hiện | giữ chặng |  |
| 40 | Xem nội dung văn kiện mật (văn thư) | Nhân viên văn thư cấp xã | Dự thảo, Đã chuyển bản thảo, Đã cùng ký, Đã trình, chờ cấp có thẩm quyền ký, Đang rà soát định kỳ, Đã thẩm định, chờ phê duyệt, Đã phê duyệt, ban hành, Đang tổ chức thực hiện | giữ chặng |  |
| 41 | Xem nội dung văn kiện mật (người được giao) | Chỉ huy trưởng Ban CHQS cấp xã, Chính trị viên Ban CHQS cấp xã, cán bộ khác được phân quyền | Dự thảo, Đã chuyển bản thảo, Đã cùng ký, Đã trình, chờ cấp có thẩm quyền ký, Đang rà soát định kỳ, Đã thẩm định, chờ phê duyệt, Đã phê duyệt, ban hành, Đang tổ chức thực hiện | giữ chặng |  |

**Kết quả:** hồ sơ "Kế hoạch, văn kiện" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-02. Giao chỉ tiêu hai bậc và theo dõi thực hiện

**Mã yêu cầu:** YC-MCT2-010.

**Mục đích.** Giao chỉ tiêu kế hoạch xuống cấp dưới; cấp dưới nhận, báo kết quả; điều chỉnh, thu hồi bản giao; theo dõi số thực hiện so với chỉ tiêu.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: kế hoạch công tác quốc phòng theo năm và theo kỳ, theo dõi thực hiện.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 30/2020/NĐ-CP (Điều 13, 18, 21); Nghị định số 168/2018/NĐ-CP (Điều 3, 12, 15); Luật số 48/2019/QH14 (Điều 38); Nghị định số 09/2019/NĐ-CP (Điều 12); Quyết định số 23/2018/QĐ-TTg.

**Hồ sơ quy trình quản lý:** *Điều chỉnh, thu hồi bản giao* (17 bước); *Kết quả trả lên cấp trên* (9 bước); *Bản giao chỉ tiêu, mốc xuống cấp dưới* (16 bước); *Số đạt đã báo* (2 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 23 | Mở điều chỉnh, thu hồi; Sửa điều chỉnh, thu hồi; Huỷ điều chỉnh, thu hồi; Trình ký văn bản điều chỉnh |
| Trợ lý Tác huấn | 13 | Văn thư cấp nhận trả lại văn bản điều chỉnh; Văn thư cấp nhận trả lại văn bản thu hồi; Mở đề nghị điều chỉnh; Sửa đề nghị điều chỉnh |
| Chỉ huy trưởng Ban CHQS cấp xã | 6 | Duyệt và trả kết quả lên trên; Trả lại trợ lý sửa; Rút lại để bổ sung; Thay bằng bản mới |
| Trợ lý Quân lực | 2 | Báo số đạt; Thay bằng số khác |

#### QT-MCT2-02.1. Hồ sơ "Điều chỉnh, thu hồi bản giao"

**Các chặng:** Cấp nhận đang soạn đề nghị · Đề nghị đã gửi, chờ cấp giao · Cấp giao đang soạn · Văn bản điều chỉnh bị trả lại · Văn bản thu hồi bị trả lại · Đã điều chỉnh · Đã thu hồi · Cấp giao không chấp nhận đề nghị · Đã huỷ.

**Chặng kết thúc:** Cấp giao không chấp nhận đề nghị · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở điều chỉnh, thu hồi] → *Cấp giao đang soạn* → [Văn bản không chấp nhận được phát hành] → *Cấp giao không chấp nhận đề nghị* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở điều chỉnh, thu hồi | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Cấp giao đang soạn |  |
| 2 | Sửa điều chỉnh, thu hồi | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cấp giao đang soạn, Văn bản điều chỉnh bị trả lại, Văn bản thu hồi bị trả lại | giữ chặng |  |
| 3 | Huỷ điều chỉnh, thu hồi | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cấp giao đang soạn, Văn bản điều chỉnh bị trả lại, Văn bản thu hồi bị trả lại | Đã huỷ |  |
| 4 | Trình ký văn bản điều chỉnh | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cấp giao đang soạn, Văn bản điều chỉnh bị trả lại, Văn bản thu hồi bị trả lại | giữ chặng |  |
| 5 | Trình ký văn bản thu hồi | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cấp giao đang soạn, Văn bản điều chỉnh bị trả lại, Văn bản thu hồi bị trả lại | giữ chặng |  |
| 6 | Văn bản điều chỉnh được phát hành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cấp giao đang soạn, Văn bản điều chỉnh bị trả lại, Văn bản thu hồi bị trả lại | Đã điều chỉnh |  |
| 7 | Văn bản thu hồi được phát hành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cấp giao đang soạn, Văn bản điều chỉnh bị trả lại, Văn bản thu hồi bị trả lại | Đã thu hồi |  |
| 8 | Văn thư cấp nhận trả lại văn bản điều chỉnh | Trợ lý Tác huấn | Đã điều chỉnh | Văn bản điều chỉnh bị trả lại |  |
| 9 | Văn thư cấp nhận trả lại văn bản thu hồi | Trợ lý Tác huấn | Đã thu hồi | Văn bản thu hồi bị trả lại |  |
| 10 | Mở đề nghị điều chỉnh | Trợ lý Tác huấn | (mở hồ sơ) | Cấp nhận đang soạn đề nghị |  |
| 11 | Sửa đề nghị điều chỉnh | Trợ lý Tác huấn | Cấp nhận đang soạn đề nghị | giữ chặng | Người làm thuộc đơn vị nhận |
| 12 | Huỷ đề nghị điều chỉnh | Trợ lý Tác huấn | Cấp nhận đang soạn đề nghị | Đã huỷ | Người làm thuộc đơn vị nhận |
| 13 | Trình ký văn bản đề nghị điều chỉnh | Trợ lý Tác huấn | Cấp nhận đang soạn đề nghị | giữ chặng | Người làm thuộc đơn vị nhận |
| 14 | Đề nghị điều chỉnh được gửi đi | Trợ lý Tác huấn | Cấp nhận đang soạn đề nghị | Đề nghị đã gửi, chờ cấp giao |  |
| 15 | Trả lời đề nghị, soạn điều chỉnh | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đề nghị đã gửi, chờ cấp giao | Cấp giao đang soạn |  |
| 16 | Văn bản không chấp nhận được phát hành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đề nghị đã gửi, chờ cấp giao, Cấp giao đang soạn | Cấp giao không chấp nhận đề nghị |  |
| 17 | Trình ký văn bản không chấp nhận đề nghị | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đề nghị đã gửi, chờ cấp giao, Cấp giao đang soạn | giữ chặng |  |

**Kết quả:** hồ sơ "Điều chỉnh, thu hồi bản giao" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-02.2. Hồ sơ "Kết quả trả lên cấp trên"

**Các chặng:** Trợ lý đã soạn, chờ trưởng ban duyệt · Trưởng ban đã duyệt — đã lên cấp trên · Trưởng ban trả lại trợ lý · Đã rút lại để bổ sung · Cấp trên yêu cầu bổ sung · Đã có bản mới thay · Trợ lý đã huỷ — chưa trả lên.

**Chặng kết thúc:** Đã rút lại để bổ sung · Đã có bản mới thay · Trợ lý đã huỷ — chưa trả lên.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Soạn kết quả trả lên] → *Trợ lý đã soạn, chờ trưởng ban duyệt* → [Duyệt và trả kết quả lên trên] → *Trưởng ban đã duyệt — đã lên cấp trên* → [Thay bằng bản mới] → *Đã có bản mới thay* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Soạn kết quả trả lên | Trợ lý Tác huấn | (mở hồ sơ) | Trợ lý đã soạn, chờ trưởng ban duyệt | Bắt buộc nhập: đây có phải báo cáo cuối của việc được giao không |
| 2 | Sửa kết quả đang soạn | Trợ lý Tác huấn | Trợ lý đã soạn, chờ trưởng ban duyệt, Trưởng ban trả lại trợ lý | Trợ lý đã soạn, chờ trưởng ban duyệt |  |
| 3 | Huỷ bản kết quả chưa trả lên | Trợ lý Tác huấn | Trợ lý đã soạn, chờ trưởng ban duyệt, Trưởng ban trả lại trợ lý | Trợ lý đã huỷ — chưa trả lên | Bắt buộc nhập: vì sao trợ lý huỷ bản kết quả chưa trả lên |
| 4 | Duyệt và trả kết quả lên trên | Chỉ huy trưởng Ban CHQS cấp xã | Trợ lý đã soạn, chờ trưởng ban duyệt | Trưởng ban đã duyệt — đã lên cấp trên |  |
| 5 | Trả lại trợ lý sửa | Chỉ huy trưởng Ban CHQS cấp xã | Trợ lý đã soạn, chờ trưởng ban duyệt | Trưởng ban trả lại trợ lý | Bắt buộc nhập: vì sao trưởng ban trả lại cho trợ lý sửa |
| 6 | Rút lại để bổ sung | Chỉ huy trưởng Ban CHQS cấp xã | Trưởng ban đã duyệt — đã lên cấp trên | Đã rút lại để bổ sung | Bắt buộc nhập: vì sao rút bản đã trả lên về sửa |
| 7 | Trình ký yêu cầu bổ sung | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Trưởng ban đã duyệt — đã lên cấp trên | giữ chặng | Bắt buộc nhập: cấp trên cần bổ sung gì, vì sao |
| 8 | Yêu cầu bổ sung | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Trưởng ban đã duyệt — đã lên cấp trên | Cấp trên yêu cầu bổ sung |  |
| 9 | Thay bằng bản mới | Chỉ huy trưởng Ban CHQS cấp xã | Cấp trên yêu cầu bổ sung, Trưởng ban đã duyệt — đã lên cấp trên | Đã có bản mới thay |  |

**Kết quả:** hồ sơ "Kết quả trả lên cấp trên" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-02.3. Hồ sơ "Bản giao chỉ tiêu, mốc xuống cấp dưới"

**Các chặng:** Nháp, chờ duyệt · Đã huỷ nháp · Chờ nhận · Đã nhận · Đã báo xong · Đã thu hồi.

**Chặng kết thúc:** Đã huỷ nháp · Đã báo xong.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Đề xuất phần chia] → *Nháp, chờ duyệt* → [Duyệt và giao xuống] → *Chờ nhận* → [Nhận việc cấp trên giao] → *Đã nhận* → [Xác nhận hoàn thành] → *Đã báo xong* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Đề xuất phần chia | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Nháp, chờ duyệt | Bắt buộc nhập: nhiệm vụ được giao, giao một chỉ tiêu có số, hay một mốc công việc |
| 2 | Sửa phần chia | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Nháp, chờ duyệt | giữ chặng |  |
| 3 | Bỏ dòng này | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Nháp, chờ duyệt | Đã huỷ nháp |  |
| 4 | Duyệt và giao xuống | Chỉ huy trưởng Ban CHQS cấp xã | Nháp, chờ duyệt | Chờ nhận |  |
| 5 | Trình ký văn bản giao việc | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Nháp, chờ duyệt | giữ chặng |  |
| 6 | Nhận việc cấp trên giao | Chỉ huy trưởng Ban CHQS cấp xã | Chờ nhận | Đã nhận |  |
| 7 | Bị cấp nhận trả lại | Trợ lý Tác huấn | Chờ nhận | Nháp, chờ duyệt | Bắt buộc nhập: lý do cấp dưới trả lại |
| 8 | Báo cáo đã thực hiện xong | Trợ lý Tác huấn | Đã nhận | giữ chặng | Người làm thuộc đơn vị nhận; Chặn khi đã báo xong — đang chờ cấp giao xác nhận |
| 9 | Xác nhận hoàn thành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã nhận | Đã báo xong | Chặn khi cấp nhận chưa báo xong — chưa có gì để xác nhận |
| 10 | Nhắc cấp nhận | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ nhận, Đã nhận | giữ chặng | Chặn khi cấp nhận đã báo hoàn thành, chờ cấp mình xác nhận — không cần nhắc; Làm lặp được |
| 11 | Báo tiến độ theo lời nhắc | Trợ lý Tác huấn | Đã nhận | giữ chặng | Người làm thuộc đơn vị nhận; Chặn khi cấp giao chưa nhắc — chưa có gì để trả lời; Chặn khi đã báo xong — lời nhắc không còn gì để trả lời; Bắt buộc nhập: cấp nhận báo tiến độ gì khi bị nhắc |
| 12 | Bản giao mang số, hạn mới | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ nhận, Đã nhận | giữ chặng | Làm lặp được |
| 13 | Bản giao bị thu hồi | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ nhận, Đã nhận | Đã thu hồi |  |
| 14 | Bản giao lùi về số, hạn trước điều chỉnh | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ nhận, Đã nhận | giữ chặng | Làm lặp được |
| 15 | Bản giao đã nhận được khôi phục (văn bản thu hồi bị trả) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã thu hồi | Đã nhận | Làm lặp được |
| 16 | Bản giao chưa nhận được khôi phục (văn bản thu hồi bị trả) | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã thu hồi | Chờ nhận | Làm lặp được |

**Kết quả:** hồ sơ "Bản giao chỉ tiêu, mốc xuống cấp dưới" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-02.4. Hồ sơ "Số đạt đã báo"

**Các chặng:** Đã báo · Đã thay.

**Chặng kết thúc:** Đã thay.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Báo số đạt] → *Đã báo* → [Thay bằng số khác] → *Đã thay* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Báo số đạt | Trợ lý Quân lực | (mở hồ sơ) | Đã báo | Bắt buộc nhập: chỉ tiêu kế hoạch, kỳ báo cáo, số đã đạt trong kỳ này, theo thước của dòng chỉ tiêu, số hiệu văn bản báo cáo mang con số này, ngày báo |
| 2 | Thay bằng số khác | Trợ lý Quân lực | Đã báo | Đã thay | Bắt buộc nhập: lý do thay bằng bản khác, số hiệu văn bản báo thay |

**Kết quả:** hồ sơ "Số đạt đã báo" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-03. Thanh tra, kiểm tra, giám sát

**Mã yêu cầu:** YC-MCT2-011.

**Mục đích.** Ban hành quyết định thanh tra, kiểm tra; tiến hành, kết luận, kiến nghị; theo dõi khắc phục tới khi hoàn thành.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: kế hoạch công tác quốc phòng theo năm và theo kỳ, theo dõi thực hiện.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 37); Luật Thanh tra số 11/2022/QH15 (Điều 42, 73, 79); Quyết định số 10/2025/QĐ-TTg (Điều 21).

**Hồ sơ quy trình quản lý:** *Cuộc thanh tra, kiểm tra* (13 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy trưởng Ban CHQS cấp xã | 11 | Ban hành quyết định, kế hoạch kiểm tra; Tiến hành kiểm tra; Ký kết luận, nêu kiến nghị; Bắt đầu theo dõi khắc phục |
| Chỉ huy Cục Dân quân tự vệ | 2 | Ghi quyết định cho ngừng giảng dạy; Ghi quyết định điều chỉnh, phân luồng |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT2-03.1. Hồ sơ "Cuộc thanh tra, kiểm tra"

**Các chặng:** Đã ban hành quyết định · Đang tiến hành · Đã kết luận, kiến nghị · Đang theo dõi khắc phục · Đã báo khắc phục · Đã chấp nhận khắc phục · Đã khắc phục xong, đóng cuộc.

**Chặng kết thúc:** Đã khắc phục xong, đóng cuộc.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ban hành quyết định, kế hoạch kiểm tra] → *Đã ban hành quyết định* → [Tiến hành kiểm tra] → *Đang tiến hành* → [Ký kết luận, nêu kiến nghị] → *Đã kết luận, kiến nghị* → [Bắt đầu theo dõi khắc phục] → *Đang theo dõi khắc phục* → [Khép hồ sơ theo dõi kết luận giám sát] → *Đã khắc phục xong, đóng cuộc* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ban hành quyết định, kế hoạch kiểm tra | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đã ban hành quyết định | Bắt buộc nhập: đơn vị được kiểm tra, tên cuộc thanh tra, kiểm tra, thanh tra, kiểm tra, sơ kết, tổng kết, cơ quan chủ trì kiểm tra, ngày ban hành quyết định, văn bản đến (chọn từ sổ văn bản đến), … |
| 2 | Tiến hành kiểm tra | Chỉ huy trưởng Ban CHQS cấp xã | Đã ban hành quyết định | Đang tiến hành | Bắt buộc nhập: ngày bắt đầu tiến hành, loại đơn vị được kiểm tra, ghi lúc tiến hành |
| 3 | Ký kết luận, nêu kiến nghị | Chỉ huy trưởng Ban CHQS cấp xã | Đang tiến hành | Đã kết luận, kiến nghị | Bắt buộc nhập: ngày ký kết luận, kết luận kiểm tra |
| 4 | Bắt đầu theo dõi khắc phục | Chỉ huy trưởng Ban CHQS cấp xã | Đã kết luận, kiến nghị | Đang theo dõi khắc phục |  |
| 5 | Báo cáo đã khắc phục | Chỉ huy trưởng Ban CHQS cấp xã | Đang theo dõi khắc phục | Đã báo khắc phục | Bắt buộc nhập: đơn vị được kiểm tra báo cáo đã khắc phục bằng cách nào |
| 6 | Chấp nhận kết quả khắc phục | Chỉ huy trưởng Ban CHQS cấp xã | Đã báo khắc phục | Đã chấp nhận khắc phục |  |
| 7 | Trả lại, yêu cầu khắc phục tiếp | Chỉ huy trưởng Ban CHQS cấp xã | Đã báo khắc phục | Đang theo dõi khắc phục | Bắt buộc nhập: ý kiến của đoàn kiểm tra về kết quả khắc phục |
| 8 | Xác nhận khắc phục xong, đóng cuộc | Chỉ huy trưởng Ban CHQS cấp xã | Đã chấp nhận khắc phục | Đã khắc phục xong, đóng cuộc | Bắt buộc nhập: ngày đóng cuộc |
| 9 | Ghi nhận đã công khai kết luận | Chỉ huy trưởng Ban CHQS cấp xã | Đã kết luận, kiến nghị | giữ chặng | Làm lặp được |
| 10 | Ghi quyết định cho ngừng giảng dạy | Chỉ huy Cục Dân quân tự vệ | Đã kết luận, kiến nghị | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày quyết định cho ngừng giảng dạy |
| 11 | Ghi quyết định điều chỉnh, phân luồng | Chỉ huy Cục Dân quân tự vệ | Đã kết luận, kiến nghị | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày quyết định điều chỉnh, phân luồng |
| 12 | Mở hồ sơ theo dõi kết luận giám sát | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đang theo dõi khắc phục | Bắt buộc nhập: tên cuộc thanh tra, kiểm tra, cơ quan giám sát, kiến nghị nêu trong kết luận giám sát, ngày mở hồ sơ theo dõi kết luận giám sát |
| 13 | Khép hồ sơ theo dõi kết luận giám sát | Chỉ huy trưởng Ban CHQS cấp xã | Đang theo dõi khắc phục | Đã khắc phục xong, đóng cuộc | Bắt buộc nhập: ngày đóng cuộc |

**Kết quả:** hồ sơ "Cuộc thanh tra, kiểm tra" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-04. Chuyển trạng thái sẵn sàng chiến đấu

**Mã yêu cầu:** YC-MCT2-012.

**Mục đích.** Ghi và chuyển trạng thái sẵn sàng chiến đấu của địa bàn (thường xuyên, tăng cường, cao, toàn bộ); kéo theo rà soát các kế hoạch liên quan.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 29); Nghị định số 01/2019/NĐ-CP (Điều 12); Luật số 22/2018/QH14 (Điều 19).

**Hồ sơ quy trình quản lý:** *Trạng thái sẵn sàng chiến đấu của địa bàn* (10 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy trưởng Ban CHQS cấp xã | 7 | Ghi nhận mức sẵn sàng chiến đấu của địa bàn; Nâng lên mức tăng cường; Nâng lên mức cao; Nâng lên mức toàn bộ |
| Trợ lý Tác huấn | 3 | Chuyển mức sẵn sàng chiến đấu của một đơn vị; Ghi giờ chuyển xong trạng thái; Mở việc lập kế hoạch của mức cao, toàn bộ |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT2-04.1. Hồ sơ "Trạng thái sẵn sàng chiến đấu của địa bàn"

**Các chặng:** Thường xuyên · Tăng cường · Cao · Toàn bộ.

**Chặng kết thúc:** Thường xuyên · Tăng cường · Cao · Toàn bộ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi nhận mức sẵn sàng chiến đấu của địa bàn] → *Thường xuyên* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi nhận mức sẵn sàng chiến đấu của địa bàn | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Thường xuyên | Bắt buộc nhập: ngày chuyển mức |
| 2 | Nâng lên mức tăng cường | Chỉ huy trưởng Ban CHQS cấp xã | Thường xuyên | giữ chặng | Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng, Tư lệnh quân khu, Chỉ huy trưởng Bộ CHQS cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), mức sẵn sàng chiến đấu hiện tại của địa bàn, cấp ra lệnh chuyển trạng thái, ngày chuyển mức, giờ đơn vị nhận lệnh chuyển trạng thái, loại nhiệm vụ ghi trên lệnh; Làm lặp được |
| 3 | Nâng lên mức cao | Chỉ huy trưởng Ban CHQS cấp xã | Thường xuyên, Tăng cường | giữ chặng | Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng, Tư lệnh quân khu, Chỉ huy trưởng Bộ CHQS cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), mức sẵn sàng chiến đấu hiện tại của địa bàn, cấp ra lệnh chuyển trạng thái, ngày chuyển mức, giờ đơn vị nhận lệnh chuyển trạng thái, loại nhiệm vụ ghi trên lệnh; Làm lặp được |
| 4 | Nâng lên mức toàn bộ | Chỉ huy trưởng Ban CHQS cấp xã | Thường xuyên, Tăng cường, Cao | giữ chặng | Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng, Tư lệnh quân khu, Chỉ huy trưởng Bộ CHQS cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), mức sẵn sàng chiến đấu hiện tại của địa bàn, cấp ra lệnh chuyển trạng thái, ngày chuyển mức, giờ đơn vị nhận lệnh chuyển trạng thái, loại nhiệm vụ ghi trên lệnh; Làm lặp được |
| 5 | Hạ xuống mức cao | Chỉ huy trưởng Ban CHQS cấp xã | Toàn bộ | giữ chặng | Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng, Tư lệnh quân khu, Chỉ huy trưởng Bộ CHQS cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), mức sẵn sàng chiến đấu hiện tại của địa bàn, cấp ra lệnh chuyển trạng thái, ngày chuyển mức, giờ đơn vị nhận lệnh chuyển trạng thái, loại nhiệm vụ ghi trên lệnh; Làm lặp được |
| 6 | Hạ xuống mức tăng cường | Chỉ huy trưởng Ban CHQS cấp xã | Cao, Toàn bộ | giữ chặng | Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng, Tư lệnh quân khu, Chỉ huy trưởng Bộ CHQS cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), mức sẵn sàng chiến đấu hiện tại của địa bàn, cấp ra lệnh chuyển trạng thái, ngày chuyển mức, giờ đơn vị nhận lệnh chuyển trạng thái, loại nhiệm vụ ghi trên lệnh; Làm lặp được |
| 7 | Hạ xuống mức thường xuyên | Chỉ huy trưởng Ban CHQS cấp xã | Tăng cường, Cao, Toàn bộ | giữ chặng | Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng, Tổng Tham mưu trưởng, Tư lệnh quân khu, Chỉ huy trưởng Bộ CHQS cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), mức sẵn sàng chiến đấu hiện tại của địa bàn, cấp ra lệnh chuyển trạng thái, ngày chuyển mức, giờ đơn vị nhận lệnh chuyển trạng thái, loại nhiệm vụ ghi trên lệnh; Làm lặp được |
| 8 | Chuyển mức sẵn sàng chiến đấu của một đơn vị | Trợ lý Tác huấn | Thường xuyên, Tăng cường, Cao, Toàn bộ | giữ chặng | Bắt buộc nhập: đơn vị; Làm lặp được |
| 9 | Ghi giờ chuyển xong trạng thái | Trợ lý Tác huấn | Thường xuyên, Tăng cường, Cao, Toàn bộ | giữ chặng | Chặn khi chưa ghi lệnh chuyển trạng thái nào có giờ nhận lệnh — ghi lệnh trước rồi mới ghi giờ chuyển xong; Chặn khi lệnh này đã ghi giờ chuyển xong rồi; Bắt buộc nhập: giờ đơn vị chuyển xong trạng thái theo lệnh gần nhất |
| 10 | Mở việc lập kế hoạch của mức cao, toàn bộ (hệ thống tự làm) | Trợ lý Tác huấn | Cao, Toàn bộ | giữ chặng | Chặn khi lệnh này đã mở việc lập kế hoạch rồi |

**Kết quả:** hồ sơ "Trạng thái sẵn sàng chiến đấu của địa bàn" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-05. Tin cảnh báo

**Mã yêu cầu:** YC-MCT2-013.

**Mục đích.** Tiếp nhận tin cảnh báo, xác minh, xác nhận có thật hoặc bỏ, chuyển cơ quan khác.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 02/2020/NĐ-CP (Điều 20).

**Hồ sơ quy trình quản lý:** *Tin cảnh báo, báo động* (5 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 3 | Tiếp nhận tin cảnh báo; Bắt đầu xác minh; Chuyển tin sang cơ quan khác |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Xác minh có thật; Bỏ tin — không có căn cứ |

#### QT-MCT2-05.1. Hồ sơ "Tin cảnh báo, báo động"

**Các chặng:** Đã tiếp nhận · Đang xác minh · Đã xác minh, có thật · Không có căn cứ, đã bỏ · Đã chuyển cơ quan khác.

**Chặng kết thúc:** Đã xác minh, có thật · Không có căn cứ, đã bỏ · Đã chuyển cơ quan khác.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Tiếp nhận tin cảnh báo] → *Đã tiếp nhận* → [Xác minh có thật] → *Đã xác minh, có thật* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Tiếp nhận tin cảnh báo | Trợ lý Tác huấn | (mở hồ sơ) | Đã tiếp nhận | Bắt buộc nhập: loại sự cố, nguồn tin: cơ quan chức năng, người dân báo qua ứng dụng, tuần tra,…, vị trí, địa danh, nội dung tin báo, mức độ |
| 2 | Bắt đầu xác minh | Trợ lý Tác huấn | Đã tiếp nhận | Đang xác minh |  |
| 3 | Xác minh có thật | Chỉ huy trưởng Ban CHQS cấp xã | Đã tiếp nhận, Đang xác minh | Đã xác minh, có thật | Bắt buộc nhập: xác minh bằng cách nào, thấy gì |
| 4 | Bỏ tin — không có căn cứ | Chỉ huy trưởng Ban CHQS cấp xã | Đã tiếp nhận, Đang xác minh | Không có căn cứ, đã bỏ | Bắt buộc nhập: vì sao bỏ tin |
| 5 | Chuyển tin sang cơ quan khác | Trợ lý Tác huấn | Đã tiếp nhận, Đang xác minh | Đã chuyển cơ quan khác | Bắt buộc nhập: tin chuyển sang cơ quan nào |

**Kết quả:** hồ sơ "Tin cảnh báo, báo động" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-06. Vụ việc ứng phó sự cố, thiên tai, tìm kiếm cứu nạn

**Mã yêu cầu:** YC-MCT2-014.

**Mục đích.** Mở vụ việc, đánh giá, huy động lực lượng và tài sản, ứng phó, thống kê thiệt hại, kết thúc, chốt và duyệt ngày công; gồm lệnh giới nghiêm và tài sản huy động của dân.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả.

**Căn cứ áp dụng (trích từ các bước):** Luật số 18/2023/QH15 (Điều 7, 21, 33); Luật số 15/2008/QH12 (Điều 38); Nghị định số 30/2020/NĐ-CP (Điều 13); Nghị định số 02/2020/NĐ-CP (Điều 6, 9, 16, 20); Nghị định số 72/2020/NĐ-CP (Điều 11); Nghị định số 200/2025/NĐ-CP (Điều 8); Luật số 48/2019/QH14 (Điều 27, 31, 34); Luật số 22/2018/QH14 (Điều 22); Luật số 104/2025/QH15 (Điều 9); Nghị định số 218/2025/NĐ-CP (Điều 19).

**Hồ sơ quy trình quản lý:** *Tài sản đã huy động của dân* (7 bước); *Vụ việc ứng phó* (21 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy trưởng Ban CHQS cấp xã | 17 | Kê tài sản đã huy động; Hoàn trả tài sản cho chủ sở hữu; Ghi nhận tài sản hư hỏng; Trình ký văn bản thông báo gia hạn |
| Trợ lý Tác huấn | 9 | Ghi diễn biến; Ghi nhận hiệp đồng; Trình ký đề nghị Uỷ ban nhân dân huy động; Ghi kết quả huy động |
| Trợ lý Quân lực | 2 | Ghi ngày làm nhiệm vụ vào hồ sơ chiến sĩ; Lập đề nghị trợ cấp ngày công |

#### QT-MCT2-06.1. Hồ sơ "Tài sản đã huy động của dân"

**Các chặng:** Đang mượn · Đã hoàn trả · Hư hỏng, chờ bồi thường · Đã bồi thường.

**Chặng kết thúc:** Đã hoàn trả · Đã bồi thường.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Kê tài sản đã huy động] → *Đang mượn* → [Ghi nhận tài sản hư hỏng] → *Hư hỏng, chờ bồi thường* → [Ghi nhận đã bồi thường] → *Đã bồi thường* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Kê tài sản đã huy động | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đang mượn | Bắt buộc nhập: tên tài sản, chủ sở hữu, số lượng, số điện thoại, địa chỉ liên hệ của chủ sở hữu, hiện trạng lúc nhận, thời điểm nhận tài sản |
| 2 | Hoàn trả tài sản cho chủ sở hữu | Chỉ huy trưởng Ban CHQS cấp xã | Đang mượn | Đã hoàn trả | Bắt buộc nhập: số lượng trả lại, hiện trạng lúc trả, thời điểm hoàn trả |
| 3 | Ghi nhận tài sản hư hỏng | Chỉ huy trưởng Ban CHQS cấp xã | Đang mượn | Hư hỏng, chờ bồi thường | Bắt buộc nhập: mô tả hư hỏng |
| 4 | Trình ký văn bản thông báo gia hạn | Chỉ huy trưởng Ban CHQS cấp xã | Hư hỏng, chờ bồi thường | giữ chặng | Chặn khi món này chưa có hạn trả tiền bồi thường; Chặn khi đã gia hạn một lần — luật chỉ cho gia hạn một lần, tối đa 30 ngày; Chặn khi đã quá hạn trả tiền bồi thường — gia hạn phải báo bằng văn bản trước khi hết hạn; Bắt buộc nhập: số ngày gia hạn trả tiền bồi thường |
| 5 | Gia hạn trả tiền bồi thường | Chỉ huy trưởng Ban CHQS cấp xã | Hư hỏng, chờ bồi thường | giữ chặng | Chặn khi món này chưa có hạn trả tiền bồi thường; Chặn khi đã gia hạn một lần — luật chỉ cho gia hạn một lần, tối đa 30 ngày; Chặn khi đã quá hạn trả tiền bồi thường — gia hạn phải báo bằng văn bản trước khi hết hạn |
| 6 | Ghi trễ hạn trả tiền bồi thường | Chỉ huy trưởng Ban CHQS cấp xã | Hư hỏng, chờ bồi thường | giữ chặng | Chặn khi món này không có hạn trả tiền bồi thường nào đang chạy; Chặn khi món này đã được ghi trễ hạn trả tiền bồi thường |
| 7 | Ghi nhận đã bồi thường | Chỉ huy trưởng Ban CHQS cấp xã | Hư hỏng, chờ bồi thường | Đã bồi thường | Bắt buộc nhập: mức bồi thường đã được duyệt (đồng), văn bản đến (chọn từ sổ văn bản đến) |

**Kết quả:** hồ sơ "Tài sản đã huy động của dân" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-06.2. Hồ sơ "Vụ việc ứng phó"

**Các chặng:** Đang đánh giá, chuẩn bị lực lượng · Đang ứng phó · Đã kết thúc · Đã chốt ngày công · Đã duyệt ngày công.

**Chặng kết thúc:** Đã duyệt ngày công.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở vụ việc ứng phó] → *Đang đánh giá, chuẩn bị lực lượng* → [Kết thúc vụ việc] → *Đã kết thúc* → [Chốt ngày công của vụ việc] → *Đã chốt ngày công* → [Duyệt số ngày công] → *Đã duyệt ngày công* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở vụ việc ứng phó | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đang đánh giá, chuẩn bị lực lượng | Bắt buộc nhập: khu vực ảnh hưởng, lấy lực lượng từ đâu |
| 2 | Huy động lực lượng, phương tiện | Chỉ huy trưởng Ban CHQS cấp xã | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng |  |
| 3 | Rút đơn vị, trả phương tiện về kho | Chỉ huy trưởng Ban CHQS cấp xã | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng |  |
| 4 | Bắt đầu ứng phó (hệ thống tự làm) | Chỉ huy trưởng Ban CHQS cấp xã | Đang đánh giá, chuẩn bị lực lượng | Đang ứng phó |  |
| 5 | Ghi diễn biến | Trợ lý Tác huấn | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng |  |
| 6 | Lập phương án hiệp đồng | Chỉ huy trưởng Ban CHQS cấp xã | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Làm lặp được |
| 7 | Ghi nhận hiệp đồng | Trợ lý Tác huấn | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Làm lặp được |
| 8 | Nâng cấp độ phòng thủ dân sự | Chỉ huy trưởng Ban CHQS cấp xã | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Bắt buộc nhập: cấp độ phòng thủ dân sự THỰC TẾ của vụ việc, diễn biến khiến phải nâng cấp độ |
| 9 | Báo vụ việc lên Bộ CHQS tỉnh | Chỉ huy trưởng Ban CHQS cấp xã | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Bắt buộc nhập: vì sao vượt khả năng của xã, cần lực lượng ngoài xã |
| 10 | Trình ký đề nghị Uỷ ban nhân dân huy động | Trợ lý Tác huấn | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Làm lặp được |
| 11 | Ghi nhận đã đề nghị Uỷ ban nhân dân huy động | Chỉ huy trưởng Ban CHQS cấp xã | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Làm lặp được |
| 12 | Ghi kết quả huy động | Trợ lý Tác huấn | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: kết quả lần đề nghị huy động gần nhất; Làm lặp được |
| 13 | Gắn lệnh giới nghiêm | Trợ lý Tác huấn | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: lệnh gần nhất có hiệu lực từ, lệnh gần nhất có hiệu lực đến; Làm lặp được |
| 14 | Ghi tình trạng khẩn cấp | Trợ lý Tác huấn | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 15 | Thống kê thiệt hại | Trợ lý Tác huấn | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó | giữ chặng | Bắt buộc nhập: số liệu lấy từ đâu; Làm lặp được |
| 16 | Chốt ngày công của vụ việc | Trợ lý Tác huấn | Đã kết thúc | Đã chốt ngày công | Chặn khi số ngày của vụ việc này đã chốt rồi — đây là căn cứ chi trả trợ cấp ngày công, chốt lại sẽ cộng dồn sai |
| 17 | Duyệt số ngày công | Chỉ huy trưởng Ban CHQS cấp xã | Đã chốt ngày công | Đã duyệt ngày công | Chặn khi chưa chốt số ngày công thì chưa có gì để duyệt — Trợ lý Tác huấn chốt trước; Chặn khi số ngày công của vụ việc này đã duyệt rồi |
| 18 | Ghi ngày làm nhiệm vụ vào hồ sơ chiến sĩ (hệ thống tự làm) | Trợ lý Quân lực | Đã duyệt ngày công | giữ chặng | Chặn khi chưa có chữ ký duyệt của Chỉ huy trưởng thì chưa ghi vào hồ sơ chiến sĩ; Chặn khi vụ việc này đã ghi vào hồ sơ chiến sĩ rồi — ghi lần hai sẽ cộng dồn sai số ngày làm nhiệm vụ |
| 19 | Lập đề nghị trợ cấp ngày công (hệ thống tự làm) | Trợ lý Quân lực | Đã duyệt ngày công | giữ chặng | Chặn khi chưa có chữ ký duyệt của Chỉ huy trưởng thì chưa lập được hồ sơ chế độ |
| 20 | Kết thúc vụ việc | Chỉ huy trưởng Ban CHQS cấp xã | Đang ứng phó, Đang đánh giá, chuẩn bị lực lượng | Đã kết thúc | Bắt buộc nhập: diễn biến, kết quả, ghi chú khép vụ |
| 21 | Đề nghị xử lý vi phạm người không chấp hành điều động ứng phó | Trợ lý Tác huấn | Đang đánh giá, chuẩn bị lực lượng, Đang ứng phó, Đã kết thúc, Đã chốt ngày công, Đã duyệt ngày công | giữ chặng |  |

**Kết quả:** hồ sơ "Vụ việc ứng phó" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-07. Cấp độ phòng thủ dân sự

**Mã yêu cầu:** YC-MCT2-015.

**Mục đích.** Đề xuất, ban bố, bãi bỏ cấp độ phòng thủ dân sự gắn với vụ việc.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 200/2025/NĐ-CP (Điều 14, 15); Luật số 18/2023/QH15 (Điều 20, 22); Nghị định số 30/2020/NĐ-CP (Điều 13); Luật số 98/2025/QH15 (Điều 8).

**Hồ sơ quy trình quản lý:** *Cấp độ phòng thủ dân sự của vụ việc* (18 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 6 | Soạn đề xuất ban bố cấp độ phòng thủ dân sự; Sửa dự thảo đề xuất ban bố; Trình ký văn bản đề xuất ban bố cấp độ phòng thủ dân sự; Rút đề xuất ban bố về để sửa |
| Chỉ huy trưởng Ban CHQS cấp xã | 12 | Gửi đề xuất ban bố cấp độ phòng thủ dân sự; Rút hẳn đề xuất ban bố; Ghi nhận quyết định ban bố đã ký; Ghi nhận quyết định ban bố theo chỉ đạo của cấp trên |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT2-07.1. Hồ sơ "Cấp độ phòng thủ dân sự của vụ việc"

**Các chặng:** Đang soạn đề xuất · Đã đề xuất, chờ Chủ tịch ký · Đã ban bố · Đã đề xuất bãi bỏ · Đã bãi bỏ · Không ban bố · Đã rút đề xuất · Hết hiệu lực.

**Chặng kết thúc:** Đã bãi bỏ · Không ban bố · Đã rút đề xuất · Hết hiệu lực.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Soạn đề xuất ban bố cấp độ phòng thủ dân sự] → *Đang soạn đề xuất* → [Gửi đề xuất ban bố cấp độ phòng thủ dân sự] → *Đã đề xuất, chờ Chủ tịch ký* → [Ghi nhận quyết định ban bố đã ký] → *Đã ban bố* → [Cấp độ hết hiệu lực] → *Hết hiệu lực* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Soạn đề xuất ban bố cấp độ phòng thủ dân sự | Trợ lý Tác huấn | (mở hồ sơ) | Đang soạn đề xuất |  |
| 2 | Sửa dự thảo đề xuất ban bố | Trợ lý Tác huấn | Đang soạn đề xuất | giữ chặng | Làm lặp được |
| 3 | Trình ký văn bản đề xuất ban bố cấp độ phòng thủ dân sự | Trợ lý Tác huấn | Đang soạn đề xuất | giữ chặng |  |
| 4 | Gửi đề xuất ban bố cấp độ phòng thủ dân sự | Chỉ huy trưởng Ban CHQS cấp xã | Đang soạn đề xuất | Đã đề xuất, chờ Chủ tịch ký |  |
| 5 | Rút đề xuất ban bố về để sửa | Trợ lý Tác huấn | Đã đề xuất, chờ Chủ tịch ký | Đang soạn đề xuất |  |
| 6 | Rút hẳn đề xuất ban bố | Chỉ huy trưởng Ban CHQS cấp xã | Đang soạn đề xuất, Đã đề xuất, chờ Chủ tịch ký | Đã rút đề xuất | Bắt buộc nhập: lý do rút hẳn đề xuất ban bố |
| 7 | Ghi nhận quyết định ban bố đã ký | Chỉ huy trưởng Ban CHQS cấp xã | Đã đề xuất, chờ Chủ tịch ký | Đã ban bố | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 8 | Ghi nhận quyết định ban bố theo chỉ đạo của cấp trên | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đã ban bố | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 9 | Ghi nhận không ban bố | Chỉ huy trưởng Ban CHQS cấp xã | Đã đề xuất, chờ Chủ tịch ký | Không ban bố | Bắt buộc nhập: lý do Chủ tịch không ban bố cấp độ đã đề xuất |
| 10 | Ghi nhận đã công bố, đã báo cáo cấp trên | Chỉ huy trưởng Ban CHQS cấp xã | Đã ban bố | giữ chặng |  |
| 11 | Kéo dài, rút ngắn thời gian áp dụng | Trợ lý Tác huấn | Đã ban bố | giữ chặng | Bắt buộc nhập: d) Thời gian kết thúc, lần đổi thời hạn gần nhất là kéo dài hay rút ngắn, người quyết định kéo dài, rút ngắn; Làm lặp được |
| 12 | Trình ký văn bản đề xuất bãi bỏ cấp độ phòng thủ dân sự | Trợ lý Tác huấn | Đã ban bố | giữ chặng | Chặn khi cấp độ này do cấp trên chỉ đạo ban bố — chỉ cấp trên bãi bỏ, đơn vị ghi lại quyết định bãi bỏ của cấp trên |
| 13 | Đề xuất bãi bỏ cấp độ phòng thủ dân sự | Chỉ huy trưởng Ban CHQS cấp xã | Đã ban bố | Đã đề xuất bãi bỏ |  |
| 14 | Ghi nhận quyết định bãi bỏ, đã công bố | Chỉ huy trưởng Ban CHQS cấp xã | Đã đề xuất bãi bỏ | Đã bãi bỏ | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 15 | Ghi nhận không bãi bỏ | Chỉ huy trưởng Ban CHQS cấp xã | Đã đề xuất bãi bỏ | Đã ban bố | Bắt buộc nhập: lý do Chủ tịch không bãi bỏ |
| 16 | Ghi nhận cấp trên bãi bỏ cấp độ | Chỉ huy trưởng Ban CHQS cấp xã | Đã ban bố, Đã đề xuất bãi bỏ | Đã bãi bỏ | Bắt buộc nhập: người ký quyết định bãi bỏ, văn bản đến (chọn từ sổ văn bản đến) |
| 17 | Cấp độ hết hiệu lực | Chỉ huy trưởng Ban CHQS cấp xã | Đã ban bố, Đã đề xuất bãi bỏ | Hết hiệu lực |  |
| 18 | Thay bằng hồ sơ cấp độ mới | Chỉ huy trưởng Ban CHQS cấp xã | Đã ban bố, Đã đề xuất bãi bỏ | Đã bãi bỏ |  |

**Kết quả:** hồ sơ "Cấp độ phòng thủ dân sự của vụ việc" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-08. Xử lý tàu bay không người lái, phương tiện bay siêu nhẹ

**Mã yêu cầu:** YC-MCT2-016.

**Mục đích.** Ghi tin, đình chỉ bay, thu giữ, khép vụ việc.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả.

**Căn cứ áp dụng (trích từ các bước):** Luật số 49/2024/QH15 (Điều 33, 34); Luật số 98/2025/QH15 (Điều 6); Nghị định số 288/2025/NĐ-CP (Điều 25).

**Hồ sơ quy trình quản lý:** *Vụ tàu bay không người lái* (6 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 6 | Ghi tin tàu bay không người lái; Kiểm tra phép bay; Đình chỉ bay; Gây nhiễu, buộc hạ cánh, thu giữ |

#### QT-MCT2-08.1. Hồ sơ "Vụ tàu bay không người lái"

**Các chặng:** Đã ghi tin · Đã đình chỉ bay · Đã thu giữ · Đã khép.

**Chặng kết thúc:** Đã khép.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi tin tàu bay không người lái] → *Đã ghi tin* → [Khép vụ] → *Đã khép* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi tin tàu bay không người lái | Trợ lý Tác huấn | (mở hồ sơ) | Đã ghi tin | Bắt buộc nhập: nguồn tin, thời điểm phát hiện, vị trí phát hiện, mô tả: loại thiết bị, độ cao, hướng bay, người điều khiển |
| 2 | Kiểm tra phép bay | Trợ lý Tác huấn | Đã ghi tin | giữ chặng | Bắt buộc nhập: kết quả kiểm tra phép bay; Làm lặp được |
| 3 | Đình chỉ bay | Trợ lý Tác huấn | Đã ghi tin | Đã đình chỉ bay | Bắt buộc nhập: căn cứ đình chỉ bay |
| 4 | Gây nhiễu, buộc hạ cánh, thu giữ | Trợ lý Tác huấn | Đã ghi tin, Đã đình chỉ bay | Đã thu giữ | Bắt buộc nhập: căn cứ áp dụng biện pháp, biện pháp, người điều khiển, bản chụp biên bản thu giữ, đã báo công an |
| 5 | Bàn giao thiết bị thu giữ | Trợ lý Tác huấn | Đã thu giữ | Đã khép | Bắt buộc nhập: cơ quan nhận bàn giao, bản chụp biên bản bàn giao |
| 6 | Khép vụ | Trợ lý Tác huấn | Đã ghi tin, Đã đình chỉ bay | Đã khép |  |

**Kết quả:** hồ sơ "Vụ tàu bay không người lái" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-09. Lực lượng đóng quân trên địa bàn

**Mã yêu cầu:** YC-MCT2-017.

**Mục đích.** Ghi nhận lực lượng thường trực đóng trên địa bàn, trao đổi thống nhất, quy chế phối hợp, rà soát định kỳ, rút khỏi địa bàn.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 02/2020/NĐ-CP (Điều 4).

**Hồ sơ quy trình quản lý:** *Lực lượng đóng trên địa bàn* (8 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 5 | Ghi nhận lực lượng trên địa bàn; Sửa thông tin lực lượng; Mở đợt rà soát định kỳ; Xác nhận còn phù hợp, đặt hạn kế tiếp |
| Chỉ huy trưởng Ban CHQS cấp xã | 3 | Xác nhận đã trao đổi, thống nhất; Ghi nhận đã vào quy chế phối hợp; Ghi nhận biên bản buổi thống nhất |

#### QT-MCT2-09.1. Hồ sơ "Lực lượng đóng trên địa bàn"

**Các chặng:** Đã ghi nhận · Đã trao đổi, thống nhất · Đang trong quy chế phối hợp · Đang rà soát định kỳ · Đã rút khỏi địa bàn.

**Chặng kết thúc:** Đã rút khỏi địa bàn.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi nhận lực lượng trên địa bàn] → *Đã ghi nhận* → [Ghi nhận thôi đóng quân trên địa bàn] → *Đã rút khỏi địa bàn* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi nhận lực lượng trên địa bàn | Trợ lý Tác huấn | (mở hồ sơ) | Đã ghi nhận | Bắt buộc nhập: tên lực lượng, cơ quan, tổ chức, loại |
| 2 | Sửa thông tin lực lượng | Trợ lý Tác huấn | Đã ghi nhận, Đã trao đổi, thống nhất, Đang trong quy chế phối hợp | giữ chặng | Bắt buộc nhập: tên lực lượng, cơ quan, tổ chức |
| 3 | Xác nhận đã trao đổi, thống nhất | Chỉ huy trưởng Ban CHQS cấp xã | Đã ghi nhận | Đã trao đổi, thống nhất | Bắt buộc nhập: chứng cứ đã trao đổi: số văn bản, biên bản, họ tên đầu mối, điện thoại |
| 4 | Ghi nhận đã vào quy chế phối hợp | Chỉ huy trưởng Ban CHQS cấp xã | Đã trao đổi, thống nhất | Đang trong quy chế phối hợp | Chặn khi chưa trao đổi, thống nhất với lực lượng này thì chưa đưa vào quy chế phối hợp được; Bắt buộc nhập: kế hoạch, hạn rà soát kế tiếp (hằng năm) |
| 5 | Ghi nhận biên bản buổi thống nhất | Chỉ huy trưởng Ban CHQS cấp xã | Đã ghi nhận, Đã trao đổi, thống nhất, Đang trong quy chế phối hợp, Đang rà soát định kỳ | giữ chặng | Làm lặp được |
| 6 | Mở đợt rà soát định kỳ | Trợ lý Tác huấn | Đang trong quy chế phối hợp | Đang rà soát định kỳ |  |
| 7 | Xác nhận còn phù hợp, đặt hạn kế tiếp | Trợ lý Tác huấn | Đang rà soát định kỳ | Đang trong quy chế phối hợp | Bắt buộc nhập: hạn rà soát kế tiếp (hằng năm); Làm lặp được |
| 8 | Ghi nhận thôi đóng quân trên địa bàn | Trợ lý Tác huấn | Đã ghi nhận, Đã trao đổi, thống nhất, Đang trong quy chế phối hợp, Đang rà soát định kỳ | Đã rút khỏi địa bàn |  |

**Kết quả:** hồ sơ "Lực lượng đóng trên địa bàn" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-10. Tuyển quân, giao quân

**Mã yêu cầu:** YC-MCT2-018.

**Mục đích.** Mở đợt tuyển quân: sơ tuyển, khám sức khoẻ, gửi danh sách lên tỉnh, quyết định gọi nhập ngũ, giao quân; theo dõi người nhập ngũ.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên.

**Căn cứ áp dụng (trích từ các bước):** Luật số 78/2015/QH13 (Điều 33, 34, 35, 37, 39, 40, 41, 42, 44); Luật số 98/2025/QH15 (Điều 4); Luật số 48/2019/QH14 (Điều 12); Luật số 14/2026/QH16 (Điều 4); Nghị quyết số 66.12/2026 (Điều 4); Nghị định số 30/2020/NĐ-CP (Điều 13, 18); Nghị định số 218/2025/NĐ-CP (Điều 10).

**Hồ sơ quy trình quản lý:** *Quyết định gọi nhập ngũ* (6 bước); *Đợt tuyển quân* (18 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 20 | Ghi quyết định gọi nhập ngũ; Ghi đơn vị trả về địa phương; Sang chặng Đang tại ngũ — giao quân; Ghi không nhập ngũ — vắng lúc giao quân |
| Chỉ huy Bộ CHQS cấp tỉnh | 3 | Yêu cầu xã bổ sung danh sách; Trình ký văn bản xác nhận danh sách; Tỉnh xác nhận danh sách — văn bản đã phát hành |
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Huỷ đợt tuyển quân |

#### QT-MCT2-10.1. Hồ sơ "Quyết định gọi nhập ngũ"

**Các chặng:** Đã có quyết định gọi · Đang tại ngũ · Không nhập ngũ · Đã xuất ngũ · Đơn vị trả về địa phương.

**Chặng kết thúc:** Không nhập ngũ · Đã xuất ngũ · Đơn vị trả về địa phương.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi quyết định gọi nhập ngũ] → *Đã có quyết định gọi* → [Sang chặng Đang tại ngũ — giao quân] → *Đang tại ngũ* → [Ghi xuất ngũ từ hồ sơ tiếp nhận] → *Đã xuất ngũ* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi quyết định gọi nhập ngũ | Trợ lý Quân lực | (mở hồ sơ) | Đã có quyết định gọi | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã; đính kèm bản chụp; Bắt buộc nhập: công dân, số quyết định gọi nhập ngũ của Chủ tịch UBND cấp xã, ngày ký quyết định gọi nhập ngũ, ảnh chụp quyết định gọi nhập ngũ đã ký |
| 2 | Ghi đơn vị trả về địa phương | Trợ lý Quân lực | Đang tại ngũ | Đơn vị trả về địa phương | Bắt buộc nhập: vì sao đơn vị nhận quân trả về, ngày ghi người này bị trả về |
| 3 | Sang chặng Đang tại ngũ — giao quân | Trợ lý Quân lực | Đã có quyết định gọi | Đang tại ngũ | Bắt buộc nhập: ngày vào tại ngũ |
| 4 | Ghi không nhập ngũ — vắng lúc giao quân | Trợ lý Quân lực | Đã có quyết định gọi | Không nhập ngũ |  |
| 5 | Mở bản ghi Đang tại ngũ — hiện trạng khi đưa hệ vào dùng | Trợ lý Quân lực | (mở hồ sơ) | Đang tại ngũ | Bắt buộc nhập: công dân, số quyết định gọi nhập ngũ của Chủ tịch UBND cấp xã, ngày ký quyết định gọi nhập ngũ, ảnh chụp quyết định gọi nhập ngũ đã ký |
| 6 | Ghi xuất ngũ từ hồ sơ tiếp nhận | Trợ lý Quân lực | Đang tại ngũ | Đã xuất ngũ | Ghi quyết định ký ngoài hệ thống của cấp có thẩm quyền; đính kèm bản chụp; Bắt buộc nhập: số quyết định gọi nhập ngũ của Chủ tịch UBND cấp xã, ngày ký quyết định gọi nhập ngũ, ảnh chụp quyết định gọi nhập ngũ đã ký, ngày xuất ngũ ghi trên quyết định |

**Kết quả:** hồ sơ "Quyết định gọi nhập ngũ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-10.2. Hồ sơ "Đợt tuyển quân"

**Các chặng:** Đã mở đợt · Đang sơ tuyển · Đang khám sức khoẻ · Đã gửi danh sách lên tỉnh · Tỉnh đã quyết định danh sách · Đã gọi nhập ngũ · Đã giao quân · Đã đóng đợt · Đã huỷ đợt.

**Chặng kết thúc:** Đã đóng đợt · Đã huỷ đợt.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở đợt tuyển quân] → *Đã mở đợt* → [Ghi kết quả sơ tuyển] → *Đang sơ tuyển* → [Ghi kết quả khám sức khoẻ] → *Đang khám sức khoẻ* → [Gửi danh sách lên tỉnh] → *Đã gửi danh sách lên tỉnh* → [Tỉnh xác nhận danh sách — văn bản đã phát hành] → *Tỉnh đã quyết định danh sách* → [Ghi quyết định gọi nhập ngũ] → *Đã gọi nhập ngũ* → [Ghi kết quả giao quân] → *Đã giao quân* → [Đóng đợt tuyển quân] → *Đã đóng đợt* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở đợt tuyển quân | Trợ lý Quân lực | (mở hồ sơ) | Đã mở đợt | Bắt buộc nhập: năm nhập ngũ của đợt, lần gọi trong năm, chỉ tiêu kế hoạch |
| 2 | Ghi kết quả sơ tuyển | Trợ lý Quân lực | Đã mở đợt, Đang sơ tuyển | Đang sơ tuyển | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 3 | Ghi kết quả khám sức khoẻ | Trợ lý Quân lực | Đang sơ tuyển, Đang khám sức khoẻ | Đang khám sức khoẻ | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 4 | Trình ký văn bản gửi danh sách lên tỉnh | Trợ lý Quân lực | Đang khám sức khoẻ | giữ chặng | Bắt buộc nhập: văn bản đề nghị của Chủ tịch UBND xã, đã ký |
| 5 | Gửi danh sách lên tỉnh | Trợ lý Quân lực | Đang khám sức khoẻ | Đã gửi danh sách lên tỉnh |  |
| 6 | Trình ký văn bản yêu cầu xã bổ sung danh sách | Trợ lý Quân lực | Đã gửi danh sách lên tỉnh | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: bộ CHQS tỉnh yêu cầu xã bổ sung gì |
| 7 | Yêu cầu xã bổ sung danh sách | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi danh sách lên tỉnh | Đang khám sức khoẻ |  |
| 8 | Trình ký văn bản xác nhận danh sách | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi danh sách lên tỉnh | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 9 | Tỉnh xác nhận danh sách — văn bản đã phát hành | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi danh sách lên tỉnh | Tỉnh đã quyết định danh sách |  |
| 10 | Ghi quyết định gọi nhập ngũ | Trợ lý Quân lực | Tỉnh đã quyết định danh sách | Đã gọi nhập ngũ | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 11 | Ghi kết quả giao quân | Trợ lý Quân lực | Đã gọi nhập ngũ | Đã giao quân | Bắt buộc nhập: ngày giao quân |
| 12 | Đóng đợt tuyển quân | Trợ lý Quân lực | Đã giao quân | Đã đóng đợt |  |
| 13 | Lập biên bản người vắng không lý do | Trợ lý Quân lực | Đã giao quân | giữ chặng | Bắt buộc nhập: thí sinh; Làm lặp được |
| 14 | Ghi người bị trả về | Trợ lý Quân lực | Đã giao quân, Đã đóng đợt | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 15 | Ghi gọi bổ sung | Trợ lý Quân lực | Đã giao quân, Đã đóng đợt | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 16 | Ghi niêm yết danh sách tạm hoãn, miễn | Trợ lý Quân lực | Đã gửi danh sách lên tỉnh, Tỉnh đã quyết định danh sách, Đã gọi nhập ngũ, Đã giao quân, Đã đóng đợt | giữ chặng | Bắt buộc nhập: ngày xã niêm yết danh sách tạm hoãn, miễn gọi nhập ngũ, nơi xã niêm yết danh sách tạm hoãn, miễn gọi nhập ngũ; Làm lặp được |
| 17 | Đánh dấu dân quân thường trực thuộc diện tạm hoãn | Trợ lý Quân lực | Đã mở đợt, Đang sơ tuyển, Đang khám sức khoẻ | giữ chặng | Bắt buộc nhập: thí sinh; Làm lặp được |
| 18 | Huỷ đợt tuyển quân | Chỉ huy trưởng Ban CHQS cấp xã | Đã mở đợt, Đang sơ tuyển, Đang khám sức khoẻ | Đã huỷ đợt | Bắt buộc nhập: vì sao huỷ đợt |

**Kết quả:** hồ sơ "Đợt tuyển quân" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-11. Tiếp nhận quân nhân xuất ngũ

**Mã yêu cầu:** YC-MCT2-019.

**Mục đích.** Nhận thông báo xuất ngũ, theo dõi quân nhân về địa phương, đăng ký ngạch dự bị, cảnh báo quá hạn.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên.

**Căn cứ áp dụng (trích từ các bước):** Luật số 78/2015/QH13 (Điều 44, 45); Nghị định số 218/2025/NĐ-CP (Điều 8).

**Hồ sơ quy trình quản lý:** *Tiếp nhận quân nhân xuất ngũ* (12 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy Bộ CHQS cấp tỉnh | 7 | Nhận công văn báo xuất ngũ; Huỷ hồ sơ nhập nhầm; Sửa thông tin công văn báo xuất ngũ; Thêm quân nhân vào công văn đã nhận |
| Trợ lý Quân lực | 4 | Ghi nhận quân nhân đã về địa phương; Ghi quá hạn đăng ký ngạch dự bị; Đăng ký phục vụ trong ngạch dự bị; Đề nghị xử lý vi phạm vì đăng ký muộn |
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Lập biên bản vi phạm vì đăng ký muộn |

#### QT-MCT2-11.1. Hồ sơ "Tiếp nhận quân nhân xuất ngũ"

**Các chặng:** Đã có thông báo xuất ngũ · Chờ về địa phương · Chờ đăng ký ngạch dự bị · Quá hạn đăng ký · Đã đăng ký ngạch dự bị · Đã khép · Đã huỷ.

**Chặng kết thúc:** Đã khép · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Nhận công văn báo xuất ngũ] → *Đã có thông báo xuất ngũ* → [Ghi nhận bàn giao quân nhân xuất ngũ] → *Chờ đăng ký ngạch dự bị* → [Đăng ký phục vụ trong ngạch dự bị] → *Đã đăng ký ngạch dự bị* → [Khép hồ sơ tiếp nhận] → *Đã khép* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Nhận công văn báo xuất ngũ | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đã có thông báo xuất ngũ | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày xuất ngũ dự kiến |
| 2 | Huỷ hồ sơ nhập nhầm | Chỉ huy Bộ CHQS cấp tỉnh | Đã có thông báo xuất ngũ | Đã huỷ | Bắt buộc nhập: vì sao huỷ hồ sơ |
| 3 | Sửa thông tin công văn báo xuất ngũ | Chỉ huy Bộ CHQS cấp tỉnh | Đã có thông báo xuất ngũ | giữ chặng | Bắt buộc nhập: đơn vị quân đội bàn giao (L78/2015 Đ.44 k2), ngày xuất ngũ dự kiến |
| 4 | Thêm quân nhân vào công văn đã nhận | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đã có thông báo xuất ngũ | Bắt buộc nhập: văn bản |
| 5 | Ghi nhận bàn giao quân nhân xuất ngũ | Chỉ huy Bộ CHQS cấp tỉnh | Đã có thông báo xuất ngũ | Chờ đăng ký ngạch dự bị | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), số quyết định xuất ngũ của chỉ huy đơn vị (L78/2015 Đ.44 k2), ngày xuất ngũ ghi trên quyết định |
| 6 | Ghi bàn giao — quân nhân chưa về địa phương | Chỉ huy Bộ CHQS cấp tỉnh | Đã có thông báo xuất ngũ | Chờ về địa phương | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), số quyết định xuất ngũ của chỉ huy đơn vị (L78/2015 Đ.44 k2), ngày xuất ngũ ghi trên quyết định, bàn giao xong nhưng quân nhân chưa về địa phương |
| 7 | Ghi nhận quân nhân đã về địa phương | Trợ lý Quân lực | Chờ về địa phương | Chờ đăng ký ngạch dự bị |  |
| 8 | Ghi quá hạn đăng ký ngạch dự bị | Trợ lý Quân lực | Chờ đăng ký ngạch dự bị | Quá hạn đăng ký |  |
| 9 | Đăng ký phục vụ trong ngạch dự bị | Trợ lý Quân lực | Chờ đăng ký ngạch dự bị, Quá hạn đăng ký | Đã đăng ký ngạch dự bị | Bắt buộc nhập: ngày đăng ký phục vụ trong ngạch dự bị, số giấy chứng nhận đăng ký quân nhân dự bị (NĐ13/2016 Đ.5, sửa bởi…, bản quét phiếu quân nhân dự bị |
| 10 | Đề nghị xử lý vi phạm vì đăng ký muộn | Trợ lý Quân lực | Quá hạn đăng ký | giữ chặng |  |
| 11 | Lập biên bản vi phạm vì đăng ký muộn | Chỉ huy trưởng Ban CHQS cấp xã | Quá hạn đăng ký | giữ chặng | Chặn khi Trợ lý Quân lực chưa đề nghị xử lý vi phạm cho hồ sơ này |
| 12 | Khép hồ sơ tiếp nhận | Chỉ huy Bộ CHQS cấp tỉnh | Đã đăng ký ngạch dự bị | Đã khép |  |

**Kết quả:** hồ sơ "Tiếp nhận quân nhân xuất ngũ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-12. Sơ tuyển tuyển sinh quân sự

**Mã yêu cầu:** YC-MCT2-020.

**Mục đích.** Đăng ký, sơ tuyển thí sinh thi vào các trường Quân đội; gửi hồ sơ, ghi kết quả.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 30/2020/NĐ-CP (Điều 13); Luật số 78/2015/QH13 (Điều 34); Luật số 98/2025/QH15 (Điều 4).

**Hồ sơ quy trình quản lý:** *Thí sinh sơ tuyển vào trường Quân đội* (12 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 9 | Đăng ký thí sinh sơ tuyển; Ghi kết quả khám sơ tuyển sức khoẻ; Ghi kết quả xác minh chính trị; Trình ký văn bản gửi hồ sơ sơ tuyển lên tỉnh |
| Chỉ huy Bộ CHQS cấp tỉnh | 3 | Kết luận đủ tiêu chuẩn; Kết luận không đủ tiêu chuẩn; Bàn giao hồ sơ cho trường |

#### QT-MCT2-12.1. Hồ sơ "Thí sinh sơ tuyển vào trường Quân đội"

**Các chặng:** Đã đăng ký sơ tuyển · Đã gửi tỉnh · Đủ tiêu chuẩn · Không đủ tiêu chuẩn · Đã gửi hồ sơ cho trường · Trúng tuyển · Không trúng tuyển · Đã rút.

**Chặng kết thúc:** Không đủ tiêu chuẩn · Trúng tuyển · Không trúng tuyển · Đã rút.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Đăng ký thí sinh sơ tuyển] → *Đã đăng ký sơ tuyển* → [Gửi hồ sơ sơ tuyển lên tỉnh] → *Đã gửi tỉnh* → [Kết luận đủ tiêu chuẩn] → *Đủ tiêu chuẩn* → [Bàn giao hồ sơ cho trường] → *Đã gửi hồ sơ cho trường* → [Ghi trúng tuyển] → *Trúng tuyển* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Đăng ký thí sinh sơ tuyển | Trợ lý Quân lực | (mở hồ sơ) | Đã đăng ký sơ tuyển | Bắt buộc nhập: công dân, năm tuyển sinh, trường nguyện vọng 1, hệ đào tạo |
| 2 | Ghi kết quả khám sơ tuyển sức khoẻ | Trợ lý Quân lực | Đã đăng ký sơ tuyển | giữ chặng | Bắt buộc nhập: kết luận khám sơ tuyển sức khoẻ; Làm lặp được |
| 3 | Ghi kết quả xác minh chính trị | Trợ lý Quân lực | Đã đăng ký sơ tuyển | giữ chặng | Bắt buộc nhập: kết luận thẩm tra, xác minh chính trị; Làm lặp được |
| 4 | Trình ký văn bản gửi hồ sơ sơ tuyển lên tỉnh | Trợ lý Quân lực | Đã đăng ký sơ tuyển | giữ chặng | Bắt buộc nhập: báo cáo kết quả xét duyệt hồ sơ sơ tuyển của xã, đã ký |
| 5 | Gửi hồ sơ sơ tuyển lên tỉnh | Trợ lý Quân lực | Đã đăng ký sơ tuyển | Đã gửi tỉnh |  |
| 6 | Thông báo kết quả sơ tuyển cho thí sinh | Trợ lý Quân lực | Đủ tiêu chuẩn, Đã gửi hồ sơ cho trường, Không đủ tiêu chuẩn | giữ chặng | Làm lặp được |
| 7 | Ghi trúng tuyển | Trợ lý Quân lực | Đã gửi hồ sơ cho trường | Trúng tuyển | Bắt buộc nhập: giấy báo nhập học của trường, ngày giao giấy báo nhập học cho thí sinh |
| 8 | Ghi không trúng tuyển | Trợ lý Quân lực | Đã gửi hồ sơ cho trường | Không trúng tuyển | Bắt buộc nhập: ghi chú kết quả không trúng tuyển |
| 9 | Rút khỏi sơ tuyển | Trợ lý Quân lực | Đã đăng ký sơ tuyển, Đã gửi tỉnh, Đủ tiêu chuẩn | Đã rút | Bắt buộc nhập: vì sao thí sinh rút |
| 10 | Kết luận đủ tiêu chuẩn | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi tỉnh | Đủ tiêu chuẩn | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 11 | Kết luận không đủ tiêu chuẩn | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi tỉnh | Không đủ tiêu chuẩn | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: vì sao tỉnh kết luận không đủ tiêu chuẩn |
| 12 | Bàn giao hồ sơ cho trường | Chỉ huy Bộ CHQS cấp tỉnh | Đủ tiêu chuẩn | Đã gửi hồ sơ cho trường | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: ngày tỉnh bàn giao hồ sơ cho trường |

**Kết quả:** hồ sơ "Thí sinh sơ tuyển vào trường Quân đội" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-13. Sắp xếp quân nhân dự bị, phương tiện kỹ thuật dự bị vào đơn vị dự bị động viên

**Mã yêu cầu:** YC-MCT2-021.

**Mục đích.** Lập bản sắp xếp đơn vị dự bị động viên của xã theo năm, gửi tỉnh duyệt.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên.

**Căn cứ áp dụng (trích từ các bước):** Luật số 53/2019/QH14 (Điều 14, 16, 17, 18, 19); Luật số 98/2025/QH15; Nghị định số 30/2020/NĐ-CP (Điều 13).

**Hồ sơ quy trình quản lý:** *Bản sắp xếp đơn vị dự bị động viên* (12 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 9 | Mở bản sắp xếp; Thêm người, phương tiện; Bỏ dòng; Trình ký văn bản gửi bản sắp xếp lên tỉnh |
| Chỉ huy Bộ CHQS cấp tỉnh | 3 | Duyệt bản sắp xếp; Trình ký văn bản yêu cầu xã bổ sung bản sắp xếp; Yêu cầu xã bổ sung |

#### QT-MCT2-13.1. Hồ sơ "Bản sắp xếp đơn vị dự bị động viên"

**Các chặng:** Đang lập · Đã gửi tỉnh · Tỉnh đã duyệt · Đã khép.

**Chặng kết thúc:** Đã khép.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở bản sắp xếp] → *Đang lập* → [Gửi tỉnh duyệt] → *Đã gửi tỉnh* → [Duyệt bản sắp xếp] → *Tỉnh đã duyệt* → [Khép bản sắp xếp] → *Đã khép* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở bản sắp xếp | Trợ lý Quân lực | (mở hồ sơ) | Đang lập | Bắt buộc nhập: năm của bản sắp xếp, đơn vị thường trực của Quân đội có chỉ tiêu tiếp nhận, chỉ tiêu kế hoạch |
| 2 | Thêm người, phương tiện | Trợ lý Quân lực | Đang lập | giữ chặng | Làm lặp được |
| 3 | Bỏ dòng | Trợ lý Quân lực | Đang lập | giữ chặng | Làm lặp được |
| 4 | Trình ký văn bản gửi bản sắp xếp lên tỉnh | Trợ lý Quân lực | Đang lập | giữ chặng |  |
| 5 | Gửi tỉnh duyệt | Trợ lý Quân lực | Đang lập | Đã gửi tỉnh |  |
| 6 | Duyệt bản sắp xếp | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi tỉnh | Tỉnh đã duyệt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 7 | Trình ký văn bản yêu cầu xã bổ sung bản sắp xếp | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi tỉnh | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: bộ CHQS tỉnh yêu cầu xã bổ sung gì |
| 8 | Yêu cầu xã bổ sung | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi tỉnh | Đang lập |  |
| 9 | Ghi đã báo cho người được xếp | Trợ lý Quân lực | Tỉnh đã duyệt | giữ chặng | Làm lặp được |
| 10 | Ghi biên bản giao nhận | Trợ lý Quân lực | Tỉnh đã duyệt | giữ chặng | Bắt buộc nhập: biên bản giao nhận với đơn vị nhận nguồn, đã ký, ngày giao nhận với đơn vị nhận nguồn; Làm lặp được |
| 11 | Đưa người, phương tiện ra | Trợ lý Quân lực | Tỉnh đã duyệt | Đang lập |  |
| 12 | Khép bản sắp xếp | Trợ lý Quân lực | Tỉnh đã duyệt | Đã khép |  |

**Kết quả:** hồ sơ "Bản sắp xếp đơn vị dự bị động viên" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-14. Gọi quân nhân dự bị tập trung huấn luyện, diễn tập, kiểm tra sẵn sàng

**Mã yêu cầu:** YC-MCT2-022.

**Mục đích.** Phúc tra, lập danh sách, lệnh gọi, giao lệnh, tập trung, bàn giao; xét hoãn.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên.

**Căn cứ áp dụng (trích từ các bước):** Luật số 53/2019/QH14 (Điều 22, 27); Nghị định số 30/2020/NĐ-CP (Điều 13); Nghị định số 218/2025/NĐ-CP (Điều 14, 51).

**Hồ sơ quy trình quản lý:** *Đợt gọi quân nhân dự bị* (14 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 12 | Mở đợt gọi; Ghi kết quả phúc tra; Chọn người đề nghị gọi; Trình ký văn bản gửi danh sách đề nghị |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Ký biên bản, lập vụ vi phạm; Huỷ đợt gọi |

#### QT-MCT2-14.1. Hồ sơ "Đợt gọi quân nhân dự bị"

**Các chặng:** Đang phúc tra · Đã gửi danh sách · Đã có lệnh gọi · Đã giao lệnh · Đã tập trung · Đã bàn giao · Đã huỷ.

**Chặng kết thúc:** Đã bàn giao · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở đợt gọi] → *Đang phúc tra* → [Gửi danh sách đề nghị] → *Đã gửi danh sách* → [Ghi nhận lệnh gọi] → *Đã có lệnh gọi* → [Ghi kết quả giao lệnh] → *Đã giao lệnh* → [Ghi có mặt ngày tập trung] → *Đã tập trung* → [Ghi bàn giao cho đơn vị nhận quân] → *Đã bàn giao* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở đợt gọi | Trợ lý Quân lực | (mở hồ sơ) | Đang phúc tra | Bắt buộc nhập: gọi để huấn luyện, diễn tập hay kiểm tra sẵn sàng động viên, sẵn sàng…, chỉ tiêu kế hoạch |
| 2 | Ghi kết quả phúc tra | Trợ lý Quân lực | Đang phúc tra | giữ chặng | Làm lặp được |
| 3 | Chọn người đề nghị gọi | Trợ lý Quân lực | Đang phúc tra | giữ chặng | Bắt buộc nhập: danh sách chiến sĩ; Làm lặp được |
| 4 | Trình ký văn bản gửi danh sách đề nghị | Trợ lý Quân lực | Đang phúc tra | giữ chặng |  |
| 5 | Gửi danh sách đề nghị | Trợ lý Quân lực | Đang phúc tra | Đã gửi danh sách |  |
| 6 | Ghi nhận lệnh gọi | Trợ lý Quân lực | Đã gửi danh sách | Đã có lệnh gọi | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người ký lệnh gọi, số lệnh gọi của cấp trên, danh sách chiến sĩ, tập trung từ ngày, tập trung đến ngày |
| 7 | Nhận lệnh gọi của cấp trên | Trợ lý Quân lực | (mở hồ sơ) | Đã có lệnh gọi | Bắt buộc nhập: gọi để huấn luyện, diễn tập hay kiểm tra sẵn sàng động viên, sẵn sàng…, văn bản đến (chọn từ sổ văn bản đến), người ký lệnh gọi, số lệnh gọi của cấp trên, tập trung từ ngày, tập trung đến ngày |
| 8 | Ghi kết quả giao lệnh | Trợ lý Quân lực | Đã có lệnh gọi | Đã giao lệnh |  |
| 9 | Ghi có mặt ngày tập trung | Trợ lý Quân lực | Đã giao lệnh | Đã tập trung |  |
| 10 | Lập biên bản người vắng không lý do | Trợ lý Quân lực | Đã tập trung | giữ chặng | Bắt buộc nhập: chiến sĩ; Làm lặp được |
| 11 | Ký biên bản, lập vụ vi phạm | Chỉ huy trưởng Ban CHQS cấp xã | Đã tập trung | giữ chặng | Bắt buộc nhập: chiến sĩ; Làm lặp được |
| 12 | Ghi đã báo cấp trên người không chuyển được lệnh | Trợ lý Quân lực | Đã có lệnh gọi, Đã giao lệnh, Đã tập trung, Đã bàn giao | giữ chặng | Bắt buộc nhập: ngày xã báo lại cấp trên người không chuyển được lệnh, báo lại bằng công văn, điện thoại hay hình thức khác; Làm lặp được |
| 13 | Ghi bàn giao cho đơn vị nhận quân | Trợ lý Quân lực | Đã tập trung | Đã bàn giao | Bắt buộc nhập: đơn vị nhận quân nhân dự bị về huấn luyện, số biên bản giao nhận với đơn vị nhận quân, biên bản giao nhận với đơn vị nhận quân, đã ký |
| 14 | Huỷ đợt gọi | Chỉ huy trưởng Ban CHQS cấp xã | Đang phúc tra, Đã gửi danh sách | Đã huỷ | Bắt buộc nhập: vì sao huỷ đợt gọi |

**Kết quả:** hồ sơ "Đợt gọi quân nhân dự bị" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-15. Huy động lực lượng dự bị động viên

**Mã yêu cầu:** YC-MCT2-023.

**Mục đích.** Lập sẵn lệnh, phát lệnh, giao lệnh tới từng người, tập trung, bàn giao, tiếp nhận lại.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 12/2025/NĐ-CP (Điều 2, 10); Luật số 53/2019/QH14 (Điều 25, 26, 27, 28); Luật số 14/2026/QH16 (Điều 7); Nghị định số 218/2025/NĐ-CP (Điều 15, 51).

**Hồ sơ quy trình quản lý:** *Đợt huy động lực lượng dự bị động viên* (12 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 8 | Lập sẵn lệnh; Rà soát danh sách; Ghi kết quả giao lệnh; Ghi có mặt tại nơi tập trung |
| Chỉ huy trưởng Ban CHQS cấp xã | 4 | Huỷ lệnh lập sẵn; Ghi số, phát lệnh; Ký biên bản, lập vụ vi phạm; Ký biên bản chủ phương tiện, lập vụ vi phạm |

#### QT-MCT2-15.1. Hồ sơ "Đợt huy động lực lượng dự bị động viên"

**Các chặng:** Đã lập sẵn · Đã phát lệnh · Đã giao lệnh · Đã tập trung · Đã bàn giao · Đã tiếp nhận lại · Đã huỷ.

**Chặng kết thúc:** Đã tiếp nhận lại · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập sẵn lệnh] → *Đã lập sẵn* → [Ghi số, phát lệnh] → *Đã phát lệnh* → [Ghi kết quả giao lệnh] → *Đã giao lệnh* → [Ghi có mặt tại nơi tập trung] → *Đã tập trung* → [Ghi bàn giao cho đơn vị nhận quân] → *Đã bàn giao* → [Ghi tiếp nhận lại lực lượng] → *Đã tiếp nhận lại* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập sẵn lệnh | Trợ lý Quân lực | (mở hồ sơ) | Đã lập sẵn | Bắt buộc nhập: loại lệnh lập sẵn |
| 2 | Rà soát danh sách | Trợ lý Quân lực | Đã lập sẵn | giữ chặng | Làm lặp được |
| 3 | Huỷ lệnh lập sẵn | Chỉ huy trưởng Ban CHQS cấp xã | Đã lập sẵn | Đã huỷ | Bắt buộc nhập: vì sao huỷ bộ lệnh lập sẵn |
| 4 | Ghi số, phát lệnh | Chỉ huy trưởng Ban CHQS cấp xã | Đã lập sẵn | Đã phát lệnh | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người ký quyết định huy động của cấp có thẩm quyền, số lệnh, ghi khi phát lệnh |
| 5 | Ghi kết quả giao lệnh | Trợ lý Quân lực | Đã phát lệnh | Đã giao lệnh |  |
| 6 | Ghi có mặt tại nơi tập trung | Trợ lý Quân lực | Đã giao lệnh | Đã tập trung |  |
| 7 | Lập biên bản người vắng không lý do | Trợ lý Quân lực | Đã tập trung, Đã bàn giao | giữ chặng | Bắt buộc nhập: chiến sĩ; Làm lặp được |
| 8 | Ký biên bản, lập vụ vi phạm | Chỉ huy trưởng Ban CHQS cấp xã | Đã tập trung, Đã bàn giao | giữ chặng | Bắt buộc nhập: chiến sĩ; Làm lặp được |
| 9 | Lập biên bản chủ phương tiện không đưa xe đến tập trung | Trợ lý Quân lực | Đã tập trung, Đã bàn giao | giữ chặng | Bắt buộc nhập: phương tiện; Làm lặp được |
| 10 | Ký biên bản chủ phương tiện, lập vụ vi phạm | Chỉ huy trưởng Ban CHQS cấp xã | Đã tập trung, Đã bàn giao | giữ chặng | Bắt buộc nhập: phương tiện; Làm lặp được |
| 11 | Ghi bàn giao cho đơn vị nhận quân | Trợ lý Quân lực | Đã tập trung | Đã bàn giao | Bắt buộc nhập: đơn vị nhận quân, số biên bản giao nhận với đơn vị nhận quân, biên bản giao nhận với đơn vị nhận quân, đã ký |
| 12 | Ghi tiếp nhận lại lực lượng | Trợ lý Quân lực | Đã bàn giao | Đã tiếp nhận lại | Bắt buộc nhập: biên bản tiếp nhận lại lực lượng, đã ký |

**Kết quả:** hồ sơ "Đợt huy động lực lượng dự bị động viên" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-16. Sổ phương tiện kỹ thuật dự bị và phương tiện trong phương án phòng thủ dân sự

**Mã yêu cầu:** YC-MCT2-024.

**Mục đích.** Khai, duyệt, đăng ký, xoá đăng ký phương tiện kỹ thuật dự bị; đưa vào, đưa ra phương án phòng thủ dân sự.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên.

**Căn cứ áp dụng (trích từ các bước):** Luật số 98/2025/QH15.

**Hồ sơ quy trình quản lý:** *Phương tiện trong sổ* (11 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Quân lực | 6 | Ghi phương tiện vào phương án phòng thủ dân sự; Sửa thông tin phương tiện trong phương án; Đưa ra khỏi phương án phòng thủ dân sự; Khai phương tiện kỹ thuật dự bị |
| Chỉ huy Bộ CHQS cấp tỉnh | 5 | Nhập phương tiện từ dữ liệu đăng ký của Công an, Sở; Duyệt, đăng ký và cấp giấy chứng nhận; Từ chối đăng ký; Sửa thông tin phương tiện |

#### QT-MCT2-16.1. Hồ sơ "Phương tiện trong sổ"

**Các chặng:** Đã khai, chờ tỉnh duyệt · Đã đăng ký dự bị · Không đăng ký · Đã xoá đăng ký · Trong phương án PTDS · Đã đưa ra khỏi phương án.

**Chặng kết thúc:** Không đăng ký · Đã xoá đăng ký · Đã đưa ra khỏi phương án.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi phương tiện vào phương án phòng thủ dân sự] → *Trong phương án PTDS* → [Đưa ra khỏi phương án phòng thủ dân sự] → *Đã đưa ra khỏi phương án* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi phương tiện vào phương án phòng thủ dân sự | Trợ lý Quân lực | (mở hồ sơ) | Trong phương án PTDS | Bắt buộc nhập: biển số, số đăng ký của phương tiện, loại phương tiện, chủ phương tiện, ngày xã ghi vào phương án phòng thủ dân sự |
| 2 | Sửa thông tin phương tiện trong phương án | Trợ lý Quân lực | Trong phương án PTDS | giữ chặng | Làm lặp được |
| 3 | Đưa ra khỏi phương án phòng thủ dân sự | Trợ lý Quân lực | Trong phương án PTDS | Đã đưa ra khỏi phương án | Bắt buộc nhập: vì sao đưa ra khỏi phương án phòng thủ dân sự |
| 4 | Khai phương tiện kỹ thuật dự bị | Trợ lý Quân lực | (mở hồ sơ) | Đã khai, chờ tỉnh duyệt | Bắt buộc nhập: biển số, số đăng ký của phương tiện, loại phương tiện, chủ phương tiện, năm khai, nhập vào sổ dự bị |
| 5 | Khai phương tiện của cơ quan, tổ chức | Trợ lý Quân lực | (mở hồ sơ) | Đã khai, chờ tỉnh duyệt | Bắt buộc nhập: biển số, số đăng ký của phương tiện, loại phương tiện, chủ phương tiện, năm khai, nhập vào sổ dự bị |
| 6 | Nhập phương tiện từ dữ liệu đăng ký của Công an, Sở | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đã khai, chờ tỉnh duyệt | Bắt buộc nhập: biển số, số đăng ký của phương tiện, loại phương tiện, chủ phương tiện, mã xã nơi phương tiện được quản lý, phương tiện vào sổ dự bị từ đâu, năm khai, nhập vào sổ dự bị |
| 7 | Duyệt, đăng ký và cấp giấy chứng nhận | Chỉ huy Bộ CHQS cấp tỉnh | Đã khai, chờ tỉnh duyệt | Đã đăng ký dự bị | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: số giấy chứng nhận đăng ký phương tiện kỹ thuật dự bị do tỉnh cấp, ngày tỉnh duyệt, đăng ký, bản quét giấy chứng nhận đăng ký đã ký, đóng dấu |
| 8 | Từ chối đăng ký | Chỉ huy Bộ CHQS cấp tỉnh | Đã khai, chờ tỉnh duyệt | Không đăng ký | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: vì sao tỉnh không đăng ký |
| 9 | Sửa thông tin phương tiện | Chỉ huy Bộ CHQS cấp tỉnh | Đã đăng ký dự bị | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Làm lặp được |
| 10 | Báo thay đổi của phương tiện | Trợ lý Quân lực | Đã đăng ký dự bị | giữ chặng | Bắt buộc nhập: xã báo thay đổi: bán, hỏng, chuyển đi…; Làm lặp được |
| 11 | Xoá đăng ký | Chỉ huy Bộ CHQS cấp tỉnh | Đã đăng ký dự bị | Đã xoá đăng ký | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: ngày xoá đăng ký |

**Kết quả:** hồ sơ "Phương tiện trong sổ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-17. Sổ cơ sở và dây chuyền động viên công nghiệp

**Mã yêu cầu:** YC-MCT2-025.

**Mục đích.** Khảo sát, đăng ký, theo dõi thay đổi cơ sở động viên công nghiệp; danh mục năng lực; dây chuyền động viên và trang thiết bị giao cơ sở.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại cơ quan, tổ chức: động viên công nghiệp.

**Căn cứ áp dụng (trích từ các bước):** Luật số 38/2024/QH15 (Điều 46, 47, 52, 82); Nghị định số 30/2020/NĐ-CP (Điều 13, 18).

**Hồ sơ quy trình quản lý:** *Năng lực trong danh mục* (1 bước); *Cơ sở động viên công nghiệp* (8 bước); *Dây chuyền động viên công nghiệp* (16 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 23 | Thêm năng lực vào danh mục; Khảo sát cơ sở; Không chọn cơ sở; Đăng ký vào danh mục |
| Người đại diện cơ sở động viên công nghiệp | 2 | Báo thay đổi của cơ sở; Báo thay đổi của dây chuyền |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT2-17.1. Hồ sơ "Năng lực trong danh mục"

**Các chặng:** Trong danh mục.

**Chặng kết thúc:** Trong danh mục.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Thêm năng lực vào danh mục] → *Trong danh mục* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Thêm năng lực vào danh mục | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Trong danh mục | Bắt buộc nhập: tên năng lực |

**Kết quả:** hồ sơ "Năng lực trong danh mục" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-17.2. Hồ sơ "Cơ sở động viên công nghiệp"

**Các chặng:** Đã khảo sát · Đã đăng ký vào danh mục · Cơ sở đã báo thay đổi · Không chọn · Đã đưa khỏi danh mục.

**Chặng kết thúc:** Không chọn · Đã đưa khỏi danh mục.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Khảo sát cơ sở] → *Đã khảo sát* → [Đăng ký vào danh mục] → *Đã đăng ký vào danh mục* → [Đưa khỏi danh mục] → *Đã đưa khỏi danh mục* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Khảo sát cơ sở | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đã khảo sát | Bắt buộc nhập: đơn vị chủ hồ sơ, mã số thuế, nhiệm vụ được giao, tên doanh nghiệp, địa chỉ doanh nghiệp |
| 2 | Không chọn cơ sở | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã khảo sát | Không chọn |  |
| 3 | Đăng ký vào danh mục | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã khảo sát | Đã đăng ký vào danh mục | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 4 | Báo thay đổi của cơ sở | Người đại diện cơ sở động viên công nghiệp | Đã đăng ký vào danh mục | Cơ sở đã báo thay đổi | Bắt buộc nhập: loại thay đổi, nội dung thay đổi |
| 5 | Trình ký văn bản báo cáo thay đổi cơ sở | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cơ sở đã báo thay đổi | giữ chặng |  |
| 6 | Xác nhận thay đổi cơ sở đã báo — văn bản báo cáo đã phát hành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cơ sở đã báo thay đổi | Đã đăng ký vào danh mục |  |
| 7 | Ghi thay đổi của cơ sở | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã đăng ký vào danh mục | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), loại thay đổi, nội dung thay đổi |
| 8 | Đưa khỏi danh mục | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã đăng ký vào danh mục | Đã đưa khỏi danh mục | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |

**Kết quả:** hồ sơ "Cơ sở động viên công nghiệp" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-17.3. Hồ sơ "Dây chuyền động viên công nghiệp"

**Các chặng:** Đang chuẩn bị · Đang hoạt động · Cơ sở đã báo thay đổi · Chờ UBND tỉnh · Đang thu hồi · Đã trả thiết bị · Đã thu hồi.

**Chặng kết thúc:** Đã thu hồi.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở dây chuyền] → *Đang chuẩn bị* → [Ghi quyết định thu hồi dây chuyền] → *Đang thu hồi* → [Ghi trả trang thiết bị khi thu hồi] → *Đã trả thiết bị* → [Khép thu hồi dây chuyền] → *Đã thu hồi* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở dây chuyền | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đang chuẩn bị | Bắt buộc nhập: id cơ sở có dây chuyền này, nơi quản lý dây chuyền |
| 2 | Đưa vào hoạt động | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang chuẩn bị | Đang hoạt động | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), số biên bản nghiệm thu, bản chụp biên bản nghiệm thu |
| 3 | Ghi bàn giao trang thiết bị | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang chuẩn bị, Đang hoạt động | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 4 | Ghi chỉ tiêu | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang hoạt động | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), số lượng chỉ tiêu, kỳ chỉ tiêu |
| 5 | Báo thay đổi của dây chuyền | Người đại diện cơ sở động viên công nghiệp | Đang hoạt động | Cơ sở đã báo thay đổi | Bắt buộc nhập: loại thay đổi của dây chuyền, nội dung thay đổi, giấy tờ chứng minh thay đổi |
| 6 | Trình ký văn bản báo cáo thay đổi dây chuyền | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cơ sở đã báo thay đổi | giữ chặng |  |
| 7 | Xác nhận thay đổi dây chuyền đã báo — văn bản báo cáo đã phát hành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cơ sở đã báo thay đổi | Đang hoạt động |  |
| 8 | Xác nhận đã trình UBND tỉnh — tờ trình thay đổi dây chuyền đã phát hành | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Cơ sở đã báo thay đổi | Chờ UBND tỉnh |  |
| 9 | Ghi văn bản UBND tỉnh về thay đổi dây chuyền | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ UBND tỉnh | Đang hoạt động | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 10 | Ghi UBND tỉnh trả lại tờ trình thay đổi dây chuyền | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Chờ UBND tỉnh | Cơ sở đã báo thay đổi | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 11 | Ghi thay đổi của dây chuyền | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang hoạt động | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), loại thay đổi của dây chuyền, nội dung thay đổi, giấy tờ chứng minh thay đổi, thuộc diện di chuyển theo kế hoạch động viên công nghiệp |
| 12 | Ghi quyết định thu hồi dây chuyền | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang chuẩn bị, Đang hoạt động, Cơ sở đã báo thay đổi, Chờ UBND tỉnh | Đang thu hồi | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), đơn vị nhận lại trang thiết bị theo quyết định thu hồi, hạn trả trang thiết bị theo quyết định thu hồi |
| 13 | Ghi quyết định hủy thu hồi dây chuyền | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang thu hồi | Đang chuẩn bị | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 14 | Ghi trả trang thiết bị khi thu hồi | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đang thu hồi | Đã trả thiết bị | Bắt buộc nhập: biên bản trả trang thiết bị |
| 15 | Ghi bồi thường thiết bị mất, hỏng | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã trả thiết bị | giữ chặng | Chặn khi không có thiết bị mất, hỏng — không có gì để bồi thường; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), số tiền bồi thường thiết bị mất, hỏng (đồng), ngày đã bồi thường thiết bị mất, hỏng |
| 16 | Khép thu hồi dây chuyền | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã trả thiết bị | Đã thu hồi |  |

**Kết quả:** hồ sơ "Dây chuyền động viên công nghiệp" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-18. Thông báo quyết định động viên công nghiệp, di chuyển cơ sở

**Mã yêu cầu:** YC-MCT2-026.

**Mục đích.** Dự thảo, ký, gửi thông báo quyết định động viên công nghiệp; cơ sở xác nhận; theo dõi di chuyển.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại cơ quan, tổ chức: động viên công nghiệp.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 30/2020/NĐ-CP (Điều 13, 18, 21, 22); Luật số 38/2024/QH15 (Điều 56).

**Hồ sơ quy trình quản lý:** *Thực hiện quyết định động viên công nghiệp* (15 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy Bộ CHQS cấp tỉnh | 8 | Lập hồ sơ thông báo quyết định tới cơ sở; Gửi tờ trình thông báo lên UBND tỉnh — văn bản đã phát hành; Ghi thông báo UBND tỉnh đã ký tới cơ sở; Ghi UBND tỉnh trả lại tờ trình thông báo |
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 1 | Trình ký tờ trình UBND tỉnh ký thông báo quyết định tới cơ… |
| Người đại diện cơ sở động viên công nghiệp | 6 | Xác nhận đã nhận thông báo; Bắt đầu di chuyển; Báo thiếu phương tiện di chuyển; Báo di chuyển xong |

#### QT-MCT2-18.1. Hồ sơ "Thực hiện quyết định động viên công nghiệp"

**Các chặng:** Dự thảo thông báo · Chờ UBND tỉnh ký thông báo · Đã thông báo · Cơ sở đã xác nhận · Đang di chuyển · Đã kết thúc.

**Chặng kết thúc:** Đã kết thúc.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập hồ sơ thông báo quyết định tới cơ sở] → *Dự thảo thông báo* → [Gửi tờ trình thông báo lên UBND tỉnh — văn bản đã phát hành] → *Chờ UBND tỉnh ký thông báo* → [Kết thúc thực hiện quyết định] → *Đã kết thúc* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập hồ sơ thông báo quyết định tới cơ sở | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Dự thảo thông báo | Bắt buộc nhập: đơn vị chủ hồ sơ, id cơ sở nhận quyết định, id dây chuyền được động viên, động viên thật hay diễn tập |
| 2 | Trình ký tờ trình UBND tỉnh ký thông báo quyết định tới cơ sở | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Dự thảo thông báo | giữ chặng |  |
| 3 | Gửi tờ trình thông báo lên UBND tỉnh — văn bản đã phát hành | Chỉ huy Bộ CHQS cấp tỉnh | Dự thảo thông báo | Chờ UBND tỉnh ký thông báo |  |
| 4 | Ghi thông báo UBND tỉnh đã ký tới cơ sở | Chỉ huy Bộ CHQS cấp tỉnh | Chờ UBND tỉnh ký thông báo | Đã thông báo | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 5 | Ghi UBND tỉnh trả lại tờ trình thông báo | Chỉ huy Bộ CHQS cấp tỉnh | Chờ UBND tỉnh ký thông báo | Dự thảo thông báo | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 6 | Xác nhận đã nhận thông báo | Người đại diện cơ sở động viên công nghiệp | Đã thông báo | Cơ sở đã xác nhận |  |
| 7 | Ghi cơ sở đã nhận thông báo giấy | Chỉ huy Bộ CHQS cấp tỉnh | Đã thông báo | Cơ sở đã xác nhận | Bắt buộc nhập: ngày giao thông báo giấy |
| 8 | Bắt đầu di chuyển | Người đại diện cơ sở động viên công nghiệp | Cơ sở đã xác nhận | Đang di chuyển |  |
| 9 | Báo thiếu phương tiện di chuyển | Người đại diện cơ sở động viên công nghiệp | Đang di chuyển | giữ chặng | Bắt buộc nhập: cơ sở báo thiếu phương tiện di chuyển |
| 10 | Bố trí di chuyển | Chỉ huy Bộ CHQS cấp tỉnh | Đang di chuyển | giữ chặng | Bắt buộc nhập: phương tiện được bố trí |
| 11 | Báo di chuyển xong | Người đại diện cơ sở động viên công nghiệp | Đang di chuyển | Cơ sở đã xác nhận | Bắt buộc nhập: ngày di chuyển xong |
| 12 | Báo bàn giao sản phẩm | Người đại diện cơ sở động viên công nghiệp | Cơ sở đã xác nhận | giữ chặng | Bắt buộc nhập: sản phẩm bàn giao, số lượng bàn giao, đơn vị nhận sản phẩm, ngày bàn giao |
| 13 | Báo thay đổi khi thực hiện | Người đại diện cơ sở động viên công nghiệp | Cơ sở đã xác nhận, Đang di chuyển | giữ chặng | Bắt buộc nhập: thay đổi trong khi thực hiện |
| 14 | Kết thúc thực hiện quyết định | Chỉ huy Bộ CHQS cấp tỉnh | Chờ UBND tỉnh ký thông báo, Đã thông báo, Cơ sở đã xác nhận, Đang di chuyển | Đã kết thúc | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 15 | Nối quyết định của Bộ trưởng (văn bản đến) | Chỉ huy Bộ CHQS cấp tỉnh | Chờ UBND tỉnh ký thông báo, Đã thông báo, Cơ sở đã xác nhận, Đang di chuyển | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |

**Kết quả:** hồ sơ "Thực hiện quyết định động viên công nghiệp" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-19. Công trình, đất quốc phòng, doanh trại

**Mã yêu cầu:** YC-MCT2-027.

**Mục đích.** Lập phương án quỹ đất, duyệt đầu tư, thi công, đưa vào sổ, quản lý, bảo vệ, chuyển giao, thu hồi công trình, đất quốc phòng.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: công trình, đất quốc phòng.

**Căn cứ áp dụng (trích từ các bước):** Luật số 31/2024/QH15 (Điều 84, 200); Nghị định số 102/2024/NĐ-CP (Điều 79); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18, 19, 21); Nghị quyết số 66.12/2026/NQ-CP (Điều 6, 7); Luật số 58/2024/QH15; Luật số 135/2025/QH15 (Điều 57, 59); Luật số 15/2017/QH14; Luật số 48/2019/QH14 (Điều 7); Quyết định số 1126/2026 (Điều 16); Luật số 25/2023/QH15 (Điều 10, 12, 14).

**Hồ sơ quy trình quản lý:** *Công trình, đất đai quốc phòng* (34 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Nhân viên tài chính kiêm hậu cần | 16 | Lập phương án, hoàn thiện pháp lý quỹ đất; Trình ký tờ trình phương án quỹ đất; Trình phương án quỹ đất; Trả lại phương án quỹ đất về nháp khi tỉnh trả tờ trình |
| Chỉ huy Bộ CHQS cấp tỉnh | 16 | Ký quyết định giao đất quốc phòng; Trình ký văn bản không duyệt phương án quỹ đất; Không duyệt phương án quỹ đất; Quyết định đầu tư |
| Chỉ huy trưởng Ban CHQS cấp xã | 2 | Xác nhận hiện trạng công trình; Trả lại, đề nghị ghi lại hiện trạng |

#### QT-MCT2-19.1. Hồ sơ "Công trình, đất đai quốc phòng"

**Các chặng:** Phương án quỹ đất — nháp · Chờ duyệt quỹ đất · Quỹ đất sẵn sàng · Chờ duyệt đầu tư · Đang thi công · Đã xây dựng, chờ vào sổ · Đang quản lý, sử dụng · Chờ xác nhận hiện trạng · Báo cáo hiện trạng bị trả lại · Chờ duyệt sửa chữa · Đang sửa chữa, bảo trì · Chờ duyệt thu hồi · Công trình của đơn vị quân đội — ghi nhận · Đã ra khỏi danh sách · Đã thu hồi, bàn giao · Đã huỷ.

**Chặng kết thúc:** Đã ra khỏi danh sách · Đã thu hồi, bàn giao · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập phương án, hoàn thiện pháp lý quỹ đất] → *Phương án quỹ đất — nháp* → [Trình phương án quỹ đất] → *Chờ duyệt quỹ đất* → [Ký quyết định giao đất quốc phòng] → *Quỹ đất sẵn sàng* → [Trình chủ trương, thiết kế đầu tư xây dựng] → *Chờ duyệt đầu tư* → [Quyết định đầu tư] → *Đang thi công* → [Nghiệm thu công trình] → *Đã xây dựng, chờ vào sổ* → [Ghi tăng tài sản, đưa vào sổ quản lý] → *Đang quản lý, sử dụng* → [Đề nghị thu hồi, bàn giao, chuyển mục đích] → *Chờ duyệt thu hồi* → [Ký quyết định thu hồi, bàn giao] → *Đã thu hồi, bàn giao* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập phương án, hoàn thiện pháp lý quỹ đất | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Phương án quỹ đất — nháp | Bắt buộc nhập: tên công trình/mảnh đất (vd Trụ sở Ban CHQS xã, Thao trường), loại, diện tích (m²), đơn vị |
| 2 | Trình ký tờ trình phương án quỹ đất | Nhân viên tài chính kiêm hậu cần | Phương án quỹ đất — nháp | giữ chặng |  |
| 3 | Trình phương án quỹ đất | Nhân viên tài chính kiêm hậu cần | Phương án quỹ đất — nháp | Chờ duyệt quỹ đất |  |
| 4 | Trả lại phương án quỹ đất về nháp khi tỉnh trả tờ trình | Nhân viên tài chính kiêm hậu cần | Chờ duyệt quỹ đất | Phương án quỹ đất — nháp |  |
| 5 | Ký quyết định giao đất quốc phòng | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt quỹ đất | Quỹ đất sẵn sàng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 6 | Trình ký văn bản không duyệt phương án quỹ đất | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt quỹ đất | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 7 | Không duyệt phương án quỹ đất | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt quỹ đất | Đã huỷ | Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 8 | Trình ký tờ trình đầu tư | Nhân viên tài chính kiêm hậu cần | Quỹ đất sẵn sàng | giữ chặng |  |
| 9 | Trình chủ trương, thiết kế đầu tư xây dựng | Nhân viên tài chính kiêm hậu cần | Quỹ đất sẵn sàng | Chờ duyệt đầu tư |  |
| 10 | Trả lại hồ sơ về quỹ đất sẵn sàng khi tỉnh trả tờ trình đầu tư | Nhân viên tài chính kiêm hậu cần | Chờ duyệt đầu tư | Quỹ đất sẵn sàng |  |
| 11 | Quyết định đầu tư | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt đầu tư | Đang thi công | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 12 | Nghiệm thu công trình | Nhân viên tài chính kiêm hậu cần | Đang thi công | Đã xây dựng, chờ vào sổ | Bắt buộc nhập: ngày nghiệm thu công trình |
| 13 | Trình ký văn bản không duyệt chủ trương đầu tư | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt đầu tư | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 14 | Không duyệt chủ trương đầu tư | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt đầu tư | Quỹ đất sẵn sàng | Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 15 | Ghi tăng tài sản, đưa vào sổ quản lý | Nhân viên tài chính kiêm hậu cần | Đã xây dựng, chờ vào sổ | Đang quản lý, sử dụng | Bắt buộc nhập: số vào sổ tài sản công |
| 16 | Ghi nhận hiện trạng khai thác, sử dụng | Nhân viên tài chính kiêm hậu cần | Đang quản lý, sử dụng, Báo cáo hiện trạng bị trả lại | Chờ xác nhận hiện trạng | Bắt buộc nhập: ghi nhận hiện trạng khai thác, sử dụng |
| 17 | Xác nhận hiện trạng công trình | Chỉ huy trưởng Ban CHQS cấp xã | Chờ xác nhận hiện trạng | Đang quản lý, sử dụng |  |
| 18 | Trả lại, đề nghị ghi lại hiện trạng | Chỉ huy trưởng Ban CHQS cấp xã | Chờ xác nhận hiện trạng | Báo cáo hiện trạng bị trả lại | Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 19 | Đề nghị sửa chữa, bảo trì | Nhân viên tài chính kiêm hậu cần | Đang quản lý, sử dụng | Chờ duyệt sửa chữa | Bắt buộc nhập: lý do, nội dung sửa chữa, bảo trì, dự toán sửa chữa (đồng) |
| 20 | Duyệt sửa chữa, bảo trì | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt sửa chữa | Đang sửa chữa, bảo trì | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 21 | Trình ký văn bản không duyệt đề nghị sửa chữa | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt sửa chữa | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 22 | Không duyệt đề nghị sửa chữa | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt sửa chữa | Đang quản lý, sử dụng | Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 23 | Hoàn thành, nghiệm thu sửa chữa | Nhân viên tài chính kiêm hậu cần | Đang sửa chữa, bảo trì | Đang quản lý, sử dụng | Bắt buộc nhập: ngày hoàn thành, nghiệm thu sửa chữa |
| 24 | Đề nghị thu hồi, bàn giao, chuyển mục đích | Nhân viên tài chính kiêm hậu cần | Đang quản lý, sử dụng | Chờ duyệt thu hồi | Bắt buộc nhập: lý do thu hồi, bàn giao, chuyển mục đích |
| 25 | Ký quyết định thu hồi, bàn giao | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt thu hồi | Đã thu hồi, bàn giao | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 26 | Trình ký văn bản không duyệt đề nghị thu hồi | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt thu hồi | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 27 | Không duyệt đề nghị thu hồi | Chỉ huy Bộ CHQS cấp tỉnh | Chờ duyệt thu hồi | Đang quản lý, sử dụng | Bắt buộc nhập: lý do cấp duyệt TỪ CHỐI đề nghị |
| 28 | Ghi kiểm kê công trình, đất | Nhân viên tài chính kiêm hậu cần | Đang quản lý, sử dụng | giữ chặng | Bắt buộc nhập: loại kiểm kê lượt gần nhất, ngày kiểm kê lượt gần nhất, ảnh/bản quét biên bản kiểm kê lượt gần nhất |
| 29 | Cập nhật phạm vi bảo vệ | Nhân viên tài chính kiêm hậu cần | Đang quản lý, sử dụng, Chờ xác nhận hiện trạng, Chờ duyệt sửa chữa, Đang sửa chữa, bảo trì, Chờ duyệt thu hồi | giữ chặng | Bắt buộc nhập: phạm vi bảo vệ công trình theo quyết định, bản chụp quyết định, bản đồ phạm vi bảo vệ |
| 30 | Ghi nhận công trình của đơn vị quân đội | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Công trình của đơn vị quân đội — ghi nhận | Bắt buộc nhập: tên công trình/mảnh đất (vd Trụ sở Ban CHQS xã, Thao trường), mã xã, loại công trình quốc phòng A–D (L25/2023/QH15), nhóm công trình, đơn vị quân đội quản lý công trình, phạm vi bảo vệ công trình theo quyết định, … |
| 31 | Cập nhật công trình của đơn vị quân đội | Chỉ huy Bộ CHQS cấp tỉnh | Công trình của đơn vị quân đội — ghi nhận | giữ chặng |  |
| 32 | Ghi nhận công trình ra khỏi danh sách | Chỉ huy Bộ CHQS cấp tỉnh | Công trình của đơn vị quân đội — ghi nhận | Đã ra khỏi danh sách | Bắt buộc nhập: lý do công trình của đơn vị quân đội ra khỏi danh sách, văn bản đến (chọn từ sổ văn bản đến), cơ quan, người có thẩm quyền ra quyết định |
| 33 | Mở hồ sơ công trình, đất đang quản lý từ đợt khởi tạo | Nhân viên tài chính kiêm hậu cần | (mở hồ sơ) | Đang quản lý, sử dụng | Bắt buộc nhập: tên công trình/mảnh đất (vd Trụ sở Ban CHQS xã, Thao trường), loại, diện tích (m²), đơn vị |
| 34 | Mở hồ sơ công trình của đơn vị quân đội từ đợt khởi tạo | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Công trình của đơn vị quân đội — ghi nhận | Bắt buộc nhập: tên công trình/mảnh đất (vd Trụ sở Ban CHQS xã, Thao trường), loại công trình quốc phòng A–D (L25/2023/QH15), nhóm công trình, đơn vị quân đội quản lý công trình |

**Kết quả:** hồ sơ "Công trình, đất đai quốc phòng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-20. Xử lý công trình trong phạm vi bảo vệ công trình quốc phòng, khu quân sự

**Mã yêu cầu:** YC-MCT2-028.

**Mục đích.** Ghi công trình vi phạm, đưa vào danh sách, duyệt phương án, xử lý xong hoặc dừng xử lý.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: công trình, đất quốc phòng.

**Căn cứ áp dụng (trích từ các bước):** Luật số 25/2023/QH15 (Điều 19).

**Hồ sơ quy trình quản lý:** *Công trình trong phạm vi bảo vệ* (9 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Báo công trình trong phạm vi bảo vệ |
| Chỉ huy Bộ CHQS cấp tỉnh | 8 | Thêm công trình trong phạm vi bảo vệ; Xác nhận, phân loại công trình; Bác bỏ — không thuộc diện; Ghi phương án Thủ tướng phê duyệt |

#### QT-MCT2-20.1. Hồ sơ "Công trình trong phạm vi bảo vệ"

**Các chặng:** Đã báo · Đã vào danh sách · Không thuộc diện · Phương án đã duyệt · Đã xử lý xong · Đã dừng xử lý.

**Chặng kết thúc:** Không thuộc diện · Đã xử lý xong · Đã dừng xử lý.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Báo công trình trong phạm vi bảo vệ] → *Đã báo* → [Xác nhận, phân loại công trình] → *Đã vào danh sách* → [Ghi phương án Thủ tướng phê duyệt] → *Phương án đã duyệt* → [Ghi xử lý xong] → *Đã xử lý xong* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Báo công trình trong phạm vi bảo vệ | Chỉ huy trưởng Ban CHQS cấp xã | (mở hồ sơ) | Đã báo | Bắt buộc nhập: loại phạm vi bảo vệ, vị trí công trình, mô tả công trình, chủ công trình, ảnh chụp công trình, ngày báo |
| 2 | Thêm công trình trong phạm vi bảo vệ | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Đã báo | Bắt buộc nhập: loại phạm vi bảo vệ, vị trí công trình, mô tả công trình, chủ công trình, ảnh chụp công trình, ngày báo |
| 3 | Xác nhận, phân loại công trình | Chỉ huy Bộ CHQS cấp tỉnh | Đã báo | Đã vào danh sách | Bắt buộc nhập: phân loại |
| 4 | Bác bỏ — không thuộc diện | Chỉ huy Bộ CHQS cấp tỉnh | Đã báo | Không thuộc diện | Bắt buộc nhập: lý do bác bỏ |
| 5 | Ghi phương án Thủ tướng phê duyệt | Chỉ huy Bộ CHQS cấp tỉnh | Đã vào danh sách | Phương án đã duyệt | Bắt buộc nhập: biện pháp xử lý theo phương án, văn bản đến (chọn từ sổ văn bản đến) |
| 6 | Ghi quyết định bồi thường | Chỉ huy Bộ CHQS cấp tỉnh | Phương án đã duyệt | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 7 | Ghi kết quả xử lý công trình không hợp pháp | Chỉ huy Bộ CHQS cấp tỉnh | Đã vào danh sách, Phương án đã duyệt | giữ chặng | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 8 | Ghi xử lý xong | Chỉ huy Bộ CHQS cấp tỉnh | Phương án đã duyệt | Đã xử lý xong | Bắt buộc nhập: ngày xử lý xong, bản chụp biên bản, kết quả xử lý |
| 9 | Dừng xử lý — công trình quốc phòng đã rút khỏi danh mục, ra khỏi danh sách | Chỉ huy Bộ CHQS cấp tỉnh | Đã báo, Đã vào danh sách, Phương án đã duyệt | Đã dừng xử lý |  |

**Kết quả:** hồ sơ "Công trình trong phạm vi bảo vệ" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-21. Công nhận, thôi công nhận xã trọng điểm về quốc phòng

**Mã yêu cầu:** YC-MCT2-029.

**Mục đích.** Xã lập đề nghị; tỉnh lập đợt, quân khu trình, Cục thẩm định, cấp có thẩm quyền quyết định; rà Phó Chỉ huy trưởng dư sau khi thôi trọng điểm.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: xã trọng điểm, xử lý vi phạm.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 220/2025/NĐ-CP (Điều 5); Luật số 48/2019/QH14 (Điều 15, 23); Nghị định số 30/2020/NĐ-CP (Điều 13, 18); Thông tư số 179/2019/TT-BQP (Điều 2).

**Hồ sơ quy trình quản lý:** *Việc rà Phó chỉ huy trưởng dư sau khi thôi trọng điểm* (4 bước); *Đợt đề nghị xã trọng điểm về quốc phòng* (15 bước); *Đề nghị của xã về xã trọng điểm quốc phòng* (10 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chỉ huy Cục Dân quân tự vệ | 8 | Mở việc rà Phó chỉ huy trưởng dư; Khép việc rà vì xã không còn dư Phó; Đánh dấu việc rà Phó dư quá hạn; Trả đợt về tỉnh — văn bản đã phát hành |
| Chỉ huy Bộ CHQS cấp tỉnh | 8 | Khép việc rà Phó chỉ huy trưởng dư; Mở đợt đề nghị xã trọng điểm; Thêm xã vào đợt; Bỏ xã khỏi đợt |
| Phòng Dân quân tự vệ, quân khu | 3 | Trình ký văn bản yêu cầu tỉnh bổ sung; Yêu cầu tỉnh bổ sung — văn bản đã phát hành; Lập tờ trình của Quân khu |
| Tư lệnh quân khu | 2 | Trả tờ trình về phòng dân quân; Ký tờ trình gửi Bộ Quốc phòng |
| Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | 1 | Trình ký văn bản trả đợt về tỉnh |
| Trợ lý Quân lực | 3 | Lập đề nghị xã trọng điểm; Trình ký văn bản đề nghị xã trọng điểm; Trình ký văn bản gửi lại đề nghị |
| Chỉ huy trưởng Ban CHQS cấp xã | 3 | Gửi đề nghị lên tỉnh — văn bản đã phát hành; Gửi lại đề nghị — văn bản đã phát hành; Rút đề nghị |
| Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | 1 | Trình ký văn bản trả đề nghị về xã |

#### QT-MCT2-21.1. Hồ sơ "Việc rà Phó chỉ huy trưởng dư sau khi thôi trọng điểm"

**Các chặng:** Chờ trình miễn nhiệm · Đã miễn nhiệm · Không còn dư Phó.

**Chặng kết thúc:** Đã miễn nhiệm · Không còn dư Phó.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở việc rà Phó chỉ huy trưởng dư] → *Chờ trình miễn nhiệm* → [Khép việc rà Phó chỉ huy trưởng dư] → *Đã miễn nhiệm* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở việc rà Phó chỉ huy trưởng dư | Chỉ huy Cục Dân quân tự vệ | (mở hồ sơ) | Chờ trình miễn nhiệm | Bắt buộc nhập: xã phải rà, số Phó chỉ huy trưởng dư lúc mở việc, ngày quyết định thôi công nhận xã trọng điểm có hiệu lực, hạn tỉnh ghi quyết định miễn nhiệm: 1 tháng từ ngày hiệu lực, lùi qua… |
| 2 | Khép việc rà Phó chỉ huy trưởng dư | Chỉ huy Bộ CHQS cấp tỉnh | Chờ trình miễn nhiệm | Đã miễn nhiệm | Bắt buộc nhập: ngày khép việc |
| 3 | Khép việc rà vì xã không còn dư Phó | Chỉ huy Cục Dân quân tự vệ | Chờ trình miễn nhiệm | Không còn dư Phó | Bắt buộc nhập: ngày khép việc, vì sao xã không còn dư Phó chỉ huy trưởng |
| 4 | Đánh dấu việc rà Phó dư quá hạn | Chỉ huy Cục Dân quân tự vệ | Chờ trình miễn nhiệm | giữ chặng | Chặn khi việc rà đã được đánh dấu quá hạn |

**Kết quả:** hồ sơ "Việc rà Phó chỉ huy trưởng dư sau khi thôi trọng điểm" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-21.2. Hồ sơ "Đợt đề nghị xã trọng điểm về quốc phòng"

**Các chặng:** Tỉnh đang lập · Đã gửi Quân khu · Chờ Tư lệnh Quân khu ký · Quân khu đã trình · Cục đã thẩm định · Đã có quyết định · Đã áp vào danh mục xã.

**Chặng kết thúc:** Đã áp vào danh mục xã.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở đợt đề nghị xã trọng điểm] → *Tỉnh đang lập* → [Gửi đợt lên Quân khu — văn bản đã phát hành] → *Đã gửi Quân khu* → [Lập tờ trình của Quân khu] → *Chờ Tư lệnh Quân khu ký* → [Ký tờ trình gửi Bộ Quốc phòng] → *Quân khu đã trình* → [Thẩm định đợt] → *Cục đã thẩm định* → [Ghi quyết định của Bộ trưởng Bộ Quốc phòng] → *Đã có quyết định* → [Áp quyết định vào danh mục xã] → *Đã áp vào danh mục xã* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở đợt đề nghị xã trọng điểm | Chỉ huy Bộ CHQS cấp tỉnh | (mở hồ sơ) | Tỉnh đang lập | Bắt buộc nhập: năm của đợt, nhiệm vụ được giao |
| 2 | Thêm xã vào đợt | Chỉ huy Bộ CHQS cấp tỉnh | Tỉnh đang lập | giữ chặng | Làm lặp được |
| 3 | Bỏ xã khỏi đợt | Chỉ huy Bộ CHQS cấp tỉnh | Tỉnh đang lập | giữ chặng | Làm lặp được |
| 4 | Trình ký tờ trình gửi Quân khu | Chỉ huy Bộ CHQS cấp tỉnh | Tỉnh đang lập | giữ chặng |  |
| 5 | Gửi đợt lên Quân khu — văn bản đã phát hành | Chỉ huy Bộ CHQS cấp tỉnh | Tỉnh đang lập | Đã gửi Quân khu |  |
| 6 | Trình ký văn bản yêu cầu tỉnh bổ sung | Phòng Dân quân tự vệ, quân khu | Đã gửi Quân khu | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: quân khu yêu cầu tỉnh bổ sung gì |
| 7 | Yêu cầu tỉnh bổ sung — văn bản đã phát hành | Phòng Dân quân tự vệ, quân khu | Đã gửi Quân khu | Tỉnh đang lập |  |
| 8 | Lập tờ trình của Quân khu | Phòng Dân quân tự vệ, quân khu | Đã gửi Quân khu | Chờ Tư lệnh Quân khu ký | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: ngày phòng dân quân Quân khu lập xong tờ trình |
| 9 | Trả tờ trình về phòng dân quân | Tư lệnh quân khu | Chờ Tư lệnh Quân khu ký | Đã gửi Quân khu | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: tư lệnh Quân khu trả tờ trình |
| 10 | Ký tờ trình gửi Bộ Quốc phòng | Tư lệnh quân khu | Chờ Tư lệnh Quân khu ký | Quân khu đã trình | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 11 | Trình ký văn bản trả đợt về tỉnh | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Quân khu đã trình | giữ chặng | Bắt buộc nhập: cục trả đợt về tỉnh |
| 12 | Trả đợt về tỉnh — văn bản đã phát hành | Chỉ huy Cục Dân quân tự vệ | Quân khu đã trình | Tỉnh đang lập |  |
| 13 | Thẩm định đợt | Chỉ huy Cục Dân quân tự vệ | Quân khu đã trình | Cục đã thẩm định |  |
| 14 | Ghi quyết định của Bộ trưởng Bộ Quốc phòng | Chỉ huy Cục Dân quân tự vệ | Cục đã thẩm định | Đã có quyết định | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), số quyết định của Bộ trưởng Bộ Quốc phòng, ngày ký quyết định, bản quét quyết định của Bộ trưởng đã ký, ngày quyết định có hiệu lực |
| 15 | Áp quyết định vào danh mục xã | Chỉ huy Cục Dân quân tự vệ | Đã có quyết định | Đã áp vào danh mục xã |  |

**Kết quả:** hồ sơ "Đợt đề nghị xã trọng điểm về quốc phòng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT2-21.3. Hồ sơ "Đề nghị của xã về xã trọng điểm quốc phòng"

**Các chặng:** Xã đang lập · Đã gửi tỉnh · Tỉnh trả lại · Tỉnh đã nhận vào đợt · Xã đã rút · Đã có kết quả.

**Chặng kết thúc:** Xã đã rút · Đã có kết quả.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập đề nghị xã trọng điểm] → *Xã đang lập* → [Gửi đề nghị lên tỉnh — văn bản đã phát hành] → *Đã gửi tỉnh* → [Nhận vào đợt của tỉnh] → *Tỉnh đã nhận vào đợt* → [Ghi kết quả đề nghị theo quyết định] → *Đã có kết quả* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập đề nghị xã trọng điểm | Trợ lý Quân lực | (mở hồ sơ) | Xã đang lập | Bắt buộc nhập: đề nghị công nhận hay thôi công nhận, lý do xã đề nghị, nhiệm vụ được giao |
| 2 | Trình ký văn bản đề nghị xã trọng điểm | Trợ lý Quân lực | Xã đang lập | giữ chặng |  |
| 3 | Gửi đề nghị lên tỉnh — văn bản đã phát hành | Chỉ huy trưởng Ban CHQS cấp xã | Xã đang lập | Đã gửi tỉnh |  |
| 4 | Nhận vào đợt của tỉnh | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi tỉnh | Tỉnh đã nhận vào đợt | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ |
| 5 | Trình ký văn bản trả đề nghị về xã | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Đã gửi tỉnh | giữ chặng | Người làm thuộc cấp trên của đơn vị quản lý hồ sơ; Bắt buộc nhập: tỉnh trả lại |
| 6 | Trả đề nghị về xã — văn bản đã phát hành | Chỉ huy Bộ CHQS cấp tỉnh | Đã gửi tỉnh | Tỉnh trả lại |  |
| 7 | Trình ký văn bản gửi lại đề nghị | Trợ lý Quân lực | Tỉnh trả lại | giữ chặng | Bắt buộc nhập: xã sửa gì khi gửi lại |
| 8 | Gửi lại đề nghị — văn bản đã phát hành | Chỉ huy trưởng Ban CHQS cấp xã | Tỉnh trả lại | Đã gửi tỉnh |  |
| 9 | Rút đề nghị | Chỉ huy trưởng Ban CHQS cấp xã | Đã gửi tỉnh, Tỉnh trả lại | Xã đã rút | Bắt buộc nhập: xã rút đề nghị |
| 10 | Ghi kết quả đề nghị theo quyết định | Chỉ huy Cục Dân quân tự vệ | Tỉnh đã nhận vào đợt | Đã có kết quả | Bắt buộc nhập: kết quả cuối cùng theo quyết định của Bộ trưởng |

**Kết quả:** hồ sơ "Đề nghị của xã về xã trọng điểm quốc phòng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT2-22. Xử lý vi phạm hành chính trong lĩnh vực quốc phòng

**Mã yêu cầu:** YC-MCT2-030.

**Mục đích.** Lập biên bản, xác minh, đề xuất, ra quyết định xử phạt, theo dõi chấp hành; chuyển cơ quan tố tụng khi có dấu hiệu tội phạm.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: xã trọng điểm, xử lý vi phạm.

**Căn cứ áp dụng (trích từ các bước):** Nghị định số 218/2025/NĐ-CP (Điều 4, 6, 16, 46, 51, 52, 59); Nghị định số 30/2020/NĐ-CP (Điều 10, 13, 18); Nghị quyết số 66.12/2026/NQ-CP (Điều 4); Nghị định số 68/2025/NĐ-CP; Nghị định số 118/2021/NĐ-CP.

**Hồ sơ quy trình quản lý:** *Vụ việc vi phạm hành chính* (32 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 30 | Lập biên bản vi phạm hành chính; Lập vụ vi phạm từ đề nghị ở hồ sơ nguồn; Xác minh tình tiết; Tiếp nhận giải trình |
| Nhân viên văn thư cấp xã | 1 | Gửi tờ trình kèm dự thảo quyết định xử phạt lên Chủ tịch… |
| Chỉ huy trưởng Ban CHQS cấp xã | 1 | Kết thúc vụ việc, lưu hồ sơ |

#### QT-MCT2-22.1. Hồ sơ "Vụ việc vi phạm hành chính"

**Các chặng:** Đã lập biên bản · Đang xác minh · Đã chuyển cơ quan tố tụng · Đã xác minh, chờ ra quyết định · Đã đề xuất mức phạt, chờ trình · Đã trình, chờ quyết định · Đã ghi quyết định xử phạt, chờ ban hành · Đã chuyển cấp tỉnh · Đã ban hành quyết định, chờ thi hành · Đang cưỡng chế · Đang khắc phục hậu quả · Đã khắc phục hậu quả, chờ kết thúc · Đã có quyết định cưỡng chế · Đang khiếu nại · Đã kết thúc, lưu hồ sơ.

**Chặng kết thúc:** Đã chuyển cơ quan tố tụng · Đang khiếu nại · Đã kết thúc, lưu hồ sơ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập biên bản vi phạm hành chính] → *Đã lập biên bản* → [Xác minh tình tiết] → *Đang xác minh* → [Hoàn tất xác minh] → *Đã xác minh, chờ ra quyết định* → [Đề xuất mức phạt, định tuyến cấp thẩm quyền] → *Đã đề xuất mức phạt, chờ trình* → [Gửi tờ trình kèm dự thảo quyết định xử phạt lên Chủ tịch…] → *Đã trình, chờ quyết định* → [Ghi nhận quyết định xử phạt đã ký, đính kèm ảnh] → *Đã ghi quyết định xử phạt, chờ ban hành* → [Giao, gửi quyết định xử phạt] → *Đã ban hành quyết định, chờ thi hành* → [Nộp đơn khiếu nại quyết định xử phạt] → *Đang khiếu nại* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập biên bản vi phạm hành chính | Trợ lý Tác huấn | (mở hồ sơ) | Đã lập biên bản | Bắt buộc nhập: đối tượng vi phạm là cá nhân hay tổ chức, tên đối tượng vi phạm (cá nhân hoặc tổ chức), mã hành vi vi phạm, ngày thực hiện hành vi vi phạm, ngày phát hiện hành vi vi phạm, địa điểm phát hiện |
| 2 | Lập vụ vi phạm từ đề nghị ở hồ sơ nguồn | Trợ lý Tác huấn | (mở hồ sơ) | Đã lập biên bản | Bắt buộc nhập: đối tượng vi phạm là cá nhân hay tổ chức, tên đối tượng vi phạm (cá nhân hoặc tổ chức), mã hành vi vi phạm, ngày thực hiện hành vi vi phạm, ngày phát hiện hành vi vi phạm, địa điểm phát hiện |
| 3 | Xác minh tình tiết | Trợ lý Tác huấn | Đã lập biên bản | Đang xác minh | Bắt buộc nhập: kết quả xác minh tình tiết |
| 4 | Tiếp nhận giải trình | Trợ lý Tác huấn | Đang xác minh | giữ chặng | Bắt buộc nhập: nội dung giải trình của đối tượng vi phạm |
| 5 | Hoàn tất xác minh | Trợ lý Tác huấn | Đang xác minh | Đã xác minh, chờ ra quyết định |  |
| 6 | Trình ký văn bản chuyển cơ quan tố tụng | Trợ lý Tác huấn | Đang xác minh | giữ chặng | Bắt buộc nhập: dấu hiệu tội phạm phát hiện khi xác minh, căn cứ pháp lý chuyển cơ quan tố tụng, cơ quan tiến hành tố tụng tiếp nhận hồ sơ |
| 7 | Chuyển cơ quan tố tụng | Trợ lý Tác huấn | Đang xác minh | Đã chuyển cơ quan tố tụng |  |
| 8 | Đề xuất mức phạt, định tuyến cấp thẩm quyền | Trợ lý Tác huấn | Đã xác minh, chờ ra quyết định | Đã đề xuất mức phạt, chờ trình | Bắt buộc nhập: mức phạt tiền đề xuất (đồng) |
| 9 | Trình ký tờ trình kèm dự thảo quyết định xử phạt | Trợ lý Tác huấn | Đã đề xuất mức phạt, chờ trình | giữ chặng | Chặn khi chưa đề xuất mức phạt — tính mức phạt trước rồi mới soạn tờ trình |
| 10 | Gửi tờ trình kèm dự thảo quyết định xử phạt lên Chủ tịch UBND | Nhân viên văn thư cấp xã | Đã đề xuất mức phạt, chờ trình | Đã trình, chờ quyết định | Chặn khi tờ trình của vòng này đã gửi rồi |
| 11 | Trình ký văn bản chuyển cấp tỉnh | Trợ lý Tác huấn | Đã trình, chờ quyết định | giữ chặng | Chặn khi chưa gửi tờ trình đã ký lên Chủ tịch UBND — không đẩy hồ sơ lên tỉnh khi Ban CHQS chưa trình con số; Chặn khi chưa đề xuất mức phạt nên chưa biết vụ việc thuộc cấp nào — không chuyển cấp tỉnh được; Bắt buộc nhập: lý do chuyển cấp tỉnh |
| 12 | Chuyển cấp tỉnh | Trợ lý Tác huấn | Đã trình, chờ quyết định | Đã chuyển cấp tỉnh | Chặn khi chưa gửi tờ trình đã ký lên Chủ tịch UBND — không đẩy hồ sơ lên tỉnh |
| 13 | Ghi nhận quyết định xử phạt đã ký, đính kèm ảnh | Trợ lý Tác huấn | Đã trình, chờ quyết định, Đã chuyển cấp tỉnh | Đã ghi quyết định xử phạt, chờ ban hành | Chặn khi chưa gửi tờ trình đã ký lên Chủ tịch UBND — không ghi quyết định đã ký khi Ban chỉ huy quân sự xã chưa trình con số lên; Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 14 | Giao, gửi quyết định xử phạt | Trợ lý Tác huấn | Đã ghi quyết định xử phạt, chờ ban hành | Đã ban hành quyết định, chờ thi hành | Bắt buộc nhập: hình thức giao/gửi quyết định |
| 15 | Ghi nhận đối tượng tự nguyện chấp hành | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc | giữ chặng | Chặn khi đã ghi nhận tự nguyện chấp hành rồi — ghi lại chỉ làm sai mốc trên hồ sơ |
| 16 | Lập hồ sơ đề nghị cưỡng chế thi hành | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc | Đang cưỡng chế | Bắt buộc nhập: biện pháp cưỡng chế áp dụng |
| 17 | Ghi nhận quyết định cưỡng chế đã ký, đính kèm ảnh | Trợ lý Tác huấn | Đang cưỡng chế | Đã có quyết định cưỡng chế | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 18 | Ghi nhận kết quả thi hành cưỡng chế | Trợ lý Tác huấn | Đã có quyết định cưỡng chế | giữ chặng | Bắt buộc nhập: kết quả thi hành cưỡng chế |
| 19 | Ghi nhận đã thi hành tịch thu tang vật | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế | giữ chặng | Chặn khi hồ sơ này đã ghi nhận thi hành tịch thu tang vật — sai sót thì đính chính, không ghi lại; Bắt buộc nhập: tang vật vi phạm hành chính đã tịch thu |
| 20 | Cập nhật tiến độ khắc phục hậu quả | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã có quyết định cưỡng chế | Đang khắc phục hậu quả | Bắt buộc nhập: tiến độ thực hiện biện pháp khắc phục hậu quả |
| 21 | Xác nhận hoàn thành khắc phục hậu quả | Trợ lý Tác huấn | Đang khắc phục hậu quả | Đã khắc phục hậu quả, chờ kết thúc |  |
| 22 | Nộp đơn khiếu nại quyết định xử phạt | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế | Đang khiếu nại | Chặn khi biên bản chưa ghi số định danh đối tượng vi phạm — chưa đối chiếu được người khiếu nại; Bắt buộc nhập: số CCCD/mã số thuế người nộp khiếu nại, nội dung khiếu nại |
| 23 | Ghi nhận quyết định giải quyết khiếu nại đã ký, đính kèm ảnh | Trợ lý Tác huấn | Đang khiếu nại | giữ chặng | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 24 | Đối chiếu, ghi nhận kết quả giải quyết khiếu nại | Trợ lý Tác huấn | Đang khiếu nại | giữ chặng | Phải có văn bản quyết định đã ký |
| 25 | Kết thúc vụ việc, lưu hồ sơ | Chỉ huy trưởng Ban CHQS cấp xã | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế | Đã kết thúc, lưu hồ sơ |  |
| 26 | Ghi nhận quyết định hủy bỏ toàn bộ quyết định xử phạt đã ký, đính kèm ảnh | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế | giữ chặng | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 27 | Đối chiếu, ghi nhận quyết định hủy bỏ toàn bộ đã ký | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế | giữ chặng | Chặn khi vụ việc đã đối chiếu quyết định hủy bỏ toàn bộ rồi — đối chiếu lại chỉ dời mốc, không đổi sự thật; Phải có văn bản quyết định đã ký |
| 28 | Trình ký văn bản chuyển cơ quan tố tụng sau khi hủy bỏ quyết định xử phạt | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế | giữ chặng | Chặn khi chưa đối chiếu quyết định hủy bỏ toàn bộ quyết định xử phạt — phải hủy bỏ toàn bộ trước khi chuyển tố tụng; Bắt buộc nhập: dấu hiệu tội phạm phát hiện khi xác minh, căn cứ pháp lý chuyển cơ quan tố tụng, cơ quan tiến hành tố tụng tiếp nhận hồ sơ |
| 29 | Chuyển cơ quan tố tụng sau khi hủy bỏ quyết định xử phạt | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế | Đã chuyển cơ quan tố tụng |  |
| 30 | Ghi nhận quyết định đính chính/sửa đổi một phần đã ký, đính kèm ảnh | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế, Đã kết thúc, lưu hồ sơ | giữ chặng | Ghi quyết định ký ngoài hệ thống của Chủ tịch UBND cấp xã, Chủ tịch UBND cấp tỉnh; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 31 | Đối chiếu, ghi nhận quyết định đính chính/sửa đổi một phần đã ký | Trợ lý Tác huấn | Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế, Đã kết thúc, lưu hồ sơ | giữ chặng | Phải có văn bản quyết định đã ký |
| 32 | Đề nghị xử lý kỷ luật người vi phạm | Trợ lý Tác huấn | Đã lập biên bản, Đang xác minh, Đã xác minh, chờ ra quyết định, Đã đề xuất mức phạt, chờ trình, Đã trình, chờ quyết định, Đã chuyển cấp tỉnh, Đã ghi quyết định xử phạt, chờ ban hành, Đã ban hành quyết định, chờ thi hành, Đang cưỡng chế, Đang khắc phục hậu quả, Đã khắc phục hậu quả, chờ kết thúc, Đã có quyết định cưỡng chế, Đang khiếu nại, Đã kết thúc, lưu hồ sơ | giữ chặng |  |

**Kết quả:** hồ sơ "Vụ việc vi phạm hành chính" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### 3.4. Quy tắc nghiệp vụ chung

| Mã | Quy tắc |
|---|---|
| QT2-01 | Hồ sơ chỉ chuyển chặng qua bước được phép ở chặng hiện tại; bước không được phép không hiện cho người dùng. |
| QT2-02 | Người làm phải giữ vai của bước và thuộc đơn vị quản lý hồ sơ, trừ bước dành cho cấp trên, cấp quyết định hoặc đơn vị nhận. |
| QT2-03 | Cấp trên trực tiếp thao tác trên hồ sơ của cấp dưới chỉ ở các bước dành cho cấp trên; các cấp trên nữa chỉ xem. |
| QT2-04 | Việc do người không có tài khoản quyết định (Chủ tịch UBND, HĐND, cấp uỷ, cấp có thẩm quyền ngoài hệ thống) được ghi bằng văn bản ký ngoài hệ thống: số, ngày, người ký, trích yếu, căn cứ và bản chụp. |
| QT2-05 | Văn bản đi có số do văn thư cấp khi phát hành; dự thảo không mang số. |
| QT2-06 | Bước làm một lần (khoá ngày công, lập đề nghị trợ cấp, ghi vào hồ sơ người) không làm lại được trên cùng hồ sơ. |
| QT2-07 | Huỷ, trả lại, từ chối phải ghi lý do. Không xoá hồ sơ đã phát sinh nghiệp vụ. |
| QT2-08 | Số liệu báo cáo lấy từ dữ liệu đã có trên hệ thống, theo kỳ; hết kỳ thì khoá; mở lại phải được cấp có thẩm quyền duyệt và ghi nhật ký (Phụ lục 01, mục II.1.1 điểm 11.c). |
| QT2-09 | Mọi thao tác thêm, sửa, chuyển chặng và mọi lần xem dữ liệu nhạy cảm được ghi nhật ký. |
| QT2-10 | Hồ sơ lưu kèm phiên bản quy trình, quy tắc đang áp dụng tại thời điểm xử lý. |

Quy tắc riêng của từng bước nằm ở cột "Điều kiện, dữ liệu bắt buộc" của bảng bước mục 3.3.

## 4. Ca sử dụng

Mỗi loại hồ sơ có một ca sử dụng. Tiêu chí chấp nhận viết theo dạng "Cho … khi … thì …" và dùng để kiểm thử nghiệm thu. Cộng: 31 ca sử dụng.

### UC-MCT2-001. Xử lý hồ sơ "Kế hoạch, văn kiện"

- **Quy trình:** QT-MCT2-01 — Kế hoạch, văn kiện: lập, thẩm định, phê duyệt, rà soát (yêu cầu YC-MCT2-009).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã; Nhân viên văn thư cấp xã; Chỉ huy Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã, Chính trị viên Ban CHQS cấp xã, cán bộ khác được phân quyền.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Kế hoạch, văn kiện".
- **Luồng chính:**
    1. Soạn dự thảo kế hoạch, văn kiện (Trợ lý Tác huấn) → Dự thảo
    2. Chuyển Chỉ huy trưởng — đã soạn xong (Trợ lý Tác huấn) → Đã chuyển bản thảo
    3. Ký phê duyệt (Chỉ huy trưởng Ban CHQS cấp xã) → Đã phê duyệt, ban hành
    4. Kết thúc kỳ, sơ kết, lưu (Chỉ huy trưởng Ban CHQS cấp xã) → Hết hiệu lực
- **Luồng thay thế:** Ghi nhận các bên đã cùng ký; Đưa dự thảo về sửa; Huỷ dự thảo; Thu bản thảo về để sửa tiếp; Gửi cấp có thẩm quyền; Cấp trên trả lại tờ trình kế hoạch về dự thảo; Ghi nhận đã thẩm định; Xác nhận phê duyệt, đính kèm ảnh; Phê duyệt kế hoạch của xã; Trả lại để bổ sung; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Sửa nội dung dự thảo; Ghi thời gian chuyển trạng thái; Ghi quy mô mở rộng; Nối căn cứ nhiệm vụ; Nối vào nhiệm vụ và kế hoạch cấp trên; Soạn một điều; Sửa một điều; Chọn lực lượng phối hợp; …
- **Hậu điều kiện:** Hồ sơ "Kế hoạch, văn kiện" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Soạn dự thảo kế hoạch, văn kiện" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Kế hoạch, văn kiện" ở chặng "Dự thảo" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Soạn dự thảo kế hoạch, văn kiện", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Dự thảo", Trợ lý Tác huấn thực hiện "Chuyển Chỉ huy trưởng — đã soạn xong" thì hồ sơ sang chặng "Đã chuyển bản thảo". |
| AC-05 | Khi hồ sơ ở chặng "Đã chuyển bản thảo", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ký phê duyệt" thì hồ sơ sang chặng "Đã phê duyệt, ban hành". |
| AC-06 | Bước "Vào sổ, cấp số và ban hành" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «kế hoạch đã ban hành». |
| AC-07 | Bước "Ghi văn bản Uỷ ban nhân dân ban hành" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «kế hoạch đã ban hành». |
| AC-08 | Bước "Xác nhận phê duyệt, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-10 | Hồ sơ ở chặng kết thúc (Hết hiệu lực, Đã bị thay thế, Đã huỷ dự thảo) không chuyển sang chặng khác. |
| AC-11 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-002. Xử lý hồ sơ "Điều chỉnh, thu hồi bản giao"

- **Quy trình:** QT-MCT2-02 — Giao chỉ tiêu hai bậc và theo dõi thực hiện (yêu cầu YC-MCT2-010).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Điều chỉnh, thu hồi bản giao".
- **Luồng chính:**
    1. Mở điều chỉnh, thu hồi (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Cấp giao đang soạn
    2. Văn bản không chấp nhận được phát hành (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Cấp giao không chấp nhận đề nghị
- **Luồng thay thế:** Huỷ điều chỉnh, thu hồi; Văn bản điều chỉnh được phát hành; Văn bản thu hồi được phát hành; Văn thư cấp nhận trả lại văn bản điều chỉnh; Văn thư cấp nhận trả lại văn bản thu hồi; Mở đề nghị điều chỉnh; Huỷ đề nghị điều chỉnh; Đề nghị điều chỉnh được gửi đi; Trả lời đề nghị, soạn điều chỉnh.
- **Việc làm trong chặng (không đổi chặng):** Sửa điều chỉnh, thu hồi; Trình ký văn bản điều chỉnh; Trình ký văn bản thu hồi; Sửa đề nghị điều chỉnh; Trình ký văn bản đề nghị điều chỉnh; Trình ký văn bản không chấp nhận đề nghị.
- **Hậu điều kiện:** Hồ sơ "Điều chỉnh, thu hồi bản giao" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Mở điều chỉnh, thu hồi" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Điều chỉnh, thu hồi bản giao" ở chặng "Cấp giao đang soạn" và ghi nhật ký. |
| AC-02 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-03 | Khi hồ sơ ở chặng "Đề nghị đã gửi, chờ cấp giao, Cấp giao đang soạn", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Văn bản không chấp nhận được phát hành" thì hồ sơ sang chặng "Cấp giao không chấp nhận đề nghị". |
| AC-04 | Hồ sơ ở chặng kết thúc (Cấp giao không chấp nhận đề nghị, Đã huỷ) không chuyển sang chặng khác. |
| AC-05 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-003. Xử lý hồ sơ "Kết quả trả lên cấp trên"

- **Quy trình:** QT-MCT2-02 — Giao chỉ tiêu hai bậc và theo dõi thực hiện (yêu cầu YC-MCT2-010).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Kết quả trả lên cấp trên".
- **Luồng chính:**
    1. Soạn kết quả trả lên (Trợ lý Tác huấn) → Trợ lý đã soạn, chờ trưởng ban duyệt
    2. Duyệt và trả kết quả lên trên (Chỉ huy trưởng Ban CHQS cấp xã) → Trưởng ban đã duyệt — đã lên cấp trên
    3. Thay bằng bản mới (Chỉ huy trưởng Ban CHQS cấp xã) → Đã có bản mới thay
- **Luồng thay thế:** Sửa kết quả đang soạn; Huỷ bản kết quả chưa trả lên; Trả lại trợ lý sửa; Rút lại để bổ sung; Yêu cầu bổ sung.
- **Việc làm trong chặng (không đổi chặng):** Trình ký yêu cầu bổ sung.
- **Hậu điều kiện:** Hồ sơ "Kết quả trả lên cấp trên" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Soạn kết quả trả lên" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Kết quả trả lên cấp trên" ở chặng "Trợ lý đã soạn, chờ trưởng ban duyệt" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Soạn kết quả trả lên", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Trợ lý đã soạn, chờ trưởng ban duyệt", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Duyệt và trả kết quả lên trên" thì hồ sơ sang chặng "Trưởng ban đã duyệt — đã lên cấp trên". |
| AC-05 | Khi hồ sơ ở chặng "Cấp trên yêu cầu bổ sung, Trưởng ban đã duyệt — đã lên cấp trên", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Thay bằng bản mới" thì hồ sơ sang chặng "Đã có bản mới thay". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã rút lại để bổ sung, Đã có bản mới thay, Trợ lý đã huỷ — chưa trả lên) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-004. Xử lý hồ sơ "Bản giao chỉ tiêu, mốc xuống cấp dưới"

- **Quy trình:** QT-MCT2-02 — Giao chỉ tiêu hai bậc và theo dõi thực hiện (yêu cầu YC-MCT2-010).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã; Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Bản giao chỉ tiêu, mốc xuống cấp dưới".
- **Luồng chính:**
    1. Đề xuất phần chia (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Nháp, chờ duyệt
    2. Duyệt và giao xuống (Chỉ huy trưởng Ban CHQS cấp xã) → Chờ nhận
    3. Nhận việc cấp trên giao (Chỉ huy trưởng Ban CHQS cấp xã) → Đã nhận
    4. Xác nhận hoàn thành (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã báo xong
- **Luồng thay thế:** Bỏ dòng này; Bị cấp nhận trả lại; Bản giao bị thu hồi; Bản giao đã nhận được khôi phục (văn bản thu hồi bị trả); Bản giao chưa nhận được khôi phục (văn bản thu hồi bị trả).
- **Việc làm trong chặng (không đổi chặng):** Sửa phần chia; Trình ký văn bản giao việc; Báo cáo đã thực hiện xong; Nhắc cấp nhận; Báo tiến độ theo lời nhắc; Bản giao mang số, hạn mới; Bản giao lùi về số, hạn trước điều chỉnh.
- **Hậu điều kiện:** Hồ sơ "Bản giao chỉ tiêu, mốc xuống cấp dưới" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Đề xuất phần chia" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Bản giao chỉ tiêu, mốc xuống cấp dưới" ở chặng "Nháp, chờ duyệt" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Đề xuất phần chia", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Nháp, chờ duyệt", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Duyệt và giao xuống" thì hồ sơ sang chặng "Chờ nhận". |
| AC-05 | Khi hồ sơ ở chặng "Chờ nhận", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Nhận việc cấp trên giao" thì hồ sơ sang chặng "Đã nhận". |
| AC-06 | Bước "Báo cáo đã thực hiện xong" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã báo xong — đang chờ cấp giao xác nhận». |
| AC-07 | Bước "Xác nhận hoàn thành" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «cấp nhận chưa báo xong — chưa có gì để xác nhận». |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã huỷ nháp, Đã báo xong) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-005. Xử lý hồ sơ "Số đạt đã báo"

- **Quy trình:** QT-MCT2-02 — Giao chỉ tiêu hai bậc và theo dõi thực hiện (yêu cầu YC-MCT2-010).
- **Tác nhân:** Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Số đạt đã báo".
- **Luồng chính:**
    1. Báo số đạt (Trợ lý Quân lực) → Đã báo
    2. Thay bằng số khác (Trợ lý Quân lực) → Đã thay
- **Hậu điều kiện:** Hồ sơ "Số đạt đã báo" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Báo số đạt" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Số đạt đã báo" ở chặng "Đã báo" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Báo số đạt", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã báo", Trợ lý Quân lực thực hiện "Thay bằng số khác" thì hồ sơ sang chặng "Đã thay". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã thay) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-006. Xử lý hồ sơ "Cuộc thanh tra, kiểm tra"

- **Quy trình:** QT-MCT2-03 — Thanh tra, kiểm tra, giám sát (yêu cầu YC-MCT2-011).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Cuộc thanh tra, kiểm tra".
- **Luồng chính:**
    1. Ban hành quyết định, kế hoạch kiểm tra (Chỉ huy trưởng Ban CHQS cấp xã) → Đã ban hành quyết định
    2. Tiến hành kiểm tra (Chỉ huy trưởng Ban CHQS cấp xã) → Đang tiến hành
    3. Ký kết luận, nêu kiến nghị (Chỉ huy trưởng Ban CHQS cấp xã) → Đã kết luận, kiến nghị
    4. Bắt đầu theo dõi khắc phục (Chỉ huy trưởng Ban CHQS cấp xã) → Đang theo dõi khắc phục
    5. Khép hồ sơ theo dõi kết luận giám sát (Chỉ huy trưởng Ban CHQS cấp xã) → Đã khắc phục xong, đóng cuộc
- **Luồng thay thế:** Báo cáo đã khắc phục; Chấp nhận kết quả khắc phục; Trả lại, yêu cầu khắc phục tiếp; Xác nhận khắc phục xong, đóng cuộc; Mở hồ sơ theo dõi kết luận giám sát.
- **Việc làm trong chặng (không đổi chặng):** Ghi nhận đã công khai kết luận; Ghi quyết định cho ngừng giảng dạy; Ghi quyết định điều chỉnh, phân luồng.
- **Hậu điều kiện:** Hồ sơ "Cuộc thanh tra, kiểm tra" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Ban hành quyết định, kế hoạch kiểm tra" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Cuộc thanh tra, kiểm tra" ở chặng "Đã ban hành quyết định" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ban hành quyết định, kế hoạch kiểm tra", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ban hành quyết định", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Tiến hành kiểm tra" thì hồ sơ sang chặng "Đang tiến hành". |
| AC-05 | Khi hồ sơ ở chặng "Đang tiến hành", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ký kết luận, nêu kiến nghị" thì hồ sơ sang chặng "Đã kết luận, kiến nghị". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã khắc phục xong, đóng cuộc) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-007. Xử lý hồ sơ "Trạng thái sẵn sàng chiến đấu của địa bàn"

- **Quy trình:** QT-MCT2-04 — Chuyển trạng thái sẵn sàng chiến đấu (yêu cầu YC-MCT2-012).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Trạng thái sẵn sàng chiến đấu của địa bàn".
- **Luồng chính:**
    1. Ghi nhận mức sẵn sàng chiến đấu của địa bàn (Chỉ huy trưởng Ban CHQS cấp xã) → Thường xuyên
- **Việc làm trong chặng (không đổi chặng):** Nâng lên mức tăng cường; Nâng lên mức cao; Nâng lên mức toàn bộ; Hạ xuống mức cao; Hạ xuống mức tăng cường; Hạ xuống mức thường xuyên; Chuyển mức sẵn sàng chiến đấu của một đơn vị; Ghi giờ chuyển xong trạng thái; …
- **Hậu điều kiện:** Hồ sơ "Trạng thái sẵn sàng chiến đấu của địa bàn" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Ghi nhận mức sẵn sàng chiến đấu của địa bàn" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Trạng thái sẵn sàng chiến đấu của địa bàn" ở chặng "Thường xuyên" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi nhận mức sẵn sàng chiến đấu của địa bàn", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Bước "Ghi giờ chuyển xong trạng thái" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa ghi lệnh chuyển trạng thái nào có giờ nhận lệnh — ghi lệnh trước rồi mới ghi giờ chuyển xong». |
| AC-05 | Bước "Ghi giờ chuyển xong trạng thái" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «lệnh này đã ghi giờ chuyển xong rồi». |
| AC-06 | Bước "Nâng lên mức tăng cường" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-07 | Hồ sơ ở chặng kết thúc (Thường xuyên, Tăng cường, Cao, Toàn bộ) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-008. Xử lý hồ sơ "Tin cảnh báo, báo động"

- **Quy trình:** QT-MCT2-05 — Tin cảnh báo (yêu cầu YC-MCT2-013).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Tin cảnh báo, báo động".
- **Luồng chính:**
    1. Tiếp nhận tin cảnh báo (Trợ lý Tác huấn) → Đã tiếp nhận
    2. Xác minh có thật (Chỉ huy trưởng Ban CHQS cấp xã) → Đã xác minh, có thật
- **Luồng thay thế:** Bắt đầu xác minh; Bỏ tin — không có căn cứ; Chuyển tin sang cơ quan khác.
- **Hậu điều kiện:** Hồ sơ "Tin cảnh báo, báo động" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Tiếp nhận tin cảnh báo" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Tin cảnh báo, báo động" ở chặng "Đã tiếp nhận" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Tiếp nhận tin cảnh báo", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã tiếp nhận, Đang xác minh", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Xác minh có thật" thì hồ sơ sang chặng "Đã xác minh, có thật". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã xác minh, có thật, Không có căn cứ, đã bỏ, Đã chuyển cơ quan khác) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-009. Xử lý hồ sơ "Tài sản đã huy động của dân"

- **Quy trình:** QT-MCT2-06 — Vụ việc ứng phó sự cố, thiên tai, tìm kiếm cứu nạn (yêu cầu YC-MCT2-014).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Tài sản đã huy động của dân".
- **Luồng chính:**
    1. Kê tài sản đã huy động (Chỉ huy trưởng Ban CHQS cấp xã) → Đang mượn
    2. Ghi nhận tài sản hư hỏng (Chỉ huy trưởng Ban CHQS cấp xã) → Hư hỏng, chờ bồi thường
    3. Ghi nhận đã bồi thường (Chỉ huy trưởng Ban CHQS cấp xã) → Đã bồi thường
- **Luồng thay thế:** Hoàn trả tài sản cho chủ sở hữu.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản thông báo gia hạn; Gia hạn trả tiền bồi thường; Ghi trễ hạn trả tiền bồi thường.
- **Hậu điều kiện:** Hồ sơ "Tài sản đã huy động của dân" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Kê tài sản đã huy động" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Tài sản đã huy động của dân" ở chặng "Đang mượn" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Kê tài sản đã huy động", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang mượn", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ghi nhận tài sản hư hỏng" thì hồ sơ sang chặng "Hư hỏng, chờ bồi thường". |
| AC-05 | Khi hồ sơ ở chặng "Hư hỏng, chờ bồi thường", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ghi nhận đã bồi thường" thì hồ sơ sang chặng "Đã bồi thường". |
| AC-06 | Bước "Trình ký văn bản thông báo gia hạn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «món này chưa có hạn trả tiền bồi thường». |
| AC-07 | Bước "Trình ký văn bản thông báo gia hạn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đã gia hạn một lần — luật chỉ cho gia hạn một lần, tối đa 30 ngày». |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã hoàn trả, Đã bồi thường) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-010. Xử lý hồ sơ "Vụ việc ứng phó"

- **Quy trình:** QT-MCT2-06 — Vụ việc ứng phó sự cố, thiên tai, tìm kiếm cứu nạn (yêu cầu YC-MCT2-014).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Trợ lý Tác huấn; Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Vụ việc ứng phó".
- **Luồng chính:**
    1. Mở vụ việc ứng phó (Chỉ huy trưởng Ban CHQS cấp xã) → Đang đánh giá, chuẩn bị lực lượng
    2. Kết thúc vụ việc (Chỉ huy trưởng Ban CHQS cấp xã) → Đã kết thúc
    3. Chốt ngày công của vụ việc (Trợ lý Tác huấn) → Đã chốt ngày công
    4. Duyệt số ngày công (Chỉ huy trưởng Ban CHQS cấp xã) → Đã duyệt ngày công
- **Luồng thay thế:** Bắt đầu ứng phó.
- **Việc làm trong chặng (không đổi chặng):** Huy động lực lượng, phương tiện; Rút đơn vị, trả phương tiện về kho; Ghi diễn biến; Lập phương án hiệp đồng; Ghi nhận hiệp đồng; Nâng cấp độ phòng thủ dân sự; Báo vụ việc lên Bộ CHQS tỉnh; Trình ký đề nghị Uỷ ban nhân dân huy động; …
- **Hậu điều kiện:** Hồ sơ "Vụ việc ứng phó" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Mở vụ việc ứng phó" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Vụ việc ứng phó" ở chặng "Đang đánh giá, chuẩn bị lực lượng" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở vụ việc ứng phó", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang ứng phó, Đang đánh giá, chuẩn bị lực lượng", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Kết thúc vụ việc" thì hồ sơ sang chặng "Đã kết thúc". |
| AC-05 | Khi hồ sơ ở chặng "Đã kết thúc", Trợ lý Tác huấn thực hiện "Chốt ngày công của vụ việc" thì hồ sơ sang chặng "Đã chốt ngày công". |
| AC-06 | Bước "Chốt ngày công của vụ việc" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «số ngày của vụ việc này đã chốt rồi — đây là căn cứ chi trả trợ cấp ngày công, chốt lại sẽ cộng dồn sai». |
| AC-07 | Bước "Duyệt số ngày công" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa chốt số ngày công thì chưa có gì để duyệt — Trợ lý Tác huấn chốt trước». |
| AC-08 | Bước "Ghi kết quả huy động" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã duyệt ngày công) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-011. Xử lý hồ sơ "Cấp độ phòng thủ dân sự của vụ việc"

- **Quy trình:** QT-MCT2-07 — Cấp độ phòng thủ dân sự (yêu cầu YC-MCT2-015).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Cấp độ phòng thủ dân sự của vụ việc".
- **Luồng chính:**
    1. Soạn đề xuất ban bố cấp độ phòng thủ dân sự (Trợ lý Tác huấn) → Đang soạn đề xuất
    2. Gửi đề xuất ban bố cấp độ phòng thủ dân sự (Chỉ huy trưởng Ban CHQS cấp xã) → Đã đề xuất, chờ Chủ tịch ký
    3. Ghi nhận quyết định ban bố đã ký (Chỉ huy trưởng Ban CHQS cấp xã) → Đã ban bố
    4. Cấp độ hết hiệu lực (Chỉ huy trưởng Ban CHQS cấp xã) → Hết hiệu lực
- **Luồng thay thế:** Rút đề xuất ban bố về để sửa; Rút hẳn đề xuất ban bố; Ghi nhận quyết định ban bố theo chỉ đạo của cấp trên; Ghi nhận không ban bố; Đề xuất bãi bỏ cấp độ phòng thủ dân sự; Ghi nhận quyết định bãi bỏ, đã công bố; Ghi nhận không bãi bỏ; Ghi nhận cấp trên bãi bỏ cấp độ; Thay bằng hồ sơ cấp độ mới.
- **Việc làm trong chặng (không đổi chặng):** Sửa dự thảo đề xuất ban bố; Trình ký văn bản đề xuất ban bố cấp độ phòng thủ dân sự; Ghi nhận đã công bố, đã báo cáo cấp trên; Kéo dài, rút ngắn thời gian áp dụng; Trình ký văn bản đề xuất bãi bỏ cấp độ phòng thủ dân sự.
- **Hậu điều kiện:** Hồ sơ "Cấp độ phòng thủ dân sự của vụ việc" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Soạn đề xuất ban bố cấp độ phòng thủ dân sự" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Cấp độ phòng thủ dân sự của vụ việc" ở chặng "Đang soạn đề xuất" và ghi nhật ký. |
| AC-02 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-03 | Khi hồ sơ ở chặng "Đang soạn đề xuất", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Gửi đề xuất ban bố cấp độ phòng thủ dân sự" thì hồ sơ sang chặng "Đã đề xuất, chờ Chủ tịch ký". |
| AC-04 | Khi hồ sơ ở chặng "Đã đề xuất, chờ Chủ tịch ký", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ghi nhận quyết định ban bố đã ký" thì hồ sơ sang chặng "Đã ban bố". |
| AC-05 | Bước "Trình ký văn bản đề xuất bãi bỏ cấp độ phòng thủ dân sự" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «cấp độ này do cấp trên chỉ đạo ban bố — chỉ cấp trên bãi bỏ, đơn vị ghi lại quyết định bãi bỏ của cấp trên». |
| AC-06 | Bước "Ghi nhận quyết định ban bố đã ký" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã bãi bỏ, Không ban bố, Đã rút đề xuất, Hết hiệu lực) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-012. Xử lý hồ sơ "Vụ tàu bay không người lái"

- **Quy trình:** QT-MCT2-08 — Xử lý tàu bay không người lái, phương tiện bay siêu nhẹ (yêu cầu YC-MCT2-016).
- **Tác nhân:** Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Vụ tàu bay không người lái".
- **Luồng chính:**
    1. Ghi tin tàu bay không người lái (Trợ lý Tác huấn) → Đã ghi tin
    2. Khép vụ (Trợ lý Tác huấn) → Đã khép
- **Luồng thay thế:** Đình chỉ bay; Gây nhiễu, buộc hạ cánh, thu giữ; Bàn giao thiết bị thu giữ.
- **Việc làm trong chặng (không đổi chặng):** Kiểm tra phép bay.
- **Hậu điều kiện:** Hồ sơ "Vụ tàu bay không người lái" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Ghi tin tàu bay không người lái" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Vụ tàu bay không người lái" ở chặng "Đã ghi tin" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi tin tàu bay không người lái", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ghi tin, Đã đình chỉ bay", Trợ lý Tác huấn thực hiện "Khép vụ" thì hồ sơ sang chặng "Đã khép". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã khép) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-013. Xử lý hồ sơ "Lực lượng đóng trên địa bàn"

- **Quy trình:** QT-MCT2-09 — Lực lượng đóng quân trên địa bàn (yêu cầu YC-MCT2-017).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Lực lượng đóng trên địa bàn".
- **Luồng chính:**
    1. Ghi nhận lực lượng trên địa bàn (Trợ lý Tác huấn) → Đã ghi nhận
    2. Ghi nhận thôi đóng quân trên địa bàn (Trợ lý Tác huấn) → Đã rút khỏi địa bàn
- **Luồng thay thế:** Xác nhận đã trao đổi, thống nhất; Ghi nhận đã vào quy chế phối hợp; Mở đợt rà soát định kỳ; Xác nhận còn phù hợp, đặt hạn kế tiếp.
- **Việc làm trong chặng (không đổi chặng):** Sửa thông tin lực lượng; Ghi nhận biên bản buổi thống nhất.
- **Hậu điều kiện:** Hồ sơ "Lực lượng đóng trên địa bàn" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Ghi nhận lực lượng trên địa bàn" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Lực lượng đóng trên địa bàn" ở chặng "Đã ghi nhận" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi nhận lực lượng trên địa bàn", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ghi nhận, Đã trao đổi, thống nhất, Đang trong quy chế phối hợp, Đang rà soát định kỳ", Trợ lý Tác huấn thực hiện "Ghi nhận thôi đóng quân trên địa bàn" thì hồ sơ sang chặng "Đã rút khỏi địa bàn". |
| AC-05 | Bước "Ghi nhận đã vào quy chế phối hợp" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa trao đổi, thống nhất với lực lượng này thì chưa đưa vào quy chế phối hợp được». |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã rút khỏi địa bàn) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-014. Xử lý hồ sơ "Quyết định gọi nhập ngũ"

- **Quy trình:** QT-MCT2-10 — Tuyển quân, giao quân (yêu cầu YC-MCT2-018).
- **Tác nhân:** Trợ lý Quân lực.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Quyết định gọi nhập ngũ".
- **Luồng chính:**
    1. Ghi quyết định gọi nhập ngũ (Trợ lý Quân lực) → Đã có quyết định gọi
    2. Sang chặng Đang tại ngũ — giao quân (Trợ lý Quân lực) → Đang tại ngũ
    3. Ghi xuất ngũ từ hồ sơ tiếp nhận (Trợ lý Quân lực) → Đã xuất ngũ
- **Luồng thay thế:** Ghi đơn vị trả về địa phương; Ghi không nhập ngũ — vắng lúc giao quân; Mở bản ghi Đang tại ngũ — hiện trạng khi đưa hệ vào dùng.
- **Hậu điều kiện:** Hồ sơ "Quyết định gọi nhập ngũ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Ghi quyết định gọi nhập ngũ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Quyết định gọi nhập ngũ" ở chặng "Đã có quyết định gọi" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi quyết định gọi nhập ngũ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã có quyết định gọi", Trợ lý Quân lực thực hiện "Sang chặng Đang tại ngũ — giao quân" thì hồ sơ sang chặng "Đang tại ngũ". |
| AC-05 | Khi hồ sơ ở chặng "Đang tại ngũ", Trợ lý Quân lực thực hiện "Ghi xuất ngũ từ hồ sơ tiếp nhận" thì hồ sơ sang chặng "Đã xuất ngũ". |
| AC-06 | Bước "Ghi quyết định gọi nhập ngũ" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-07 | Hồ sơ ở chặng kết thúc (Không nhập ngũ, Đã xuất ngũ, Đơn vị trả về địa phương) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-015. Xử lý hồ sơ "Đợt tuyển quân"

- **Quy trình:** QT-MCT2-10 — Tuyển quân, giao quân (yêu cầu YC-MCT2-018).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt tuyển quân".
- **Luồng chính:**
    1. Mở đợt tuyển quân (Trợ lý Quân lực) → Đã mở đợt
    2. Ghi kết quả sơ tuyển (Trợ lý Quân lực) → Đang sơ tuyển
    3. Ghi kết quả khám sức khoẻ (Trợ lý Quân lực) → Đang khám sức khoẻ
    4. Gửi danh sách lên tỉnh (Trợ lý Quân lực) → Đã gửi danh sách lên tỉnh
    5. Tỉnh xác nhận danh sách — văn bản đã phát hành (Chỉ huy Bộ CHQS cấp tỉnh) → Tỉnh đã quyết định danh sách
    6. Ghi quyết định gọi nhập ngũ (Trợ lý Quân lực) → Đã gọi nhập ngũ
    7. Ghi kết quả giao quân (Trợ lý Quân lực) → Đã giao quân
    8. Đóng đợt tuyển quân (Trợ lý Quân lực) → Đã đóng đợt
- **Luồng thay thế:** Yêu cầu xã bổ sung danh sách; Huỷ đợt tuyển quân.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản gửi danh sách lên tỉnh; Trình ký văn bản yêu cầu xã bổ sung danh sách; Trình ký văn bản xác nhận danh sách; Lập biên bản người vắng không lý do; Ghi người bị trả về; Ghi gọi bổ sung; Ghi niêm yết danh sách tạm hoãn, miễn; Đánh dấu dân quân thường trực thuộc diện tạm hoãn.
- **Hậu điều kiện:** Hồ sơ "Đợt tuyển quân" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Mở đợt tuyển quân" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt tuyển quân" ở chặng "Đã mở đợt" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở đợt tuyển quân", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã mở đợt, Đang sơ tuyển", Trợ lý Quân lực thực hiện "Ghi kết quả sơ tuyển" thì hồ sơ sang chặng "Đang sơ tuyển". |
| AC-05 | Khi hồ sơ ở chặng "Đang sơ tuyển, Đang khám sức khoẻ", Trợ lý Quân lực thực hiện "Ghi kết quả khám sức khoẻ" thì hồ sơ sang chặng "Đang khám sức khoẻ". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã đóng đợt, Đã huỷ đợt) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-016. Xử lý hồ sơ "Tiếp nhận quân nhân xuất ngũ"

- **Quy trình:** QT-MCT2-11 — Tiếp nhận quân nhân xuất ngũ (yêu cầu YC-MCT2-019).
- **Tác nhân:** Chỉ huy Bộ CHQS cấp tỉnh; Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Tiếp nhận quân nhân xuất ngũ".
- **Luồng chính:**
    1. Nhận công văn báo xuất ngũ (Chỉ huy Bộ CHQS cấp tỉnh) → Đã có thông báo xuất ngũ
    2. Ghi nhận bàn giao quân nhân xuất ngũ (Chỉ huy Bộ CHQS cấp tỉnh) → Chờ đăng ký ngạch dự bị
    3. Đăng ký phục vụ trong ngạch dự bị (Trợ lý Quân lực) → Đã đăng ký ngạch dự bị
    4. Khép hồ sơ tiếp nhận (Chỉ huy Bộ CHQS cấp tỉnh) → Đã khép
- **Luồng thay thế:** Huỷ hồ sơ nhập nhầm; Thêm quân nhân vào công văn đã nhận; Ghi bàn giao — quân nhân chưa về địa phương; Ghi nhận quân nhân đã về địa phương; Ghi quá hạn đăng ký ngạch dự bị.
- **Việc làm trong chặng (không đổi chặng):** Sửa thông tin công văn báo xuất ngũ; Đề nghị xử lý vi phạm vì đăng ký muộn; Lập biên bản vi phạm vì đăng ký muộn.
- **Hậu điều kiện:** Hồ sơ "Tiếp nhận quân nhân xuất ngũ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy Bộ CHQS cấp tỉnh, khi chọn "Nhận công văn báo xuất ngũ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Tiếp nhận quân nhân xuất ngũ" ở chặng "Đã có thông báo xuất ngũ" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Nhận công văn báo xuất ngũ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã có thông báo xuất ngũ", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Ghi nhận bàn giao quân nhân xuất ngũ" thì hồ sơ sang chặng "Chờ đăng ký ngạch dự bị". |
| AC-05 | Khi hồ sơ ở chặng "Chờ đăng ký ngạch dự bị, Quá hạn đăng ký", Trợ lý Quân lực thực hiện "Đăng ký phục vụ trong ngạch dự bị" thì hồ sơ sang chặng "Đã đăng ký ngạch dự bị". |
| AC-06 | Bước "Lập biên bản vi phạm vì đăng ký muộn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Trợ lý Quân lực chưa đề nghị xử lý vi phạm cho hồ sơ này». |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã khép, Đã huỷ) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-017. Xử lý hồ sơ "Thí sinh sơ tuyển vào trường Quân đội"

- **Quy trình:** QT-MCT2-12 — Sơ tuyển tuyển sinh quân sự (yêu cầu YC-MCT2-020).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Thí sinh sơ tuyển vào trường Quân đội".
- **Luồng chính:**
    1. Đăng ký thí sinh sơ tuyển (Trợ lý Quân lực) → Đã đăng ký sơ tuyển
    2. Gửi hồ sơ sơ tuyển lên tỉnh (Trợ lý Quân lực) → Đã gửi tỉnh
    3. Kết luận đủ tiêu chuẩn (Chỉ huy Bộ CHQS cấp tỉnh) → Đủ tiêu chuẩn
    4. Bàn giao hồ sơ cho trường (Chỉ huy Bộ CHQS cấp tỉnh) → Đã gửi hồ sơ cho trường
    5. Ghi trúng tuyển (Trợ lý Quân lực) → Trúng tuyển
- **Luồng thay thế:** Ghi không trúng tuyển; Rút khỏi sơ tuyển; Kết luận không đủ tiêu chuẩn.
- **Việc làm trong chặng (không đổi chặng):** Ghi kết quả khám sơ tuyển sức khoẻ; Ghi kết quả xác minh chính trị; Trình ký văn bản gửi hồ sơ sơ tuyển lên tỉnh; Thông báo kết quả sơ tuyển cho thí sinh.
- **Hậu điều kiện:** Hồ sơ "Thí sinh sơ tuyển vào trường Quân đội" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Đăng ký thí sinh sơ tuyển" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Thí sinh sơ tuyển vào trường Quân đội" ở chặng "Đã đăng ký sơ tuyển" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Đăng ký thí sinh sơ tuyển", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã đăng ký sơ tuyển", Trợ lý Quân lực thực hiện "Gửi hồ sơ sơ tuyển lên tỉnh" thì hồ sơ sang chặng "Đã gửi tỉnh". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi tỉnh", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Kết luận đủ tiêu chuẩn" thì hồ sơ sang chặng "Đủ tiêu chuẩn". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Không đủ tiêu chuẩn, Trúng tuyển, Không trúng tuyển, Đã rút) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-018. Xử lý hồ sơ "Bản sắp xếp đơn vị dự bị động viên"

- **Quy trình:** QT-MCT2-13 — Sắp xếp quân nhân dự bị, phương tiện kỹ thuật dự bị vào đơn vị dự bị động viên (yêu cầu YC-MCT2-021).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Bản sắp xếp đơn vị dự bị động viên".
- **Luồng chính:**
    1. Mở bản sắp xếp (Trợ lý Quân lực) → Đang lập
    2. Gửi tỉnh duyệt (Trợ lý Quân lực) → Đã gửi tỉnh
    3. Duyệt bản sắp xếp (Chỉ huy Bộ CHQS cấp tỉnh) → Tỉnh đã duyệt
    4. Khép bản sắp xếp (Trợ lý Quân lực) → Đã khép
- **Luồng thay thế:** Yêu cầu xã bổ sung; Đưa người, phương tiện ra.
- **Việc làm trong chặng (không đổi chặng):** Thêm người, phương tiện; Bỏ dòng; Trình ký văn bản gửi bản sắp xếp lên tỉnh; Trình ký văn bản yêu cầu xã bổ sung bản sắp xếp; Ghi đã báo cho người được xếp; Ghi biên bản giao nhận.
- **Hậu điều kiện:** Hồ sơ "Bản sắp xếp đơn vị dự bị động viên" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Mở bản sắp xếp" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Bản sắp xếp đơn vị dự bị động viên" ở chặng "Đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở bản sắp xếp", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập", Trợ lý Quân lực thực hiện "Gửi tỉnh duyệt" thì hồ sơ sang chặng "Đã gửi tỉnh". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi tỉnh", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Duyệt bản sắp xếp" thì hồ sơ sang chặng "Tỉnh đã duyệt". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã khép) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-019. Xử lý hồ sơ "Đợt gọi quân nhân dự bị"

- **Quy trình:** QT-MCT2-14 — Gọi quân nhân dự bị tập trung huấn luyện, diễn tập, kiểm tra sẵn sàng (yêu cầu YC-MCT2-022).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt gọi quân nhân dự bị".
- **Luồng chính:**
    1. Mở đợt gọi (Trợ lý Quân lực) → Đang phúc tra
    2. Gửi danh sách đề nghị (Trợ lý Quân lực) → Đã gửi danh sách
    3. Ghi nhận lệnh gọi (Trợ lý Quân lực) → Đã có lệnh gọi
    4. Ghi kết quả giao lệnh (Trợ lý Quân lực) → Đã giao lệnh
    5. Ghi có mặt ngày tập trung (Trợ lý Quân lực) → Đã tập trung
    6. Ghi bàn giao cho đơn vị nhận quân (Trợ lý Quân lực) → Đã bàn giao
- **Luồng thay thế:** Nhận lệnh gọi của cấp trên; Huỷ đợt gọi.
- **Việc làm trong chặng (không đổi chặng):** Ghi kết quả phúc tra; Chọn người đề nghị gọi; Trình ký văn bản gửi danh sách đề nghị; Lập biên bản người vắng không lý do; Ký biên bản, lập vụ vi phạm; Ghi đã báo cấp trên người không chuyển được lệnh.
- **Hậu điều kiện:** Hồ sơ "Đợt gọi quân nhân dự bị" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Mở đợt gọi" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt gọi quân nhân dự bị" ở chặng "Đang phúc tra" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở đợt gọi", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang phúc tra", Trợ lý Quân lực thực hiện "Gửi danh sách đề nghị" thì hồ sơ sang chặng "Đã gửi danh sách". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi danh sách", Trợ lý Quân lực thực hiện "Ghi nhận lệnh gọi" thì hồ sơ sang chặng "Đã có lệnh gọi". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã bàn giao, Đã huỷ) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-020. Xử lý hồ sơ "Đợt huy động lực lượng dự bị động viên"

- **Quy trình:** QT-MCT2-15 — Huy động lực lượng dự bị động viên (yêu cầu YC-MCT2-023).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt huy động lực lượng dự bị động viên".
- **Luồng chính:**
    1. Lập sẵn lệnh (Trợ lý Quân lực) → Đã lập sẵn
    2. Ghi số, phát lệnh (Chỉ huy trưởng Ban CHQS cấp xã) → Đã phát lệnh
    3. Ghi kết quả giao lệnh (Trợ lý Quân lực) → Đã giao lệnh
    4. Ghi có mặt tại nơi tập trung (Trợ lý Quân lực) → Đã tập trung
    5. Ghi bàn giao cho đơn vị nhận quân (Trợ lý Quân lực) → Đã bàn giao
    6. Ghi tiếp nhận lại lực lượng (Trợ lý Quân lực) → Đã tiếp nhận lại
- **Luồng thay thế:** Huỷ lệnh lập sẵn.
- **Việc làm trong chặng (không đổi chặng):** Rà soát danh sách; Lập biên bản người vắng không lý do; Ký biên bản, lập vụ vi phạm; Lập biên bản chủ phương tiện không đưa xe đến tập trung; Ký biên bản chủ phương tiện, lập vụ vi phạm.
- **Hậu điều kiện:** Hồ sơ "Đợt huy động lực lượng dự bị động viên" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Lập sẵn lệnh" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt huy động lực lượng dự bị động viên" ở chặng "Đã lập sẵn" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập sẵn lệnh", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã lập sẵn", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Ghi số, phát lệnh" thì hồ sơ sang chặng "Đã phát lệnh". |
| AC-05 | Khi hồ sơ ở chặng "Đã phát lệnh", Trợ lý Quân lực thực hiện "Ghi kết quả giao lệnh" thì hồ sơ sang chặng "Đã giao lệnh". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã tiếp nhận lại, Đã huỷ) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-021. Xử lý hồ sơ "Phương tiện trong sổ"

- **Quy trình:** QT-MCT2-16 — Sổ phương tiện kỹ thuật dự bị và phương tiện trong phương án phòng thủ dân sự (yêu cầu YC-MCT2-024).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Phương tiện trong sổ".
- **Luồng chính:**
    1. Ghi phương tiện vào phương án phòng thủ dân sự (Trợ lý Quân lực) → Trong phương án PTDS
    2. Đưa ra khỏi phương án phòng thủ dân sự (Trợ lý Quân lực) → Đã đưa ra khỏi phương án
- **Luồng thay thế:** Khai phương tiện kỹ thuật dự bị; Khai phương tiện của cơ quan, tổ chức; Nhập phương tiện từ dữ liệu đăng ký của Công an, Sở; Duyệt, đăng ký và cấp giấy chứng nhận; Từ chối đăng ký; Xoá đăng ký.
- **Việc làm trong chặng (không đổi chặng):** Sửa thông tin phương tiện trong phương án; Sửa thông tin phương tiện; Báo thay đổi của phương tiện.
- **Hậu điều kiện:** Hồ sơ "Phương tiện trong sổ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Ghi phương tiện vào phương án phòng thủ dân sự" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Phương tiện trong sổ" ở chặng "Trong phương án PTDS" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi phương tiện vào phương án phòng thủ dân sự", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Trong phương án PTDS", Trợ lý Quân lực thực hiện "Đưa ra khỏi phương án phòng thủ dân sự" thì hồ sơ sang chặng "Đã đưa ra khỏi phương án". |
| AC-05 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-06 | Hồ sơ ở chặng kết thúc (Không đăng ký, Đã xoá đăng ký, Đã đưa ra khỏi phương án) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-022. Xử lý hồ sơ "Năng lực trong danh mục"

- **Quy trình:** QT-MCT2-17 — Sổ cơ sở và dây chuyền động viên công nghiệp (yêu cầu YC-MCT2-025).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Năng lực trong danh mục".
- **Luồng chính:**
    1. Thêm năng lực vào danh mục (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Trong danh mục
- **Hậu điều kiện:** Hồ sơ "Năng lực trong danh mục" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Thêm năng lực vào danh mục" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Năng lực trong danh mục" ở chặng "Trong danh mục" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Thêm năng lực vào danh mục", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Hồ sơ ở chặng kết thúc (Trong danh mục) không chuyển sang chặng khác. |
| AC-05 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-023. Xử lý hồ sơ "Cơ sở động viên công nghiệp"

- **Quy trình:** QT-MCT2-17 — Sổ cơ sở và dây chuyền động viên công nghiệp (yêu cầu YC-MCT2-025).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Người đại diện cơ sở động viên công nghiệp.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Cơ sở động viên công nghiệp".
- **Luồng chính:**
    1. Khảo sát cơ sở (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã khảo sát
    2. Đăng ký vào danh mục (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã đăng ký vào danh mục
    3. Đưa khỏi danh mục (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã đưa khỏi danh mục
- **Luồng thay thế:** Không chọn cơ sở; Báo thay đổi của cơ sở; Xác nhận thay đổi cơ sở đã báo — văn bản báo cáo đã phát hành.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản báo cáo thay đổi cơ sở; Ghi thay đổi của cơ sở.
- **Hậu điều kiện:** Hồ sơ "Cơ sở động viên công nghiệp" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Khảo sát cơ sở" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Cơ sở động viên công nghiệp" ở chặng "Đã khảo sát" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Khảo sát cơ sở", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã khảo sát", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Đăng ký vào danh mục" thì hồ sơ sang chặng "Đã đăng ký vào danh mục". |
| AC-05 | Khi hồ sơ ở chặng "Đã đăng ký vào danh mục", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Đưa khỏi danh mục" thì hồ sơ sang chặng "Đã đưa khỏi danh mục". |
| AC-06 | Hồ sơ ở chặng kết thúc (Không chọn, Đã đưa khỏi danh mục) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-024. Xử lý hồ sơ "Dây chuyền động viên công nghiệp"

- **Quy trình:** QT-MCT2-17 — Sổ cơ sở và dây chuyền động viên công nghiệp (yêu cầu YC-MCT2-025).
- **Tác nhân:** Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Người đại diện cơ sở động viên công nghiệp.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Dây chuyền động viên công nghiệp".
- **Luồng chính:**
    1. Mở dây chuyền (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đang chuẩn bị
    2. Ghi quyết định thu hồi dây chuyền (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đang thu hồi
    3. Ghi trả trang thiết bị khi thu hồi (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã trả thiết bị
    4. Khép thu hồi dây chuyền (Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh) → Đã thu hồi
- **Luồng thay thế:** Đưa vào hoạt động; Báo thay đổi của dây chuyền; Xác nhận thay đổi dây chuyền đã báo — văn bản báo cáo đã phát hành; Xác nhận đã trình UBND tỉnh — tờ trình thay đổi dây chuyền đã phát…; Ghi văn bản UBND tỉnh về thay đổi dây chuyền; Ghi UBND tỉnh trả lại tờ trình thay đổi dây chuyền; Ghi quyết định hủy thu hồi dây chuyền.
- **Việc làm trong chặng (không đổi chặng):** Ghi bàn giao trang thiết bị; Ghi chỉ tiêu; Trình ký văn bản báo cáo thay đổi dây chuyền; Ghi thay đổi của dây chuyền; Ghi bồi thường thiết bị mất, hỏng.
- **Hậu điều kiện:** Hồ sơ "Dây chuyền động viên công nghiệp" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh, khi chọn "Mở dây chuyền" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Dây chuyền động viên công nghiệp" ở chặng "Đang chuẩn bị" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở dây chuyền", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang chuẩn bị, Đang hoạt động, Cơ sở đã báo thay đổi, Chờ UBND tỉnh", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Ghi quyết định thu hồi dây chuyền" thì hồ sơ sang chặng "Đang thu hồi". |
| AC-05 | Khi hồ sơ ở chặng "Đang thu hồi", Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh thực hiện "Ghi trả trang thiết bị khi thu hồi" thì hồ sơ sang chặng "Đã trả thiết bị". |
| AC-06 | Bước "Ghi bồi thường thiết bị mất, hỏng" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «không có thiết bị mất, hỏng — không có gì để bồi thường». |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã thu hồi) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-025. Xử lý hồ sơ "Thực hiện quyết định động viên công nghiệp"

- **Quy trình:** QT-MCT2-18 — Thông báo quyết định động viên công nghiệp, di chuyển cơ sở (yêu cầu YC-MCT2-026).
- **Tác nhân:** Chỉ huy Bộ CHQS cấp tỉnh; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Người đại diện cơ sở động viên công nghiệp.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Thực hiện quyết định động viên công nghiệp".
- **Luồng chính:**
    1. Lập hồ sơ thông báo quyết định tới cơ sở (Chỉ huy Bộ CHQS cấp tỉnh) → Dự thảo thông báo
    2. Gửi tờ trình thông báo lên UBND tỉnh — văn bản đã phát hành (Chỉ huy Bộ CHQS cấp tỉnh) → Chờ UBND tỉnh ký thông báo
    3. Kết thúc thực hiện quyết định (Chỉ huy Bộ CHQS cấp tỉnh) → Đã kết thúc
- **Luồng thay thế:** Ghi thông báo UBND tỉnh đã ký tới cơ sở; Ghi UBND tỉnh trả lại tờ trình thông báo; Xác nhận đã nhận thông báo; Ghi cơ sở đã nhận thông báo giấy; Bắt đầu di chuyển; Báo di chuyển xong.
- **Việc làm trong chặng (không đổi chặng):** Trình ký tờ trình UBND tỉnh ký thông báo quyết định tới cơ sở; Báo thiếu phương tiện di chuyển; Bố trí di chuyển; Báo bàn giao sản phẩm; Báo thay đổi khi thực hiện; Nối quyết định của Bộ trưởng (văn bản đến).
- **Hậu điều kiện:** Hồ sơ "Thực hiện quyết định động viên công nghiệp" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy Bộ CHQS cấp tỉnh, khi chọn "Lập hồ sơ thông báo quyết định tới cơ sở" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Thực hiện quyết định động viên công nghiệp" ở chặng "Dự thảo thông báo" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập hồ sơ thông báo quyết định tới cơ sở", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Dự thảo thông báo", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Gửi tờ trình thông báo lên UBND tỉnh — văn bản đã phát hành" thì hồ sơ sang chặng "Chờ UBND tỉnh ký thông báo". |
| AC-05 | Khi hồ sơ ở chặng "Chờ UBND tỉnh ký thông báo, Đã thông báo, Cơ sở đã xác nhận, Đang di chuyển", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Kết thúc thực hiện quyết định" thì hồ sơ sang chặng "Đã kết thúc". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã kết thúc) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-026. Xử lý hồ sơ "Công trình, đất đai quốc phòng"

- **Quy trình:** QT-MCT2-19 — Công trình, đất quốc phòng, doanh trại (yêu cầu YC-MCT2-027).
- **Tác nhân:** Nhân viên tài chính kiêm hậu cần; Chỉ huy Bộ CHQS cấp tỉnh; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Công trình, đất đai quốc phòng".
- **Luồng chính:**
    1. Lập phương án, hoàn thiện pháp lý quỹ đất (Nhân viên tài chính kiêm hậu cần) → Phương án quỹ đất — nháp
    2. Trình phương án quỹ đất (Nhân viên tài chính kiêm hậu cần) → Chờ duyệt quỹ đất
    3. Ký quyết định giao đất quốc phòng (Chỉ huy Bộ CHQS cấp tỉnh) → Quỹ đất sẵn sàng
    4. Trình chủ trương, thiết kế đầu tư xây dựng (Nhân viên tài chính kiêm hậu cần) → Chờ duyệt đầu tư
    5. Quyết định đầu tư (Chỉ huy Bộ CHQS cấp tỉnh) → Đang thi công
    6. Nghiệm thu công trình (Nhân viên tài chính kiêm hậu cần) → Đã xây dựng, chờ vào sổ
    7. Ghi tăng tài sản, đưa vào sổ quản lý (Nhân viên tài chính kiêm hậu cần) → Đang quản lý, sử dụng
    8. Đề nghị thu hồi, bàn giao, chuyển mục đích (Nhân viên tài chính kiêm hậu cần) → Chờ duyệt thu hồi
    9. Ký quyết định thu hồi, bàn giao (Chỉ huy Bộ CHQS cấp tỉnh) → Đã thu hồi, bàn giao
- **Luồng thay thế:** Trả lại phương án quỹ đất về nháp khi tỉnh trả tờ trình; Không duyệt phương án quỹ đất; Trả lại hồ sơ về quỹ đất sẵn sàng khi tỉnh trả tờ trình đầu tư; Không duyệt chủ trương đầu tư; Ghi nhận hiện trạng khai thác, sử dụng; Xác nhận hiện trạng công trình; Trả lại, đề nghị ghi lại hiện trạng; Đề nghị sửa chữa, bảo trì; Duyệt sửa chữa, bảo trì; Không duyệt đề nghị sửa chữa; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Trình ký tờ trình phương án quỹ đất; Trình ký văn bản không duyệt phương án quỹ đất; Trình ký tờ trình đầu tư; Trình ký văn bản không duyệt chủ trương đầu tư; Trình ký văn bản không duyệt đề nghị sửa chữa; Trình ký văn bản không duyệt đề nghị thu hồi; Ghi kiểm kê công trình, đất; Cập nhật phạm vi bảo vệ; …
- **Hậu điều kiện:** Hồ sơ "Công trình, đất đai quốc phòng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Nhân viên tài chính kiêm hậu cần, khi chọn "Lập phương án, hoàn thiện pháp lý quỹ đất" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Công trình, đất đai quốc phòng" ở chặng "Phương án quỹ đất — nháp" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập phương án, hoàn thiện pháp lý quỹ đất", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Phương án quỹ đất — nháp", Nhân viên tài chính kiêm hậu cần thực hiện "Trình phương án quỹ đất" thì hồ sơ sang chặng "Chờ duyệt quỹ đất". |
| AC-05 | Khi hồ sơ ở chặng "Chờ duyệt quỹ đất", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Ký quyết định giao đất quốc phòng" thì hồ sơ sang chặng "Quỹ đất sẵn sàng". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã ra khỏi danh sách, Đã thu hồi, bàn giao, Đã huỷ) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-027. Xử lý hồ sơ "Công trình trong phạm vi bảo vệ"

- **Quy trình:** QT-MCT2-20 — Xử lý công trình trong phạm vi bảo vệ công trình quốc phòng, khu quân sự (yêu cầu YC-MCT2-028).
- **Tác nhân:** Chỉ huy trưởng Ban CHQS cấp xã; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Công trình trong phạm vi bảo vệ".
- **Luồng chính:**
    1. Báo công trình trong phạm vi bảo vệ (Chỉ huy trưởng Ban CHQS cấp xã) → Đã báo
    2. Xác nhận, phân loại công trình (Chỉ huy Bộ CHQS cấp tỉnh) → Đã vào danh sách
    3. Ghi phương án Thủ tướng phê duyệt (Chỉ huy Bộ CHQS cấp tỉnh) → Phương án đã duyệt
    4. Ghi xử lý xong (Chỉ huy Bộ CHQS cấp tỉnh) → Đã xử lý xong
- **Luồng thay thế:** Thêm công trình trong phạm vi bảo vệ; Bác bỏ — không thuộc diện; Dừng xử lý — công trình quốc phòng đã rút khỏi danh mục, ra khỏi danh….
- **Việc làm trong chặng (không đổi chặng):** Ghi quyết định bồi thường; Ghi kết quả xử lý công trình không hợp pháp.
- **Hậu điều kiện:** Hồ sơ "Công trình trong phạm vi bảo vệ" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy trưởng Ban CHQS cấp xã, khi chọn "Báo công trình trong phạm vi bảo vệ" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Công trình trong phạm vi bảo vệ" ở chặng "Đã báo" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Báo công trình trong phạm vi bảo vệ", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã báo", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Xác nhận, phân loại công trình" thì hồ sơ sang chặng "Đã vào danh sách". |
| AC-05 | Khi hồ sơ ở chặng "Đã vào danh sách", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Ghi phương án Thủ tướng phê duyệt" thì hồ sơ sang chặng "Phương án đã duyệt". |
| AC-06 | Hồ sơ ở chặng kết thúc (Không thuộc diện, Đã xử lý xong, Đã dừng xử lý) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-028. Xử lý hồ sơ "Việc rà Phó chỉ huy trưởng dư sau khi thôi trọng điểm"

- **Quy trình:** QT-MCT2-21 — Công nhận, thôi công nhận xã trọng điểm về quốc phòng (yêu cầu YC-MCT2-029).
- **Tác nhân:** Chỉ huy Cục Dân quân tự vệ; Chỉ huy Bộ CHQS cấp tỉnh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Việc rà Phó chỉ huy trưởng dư sau khi thôi trọng điểm".
- **Luồng chính:**
    1. Mở việc rà Phó chỉ huy trưởng dư (Chỉ huy Cục Dân quân tự vệ) → Chờ trình miễn nhiệm
    2. Khép việc rà Phó chỉ huy trưởng dư (Chỉ huy Bộ CHQS cấp tỉnh) → Đã miễn nhiệm
- **Luồng thay thế:** Khép việc rà vì xã không còn dư Phó.
- **Việc làm trong chặng (không đổi chặng):** Đánh dấu việc rà Phó dư quá hạn.
- **Hậu điều kiện:** Hồ sơ "Việc rà Phó chỉ huy trưởng dư sau khi thôi trọng điểm" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy Cục Dân quân tự vệ, khi chọn "Mở việc rà Phó chỉ huy trưởng dư" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Việc rà Phó chỉ huy trưởng dư sau khi thôi trọng điểm" ở chặng "Chờ trình miễn nhiệm" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở việc rà Phó chỉ huy trưởng dư", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Chờ trình miễn nhiệm", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Khép việc rà Phó chỉ huy trưởng dư" thì hồ sơ sang chặng "Đã miễn nhiệm". |
| AC-05 | Bước "Đánh dấu việc rà Phó dư quá hạn" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «việc rà đã được đánh dấu quá hạn». |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã miễn nhiệm, Không còn dư Phó) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-029. Xử lý hồ sơ "Đợt đề nghị xã trọng điểm về quốc phòng"

- **Quy trình:** QT-MCT2-21 — Công nhận, thôi công nhận xã trọng điểm về quốc phòng (yêu cầu YC-MCT2-029).
- **Tác nhân:** Chỉ huy Bộ CHQS cấp tỉnh; Phòng Dân quân tự vệ, quân khu; Tư lệnh quân khu; Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ; Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt đề nghị xã trọng điểm về quốc phòng".
- **Luồng chính:**
    1. Mở đợt đề nghị xã trọng điểm (Chỉ huy Bộ CHQS cấp tỉnh) → Tỉnh đang lập
    2. Gửi đợt lên Quân khu — văn bản đã phát hành (Chỉ huy Bộ CHQS cấp tỉnh) → Đã gửi Quân khu
    3. Lập tờ trình của Quân khu (Phòng Dân quân tự vệ, quân khu) → Chờ Tư lệnh Quân khu ký
    4. Ký tờ trình gửi Bộ Quốc phòng (Tư lệnh quân khu) → Quân khu đã trình
    5. Thẩm định đợt (Chỉ huy Cục Dân quân tự vệ) → Cục đã thẩm định
    6. Ghi quyết định của Bộ trưởng Bộ Quốc phòng (Chỉ huy Cục Dân quân tự vệ) → Đã có quyết định
    7. Áp quyết định vào danh mục xã (Chỉ huy Cục Dân quân tự vệ) → Đã áp vào danh mục xã
- **Luồng thay thế:** Yêu cầu tỉnh bổ sung — văn bản đã phát hành; Trả tờ trình về phòng dân quân; Trả đợt về tỉnh — văn bản đã phát hành.
- **Việc làm trong chặng (không đổi chặng):** Thêm xã vào đợt; Bỏ xã khỏi đợt; Trình ký tờ trình gửi Quân khu; Trình ký văn bản yêu cầu tỉnh bổ sung; Trình ký văn bản trả đợt về tỉnh.
- **Hậu điều kiện:** Hồ sơ "Đợt đề nghị xã trọng điểm về quốc phòng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy Bộ CHQS cấp tỉnh, khi chọn "Mở đợt đề nghị xã trọng điểm" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt đề nghị xã trọng điểm về quốc phòng" ở chặng "Tỉnh đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở đợt đề nghị xã trọng điểm", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Tỉnh đang lập", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Gửi đợt lên Quân khu — văn bản đã phát hành" thì hồ sơ sang chặng "Đã gửi Quân khu". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi Quân khu", Phòng Dân quân tự vệ, quân khu thực hiện "Lập tờ trình của Quân khu" thì hồ sơ sang chặng "Chờ Tư lệnh Quân khu ký". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Đã áp vào danh mục xã) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-030. Xử lý hồ sơ "Đề nghị của xã về xã trọng điểm quốc phòng"

- **Quy trình:** QT-MCT2-21 — Công nhận, thôi công nhận xã trọng điểm về quốc phòng (yêu cầu YC-MCT2-029).
- **Tác nhân:** Trợ lý Quân lực; Chỉ huy trưởng Ban CHQS cấp xã; Chỉ huy Bộ CHQS cấp tỉnh; Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh; Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đề nghị của xã về xã trọng điểm quốc phòng".
- **Luồng chính:**
    1. Lập đề nghị xã trọng điểm (Trợ lý Quân lực) → Xã đang lập
    2. Gửi đề nghị lên tỉnh — văn bản đã phát hành (Chỉ huy trưởng Ban CHQS cấp xã) → Đã gửi tỉnh
    3. Nhận vào đợt của tỉnh (Chỉ huy Bộ CHQS cấp tỉnh) → Tỉnh đã nhận vào đợt
    4. Ghi kết quả đề nghị theo quyết định (Chỉ huy Cục Dân quân tự vệ) → Đã có kết quả
- **Luồng thay thế:** Trả đề nghị về xã — văn bản đã phát hành; Gửi lại đề nghị — văn bản đã phát hành; Rút đề nghị.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản đề nghị xã trọng điểm; Trình ký văn bản trả đề nghị về xã; Trình ký văn bản gửi lại đề nghị.
- **Hậu điều kiện:** Hồ sơ "Đề nghị của xã về xã trọng điểm quốc phòng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Quân lực, khi chọn "Lập đề nghị xã trọng điểm" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đề nghị của xã về xã trọng điểm quốc phòng" ở chặng "Xã đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập đề nghị xã trọng điểm", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Xã đang lập", Chỉ huy trưởng Ban CHQS cấp xã thực hiện "Gửi đề nghị lên tỉnh — văn bản đã phát hành" thì hồ sơ sang chặng "Đã gửi tỉnh". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi tỉnh", Chỉ huy Bộ CHQS cấp tỉnh thực hiện "Nhận vào đợt của tỉnh" thì hồ sơ sang chặng "Tỉnh đã nhận vào đợt". |
| AC-06 | Bước dành cho cấp trên chỉ người thuộc cấp trên của đơn vị quản lý hồ sơ thực hiện được; cấp dưới chỉ xem kết quả. |
| AC-07 | Hồ sơ ở chặng kết thúc (Xã đã rút, Đã có kết quả) không chuyển sang chặng khác. |
| AC-08 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT2-031. Xử lý hồ sơ "Vụ việc vi phạm hành chính"

- **Quy trình:** QT-MCT2-22 — Xử lý vi phạm hành chính trong lĩnh vực quốc phòng (yêu cầu YC-MCT2-030).
- **Tác nhân:** Trợ lý Tác huấn; Nhân viên văn thư cấp xã; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Vụ việc vi phạm hành chính".
- **Luồng chính:**
    1. Lập biên bản vi phạm hành chính (Trợ lý Tác huấn) → Đã lập biên bản
    2. Xác minh tình tiết (Trợ lý Tác huấn) → Đang xác minh
    3. Hoàn tất xác minh (Trợ lý Tác huấn) → Đã xác minh, chờ ra quyết định
    4. Đề xuất mức phạt, định tuyến cấp thẩm quyền (Trợ lý Tác huấn) → Đã đề xuất mức phạt, chờ trình
    5. Gửi tờ trình kèm dự thảo quyết định xử phạt lên Chủ tịch UBND (Nhân viên văn thư cấp xã) → Đã trình, chờ quyết định
    6. Ghi nhận quyết định xử phạt đã ký, đính kèm ảnh (Trợ lý Tác huấn) → Đã ghi quyết định xử phạt, chờ ban hành
    7. Giao, gửi quyết định xử phạt (Trợ lý Tác huấn) → Đã ban hành quyết định, chờ thi hành
    8. Nộp đơn khiếu nại quyết định xử phạt (Trợ lý Tác huấn) → Đang khiếu nại
- **Luồng thay thế:** Lập vụ vi phạm từ đề nghị ở hồ sơ nguồn; Chuyển cơ quan tố tụng; Chuyển cấp tỉnh; Lập hồ sơ đề nghị cưỡng chế thi hành; Ghi nhận quyết định cưỡng chế đã ký, đính kèm ảnh; Cập nhật tiến độ khắc phục hậu quả; Xác nhận hoàn thành khắc phục hậu quả; Kết thúc vụ việc, lưu hồ sơ; Chuyển cơ quan tố tụng sau khi hủy bỏ quyết định xử phạt.
- **Việc làm trong chặng (không đổi chặng):** Tiếp nhận giải trình; Trình ký văn bản chuyển cơ quan tố tụng; Trình ký tờ trình kèm dự thảo quyết định xử phạt; Trình ký văn bản chuyển cấp tỉnh; Ghi nhận đối tượng tự nguyện chấp hành; Ghi nhận kết quả thi hành cưỡng chế; Ghi nhận đã thi hành tịch thu tang vật; Ghi nhận quyết định giải quyết khiếu nại đã ký, đính kèm ảnh; …
- **Hậu điều kiện:** Hồ sơ "Vụ việc vi phạm hành chính" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Lập biên bản vi phạm hành chính" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Vụ việc vi phạm hành chính" ở chặng "Đã lập biên bản" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập biên bản vi phạm hành chính", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã lập biên bản", Trợ lý Tác huấn thực hiện "Xác minh tình tiết" thì hồ sơ sang chặng "Đang xác minh". |
| AC-05 | Khi hồ sơ ở chặng "Đang xác minh", Trợ lý Tác huấn thực hiện "Hoàn tất xác minh" thì hồ sơ sang chặng "Đã xác minh, chờ ra quyết định". |
| AC-06 | Bước "Trình ký tờ trình kèm dự thảo quyết định xử phạt" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «chưa đề xuất mức phạt — tính mức phạt trước rồi mới soạn tờ trình». |
| AC-07 | Bước "Gửi tờ trình kèm dự thảo quyết định xử phạt lên Chủ tịch UBND" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «tờ trình của vòng này đã gửi rồi». |
| AC-08 | Bước "Ghi nhận quyết định xử phạt đã ký, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã chuyển cơ quan tố tụng, Đang khiếu nại, Đã kết thúc, lưu hồ sơ) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

## 5. Danh sách mẫu báo cáo

Danh sách dưới đây là các mẫu báo cáo của mảng theo văn bản quy định. Cột "Nguồn số liệu" chỉ quy trình giữ số liệu của mẫu; cán bộ tra số liệu trên danh sách, hồ sơ của quy trình đó. Văn bản báo cáo (lời văn, bố cục theo mẫu) do cán bộ soạn, tải lên dạng PDF tại bước trình ký của quy trình Báo cáo định kỳ hoặc Báo cáo đột xuất; bản đã ký lưu trên hệ thống và tải về được. Hệ thống chưa tự dựng bản in theo từng mẫu và chưa tự tạo báo cáo theo lịch; soạn lời văn theo mẫu là chức năng AI-7 (Phụ lục 01, mục III.2.2, giai đoạn 2), với số liệu do nền tảng dữ liệu tính.

| Mã mẫu | Tên báo cáo | Kỳ | Lập → nhận | Căn cứ | Nguồn số liệu | Mã yêu cầu |
|---|---|---|---|---|---|---|
| BC-MCT2-01 | Báo cáo công tác quốc phòng tháng | Tháng (nộp trước ngày 15) | Xã → tỉnh | Nghị định số 168/2018/NĐ-CP Điều 15 (sửa đổi bởi Nghị định số 220/2025/NĐ-CP) | Báo cáo định kỳ (MCT1) | YC-MCT2-031 |
| BC-MCT2-02 | Báo cáo công tác quốc phòng 6 tháng | 6 tháng (nộp trước ngày 20/6) | Xã → tỉnh | Nghị định số 168/2018/NĐ-CP Điều 15 | Báo cáo định kỳ (MCT1) | YC-MCT2-032 |
| BC-MCT2-03 | Báo cáo công tác quốc phòng năm | Năm (xã nộp trước 20/11; tỉnh nộp trước 25/11) | Xã → tỉnh → quân khu | Nghị định số 168/2018/NĐ-CP Điều 15 | Báo cáo định kỳ (MCT1) | YC-MCT2-033 |
| BC-MCT2-04 | Báo cáo kết quả thực hiện nhiệm vụ quốc phòng ở bộ, ngành, địa phương (mẫu kèm Nghị định số 168/2018/NĐ-CP) | Năm | Bộ, ngành, tỉnh → Bộ Quốc phòng | Nghị định số 168/2018/NĐ-CP; Thông tư số 99/2019/TT-BQP | Báo cáo định kỳ (MCT1), QT-MCT2-01 | YC-MCT2-034 |
| BC-MCT2-05 | Báo cáo kết quả ứng phó sự cố, thiên tai và tìm kiếm cứu nạn 6 tháng; phương hướng 6 tháng cuối năm (Mẫu số 01) | 6 tháng | Bộ, ngành, địa phương → Bộ Quốc phòng | Thông tư số 58/2020/TT-BQP | QT-MCT2-06 | YC-MCT2-035 |
| BC-MCT2-06 | Báo cáo kết quả ứng phó sự cố, thiên tai và tìm kiếm cứu nạn năm; phương hướng năm sau (Mẫu số 02) | Năm | Bộ, ngành, địa phương → Bộ Quốc phòng | Thông tư số 58/2020/TT-BQP | QT-MCT2-06 | YC-MCT2-036 |
| BC-MCT2-07 | Kế hoạch công tác quốc phòng năm, theo kỳ; báo cáo tiến độ thực hiện chỉ tiêu | Năm, quý, theo kỳ | Các cấp | Nghị định số 168/2018/NĐ-CP | QT-MCT2-01, QT-MCT2-02 | YC-MCT2-037 |
| BC-MCT2-08 | Báo cáo kết quả diễn tập (kế hoạch, lực lượng tham gia, kết quả) | Theo cuộc diễn tập | Cấp tổ chức → cấp trên | Luật Quốc phòng; Nghị định số 168/2018/NĐ-CP | Huấn luyện, diễn tập (MCT1) | YC-MCT2-038 |
| BC-MCT2-09 | Kết luận thanh tra, kiểm tra; báo cáo khắc phục | Theo cuộc | Đối tượng kiểm tra → cấp kiểm tra | Luật Thanh tra số 11/2022/QH15 | QT-MCT2-03 | YC-MCT2-039 |
| BC-MCT2-10 | Danh sách gọi nhập ngũ; báo cáo kết quả tuyển quân, giao quân | Theo đợt tuyển quân | Xã → tỉnh | Luật Nghĩa vụ quân sự | QT-MCT2-10 | YC-MCT2-040 |
| BC-MCT2-11 | Danh sách quân nhân xuất ngũ về địa phương, đăng ký ngạch dự bị | Theo đợt | Xã → tỉnh | Luật Nghĩa vụ quân sự; Luật Lực lượng dự bị động viên | QT-MCT2-11 | YC-MCT2-041 |
| BC-MCT2-12 | Bản sắp xếp quân nhân dự bị, phương tiện kỹ thuật dự bị vào đơn vị dự bị động viên | Năm | Xã → tỉnh | Luật Lực lượng dự bị động viên | QT-MCT2-13, QT-MCT2-16 | YC-MCT2-042 |
| BC-MCT2-13 | Báo cáo kết quả gọi quân nhân dự bị huấn luyện, kiểm tra sẵn sàng động viên | Theo đợt | Xã → tỉnh | Luật Lực lượng dự bị động viên | QT-MCT2-14, QT-MCT2-15 | YC-MCT2-043 |
| BC-MCT2-14 | Sổ cơ sở động viên công nghiệp; danh mục năng lực; dây chuyền động viên | Năm; khi thay đổi | Tỉnh → quân khu | Luật số 38/2024/QH15 | QT-MCT2-17, QT-MCT2-18 | YC-MCT2-044 |
| BC-MCT2-15 | Thống kê vụ việc ứng phó, thiệt hại, lực lượng và tài sản huy động | Theo vụ việc; tổng hợp theo kỳ | Xã → tỉnh | Luật Phòng thủ dân sự | QT-MCT2-06, QT-MCT2-07, QT-MCT2-05 | YC-MCT2-045 |
| BC-MCT2-16 | Danh sách công trình, đất quốc phòng; công trình trong phạm vi bảo vệ đã xử lý | Năm; khi thay đổi | Xã → tỉnh | Luật số 25/2023/QH15 | QT-MCT2-19, QT-MCT2-20 | YC-MCT2-046 |
| BC-MCT2-17 | Báo cáo tình hình xử lý vi phạm hành chính trong lĩnh vực quốc phòng | Định kỳ theo quy định | Cấp xử phạt → cấp trên | Nghị định số 218/2025/NĐ-CP | QT-MCT2-22 | YC-MCT2-047 |
| BC-MCT2-18 | Danh sách xã trọng điểm về quốc phòng | Theo đợt | Tỉnh → quân khu → Cục | Luật DQTV | QT-MCT2-21 | YC-MCT2-048 |

**Lịch và thời gian chốt số liệu.** Thời gian chốt số liệu theo Thông tư số 58/2020/TT-BQP Điều 5: tháng từ ngày 15 tháng trước tới ngày 14 tháng báo cáo; 6 tháng từ 15/12 năm trước tới 14/6; năm từ 15/12 năm trước tới 14/12. Báo cáo theo quy chế riêng của cơ quan (ví dụ quy chế làm việc của Cục DQTV) dùng mốc của quy chế ấy. Báo cáo đã gửi không sửa số liệu chính; bổ sung bằng phụ lục.

## 6. Thống kê, bảng điều khiển và xuất dữ liệu

### 6.1. Bảng điều khiển của mảng

| # | Chỉ tiêu |
|---|---|
| 1 | Tiến độ thực hiện chỉ tiêu kế hoạch công tác quốc phòng theo cấp, theo kỳ |
| 2 | Số kế hoạch, văn kiện theo chặng (dự thảo, thẩm định, phê duyệt, đang thực hiện, đến hạn rà soát) |
| 3 | Trạng thái sẵn sàng chiến đấu của địa bàn; vụ việc ứng phó đang mở; cấp độ phòng thủ dân sự đang ban bố |
| 4 | Diễn tập: số cuộc theo kế hoạch, đã tổ chức, lực lượng tham gia |
| 5 | Tuyển quân: chỉ tiêu, số sơ tuyển, khám, gọi, giao quân |
| 6 | Lực lượng dự bị động viên: quân nhân dự bị, phương tiện kỹ thuật dự bị đã sắp xếp; số đã gọi huấn luyện |
| 7 | Cơ sở, dây chuyền động viên công nghiệp theo trạng thái |
| 8 | Công trình, đất quốc phòng theo trạng thái; công trình vi phạm phạm vi bảo vệ chưa xử lý |
| 9 | Thanh tra, kiểm tra: số cuộc, kiến nghị, tỷ lệ đã khắc phục; vi phạm hành chính theo kết quả xử lý |

Mã yêu cầu: YC-MCT2-049. Lãnh đạo các cấp xem bảng điều khiển tổng hợp của cấp mình và cấp dưới; cấp dưới không xem được số liệu của đơn vị ngang cấp.

### 6.2. Thống kê, tra cứu

- YC-MCT2-050: thống kê nhiều điều kiện trên hồ sơ của mảng; đếm, cộng theo đơn vị, cấp, chặng, kỳ, loại; so sánh giữa các kỳ.
- Danh sách việc đến hạn, quá hạn của mảng theo đơn vị; tự chuyển cấp trên khi quá hạn theo cấu hình (Phụ lục 01, mục II.1.1 điểm 11.b).

### 6.3. Xuất tệp

- YC-MCT2-051: Excel: không có danh sách nào của mảng xuất ra Excel.
- YC-MCT2-052: PDF: văn bản đi đã ký (gồm văn bản báo cáo) lưu dạng PDF, tải về được; hệ thống không tự dựng bản in PDF theo mẫu.
- YC-MCT2-053: nhập hàng loạt từ Excel theo mẫu, kiểm tra và báo lỗi từng dòng trước khi ghi.
- Xuất tệp ghi nhật ký: người xuất, thời điểm, bộ lọc, số dòng. Thời gian xuất không quá 10 giây ở P95 (Phụ lục 01, mục IV).

## 7. Yêu cầu phi chức năng

| Mã | Yêu cầu | Chỉ tiêu | Điểm Phụ lục 01 |
|---|---|---|---|
| YC-MCT2-054 | Hiệu năng | Thao tác thông thường trên Web và API của mảng tối đa 3 giây ở P95; tra cứu nhiều điều kiện, báo cáo tổng hợp, xuất tệp tối đa 10 giây ở P95. | IV, Thời gian phản hồi |
| YC-MCT2-055 | Tải | Đáp ứng 3.000 tài khoản nội bộ, 300 người dùng đồng thời trên toàn hệ thống, đo trên hạ tầng theo BG1.10. | IV, Số người dùng nội bộ; Điều kiện đo hiệu năng |
| YC-MCT2-056 | Sẵn sàng | 99% theo tháng cho phần mềm do Bên B phát triển. | IV, Mức sẵn sàng |
| YC-MCT2-057 | Sao lưu, khôi phục | RPO không quá 24 giờ; RTO không quá 04 giờ. | IV, Sao lưu và khôi phục |
| YC-MCT2-058 | Bảo mật, phân quyền | Phân quyền theo vai, đơn vị, cấp; dữ liệu theo phạm vi đơn vị; đáp ứng TCVN 14423:2026 theo cấp độ được duyệt; kiểm tra theo OWASP ASVS Mức 2. Hồ sơ mật được quản lý trên hệ thống theo danh sách người được đọc; nội dung mật chỉ người được chỉ định xem, mỗi lần xem ghi nhật ký. | IV, Bảo mật; II.1.1 điểm 2 |
| YC-MCT2-059 | Nhật ký | Ghi mọi thao tác thêm, sửa, chuyển chặng, xoá và mọi lần xem dữ liệu nhạy cảm của mảng. | II.1.1 điểm 12 |
| YC-MCT2-060 | Cấu hình không sửa mã | Bước, người xử lý, điều kiện chuyển chặng, thời hạn nhắc việc, lịch báo cáo, mẫu báo cáo của mảng thay đổi được bằng cấu hình; có kiểm tra hợp lệ trước khi áp dụng, quay lui được. | I, Thay đổi thực hiện bằng cấu hình; Danh mục chức năng cấu hình |
| YC-MCT2-061 | Phiên bản quy trình | Mỗi phiên bản quy trình, quy tắc gắn văn bản căn cứ và ngày hiệu lực; hồ sơ lưu phiên bản đã áp dụng. | II.1.1 điểm 10 |
| YC-MCT2-062 | Nơi lưu dữ liệu | Toàn bộ dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định. | IV, Nơi lưu trữ dữ liệu |
| YC-MCT2-063 | Nền tảng | Chrome, Edge hai phiên bản chính gần nhất; Safari, Firefox phiên bản chính mới nhất tại ngày ký Hợp đồng. | IV, Nền tảng hỗ trợ |
| YC-MCT2-064 | Dễ dùng | Giao diện tiếng Việt; nút của bước chỉ hiện khi người dùng được làm; khi bị chặn, hiện lý do bằng lời nghiệp vụ; màn sửa mở sẵn giá trị cũ. | II.1.1 điểm 11.d |
| YC-MCT2-065 | Mất kết nối | Đơn vị mất kết nối với trung tâm vẫn làm việc theo phương án được duyệt tại BG1.4, BG1.10; dữ liệu đồng bộ lại khi có kết nối. | IV, Mô hình triển khai |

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
| YC-MCT2-001 | Chức năng chung | Quản lý hồ sơ, dữ liệu nghiệp vụ: Thêm, sửa, tra cứu, lọc hồ sơ của mảng theo đơn vị, cấp, chặng, thời gian. Màn sửa mở sẵn giá trị đang có. Dữ liệu đã có trên hệ thống không bắt nhập lại ở bước, cấp… | Mọi quy trình mục 3.3 | II.1.2, mảng 2, chức năng chung |
| YC-MCT2-002 | Chức năng chung | Lập kế hoạch và theo dõi thực hiện: Lập kế hoạch của mảng, giao chỉ tiêu xuống cấp dưới, theo dõi số thực hiện so với chỉ tiêu theo kỳ. | QT-MCT2-01, QT-MCT2-02 | II.1.2, mảng 2, chức năng chung |
| YC-MCT2-003 | Chức năng chung | Quy trình xử lý và phê duyệt: Mỗi hồ sơ đi theo bảng bước mục 3.3: đúng vai, đúng đơn vị, đúng chặng; trình, duyệt, trả lại, từ chối, chuyển tiếp, ký; ghi nhận văn bản ký ngoài hệ thống. Bước, người… | Mọi quy trình mục 3.3 | II.1.2, mảng 2, chức năng chung |
| YC-MCT2-004 | Chức năng chung | Báo cáo theo mẫu quy định: Báo cáo của mảng lập qua quy trình Báo cáo định kỳ, Báo cáo đột xuất dùng chung (SRS-MCT1). Văn bản báo cáo do cán bộ soạn, tải lên PDF để trình ký, phát hành; bản đã ký tải về được. Mảng chưa có bảng chỉ tiêu tự tính. | Mục 5, mục 6 | II.1.2, mảng 2, chức năng chung |
| YC-MCT2-005 | Chức năng chung | Thống kê, bảng điều khiển của mảng: Bảng điều khiển riêng của mảng theo các chỉ tiêu tại mục 6.1; lọc theo đơn vị, cấp, kỳ. | Mục 6 | II.1.2, mảng 2, chức năng chung |
| YC-MCT2-006 | Chức năng riêng | Kế hoạch công tác quốc phòng theo năm và theo kỳ, theo dõi thực hiện | QT-MCT2-01, QT-MCT2-02, QT-MCT2-03 | II.1.2, mảng 2, chức năng riêng |
| YC-MCT2-007 | Chức năng riêng | Diễn tập: kế hoạch, lực lượng tham gia, kết quả | QT-MCT2-04, QT-MCT2-05, QT-MCT2-06, QT-MCT2-07, QT-MCT2-08, QT-MCT2-09; Huấn luyện, diễn tập (DQTV-SRS-MCT1) | II.1.2, mảng 2, chức năng riêng |
| YC-MCT2-008 | Chức năng riêng | Công tác quốc phòng tại cơ quan, tổ chức | QT-MCT2-01, QT-MCT2-02, QT-MCT2-03, QT-MCT2-17, QT-MCT2-18; Thành lập tổ chức, Kiện toàn chỉ huy (DQTV-SRS-MCT1) cho Ban CHQS cơ quan, tổ chức | II.1.2, mảng 2, chức năng riêng |
| YC-MCT2-009 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Kế hoạch, văn kiện: lập, thẩm định, phê duyệt, rà soát" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-01). | QT-MCT2-01 | II.1.2, mảng 2, chức năng riêng: kế hoạch công tác quốc phòng theo năm và theo kỳ, theo dõi thực hiện; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-010 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Giao chỉ tiêu hai bậc và theo dõi thực hiện" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-02). | QT-MCT2-02 | II.1.2, mảng 2, chức năng riêng: kế hoạch công tác quốc phòng theo năm và theo kỳ, theo dõi thực hiện; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-011 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Thanh tra, kiểm tra, giám sát" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-03). | QT-MCT2-03 | II.1.2, mảng 2, chức năng riêng: kế hoạch công tác quốc phòng theo năm và theo kỳ, theo dõi thực hiện; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-012 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Chuyển trạng thái sẵn sàng chiến đấu" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-04). | QT-MCT2-04 | II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-013 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Tin cảnh báo" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-05). | QT-MCT2-05 | II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-014 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Vụ việc ứng phó sự cố, thiên tai, tìm kiếm cứu nạn" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-06). | QT-MCT2-06 | II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-015 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Cấp độ phòng thủ dân sự" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-07). | QT-MCT2-07 | II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-016 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Xử lý tàu bay không người lái, phương tiện bay siêu nhẹ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-08). | QT-MCT2-08 | II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-017 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Lực lượng đóng quân trên địa bàn" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-09). | QT-MCT2-09 | II.1.2, mảng 2, chức năng riêng: diễn tập: kế hoạch, lực lượng tham gia, kết quả; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-018 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Tuyển quân, giao quân" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-10). | QT-MCT2-10 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-019 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Tiếp nhận quân nhân xuất ngũ" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-11). | QT-MCT2-11 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-020 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Sơ tuyển tuyển sinh quân sự" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-12). | QT-MCT2-12 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-021 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Sắp xếp quân nhân dự bị, phương tiện kỹ thuật dự bị vào đơn vị dự bị động viên" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-13). | QT-MCT2-13 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-022 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Gọi quân nhân dự bị tập trung huấn luyện, diễn tập, kiểm tra sẵn sàng" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-14). | QT-MCT2-14 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-023 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Huy động lực lượng dự bị động viên" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-15). | QT-MCT2-15 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-024 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Sổ phương tiện kỹ thuật dự bị và phương tiện trong phương án phòng thủ dân sự" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-16). | QT-MCT2-16 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: nghĩa vụ quân sự, dự bị động viên; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-025 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Sổ cơ sở và dây chuyền động viên công nghiệp" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-17). | QT-MCT2-17 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại cơ quan, tổ chức: động viên công nghiệp; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-026 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Thông báo quyết định động viên công nghiệp, di chuyển cơ sở" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-18). | QT-MCT2-18 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại cơ quan, tổ chức: động viên công nghiệp; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-027 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Công trình, đất quốc phòng, doanh trại" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-19). | QT-MCT2-19 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: công trình, đất quốc phòng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-028 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Xử lý công trình trong phạm vi bảo vệ công trình quốc phòng, khu quân sự" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-20). | QT-MCT2-20 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: công trình, đất quốc phòng; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-029 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Công nhận, thôi công nhận xã trọng điểm về quốc phòng" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-21). | QT-MCT2-21 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: xã trọng điểm, xử lý vi phạm; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-030 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Xử lý vi phạm hành chính trong lĩnh vực quốc phòng" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT2-22). | QT-MCT2-22 | II.1.2, mảng 2, chức năng riêng: công tác quốc phòng tại địa phương: xã trọng điểm, xử lý vi phạm; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT2-031 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-01: Báo cáo công tác quốc phòng tháng. Kỳ: Tháng (nộp trước ngày 15). Xã → tỉnh. | Báo cáo định kỳ (MCT1) | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-032 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-02: Báo cáo công tác quốc phòng 6 tháng. Kỳ: 6 tháng (nộp trước ngày 20/6). Xã → tỉnh. | Báo cáo định kỳ (MCT1) | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-033 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-03: Báo cáo công tác quốc phòng năm. Kỳ: Năm (xã nộp trước 20/11; tỉnh nộp trước 25/11). Xã → tỉnh → quân khu. | Báo cáo định kỳ (MCT1) | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-034 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-04: Báo cáo kết quả thực hiện nhiệm vụ quốc phòng ở bộ, ngành, địa phương (mẫu kèm Nghị định số 168/2018/NĐ-CP). Kỳ: Năm. Bộ, ngành, tỉnh → Bộ Quốc phòng. | Báo cáo định kỳ (MCT1), QT-MCT2-01 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-035 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-05: Báo cáo kết quả ứng phó sự cố, thiên tai và tìm kiếm cứu nạn 6 tháng; phương hướng 6 tháng cuối năm (Mẫu số 01). Kỳ: 6 tháng. Bộ, ngành, địa phương → Bộ Quốc phòng. | QT-MCT2-06 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-036 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-06: Báo cáo kết quả ứng phó sự cố, thiên tai và tìm kiếm cứu nạn năm; phương hướng năm sau (Mẫu số 02). Kỳ: Năm. Bộ, ngành, địa phương → Bộ Quốc phòng. | QT-MCT2-06 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-037 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-07: Kế hoạch công tác quốc phòng năm, theo kỳ; báo cáo tiến độ thực hiện chỉ tiêu. Kỳ: Năm, quý, theo kỳ. Các cấp. | QT-MCT2-01, QT-MCT2-02 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-038 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-08: Báo cáo kết quả diễn tập (kế hoạch, lực lượng tham gia, kết quả). Kỳ: Theo cuộc diễn tập. Cấp tổ chức → cấp trên. | Huấn luyện, diễn tập (MCT1) | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-039 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-09: Kết luận thanh tra, kiểm tra; báo cáo khắc phục. Kỳ: Theo cuộc. Đối tượng kiểm tra → cấp kiểm tra. | QT-MCT2-03 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-040 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-10: Danh sách gọi nhập ngũ; báo cáo kết quả tuyển quân, giao quân. Kỳ: Theo đợt tuyển quân. Xã → tỉnh. | QT-MCT2-10 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-041 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-11: Danh sách quân nhân xuất ngũ về địa phương, đăng ký ngạch dự bị. Kỳ: Theo đợt. Xã → tỉnh. | QT-MCT2-11 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-042 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-12: Bản sắp xếp quân nhân dự bị, phương tiện kỹ thuật dự bị vào đơn vị dự bị động viên. Kỳ: Năm. Xã → tỉnh. | QT-MCT2-13, QT-MCT2-16 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-043 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-13: Báo cáo kết quả gọi quân nhân dự bị huấn luyện, kiểm tra sẵn sàng động viên. Kỳ: Theo đợt. Xã → tỉnh. | QT-MCT2-14, QT-MCT2-15 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-044 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-14: Sổ cơ sở động viên công nghiệp; danh mục năng lực; dây chuyền động viên. Kỳ: Năm; khi thay đổi. Tỉnh → quân khu. | QT-MCT2-17, QT-MCT2-18 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-045 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-15: Thống kê vụ việc ứng phó, thiệt hại, lực lượng và tài sản huy động. Kỳ: Theo vụ việc; tổng hợp theo kỳ. Xã → tỉnh. | QT-MCT2-06, QT-MCT2-07, QT-MCT2-05 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-046 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-16: Danh sách công trình, đất quốc phòng; công trình trong phạm vi bảo vệ đã xử lý. Kỳ: Năm; khi thay đổi. Xã → tỉnh. | QT-MCT2-19, QT-MCT2-20 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-047 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-17: Báo cáo tình hình xử lý vi phạm hành chính trong lĩnh vực quốc phòng. Kỳ: Định kỳ theo quy định. Cấp xử phạt → cấp trên. | QT-MCT2-22 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-048 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT2-18: Danh sách xã trọng điểm về quốc phòng. Kỳ: Theo đợt. Tỉnh → quân khu → Cục. | QT-MCT2-21 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT2-049 | Thống kê, bảng điều khiển | Bảng điều khiển riêng của mảng CTQP hiển thị các chỉ tiêu mục 6.1; số liệu theo phạm vi đơn vị của người xem; lọc theo đơn vị, cấp, kỳ; bấm vào con số mở danh sách hồ sơ tương ứng. | Mọi quy trình của mảng | II.1.2 (thống kê, bảng điều khiển của mảng); II.1.1 điểm 7 |
| YC-MCT2-050 | Thống kê, bảng điều khiển | Thống kê nhiều điều kiện trên hồ sơ của mảng: đếm, cộng theo đơn vị, cấp, chặng, kỳ, loại; so sánh giữa các kỳ. | Mọi quy trình của mảng | II.1.2 (thống kê); IV (tra cứu nhiều điều kiện ≤ 10 giây P95) |
| YC-MCT2-051 | Xuất dữ liệu | Excel: không có danh sách nào của mảng xuất ra Excel. | Mọi quy trình của mảng | II.1.2 |
| YC-MCT2-052 | Xuất dữ liệu | PDF: văn bản đi đã ký (gồm văn bản báo cáo) lưu dạng PDF, tải về được; hệ thống không tự dựng bản in PDF theo mẫu. | Mọi quy trình của mảng | II.1.2 |
| YC-MCT2-053 | Xuất dữ liệu | Nhập hàng loạt dữ liệu của mảng từ tệp Excel theo mẫu; kiểm tra, báo lỗi từng dòng trước khi ghi; cảnh báo hồ sơ trùng. | Hồ sơ người, đơn vị, trang bị, đối tượng bồi dưỡng | II.1.1 điểm 11.a |
| YC-MCT2-054 | Phi chức năng | Hiệu năng: Thao tác thông thường trên Web và API của mảng tối đa 3 giây ở P95; tra cứu nhiều điều kiện, báo cáo tổng hợp, xuất tệp tối đa 10 giây ở P95. | Toàn mảng | IV, Thời gian phản hồi |
| YC-MCT2-055 | Phi chức năng | Tải: Đáp ứng 3.000 tài khoản nội bộ, 300 người dùng đồng thời trên toàn hệ thống, đo trên hạ tầng theo BG1.10. | Toàn mảng | IV, Số người dùng nội bộ; Điều kiện đo hiệu năng |
| YC-MCT2-056 | Phi chức năng | Sẵn sàng: 99% theo tháng cho phần mềm do Bên B phát triển. | Toàn mảng | IV, Mức sẵn sàng |
| YC-MCT2-057 | Phi chức năng | Sao lưu, khôi phục: RPO không quá 24 giờ; RTO không quá 04 giờ. | Toàn mảng | IV, Sao lưu và khôi phục |
| YC-MCT2-058 | Phi chức năng | Bảo mật, phân quyền: Phân quyền theo vai, đơn vị, cấp; dữ liệu theo phạm vi đơn vị; đáp ứng TCVN 14423:2026 theo cấp độ được duyệt; kiểm tra theo OWASP ASVS Mức 2. Hồ sơ mật được quản lý trên hệ… | Toàn mảng | IV, Bảo mật; II.1.1 điểm 2 |
| YC-MCT2-059 | Phi chức năng | Nhật ký: Ghi mọi thao tác thêm, sửa, chuyển chặng, xoá và mọi lần xem dữ liệu nhạy cảm của mảng. | Toàn mảng | II.1.1 điểm 12 |
| YC-MCT2-060 | Phi chức năng | Cấu hình không sửa mã: Bước, người xử lý, điều kiện chuyển chặng, thời hạn nhắc việc, lịch báo cáo, mẫu báo cáo của mảng thay đổi được bằng cấu hình; có kiểm tra hợp lệ trước khi áp dụng, quay lui… | Toàn mảng | I, Thay đổi thực hiện bằng cấu hình; Danh mục chức năng cấu hình |
| YC-MCT2-061 | Phi chức năng | Phiên bản quy trình: Mỗi phiên bản quy trình, quy tắc gắn văn bản căn cứ và ngày hiệu lực; hồ sơ lưu phiên bản đã áp dụng. | Toàn mảng | II.1.1 điểm 10 |
| YC-MCT2-062 | Phi chức năng | Nơi lưu dữ liệu: Toàn bộ dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định. | Toàn mảng | IV, Nơi lưu trữ dữ liệu |
| YC-MCT2-063 | Phi chức năng | Nền tảng: Chrome, Edge hai phiên bản chính gần nhất; Safari, Firefox phiên bản chính mới nhất tại ngày ký Hợp đồng. | Toàn mảng | IV, Nền tảng hỗ trợ |
| YC-MCT2-064 | Phi chức năng | Dễ dùng: Giao diện tiếng Việt; nút của bước chỉ hiện khi người dùng được làm; khi bị chặn, hiện lý do bằng lời nghiệp vụ; màn sửa mở sẵn giá trị cũ. | Toàn mảng | II.1.1 điểm 11.d |
| YC-MCT2-065 | Phi chức năng | Mất kết nối: Đơn vị mất kết nối với trung tâm vẫn làm việc theo phương án được duyệt tại BG1.4, BG1.10; dữ liệu đồng bộ lại khi có kết nối. | Toàn mảng | IV, Mô hình triển khai |

