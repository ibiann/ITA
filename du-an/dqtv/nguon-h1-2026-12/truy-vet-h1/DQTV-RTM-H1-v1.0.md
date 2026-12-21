# MA TRẬN TRUY VẾT XUYÊN SUỐT — HẠNG MỤC 1

**Hệ thống phần mềm quản lý Dân quân tự vệ (DQTV) — Hạng mục 1**

| | |
|---|---|
| **Mã tài liệu** | DQTV-RTM-CHUNG-v1.0 (phạm vi Hạng mục 1) |
| **Hạng mục bàn giao** | BG1.18 — Ma trận truy vết xuyên suốt (Phụ lục 01 mục VIII) |
| **Dự án** | Hệ thống Dân quân tự vệ — Hợp đồng số 01/2026/HĐKT/LANCS-DQA |
| **Tệp kèm** | `DQTV-RTM-H1-v1.0.xlsx` — bảng đầy đủ (mọi dòng yêu cầu, mọi ca kiểm thử) |
| **Phiên bản** | 1.0 |
| **Ngày ban hành** | 10/12/2026 |
| **Người lập** | |
| **Người kiểm tra** | |
| **Người phê duyệt** | |

## Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi | Người thực hiện |
|---|---|---|---|
| 0.9 | 09/12/2026 | Bản nháp nội bộ | |
| 1.0 | 10/12/2026 | Đổi mã tài liệu theo Phụ lục 01 (DQTV-RTM-CHUNG, trước ghi nhầm BG1.6); giữ nguyên số liệu; bổ sung trang đầu, mục lục, mục 7 (đối chiếu Phụ lục 01, kế hoạch bổ sung) — gửi Bên A | |

## Mục lục

1\. Mục đích và phạm vi\
2\. Chuỗi truy vết và nguồn\
3\. Cách đọc tệp XLSX\
4\. Bảng tổng hợp\
5\. Yêu cầu chưa có ca kiểm thử\
6\. Ca kiểm thử có bước không có trong đặc tả\
7\. Đối chiếu nội dung tối thiểu theo Phụ lục 01 và kế hoạch bổ sung

---

## 1. Mục đích và phạm vi

Tài liệu chứng minh mỗi yêu cầu chức năng của Hạng mục 1 (Phụ lục 01 mục II.1.1 Phân hệ dùng chung, II.1.2 Phân hệ 03 mảng công tác, II.1.3 Ứng dụng di động) được truy tới: yêu cầu trong tài liệu đặc tả → chức năng trong mã nguồn → ca kiểm thử → kết quả. Phạm vi là yêu cầu **chức năng**; yêu cầu phi chức năng (mục IV) và kiểm thử bảo mật được báo cáo ở BG1.16, BG1.17 (DQTV-TR-H1).

Các quy trình quản trị AI (danh sách chủ đề cấm, công tắc bật/tắt tính năng AI) thuộc Hạng mục 2 nên không tính trong ma trận này; trợ lý AI hỏi đáp trên ứng dụng di động (mục II.1.3) được tính vì Phụ lục ghi là chức năng của ứng dụng di động.

## 2. Chuỗi truy vết và nguồn

| Mắt xích | Nguồn | Định danh dùng trong ma trận |
|---|---|---|
| Yêu cầu hợp đồng | Phụ lục 01, mục II.1.1 (9 gạch đầu dòng), II.1.2 (3 mảng × 5 nhóm chức năng), II.1.3 (7 gạch đầu dòng) | `PL-II.1.1-01`…, `PL-II.1.2-<mảng>-<a…e>`, `PL-II.1.3-01`…; một số gạch đầu dòng gồm hai ý được tách thành hai mã (hậu tố `.2`) |
| Yêu cầu trong đặc tả | Bộ tài liệu quy trình (`quy-trinh/tai-lieu/<quy trình>.md`), mục 7 "Bảng bước": mỗi bước là một yêu cầu chức năng có tác nhân, chặng trước – sau, điều kiện và dữ liệu ghi lại | `<quy trình>/B<số dòng>`, ví dụ `qt-5/B01` = tài liệu quy trình qt-5, mục 7, dòng 1 "Lập báo cáo định kỳ" |
| Ca sử dụng (thiết kế) | Mã ca sử dụng `E<thực thể> UC-<số>` khai ở từng bước trong khai báo quy trình của mã nguồn, đối chiếu tài liệu thiết kế `thiet-ke/entities/E*.md` | Cột "Ca sử dụng (thiết kế)"; để trống khi bước không khai mã ca sử dụng |
| Chức năng trong mã | `core/processes/<quy trình>/workflow/<hồ sơ>.yaml`, bước (`action`) cùng mã với bước trong đặc tả | `core/processes/…/workflow/….yaml · <mã bước>` |
| Ca kiểm thử | Bộ ca kiểm thử `test-cases/<quy trình>.html` (mỗi tệp một quy trình); cùng các ca đó xuất ra XLSX theo phân hệ ở BG1.14 (DQTV-TC-H1), cột "mã gốc" trùng mã định danh ca dùng ở đây | Số thứ tự `TC-nn` trong tệp và mã định danh ca (`<quy trình>/<loại>/step:<mã bước>…`) |
| Kết quả | Kết quả kiểm thử tự động: với mỗi ca lấy lần chạy gần nhất, ngày 28/10/2026 – 08/12/2026 | Đạt / Không đạt / Chưa chạy, kèm ngày chạy |

Ca kiểm thử truy về bước theo mã bước trong mã định danh ca. Ca kiểm bảng quyết định (quy tắc nghiệp vụ) truy về bước nơi bảng được xét (mục 8 của tài liệu quy trình); ca kiểm hạn xử lý truy về bước đặt hạn.

## 3. Cách đọc tệp XLSX

| Trang | Nội dung |
|---|---|
| Trang đầu | Mã tài liệu, phiên bản, lịch sử thay đổi, nguồn |
| Tổng hợp | Các chỉ số ở mục 4 dưới đây, tách theo mục Phụ lục, theo mảng và theo từng quy trình |
| Phụ lục → Yêu cầu | Mỗi dòng một mục Phụ lục 01: quy trình truy tới, số yêu cầu, số có ca, số đạt, tình trạng phủ |
| Ma trận truy vết | Mỗi dòng một yêu cầu: mục Phụ lục, mảng, vị trí trong đặc tả, ca sử dụng, chức năng trong mã, tệp ca, các mã ca (`TC-01…TC-14` là dải liên tiếp), số ca đạt / không đạt / chưa chạy, kết quả, ngày chạy |
| Yêu cầu chưa có ca | Các yêu cầu chưa có ca kiểm thử, kèm lý do |
| Ca kiểm thử | Mỗi dòng một ca: tệp, mã ca, loại kiểm, mã yêu cầu truy về, kết quả, lý do chưa chạy, ngày chạy |

**Quy ước kết quả của một ca:** *Đạt* — ứng dụng làm đúng đặc tả; *Không đạt* — ứng dụng làm khác đặc tả; *Chưa chạy* — ca chưa có kết quả (chưa dựng được tình huống, bước dựng bị từ chối, đặc tả còn điểm chưa chốt…; lý do ghi ở trang "Ca kiểm thử").

**Quy ước kết quả của một yêu cầu:** *Đạt* — có ít nhất một ca đạt và không ca nào không đạt; *Không đạt* — có ít nhất một ca không đạt; *Chưa chạy* — có ca nhưng chưa ca nào có kết quả; *Chưa có ca* — chưa có ca kiểm thử. Cột "Đạt mọi ca" = Có khi mọi ca của yêu cầu đều đạt.

