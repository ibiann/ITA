# ĐẶC TẢ YÊU CẦU PHẦN MỀM — PHÂN HỆ 03 MẢNG CÔNG TÁC: MẢNG 3. GIÁO DỤC QUỐC PHÒNG VÀ AN NINH (GDQP&AN) (BG1.2)

| | |
|---|---|
| **Mã tài liệu** | DQTV-SRS-MCT3-v1.0 |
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
| Quy trình nghiệp vụ của mảng | 4 |
| Loại hồ sơ | 13 |
| Bước | 83 |
| Mã yêu cầu | 40 |
| Ca sử dụng | 13 |
| Mẫu báo cáo | 10 |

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
    - QT-MCT3-01. Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4)
    - QT-MCT3-02. Đợt học liên kết tại trung tâm GDQP&AN
    - QT-MCT3-03. Danh sách liên kết giáo dục quốc phòng và an ninh
    - QT-MCT3-04. Tuyên truyền, phổ biến kiến thức quốc phòng và an ninh
    - 3.4. Quy tắc nghiệp vụ chung
- 4. Ca sử dụng
    - UC-MCT3-001. Xử lý hồ sơ "Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận"
    - UC-MCT3-002. Xử lý hồ sơ "Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận"
    - UC-MCT3-003. Xử lý hồ sơ "Học viên của khoá bồi dưỡng"
    - UC-MCT3-004. Xử lý hồ sơ "Giấy chứng nhận hoàn thành bồi dưỡng kiến thức QP&AN"
    - UC-MCT3-005. Xử lý hồ sơ "Người thuộc diện bồi dưỡng kiến thức QP&AN"
    - UC-MCT3-006. Xử lý hồ sơ "Khoá bồi dưỡng kiến thức QP&AN"
    - UC-MCT3-007. Xử lý hồ sơ "Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm"
    - UC-MCT3-008. Xử lý hồ sơ "Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm"
    - UC-MCT3-009. Xử lý hồ sơ "Nhóm đối tượng bồi dưỡng của người"
    - UC-MCT3-010. Xử lý hồ sơ "Đợt học liên kết GDQP&AN"
    - UC-MCT3-011. Xử lý hồ sơ "Đề nghị điều chỉnh liên kết của trung tâm"
    - UC-MCT3-012. Xử lý hồ sơ "Đợt điều chỉnh danh sách liên kết GDQP&AN"
    - UC-MCT3-013. Xử lý hồ sơ "Đợt tuyên truyền, vận động"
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

Tài liệu đặc tả yêu cầu phần mềm cho mảng công tác Giáo dục quốc phòng và an ninh (GDQP&AN) thuộc Phân hệ 03 mảng công tác (Phụ lục 01, mục II.1.2). Tài liệu là hạng mục bàn giao BG1.2 (Phụ lục 01, mục VIII), gồm: tác nhân và vai trò; ca sử dụng; quy tắc nghiệp vụ; luồng nghiệp vụ; danh sách mẫu báo cáo; yêu cầu phi chức năng.
Sau khi Bên A phê duyệt, tài liệu là căn cứ xây dựng, kiểm thử và nghiệm thu mảng công tác này.

### 1.2. Phạm vi

- Các quy trình nghiệp vụ riêng của mảng GDQP&AN (mục 3).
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
    - Luật Giáo dục quốc phòng và an ninh số 30/2013/QH13, sửa đổi, bổ sung bởi Luật số 98/2025/QH15
    - Nghị định số 13/2014/NĐ-CP quy định chi tiết và biện pháp thi hành Luật Giáo dục quốc phòng và an ninh (văn bản hợp nhất số 53/VBHN-BQP năm 2025, gồm sửa đổi tại Nghị định số 139/2020/NĐ-CP và Nghị định số 220/2025/NĐ-CP)
    - Thông tư số 172/2020/TT-BQP ban hành chương trình, nội dung, chương trình khung bồi dưỡng kiến thức quốc phòng và an ninh
    - Văn bản hợp nhất số 84/VBHN-BQP năm 2025 về chương trình khung giáo dục quốc phòng và an ninh cho người học trong trường của cơ quan nhà nước, tổ chức chính trị, tổ chức chính trị - xã hội
    - Quyết định số 10/2025/QĐ-TTg quy định về thành lập, tổ chức, hoạt động của trung tâm giáo dục quốc phòng và an ninh
    - Thông tư liên tịch số 123/2015/TTLT-BQP-BGDĐT-BLĐTBXH về tổ chức, hoạt động của trung tâm GDQP&AN; liên kết giáo dục quốc phòng và an ninh
    - Quyết định số 1861/QĐ-TTg và Quyết định số 405/QĐ-TTg của Thủ tướng Chính phủ về kế hoạch bồi dưỡng kiến thức quốc phòng và an ninh
    - Thông tư số 08/2024/TT-BGDĐT (chế độ báo cáo lồng ghép GDQP&AN trong trường tiểu học, trung học cơ sở)
    - Thông tư số 83/2025/TT-BQP sửa đổi, bổ sung một số thông tư của Bộ trưởng Bộ Quốc phòng khi tổ chức chính quyền địa phương hai cấp

Khi văn bản quy định thay đổi, quy trình và quy tắc được cập nhật bằng phiên bản cấu hình mới, gắn văn bản căn cứ và ngày hiệu lực (Phụ lục 01, mục II.1.1 điểm 10).

## 2. Tác nhân và vai trò

Tác nhân là người giữ vai trên hệ thống, hoặc hệ thống tự thực hiện. Một người giữ được nhiều vai. Quyền theo vai, theo đơn vị và theo cấp (Phụ lục 01, mục II.1.1 điểm 2). Quy trình chạy ở nhiều cấp thì vai giải theo cấp của hồ sơ.

| # | Tác nhân | Cấp | Số bước tham gia trong mảng |
|---|---|---|---|
| 1 | Trợ lý Tác huấn | Xã | 39 |
| 2 | Trung tâm giáo dục quốc phòng và an ninh | Theo cấp của hồ sơ | 16 |
| 3 | Chỉ huy trưởng Ban CHQS cấp xã | Xã | 13 |
| 4 | Chỉ huy Cục Dân quân tự vệ | Trung ương | 12 |
| 5 | Chính trị viên Ban CHQS cấp xã | Xã | 3 |

Người không có tài khoản (Chủ tịch UBND, HĐND, cấp uỷ, cấp có thẩm quyền ngoài hệ thống) tham gia qua văn bản ký ngoài hệ thống; cán bộ trên hệ thống ghi lại kết quả kèm bản chụp.

## 3. Yêu cầu chức năng và quy trình nghiệp vụ

### 3.0. Danh sách quy trình của mảng

| Mã quy trình | Tên quy trình | Nhóm chức năng | Số hồ sơ | Số bước |
|---|---|---|---|---|
| QT-MCT3-01 | Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) | Đối tượng, kế hoạch, lớp bồi dưỡng, học viên và chứng nhận | 9 | 52 |
| QT-MCT3-02 | Đợt học liên kết tại trung tâm GDQP&AN | Đối tượng, kế hoạch, lớp bồi dưỡng, học viên và chứng nhận | 1 | 11 |
| QT-MCT3-03 | Danh sách liên kết giáo dục quốc phòng và an ninh | Đối tượng, kế hoạch, lớp bồi dưỡng, học viên và chứng nhận | 2 | 17 |
| QT-MCT3-04 | Tuyên truyền, phổ biến kiến thức quốc phòng và an ninh | Tuyên truyền, phổ biến kiến thức quốc phòng và an ninh | 1 | 3 |

Cộng: 4 quy trình, 13 loại hồ sơ, 83 bước.

**Quy trình dùng chung, mô tả ở tài liệu khác:**

| Quy trình | Mô tả tại | Mảng sử dụng thế nào |
|---|---|---|
| Kế hoạch, văn kiện | DQTV-SRS-MCT2 | Kế hoạch bồi dưỡng kiến thức QP&AN năm; kế hoạch của Hội đồng GDQP&AN các cấp. |
| Thành lập, tổ chức lại tổ chức | DQTV-SRS-MCT1 | Thành lập, tổ chức lại trung tâm GDQP&AN. |
| Mua sắm, nhập kho, cấp phát, bảo dưỡng, kiểm kê, thanh lý | DQTV-SRS-MCT1 | Trung tâm GDQP&AN quản lý súng hoán cải, vũ khí thể thao, thiết bị bắn tập, học cụ, trang phục; loại vật chất là tham số. |
| Báo cáo định kỳ, đột xuất | DQTV-SRS-MCT1 | Sơ kết, tổng kết công tác GDQP&AN. |
| Thi đua, khen thưởng; đơn thư; ngân sách | DQTV-SRS-MCT1 | Dùng cùng quy trình. |
| Nhiệm vụ trên giao kèm văn bản đến, đi | DQTV-SRS-DC (BG1.1) | Văn bản của Hội đồng GDQP&AN, trung tâm GDQP&AN. |

### 3.1. Yêu cầu chức năng chung của mảng

| Mã | Yêu cầu | Đáp ứng bằng |
|---|---|---|
| YC-MCT3-001 | **Quản lý hồ sơ, dữ liệu nghiệp vụ.** Thêm, sửa, tra cứu, lọc hồ sơ của mảng theo đơn vị, cấp, chặng, thời gian. Màn sửa mở sẵn giá trị đang có. Dữ liệu đã có trên hệ thống không bắt nhập lại ở bước, cấp hoặc phân hệ khác. Không xoá hồ sơ đã phát sinh nghiệp vụ; chỉ huỷ hoặc kết thúc có lý do. | Mọi quy trình mục 3.3 |
| YC-MCT3-002 | **Lập kế hoạch và theo dõi thực hiện.** Lập kế hoạch của mảng, giao chỉ tiêu xuống cấp dưới, theo dõi số thực hiện so với chỉ tiêu theo kỳ. | Kế hoạch, văn kiện; Giao chỉ tiêu (DQTV-SRS-MCT2) |
| YC-MCT3-003 | **Quy trình xử lý và phê duyệt.** Mỗi hồ sơ đi theo bảng bước mục 3.3: đúng vai, đúng đơn vị, đúng chặng; trình, duyệt, trả lại, từ chối, chuyển tiếp, ký; ghi nhận văn bản ký ngoài hệ thống. Bước, người xử lý và điều kiện chuyển chặng cấu hình được bằng tệp cấu hình, không sửa mã nguồn (Phụ lục 01, mục I, đoạn "Cấu hình bằng tệp"). | Mọi quy trình mục 3.3 |
| YC-MCT3-004 | **Báo cáo theo mẫu quy định.** Báo cáo của mảng lập qua quy trình Báo cáo định kỳ, Báo cáo đột xuất dùng chung (SRS-MCT1). Văn bản báo cáo do cán bộ soạn, tải lên PDF để trình ký, phát hành; bản đã ký tải về được. Mảng chưa có bảng chỉ tiêu tự tính. | Mục 5, mục 6 |
| YC-MCT3-005 | **Thống kê, bảng điều khiển của mảng.** Bảng điều khiển riêng của mảng theo các chỉ tiêu tại mục 6.1; lọc theo đơn vị, cấp, kỳ. | Mục 6 |

### 3.2. Yêu cầu chức năng riêng của mảng

| Mã | Yêu cầu (Phụ lục 01, mục II.1.2) | Quy trình đáp ứng |
|---|---|---|
| YC-MCT3-006 | Đối tượng bồi dưỡng kiến thức quốc phòng và an ninh | QT-MCT3-01, QT-MCT3-02, QT-MCT3-03 |
| YC-MCT3-007 | Kế hoạch, lớp bồi dưỡng | QT-MCT3-01, QT-MCT3-02, QT-MCT3-03 |
| YC-MCT3-008 | Học viên, giảng viên, báo cáo viên. Quản lý danh sách giảng viên, báo cáo viên (họ tên, đơn vị, chức danh, chuyên đề đảm nhiệm); phân công vào khoá bồi dưỡng; tra cứu lịch sử giảng dạy. | QT-MCT3-01, QT-MCT3-02, QT-MCT3-03 |
| YC-MCT3-009 | Kết quả học tập, cấp và quản lý chứng chỉ | QT-MCT3-01, QT-MCT3-02, QT-MCT3-03 |