**Tỉ lệ phủ** = số yêu cầu có ít nhất một ca kiểm thử ÷ tổng số yêu cầu. Mọi chỉ số đếm tự động từ các tệp nguồn ở mục 2, không ước lượng.

## 4. Bảng tổng hợp

### 4.1 Chỉ số chính

| Chỉ số | Giá trị |
|---|---|
| Tổng số yêu cầu chức năng (dòng ma trận) | 1363 |
|   trong đó: bước nghiệp vụ trong tài liệu đặc tả quy trình | 1349 |
|   trong đó: mục Phụ lục 01 chưa có mã yêu cầu trong đặc tả | 14 |
| Số yêu cầu có ca kiểm thử | 1297 |
| Tỉ lệ phủ (yêu cầu có ca ÷ tổng yêu cầu) | 95.2% |
| Số yêu cầu Đạt (có ca đạt, không ca nào không đạt) | 943 |
| Tỉ lệ đạt trên yêu cầu có ca | 72.7% |
| Tỉ lệ đạt trên tổng yêu cầu | 69.2% |
| Số yêu cầu Không đạt (có ít nhất một ca không đạt) | 242 |
| Số yêu cầu Chưa chạy (có ca nhưng chưa ca nào chạy được) | 112 |
| Số yêu cầu Chưa có ca | 66 |
| Số yêu cầu đạt ở mọi ca | 257 |
| Tổng số ca kiểm thử (Hạng mục 1) | 32636 |
|   ca truy được về yêu cầu | 32481 |
|   ca có bước không có trong đặc tả | 155 |
| Ca đạt / không đạt / chưa chạy (mọi ca) | 20745 / 519 / 11372 |
| Tỉ lệ ca đạt trên ca đã chạy (đạt ÷ (đạt + không đạt)) | 97.6% |
| Tỉ lệ ca đạt trên tổng số ca | 63.6% |
| Ngày kết quả kiểm thử tự động | 28/10/2026 – 08/12/2026 |

### 4.2 Theo mục Phụ lục 01

Một yêu cầu có thể thuộc nhiều mục Phụ lục (ví dụ bước của quy trình kế hoạch thuộc cả ba mảng), nên tổng các dòng mảng lớn hơn tổng toàn bộ.

| Nhóm | Số yêu cầu | Có ca | Tỉ lệ phủ | Đạt | Không đạt | Chưa chạy | Chưa có ca |
|---|---|---|---|---|---|---|---|
| Mục II.1.1 | 334 | 295 | 88.3% | 204 | 65 | 26 | 39 |
|   mục II.1.1: số mục Phụ lục / có ca / chưa có ca | 11 | 6 | 54.5% |  |  |  | 5 |
| Mục II.1.2 | 1336 | 1296 | 97.0% | 943 | 242 | 111 | 40 |
|   mục II.1.2: số mục Phụ lục / có ca / chưa có ca | 16 | 12 | 75.0% |  |  |  | 4 |
| Mục II.1.3 | 36 | 31 | 86.1% | 13 | 15 | 3 | 5 |
|   mục II.1.3: số mục Phụ lục / có ca / chưa có ca | 7 | 2 | 28.6% |  |  |  | 5 |
| Toàn bộ Hạng mục 1 | 1363 | 1297 | 95.2% | 943 | 242 | 112 | 66 |

### 4.3 Theo mảng công tác

| Nhóm | Số yêu cầu | Có ca | Tỉ lệ phủ | Đạt | Không đạt | Chưa chạy | Chưa có ca |
|---|---|---|---|---|---|---|---|
| DQTV | 1045 | 1010 | 96.7% | 729 | 187 | 94 | 35 |
| CTQP | 1112 | 1076 | 96.8% | 767 | 216 | 93 | 36 |
| GDQP&AN | 743 | 713 | 96.0% | 518 | 137 | 58 | 30 |
| Dùng chung | 27 | 1 | 3.7% | 0 | 0 | 1 | 26 |

### 4.4 Theo từng mục Phụ lục 01

| Mã mục | Nội dung | Số yêu cầu | Có ca | Đạt | Tình trạng phủ |
|---|---|---|---|---|---|
| PL-II.1.1-01 | Quản lý tài khoản, đăng nhập một lần (SSO) cho toàn hệ thống, xác thực hai lớp | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.1-02 | Phân quyền theo vai trò, theo đơn vị và theo cấp quản lý | 1061 | 1061 | — | Có ca |
| PL-II.1.1-03 | Quản lý cơ cấu tổ chức, đơn vị và cán bộ theo các cấp | 198 | 177 | 122 | Có ca một phần |
| PL-II.1.1-04 | Danh mục dùng chung: đơn vị hành chính, đơn vị tổ chức, danh mục nghiệp vụ | 11 | 2 | 2 | Có ca một phần |
| PL-II.1.1-05 | Quy trình phê duyệt nhiều cấp dùng chung cho các mảng công tác | 67 | 52 | 32 | Có ca một phần |
| PL-II.1.1-06 | Quản lý văn bản, tệp đính kèm | 65 | 63 | 43 | Có ca một phần |
| PL-II.1.1-06.2 | Thông báo trên hệ thống và qua email (phần thông báo của mục II.1.1 gạch 6) | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.1-07 | Báo cáo, thống kê tổng hợp | 22 | 22 | 17 | Có ca cho mọi yêu cầu |
| PL-II.1.1-07.2 | Bảng điều khiển (dashboard) cho lãnh đạo | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.1-08 | Nhật ký hệ thống (audit log) ghi lại mọi thao tác thêm, sửa, xóa dữ liệu và mọi lần xem dữ liệu nhạy cảm | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.1-09 | Cấu hình hệ thống; cổng giao tiếp API (API gateway) kết nối ứng dụng di động, nền tảng dữ liệu và hệ thống AI | 3 | 0 | 0 | Chưa có ca |
| PL-II.1.2-DQTV-a | Mảng DQTV: Quản lý hồ sơ, dữ liệu nghiệp vụ | 190 | 182 | 162 | Có ca một phần |
| PL-II.1.2-DQTV-b | Mảng DQTV: Lập kế hoạch và theo dõi thực hiện | 277 | 271 | 181 | Có ca một phần |
| PL-II.1.2-DQTV-c | Mảng DQTV: Quy trình xử lý và phê duyệt | 555 | 535 | 369 | Có ca một phần |
| PL-II.1.2-DQTV-d | Mảng DQTV: Báo cáo theo mẫu quy định, xuất Excel và PDF | 22 | 22 | 17 | Có ca cho mọi yêu cầu |
| PL-II.1.2-DQTV-e | Mảng DQTV: Thống kê, bảng điều khiển của mảng | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.2-CTQP-a | Mảng CTQP: Quản lý hồ sơ, dữ liệu nghiệp vụ | 236 | 226 | 185 | Có ca một phần |
| PL-II.1.2-CTQP-b | Mảng CTQP: Lập kế hoạch và theo dõi thực hiện | 277 | 271 | 181 | Có ca một phần |
| PL-II.1.2-CTQP-c | Mảng CTQP: Quy trình xử lý và phê duyệt | 576 | 557 | 384 | Có ca một phần |
| PL-II.1.2-CTQP-d | Mảng CTQP: Báo cáo theo mẫu quy định, xuất Excel và PDF | 22 | 22 | 17 | Có ca cho mọi yêu cầu |
| PL-II.1.2-CTQP-e | Mảng CTQP: Thống kê, bảng điều khiển của mảng | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.2-GDQPAN-a | Mảng GDQP&AN: Quản lý hồ sơ, dữ liệu nghiệp vụ | 113 | 105 | 93 | Có ca một phần |
| PL-II.1.2-GDQPAN-b | Mảng GDQP&AN: Lập kế hoạch và theo dõi thực hiện | 223 | 220 | 151 | Có ca một phần |
| PL-II.1.2-GDQPAN-c | Mảng GDQP&AN: Quy trình xử lý và phê duyệt | 384 | 366 | 257 | Có ca một phần |
| PL-II.1.2-GDQPAN-d | Mảng GDQP&AN: Báo cáo theo mẫu quy định, xuất Excel và PDF | 22 | 22 | 17 | Có ca cho mọi yêu cầu |
| PL-II.1.2-GDQPAN-e | Mảng GDQP&AN: Thống kê, bảng điều khiển của mảng | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.2-XUAT | Cả ba mảng: xuất báo cáo theo mẫu ra Excel và PDF (phần xuất tệp của nhóm chức năng d) | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.3-01 | Ứng dụng di động: đăng ký, đăng nhập và xác thực người dùng | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.3-02 | Ứng dụng di động: tra cứu thông tin, tin tức, thông báo; nhận thông báo đẩy | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.3-03 | Ứng dụng di động: gửi thông tin, phản ánh, kiến nghị; theo dõi kết quả xử lý; phản ánh chuyển vào phân hệ nghiệp vụ | 30 | 30 | 13 | Có ca cho mọi yêu cầu |
| PL-II.1.3-04 | Ứng dụng di động: trợ lý AI hỏi đáp, tích hợp từ Hạng mục 2 | 1 | 1 | 0 | Có ca cho mọi yêu cầu |
| PL-II.1.3-05 | Ứng dụng di động: quản lý nội dung ứng dụng từ phía Phần mềm nội bộ | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.3-06 | Ứng dụng di động: đáp ứng số người dùng theo mục IV; bảo vệ dữ liệu cá nhân theo Điều 10 Hợp đồng | 1 | 0 | 0 | Chưa có ca |
| PL-II.1.3-07 | Ứng dụng di động: chính sách quyền riêng tư; lấy, ghi nhận, rút lại sự đồng ý; yêu cầu truy cập, chỉnh sửa, xóa dữ liệu cá nhân | 1 | 0 | 0 | Chưa có ca |