### 3.3. Đặc tả quy trình nghiệp vụ

Mỗi quy trình gồm: mục đích; căn cứ; tác nhân; với từng loại hồ sơ: các chặng, luồng chính (sơ đồ BPMN dạng rút gọn), bảng bước (luồng đầy đủ: ai làm, từ chặng nào, sang chặng nào, điều kiện chuyển, dữ liệu bắt buộc) và kết quả. Mỗi quy trình có một mã yêu cầu riêng.

### QT-MCT3-01. Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4)

**Mã yêu cầu:** YC-MCT3-010.

**Mục đích.** Lập danh sách người thuộc diện bồi dưỡng theo nhóm đối tượng; chỉ tiêu, thời gian, địa điểm của kế hoạch năm; khoá bồi dưỡng (kế hoạch khoá, triệu tập, học viên, kết quả); cấp, cấp lại, chỉnh sửa, thu hồi giấy chứng nhận.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 3, chức năng riêng: đối tượng bồi dưỡng; kế hoạch, lớp bồi dưỡng; học viên, giảng viên, báo cáo viên; kết quả học tập, cấp và quản lý chứng chỉ.

**Căn cứ áp dụng (trích từ các bước):** Thông tư số 10/2026/TT-BGDĐT (Điều 13, 14, 15, 16, 17, 18); Nghị định số 30/2020/NĐ-CP (Điều 13); Nghị định số 13/2014/NĐ-CP; Nghị định số 139/2020/NĐ-CP.

**Hồ sơ quy trình quản lý:** *Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận* (7 bước); *Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận* (3 bước); *Học viên của khoá bồi dưỡng* (3 bước); *Giấy chứng nhận hoàn thành bồi dưỡng kiến thức QP&AN* (6 bước); *Người thuộc diện bồi dưỡng kiến thức QP&AN* (3 bước); *Khoá bồi dưỡng kiến thức QP&AN* (22 bước); *Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm* (2 bước); *Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm* (2 bước); *Nhóm đối tượng bồi dưỡng của người* (4 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trợ lý Tác huấn | 39 | Nhận đề nghị về giấy chứng nhận; Ghi quyết định giải quyết đề nghị; Đánh dấu đề nghị quá hạn xem xét; Cấp lại giấy chứng nhận |
| Chỉ huy trưởng Ban CHQS cấp xã | 13 | Từ chối đề nghị, ghi lý do; Khép hồ sơ, không thu hồi; Đối chiếu giấy chứng nhận cấp từ trước; Trả lại giấy chứng nhận cấp từ trước |

*Quy trình chạy ở nhiều cấp. Hồ sơ của cấp nào thì người giữ vai tương ứng ở cấp ấy thực hiện.*

#### QT-MCT3-01.1. Hồ sơ "Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận"

**Các chặng:** Đã nhận đề nghị · Đã có quyết định · Đã cấp lại · Đã cấp bản sao · Đã chỉnh sửa · Không giải quyết.

**Chặng kết thúc:** Đã cấp lại · Đã cấp bản sao · Đã chỉnh sửa · Không giải quyết.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Nhận đề nghị về giấy chứng nhận] → *Đã nhận đề nghị* → [Ghi quyết định giải quyết đề nghị] → *Đã có quyết định* → [Cấp lại giấy chứng nhận] → *Đã cấp lại* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Nhận đề nghị về giấy chứng nhận | Trợ lý Tác huấn | (mở hồ sơ) | Đã nhận đề nghị | Bắt buộc nhập: loại đề nghị, giấy tờ chứng minh kèm đề nghị, chương trình của giấy, cấp của đơn vị chủ hồ sơ, mã đơn vị chủ hồ sơ; Hạn: Xem xét đề nghị cấp lại, chỉnh sửa trong 03 ngày làm việc (Thông tư 10/2026/TT-BGDĐT, Điều 14 khoản 2 điểm b, Điều 15 khoản 4 điểm b) |
| 2 | Ghi quyết định giải quyết đề nghị | Trợ lý Tác huấn | Đã nhận đề nghị | Đã có quyết định | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người quyết định |
| 3 | Đánh dấu đề nghị quá hạn xem xét | Trợ lý Tác huấn | Đã nhận đề nghị | giữ chặng | Chặn khi đề nghị không có hạn xem xét nào đang chạy; Chặn khi đề nghị đã được ghi quá hạn xem xét |
| 4 | Từ chối đề nghị, ghi lý do | Chỉ huy trưởng Ban CHQS cấp xã | Đã nhận đề nghị | Không giải quyết | Bắt buộc nhập: lý do không giải quyết, báo người đề nghị về việc không giải quyết qua đường nào |
| 5 | Cấp lại giấy chứng nhận | Trợ lý Tác huấn | Đã có quyết định | Đã cấp lại | Bắt buộc nhập: số hiệu giấy cấp lại |
| 6 | Cấp bản sao từ sổ gốc | Trợ lý Tác huấn | Đã có quyết định | Đã cấp bản sao | Bắt buộc nhập: số vào sổ cấp bản sao |
| 7 | Ghi chỉnh sửa nội dung giấy | Trợ lý Tác huấn | Đã có quyết định | Đã chỉnh sửa | Bắt buộc nhập: nội dung chỉnh sửa |

**Kết quả:** hồ sơ "Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-01.2. Hồ sơ "Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận"

**Các chặng:** Đã mở hồ sơ · Đã thu hồi · Không thu hồi.

**Chặng kết thúc:** Đã thu hồi · Không thu hồi.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở hồ sơ thu hồi giấy chứng nhận] → *Đã mở hồ sơ* → [Ghi quyết định thu hồi giấy chứng nhận] → *Đã thu hồi* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở hồ sơ thu hồi giấy chứng nhận | Trợ lý Tác huấn | (mở hồ sơ) | Đã mở hồ sơ | Bắt buộc nhập: căn cứ thu hồi, chứng cứ của căn cứ thu hồi, chương trình của giấy, cấp của đơn vị chủ hồ sơ, mã đơn vị chủ hồ sơ |
| 2 | Ghi quyết định thu hồi giấy chứng nhận | Trợ lý Tác huấn | Đã mở hồ sơ | Đã thu hồi | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người quyết định thu hồi |
| 3 | Khép hồ sơ, không thu hồi | Chỉ huy trưởng Ban CHQS cấp xã | Đã mở hồ sơ | Không thu hồi | Bắt buộc nhập: lý do không thu hồi |

**Kết quả:** hồ sơ "Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-01.3. Hồ sơ "Học viên của khoá bồi dưỡng"

**Các chặng:** Đã triệu tập · Hoàn thành · Không hoàn thành.

**Chặng kết thúc:** Hoàn thành · Không hoàn thành.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Triệu tập người học vào khoá] → *Đã triệu tập* → [Ghi người học hoàn thành] → *Hoàn thành* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Triệu tập người học vào khoá | Trợ lý Tác huấn | (mở hồ sơ) | Đã triệu tập | Bắt buộc nhập: khoá bồi dưỡng, học viên, họ và tên, nhóm đối tượng lúc triệu tập, chương trình của khoá, cấp của đơn vị chủ hồ sơ, … |
| 2 | Ghi người học hoàn thành | Trợ lý Tác huấn | Đã triệu tập | Hoàn thành |  |
| 3 | Ghi người học không hoàn thành | Trợ lý Tác huấn | Đã triệu tập | Không hoàn thành | Bắt buộc nhập: lý do không hoàn thành |

**Kết quả:** hồ sơ "Học viên của khoá bồi dưỡng" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-01.4. Hồ sơ "Giấy chứng nhận hoàn thành bồi dưỡng kiến thức QP&AN"

**Các chặng:** Có giá trị · Giấy cũ chờ đối chiếu · Đã thay bằng giấy cấp lại · Đã thu hồi · Giấy cũ bị trả lại.

**Chặng kết thúc:** Đã thay bằng giấy cấp lại · Đã thu hồi · Giấy cũ bị trả lại.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Cấp giấy chứng nhận cho người học] → *Có giá trị* → [Thay giấy chứng nhận bằng giấy cấp lại] → *Đã thay bằng giấy cấp lại* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Cấp giấy chứng nhận cho người học | Trợ lý Tác huấn | (mở hồ sơ) | Có giá trị | Bắt buộc nhập: học viên, số hiệu giấy chứng nhận, chương trình bồi dưỡng của giấy, ngày cấp, nguồn: cấp theo khoá · cấp lại (G2) · giấy cấp từ trước nhập vào, cấp của đơn vị chủ hồ sơ, … |
| 2 | Nhập giấy chứng nhận cấp từ trước | Trợ lý Tác huấn | (mở hồ sơ) | Giấy cũ chờ đối chiếu | Bắt buộc nhập: học viên, số hiệu giấy chứng nhận, chương trình bồi dưỡng của giấy, ngày cấp, người ký cấp (chức danh, họ tên), đơn vị cấp giấy, … |
| 3 | Đối chiếu giấy chứng nhận cấp từ trước | Chỉ huy trưởng Ban CHQS cấp xã | Giấy cũ chờ đối chiếu | Có giá trị |  |
| 4 | Trả lại giấy chứng nhận cấp từ trước | Chỉ huy trưởng Ban CHQS cấp xã | Giấy cũ chờ đối chiếu | Giấy cũ bị trả lại | Bắt buộc nhập: lý do trả lại giấy cấp từ trước khi đối chiếu |
| 5 | Thay giấy chứng nhận bằng giấy cấp lại | Trợ lý Tác huấn | Có giá trị | Đã thay bằng giấy cấp lại |  |
| 6 | Thu hồi giấy chứng nhận theo quyết định | Trợ lý Tác huấn | Có giá trị | Đã thu hồi |  |

**Kết quả:** hồ sơ "Giấy chứng nhận hoàn thành bồi dưỡng kiến thức QP&AN" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-01.5. Hồ sơ "Người thuộc diện bồi dưỡng kiến thức QP&AN"

**Các chặng:** Trong danh sách bồi dưỡng.

**Chặng kết thúc:** Trong danh sách bồi dưỡng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Nạp người vào sổ bồi dưỡng] → *Trong danh sách bồi dưỡng* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Nạp người vào sổ bồi dưỡng | Trợ lý Tác huấn | (mở hồ sơ) | Trong danh sách bồi dưỡng | Bắt buộc nhập: số định danh cá nhân (CCCD), họ và tên, cấp của đơn vị chủ hồ sơ, mã đơn vị chủ hồ sơ, tệp Excel danh sách đã nạp lần đầu có người này |
| 2 | Hệ đưa người có chức vụ vào sổ bồi dưỡng | Trợ lý Tác huấn | (mở hồ sơ) | Trong danh sách bồi dưỡng | Bắt buộc nhập: số định danh cá nhân (CCCD), họ và tên, công dân, cấp của đơn vị chủ hồ sơ, mã đơn vị chủ hồ sơ |
| 3 | Nối người thuộc diện bồi dưỡng với hồ sơ công dân | Trợ lý Tác huấn | Trong danh sách bồi dưỡng | giữ chặng | Bắt buộc nhập: công dân, họ và tên |

**Kết quả:** hồ sơ "Người thuộc diện bồi dưỡng kiến thức QP&AN" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-01.6. Hồ sơ "Khoá bồi dưỡng kiến thức QP&AN"

**Các chặng:** Dự thảo kế hoạch khoá · Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt · Kế hoạch khoá đã duyệt · Đã gửi đề nghị triệu tập, chờ quyết định triệu tập · Đã triệu tập · Đã có kết quả · Đã trình Chỉ huy trưởng ký cấp giấy · Đã có quyết định cấp giấy · Đã cấp giấy chứng nhận · Đã huỷ.