Mục `PL-II.1.1-02` (phân quyền theo vai trò, đơn vị, cấp) không ứng với một quy trình riêng: mọi quy trình đều có ca loại "Phân quyền theo vai" và ca kiểm người làm thuộc đơn vị, cấp; số liệu dòng này đếm các ca ấy.

### 4.5 Theo quy trình

| Quy trình | Số yêu cầu | Có ca | Tỉ lệ phủ | Đạt | Không đạt | Chưa chạy | Chưa có ca | Số ca | Ca đạt | Ca không đạt | Ca chưa chạy | Ngày chạy gần nhất |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| dm.citizen · dm.citizen | 1 | 0 | 0.0% | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |  |
| dm.militia-unit · dm.militia-unit | 2 | 0 | 0.0% | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |  |
| dm.mobilization-product · dm.mobilization-product · dm.mobilization-product | 2 | 0 | 0.0% | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |  |
| dm.org-unit · dm.org-unit | 1 | 0 | 0.0% | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |  |
| dm.unit-staff · dm.unit-staff · dm.unit-staff | 3 | 0 | 0.0% | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 |  |
| ngoai63.cadre-qualification · ngoai63.cadre-qualification · Trình độ đào tạo, bồi dưỡng | 7 | 7 | 100.0% | 7 | 0 | 0 | 0 | 114 | 108 | 0 | 6 | 20/11/2026 |
| ngoai63.curriculum-dossier · ngoai63.curriculum-dossier · Hồ sơ chương trình, giáo trình, tài liệu  | 6 | 0 | 0.0% | 0 | 0 | 0 | 6 | 0 | 0 | 0 | 0 |  |
| ngoai63.stationed-force · ngoai63.stationed-force · Lực lượng đóng trên địa bàn | 8 | 8 | 100.0% | 2 | 5 | 1 | 0 | 163 | 123 | 7 | 33 | 16/11/2026 |
| ngoai63.system-onboarding · ngoai63.system-onboarding · Đợt khởi tạo hiện trạng | 3 | 0 | 0.0% | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 |  |
| ngoai63.training-programme · ngoai63.training-programme | 2 | 2 | 100.0% | 2 | 0 | 0 | 0 | 23 | 23 | 0 | 0 | 17/11/2026 |
| ngoai63.wage-rate · ngoai63.wage-rate · Danh mục, tham số | 5 | 0 | 0.0% | 0 | 0 | 0 | 5 | 0 | 0 | 0 | 0 |  |
| qt-1.incoming-document · 1 · Việc luật giao kèm văn bản đến, đi — hồ sơ phụ incoming-document ( | 13 | 13 | 100.0% | 9 | 3 | 1 | 0 | 283 | 226 | 3 | 54 | 25/11/2026 |
| qt-1 · 1 · Việc luật giao kèm văn bản đến, đi (tầng 1) | 19 | 19 | 100.0% | 12 | 5 | 2 | 0 | 830 | 429 | 9 | 392 | 25/11/2026 |
| qt-1.outgoing-document · 1 · Việc luật giao kèm văn bản đến, đi — hồ sơ phụ outgoing-document ( | 22 | 21 | 95.5% | 12 | 8 | 1 | 1 | 485 | 284 | 37 | 164 | 25/11/2026 |
| qt-10 · 10 · Xử lý vi phạm hành chính (tầng 2) | 30 | 29 | 96.7% | 17 | 3 | 9 | 1 | 1155 | 472 | 5 | 678 | 19/11/2026 |
| qt-11 · 11 · Tuyên truyền, phổ biến (tầng 1) | 3 | 3 | 100.0% | 3 | 0 | 0 | 0 | 36 | 36 | 0 | 0 | 16/11/2026 |
| qt-12a · 12a · Chi trả theo đợt (tầng 1) | 4 | 4 | 100.0% | 4 | 0 | 0 | 0 | 66 | 66 | 0 | 0 | 24/11/2026 |
| qt-12a.payment-voucher · 12a · Chi trả theo đợt — hồ sơ phụ payment-voucher (tầng 1) | 4 | 4 | 100.0% | 2 | 2 | 0 | 0 | 84 | 57 | 2 | 25 | 16/11/2026 |
| qt-12b.closure · 12b · Giải quyết chế độ theo hồ sơ từng người — hồ sơ phụ closure: đề  | 4 | 4 | 100.0% | 4 | 0 | 0 | 0 | 54 | 51 | 0 | 3 | 16/11/2026 |
| qt-12b.compensation · 12b · Giải quyết chế độ theo hồ sơ từng người — hồ sơ phụ compensation | 7 | 7 | 100.0% | 4 | 2 | 1 | 0 | 120 | 59 | 2 | 59 | 19/11/2026 |
| qt-12b · 12b · Giải quyết chế độ theo hồ sơ từng người (tầng 2) | 31 | 31 | 100.0% | 29 | 0 | 2 | 0 | 1187 | 896 | 0 | 291 | 24/11/2026 |
| qt-13a · 13a · Điều động lực lượng khi bình thường (tầng 2) | 24 | 24 | 100.0% | 17 | 7 | 0 | 0 | 585 | 447 | 12 | 126 | 24/11/2026 |
| qt-13b · 13b · Điều động trong tình trạng đặc biệt (tầng 2) | 14 | 14 | 100.0% | 9 | 5 | 0 | 0 | 152 | 104 | 8 | 40 | 13/11/2026 |
| qt-14 · 14 · Đợt tập trung: huấn luyện, diễn tập, tập huấn, hội thi (tầng 1) | 31 | 31 | 100.0% | 19 | 7 | 5 | 0 | 802 | 349 | 17 | 436 | 17/11/2026 |
| qt-14.training-nomination · 14 · Đợt tập trung: huấn luyện, diễn tập, tập huấn, hội thi — hồ sơ ph | 3 | 3 | 100.0% | 3 | 0 | 0 | 0 | 29 | 29 | 0 | 0 | 16/11/2026 |
| qt-15.count-line · 15 · Kiểm kê — hồ sơ phụ count-line: dòng kiểm (tầng 1) | 3 | 3 | 100.0% | 2 | 1 | 0 | 0 | 98 | 72 | 1 | 25 | 21/11/2026 |
| qt-15 · 15 · Kiểm kê (tầng 1) | 6 | 6 | 100.0% | 4 | 0 | 2 | 0 | 59 | 25 | 0 | 34 | 20/11/2026 |
| qt-16.enlistment · 16 · Sổ đăng ký người theo diện — hồ sơ phụ enlistment (tầng 1) | 17 | 17 | 100.0% | 13 | 1 | 3 | 0 | 256 | 170 | 1 | 85 | 16/11/2026 |
| qt-16.gdqp-category · qt-16.gdqp-category · Nhóm đối tượng bồi dưỡng của người | 2 | 2 | 100.0% | 2 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 17/11/2026 |
| qt-16.gdqp-certificate · qt-16.gdqp-certificate · Giấy chứng nhận hoàn thành bồi dưỡng kiến thứ | 6 | 6 | 100.0% | 5 | 0 | 1 | 0 | 84 | 61 | 0 | 23 | 17/11/2026 |
| qt-16 · 16 · Sổ đăng ký người theo diện (tầng 1) | 23 | 23 | 100.0% | 20 | 3 | 0 | 0 | 602 | 500 | 4 | 98 | 19/11/2026 |
| qt-16.military-registration · qt-16.military-registration · Đăng ký nghĩa vụ quân sự | 7 | 7 | 100.0% | 6 | 1 | 0 | 0 | 141 | 131 | 1 | 9 | 20/11/2026 |
| qt-16.position-held · qt-16.position-held | 9 | 9 | 100.0% | 9 | 0 | 0 | 0 | 135 | 133 | 0 | 2 | 17/11/2026 |
| qt-16.registration-decision · qt-16.registration-decision · qt-16.registration-decision | 3 | 3 | 100.0% | 2 | 1 | 0 | 0 | 122 | 118 | 1 | 3 | 15/11/2026 |
| qt-16.reserve-registration · qt-16.reserve-registration · Đăng ký quân nhân dự bị | 7 | 6 | 85.7% | 1 | 4 | 1 | 1 | 122 | 93 | 21 | 8 | 29/11/2026 |
| qt-16.service-exit-decision · qt-16.service-exit-decision · Dòng quyết định cho thôi, đưa ra khỏi da | 3 | 3 | 100.0% | 3 | 0 | 0 | 0 | 166 | 161 | 0 | 5 | 15/11/2026 |
| qt-16.service-extension-decision · qt-16.service-extension-decision · Dòng quyết định kéo dài | 3 | 3 | 100.0% | 3 | 0 | 0 | 0 | 49 | 47 | 0 | 2 | 15/11/2026 |
| qt-17.conscription-call · 17 · Tuyển quân, giao quân — hồ sơ phụ conscription-call (tầng 3) | 6 | 6 | 100.0% | 5 | 1 | 0 | 0 | 42 | 26 | 1 | 15 | 19/11/2026 |
| qt-17 · 17 · Tuyển quân, giao quân (tầng 3) | 18 | 18 | 100.0% | 17 | 0 | 1 | 0 | 663 | 469 | 0 | 194 | 20/11/2026 |
| qt-18 · 18 · Đào tạo CHT Ban CHQS xã (chuyển tiếp) (tầng 2) | 15 | 15 | 100.0% | 5 | 9 | 1 | 0 | 413 | 332 | 19 | 62 | 17/11/2026 |
| qt-19 · 19 · Tin cảnh báo (tầng 3) | 5 | 5 | 100.0% | 5 | 0 | 0 | 0 | 94 | 94 | 0 | 0 | 16/11/2026 |
| qt-2 · 2 · Kế hoạch lập → thẩm định → phê chuẩn → rà soát (tầng 1) | 40 | 40 | 100.0% | 35 | 1 | 4 | 0 | 1617 | 578 | 1 | 1038 | 20/11/2026 |
| qt-2.submission · 2 · Kế hoạch lập → thẩm định → phê chuẩn → rà soát — hồ sơ phụ submiss | 7 | 7 | 100.0% | 2 | 2 | 3 | 0 | 494 | 374 | 10 | 110 | 11/11/2026 |
| qt-20 · 20 · Vụ việc ứng phó (tầng 3) | 19 | 19 | 100.0% | 15 | 1 | 3 | 0 | 486 | 372 | 2 | 112 | 21/11/2026 |
| qt-20.mobilized-asset · 20 · Vụ việc ứng phó — hồ sơ phụ mobilized-asset: tài sản mượn khi ứng | 7 | 7 | 100.0% | 3 | 3 | 1 | 0 | 166 | 112 | 3 | 51 | 16/11/2026 |
| qt-21 · 21 · Ban bố, bãi bỏ cấp độ PTDS (tầng 3) | 18 | 18 | 100.0% | 9 | 9 | 0 | 0 | 447 | 331 | 33 | 83 | 30/11/2026 |
| qt-22 · 22 · Vụ huy động (tầng 3) | 10 | 10 | 100.0% | 4 | 4 | 2 | 0 | 280 | 193 | 7 | 80 | 17/11/2026 |
| qt-23 · 23 · Công trình, đất quốc phòng (tầng 2) | 34 | 34 | 100.0% | 31 | 1 | 2 | 0 | 801 | 635 | 1 | 165 | 18/11/2026 |
| qt-27 · 27 · Tiếp nhận quân nhân xuất ngũ (tầng 3) | 10 | 10 | 100.0% | 10 | 0 | 0 | 0 | 241 | 179 | 0 | 62 | 19/11/2026 |
| qt-28 · 28 · Tiếp công dân, khiếu nại, tố cáo (tầng 1) | 30 | 30 | 100.0% | 13 | 15 | 2 | 0 | 764 | 307 | 30 | 427 | 08/12/2026 |
| qt-29.appraisal · Khuôn chung · Thẩm định hồ sơ ở một cấp (tỉnh, quân khu, Cục) — dùng c | 14 | 0 | 0.0% | 0 | 0 | 0 | 14 | 0 | 0 | 0 | 0 |  |
| qt-29.board-reorganization · 29 · Thành lập, tổ chức lại tổ chức — hồ sơ phụ board-reorganization ( | 2 | 2 | 100.0% | 2 | 0 | 0 | 0 | 28 | 25 | 0 | 3 | 17/11/2026 |
| qt-29.command-board · 29 · Thành lập, tổ chức lại tổ chức — hồ sơ phụ command-board (tầng 1) | 10 | 10 | 100.0% | 10 | 0 | 0 | 0 | 214 | 207 | 0 | 7 | 16/11/2026 |
| qt-29 · 29 · Thành lập, tổ chức lại tổ chức (tầng 1) | 50 | 50 | 100.0% | 34 | 10 | 6 | 0 | 1220 | 586 | 30 | 604 | 20/11/2026 |
| qt-3.adjustment · 3 · Giao chỉ tiêu hai bậc — hồ sơ phụ adjustment: điều chỉnh, thu hồi  | 17 | 17 | 100.0% | 7 | 6 | 4 | 0 | 512 | 227 | 12 | 273 | 27/11/2026 |
| qt-3.assignment-result · 3 · Giao chỉ tiêu hai bậc — hồ sơ phụ assignment-result (tầng 2) | 9 | 9 | 100.0% | 6 | 2 | 1 | 0 | 307 | 152 | 10 | 145 | 25/11/2026 |
| qt-3 · 3 · Giao chỉ tiêu hai bậc (tầng 2) | 16 | 16 | 100.0% | 11 | 3 | 2 | 0 | 195 | 97 | 3 | 95 | 25/11/2026 |
| qt-3.target-actual · 3 · Giao chỉ tiêu hai bậc — hồ sơ phụ target-actual (tầng 2) | 2 | 2 | 100.0% | 2 | 0 | 0 | 0 | 36 | 36 | 0 | 0 | 24/11/2026 |
| qt-30.allowance-sheet · 30 · Bảng chi trả phụ cấp chức vụ tháng của xã — NVTC lập, CHT duyệt,  | 7 | 7 | 100.0% | 5 | 2 | 0 | 0 | 106 | 93 | 2 | 11 | 16/11/2026 |
| qt-30.commune-command · 30 · Kiện toàn tổ chức, bổ nhiệm chỉ huy — hồ sơ phụ commune-command ( | 8 | 8 | 100.0% | 7 | 1 | 0 | 0 | 202 | 144 | 1 | 57 | 17/11/2026 |
| qt-30 · 30 · Kiện toàn tổ chức, bổ nhiệm chỉ huy (tầng 1) | 67 | 66 | 98.5% | 32 | 28 | 6 | 1 | 2048 | 837 | 68 | 1143 | 30/11/2026 |
| qt-31 · 31 · Giải thể tổ chức (tầng 1) | 25 | 25 | 100.0% | 21 | 1 | 3 | 0 | 469 | 178 | 2 | 289 | 22/11/2026 |
| qt-33 · 33 · Sổ phương tiện chung — PTKT dự bị (L53 Đ.13 sửa bởi L98/2025, tỉn | 10 | 10 | 100.0% | 10 | 0 | 0 | 0 | 126 | 126 | 0 | 0 | 16/11/2026 |
| qt-34 · 34 · Sắp xếp QNDB, PTKT dự bị vào đơn vị DBĐV — bản sắp xếp năm của xã | 12 | 12 | 100.0% | 11 | 1 | 0 | 0 | 271 | 239 | 1 | 31 | 16/11/2026 |
| qt-35 · 35 · Gọi QNDB huấn luyện, xét hoãn (tầng 3) | 13 | 13 | 100.0% | 8 | 4 | 1 | 0 | 428 | 335 | 5 | 88 | 18/11/2026 |
| qt-36 · 36 · Sơ tuyển tuyển sinh quân sự tại xã — mỗi thí sinh một hồ sơ: đăng | 12 | 12 | 100.0% | 6 | 6 | 0 | 0 | 226 | 207 | 7 | 12 | 16/11/2026 |
| qt-38 · 38 · Vụ việc tàu bay không người lái — đối chiếu phép bay, đình chỉ ba | 6 | 6 | 100.0% | 4 | 2 | 0 | 0 | 237 | 234 | 2 | 1 | 19/11/2026 |
| qt-39.capacity-catalogue · 39 · Sổ cơ sở động viên công nghiệp — hồ sơ phụ capacity-catalogue: da | 1 | 0 | 0.0% | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |  |
| qt-39 · 39 · Sổ cơ sở động viên công nghiệp (tầng 3) | 8 | 8 | 100.0% | 7 | 1 | 0 | 0 | 137 | 104 | 2 | 31 | 17/11/2026 |
| qt-39.mobilization-line · 39 · Sổ cơ sở động viên công nghiệp — hồ sơ phụ mobilization-line: dây | 16 | 16 | 100.0% | 11 | 2 | 3 | 0 | 365 | 255 | 3 | 107 | 16/11/2026 |
| qt-4.budget-province · 4 · Ngân sách dự toán → quyết toán — hồ sơ phụ budget-province (tầng 1 | 16 | 16 | 100.0% | 6 | 7 | 3 | 0 | 189 | 122 | 8 | 59 | 11/11/2026 |
| qt-4.funding-request · 4 · Ngân sách dự toán → quyết toán — hồ sơ phụ funding-request (tầng 1 | 13 | 11 | 84.6% | 8 | 2 | 1 | 2 | 200 | 113 | 2 | 85 | 16/11/2026 |
| qt-4 · 4 · Ngân sách dự toán → quyết toán (tầng 1) | 17 | 17 | 100.0% | 13 | 1 | 3 | 0 | 255 | 117 | 2 | 136 | 20/11/2026 |
| qt-40 · 40 · Thực hành động viên công nghiệp — mỗi cơ sở một hồ sơ (thật hoặc  | 15 | 15 | 100.0% | 15 | 0 | 0 | 0 | 258 | 252 | 0 | 6 | 15/11/2026 |
| qt-41 · 41 · Xử lý công trình trong phạm vi bảo vệ CTQP, KQS — mỗi công trình  | 9 | 9 | 100.0% | 7 | 0 | 2 | 0 | 214 | 125 | 0 | 89 | 19/11/2026 |
| qt-5 · 5 · Báo cáo định kỳ (tầng 1) | 13 | 13 | 100.0% | 10 | 1 | 2 | 0 | 123 | 86 | 1 | 36 | 17/11/2026 |
| qt-6 · 6 · Báo cáo đột xuất (tầng 1) | 9 | 9 | 100.0% | 7 | 1 | 1 | 0 | 107 | 71 | 1 | 35 | 22/11/2026 |
| qt-7.campaign-registration · 7 · Phong trào thi đua — hồ sơ phụ campaign-registration (tầng 2) | 3 | 0 | 0.0% | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 0 |  |
| qt-7 · 7 · Phong trào thi đua (tầng 2) | 7 | 7 | 100.0% | 4 | 3 | 0 | 0 | 352 | 305 | 5 | 42 | 20/11/2026 |
| qt-8.bureau-receipt-notice · 8 · Khen thưởng — hồ sơ phụ bureau-receipt-notice (tầng 1) | 2 | 0 | 0.0% | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |  |
| qt-8 · 8 · Khen thưởng — hồ sơ khen thưởng: bình xét, lập hồ sơ, gửi lên hoặc | 24 | 24 | 100.0% | 20 | 3 | 1 | 0 | 1025 | 630 | 10 | 385 | 24/11/2026 |
| qt-8.medal · 8 · Khen thưởng — hồ sơ phụ medal: Kỷ niệm chương (tầng 1) | 10 | 10 | 100.0% | 8 | 1 | 1 | 0 | 221 | 91 | 1 | 129 | 30/11/2026 |
| qt-8.revocation · 8 · Khen thưởng — hồ sơ phụ revocation: thu hồi khen thưởng — đề nghị, | 3 | 3 | 100.0% | 1 | 2 | 0 | 0 | 35 | 21 | 2 | 12 | 11/11/2026 |
| qt-8.submission · 8 · Khen thưởng — hồ sơ phụ submission: một lượt trình lên và xem xét  | 15 | 15 | 100.0% | 10 | 4 | 1 | 0 | 211 | 88 | 4 | 119 | 20/11/2026 |
| qt-9 · 9 · Thanh tra, kiểm tra, giám sát (tầng 1) | 13 | 13 | 100.0% | 12 | 0 | 1 | 0 | 201 | 171 | 0 | 30 | 17/11/2026 |
| qt-C1 · C1 · Quyết định về một người trong sổ (tầng 1) | 2 | 2 | 100.0% | 2 | 0 | 0 | 0 | 60 | 48 | 0 | 12 | 17/11/2026 |
| qt-D10 · D10 · Nhập kho, vào sổ (tầng 2) | 7 | 7 | 100.0% | 6 | 1 | 0 | 0 | 69 | 67 | 2 | 0 | 16/11/2026 |
| qt-D10.uniform-stock-in · D10 · Nhập kho, vào sổ — hồ sơ phụ uniform-stock-in (tầng 2) | 5 | 5 | 100.0% | 4 | 1 | 0 | 0 | 54 | 52 | 2 | 0 | 16/11/2026 |
| qt-D11 · D11 · Cấp phát, thu hồi cho người, cho đợt (tầng 2) | 3 | 3 | 100.0% | 3 | 0 | 0 | 0 | 57 | 57 | 0 | 0 | 17/11/2026 |
| qt-D11.training-allocation · D11 · Cấp phát, thu hồi cho người, cho đợt — hồ sơ phụ training-alloca | 14 | 14 | 100.0% | 12 | 1 | 1 | 0 | 159 | 96 | 1 | 62 | 16/11/2026 |
| qt-D11.uniform-stock-out · D11 · Cấp phát, thu hồi cho người, cho đợt — hồ sơ phụ uniform-stock-o | 2 | 2 | 100.0% | 2 | 0 | 0 | 0 | 26 | 26 | 0 | 0 | 16/11/2026 |
| qt-D11.uniform · D11 · Cấp phát, thu hồi cho người, cho đợt — hồ sơ phụ uniform (tầng 2 | 5 | 4 | 80.0% | 4 | 0 | 0 | 1 | 81 | 80 | 0 | 1 | 16/11/2026 |
| qt-D12 · D12 · Bảo dưỡng, sửa chữa (tầng 2) | 23 | 22 | 95.7% | 16 | 4 | 2 | 1 | 489 | 443 | 4 | 42 | 16/11/2026 |
| qt-D13 · D13 · Sự cố mất, hỏng, bồi thường (tầng 2) | 6 | 6 | 100.0% | 6 | 0 | 0 | 0 | 127 | 122 | 0 | 5 | 16/11/2026 |
| qt-D14 · D14 · Thu hồi, thanh lý, loại biên (tầng 2) | 7 | 7 | 100.0% | 5 | 2 | 0 | 0 | 388 | 337 | 7 | 44 | 16/11/2026 |
| qt-D15.complaint · D15 · Xử lý kỷ luật DQTV — hồ sơ phụ complaint: khiếu nại quyết định k | 13 | 13 | 100.0% | 11 | 0 | 2 | 0 | 497 | 244 | 0 | 253 | 20/11/2026 |
| qt-D15 · D15 · Xử lý kỷ luật DQTV (tầng 3) | 41 | 40 | 97.6% | 25 | 7 | 8 | 1 | 1588 | 769 | 16 | 803 | 24/11/2026 |
| qt-D15.submission · D15 · Xử lý kỷ luật DQTV — hồ sơ phụ submission: một lượt trình đề xuấ | 9 | 9 | 100.0% | 8 | 1 | 0 | 0 | 140 | 37 | 1 | 102 | 20/11/2026 |
| qt-D16.archive-file · qt-D16.archive-file | 1 | 0 | 0.0% | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |  |
| qt-D16 · D16 · Hồ sơ lưu trữ (tầng 1) | 10 | 10 | 100.0% | 10 | 0 | 0 | 0 | 112 | 71 | 0 | 41 | 19/11/2026 |
| qt-D2 · D2 · Tuyển chọn vào DQTV (tầng 3) | 11 | 11 | 100.0% | 9 | 1 | 1 | 0 | 162 | 124 | 1 | 37 | 16/11/2026 |
| qt-D3 · D3 · Công nhận hoàn thành nghĩa vụ theo lô (tầng 3) | 7 | 7 | 100.0% | 5 | 2 | 0 | 0 | 96 | 65 | 2 | 29 | 19/11/2026 |
| qt-D4 · D4 · Công nhận hoàn thành NVQS tại ngũ cho DQTT (tầng 3) | 6 | 6 | 100.0% | 5 | 0 | 1 | 0 | 106 | 70 | 0 | 36 | 17/11/2026 |
| qt-D5 · D5 · Mở rộng lực lượng DQTV (tầng 3) | 9 | 9 | 100.0% | 7 | 1 | 1 | 0 | 173 | 129 | 4 | 40 | 20/11/2026 |
| qt-D6 · D6 · Chuyển trạng thái SSCĐ (tầng 2) | 10 | 10 | 100.0% | 5 | 5 | 0 | 0 | 442 | 398 | 19 | 25 | 20/11/2026 |
| qt-D7 · D7 · Nhu cầu, đề nghị bảo đảm vật chất (tầng 2) | 10 | 10 | 100.0% | 10 | 0 | 0 | 0 | 113 | 90 | 0 | 23 | 17/11/2026 |
| qt-D7.provision-request · D7 · Nhu cầu, đề nghị bảo đảm vật chất — hồ sơ phụ provision-request ( | 9 | 9 | 100.0% | 7 | 0 | 2 | 0 | 138 | 89 | 0 | 49 | 17/11/2026 |
| qt-D8 · D8 · Cấp phát xuống cấp dưới (tầng 2) | 6 | 6 | 100.0% | 6 | 0 | 0 | 0 | 100 | 100 | 0 | 0 | 17/11/2026 |
| qt-D9 · D9 · Mua sắm (tầng 2) | 10 | 10 | 100.0% | 3 | 5 | 2 | 0 | 277 | 152 | 15 | 110 | 30/11/2026 |
| qt-G1.course-attendance · qt-G1.course-attendance · Học viên của khoá bồi dưỡng | 3 | 3 | 100.0% | 3 | 0 | 0 | 0 | 48 | 29 | 0 | 19 | 17/11/2026 |
| qt-G1 · G1 · Khoá bồi dưỡng kiến thức QP&AN, cấp giấy chứng nhận (tầng 3) | 22 | 22 | 100.0% | 19 | 3 | 0 | 0 | 842 | 493 | 8 | 341 | 17/11/2026 |
| qt-G10.centre-proposal · G10 · Đề nghị của trung tâm — trung tâm đề nghị thêm, bỏ, chuyển trườn | 9 | 9 | 100.0% | 7 | 1 | 1 | 0 | 89 | 67 | 1 | 21 | 19/11/2026 |
| qt-G10 · G10 · Danh sách liên kết GDQP&AN — hồ sơ đợt điều chỉnh của Cục (thêm, | 8 | 8 | 100.0% | 8 | 0 | 0 | 0 | 112 | 87 | 0 | 25 | 20/11/2026 |
| qt-G2 · G2 · Cấp lại giấy chứng nhận (tầng 3) | 7 | 7 | 100.0% | 7 | 0 | 0 | 0 | 208 | 166 | 0 | 42 | 17/11/2026 |
| qt-G3 · G3 · Thu hồi, huỷ giấy chứng nhận (tầng 3) | 3 | 3 | 100.0% | 3 | 0 | 0 | 0 | 141 | 133 | 0 | 8 | 19/11/2026 |
| qt-G7 · G7 · Đợt học liên kết tại trung tâm GDQP&AN — mỗi đợt của một trường m | 11 | 11 | 100.0% | 4 | 7 | 0 | 0 | 344 | 314 | 10 | 20 | 16/11/2026 |
| qt-XT.commune-proposal · XT · Đề nghị của xã — xã đề nghị công nhận/thôi, tỉnh nhận vào đợt hoặ | 10 | 10 | 100.0% | 10 | 0 | 0 | 0 | 105 | 79 | 0 | 26 | 18/11/2026 |
| qt-XT.deputy-surplus · qt-XT.deputy-surplus · Việc rà Phó chỉ huy trưởng dư sau khi thôi trọn | 4 | 4 | 100.0% | 4 | 0 | 0 | 0 | 15 | 9 | 0 | 6 | 16/11/2026 |
| qt-XT · XT · Công nhận, thôi công nhận xã trọng điểm QP — hồ sơ đợt của tỉnh → | 15 | 15 | 100.0% | 13 | 2 | 0 | 0 | 206 | 153 | 4 | 49 | 30/11/2026 |

## 5. Yêu cầu chưa có ca kiểm thử

Có **66** yêu cầu chưa có ca kiểm thử. Danh sách đầy đủ ở trang "Yêu cầu chưa có ca" của tệp XLSX; dưới đây gộp theo nhóm.

### 5.1 Mục Phụ lục 01 chưa có mã yêu cầu trong đặc tả

| Mã mục | Nội dung | Tài liệu tham chiếu |
|---|---|---|
| PL-II.1.1-01 | Quản lý tài khoản, đăng nhập một lần (SSO) cho toàn hệ thống, xác thực hai lớp | Tài liệu giải pháp C09 Danh tính và đăng nhập |
| PL-II.1.1-06.2 | Thông báo trên hệ thống và qua email (phần thông báo của mục II.1.1 gạch 6) | Tài liệu giải pháp 06 Khái niệm xuyên suốt |
| PL-II.1.1-07.2 | Bảng điều khiển (dashboard) cho lãnh đạo | Tài liệu giải pháp C16 Chỉ số, báo cáo |
| PL-II.1.1-08 | Nhật ký hệ thống (audit log) ghi lại mọi thao tác thêm, sửa, xóa dữ liệu và mọi lần xem dữ liệu nhạy cảm | Tài liệu giải pháp 12 Hồ sơ an ninh, C11 Giám sát vận hành |
| PL-II.1.2-DQTV-e | Mảng DQTV: Thống kê, bảng điều khiển của mảng | Tài liệu giải pháp C16 Chỉ số, báo cáo |
| PL-II.1.2-CTQP-e | Mảng CTQP: Thống kê, bảng điều khiển của mảng | Tài liệu giải pháp C16 Chỉ số, báo cáo |
| PL-II.1.2-GDQPAN-e | Mảng GDQP&AN: Thống kê, bảng điều khiển của mảng | Tài liệu giải pháp C16 Chỉ số, báo cáo |
| PL-II.1.2-XUAT | Cả ba mảng: xuất báo cáo theo mẫu ra Excel và PDF (phần xuất tệp của nhóm chức năng d) | Tài liệu giải pháp C16 Chỉ số, báo cáo |
| PL-II.1.3-01 | Ứng dụng di động: đăng ký, đăng nhập và xác thực người dùng | Tài liệu giải pháp C22 Phân hệ di động |
| PL-II.1.3-02 | Ứng dụng di động: tra cứu thông tin, tin tức, thông báo; nhận thông báo đẩy | Tài liệu giải pháp C22 Phân hệ di động |
| PL-II.1.3-05 | Ứng dụng di động: quản lý nội dung ứng dụng từ phía Phần mềm nội bộ | Tài liệu giải pháp C22 Phân hệ di động |
| PL-II.1.3-06 | Ứng dụng di động: đáp ứng số người dùng theo mục IV; bảo vệ dữ liệu cá nhân theo Điều 10 Hợp đồng | Tài liệu giải pháp C22 Phân hệ di động; 12 Hồ sơ an ninh |
| PL-II.1.3-07 | Ứng dụng di động: chính sách quyền riêng tư; lấy, ghi nhận, rút lại sự đồng ý; yêu cầu truy cập, chỉnh sửa, xóa dữ liệu cá nhân | Tài liệu giải pháp C22 Phân hệ di động |

### 5.2 Bước trong đặc tả chưa có ca

| Quy trình | Số bước | Các bước (mã yêu cầu · mã bước) | Lý do |
|---|---|---|---|
| dm.citizen | 1 | B01 `syncCitizenData` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| dm.militia-unit | 2 | B01 `establishMilitiaUnit`; B02 `disbandMilitiaUnit` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| dm.mobilization-product | 2 | B01 `addMobilizationProduct`; B02 `seedMobilizationProducts` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| dm.org-unit | 1 | B01 `registerOrgUnit` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| dm.unit-staff | 3 | B01 `assignUserToUnit`; B02 `mergeOrgUnit`; B03 `seedUnitStaff` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| ngoai63.curriculum-dossier | 6 | B01 `compileCurriculumDossier`; B02 `reviewCurriculumDossier`; B03 `rejectCurriculumDossier`; B04 `draftIssuanceDecision`; B05 `issueCurriculumDossier`; B06 `addCurriculumNote` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| ngoai63.system-onboarding | 3 | B01 `openOnboarding`; B02 `stageOnboardingRows`; B03 `confirmOnboarding` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử |
| ngoai63.wage-rate | 5 | B01 `setWageRate`; B02 `setHamletLeaderRate`; B03 `approveRate`; B04 `returnRate`; B05 `resubmitRate` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử |
| qt-1.outgoing-document | 1 | B03 `prepareSigningDossier` | Tệp ca kiểm thử của quy trình chưa có ca cho bước này; bước không có trong khai báo quy trình của mã nguồn |
| qt-10 | 1 | B02 `openViolationFromSource` | Tệp ca kiểm thử của quy trình chưa có ca cho bước này |
| qt-16.reserve-registration | 1 | B01 `registerReserveFromDischarge` | Tệp ca kiểm thử của quy trình chưa có ca cho bước này |
| qt-29.appraisal | 12 | B01 `openAppraisalOfDissolution`; B02 `openAppraisalOfEstablishment`; B03 `openAppraisalOfSubmission`; B04 `checkDossier`; B06 `requestReturnDossierForSupplementSignature`; B07 `returnDossierForSupplement`; B09 `receiveSupplementedDossier`; B10 `requestReturnAppraisalForSupplementSignature`; B11 `returnAppraisalForSupplement`; B12 `notifyAppraisalResult`; B13 `receiveRevisedDossierAfterAppraisal`; B14 `requestAppraisalNoticeSignature` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| qt-29.appraisal | 2 | B05 `flagAppraisalOverdue`; B08 `appraiseProposal` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử |
| qt-30 | 1 | B02 `openTenureFromEstablishment` | Tệp ca kiểm thử của quy trình chưa có ca cho bước này |
| qt-39.capacity-catalogue | 1 | B01 `addCapacityEntry` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử |
| qt-4.funding-request | 2 | B10 `removeCommuneFundingRequestLine`; B11 `removeProvinceFundingRequestLine` | Tệp ca kiểm thử của quy trình chưa có ca cho bước này |
| qt-7.campaign-registration | 3 | B01 `registerCampaignParticipant`; B02 `approveCampaignRegistration`; B03 `rejectCampaignRegistration` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| qt-8.bureau-receipt-notice | 2 | B01 `viewBureauReceiptNotice`; B02 `openBureauReceiptNotice` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |
| qt-D11.uniform | 1 | B05 `issueReissueOrder` | Tệp ca kiểm thử của quy trình chưa có ca cho bước này; bước không có trong khai báo quy trình của mã nguồn |
| qt-D12 | 1 | B23 `transferHolderOnDisband` | Tệp ca kiểm thử của quy trình chưa có ca cho bước này |
| qt-D15 | 1 | B02 `openDisciplineFromSource` | Tệp ca kiểm thử của quy trình chưa có ca cho bước này |
| qt-D16.archive-file | 1 | B01 `recordArchiveFile` | Quy trình chưa có tệp ca kiểm thử trong bộ ca kiểm thử; bước không có trong khai báo quy trình của mã nguồn |

## 6. Ca kiểm thử có bước không có trong đặc tả

Có **155** ca trong bộ ca kiểm thử có mã bước (hoặc tên hạn, bảng quyết định) không khớp dòng nào ở mục 7 hay mục 8 của tài liệu quy trình tương ứng. Các ca này vẫn ghi trong trang "Ca kiểm thử" với mã yêu cầu để trống và không tính vào tỉ lệ phủ.

| Quy trình | Mã bước | Số ca |
|---|---|---|
| qt-16.position-held | positionExpiry | 2 |
| qt-2 | (không xác định bước) | 3 |
| qt-2 | annualReview | 3 |
| qt-2 | appraisePlan | 1 |
| qt-2 | approveCommunePlan | 4 |
| qt-2 | nameSecretReaders | 7 |
| qt-2 | returnCommunePlan | 2 |
| qt-2 | viewSecretContent | 3 |
| qt-2 | viewSecretContentAsClerk | 3 |
| qt-2 | viewSecretContentAsReader | 15 |
| qt-2 | viewSecretContentAsSigner | 3 |
| qt-20.mobilized-asset | compensationPayment | 2 |
| qt-27 | registrationWindow | 3 |
| qt-28 | classifyPetition | 6 |
| qt-29 | appraiseOrganizationProposal | 2 |
| qt-29 | establishUnit | 7 |
| qt-29 | notifyAppraisalResult | 1 |
| qt-29 | returnAppraisalForSupplement | 2 |
| qt-29 | returnDossierForSupplement | 1 |
| qt-29 | supplementGuidance | 1 |
| qt-31 | decision | 7 |
| qt-31 | notifyDissolutionAppraisal | 2 |
| qt-31 | returnDissolutionAppraisalForSupplement | 2 |
| qt-31 | returnDissolutionDossierForSupplement | 1 |
| qt-31 | supplementGuidance | 4 |
| qt-4 | closingWindowOpens | 2 |
| qt-4 | planSpendingEnd | 2 |
| qt-4.budget-province | closingWindowOpens | 2 |
| qt-4.budget-province | planSpendingEnd | 2 |
| qt-4.funding-request | fundingRequestYearLock | 4 |
| qt-8.submission | requestDecisionSignature | 1 |
| qt-D15 | draftComplaintResolution | 15 |
| qt-D15 | escalateComplaintReport | 14 |
| qt-D15 | rehabilitation | 4 |
| qt-D15 | resumeCaseAtOpened | 2 |
| qt-D15 | resumeCaseAtVerified | 1 |
| qt-D15 | reviewComplaintEligibility | 1 |
| qt-D6 | (không xác định bước) | 9 |
| qt-D7.provision-request | (không xác định bước) | 4 |
| qt-XT.deputy-surplus | dismissalDue | 5 |

## 7. Đối chiếu nội dung tối thiểu theo Phụ lục 01 và kế hoạch bổ sung

Phụ lục 01, mục VIII, BG1.18 (DQTV-RTM-CHUNG), hạn 30/11/2026: "Truy vết từng yêu cầu trong SRS đến thiết kế (SAD, SDD), mã nguồn (module, yêu cầu hợp nhất mã), ca kiểm thử và kết quả kiểm thử; phủ 100% yêu cầu của Hạng mục 1". Số liệu ở mục 4–6 giữ nguyên theo lần đếm ngày 09/12/2026.

| Mắt xích yêu cầu | Trong ma trận này | Tình trạng |
|---|---|---|
| Yêu cầu trong SRS | Mã yêu cầu lấy từ tài liệu đặc tả quy trình (`<quy trình>/B<số dòng>`) và mục Phụ lục 01 | Một phần — chưa nối mã yêu cầu của bộ SRS |
| Thiết kế (SAD, SDD) | Cột "Ca sử dụng (thiết kế)" trỏ tài liệu thiết kế thực thể | Một phần — chưa có cột thành phần SAD, mô-đun SDD |
| Mã nguồn: module | Cột "Chức năng trong mã nguồn" (tệp khai báo quy trình, mã bước) | Đã có |
| Mã nguồn: yêu cầu hợp nhất mã | — | Chưa có |
| Ca kiểm thử | Cột mã ca, tệp ca | Đã có |
| Kết quả kiểm thử | Cột kết quả, ngày chạy | Đã có |
| Phủ 100% yêu cầu Hạng mục 1 | 95,2% yêu cầu có ca (1.297 / 1.363) | Chưa đạt — còn 66 yêu cầu (mục 5) |

**Kế hoạch bổ sung** (bản 1.1):

- Nối mã yêu cầu của bộ SRS vào cột "Mã yêu cầu" theo tệp danh mục mã yêu cầu `dac-ta-yeu-cau/DQTV-SRS-MCT-danh-sach-ma-yeu-cau-v1.0.xlsx` (phát hành cùng ngày 10/12/2026, sau khi ma trận này đã lập); bản 1.0 dùng mã bước của tài liệu đặc tả quy trình.
- Thêm cột thành phần SAD (C01–C28) và mô-đun SDD cho từng yêu cầu, lấy từ bảng mô-đun của tài liệu giải pháp.
- Thêm cột yêu cầu hợp nhất mã (merge request) trên GitLab của Bên A cho từng mô-đun, khi mã nguồn đã đẩy lên kho của Bên A.
- Dựng ca kiểm thử cho 66 yêu cầu chưa có ca (mục 5) và đối chiếu 155 ca có bước không có trong đặc tả (mục 6), để đạt phủ 100%.
- Cập nhật kết quả theo lần chạy mới nhất của bộ ca BG1.14.