**Chặng kết thúc:** Đã cấp giấy chứng nhận · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập kế hoạch khoá bồi dưỡng] → *Dự thảo kế hoạch khoá* → [Trình Tư lệnh duyệt kế hoạch khoá] → *Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt* → [Ghi quyết định duyệt kế hoạch khoá] → *Kế hoạch khoá đã duyệt* → [Trình Tư lệnh ký triệu tập] → *Đã gửi đề nghị triệu tập, chờ quyết định triệu tập* → [Triệu tập người học] → *Đã triệu tập* → [Ghi kết quả khoá] → *Đã có kết quả* → [Ghi quyết định cấp giấy chứng nhận] → *Đã cấp giấy chứng nhận* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập kế hoạch khoá bồi dưỡng | Trợ lý Tác huấn | (mở hồ sơ) | Dự thảo kế hoạch khoá | Bắt buộc nhập: tên khoá bồi dưỡng, chương trình của khoá, ngày khai giảng, ngày bế giảng, địa điểm, cấp của đơn vị chủ hồ sơ, … |
| 2 | Ghi quyết định duyệt kế hoạch khoá | Trợ lý Tác huấn | Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt | Kế hoạch khoá đã duyệt | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người phê duyệt kế hoạch khoá |
| 3 | Triệu tập người học | Trợ lý Tác huấn | Đã gửi đề nghị triệu tập, chờ quyết định triệu tập | Đã triệu tập | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người ký quyết định triệu tập |
| 4 | Trình ký văn bản trình duyệt kế hoạch khoá | Trợ lý Tác huấn | Dự thảo kế hoạch khoá | giữ chặng |  |
| 5 | Trình Tư lệnh duyệt kế hoạch khoá | Trợ lý Tác huấn | Dự thảo kế hoạch khoá | Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt | Làm lặp được |
| 6 | Duyệt kế hoạch khoá | Chỉ huy trưởng Ban CHQS cấp xã | Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt | Kế hoạch khoá đã duyệt |  |
| 7 | Trả lại kế hoạch khoá | Chỉ huy trưởng Ban CHQS cấp xã | Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt | Dự thảo kế hoạch khoá | Bắt buộc nhập: lý do Tư lệnh trả lại kế hoạch khoá hoặc danh sách triệu tập; Làm lặp được |
| 8 | Trình ký văn bản đề nghị triệu tập | Trợ lý Tác huấn | Kế hoạch khoá đã duyệt | giữ chặng |  |
| 9 | Trình Tư lệnh ký triệu tập | Trợ lý Tác huấn | Kế hoạch khoá đã duyệt | Đã gửi đề nghị triệu tập, chờ quyết định triệu tập | Làm lặp được |
| 10 | Gửi kế hoạch khoá cho Chủ tịch Hội đồng GDQPAN | Trợ lý Tác huấn | Dự thảo kế hoạch khoá | Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt | Làm lặp được |
| 11 | Gửi đề nghị triệu tập cho Chủ tịch Hội đồng GDQPAN | Trợ lý Tác huấn | Kế hoạch khoá đã duyệt | Đã gửi đề nghị triệu tập, chờ quyết định triệu tập | Làm lặp được |
| 12 | Ký triệu tập người học | Chỉ huy trưởng Ban CHQS cấp xã | Đã gửi đề nghị triệu tập, chờ quyết định triệu tập | Đã triệu tập | Chặn khi Phòng DQTV chưa trình danh sách triệu tập |
| 13 | Trả lại danh sách triệu tập | Chỉ huy trưởng Ban CHQS cấp xã | Đã gửi đề nghị triệu tập, chờ quyết định triệu tập | Kế hoạch khoá đã duyệt | Chặn khi danh sách triệu tập chưa trình; Bắt buộc nhập: lý do Tư lệnh trả lại kế hoạch khoá hoặc danh sách triệu tập; Làm lặp được |
| 14 | Ghi kết quả khoá | Trợ lý Tác huấn | Đã triệu tập | Đã có kết quả | Bắt buộc nhập: bảng kết quả khoá của cơ sở đào tạo (ảnh hoặc PDF) |
| 15 | Ghi quyết định cấp giấy chứng nhận | Trợ lý Tác huấn | Đã có kết quả | Đã có quyết định cấp giấy | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người quyết định cấp giấy chứng nhận |
| 16 | Trả lại quyết định cấp giấy | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định cấp giấy | Đã có kết quả |  |
| 17 | Đối chiếu quyết định cấp giấy | Chỉ huy trưởng Ban CHQS cấp xã | Đã có quyết định cấp giấy | Đã cấp giấy chứng nhận |  |
| 18 | Ghi quyết định cấp giấy chứng nhận | Trợ lý Tác huấn | Đã có kết quả | Đã cấp giấy chứng nhận | Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), người quyết định cấp giấy chứng nhận |
| 19 | Trình Chỉ huy trưởng ký quyết định cấp giấy | Trợ lý Tác huấn | Đã có kết quả | Đã trình Chỉ huy trưởng ký cấp giấy | Chặn khi đã trình, chờ Chỉ huy trưởng ký |
| 20 | Ký quyết định cấp giấy chứng nhận | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình Chỉ huy trưởng ký cấp giấy | Đã cấp giấy chứng nhận | Chặn khi Ban DQTV chưa trình |
| 21 | Trả lại, chưa ký cấp giấy | Chỉ huy trưởng Ban CHQS cấp xã | Đã trình Chỉ huy trưởng ký cấp giấy | Đã có kết quả | Chặn khi chưa trình; Bắt buộc nhập: lý do Tư lệnh trả lại kế hoạch khoá hoặc danh sách triệu tập; Làm lặp được |
| 22 | Huỷ khoá bồi dưỡng | Chỉ huy trưởng Ban CHQS cấp xã | Dự thảo kế hoạch khoá, Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt, Kế hoạch khoá đã duyệt, Đã gửi đề nghị triệu tập, chờ quyết định triệu tập, Đã triệu tập | Đã huỷ | Bắt buộc nhập: lý do huỷ khoá |

**Kết quả:** hồ sơ "Khoá bồi dưỡng kiến thức QP&AN" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-01.7. Hồ sơ "Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm"

**Các chặng:** Trong kế hoạch · Đã gỡ.

**Chặng kết thúc:** Đã gỡ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi chỉ tiêu bồi dưỡng] → *Trong kế hoạch* → [Gỡ chỉ tiêu khỏi dự thảo] → *Đã gỡ* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi chỉ tiêu bồi dưỡng | Trợ lý Tác huấn | (mở hồ sơ) | Trong kế hoạch | Bắt buộc nhập: kế hoạch, nhóm đối tượng của dòng chỉ tiêu, số người bồi dưỡng trong năm, cấp của đơn vị lập kế hoạch năm, mã đơn vị chủ hồ sơ |
| 2 | Gỡ chỉ tiêu khỏi dự thảo | Trợ lý Tác huấn | Trong kế hoạch | Đã gỡ |  |

**Kết quả:** hồ sơ "Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-01.8. Hồ sơ "Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm"

**Các chặng:** Đang dùng · Đã thay.

**Chặng kết thúc:** Đã thay.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi thời gian, địa điểm bồi dưỡng] → *Đang dùng* → [Thay thời gian, địa điểm đã ghi] → *Đã thay* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi thời gian, địa điểm bồi dưỡng | Trợ lý Tác huấn | (mở hồ sơ) | Đang dùng | Bắt buộc nhập: kế hoạch, thời gian bồi dưỡng, địa điểm bồi dưỡng, cấp của đơn vị lập kế hoạch năm, mã đơn vị chủ hồ sơ |
| 2 | Thay thời gian, địa điểm đã ghi | Trợ lý Tác huấn | Đang dùng | Đã thay |  |

**Kết quả:** hồ sơ "Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-01.9. Hồ sơ "Nhóm đối tượng bồi dưỡng của người"

**Các chặng:** Còn hiệu lực · Đã khép.

**Chặng kết thúc:** Đã khép.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ghi nhóm đối tượng] → *Còn hiệu lực* → [Khép nhóm đối tượng] → *Đã khép* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ghi nhóm đối tượng | Trợ lý Tác huấn | (mở hồ sơ) | Còn hiệu lực | Bắt buộc nhập: học viên, nhóm đối tượng, văn bản căn cứ của danh sách (số, ngày), cấp của đơn vị chủ hồ sơ, mã đơn vị chủ hồ sơ |
| 2 | Khép nhóm đối tượng | Trợ lý Tác huấn | Còn hiệu lực | Đã khép | Bắt buộc nhập: ngày khép dòng, lý do khép dòng nhóm đối tượng, văn bản căn cứ khép dòng |
| 3 | Hệ xếp nhóm đối tượng theo chức vụ | Trợ lý Tác huấn | (mở hồ sơ) | Còn hiệu lực | Bắt buộc nhập: học viên, nhóm đối tượng, văn bản căn cứ của danh sách (số, ngày), cấp của đơn vị chủ hồ sơ, mã đơn vị chủ hồ sơ |
| 4 | Hệ khép nhóm đối tượng khi thôi giữ chức vụ | Trợ lý Tác huấn | Còn hiệu lực | Đã khép | Bắt buộc nhập: lý do khép dòng nhóm đối tượng |

**Kết quả:** hồ sơ "Nhóm đối tượng bồi dưỡng của người" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT3-02. Đợt học liên kết tại trung tâm GDQP&AN

**Mã yêu cầu:** YC-MCT3-011.

**Mục đích.** Mỗi đợt học của một trường tại trung tâm: ký hợp đồng, tổ chức học, ghi điểm, cấp chứng chỉ, bàn giao kết quả, thanh lý hợp đồng.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 3, chức năng riêng: đối tượng bồi dưỡng; kế hoạch, lớp bồi dưỡng; học viên, giảng viên, báo cáo viên; kết quả học tập, cấp và quản lý chứng chỉ.

**Căn cứ áp dụng (trích từ các bước):** Quyết định số 10/2025/QĐ-TTg (Điều 12, 19); Thông tư liên tịch số 18/2015/TTLT-BGDĐT-BLĐTBXH (Điều 4).

**Hồ sơ quy trình quản lý:** *Đợt học liên kết GDQP&AN* (11 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trung tâm giáo dục quốc phòng và an ninh | 11 | Ký hợp đồng liên kết; Nạp danh sách sinh viên; Ghi miễn, hoãn của sinh viên; Ghi hợp đồng bảo đảm thao trường |

#### QT-MCT3-02.1. Hồ sơ "Đợt học liên kết GDQP&AN"

**Các chặng:** Đã ký hợp đồng · Đang học · Đã có điểm · Đã cấp chứng chỉ · Đã bàn giao kết quả · Đã thanh lý hợp đồng.

**Chặng kết thúc:** Đã thanh lý hợp đồng.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Ký hợp đồng liên kết] → *Đã ký hợp đồng* → [Nhận sinh viên vào học] → *Đang học* → [Nhập kết quả thi] → *Đã có điểm* → [Ghi cấp chứng chỉ] → *Đã cấp chứng chỉ* → [Bàn giao kết quả cho trường] → *Đã bàn giao kết quả* → [Thanh lý hợp đồng] → *Đã thanh lý hợp đồng* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Ký hợp đồng liên kết | Trung tâm giáo dục quốc phòng và an ninh | (mở hồ sơ) | Đã ký hợp đồng | Bắt buộc nhập: năm học của đợt liên kết, số hợp đồng đào tạo môn học GDQP&AN, hợp đồng đã ký (ảnh/bản quét), ngày dự kiến bắt đầu học, ngày dự kiến kết thúc, số sinh viên trường dự kiến gửi, … |
| 2 | Nạp danh sách sinh viên | Trung tâm giáo dục quốc phòng và an ninh | Đã ký hợp đồng | giữ chặng | Bắt buộc nhập: tệp Excel danh sách sinh viên trường gửi; Làm lặp được |
| 3 | Ghi miễn, hoãn của sinh viên | Trung tâm giáo dục quốc phòng và an ninh | Đã ký hợp đồng, Đang học | giữ chặng | Làm lặp được |
| 4 | Ghi hợp đồng bảo đảm thao trường | Trung tâm giáo dục quốc phòng và an ninh | Đã ký hợp đồng, Đang học | giữ chặng | Bắt buộc nhập: đơn vị bảo đảm thao trường, bắn đạn thật, ngày ký hợp đồng bảo đảm, hợp đồng bảo đảm đã ký (ảnh/bản quét), nội dung bảo đảm; Làm lặp được |
| 5 | Nhận sinh viên vào học | Trung tâm giáo dục quốc phòng và an ninh | Đã ký hợp đồng | Đang học | Bắt buộc nhập: số sinh viên có mặt khi nhận vào học, ngày bắt đầu học |
| 6 | Ghi cấp phát trang phục | Trung tâm giáo dục quốc phòng và an ninh | Đang học | giữ chặng | Bắt buộc nhập: số bộ trang phục đã cấp phát; Làm lặp được |
| 7 | Ghi thu hồi trang phục | Trung tâm giáo dục quốc phòng và an ninh | Đang học, Đã có điểm | giữ chặng | Bắt buộc nhập: số bộ trang phục đã thu hồi, số bộ thiếu hoặc hư hỏng khi thu hồi, ghi chú thu hồi trang phục; Làm lặp được |
| 8 | Nhập kết quả thi | Trung tâm giáo dục quốc phòng và an ninh | Đang học | Đã có điểm | Bắt buộc nhập: tệp Excel điểm trung bình của sinh viên, đợt học có nội dung bắn đạn thật |
| 9 | Ghi cấp chứng chỉ | Trung tâm giáo dục quốc phòng và an ninh | Đã có điểm | Đã cấp chứng chỉ | Bắt buộc nhập: tệp Excel số chứng chỉ đã cấp |
| 10 | Bàn giao kết quả cho trường | Trung tâm giáo dục quốc phòng và an ninh | Đã cấp chứng chỉ | Đã bàn giao kết quả | Bắt buộc nhập: số văn bản bàn giao kết quả cho trường, ngày bàn giao kết quả, biên bản bàn giao kết quả (ảnh/bản quét) |
| 11 | Thanh lý hợp đồng | Trung tâm giáo dục quốc phòng và an ninh | Đã bàn giao kết quả | Đã thanh lý hợp đồng | Bắt buộc nhập: biên bản thanh lý hợp đồng (ảnh/bản quét) |

**Kết quả:** hồ sơ "Đợt học liên kết GDQP&AN" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT3-03. Danh sách liên kết giáo dục quốc phòng và an ninh

**Mã yêu cầu:** YC-MCT3-012.

**Mục đích.** Trung tâm đề nghị điều chỉnh liên kết; Cục lập đợt điều chỉnh, trình quyết định, cập nhật danh mục trường học tại trung tâm nào.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 3, chức năng riêng: đối tượng bồi dưỡng; kế hoạch, lớp bồi dưỡng; học viên, giảng viên, báo cáo viên; kết quả học tập, cấp và quản lý chứng chỉ.

**Căn cứ áp dụng (trích từ các bước):** Quyết định số 10/2025/QĐ-TTg (Điều 12, 19, 21); Nghị định số 30/2020/NĐ-CP (Điều 13, 18); Thông tư số 179/2019/TT-BQP (Điều 2).

**Hồ sơ quy trình quản lý:** *Đề nghị điều chỉnh liên kết của trung tâm* (9 bước); *Đợt điều chỉnh danh sách liên kết GDQP&AN* (8 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Trung tâm giáo dục quốc phòng và an ninh | 5 | Soạn đề nghị điều chỉnh liên kết; Trình ký văn bản đề nghị gửi Cục; Đề nghị được gửi sang Cục; Đề nghị (đã sửa) được gửi lại sang Cục |
| Chỉ huy Cục Dân quân tự vệ | 12 | Nhận đề nghị vào đợt điều chỉnh; Trình ký văn bản trả lại đề nghị; Đề nghị được trả lại trung tâm; Ghi kết quả của đề nghị |

#### QT-MCT3-03.1. Hồ sơ "Đề nghị điều chỉnh liên kết của trung tâm"

**Các chặng:** Trung tâm đang soạn · Đã gửi Cục, chờ nhận · Cục trả lại để sửa · Cục đã nhận vào đợt · Đã có kết quả · Trung tâm đã rút.

**Chặng kết thúc:** Đã có kết quả · Trung tâm đã rút.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Soạn đề nghị điều chỉnh liên kết] → *Trung tâm đang soạn* → [Đề nghị được gửi sang Cục] → *Đã gửi Cục, chờ nhận* → [Nhận đề nghị vào đợt điều chỉnh] → *Cục đã nhận vào đợt* → [Ghi kết quả của đề nghị] → *Đã có kết quả* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Soạn đề nghị điều chỉnh liên kết | Trung tâm giáo dục quốc phòng và an ninh | (mở hồ sơ) | Trung tâm đang soạn | Bắt buộc nhập: trung tâm đề nghị thêm trường · bỏ trường · chuyển trường · tạm dừng…, vì sao trung tâm đề nghị |
| 2 | Trình ký văn bản đề nghị gửi Cục | Trung tâm giáo dục quốc phòng và an ninh | Trung tâm đang soạn, Cục trả lại để sửa | giữ chặng |  |
| 3 | Đề nghị được gửi sang Cục | Trung tâm giáo dục quốc phòng và an ninh | Trung tâm đang soạn | Đã gửi Cục, chờ nhận |  |
| 4 | Đề nghị (đã sửa) được gửi lại sang Cục | Trung tâm giáo dục quốc phòng và an ninh | Cục trả lại để sửa | Đã gửi Cục, chờ nhận |  |
| 5 | Nhận đề nghị vào đợt điều chỉnh | Chỉ huy Cục Dân quân tự vệ | Đã gửi Cục, chờ nhận | Cục đã nhận vào đợt |  |
| 6 | Trình ký văn bản trả lại đề nghị | Chỉ huy Cục Dân quân tự vệ | Đã gửi Cục, chờ nhận | giữ chặng |  |
| 7 | Đề nghị được trả lại trung tâm | Chỉ huy Cục Dân quân tự vệ | Đã gửi Cục, chờ nhận | Cục trả lại để sửa |  |
| 8 | Rút đề nghị | Trung tâm giáo dục quốc phòng và an ninh | Trung tâm đang soạn, Đã gửi Cục, chờ nhận, Cục trả lại để sửa | Trung tâm đã rút |  |
| 9 | Ghi kết quả của đề nghị | Chỉ huy Cục Dân quân tự vệ | Cục đã nhận vào đợt | Đã có kết quả | Bắt buộc nhập: kết quả của đợt về đề nghị này: được duyệt hay không |

**Kết quả:** hồ sơ "Đề nghị điều chỉnh liên kết của trung tâm" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

#### QT-MCT3-03.2. Hồ sơ "Đợt điều chỉnh danh sách liên kết GDQP&AN"

**Các chặng:** Đang lập · Đã có quyết định · Đã cập nhật danh mục · Đã huỷ.

**Chặng kết thúc:** Đã cập nhật danh mục · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Mở đợt điều chỉnh danh sách liên kết] → *Đang lập* → [Ghi quyết định của Bộ trưởng Bộ Quốc phòng, đính kèm ảnh] → *Đã có quyết định* → [Cập nhật danh mục liên kết theo quyết định] → *Đã cập nhật danh mục* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Mở đợt điều chỉnh danh sách liên kết | Chỉ huy Cục Dân quân tự vệ | (mở hồ sơ) | Đang lập | Bắt buộc nhập: năm của đợt điều chỉnh |
| 2 | Thêm dòng điều chỉnh | Chỉ huy Cục Dân quân tự vệ | Đang lập | giữ chặng | Làm lặp được |
| 3 | Gỡ dòng điều chỉnh | Chỉ huy Cục Dân quân tự vệ | Đang lập | giữ chặng | Làm lặp được |
| 4 | Gắn ý kiến của Bộ GD&ĐT | Chỉ huy Cục Dân quân tự vệ | Đang lập | giữ chặng | Chặn khi Đợt này đã gắn ý kiến của Bộ GD&ĐT rồi; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến) |
| 5 | Ghi quyết định của Bộ trưởng Bộ Quốc phòng, đính kèm ảnh | Chỉ huy Cục Dân quân tự vệ | Đang lập | Đã có quyết định | Chặn khi Chưa có ý kiến của Bộ GD&ĐT — gắn văn bản ý kiến trước khi ghi quyết định của Bộ trưởng; Ghi quyết định ký ngoài hệ thống của Bộ trưởng Bộ Quốc phòng; đính kèm bản chụp; Bắt buộc nhập: văn bản đến (chọn từ sổ văn bản đến), ngày quyết định có hiệu lực |
| 6 | Ghi việc Bộ trưởng Bộ Quốc phòng không duyệt | Chỉ huy Cục Dân quân tự vệ | Đang lập | giữ chặng | Bắt buộc nhập: lý do Bộ trưởng BQP không duyệt, văn bản đến (chọn từ sổ văn bản đến); Làm lặp được |
| 7 | Huỷ đợt điều chỉnh | Chỉ huy Cục Dân quân tự vệ | Đang lập | Đã huỷ | Chặn khi Chỉ huỷ đợt khi Bộ trưởng Bộ Quốc phòng đã không duyệt — ghi văn bản không duyệt trước; Bắt buộc nhập: lý do Cục huỷ đợt |
| 8 | Cập nhật danh mục liên kết theo quyết định (hệ thống tự làm) | Chỉ huy Cục Dân quân tự vệ | Đã có quyết định | Đã cập nhật danh mục | Chặn khi đợt này đã cập nhật danh mục rồi — áp lần hai sẽ mở trùng dòng liên kết |

**Kết quả:** hồ sơ "Đợt điều chỉnh danh sách liên kết GDQP&AN" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### QT-MCT3-04. Tuyên truyền, phổ biến kiến thức quốc phòng và an ninh

**Mã yêu cầu:** YC-MCT3-013.

**Mục đích.** Lên kế hoạch, tổ chức, ghi kết quả đợt tuyên truyền, vận động, phổ biến kiến thức.

**Đáp ứng Phụ lục 01:** mục II.1.2, mảng 3, chức năng riêng: phổ biến kiến thức quốc phòng và an ninh.

**Căn cứ áp dụng (trích từ các bước):** Luật số 48/2019/QH14 (Điều 10, 44).

**Hồ sơ quy trình quản lý:** *Đợt tuyên truyền, vận động* (3 bước).

**Tác nhân:**

| Tác nhân | Số bước | Ví dụ việc làm |
|---|---|---|
| Chính trị viên Ban CHQS cấp xã | 3 | Lập kế hoạch buổi tuyên truyền; Ghi nhận buổi tuyên truyền đã tổ chức; Huỷ buổi tuyên truyền đã lập |

#### QT-MCT3-04.1. Hồ sơ "Đợt tuyên truyền, vận động"

**Các chặng:** Đã lên kế hoạch · Đã tổ chức · Đã huỷ.

**Chặng kết thúc:** Đã tổ chức · Đã huỷ.

**Luồng chính (sơ đồ BPMN rút gọn):** (Bắt đầu) → [Lập kế hoạch buổi tuyên truyền] → *Đã lên kế hoạch* → [Ghi nhận buổi tuyên truyền đã tổ chức] → *Đã tổ chức* → (Kết thúc).

**Bảng bước** (luồng nghiệp vụ đầy đủ, mỗi dòng là một hoạt động BPMN; "giữ chặng" là bước không đổi chặng):

| # | Bước | Tác nhân | Từ chặng | Sang chặng | Điều kiện, dữ liệu bắt buộc |
|---|---|---|---|---|---|
| 1 | Lập kế hoạch buổi tuyên truyền | Chính trị viên Ban CHQS cấp xã | (mở hồ sơ) | Đã lên kế hoạch | Bắt buộc nhập: đơn vị, ngày tuyên truyền, nội dung tuyên truyền, vận động |
| 2 | Ghi nhận buổi tuyên truyền đã tổ chức | Chính trị viên Ban CHQS cấp xã | Đã lên kế hoạch | Đã tổ chức | Bắt buộc nhập: số lượt người dự, hình thức tổ chức, vùng tổ chức buổi, đối tượng dự, người trình bày, số tài liệu đã phát, kể cả tài liệu cho đồng bào dân tộc thiểu số |
| 3 | Huỷ buổi tuyên truyền đã lập | Chính trị viên Ban CHQS cấp xã | Đã lên kế hoạch | Đã huỷ | Bắt buộc nhập: vì sao buổi tuyên truyền không tổ chức |

**Kết quả:** hồ sơ "Đợt tuyên truyền, vận động" dừng ở một trong các chặng kết thúc; mỗi bước để lại dấu vết người làm, thời điểm, chặng trước và chặng sau trong nhật ký.

### 3.4. Quy tắc nghiệp vụ chung

| Mã | Quy tắc |
|---|---|
| QT3-01 | Hồ sơ chỉ chuyển chặng qua bước được phép ở chặng hiện tại; bước không được phép không hiện cho người dùng. |
| QT3-02 | Người làm phải giữ vai của bước và thuộc đơn vị quản lý hồ sơ, trừ bước dành cho cấp trên, cấp quyết định hoặc đơn vị nhận. |
| QT3-03 | Cấp trên trực tiếp thao tác trên hồ sơ của cấp dưới chỉ ở các bước dành cho cấp trên; các cấp trên nữa chỉ xem. |
| QT3-04 | Việc do người không có tài khoản quyết định (Chủ tịch UBND, HĐND, cấp uỷ, cấp có thẩm quyền ngoài hệ thống) được ghi bằng văn bản ký ngoài hệ thống: số, ngày, người ký, trích yếu, căn cứ và bản chụp. |
| QT3-05 | Văn bản đi có số do văn thư cấp khi phát hành; dự thảo không mang số. |
| QT3-06 | Bước làm một lần (khoá ngày công, lập đề nghị trợ cấp, ghi vào hồ sơ người) không làm lại được trên cùng hồ sơ. |
| QT3-07 | Huỷ, trả lại, từ chối phải ghi lý do. Không xoá hồ sơ đã phát sinh nghiệp vụ. |
| QT3-08 | Số liệu báo cáo lấy từ dữ liệu đã có trên hệ thống, theo kỳ; hết kỳ thì khoá; mở lại phải được cấp có thẩm quyền duyệt và ghi nhật ký (Phụ lục 01, mục II.1.1 điểm 11.c). |
| QT3-09 | Mọi thao tác thêm, sửa, chuyển chặng và mọi lần xem dữ liệu nhạy cảm được ghi nhật ký. |
| QT3-10 | Hồ sơ lưu kèm phiên bản quy trình, quy tắc đang áp dụng tại thời điểm xử lý. |

Quy tắc riêng của từng bước nằm ở cột "Điều kiện, dữ liệu bắt buộc" của bảng bước mục 3.3.

## 4. Ca sử dụng

Mỗi loại hồ sơ có một ca sử dụng. Tiêu chí chấp nhận viết theo dạng "Cho … khi … thì …" và dùng để kiểm thử nghiệm thu. Cộng: 13 ca sử dụng.

### UC-MCT3-001. Xử lý hồ sơ "Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận".
- **Luồng chính:**
    1. Nhận đề nghị về giấy chứng nhận (Trợ lý Tác huấn) → Đã nhận đề nghị
    2. Ghi quyết định giải quyết đề nghị (Trợ lý Tác huấn) → Đã có quyết định
    3. Cấp lại giấy chứng nhận (Trợ lý Tác huấn) → Đã cấp lại
- **Luồng thay thế:** Từ chối đề nghị, ghi lý do; Cấp bản sao từ sổ gốc; Ghi chỉnh sửa nội dung giấy.
- **Việc làm trong chặng (không đổi chặng):** Đánh dấu đề nghị quá hạn xem xét.
- **Hậu điều kiện:** Hồ sơ "Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Nhận đề nghị về giấy chứng nhận" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận" ở chặng "Đã nhận đề nghị" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Nhận đề nghị về giấy chứng nhận", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã nhận đề nghị", Trợ lý Tác huấn thực hiện "Ghi quyết định giải quyết đề nghị" thì hồ sơ sang chặng "Đã có quyết định". |
| AC-05 | Khi hồ sơ ở chặng "Đã có quyết định", Trợ lý Tác huấn thực hiện "Cấp lại giấy chứng nhận" thì hồ sơ sang chặng "Đã cấp lại". |
| AC-06 | Bước "Đánh dấu đề nghị quá hạn xem xét" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đề nghị không có hạn xem xét nào đang chạy». |
| AC-07 | Bước "Đánh dấu đề nghị quá hạn xem xét" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «đề nghị đã được ghi quá hạn xem xét». |
| AC-08 | Hệ thống nhắc hạn và cảnh báo quá hạn theo quy định: Xem xét đề nghị cấp lại, chỉnh sửa trong 03 ngày làm việc (Thông tư 10/2026/TT-BGDĐT, Điều 14 khoản 2 điểm b, Điều 15 khoản 4 điểm b). |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã cấp lại, Đã cấp bản sao, Đã chỉnh sửa, Không giải quyết) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-002. Xử lý hồ sơ "Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận".
- **Luồng chính:**
    1. Mở hồ sơ thu hồi giấy chứng nhận (Trợ lý Tác huấn) → Đã mở hồ sơ
    2. Ghi quyết định thu hồi giấy chứng nhận (Trợ lý Tác huấn) → Đã thu hồi
- **Luồng thay thế:** Khép hồ sơ, không thu hồi.
- **Hậu điều kiện:** Hồ sơ "Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Mở hồ sơ thu hồi giấy chứng nhận" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận" ở chặng "Đã mở hồ sơ" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở hồ sơ thu hồi giấy chứng nhận", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã mở hồ sơ", Trợ lý Tác huấn thực hiện "Ghi quyết định thu hồi giấy chứng nhận" thì hồ sơ sang chặng "Đã thu hồi". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã thu hồi, Không thu hồi) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-003. Xử lý hồ sơ "Học viên của khoá bồi dưỡng"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Học viên của khoá bồi dưỡng".
- **Luồng chính:**
    1. Triệu tập người học vào khoá (Trợ lý Tác huấn) → Đã triệu tập
    2. Ghi người học hoàn thành (Trợ lý Tác huấn) → Hoàn thành
- **Luồng thay thế:** Ghi người học không hoàn thành.
- **Hậu điều kiện:** Hồ sơ "Học viên của khoá bồi dưỡng" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Triệu tập người học vào khoá" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Học viên của khoá bồi dưỡng" ở chặng "Đã triệu tập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Triệu tập người học vào khoá", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã triệu tập", Trợ lý Tác huấn thực hiện "Ghi người học hoàn thành" thì hồ sơ sang chặng "Hoàn thành". |
| AC-05 | Hồ sơ ở chặng kết thúc (Hoàn thành, Không hoàn thành) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-004. Xử lý hồ sơ "Giấy chứng nhận hoàn thành bồi dưỡng kiến thức QP&AN"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Giấy chứng nhận hoàn thành bồi dưỡng kiến thức QP&AN".
- **Luồng chính:**
    1. Cấp giấy chứng nhận cho người học (Trợ lý Tác huấn) → Có giá trị
    2. Thay giấy chứng nhận bằng giấy cấp lại (Trợ lý Tác huấn) → Đã thay bằng giấy cấp lại
- **Luồng thay thế:** Nhập giấy chứng nhận cấp từ trước; Đối chiếu giấy chứng nhận cấp từ trước; Trả lại giấy chứng nhận cấp từ trước; Thu hồi giấy chứng nhận theo quyết định.
- **Hậu điều kiện:** Hồ sơ "Giấy chứng nhận hoàn thành bồi dưỡng kiến thức QP&AN" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Cấp giấy chứng nhận cho người học" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Giấy chứng nhận hoàn thành bồi dưỡng kiến thức QP&AN" ở chặng "Có giá trị" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Cấp giấy chứng nhận cho người học", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Có giá trị", Trợ lý Tác huấn thực hiện "Thay giấy chứng nhận bằng giấy cấp lại" thì hồ sơ sang chặng "Đã thay bằng giấy cấp lại". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã thay bằng giấy cấp lại, Đã thu hồi, Giấy cũ bị trả lại) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-005. Xử lý hồ sơ "Người thuộc diện bồi dưỡng kiến thức QP&AN"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Người thuộc diện bồi dưỡng kiến thức QP&AN".
- **Luồng chính:**
    1. Nạp người vào sổ bồi dưỡng (Trợ lý Tác huấn) → Trong danh sách bồi dưỡng
- **Luồng thay thế:** Hệ đưa người có chức vụ vào sổ bồi dưỡng.
- **Việc làm trong chặng (không đổi chặng):** Nối người thuộc diện bồi dưỡng với hồ sơ công dân.
- **Hậu điều kiện:** Hồ sơ "Người thuộc diện bồi dưỡng kiến thức QP&AN" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Nạp người vào sổ bồi dưỡng" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Người thuộc diện bồi dưỡng kiến thức QP&AN" ở chặng "Trong danh sách bồi dưỡng" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Nạp người vào sổ bồi dưỡng", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Hồ sơ ở chặng kết thúc (Trong danh sách bồi dưỡng) không chuyển sang chặng khác. |
| AC-05 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-006. Xử lý hồ sơ "Khoá bồi dưỡng kiến thức QP&AN"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn; Chỉ huy trưởng Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Khoá bồi dưỡng kiến thức QP&AN".
- **Luồng chính:**
    1. Lập kế hoạch khoá bồi dưỡng (Trợ lý Tác huấn) → Dự thảo kế hoạch khoá
    2. Trình Tư lệnh duyệt kế hoạch khoá (Trợ lý Tác huấn) → Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt
    3. Ghi quyết định duyệt kế hoạch khoá (Trợ lý Tác huấn) → Kế hoạch khoá đã duyệt
    4. Trình Tư lệnh ký triệu tập (Trợ lý Tác huấn) → Đã gửi đề nghị triệu tập, chờ quyết định triệu tập
    5. Triệu tập người học (Trợ lý Tác huấn) → Đã triệu tập
    6. Ghi kết quả khoá (Trợ lý Tác huấn) → Đã có kết quả
    7. Ghi quyết định cấp giấy chứng nhận (Trợ lý Tác huấn) → Đã cấp giấy chứng nhận
- **Luồng thay thế:** Duyệt kế hoạch khoá; Trả lại kế hoạch khoá; Gửi kế hoạch khoá cho Chủ tịch Hội đồng GDQPAN; Gửi đề nghị triệu tập cho Chủ tịch Hội đồng GDQPAN; Ký triệu tập người học; Trả lại danh sách triệu tập; Ghi quyết định cấp giấy chứng nhận; Trả lại quyết định cấp giấy; Đối chiếu quyết định cấp giấy; Trình Chỉ huy trưởng ký quyết định cấp giấy; các bước khác theo bảng bước.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản trình duyệt kế hoạch khoá; Trình ký văn bản đề nghị triệu tập.
- **Hậu điều kiện:** Hồ sơ "Khoá bồi dưỡng kiến thức QP&AN" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Lập kế hoạch khoá bồi dưỡng" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Khoá bồi dưỡng kiến thức QP&AN" ở chặng "Dự thảo kế hoạch khoá" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập kế hoạch khoá bồi dưỡng", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Dự thảo kế hoạch khoá", Trợ lý Tác huấn thực hiện "Trình Tư lệnh duyệt kế hoạch khoá" thì hồ sơ sang chặng "Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi kế hoạch khoá, chờ Chủ tịch Hội đồng GDQPAN duyệt", Trợ lý Tác huấn thực hiện "Ghi quyết định duyệt kế hoạch khoá" thì hồ sơ sang chặng "Kế hoạch khoá đã duyệt". |
| AC-06 | Bước "Ký triệu tập người học" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Phòng DQTV chưa trình danh sách triệu tập». |
| AC-07 | Bước "Trả lại danh sách triệu tập" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «danh sách triệu tập chưa trình». |
| AC-08 | Hồ sơ ở chặng kết thúc (Đã cấp giấy chứng nhận, Đã huỷ) không chuyển sang chặng khác. |
| AC-09 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-007. Xử lý hồ sơ "Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm".
- **Luồng chính:**
    1. Ghi chỉ tiêu bồi dưỡng (Trợ lý Tác huấn) → Trong kế hoạch
    2. Gỡ chỉ tiêu khỏi dự thảo (Trợ lý Tác huấn) → Đã gỡ
- **Hậu điều kiện:** Hồ sơ "Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Ghi chỉ tiêu bồi dưỡng" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm" ở chặng "Trong kế hoạch" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi chỉ tiêu bồi dưỡng", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Trong kế hoạch", Trợ lý Tác huấn thực hiện "Gỡ chỉ tiêu khỏi dự thảo" thì hồ sơ sang chặng "Đã gỡ". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã gỡ) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-008. Xử lý hồ sơ "Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm".
- **Luồng chính:**
    1. Ghi thời gian, địa điểm bồi dưỡng (Trợ lý Tác huấn) → Đang dùng
    2. Thay thời gian, địa điểm đã ghi (Trợ lý Tác huấn) → Đã thay
- **Hậu điều kiện:** Hồ sơ "Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Ghi thời gian, địa điểm bồi dưỡng" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm" ở chặng "Đang dùng" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi thời gian, địa điểm bồi dưỡng", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang dùng", Trợ lý Tác huấn thực hiện "Thay thời gian, địa điểm đã ghi" thì hồ sơ sang chặng "Đã thay". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã thay) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-009. Xử lý hồ sơ "Nhóm đối tượng bồi dưỡng của người"

- **Quy trình:** QT-MCT3-01 — Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4) (yêu cầu YC-MCT3-010).
- **Tác nhân:** Trợ lý Tác huấn.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Nhóm đối tượng bồi dưỡng của người".
- **Luồng chính:**
    1. Ghi nhóm đối tượng (Trợ lý Tác huấn) → Còn hiệu lực
    2. Khép nhóm đối tượng (Trợ lý Tác huấn) → Đã khép
- **Luồng thay thế:** Hệ xếp nhóm đối tượng theo chức vụ; Hệ khép nhóm đối tượng khi thôi giữ chức vụ.
- **Hậu điều kiện:** Hồ sơ "Nhóm đối tượng bồi dưỡng của người" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trợ lý Tác huấn, khi chọn "Ghi nhóm đối tượng" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Nhóm đối tượng bồi dưỡng của người" ở chặng "Còn hiệu lực" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ghi nhóm đối tượng", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Còn hiệu lực", Trợ lý Tác huấn thực hiện "Khép nhóm đối tượng" thì hồ sơ sang chặng "Đã khép". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã khép) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-010. Xử lý hồ sơ "Đợt học liên kết GDQP&AN"

- **Quy trình:** QT-MCT3-02 — Đợt học liên kết tại trung tâm GDQP&AN (yêu cầu YC-MCT3-011).
- **Tác nhân:** Trung tâm giáo dục quốc phòng và an ninh.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt học liên kết GDQP&AN".
- **Luồng chính:**
    1. Ký hợp đồng liên kết (Trung tâm giáo dục quốc phòng và an ninh) → Đã ký hợp đồng
    2. Nhận sinh viên vào học (Trung tâm giáo dục quốc phòng và an ninh) → Đang học
    3. Nhập kết quả thi (Trung tâm giáo dục quốc phòng và an ninh) → Đã có điểm
    4. Ghi cấp chứng chỉ (Trung tâm giáo dục quốc phòng và an ninh) → Đã cấp chứng chỉ
    5. Bàn giao kết quả cho trường (Trung tâm giáo dục quốc phòng và an ninh) → Đã bàn giao kết quả
    6. Thanh lý hợp đồng (Trung tâm giáo dục quốc phòng và an ninh) → Đã thanh lý hợp đồng
- **Việc làm trong chặng (không đổi chặng):** Nạp danh sách sinh viên; Ghi miễn, hoãn của sinh viên; Ghi hợp đồng bảo đảm thao trường; Ghi cấp phát trang phục; Ghi thu hồi trang phục.
- **Hậu điều kiện:** Hồ sơ "Đợt học liên kết GDQP&AN" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trung tâm giáo dục quốc phòng và an ninh, khi chọn "Ký hợp đồng liên kết" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt học liên kết GDQP&AN" ở chặng "Đã ký hợp đồng" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Ký hợp đồng liên kết", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã ký hợp đồng", Trung tâm giáo dục quốc phòng và an ninh thực hiện "Nhận sinh viên vào học" thì hồ sơ sang chặng "Đang học". |
| AC-05 | Khi hồ sơ ở chặng "Đang học", Trung tâm giáo dục quốc phòng và an ninh thực hiện "Nhập kết quả thi" thì hồ sơ sang chặng "Đã có điểm". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã thanh lý hợp đồng) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-011. Xử lý hồ sơ "Đề nghị điều chỉnh liên kết của trung tâm"

- **Quy trình:** QT-MCT3-03 — Danh sách liên kết giáo dục quốc phòng và an ninh (yêu cầu YC-MCT3-012).
- **Tác nhân:** Trung tâm giáo dục quốc phòng và an ninh; Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đề nghị điều chỉnh liên kết của trung tâm".
- **Luồng chính:**
    1. Soạn đề nghị điều chỉnh liên kết (Trung tâm giáo dục quốc phòng và an ninh) → Trung tâm đang soạn
    2. Đề nghị được gửi sang Cục (Trung tâm giáo dục quốc phòng và an ninh) → Đã gửi Cục, chờ nhận
    3. Nhận đề nghị vào đợt điều chỉnh (Chỉ huy Cục Dân quân tự vệ) → Cục đã nhận vào đợt
    4. Ghi kết quả của đề nghị (Chỉ huy Cục Dân quân tự vệ) → Đã có kết quả
- **Luồng thay thế:** Đề nghị (đã sửa) được gửi lại sang Cục; Đề nghị được trả lại trung tâm; Rút đề nghị.
- **Việc làm trong chặng (không đổi chặng):** Trình ký văn bản đề nghị gửi Cục; Trình ký văn bản trả lại đề nghị.
- **Hậu điều kiện:** Hồ sơ "Đề nghị điều chỉnh liên kết của trung tâm" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Trung tâm giáo dục quốc phòng và an ninh, khi chọn "Soạn đề nghị điều chỉnh liên kết" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đề nghị điều chỉnh liên kết của trung tâm" ở chặng "Trung tâm đang soạn" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Soạn đề nghị điều chỉnh liên kết", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Trung tâm đang soạn", Trung tâm giáo dục quốc phòng và an ninh thực hiện "Đề nghị được gửi sang Cục" thì hồ sơ sang chặng "Đã gửi Cục, chờ nhận". |
| AC-05 | Khi hồ sơ ở chặng "Đã gửi Cục, chờ nhận", Chỉ huy Cục Dân quân tự vệ thực hiện "Nhận đề nghị vào đợt điều chỉnh" thì hồ sơ sang chặng "Cục đã nhận vào đợt". |
| AC-06 | Hồ sơ ở chặng kết thúc (Đã có kết quả, Trung tâm đã rút) không chuyển sang chặng khác. |
| AC-07 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-012. Xử lý hồ sơ "Đợt điều chỉnh danh sách liên kết GDQP&AN"

- **Quy trình:** QT-MCT3-03 — Danh sách liên kết giáo dục quốc phòng và an ninh (yêu cầu YC-MCT3-012).
- **Tác nhân:** Chỉ huy Cục Dân quân tự vệ.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt điều chỉnh danh sách liên kết GDQP&AN".
- **Luồng chính:**
    1. Mở đợt điều chỉnh danh sách liên kết (Chỉ huy Cục Dân quân tự vệ) → Đang lập
    2. Ghi quyết định của Bộ trưởng Bộ Quốc phòng, đính kèm ảnh (Chỉ huy Cục Dân quân tự vệ) → Đã có quyết định
    3. Cập nhật danh mục liên kết theo quyết định (Chỉ huy Cục Dân quân tự vệ) → Đã cập nhật danh mục
- **Luồng thay thế:** Huỷ đợt điều chỉnh.
- **Việc làm trong chặng (không đổi chặng):** Thêm dòng điều chỉnh; Gỡ dòng điều chỉnh; Gắn ý kiến của Bộ GD&ĐT; Ghi việc Bộ trưởng Bộ Quốc phòng không duyệt.
- **Hậu điều kiện:** Hồ sơ "Đợt điều chỉnh danh sách liên kết GDQP&AN" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chỉ huy Cục Dân quân tự vệ, khi chọn "Mở đợt điều chỉnh danh sách liên kết" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt điều chỉnh danh sách liên kết GDQP&AN" ở chặng "Đang lập" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Mở đợt điều chỉnh danh sách liên kết", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đang lập", Chỉ huy Cục Dân quân tự vệ thực hiện "Ghi quyết định của Bộ trưởng Bộ Quốc phòng, đính kèm ảnh" thì hồ sơ sang chặng "Đã có quyết định". |
| AC-05 | Khi hồ sơ ở chặng "Đã có quyết định", Chỉ huy Cục Dân quân tự vệ thực hiện "Cập nhật danh mục liên kết theo quyết định" thì hồ sơ sang chặng "Đã cập nhật danh mục". |
| AC-06 | Bước "Gắn ý kiến của Bộ GD&ĐT" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Đợt này đã gắn ý kiến của Bộ GD&ĐT rồi». |
| AC-07 | Bước "Ghi quyết định của Bộ trưởng Bộ Quốc phòng, đính kèm ảnh" bị chặn khi chưa đủ điều kiện; hệ thống hiện lý do: «Chưa có ý kiến của Bộ GD&ĐT — gắn văn bản ý kiến trước khi ghi quyết định của Bộ trưởng». |
| AC-08 | Bước "Ghi quyết định của Bộ trưởng Bộ Quốc phòng, đính kèm ảnh" chỉ lưu khi có số, ngày, người ký văn bản ký ngoài hệ thống và bản chụp đính kèm. |
| AC-09 | Hồ sơ ở chặng kết thúc (Đã cập nhật danh mục, Đã huỷ) không chuyển sang chặng khác. |
| AC-10 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

### UC-MCT3-013. Xử lý hồ sơ "Đợt tuyên truyền, vận động"

- **Quy trình:** QT-MCT3-04 — Tuyên truyền, phổ biến kiến thức quốc phòng và an ninh (yêu cầu YC-MCT3-013).
- **Tác nhân:** Chính trị viên Ban CHQS cấp xã.
- **Tiền điều kiện:** Người dùng đã đăng nhập, giữ vai phù hợp, thuộc đơn vị có quyền với hồ sơ "Đợt tuyên truyền, vận động".
- **Luồng chính:**
    1. Lập kế hoạch buổi tuyên truyền (Chính trị viên Ban CHQS cấp xã) → Đã lên kế hoạch
    2. Ghi nhận buổi tuyên truyền đã tổ chức (Chính trị viên Ban CHQS cấp xã) → Đã tổ chức
- **Luồng thay thế:** Huỷ buổi tuyên truyền đã lập.
- **Hậu điều kiện:** Hồ sơ "Đợt tuyên truyền, vận động" ở chặng mới; nhật ký ghi người làm, thời điểm, dữ liệu thay đổi; người có việc tiếp theo nhận thông báo.
- **Tiêu chí chấp nhận:**

| Mã | Tiêu chí |
|---|---|
| AC-01 | Cho người giữ vai Chính trị viên Ban CHQS cấp xã, khi chọn "Lập kế hoạch buổi tuyên truyền" và nhập đủ dữ liệu bắt buộc, thì hệ thống tạo hồ sơ "Đợt tuyên truyền, vận động" ở chặng "Đã lên kế hoạch" và ghi nhật ký. |
| AC-02 | Khi thiếu một trong các dữ liệu bắt buộc ở bước "Lập kế hoạch buổi tuyên truyền", hệ thống không lưu và chỉ rõ ô còn thiếu. |
| AC-03 | Người không giữ vai được giao cho một bước, hoặc không thuộc đơn vị quản lý hồ sơ, không thấy nút của bước đó; nếu gọi trực tiếp thì bị từ chối kèm lý do. |
| AC-04 | Khi hồ sơ ở chặng "Đã lên kế hoạch", Chính trị viên Ban CHQS cấp xã thực hiện "Ghi nhận buổi tuyên truyền đã tổ chức" thì hồ sơ sang chặng "Đã tổ chức". |
| AC-05 | Hồ sơ ở chặng kết thúc (Đã tổ chức, Đã huỷ) không chuyển sang chặng khác. |
| AC-06 | Danh sách hồ sơ lọc được theo chặng, đơn vị, thời gian; chỉ hiện hồ sơ trong phạm vi dữ liệu người dùng được xem. |

## 5. Danh sách mẫu báo cáo

Danh sách dưới đây là các mẫu báo cáo của mảng theo văn bản quy định. Cột "Nguồn số liệu" chỉ quy trình giữ số liệu của mẫu; cán bộ tra số liệu trên danh sách, hồ sơ của quy trình đó. Văn bản báo cáo (lời văn, bố cục theo mẫu) do cán bộ soạn, tải lên dạng PDF tại bước trình ký của quy trình Báo cáo định kỳ hoặc Báo cáo đột xuất; bản đã ký lưu trên hệ thống và tải về được. Hệ thống chưa tự dựng bản in theo từng mẫu và chưa tự tạo báo cáo theo lịch; soạn lời văn theo mẫu là chức năng AI-7 (Phụ lục 01, mục III.2.2, giai đoạn 2), với số liệu do nền tảng dữ liệu tính.

| Mã mẫu | Tên báo cáo | Kỳ | Lập → nhận | Căn cứ | Nguồn số liệu | Mã yêu cầu |
|---|---|---|---|---|---|---|
| BC-MCT3-01 | Kế hoạch bồi dưỡng kiến thức QP&AN năm (chỉ tiêu theo đối tượng, thời gian, địa điểm) | Năm | Hội đồng GDQP&AN các cấp | Nghị định số 13/2014/NĐ-CP (văn bản hợp nhất số 53/VBHN-BQP) | QT-MCT3-01 | YC-MCT3-014 |
| BC-MCT3-02 | Danh sách người thuộc diện bồi dưỡng theo nhóm đối tượng | Năm; khi thay đổi | Cơ quan quản lý cán bộ → Hội đồng GDQP&AN | Nghị định số 13/2014/NĐ-CP | QT-MCT3-01 | YC-MCT3-015 |
| BC-MCT3-03 | Quyết định triệu tập, danh sách học viên khoá bồi dưỡng | Theo khoá | Cấp triệu tập → cơ quan có người học | Nghị định số 13/2014/NĐ-CP | QT-MCT3-01 | YC-MCT3-016 |
| BC-MCT3-04 | Kết quả học tập khoá bồi dưỡng; danh sách hoàn thành, không hoàn thành | Theo khoá | Cơ sở bồi dưỡng → Hội đồng GDQP&AN | Thông tư số 172/2020/TT-BQP | QT-MCT3-01 | YC-MCT3-017 |
| BC-MCT3-05 | Sổ cấp giấy chứng nhận bồi dưỡng kiến thức QP&AN; danh sách cấp lại, cấp bản sao, chỉnh sửa, thu hồi | Khi phát sinh; tổng hợp năm | Cơ sở bồi dưỡng | Nghị định số 13/2014/NĐ-CP; quy định của Bộ Quốc phòng về giấy chứng nhận | QT-MCT3-01 | YC-MCT3-018 |
| BC-MCT3-06 | Báo cáo kết quả bồi dưỡng kiến thức QP&AN năm theo đối tượng | Năm | Hội đồng GDQP&AN cấp dưới → cấp trên | Nghị định số 13/2014/NĐ-CP | QT-MCT3-01, Báo cáo định kỳ (MCT1) | YC-MCT3-019 |
| BC-MCT3-07 | Danh sách đơn vị chủ quản và đơn vị liên kết GDQP&AN | Theo đợt điều chỉnh | Cục → các trung tâm, trường | Thông tư liên tịch số 123/2015/TTLT-BQP-BGDĐT-BLĐTBXH | QT-MCT3-03 | YC-MCT3-020 |
| BC-MCT3-08 | Báo cáo đợt học liên kết: kết quả học tập, chứng chỉ, bàn giao kết quả cho trường | Theo đợt học | Trung tâm GDQP&AN → trường; báo Cục | Quyết định số 10/2025/QĐ-TTg | QT-MCT3-02 | YC-MCT3-021 |
| BC-MCT3-09 | Báo cáo kết quả tuyên truyền, phổ biến kiến thức QP&AN | Năm; theo đợt | Các cấp | Luật GDQP&AN | QT-MCT3-04 | YC-MCT3-022 |
| BC-MCT3-10 | Báo cáo sơ kết, tổng kết công tác GDQP&AN | 6 tháng, năm | Hội đồng GDQP&AN cấp dưới → cấp trên | Luật GDQP&AN; Nghị định số 13/2014/NĐ-CP | Báo cáo định kỳ (MCT1) | YC-MCT3-023 |

**Lịch và thời gian chốt số liệu.** Thời gian chốt số liệu theo Thông tư số 58/2020/TT-BQP Điều 5: tháng từ ngày 15 tháng trước tới ngày 14 tháng báo cáo; 6 tháng từ 15/12 năm trước tới 14/6; năm từ 15/12 năm trước tới 14/12. Báo cáo theo quy chế riêng của cơ quan (ví dụ quy chế làm việc của Cục DQTV) dùng mốc của quy chế ấy. Báo cáo đã gửi không sửa số liệu chính; bổ sung bằng phụ lục.

## 6. Thống kê, bảng điều khiển và xuất dữ liệu

### 6.1. Bảng điều khiển của mảng

| # | Chỉ tiêu |
|---|---|
| 1 | Số người thuộc diện bồi dưỡng theo nhóm đối tượng 1 đến 4, theo cơ quan; số đã bồi dưỡng, chưa bồi dưỡng |
| 2 | Chỉ tiêu kế hoạch bồi dưỡng năm so với thực hiện |
| 3 | Khoá bồi dưỡng theo chặng; số học viên triệu tập, hoàn thành, không hoàn thành |
| 4 | Giấy chứng nhận: số cấp mới, cấp lại, chỉnh sửa, thu hồi theo kỳ |
| 5 | Đợt học liên kết tại trung tâm: số đợt, số người học, tỷ lệ đạt, số chứng chỉ |
| 6 | Liên kết GDQP&AN: số trường theo trung tâm; đề nghị điều chỉnh đang xử lý |
| 7 | Đợt tuyên truyền, phổ biến kiến thức đã tổ chức |

Mã yêu cầu: YC-MCT3-024. Lãnh đạo các cấp xem bảng điều khiển tổng hợp của cấp mình và cấp dưới; cấp dưới không xem được số liệu của đơn vị ngang cấp.

### 6.2. Thống kê, tra cứu

- YC-MCT3-025: thống kê nhiều điều kiện trên hồ sơ của mảng; đếm, cộng theo đơn vị, cấp, chặng, kỳ, loại; so sánh giữa các kỳ.
- Danh sách việc đến hạn, quá hạn của mảng theo đơn vị; tự chuyển cấp trên khi quá hạn theo cấu hình (Phụ lục 01, mục II.1.1 điểm 11.b).

### 6.3. Xuất tệp

- YC-MCT3-026: Excel: kết quả lớp liên kết đào tạo xuất ra Excel để gửi trường (mẫu do trường quy định); các danh sách khác của mảng chưa xuất Excel.
- YC-MCT3-027: PDF: văn bản đi đã ký (gồm văn bản báo cáo) lưu dạng PDF, tải về được; hệ thống không tự dựng bản in PDF theo mẫu.
- YC-MCT3-028: nhập hàng loạt từ Excel theo mẫu, kiểm tra và báo lỗi từng dòng trước khi ghi.
- Xuất tệp ghi nhật ký: người xuất, thời điểm, bộ lọc, số dòng. Thời gian xuất không quá 10 giây ở P95 (Phụ lục 01, mục IV).

## 7. Yêu cầu phi chức năng

| Mã | Yêu cầu | Chỉ tiêu | Điểm Phụ lục 01 |
|---|---|---|---|
| YC-MCT3-029 | Hiệu năng | Thao tác thông thường trên Web và API của mảng tối đa 3 giây ở P95; tra cứu nhiều điều kiện, báo cáo tổng hợp, xuất tệp tối đa 10 giây ở P95. | IV, Thời gian phản hồi |
| YC-MCT3-030 | Tải | Đáp ứng 3.000 tài khoản nội bộ, 300 người dùng đồng thời trên toàn hệ thống, đo trên hạ tầng theo BG1.10. | IV, Số người dùng nội bộ; Điều kiện đo hiệu năng |
| YC-MCT3-031 | Sẵn sàng | 99% theo tháng cho phần mềm do Bên B phát triển. | IV, Mức sẵn sàng |
| YC-MCT3-032 | Sao lưu, khôi phục | RPO không quá 24 giờ; RTO không quá 04 giờ. | IV, Sao lưu và khôi phục |
| YC-MCT3-033 | Bảo mật, phân quyền | Phân quyền theo vai, đơn vị, cấp; dữ liệu theo phạm vi đơn vị; đáp ứng TCVN 14423:2026 theo cấp độ được duyệt; kiểm tra theo OWASP ASVS Mức 2. Hồ sơ mật được quản lý trên hệ thống theo danh sách người được đọc; nội dung mật chỉ người được chỉ định xem, mỗi lần xem ghi nhật ký. | IV, Bảo mật; II.1.1 điểm 2 |
| YC-MCT3-034 | Nhật ký | Ghi mọi thao tác thêm, sửa, chuyển chặng, xoá và mọi lần xem dữ liệu nhạy cảm của mảng. | II.1.1 điểm 12 |
| YC-MCT3-035 | Cấu hình không sửa mã | Bước, người xử lý, điều kiện chuyển chặng, thời hạn nhắc việc, lịch báo cáo, mẫu báo cáo của mảng thay đổi được bằng cấu hình; có kiểm tra hợp lệ trước khi áp dụng, quay lui được. | I, Thay đổi thực hiện bằng cấu hình; Danh mục chức năng cấu hình |
| YC-MCT3-036 | Phiên bản quy trình | Mỗi phiên bản quy trình, quy tắc gắn văn bản căn cứ và ngày hiệu lực; hồ sơ lưu phiên bản đã áp dụng. | II.1.1 điểm 10 |
| YC-MCT3-037 | Nơi lưu dữ liệu | Toàn bộ dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định. | IV, Nơi lưu trữ dữ liệu |
| YC-MCT3-038 | Nền tảng | Chrome, Edge hai phiên bản chính gần nhất; Safari, Firefox phiên bản chính mới nhất tại ngày ký Hợp đồng. | IV, Nền tảng hỗ trợ |
| YC-MCT3-039 | Dễ dùng | Giao diện tiếng Việt; nút của bước chỉ hiện khi người dùng được làm; khi bị chặn, hiện lý do bằng lời nghiệp vụ; màn sửa mở sẵn giá trị cũ. | II.1.1 điểm 11.d |
| YC-MCT3-040 | Mất kết nối | Đơn vị mất kết nối với trung tâm vẫn làm việc theo phương án được duyệt tại BG1.4, BG1.10; dữ liệu đồng bộ lại khi có kết nối. | IV, Mô hình triển khai |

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
| YC-MCT3-001 | Chức năng chung | Quản lý hồ sơ, dữ liệu nghiệp vụ: Thêm, sửa, tra cứu, lọc hồ sơ của mảng theo đơn vị, cấp, chặng, thời gian. Màn sửa mở sẵn giá trị đang có. Dữ liệu đã có trên hệ thống không bắt nhập lại ở bước, cấp… | Mọi quy trình mục 3.3 | II.1.2, mảng 3, chức năng chung |
| YC-MCT3-002 | Chức năng chung | Lập kế hoạch và theo dõi thực hiện: Lập kế hoạch của mảng, giao chỉ tiêu xuống cấp dưới, theo dõi số thực hiện so với chỉ tiêu theo kỳ. | Kế hoạch, văn kiện; Giao chỉ tiêu (DQTV-SRS-MCT2) | II.1.2, mảng 3, chức năng chung |
| YC-MCT3-003 | Chức năng chung | Quy trình xử lý và phê duyệt: Mỗi hồ sơ đi theo bảng bước mục 3.3: đúng vai, đúng đơn vị, đúng chặng; trình, duyệt, trả lại, từ chối, chuyển tiếp, ký; ghi nhận văn bản ký ngoài hệ thống. Bước, người… | Mọi quy trình mục 3.3 | II.1.2, mảng 3, chức năng chung |
| YC-MCT3-004 | Chức năng chung | Báo cáo theo mẫu quy định: Báo cáo của mảng lập qua quy trình Báo cáo định kỳ, Báo cáo đột xuất dùng chung (SRS-MCT1). Văn bản báo cáo do cán bộ soạn, tải lên PDF để trình ký, phát hành; bản đã ký tải về được. Mảng chưa có bảng chỉ tiêu tự tính. | Mục 5, mục 6 | II.1.2, mảng 3, chức năng chung |
| YC-MCT3-005 | Chức năng chung | Thống kê, bảng điều khiển của mảng: Bảng điều khiển riêng của mảng theo các chỉ tiêu tại mục 6.1; lọc theo đơn vị, cấp, kỳ. | Mục 6 | II.1.2, mảng 3, chức năng chung |
| YC-MCT3-006 | Chức năng riêng | Đối tượng bồi dưỡng kiến thức quốc phòng và an ninh | QT-MCT3-01, QT-MCT3-02, QT-MCT3-03 | II.1.2, mảng 3, chức năng riêng |
| YC-MCT3-007 | Chức năng riêng | Kế hoạch, lớp bồi dưỡng | QT-MCT3-01, QT-MCT3-02, QT-MCT3-03 | II.1.2, mảng 3, chức năng riêng |
| YC-MCT3-008 | Chức năng riêng | Học viên, giảng viên, báo cáo viên. Quản lý danh sách giảng viên, báo cáo viên (họ tên, đơn vị, chức danh, chuyên đề đảm nhiệm); phân công vào khoá bồi dưỡng; tra cứu lịch sử giảng dạy. | QT-MCT3-01, QT-MCT3-02, QT-MCT3-03 | II.1.2, mảng 3, chức năng riêng |
| YC-MCT3-009 | Chức năng riêng | Kết quả học tập, cấp và quản lý chứng chỉ | QT-MCT3-01, QT-MCT3-02, QT-MCT3-03 | II.1.2, mảng 3, chức năng riêng |
| YC-MCT3-010 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Bồi dưỡng kiến thức quốc phòng và an ninh cho cán bộ (đối tượng 1 đến 4)" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT3-01). | QT-MCT3-01 | II.1.2, mảng 3, chức năng riêng: đối tượng bồi dưỡng; kế hoạch, lớp bồi dưỡng; học viên, giảng viên, báo cáo viên; kết quả học tập, cấp và quản lý chứng chỉ; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT3-011 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Đợt học liên kết tại trung tâm GDQP&AN" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT3-02). | QT-MCT3-02 | II.1.2, mảng 3, chức năng riêng: đối tượng bồi dưỡng; kế hoạch, lớp bồi dưỡng; học viên, giảng viên, báo cáo viên; kết quả học tập, cấp và quản lý chứng chỉ; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT3-012 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Danh sách liên kết giáo dục quốc phòng và an ninh" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT3-03). | QT-MCT3-03 | II.1.2, mảng 3, chức năng riêng: đối tượng bồi dưỡng; kế hoạch, lớp bồi dưỡng; học viên, giảng viên, báo cáo viên; kết quả học tập, cấp và quản lý chứng chỉ; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT3-013 | Quy trình nghiệp vụ | Hệ thống hỗ trợ quy trình "Tuyên truyền, phổ biến kiến thức quốc phòng và an ninh" đúng bảng bước, điều kiện chuyển chặng và dữ liệu bắt buộc tại mục 3.3 (QT-MCT3-04). | QT-MCT3-04 | II.1.2, mảng 3, chức năng riêng: phổ biến kiến thức quốc phòng và an ninh; chức năng chung: quy trình xử lý và phê duyệt |
| YC-MCT3-014 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-01: Kế hoạch bồi dưỡng kiến thức QP&AN năm (chỉ tiêu theo đối tượng, thời gian, địa điểm). Kỳ: Năm. Hội đồng GDQP&AN các cấp. | QT-MCT3-01 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-015 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-02: Danh sách người thuộc diện bồi dưỡng theo nhóm đối tượng. Kỳ: Năm; khi thay đổi. Cơ quan quản lý cán bộ → Hội đồng GDQP&AN. | QT-MCT3-01 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-016 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-03: Quyết định triệu tập, danh sách học viên khoá bồi dưỡng. Kỳ: Theo khoá. Cấp triệu tập → cơ quan có người học. | QT-MCT3-01 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-017 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-04: Kết quả học tập khoá bồi dưỡng; danh sách hoàn thành, không hoàn thành. Kỳ: Theo khoá. Cơ sở bồi dưỡng → Hội đồng GDQP&AN. | QT-MCT3-01 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-018 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-05: Sổ cấp giấy chứng nhận bồi dưỡng kiến thức QP&AN; danh sách cấp lại, cấp bản sao, chỉnh sửa, thu hồi. Kỳ: Khi phát sinh; tổng hợp năm. Cơ sở bồi dưỡng. | QT-MCT3-01 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-019 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-06: Báo cáo kết quả bồi dưỡng kiến thức QP&AN năm theo đối tượng. Kỳ: Năm. Hội đồng GDQP&AN cấp dưới → cấp trên. | QT-MCT3-01, Báo cáo định kỳ (MCT1) | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-020 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-07: Danh sách đơn vị chủ quản và đơn vị liên kết GDQP&AN. Kỳ: Theo đợt điều chỉnh. Cục → các trung tâm, trường. | QT-MCT3-03 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-021 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-08: Báo cáo đợt học liên kết: kết quả học tập, chứng chỉ, bàn giao kết quả cho trường. Kỳ: Theo đợt học. Trung tâm GDQP&AN → trường; báo Cục. | QT-MCT3-02 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-022 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-09: Báo cáo kết quả tuyên truyền, phổ biến kiến thức QP&AN. Kỳ: Năm; theo đợt. Các cấp. | QT-MCT3-04 | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-023 | Mẫu báo cáo | Lập, xuất mẫu BC-MCT3-10: Báo cáo sơ kết, tổng kết công tác GDQP&AN. Kỳ: 6 tháng, năm. Hội đồng GDQP&AN cấp dưới → cấp trên. | Báo cáo định kỳ (MCT1) | II.1.2 (báo cáo theo mẫu quy định); VIII dòng BG1.2 (danh sách mẫu báo cáo) |
| YC-MCT3-024 | Thống kê, bảng điều khiển | Bảng điều khiển riêng của mảng GDQP&AN hiển thị các chỉ tiêu mục 6.1; số liệu theo phạm vi đơn vị của người xem; lọc theo đơn vị, cấp, kỳ; bấm vào con số mở danh sách hồ sơ tương ứng. | Mọi quy trình của mảng | II.1.2 (thống kê, bảng điều khiển của mảng); II.1.1 điểm 7 |
| YC-MCT3-025 | Thống kê, bảng điều khiển | Thống kê nhiều điều kiện trên hồ sơ của mảng: đếm, cộng theo đơn vị, cấp, chặng, kỳ, loại; so sánh giữa các kỳ. | Mọi quy trình của mảng | II.1.2 (thống kê); IV (tra cứu nhiều điều kiện ≤ 10 giây P95) |
| YC-MCT3-026 | Xuất dữ liệu | Excel: kết quả lớp liên kết đào tạo xuất ra Excel để gửi trường (mẫu do trường quy định); các danh sách khác của mảng chưa xuất Excel. | Mọi quy trình của mảng | II.1.2 |
| YC-MCT3-027 | Xuất dữ liệu | PDF: văn bản đi đã ký (gồm văn bản báo cáo) lưu dạng PDF, tải về được; hệ thống không tự dựng bản in PDF theo mẫu. | Mọi quy trình của mảng | II.1.2 |
| YC-MCT3-028 | Xuất dữ liệu | Nhập hàng loạt dữ liệu của mảng từ tệp Excel theo mẫu; kiểm tra, báo lỗi từng dòng trước khi ghi; cảnh báo hồ sơ trùng. | Hồ sơ người, đơn vị, trang bị, đối tượng bồi dưỡng | II.1.1 điểm 11.a |
| YC-MCT3-029 | Phi chức năng | Hiệu năng: Thao tác thông thường trên Web và API của mảng tối đa 3 giây ở P95; tra cứu nhiều điều kiện, báo cáo tổng hợp, xuất tệp tối đa 10 giây ở P95. | Toàn mảng | IV, Thời gian phản hồi |
| YC-MCT3-030 | Phi chức năng | Tải: Đáp ứng 3.000 tài khoản nội bộ, 300 người dùng đồng thời trên toàn hệ thống, đo trên hạ tầng theo BG1.10. | Toàn mảng | IV, Số người dùng nội bộ; Điều kiện đo hiệu năng |
| YC-MCT3-031 | Phi chức năng | Sẵn sàng: 99% theo tháng cho phần mềm do Bên B phát triển. | Toàn mảng | IV, Mức sẵn sàng |
| YC-MCT3-032 | Phi chức năng | Sao lưu, khôi phục: RPO không quá 24 giờ; RTO không quá 04 giờ. | Toàn mảng | IV, Sao lưu và khôi phục |
| YC-MCT3-033 | Phi chức năng | Bảo mật, phân quyền: Phân quyền theo vai, đơn vị, cấp; dữ liệu theo phạm vi đơn vị; đáp ứng TCVN 14423:2026 theo cấp độ được duyệt; kiểm tra theo OWASP ASVS Mức 2. Hồ sơ mật được quản lý trên hệ… | Toàn mảng | IV, Bảo mật; II.1.1 điểm 2 |
| YC-MCT3-034 | Phi chức năng | Nhật ký: Ghi mọi thao tác thêm, sửa, chuyển chặng, xoá và mọi lần xem dữ liệu nhạy cảm của mảng. | Toàn mảng | II.1.1 điểm 12 |
| YC-MCT3-035 | Phi chức năng | Cấu hình không sửa mã: Bước, người xử lý, điều kiện chuyển chặng, thời hạn nhắc việc, lịch báo cáo, mẫu báo cáo của mảng thay đổi được bằng cấu hình; có kiểm tra hợp lệ trước khi áp dụng, quay lui… | Toàn mảng | I, Thay đổi thực hiện bằng cấu hình; Danh mục chức năng cấu hình |
| YC-MCT3-036 | Phi chức năng | Phiên bản quy trình: Mỗi phiên bản quy trình, quy tắc gắn văn bản căn cứ và ngày hiệu lực; hồ sơ lưu phiên bản đã áp dụng. | Toàn mảng | II.1.1 điểm 10 |
| YC-MCT3-037 | Phi chức năng | Nơi lưu dữ liệu: Toàn bộ dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định. | Toàn mảng | IV, Nơi lưu trữ dữ liệu |
| YC-MCT3-038 | Phi chức năng | Nền tảng: Chrome, Edge hai phiên bản chính gần nhất; Safari, Firefox phiên bản chính mới nhất tại ngày ký Hợp đồng. | Toàn mảng | IV, Nền tảng hỗ trợ |
| YC-MCT3-039 | Phi chức năng | Dễ dùng: Giao diện tiếng Việt; nút của bước chỉ hiện khi người dùng được làm; khi bị chặn, hiện lý do bằng lời nghiệp vụ; màn sửa mở sẵn giá trị cũ. | Toàn mảng | II.1.1 điểm 11.d |
| YC-MCT3-040 | Phi chức năng | Mất kết nối: Đơn vị mất kết nối với trung tâm vẫn làm việc theo phương án được duyệt tại BG1.4, BG1.10; dữ liệu đồng bộ lại khi có kết nối. | Toàn mảng | IV, Mô hình triển khai |

