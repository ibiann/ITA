# HƯỚNG DẪN QUẢN TRỊ HỆ THỐNG — HẠNG MỤC 1

**Hệ thống phần mềm quản lý Dân quân tự vệ (DQTV) — Hạng mục 1**

| | |
|---|---|
| **Mã tài liệu** | DQTV-ADM-H1-v1.1 |
| **Hạng mục bàn giao** | BG1.24 — Hướng dẫn quản trị hệ thống bản 1.1 |
| **Dự án** | Hệ thống Dân quân tự vệ — Hợp đồng số 01/2026/HĐKT/LANCS-DQA |
| **Phiên bản** | 1.1 |
| **Ngày ban hành** | 15/12/2026 |
| **Người lập** | |
| **Người kiểm tra** | |
| **Người phê duyệt** | |

## Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi | Người thực hiện |
|---|---|---|---|
| 0.9 | 09/12/2026 | Bản nháp nội bộ | |
| 1.0 | 10/12/2026 | Soát, bổ sung trang đầu, mục lục, đối chiếu nội dung tối thiểu theo Phụ lục 01; đổi mã tài liệu thành DQTV-ADM-H1 theo Phụ lục 01; thêm mục 12, 13 — gửi Bên A | |
| 1.1 | 15/12/2026 | Mục 12 viết đầy đủ phần cấu hình quy trình bằng tệp: cấu trúc tệp, điều kiện, tự chuyển, sắp xếp bước, thêm bước mới thuộc sáu loại đã lập trình, đổi người ký, phiên bản theo căn cứ và ngày hiệu lực, bảng thẩm quyền, báo cấp trên khi quá hạn (dòng 3), lịch tự tạo báo cáo (dòng 5), áp dụng, lên lịch, lùi lại, so sánh, nhật ký, bộ kiểm tra hợp lệ, danh mục dùng chung, kiểm chứng; kèm Phụ lục A, B và sáu bộ tệp mẫu. Cập nhật mục 6.1 và mục 13 | |

## Mục lục

1\. Mục đích, phạm vi, người đọc\
2\. Việc quản trị và nơi làm\
3\. Cấu hình hệ thống\
4\. Tài khoản, vai trò, phân quyền\
5\. Đơn vị và địa bàn\
6\. Danh mục dùng chung\
7\. Quản trị nội dung ứng dụng di động\
8\. Quản trị AI trên web DQTV\
9\. Vận hành bộ trao đổi dữ liệu\
10\. Sao lưu và khôi phục\
11\. Xem và trích xuất nhật ký\
12\. Cấu hình quy trình, quy tắc nghiệp vụ, nhắc hạn, lịch báo cáo\
13\. Đối chiếu nội dung tối thiểu theo Phụ lục 01

---

## 1. Mục đích, phạm vi, người đọc

Tài liệu hướng dẫn quản trị ba thành phần máy chủ của Hạng mục 1 sau khi đã cài đặt theo Hướng dẫn cài đặt (DQTV-MAN-H1, phần 1): máy chủ và giao diện web DQTV, máy chủ phân hệ di động, bộ trao đổi dữ liệu.

Người đọc:
- quản trị viên kỹ thuật của Bên A (máy chủ, Keycloak, sao lưu, nhật ký);
- cán bộ được giao một trong ba vai quản trị trên web: **Quản trị hệ thống**, **Quản trị AI**, **Quản trị kho tri thức AI**;
- cán bộ nghiệp vụ được giao quản lý tài khoản ứng dụng di động, tin tức, khảo sát.

Thuật ngữ:
- **Keycloak** — máy chủ xác thực, giữ tài khoản, mật khẩu, vai. Hệ thống có hai realm (*realm* — vùng quản lý tài khoản độc lập): `dqtv` cho web DQTV, `dqtv-m` cho phân hệ di động.
- **Vai** — mã quyền dạng `AC-…` gán cho tài khoản; ứng dụng dựa vào vai để quyết định ai thấy màn nào, ai bấm được bước nào.
- **Phạm vi** — cấp và đơn vị của tài khoản (xã, tỉnh, quân khu, Cục…); mỗi tài khoản chỉ thấy dữ liệu trong phạm vi của mình, lọc ngay ở cơ sở dữ liệu.

---

## 2. Việc quản trị và nơi làm

| Việc | Ai làm | Ở đâu |
|---|---|---|
| Tạo, khoá, đặt lại mật khẩu tài khoản cán bộ web DQTV; gán vai, phạm vi | Quản trị viên kỹ thuật | Trang quản trị Keycloak, realm `dqtv` (mục 4) |
| Đặt ngày nghỉ lễ dùng để tính hạn theo ngày làm việc | Quản trị hệ thống (`AC-QTHT`) | Web DQTV, màn **Ngày nghỉ lễ** (mục 3.2) |
| Dừng khẩn, chạy lại chức năng AI; chủ đề cấm; giám sát; sự cố; nhật ký AI | Quản trị AI (`AC-QTAI`) | Web DQTV, màn **Quản trị AI** (mục 8.1) |
| Đưa văn bản pháp luật vào kho tri thức AI; xét câu trả lời AI bị báo sai | Văn thư Cục, Phòng Kế hoạch tổng hợp, Quản trị kho tri thức AI | Web DQTV, nhóm **Kho tri thức AI** (mục 8.2) |
| Cấp, khoá, mở khoá, cấp lại mã, thu hồi tài khoản ứng dụng di động của chiến sĩ | Trợ lý Quân lực, Chỉ huy trưởng Ban CHQS xã | Web DQTV, nhóm **Ứng dụng di động** (mục 4.8) |
| Soạn, duyệt, đăng tin tức; soạn, duyệt, xuất bản khảo sát | Cán bộ soạn, cán bộ duyệt theo cấp | Trang quản trị phân hệ di động (mục 7) |
| Tạo tài khoản cán bộ cho trang quản trị phân hệ di động | Quản trị viên kỹ thuật | Trang quản trị Keycloak, realm `dqtv-m` (mục 4.9) |
| Cấu hình máy chủ (địa chỉ, kết nối, nhịp việc nền, nối dịch vụ AI) | Quản trị viên kỹ thuật | Tệp `.env` và tệp compose (mục 3.1) |
| Theo dõi, xử lý gói trao đổi bị giữ | Quản trị viên kỹ thuật | Lệnh `xchg-tool` (mục 9) |
| Sao lưu, khôi phục; xem nhật ký | Quản trị viên kỹ thuật | Mục 10, 11 |

**Hai vai quản trị cách ly.** Tài khoản mang vai **Quản trị hệ thống** (`AC-QTHT`) hoặc **Quản trị AI** (`AC-QTAI`) đăng nhập vào một giao diện riêng chỉ có màn của vai ấy, không thấy rãnh nghiệp vụ, không xem, không làm được nghiệp vụ nào. Ngược lại, tài khoản nghiệp vụ không gọi được các chức năng quản trị ấy. Chặn ở máy chủ cho mọi lời gọi, không chỉ ẩn trên giao diện. Mỗi vai quản trị nên giao cho **một tài khoản riêng**, cấp trung ương.

---

## 3. Cấu hình hệ thống

### 3.1 Cấu hình bằng biến môi trường

Cấu hình máy chủ (địa chỉ công bố, kết nối cơ sở dữ liệu, Keycloak, kho tệp, kênh trao đổi, dịch vụ AI, nhịp việc nền, nguồn số hiệu văn bản) đặt bằng biến môi trường trong tệp `.env` và tệp compose. Danh sách đầy đủ, ý nghĩa từng biến: Hướng dẫn cài đặt DQTV-MAN-H1, mục 5.2, 5.3, 6.2, 6.3, 7.3, 7.4.

Đổi một biến:

```bash
# sửa .env (hoặc mục environment của dịch vụ trong tệp compose), rồi:
docker compose -f docker-compose.deploy.yml up -d app       # máy chủ DQTV
docker compose up -d mobile-server                          # phân hệ di động
docker compose up -d exchange                               # bộ trao đổi
```

`up -d` tạo lại container của dịch vụ có cấu hình đổi; dữ liệu nằm trên ổ đĩa riêng nên không mất.

Các cấu hình hay dùng khi vận hành:

| Mục đích | Biến | Ghi chú |
|---|---|---|
| Đổi nguồn cấp số văn bản đi của một cấp | `DQTV_NUMBERING_<CẤP>` | `ledger` (sổ văn bản đi trong hệ thống) · `system` · `transcribed` · `manual` — giá trị là mã cấu hình, ý nghĩa tại Hướng dẫn cài đặt mục 5.3.2 |
| Hạn mã kích hoạt tài khoản ứng dụng di động | `MOBILE_ACTIVATION_DAYS` | Số ngày, mặc định 7 |
| Bật, tắt nối dịch vụ AI | `AI_SERVICE_URL`, `TRIAGE_SERVICE_URL`, `AI_ADMIN_URL`, `INGEST_SERVICE_URL` | Để trống là tắt chức năng tương ứng |
| Phiên bản ứng dụng di động tối thiểu được dùng | `M_MIN_APP_VERSION` (phân hệ di động) | Ứng dụng cũ hơn bị yêu cầu cập nhật |
| Phiên bản chính sách bảo vệ dữ liệu người dùng phải đồng ý | `M_POLICY_VERSION` (phân hệ di động) | Đổi số thì người dùng phải đồng ý lại |
| Hạn giữ tệp, thân đơn ở phân hệ di động | `M_RETENTION_FILE_DAYS`, `M_RETENTION_BODY_DAYS` | Mặc định 7 và 90 ngày |

### 3.2 Ngày nghỉ lễ (Quản trị hệ thống)

Ngày nghỉ lễ dùng để đếm hạn theo **ngày làm việc** trong mọi quy trình. Chỉ vai **Quản trị hệ thống** (`AC-QTHT`) đặt được.

1. Đăng nhập bằng tài khoản Quản trị hệ thống. Hệ thống mở thẳng màn **Ngày nghỉ lễ** (`/quan-tri/ngay-nghi-le`).
2. Chọn **năm**. Màn hiện danh sách ngày nghỉ lễ đang áp dụng của năm ấy.
3. **Thêm dòng** (ngày, tên ngày lễ) hoặc **bỏ dòng**. Màn đánh dấu dòng "mới", dòng "sẽ bỏ" và đếm số thêm, bỏ trước khi lưu.
4. Bấm **Lưu**. Hệ thống thay cả danh sách của năm: bỏ ngày không còn, thêm ngày mới, giữ ngày không đổi.

Đổi danh sách chỉ ảnh hưởng các hạn **tính sau lúc lưu**.

### 3.3 Cấu hình Keycloak

Cấu hình đăng nhập (chính sách mật khẩu, khoá tạm khi nhập sai nhiều lần, thời hạn phiên, địa chỉ quay về) đặt ở trang quản trị Keycloak — mục 4.6.

---

## 4. Tài khoản, vai trò, phân quyền

### 4.1 Mô hình

- Tài khoản cán bộ web DQTV nằm ở realm **`dqtv`** của Keycloak; ứng dụng là client `dqtv-api`.
- Khi đăng nhập, ứng dụng đọc từ thẻ của Keycloak: **vai** (các vai bắt đầu bằng `AC-`), **phạm vi** (`scopeLevel` cùng các mã đơn vị), **mã người làm** (`actor`) và chức danh (`position`).
- Tài khoản không có vai `AC-…` nào, hoặc thiếu thuộc tính phạm vi bắt buộc, **không đăng nhập được**: ứng dụng báo rõ thiếu gì.
- Mỗi tài khoản nên gán **một vai** (nguyên tắc tách vai — người trình và người duyệt là hai tài khoản). Các bước duyệt, đối chiếu chặn việc một người tự duyệt việc của mình.
- Vai quyết định màn và nút; phạm vi quyết định dữ liệu. Ranh giới quân khu (tỉnh nào thuộc quân khu nào) lấy từ danh mục, **không** ghi vào tài khoản.

### 4.2 Danh sách vai trên web DQTV (realm `dqtv`)

**Cấp xã**

| Vai | Chức trách |
|---|---|
| `AC-CHT` | Chỉ huy trưởng Ban CHQS cấp xã — trình, đối chiếu, ra lệnh, duyệt |
| `AC-TLQL` | Trợ lý Quân lực — hồ sơ chiến sĩ, chế độ, tài khoản ứng dụng di động |
| `AC-TLTH` | Trợ lý Tác huấn — huấn luyện, điều động |
| `AC-NVQK` | Nhân viên Quân lực, quân khí kiêm thủ kho — trang bị, phương tiện |
| `AC-CTV` | Chính trị viên — bình xét, lập hồ sơ, trình khen thưởng |
| `AC-NVVT` | Nhân viên Văn thư, công nghệ thông tin |
| `AC-NVTC` | Nhân viên Tài chính kiêm hậu cần — chế độ, công trình, đất đai |

**Cấp tỉnh**

| Vai | Chức trách |
|---|---|
| `AC-BCHt` | Bộ CHQS cấp tỉnh — phê duyệt kế hoạch, nhất trí điều động |
| `AC-BDQt` | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh — soạn kế hoạch, giao chỉ tiêu xuống xã |
| `AC-TCt` | Cán bộ tài chính Bộ CHQS cấp tỉnh — lập, chấp hành, quyết toán ngân sách |
| `AC-TCT` | Cơ quan tài chính cấp trên — thẩm định, duyệt quyết toán cấp xã |
| `AC-CTT` | Chủ tịch UBND cấp tỉnh — ký giao đất, đầu tư, thu hồi công trình quốc phòng |
| `AC-PCTt` | Phòng Chính trị, Bộ CHQS cấp tỉnh — cơ quan thi đua khen thưởng cấp tỉnh |
| `AC-NVVTt` | Văn thư Bộ CHQS cấp tỉnh — vào sổ văn bản đến, cấp số, phát hành văn bản đi |
| `AC-CUYt` | Chính uỷ Bộ CHQS cấp tỉnh — ký tờ trình đề nghị khen thưởng |
| `AC-NVQKt` | Nhân viên kho Phòng Hậu cần – Kỹ thuật Bộ CHQS tỉnh |

**Cấp quân khu**

| Vai | Chức trách |
|---|---|
| `AC-PDQqk` | Phòng Dân quân tự vệ quân khu — soạn kế hoạch quân khu, hướng dẫn, thẩm định kế hoạch các tỉnh |
| `AC-TLqk` | Tư lệnh quân khu — ký, phê chuẩn kế hoạch cấp quân khu |
| `AC-CCTqk` | Cục Chính trị quân khu — nhận, theo dõi đơn khiếu nại, tố cáo, kiến nghị, phản ánh gửi quân khu |
| `AC-NVVTqk` | Văn thư quân khu |
| `AC-CUYqk` | Chính uỷ quân khu — ký tờ trình đề nghị khen thưởng |

**Cấp trung ương (Cục Dân quân tự vệ, Bộ Quốc phòng)**

| Vai | Chức trách |
|---|---|
| `AC-CUC` | Cục Dân quân tự vệ — đọc và tổng hợp toàn quốc |
| `AC-PKH` | Phòng Kế hoạch tổng hợp, Cục DQTV — chủ trì văn bản chỉ đạo, hướng dẫn |
| `AC-BCTc` | Ban Chính trị, Cục DQTV — nhận, theo dõi đơn gửi Cục |
| `AC-NVVTc` | Văn thư Cục DQTV |
| `AC-CUYc` | Chính uỷ Cục DQTV — ký tờ trình đề nghị khen thưởng |
| `AC-BQP` | Cấp thẩm quyền Bộ Quốc phòng, Nhà nước — ký quyết định khen thưởng cấp Bộ |
| `AC-QTHT` | **Quản trị hệ thống** — chỉ đặt ngày nghỉ lễ, không làm nghiệp vụ |
| `AC-QTAI` | **Quản trị AI** — dừng khẩn, chạy lại chức năng AI, nhật ký quản trị AI; không làm nghiệp vụ |
| `AC-QTKT` | **Quản trị kho tri thức AI** — xét câu trả lời AI bị báo sai |

**Ban CHQS cơ quan, tổ chức; Ban CHQS bộ, ngành trung ương**

| Vai | Chức trách |
|---|---|
| `AC-PCHTcq`, `AC-CHTcq`, `AC-CTVcq` | Phó chỉ huy trưởng (tham mưu, soạn), Chỉ huy trưởng (ký, ban hành), Chính trị viên Ban CHQS cơ quan, tổ chức |
| `AC-PCHTbn`, `AC-CHTbn`, `AC-CTVbn` | Phó chỉ huy trưởng, Chỉ huy trưởng, Chính trị viên Ban CHQS bộ, ngành trung ương |

**Đơn vị khác**

| Vai | Chức trách |
|---|---|
| `AC-CHKV` | Thủ trưởng đơn vị (lữ đoàn, trung đoàn…) — quyết định khen thưởng cấp đơn vị theo thẩm quyền |
| `AC-CSDV` | Người của cơ sở động viên công nghiệp — báo thay đổi của cơ sở mình |
| `AC-NVCS` | Nhân viên cơ sở động viên công nghiệp (chỉ xem) |
| `AC-TTGD` | Người của trung tâm GDQP&AN — hợp đồng liên kết, tổ chức đợt học, cấp chứng chỉ |
| `AC-NVVTgd` | Văn thư trung tâm GDQP&AN |

**Vai của dịch vụ** — `kb-admin`: chỉ gán cho tài khoản dịch vụ của client `dqtv-api` (để ứng dụng ghi vào kho tri thức AI). **Không gán cho người.**

### 4.3 Thuộc tính phạm vi của tài khoản

Đặt ở trang chi tiết tài khoản trong Keycloak (các ô đã khai sẵn trong hồ sơ người dùng của realm).

| Thuộc tính | Ý nghĩa |
|---|---|
| `scopeLevel` | **Bắt buộc.** Cấp: `commune` (xã), `province` (tỉnh), `region` (quân khu), `central` (Cục), `organization` (Ban CHQS cơ quan, tổ chức), `ministry` (Ban CHQS bộ, ngành), `facility` (cơ sở động viên công nghiệp), `centre` (trung tâm GDQP&AN) |
| `provinceCode` | Mã tỉnh — bắt buộc với `commune`, `province` |
| `communeCode` | Mã xã — bắt buộc với `commune` |
| `regionCode` | Mã quân khu — bắt buộc với `region` |
| `unitCode` | Mã đơn vị — bắt buộc với `ministry`; với `organization` dùng `unitCode` hoặc `orgSealNumber` |
| `orgSealNumber` | Số con dấu của Ban CHQS cơ quan, tổ chức (thay cho `unitCode`) |
| `facilityUnitCode` | Mã cơ sở hoặc mã trung tâm — bắt buộc với `facility`, `centre` |
| `actor` | Mã người làm, ghi vào lịch sử từng bước, dạng `<vai>:<định-danh>`. Không đặt thì hệ thống ghép từ vai và tên đăng nhập |
| `position` | Chức danh hiện trên giao diện |

Mã tỉnh, mã xã theo danh mục địa bàn đã nạp (mục 5.1).

| Cấp | Thuộc tính cần đặt |
|---|---|
| Xã | `scopeLevel=commune`, `provinceCode`, `communeCode` |
| Tỉnh | `scopeLevel=province`, `provinceCode` |
| Quân khu | `scopeLevel=region`, `regionCode` |
| Cục | `scopeLevel=central` |
| Ban CHQS cơ quan, tổ chức | `scopeLevel=organization`, `unitCode` hoặc `orgSealNumber` |
| Ban CHQS bộ, ngành | `scopeLevel=ministry`, `unitCode` |
| Cơ sở động viên công nghiệp | `scopeLevel=facility`, `facilityUnitCode` (có thể kèm `provinceCode`) |
| Trung tâm GDQP&AN | `scopeLevel=centre`, `facilityUnitCode` |

### 4.4 Tạo tài khoản cán bộ

1. Mở `<KC_HOSTNAME>/admin`, đăng nhập quản trị Keycloak, chọn realm **`dqtv`**.
2. *Users → Add user*: nhập **Username** (tên đăng nhập), **First name**, **Last name** (họ tên hiện trên giao diện), *Email verified* bật nếu không dùng thư xác nhận. Trong cùng biểu mẫu, điền các thuộc tính phạm vi (mục 4.3), `position`, `actor`. Bấm *Create*.
3. Thẻ *Credentials → Set password*: đặt mật khẩu ban đầu, bật *Temporary* để người dùng phải đổi ở lần đăng nhập đầu.
4. Thẻ *Role mapping → Assign role*: chọn **một** vai `AC-…` (lọc theo *Filter by realm roles*).
5. Người dùng đăng nhập tại `<DQTV_PUBLIC_URL>` để kiểm: vào được màn làm việc, rãnh trái hiện đúng các nhóm của vai.

### 4.5 Sửa, khoá, đặt lại mật khẩu, thu hồi

| Việc | Ở trang tài khoản trong Keycloak |
|---|---|
| Đổi vai | *Role mapping*: bỏ vai cũ (*Unassign*), gán vai mới |
| Đổi đơn vị, cấp | Sửa thuộc tính phạm vi ở *Details* |
| Khoá tạm | *Details → Enabled* = Off |
| Đặt lại mật khẩu | *Credentials → Reset password*, bật *Temporary* |
| Buộc đăng xuất | *Sessions → Sign out* |
| Thu hồi hẳn | Xoá tài khoản (*Delete*) hoặc để *Enabled* = Off nếu cần giữ dấu vết |

Thay đổi vai, phạm vi có hiệu lực từ lần đăng nhập sau (hoặc khi thẻ được làm mới).

### 4.6 Chính sách đăng nhập

Đặt ở realm `dqtv` theo quy định an toàn thông tin của Bên A:

- *Realm settings → Authentication → Policies → Password policy*: độ dài tối thiểu, không chứa tên đăng nhập, không lặp mật khẩu gần nhất…;
- *Realm settings → Security defenses → Brute force detection*: khoá tạm khi nhập sai nhiều lần;
- *Realm settings → Sessions*, *Tokens*: thời hạn phiên. Realm nhập sẵn đặt phiên rảnh tối đa 1 giờ, thẻ truy cập 30 phút.

Realm `dqtv-m` của phân hệ di động đã đặt sẵn chính sách mật khẩu và chống dò mật khẩu (Hướng dẫn cài đặt DQTV-MAN-H1, mục 6.4).

### 4.7 Tài khoản mẫu

Realm `dqtv` nhập ở lần cài đầu kèm các tài khoản mẫu phục vụ thử nghiệm (ví dụ `cht.ductinh`, `tlql.ductinh`, `bchqs.hatinh`, `cuc.dqtv`). Trên môi trường chính thức, tắt hoặc xoá các tài khoản này sau khi đã tạo tài khoản thật.

### 4.8 Tài khoản ứng dụng di động của chiến sĩ

Tài khoản chiến sĩ **không tạo trong Keycloak bằng tay**: cán bộ cấp trên web DQTV, hệ thống chuyển sang phân hệ di động qua bộ trao đổi, máy chủ phân hệ tự tạo người dùng ở realm `dqtv-m`.

Màn **Ứng dụng di động → Tài khoản ứng dụng di động** (`/tai-khoan-di-dong`), vai Trợ lý Quân lực (`AC-TLQL`) và Chỉ huy trưởng (`AC-CHT`), chỉ thấy tài khoản của đơn vị mình:

| Việc | Cách làm |
|---|---|
| Cấp tài khoản | Chọn chiến sĩ đang tham gia DQTV, cấp tài khoản. **Mã kích hoạt hiện một lần** ngay sau khi cấp — giao cho chiến sĩ cùng tên đăng nhập |
| Khoá, mở khoá | Mở một tài khoản, bấm Khoá / Mở khoá. Khoá có hiệu lực ngay, kể cả khi thẻ của chiến sĩ còn hạn |
| Cấp lại mã | Khi chiến sĩ chưa kích hoạt mà mã hết hạn, hoặc quên mật khẩu |
| Thu hồi | Xoá người dùng ở phân hệ và dữ liệu của tài khoản ấy trên phân hệ |

Chiến sĩ kích hoạt: mở ứng dụng, đăng nhập bằng tên đăng nhập và mã kích hoạt, đổi mật khẩu, thiết lập mã một lần (TOTP). Mã kích hoạt có hạn `MOBILE_ACTIVATION_DAYS` ngày (mặc định 7); quá hạn, phân hệ tự tắt người dùng cho tới khi được cấp lại mã.

Màn **Ứng dụng di động → Đề nghị sửa thông tin hồ sơ** (`/de-nghi-sua-ho-so`): chiến sĩ gửi đề nghị sửa thông tin từ ứng dụng; Trợ lý Quân lực xử lý, Chỉ huy trưởng duyệt.

### 4.9 Tài khoản cán bộ của trang quản trị phân hệ di động

Cán bộ soạn, duyệt tin tức và khảo sát đăng nhập trang quản trị phân hệ di động bằng tài khoản ở realm **`dqtv-m`** (Keycloak của phân hệ, `<KC_PUBLIC_URL>/admin`). Tài khoản cán bộ tạo **bằng tay**:

1. Realm `dqtv-m` → *Users → Add user*: tên đăng nhập, họ tên, và thuộc tính:

   | Thuộc tính | Ý nghĩa |
   |---|---|
   | `unit_code` | Đơn vị của cán bộ theo khuôn mã đơn vị web DQTV gửi ra: `commune.<mã xã>`, `province.<mã tỉnh>`, `region.<mã quân khu>`, hoặc `central` |
   | `province_code` | `province.<mã tỉnh>` |
   | `commune_code` | `commune.<mã xã>` (cán bộ xã) |

2. *Credentials*: đặt mật khẩu theo chính sách realm (tối thiểu 12 ký tự).
3. *Role mapping*: gán **một** vai theo bảng mục 7.1. Vai của realm `dqtv-m` dùng cùng mã với web DQTV: `AC-CHT`, `AC-CTV`, `AC-PCHT`, `AC-CTVP`, `AC-TLTH`, `AC-TLQL`, `AC-NVQK`, `AC-NVVT`, `AC-NVTC`, `AC-BDQt`, `AC-BCHt`, `AC-PDQqk`, `AC-TLqk`, `AC-PKH`, `AC-CUC`.

Tài khoản cán bộ ở realm `dqtv-m` **độc lập** với tài khoản ở realm `dqtv`; đổi ở bên này không tự đổi bên kia. Dùng cùng tên đăng nhập với web DQTV để dễ đối chiếu.

---

## 5. Đơn vị và địa bàn

### 5.1 Danh mục địa bàn

Danh mục tỉnh, xã toàn quốc (theo sắp xếp đơn vị hành chính 2025) nạp ở bước đầu của công cụ nạp dữ liệu ban đầu (Hướng dẫn cài đặt DQTV-MAN-H1, mục 5.5.2), từ tệp `seed/dia-ban-toan-quoc.json` trong ảnh. Mã tỉnh, mã xã trong danh mục này là mã dùng ở thuộc tính phạm vi của tài khoản (mục 4.3).

Bản đồ **quân khu → các tỉnh trực thuộc** nạp từ `seed/military-regions.yaml`. Hệ thống tra bản đồ này để biết tài khoản quân khu thấy những tỉnh nào.

### 5.2 Danh mục đơn vị làm chủ hồ sơ

Mỗi hồ sơ trong hệ thống thuộc một đơn vị: Cục, quân khu, Bộ CHQS tỉnh, Ban CHQS xã, Ban CHQS cơ quan, tổ chức, Ban CHQS bộ, ngành, cơ sở động viên công nghiệp, trung tâm GDQP&AN. Danh mục đơn vị dựng ở bước nạp dữ liệu ban đầu từ danh mục địa bàn và các tệp danh mục trong ảnh. Tên đơn vị đầy đủ hiện ở đầu trang của người đăng nhập lấy từ danh mục này.

Danh mục địa bàn và danh mục đơn vị **không sửa trên giao diện**: thay đổi đi theo bản phát hành mới mang tệp danh mục mới.

### 5.3 Đơn vị DQTV (nghiệp vụ)

Tổ chức đơn vị Dân quân tự vệ (tiểu đội, trung đội…), Ban CHQS, lực lượng là **dữ liệu nghiệp vụ**, do cán bộ các cấp quản lý trên các màn **Đơn vị** (`/units`), **Ban CHQS cấp xã** (`/ban-chqs`), **Lực lượng trên địa bàn** (`/forces`) theo vai — không phải việc của quản trị viên. Danh mục đơn vị gửi sang phân hệ di động (để chọn đối tượng nhận tin, khảo sát) do hệ thống tự gửi qua bộ trao đổi.

---

## 6. Danh mục dùng chung

### 6.1 Danh mục nạp từ tệp

| Danh mục | Tệp trong ảnh | Ghi chú |
|---|---|---|
| Danh mục luật định (hình thức kỷ luật, căn cứ miễn đăng ký, …) | `seed/catalogues.yaml` | Mỗi giá trị kèm căn cứ pháp lý và ngày hiệu lực |
| Tham số | `seed/parameters.yaml` | |
| Chức danh | `seed/positions.yaml` | |
| Trình độ | `seed/qualifications.yaml` | |
| Định mức vật chất | `seed/material-norms.yaml` | |
| Chương trình huấn luyện | `seed/training-programmes.yaml` | Cục quản lý tiếp trên màn (mục 6.2) |
| Quân khu, tỉnh trực thuộc | `seed/military-regions.yaml` | |
| Ban CHQS bộ, ngành | `seed/ministry-commands.yaml` | |

Các danh mục này nạp một lần ở bước nạp dữ liệu ban đầu và **không sửa trên giao diện**; thay đổi đi theo bản phát hành mới. Riêng các mức do văn bản quy định thuộc nhóm ban hành được (mức phụ cấp chức vụ, thâm niên, đặc thù) thì Quản trị hệ thống ban hành mức mới theo ngày hiệu lực bằng lệnh `dqtv-catalog` (mục 12.7).

### 6.2 Danh mục, tham số quản lý trên giao diện

| Màn | Đường dẫn | Ai |
|---|---|---|
| Danh mục chương trình huấn luyện | `/training-programmes` | Cục DQTV (`AC-CUC`), Phòng Kế hoạch tổng hợp (`AC-PKH`) |
| Định mức chi (trợ cấp ngày công, phụ cấp Thôn đội trưởng) | `/tham-so/dinh-muc-chi` | Ban DQTV tỉnh (`AC-BDQt`) nhập, mức chờ duyệt; Bộ CHQS tỉnh (`AC-BCHt`) duyệt hoặc trả về. Chỉ mức đã duyệt mới có hiệu lực. Nhân viên Tài chính xã chỉ xem |
| Ngày nghỉ lễ | `/quan-tri/ngay-nghi-le` | Quản trị hệ thống (`AC-QTHT`) — mục 3.2 |

### 6.3 Danh mục gửi sang phân hệ di động

Hệ thống tự gửi sang phân hệ di động qua bộ trao đổi: danh mục đơn vị (để chọn đối tượng nhận) và danh mục khoá công khai kiểm mã QR điểm danh (phát lại mỗi khi tạo hoặc xoay khoá). Không cần thao tác của quản trị viên.

---

## 7. Quản trị nội dung ứng dụng di động

Tin tức và khảo sát gửi tới ứng dụng di động được soạn, duyệt, đăng ở **trang quản trị phân hệ di động**, chạy trên máy chủ phân hệ di động (vùng Internet), không ở web DQTV. Cán bộ đăng nhập bằng tài khoản realm `dqtv-m` (mục 4.9).

### 7.1 Ai soạn, ai duyệt

| Cấp | Soạn | Duyệt, đăng | Chỉ đọc |
|---|---|---|---|
| Xã | Trợ lý Tác huấn (`AC-TLTH`), Trợ lý Quân lực (`AC-TLQL`) | Chỉ huy trưởng (`AC-CHT`) | `AC-CTV`, `AC-PCHT`, `AC-CTVP`, `AC-NVQK`, `AC-NVVT`, `AC-NVTC` (tin tức) |
| Tỉnh | Phòng DQTV Bộ CHQS tỉnh (`AC-BDQt`) | Thủ trưởng Bộ CHQS tỉnh (`AC-BCHt`) | |
| Quân khu | Phòng DQTV quân khu (`AC-PDQqk`) | Tư lệnh quân khu (`AC-TLqk`) | |
| Cục | Phòng Kế hoạch Cục (`AC-PKH`) | Thủ trưởng Cục DQTV (`AC-CUC`) | |

Mỗi cán bộ chỉ thấy tin tức, khảo sát của **đúng đơn vị mình**; cấp trên không xem tin, khảo sát của cấp dưới. Khi soạn, chọn gửi tới toàn bộ hoặc một số đơn vị cấp dưới trực tiếp.

### 7.2 Tin tức

| Bước | Ai | Từ → đến |
|---|---|---|
| Soạn tin (kèm ảnh tải lên) | Người soạn | → Nháp |
| Sửa tin | Người soạn | Nháp |
| Gửi duyệt | Người soạn | Nháp → Chờ duyệt |
| Huỷ bản nháp | Người soạn | Nháp → Đã huỷ |
| Trả lại để sửa (kèm lý do) | Người duyệt | Chờ duyệt → Nháp |
| Duyệt và đăng | Người duyệt | Chờ duyệt → Đã đăng |
| Gỡ tin để sửa | Người duyệt | Đã đăng → Nháp |

Người soạn không tự đăng lại tin đã bị gỡ; tin phải qua duyệt lại.

### 7.3 Khảo sát

| Bước | Ai | Từ → đến |
|---|---|---|
| Soạn khảo sát | Người soạn | → Nháp |
| Sửa | Người soạn | Nháp |
| Gửi duyệt | Người soạn | Nháp → Chờ duyệt |
| Trả lại | Người duyệt | Chờ duyệt → Nháp |
| Duyệt và xuất bản | Người duyệt | Chờ duyệt → Đã xuất bản |
| Đóng khảo sát | Người duyệt, hoặc tự đóng khi hết hạn | Đã xuất bản → Đã đóng |

Người nhận là tài khoản chiến sĩ có trên phân hệ di động, điền qua ứng dụng. Kết quả khảo sát xem trên trang quản trị phân hệ di động, không chuyển về web DQTV.

---

## 8. Quản trị AI trên web DQTV

Các chức năng AI (hỏi đáp, gợi ý phân loại đơn thư, kho tri thức) chỉ chạy khi máy chủ đã nối các dịch vụ AI (Hướng dẫn cài đặt DQTV-MAN-H1, mục 5.3.4). Chưa nối thì màn quản trị AI báo "chưa nối dịch vụ quản trị AI", các chức năng nghiệp vụ khác chạy bình thường.

### 8.1 Màn Quản trị AI (vai `AC-QTAI`)

Đăng nhập tài khoản Quản trị AI: hệ thống mở thẳng màn **Quản trị AI** (`/quan-tri-ai`). Mọi thao tác thay đổi phải **ghi lý do** và được ghi vào **nhật ký quản trị**, không sửa, không xoá được. Một dải cảnh báo hiện ở đầu mọi tab khi có điều cần xử lý.

| Tab | Việc |
|---|---|
| **Công tắc** | Dừng khẩn hoặc chạy lại từng chức năng AI, hoặc công tắc tổng dừng toàn bộ. Đặt **ngưỡng độ tin cậy để tự chuyển đơn thư** (nhập phần trăm). Diễn tập dừng khẩn |
| **Cảnh báo** | Điều đang cần xử lý: dịch vụ không theo bản mới, bản chưa duyệt, chậm, lỗi, sự cố quá hạn. Số cảnh báo hiện trên tab và tiêu đề trang, tự cập nhật mỗi phút |
| **Chủ đề cấm** | Nội dung trợ lý AI không được trả lời dù kho có văn bản: thêm (tên, định nghĩa, câu ví dụ), sửa, tạm tắt, áp dụng lại, gỡ. Màn cho biết dịch vụ hỏi đáp đã theo danh sách mới chưa |
| **Giám sát** | Hàng chờ hỏi đáp của hai vùng (trong mạng quân sự, ngoài mạng): đang trả lời / số chỗ, đang chờ, thời gian chờ. Sử dụng và an toàn: số lượt hỏi, không trả lời được, thuộc chủ đề cấm, bị báo sai, chặn lộ lời dặn nội bộ, câu hỏi có dấu hiệu cài lệnh; điều được hỏi nhiều nhất. Xu hướng theo ngày. Ngưỡng cảnh báo và giới hạn |
| **Phiên bản** | Bản được duyệt của từng hệ AI (ngày đánh giá, hạn rà lại, nơi để tài liệu), so với bản các dịch vụ đang chạy |
| **Sự cố** | Mở, cập nhật, khoanh vùng, đóng sự cố AI (đóng phải có nguyên nhân); không xoá. Xuất Excel từng sự cố hoặc theo kỳ để báo cáo |
| **Nhật ký hội thoại** | Danh sách cuộc hỏi đáp trên web, chỉ mô tả, không nội dung. Xem một cuộc phải ghi lý do trước; câu hỏi bị che trừ khi chọn hiện, số điện thoại và thư điện tử luôn bị che |
| **Nhật ký quản trị** | Mọi thao tác quản trị AI, mới trước, lật trang. Nút **soát chuỗi băm** kiểm nhật ký không bị sửa từ dòng đầu |

### 8.2 Kho tri thức AI

Nhóm **Kho tri thức AI** trên rãnh web DQTV:

| Màn | Ai | Việc |
|---|---|---|
| **Văn bản trong kho tri thức AI** (`/kho-tri-thuc-ai`) | Văn thư Cục (`AC-NVVTc`) | Tải văn bản pháp luật lên, xét bản đọc, trình |
| | Phòng Kế hoạch tổng hợp (`AC-PKH`) | Duyệt cho AI dùng; gỡ |
| | Cục DQTV (`AC-CUC`) | Xem |
| | Quản trị kho tri thức AI (`AC-QTKT`) | Xem, để chọn văn bản khi xét báo sai |
| **Câu trả lời AI bị báo sai** (`/kho-tri-thuc-ai/bao-sai`) | Quản trị kho tri thức AI (`AC-QTKT`) | Xét câu trả lời người dùng báo sai: đính chính kèm câu căn cứ ở bản gốc, rút văn bản để sửa bản đọc, hoặc đóng |

---

## 9. Vận hành bộ trao đổi dữ liệu

Chạy ở thư mục của bộ trao đổi, bằng dịch vụ `xchg-tool` (đăng nhập cơ sở dữ liệu bằng vai có quyền vận hành):

| Lệnh | Việc |
|---|---|
| `docker compose --profile lenh run --rm xchg-tool status` | Con trỏ hai chiều (đã kéo, đã đẩy), độ dài hàng gói, số gói cách ly còn mở, tài khoản |
| `… xchg-tool held [--since <thời-điểm-ISO>]` | Danh sách gói đang bị giữ (cách ly) cùng lý do |
| `… xchg-tool verify-chain [--from <N>]` | Kiểm chuỗi băm của nhật ký gói; báo đúng dòng bị sửa nếu có |
| `… xchg-tool release <mã-cách-ly> --note "<lý do>" [--by <tên>]` | Thả gói bị giữ vì chưa có nơi nhận hoặc nơi nhận lỗi: định tuyến lại, gọi lại tiếp nhận |
| `… xchg-tool replay-out <seq>` | Đẩy lại chiều ra từ số thứ tự `<seq>` (phía ngoài bỏ trùng theo mã gói) |

**Khi bộ trao đổi tự dừng một chiều** (ba chữ ký sai liên tiếp ở chiều vào; phía kia từ chối lô hoặc báo trùng tệp ở chiều ra): xem nhật ký dịch vụ `exchange`, xử lý nguyên nhân, rồi khởi động lại `docker compose restart exchange`. Trạng thái dừng chỉ giữ trong bộ nhớ; khởi động lại là bật lại.

Tệp đính kèm chiều vào được kiểm **mã băm**; bộ trao đổi không quét mã độc. Tệp không lấy được đúng byte được đánh dấu "bị chặn", gói vẫn vào và người xử lý thấy tệp bị chặn.

**Số đo** (định dạng Prometheus) ở `/metrics` cổng 9464 trong mạng trung tâm của compose; `/healthz` để giám sát sống.

---

## 10. Sao lưu và khôi phục

Dữ liệu cần sao lưu, cách sao lưu và khôi phục bằng công cụ chuẩn của PostgreSQL và MinIO: Hướng dẫn cài đặt DQTV-MAN-H1, mục 9.

Lịch gợi ý cho quản trị viên lập:

| Đối tượng | Gợi ý |
|---|---|
| Cơ sở dữ liệu nghiệp vụ `dqtv`, cơ sở dữ liệu `keycloak` của máy chủ DQTV | Hằng ngày, giữ nhiều bản; thêm một bản trước mỗi lần nâng phiên bản |
| Kho tệp MinIO máy chủ DQTV | Hằng ngày (đồng bộ thêm phần mới) |
| Cơ sở dữ liệu phân hệ di động, bộ trao đổi | Hằng ngày |
| Tệp `.env`, thư mục khoá `secrets/` | Mỗi lần thay đổi, giữ trong kho khoá của Bên A |

Diễn tập khôi phục định kỳ trên một máy riêng, kiểm theo Hướng dẫn cài đặt DQTV-MAN-H1, mục 8.

---

## 11. Xem và trích xuất nhật ký

### 11.1 Nhật ký chạy của các dịch vụ

Mọi dịch vụ ghi nhật ký ra đầu ra chuẩn của container. Xem và trích xuất bằng Docker:

```bash
# máy chủ DQTV
docker compose -f docker-compose.deploy.yml logs --since 24h app > app-$(date +%F).log
docker compose -f docker-compose.deploy.yml logs --since 24h keycloak > keycloak-$(date +%F).log
# phân hệ di động
docker compose logs --since 24h mobile-server > mobile-server-$(date +%F).log
# bộ trao đổi (mỗi dòng một bản ghi JSON, không ghi nội dung gói)
docker compose logs --since 24h exchange > exchange-$(date +%F).log
```

Muốn giữ nhật ký lâu dài hoặc chuyển về hệ thống giám sát tập trung, cấu hình trình ghi nhật ký (*logging driver*) của Docker trên máy chủ theo hạ tầng của Bên A.

### 11.2 Lịch sử nghiệp vụ trên từng hồ sơ

Mỗi bước nghiệp vụ được ghi vào nhật ký sự kiện của hệ thống, không sửa, không xoá. Màn chi tiết của mỗi hồ sơ có khối **Dòng thời gian** cho biết hồ sơ sinh ra lúc nào, từng bước ai làm, lúc nào. Người xem chỉ thấy hồ sơ trong phạm vi của mình.

### 11.3 Nhật ký quản trị AI

- Tab **Nhật ký quản trị** của màn Quản trị AI: mọi thao tác dừng, chạy lại, đổi ngưỡng, chủ đề cấm, mở xem hội thoại; nút soát chuỗi băm.
- Tab **Sự cố**: xuất Excel từng sự cố hoặc theo kỳ.
- Tab **Nhật ký hội thoại**: xem có ghi lý do.

### 11.4 Nhật ký gói trao đổi

Nhật ký gói của bộ trao đổi (`xchg.package_log`) ghi từng gói đã kiểm, đã áp, đã đẩy theo chuỗi băm. Kiểm tính toàn vẹn bằng `xchg-tool verify-chain`; xem gói đang bị giữ bằng `xchg-tool held` (mục 9).

### 11.5 Nhật ký đăng nhập (Keycloak)

Keycloak lưu sự kiện đăng nhập và sự kiện quản trị khi được bật: realm → *Realm settings → Events* → *User events settings* và *Admin events settings* → bật *Save events*, đặt thời hạn lưu. Xem ở *Events* của realm. Làm cho cả realm `dqtv` và `dqtv-m`.

---

## 12. Cấu hình quy trình, quy tắc nghiệp vụ, nhắc hạn, lịch báo cáo

Phụ lục 01 (mục I, đoạn "Cấu hình bằng tệp") yêu cầu hướng dẫn quản trị phải có ba nội dung:
- mô tả đầy đủ cấu trúc tệp cấu hình;
- ví dụ cho từng dòng của bảng Danh mục chức năng cấu hình, trừ dòng 4 và dòng 7;
- bộ kiểm tra tính hợp lệ của tệp, lệnh áp dụng và lệnh quay lui có ghi nhật ký.

Mục này trình bày các nội dung ấy cho **dòng 1** (quy trình phê duyệt nhiều cấp), **dòng 2** (quy trình, quy tắc theo phiên bản, gắn căn cứ và ngày hiệu lực), **dòng 3** (hạn xử lý, quá hạn, báo cấp trên) và **dòng 5** (lịch tự tạo báo cáo định kỳ). Mục 12.8 và 12.9 trình bày tệp cấu hình của **dòng 3** (báo cấp trên khi việc quá hạn) và **dòng 5** (lịch tự tạo báo cáo định kỳ). Nội dung chưa có trong bản này kê ở mục 12.11.

Ba tài liệu kèm theo, cùng thư mục với tài liệu này:

| Tệp kèm | Nội dung |
|---|---|
| `DQTV-ADM-H1-v1.1-PL-A-danh-muc-buoc.md` | **Phụ lục A — Danh mục bước cấu hình được.** Mỗi quy trình, mỗi bước: bật/tắt được không, người xử lý giao được, chặng đến được đặt, tự chuyển được không, hạn gốc, trường "đủ trường bắt buộc" soát, bước hệ, lý do khoá. Kèm bảng mã vai của hệ theo cấp và bảng thẩm quyền |
| `DQTV-ADM-H1-v1.1-PL-B-truong-dieu-kien.md` | **Phụ lục B — Trường dùng làm điều kiện.** Mỗi hồ sơ: tên trường, kiểu, nghĩa, phép dùng được |
| `DQTV-ADM-H1-v1.1-mau/` | **Sáu bộ tệp mẫu** dùng trong mục 12.10 |

### 12.1 Cấu hình được gì, không cấu hình được gì

Tệp cấu hình làm được hai việc:
- **chỉnh các bước đã lập trình sẵn**;
- **thêm bước thuộc các loại đã lập trình sẵn**: duyệt, chuyển tiếp lên cấp trên, lấy ý kiến, gửi thông báo, trả lại, từ chối (mục 12.3).

Tệp không tạo được **loại** bước, chặng, phép so sánh, loại trường hay luật mới. Những việc ấy là việc lập trình, nằm ngoài phạm vi cấu hình.

| Việc | Khoá trong tệp | Giới hạn |
|---|---|---|
| Tắt bước (bỏ bước khỏi luồng) | `enabled: false` | Chỉ tắt được bước mà Phụ lục A ghi "Bật/tắt: ✓". Phụ lục A ghi lý do khoá của từng bước. Các bước sau không tắt được:<br>• bước tạo hồ sơ;<br>• bước hệ;<br>• bước theo cấp, ví dụ `…ByProvince`, `…ByMilitaryRegion`. Hồ sơ qua cấp nào do **bảng thẩm quyền** chọn (dòng cuối bảng này);<br>• bước mà màn hình vẽ nút không theo danh sách bước;<br>• bước khởi động một bước hệ, ví dụ trình ký. Tắt bước ấy thì hồ sơ kẹt. |
| Bật lại bước (đưa bước có sẵn vào luồng) | `enabled: true` | Như trên |
| Sắp xếp bước, bớt cấp xử lý | `to: <chặng>` | Chỉ đặt **chặng đến** tới một chặng **sau** chặng đến hiện có, tức là bỏ qua chặng giữa. Phụ lục A ghi các chặng được đặt. Chặng đi bị khoá. Bước trả lại và bước từ chối bị khoá chặng đến. |
| Đổi người xử lý | `role: <vai>` | Nhận một trong hai:<br>• một vai của quy trình (tên ghi trong Phụ lục A cho bước ấy, ví dụ `operator`);<br>• mã một vai của hệ ở cùng cấp quy trình chạy, ví dụ `AC-TLQL` cho quy trình cấp xã. Dùng khi luật giao bước cho người mà quy trình chưa có tên.<br>Không nhận vai cấp khác, không nhận vai quản trị. |
| Thêm điều kiện để bước được làm | `when: [...]` | Điều kiện đặt trên trường của hồ sơ (Phụ lục B) hoặc là điều kiện dựng sẵn |
| Lời nhắc khi chưa đủ điều kiện | `message: "..."` | Chỉ dùng kèm `when`, trên bước không tự chuyển |
| Cho bước tự chuyển khi đủ điều kiện | `auto: true` + `when` | Chỉ bước mà Phụ lục A ghi "Tự chuyển: ✓", tức bước không cần người nhập liệu |
| Hạn xử lý của bước kế tiếp | `deadline: { workingDays: N }` | Chỉ bước vốn đã có hạn (cột "Hạn gốc" của Phụ lục A). N là số nguyên ≥ 1, đếm theo ngày làm việc, trừ ngày nghỉ lễ (mục 3.2) |
| **Thêm bước** (thêm một cấp duyệt, thêm bên cho ý kiến, thêm thông báo, thêm lối trả lại hoặc từ chối) | `kind`, `label`, `from`, `role`, `before`, `to`, `when` | Chỉ sáu loại đã lập trình (mục 12.3) |
| Đổi người ký văn bản của một quy trình | `signer: <vai>` ở bước trình ký | Chỉ bước trình ký (`request…Signature`), mục 12.3 |
| **Đổi số cấp duyệt theo chuỗi cấp khi luật đổi thẩm quyền** (xã → tỉnh → quân khu → Cục) | `authority: [{ effective, basis, set }]` | Chỉ các quy trình mà Phụ lục A ghi có bảng thẩm quyền. Mỗi dòng chỉ chọn giá trị đã có bộ bước (mục 12.4) |

Ba điều không viết trong tệp cấu hình quy trình:
- **Con số, danh sách của văn bản** (mức phụ cấp, độ tuổi, thời hạn, định mức…). Chúng thuộc **danh mục dùng chung**, ban hành bằng lệnh `dqtv-catalog` (mục 12.7). Tệp cấu hình chỉ giữ luồng bước, người làm và thẩm quyền.
- **Tên bước (chữ trên nút).** Chữ trên nút do từng màn hình quy định.
- **Bước hệ.** Phụ lục A đánh dấu "bước hệ" những bước không có nút: hệ chạy chúng khi có chuyện xảy ra trước, ví dụ văn bản đã ký được phát hành hay đến hạn. Bước hệ không tắt được. Muốn bỏ một bước hệ thì tắt bước người làm khởi động nó, nếu Phụ lục A cho phép.

### 12.2 Cách viết tệp

Mỗi quy trình viết một tệp `<tên>.yaml`. Tên quy trình và tên bước lấy từ Phụ lục A. Bước nào không ghi trong tệp thì chạy đúng như khai báo gốc. Khoá nào không ghi cũng giữ như gốc.

```yaml
# mau/bo-1/position-allowance-sheet.yaml
process: positionAllowanceSheet
effective: 2026-12-01                 # ngày hiệu lực của văn bản làm căn cứ
basis: "Quyết định số …/QĐ-BCH …"     # văn bản làm căn cứ
steps:
  - action: submitAllowanceSheet      # trình bảng: bảng tới thẳng "Đã duyệt, chờ chi"
    to: APPROVED
  - action: approveAllowanceSheet     # bỏ cấp Chỉ huy trưởng duyệt
    enabled: false
  - action: cancelAllowanceSheet      # chỉ huỷ được bảng đã ghi chú lý do
    when:
      - { field: note, op: has }
    message: Ghi chú lý do vào bảng trước khi huỷ
```

```yaml
# mau/bo-1/ad-hoc-report.yaml
process: ad-hoc-report
effective: 2026-12-01
basis: "Quyết định số …/QĐ-BCH …"
steps:
  - action: acceptAdHocReport         # cấp trên tiếp nhận báo cáo: Chỉ huy làm thay trợ lý
    role: commander
```

```yaml
# mau/bo-2/position-allowance-sheet.yaml
process: positionAllowanceSheet
effective: 2026-12-01
basis: "Quyết định số …/QĐ-BCH …"
steps:
  - action: approveAllowanceSheet     # bảng ≤ 1.000.000đ tự được duyệt khi trình; bảng lớn hơn vẫn chờ người duyệt
    auto: true
    when:
      - { field: totalAmount, op: between, max: 1000000 }
```

Thao tác minh hoạ trong từng bộ mẫu:

| Thao tác | Bộ mẫu |
|---|---|
| Tắt bước; sắp xếp bước (đặt chặng đến); bớt một cấp duyệt trong quy trình | 1 |
| Đổi người xử lý | 1, 6 |
| Điều kiện "có giá trị" | 1 |
| Điều kiện "trong khoảng" (bỏ một đầu); tự chuyển khi đủ điều kiện | 2 |
| Điều kiện "chưa có giá trị", "thuộc danh sách" | 3 |
| Điều kiện dựng sẵn: đủ ý kiến các cấp, quá thời hạn xử lý, hồ sơ đủ trường bắt buộc | 3 |
| Đổi hạn xử lý | 3 |
| Đổi số cấp duyệt theo chuỗi cấp khi luật đổi thẩm quyền | 4 |
| Sắp xếp thứ tự các bước trong cùng một chặng | 5 |

#### Toàn bộ từ khoá của tệp

| Khoá | Đặt ở | Nghĩa |
|---|---|---|
| `process` | đầu tệp | tên quy trình (Phụ lục A) |
| `effective`, `basis` | đầu tệp | ngày hiệu lực và căn cứ của phiên bản quy trình; bắt buộc khi tệp có đổi bước (mục 12.4) |
| `steps` | đầu tệp | danh sách bước muốn chỉnh, có thể để `[]` |
| `action` | mỗi bước | tên bước (Phụ lục A), hoặc tên bước mới do Bên A đặt |
| `enabled` | bước | `false` là tắt, `true` là bật |
| `to` | bước | chặng đến |
| `role` | bước | người xử lý: tên vai của quy trình, hoặc mã vai của hệ ở cùng cấp (`AC-…`) |
| `when` | bước | danh sách điều kiện, kết bằng VÀ |
| `field`, `op`, `values`, `min`, `max` | điều kiện | trường; phép (`has`, `empty`, `in`, `between`); danh sách giá trị; hai cận |
| `preset`, `fields` | điều kiện | điều kiện dựng sẵn (`allOpinionsIn`, `overdue`, `requiredFieldsComplete`); trường riêng nếu muốn |
| `message` | bước | lời nhắc khi chưa đủ điều kiện |
| `auto` | bước | `true` là tự chuyển khi `when` đúng |
| `deadline: { workingDays: N }` | bước | hạn xử lý |
| `kind`, `label`, `from`, `before` | bước mới | loại bước, tên việc, chặng mở bước, bước phải chờ (mục 12.3) |
| `signer` | bước trình ký | người ký văn bản (mục 12.3) |
| `authority` | đầu tệp | các phiên bản bảng thẩm quyền (mục 12.4) |
| `effective`, `basis`, `set`, `note` | phiên bản thẩm quyền | ngày hiệu lực, căn cứ, dòng đổi, ghi chú |

Bộ kiểm từ chối mọi khoá khác và chỉ đúng chỗ sai.

#### Điều kiện (`when`)

`when` là một danh sách. Điều kiện chỉ đúng khi **mọi** điều kiện trong danh sách đều đúng. Trường dùng được và phép dùng được cho từng trường: Phụ lục B.

| Phép | Nghĩa | Ví dụ |
|---|---|---|
| `has` | Trường có giá trị (số 0 vẫn tính là có) | `{ field: note, op: has }` |
| `empty` | Trường trống | `{ field: returnReason, op: empty }` |
| `in` | Giá trị thuộc danh sách | `{ field: source, op: in, values: [TREN_CAP, MUA_SAM] }` |
| `between` | Trong khoảng, tính cả hai đầu. Chỉ dùng cho trường số và trường ngày. Được bỏ một đầu | `{ field: totalAmount, op: between, max: 1000000 }` |

Điều kiện dựng sẵn:

| Điều kiện | Nghĩa | Cách viết |
|---|---|---|
| `overdue` | **Quá thời hạn xử lý.**<br>• Không kê `field`: hạn xử lý của hồ sơ đã qua. Hạn ấy do hệ đặt khi một bước có hạn chạy (`deadline`). Hồ sơ không có hạn thì không bao giờ quá hạn.<br>• Kê `field`: xét một ngày hạn khác của hồ sơ. Trường ấy phải là kiểu ngày. | `{ preset: overdue }`<br>`{ preset: overdue, field: requestDueAt }` |
| `requiredFieldsComplete` | **Hồ sơ đủ trường bắt buộc.**<br>• Không kê `fields`: hệ soát đúng các trường Phụ lục A ghi cho chính bước này (cột "Đủ trường bắt buộc soát").<br>• Kê `fields`: hệ soát đúng các trường ấy. | `{ preset: requiredFieldsComplete }`<br>`{ preset: requiredFieldsComplete, fields: [a, b] }` |
| `allOpinionsIn` | **Đủ ý kiến các cấp.**<br>• Không kê `fields`: hệ soát đủ các ý kiến mà các bước ghi ý kiến của quy trình ghi vào hồ sơ. Ví dụ bổ nhiệm chỉ huy cần ý kiến Chủ tịch UBND xã và ý kiến Bộ CHQS tỉnh.<br>• Kê `fields`: hệ soát đúng các trường ấy. | `{ preset: allOpinionsIn }`<br>`{ preset: allOpinionsIn, fields: [chairmanConsent] }` |

**Với bước không tự chuyển**, `when` là điều kiện để làm bước. Chưa đủ điều kiện thì việc ấy vẫn hiện ở hàng việc của hồ sơ nhưng **bị khoá, kèm lời nhắc**. Lời nhắc lấy từ `message`, không có thì hệ tự soạn, ví dụ *Chưa đủ điều kiện: «note» phải có giá trị*. Gọi thẳng bước cũng bị từ chối.

#### Tự chuyển (`auto: true`)

Với bước tự chuyển, `when` là **điều kiện để hệ tự chạy bước** và không chặn người. Khi điều kiện chưa đúng, người có vai vẫn làm bước bằng tay như cũ. Ví dụ ở bộ mẫu 2: bảng lớn hơn 1.000.000đ vẫn chờ Chỉ huy trưởng duyệt.

Hệ xét điều kiện vào hai lúc:
- ngay sau mỗi bước người dùng làm trên hồ sơ. Kết quả bước ấy kể ra bước hệ vừa tự chạy;
- mỗi giờ một lần, cho những điều kiện tự đúng theo thời gian, như `overdue`.

Bước tự chạy vẫn qua đủ các cửa kiểm như bước người bấm. Nếu bị từ chối vì nghiệp vụ, lượt sau hệ xét lại.

#### Sắp xếp bước

Mỗi bước đã lập trình sẵn có đầu vào và đầu ra cố định, ghi trong Phụ lục A:

| | Đầu vào: bước cần có | Đầu ra: bước tạo ra |
|---|---|---|
| Vị trí | hồ sơ đang ở chặng nào (cột chặng đi) | hồ sơ sang chặng nào, hoặc đứng yên (cột "Chặng đến được đặt") |
| Dữ liệu | trường phải có giá trị (cột "Đủ trường bắt buộc soát", cộng điều kiện `when`) | trường bước ghi (cột "Ghi trường") |

Một cách sắp xếp hợp lệ khi **đầu vào của mọi bước được các bước đứng trước đáp ứng**. Có ba cách sắp xếp:

1. **Bỏ qua chặng giữa** bằng `to: <chặng sau>` (bộ mẫu 1).
2. **Xếp thứ tự các bước cùng đứng một chặng.** Bước đi sau thêm `when` chờ trường mà bước đi trước ghi (bộ mẫu 5). Phụ lục A kê dưới mỗi quy trình những bước "xếp thứ tự được trong cùng chặng".

   ```yaml
   # mau/bo-5/command-tenure.yaml — Bộ CHQS tỉnh chỉ cho ý kiến sau khi đã có ý kiến Chủ tịch UBND xã
   steps:
     - action: recordTenureProvinceConsent
       when:
         - { field: chairmanConsentAt, op: has }     # trường do bước recordTenureChairmanConsent ghi
       message: Phải có ý kiến của Chủ tịch UBND xã trước khi Bộ CHQS tỉnh cho ý kiến
   ```

3. **Bật, tắt bước.**

Cấu hình không đổi chỗ được **hai bước chuyển chặng** (trình lên cấp trên, tiếp nhận, phát hành…). Bước sau cần hồ sơ ở đúng chặng bước trước tạo ra, và màn hình, báo cáo đọc theo nghĩa của chặng. Việc ấy là việc lập trình.

**Một dòng cấu hình đổi cả một đoạn quy trình**, không chỉ một bước:

| Thay đổi | Đoạn bị ảnh hưởng |
|---|---|
| Thêm điều kiện chờ cho một bước cùng chặng | Cả chặng: bước ấy dời xuống sau. Nếu nó là bước đưa hồ sơ đi tiếp thì mọi hồ sơ ở chặng phải xong bước kia trước |
| Tắt một bước | Bước ấy và phần đứng sau nó: hồ sơ phải còn đường khác đi tiếp |
| Đặt chặng đến xa hơn | Mọi chặng nằm giữa: các bước ở đó bị bỏ qua |
| Đổi một dòng bảng thẩm quyền | Cả một cấp: thêm hoặc bớt nguyên bộ bước của cấp ấy |
| Đổi người xử lý | Bước ấy, kèm mọi nơi đi theo người làm bước: nút trên màn, hàng việc, lời nhắc hạn |

### 12.3 Thêm bước mới; đổi người ký

**Thêm bước.** Một bước có khoá `kind` là bước **mới**: hệ ghép thêm vào quy trình một bước thuộc một trong sáu loại đã lập trình. Tên bước (`action`) do Bên A đặt: viết liền, bắt đầu bằng chữ thường, không trùng bước nào của hệ.

| Loại (`kind`) | Việc người xử lý làm | Khoá bắt buộc | Lối của hồ sơ |
|---|---|---|---|
| `duyet` | Đồng ý, ghi nội dung nếu muốn | `before` | Bước `before` chờ tới khi có đồng ý |
| `chuyen-tiep` | Cấp trên đồng ý (thêm một cấp duyệt) | `before` | Như trên |
| `lay-y-kien` | Ghi ý kiến: nhất trí; nhất trí có điều kiện (ghi điều kiện); không nhất trí (ghi lý do) | `before` | Bước `before` chờ tới khi có ý kiến; người quyết định đọc nội dung ý kiến |
| `thong-bao` | Xác nhận đã xem thông báo | — | Không giữ chân bước nào |
| `tra-lai` | Trả lại hồ sơ, ghi lý do | `to` | Hồ sơ về chặng `to` |
| `tu-choi` | Từ chối hồ sơ, ghi lý do | `to` | Hồ sơ về chặng `to` |

Không khai bước trình ký và bước ký mới. Dùng bước trình ký có sẵn của quy trình: bật/tắt, đổi người, `signer`.

| Khoá | Nghĩa |
|---|---|
| `kind` | một trong sáu loại trên |
| `label` | tên việc như cán bộ thấy ở hàng việc |
| `from` | (các) chặng của hồ sơ mở bước mới |
| `role` | người xử lý: tên vai của quy trình, hoặc mã vai của hệ ở cùng cấp (bảng "Mã vai của hệ theo cấp" trong Phụ lục A) |
| `before` | bước phải chờ bước mới xong. Là một trong hai:<br>• một bước có sẵn do người bấm, chạy từ chặng `from`;<br>• một bước mới khác, dùng để xếp thứ tự hai bước mới. |
| `to` | chặng hồ sơ về. Chỉ dùng cho `tra-lai`, `tu-choi`. Chọn trong các chặng mà bước trả lại hoặc từ chối có sẵn của quy trình đưa về |
| `deadline: { workingDays: N }` | hạn xử lý của bước mới |
| `when` | **điều kiện áp bước mới**: cùng cách viết, cùng bốn phép và ba điều kiện dựng sẵn như `when` của bước có sẵn |

Ví dụ:

```yaml
# Luật mới: lập trung đội, đại đội phải có ý kiến cơ quan chính trị tỉnh trước khi trình ký quyết định;
# lập tiểu đội chỉ cần thông báo cho cơ quan chính trị.
process: organisationEstablishment
effective: 2027-01-01
basis: "Thông tư … (giả định cho ví dụ)"
steps:
  - action: yKienChinhTri
    kind: lay-y-kien
    label: "Cơ quan chính trị tỉnh cho ý kiến"
    from: [VALIDATED]
    before: requestEstablishmentDecisionSignatureByProvince
    role: AC-PCTt
    deadline: { workingDays: 5 }
    when:
      - { field: echelon, op: in, values: [platoon, company] }
  - action: baoChinhTri
    kind: thong-bao
    label: "Báo cơ quan chính trị tỉnh: đề nghị thành lập tiểu đội"
    from: [VALIDATED]
    role: AC-PCTt
    when:
      - { field: echelon, op: in, values: [squad] }
```

Cách bước mới chạy:
- **Tệp áp cho mọi hồ sơ của quy trình.** Luật khác nhau theo loại đơn vị, cấp, quy mô… thì viết thành điều kiện `when` trên trường của hồ sơ, như ví dụ trên. Hồ sơ không thoả `when` thì bước mới **không áp** cho hồ sơ ấy: bước không mở, không giữ chân bước nào, và bước mới đứng sau nó vẫn mở bình thường.
- Hệ xét `when` khi hồ sơ vào chặng `from`, và khi bước mới đứng trước làm xong.
- Bước mới hiện ở màn **Việc của tôi**, khung "Ý kiến, duyệt bổ sung", cho đúng người giữ vai. Bước có sẵn bị giữ chân thì bị khoá, kèm lời "còn chờ «tên bước mới» — «vai» đang giữ".
- Mỗi bước mới mở ra mang dấu phiên bản của bộ tệp đã sinh ra nó (mục 12.4).

**Đổi người ký.** Văn bản đi của mọi quy trình ký ở bước ký chung theo cấp. Khi luật đổi người ký văn bản của **một** quy trình, ghi `signer` ở bước trình ký của quy trình ấy:

```yaml
process: provision-demand
effective: 2027-01-01
basis: "…"
steps:
  - action: requestProvisionDemandSignature
    signer: AC-PCHT        # tên vai của quy trình, hoặc mã vai của hệ ở cùng cấp
```

**Thẩm quyền thành lập tổ chức Dân quân tự vệ** (cấp nào quyết định thành lập loại tổ chức nào) đọc từ bảng thẩm quyền ký trong danh mục dùng chung (mục 12.7). Không viết thẩm quyền này trong tệp quy trình.

### 12.4 Phiên bản quy trình, bảng thẩm quyền, dấu phiên bản trên hồ sơ (dòng 2)

#### Căn cứ và ngày hiệu lực

Tệp nào có đổi bước (`steps` không rỗng) phải ghi ở **đầu tệp** hai khoá `effective` và `basis`. Đó là ngày hiệu lực và văn bản làm căn cứ của **phiên bản quy trình** ấy. Văn bản làm căn cứ có thể là văn bản quy phạm (luật, nghị định, thông tư) hoặc văn bản chỉ đạo, quyết định của cấp có thẩm quyền.

- Thiếu một trong hai khoá thì bộ kiểm báo lỗi và không áp.
- **Ngày hiệu lực ở tương lai thì khai trước được.** Có văn bản là áp ngay được: hệ ghi **lịch**, giữ nguyên bộ đang dùng, và tự áp đúng ngày (mục 12.5).
- Căn cứ và ngày hiệu lực hiện trong lệnh so sánh, được lưu trong phiên bản cấu hình và ghi vào dấu phiên bản của từng hồ sơ.
- Tệp chỉ có bảng thẩm quyền (`steps: []`) không ghi hai khoá này ở đầu tệp: mỗi phiên bản trong `authority` đã có căn cứ và ngày hiệu lực riêng.

#### Bảng thẩm quyền: khi luật đổi, đổi số cấp hồ sơ đi qua

Hồ sơ đi qua mấy cấp không do bước quyết định mà do **luật thẩm quyền**: chức vụ nào ai bổ nhiệm, hình thức khen nào ai quyết định, khoản nào của Điều 35 được kỷ luật ai. Mỗi quy trình có thẩm quyền theo luật có **một** bảng thẩm quyền. Phụ lục A, mục "Bảng thẩm quyền", kê đủ các dòng và giá trị chọn được.

| Quy trình (`process`) | Bảng | Dòng | Giá trị | Áp theo |
|---|---|---|---|---|
| `commandTenure` | cấp quyết định bổ nhiệm, miễn nhiệm chỉ huy | nhóm chức vụ (4) | `commune`, `province`, `region` | ngày lập hồ sơ |
| `award` | người quyết định khen thưởng | hình thức khen (18) | 6 người quyết định | ngày lập hồ sơ đề nghị |
| `discipline` | thẩm quyền kỷ luật theo Điều 35 | `<khoản>.<hình thức>` (35) | danh sách chức vụ người vi phạm (rỗng là không có thẩm quyền) | ngày xử lý bước (trình, ký) |

Khi một văn bản đổi thẩm quyền, Bên A **thêm một phiên bản** vào khoá `authority` của tệp quy trình ấy:

```yaml
# mau/bo-4/command-tenure.yaml
process: commandTenure
steps: []
authority:
  - effective: 2026-01-01                       # ngày hiệu lực của văn bản
    basis: "Luật sửa đổi …, Điều …, khoản …"     # văn bản làm căn cứ
    set:                                         # CHỈ ghi dòng đổi
      company-squadron-commander: region         # đại đội: tỉnh tự quyết → trình quân khu
    note: "…"                                    # tuỳ chọn
```

- **Số cấp đổi theo.** Trong ví dụ trên, trước đây Bộ CHQS tỉnh mở hồ sơ đại đội trưởng và tự quyết định, tức một cấp. Sau ngày hiệu lực, hồ sơ đi hai cấp: tỉnh lập tờ trình gửi quân khu; quân khu tiếp nhận, trình ký, Tư lệnh ký, văn thư quân khu phát hành.
- **Hồ sơ đang dở không đổi đường.** Với bổ nhiệm và khen thưởng, hệ áp theo ngày lập hồ sơ: hồ sơ lập trước ngày hiệu lực đi tiếp theo luật cũ tới hết. Với kỷ luật, hệ áp theo ngày xử lý từng bước.
- **Nhiều lần đổi.** Mỗi lần luật đổi, thêm một phiên bản với ngày hiệu lực khác. Các phiên bản chồng lên bảng mặc định theo thứ tự ngày. Có thể khai trước một phiên bản có ngày hiệu lực trong tương lai.
- **Giới hạn.** Chỉ chọn được những giá trị quy trình đã có bộ bước. Thêm một cấp chưa có bộ bước là việc lập trình.

#### Hồ sơ ghi lại phiên bản đã áp

Mỗi hồ sơ mang **dấu phiên bản** trong lịch sử của nó: dòng "Áp phiên bản cấu hình, quy tắc" trên dòng thời gian hồ sơ (mục 11.2). Dấu ghi:
- căn cứ và ngày hiệu lực của phiên bản quy trình đang chạy;
- mã băm của bộ tệp cấu hình đang chạy lúc xử lý. Đối chiếu với lệnh `log` sẽ ra số phiên bản, người áp và thời điểm áp;
- các phiên bản bảng thẩm quyền đã áp cho hồ sơ: ngày hiệu lực và căn cứ.

Hệ ghi dấu ở bước đầu tiên của hồ sơ, và chỉ ghi dấu mới **khi phiên bản đổi**. Mọi bước nằm sau một dấu chạy theo đúng phiên bản dấu ấy ghi. Dấu ghi cùng giao dịch với bước, nên không có bước nào đã ghi mà thiếu dấu.

### 12.5 Áp dụng, lên lịch, lùi lại, so sánh, nhật ký

Áp dụng nghĩa là **ghi phiên bản mới, rồi khởi động lại ứng dụng**. Hệ đang chạy giữ bộ cấu hình cũ cho tới khi khởi động lại.

Bộ tệp đang dùng nằm trên ổ riêng `dqtv-config` của dịch vụ `app`, đặt bằng biến `DQTV_CONFIG_DIR=/app/cau-hinh-quy-trinh`. Ổ này nằm ngoài ảnh, nên nâng cấp ảnh không làm mất cấu hình. Ổ rỗng thì hệ chạy đúng như khai báo gốc.

Tệp quy trình nằm ở gốc bộ tệp. Hai tệp nền dòng 3 và dòng 5 nằm ở thư mục con `nen/`: `nen/overdue-escalation.yaml`, `nen/reporting-cadence.yaml` (mục 12.8, 12.9). Mọi lệnh dưới đây áp cho cả hai loại, cùng một phiên bản.

Bộ tệp được lưu và quản lý phiên bản trên **GitLab của Bên A**, trong một kho riêng cho cấu hình. Khi áp từ một bản sao Git của kho ấy, nhật ký ghi kèm **mã commit**, nên mỗi phiên bản nối về được đúng commit trên GitLab.

```sh
# 0. Lấy bộ tệp từ GitLab của Bên A
git clone <kho cấu hình trên GitLab Bên A> bo-moi

# 1. Chép bộ tệp vào container và kiểm
#    (hoặc dán từng tệp vào màn Quản trị › Cấu hình quy trình › Kiểm thử tệp)
docker compose -f docker-compose.deploy.yml cp ./bo-moi app:/tmp/bo-moi
docker compose -f docker-compose.deploy.yml exec app node tools/dqtv-config.ts validate /tmp/bo-moi

# 2. Xem thay đổi so với bộ đang dùng
docker compose -f docker-compose.deploy.yml exec app node tools/dqtv-config.ts diff /tmp/bo-moi

# 3. Áp: kiểm lại, ghi phiên bản, thay tệp trong thư mục đang dùng
docker compose -f docker-compose.deploy.yml exec app node tools/dqtv-config.ts apply /tmp/bo-moi --by "Nguyễn Văn A" --note "Bỏ trình ký riêng báo cáo đột xuất"

# 4. Khởi động lại để áp dụng
docker compose -f docker-compose.deploy.yml restart app
```

- Bộ tệp **còn lỗi** thì `apply` không ghi gì, hệ vẫn chạy bộ cũ.
- Bộ tệp **có cảnh báo** thì `apply` dừng lại để người áp đọc. Đọc xong, muốn áp thì chạy lại kèm `--yes`.
- `--by` là bắt buộc. Mỗi lần áp hoặc lùi ghi vào hai chỗ:
  - một dòng nhật ký phiên bản, giữ nguyên văn từng tệp;
  - một dòng sổ kiểm toán, có chuỗi băm.

Các ví dụ dưới đây viết gọn `dqtv-config …`. Đầy đủ là `docker compose -f docker-compose.deploy.yml exec app node tools/dqtv-config.ts …`.

#### Văn bản có hiệu lực sau: lên lịch

Bộ tệp có `effective` ở tương lai thì `apply` **ghi lịch**, không thay bộ đang dùng:

```sh
dqtv-config apply /tmp/bo-moi --by "Nguyễn Văn A" --note "TT 01/2027"
#   ✅ Đã ghi lịch #4: 03:00 ngày 2027-01-01 hệ tự áp bộ tệp này (1 tệp, 3 thay đổi) rồi tự khởi động lại.
dqtv-config schedule                          # các lịch đang chờ (--all: cả lịch đã áp, đã huỷ)
dqtv-config cancel 4 --by "Nguyễn Văn A"      # huỷ lịch trước ngày ấy
dqtv-config run-due                           # áp ngay các lịch đã tới ngày, không chờ 03:00
```

- **03:00 giờ Việt Nam ngày hiệu lực**, ứng dụng tự áp các lịch đã tới ngày rồi tự khởi động lại. Nhật ký ghi người lên lịch kèm số lịch. Sổ kiểm toán ghi cả lần lên lịch, lần huỷ và lần áp.
- Nếu ứng dụng đang tắt đúng lúc 03:00, khi bật lên nó xét lại sau 30 giây: lịch đã tới ngày thì áp ngay rồi khởi động lại.
- Bộ tệp của lịch là **trọn bộ**, dựng trên bộ đang dùng lúc lên lịch. Nếu trong lúc chờ có người áp hoặc lùi bằng tay, tới ngày hệ **không tự áp**, vì áp vào sẽ xoá mất lần thay đổi chen giữa. Lịch vẫn chờ, và lệnh `schedule` ghi rõ lý do. Cách xử lý: huỷ lịch, rồi `apply` lại bộ tệp dựng trên bộ mới nhất. Áp bằng tay khi còn lịch chờ thì lệnh cảnh báo và đòi `--yes`.
- Hai văn bản nối nhau (A hiệu lực 01/01, B hiệu lực 01/02): lên lịch A trước, rồi lên lịch B với bộ tệp đã gồm cả A.
- Tắt việc tự áp bằng biến `DQTV_CONFIG_SCHEDULE=0`.

#### Lùi lại

```sh
dqtv-config rollback --by "Nguyễn Văn A"      # về bản trước
dqtv-config rollback 3 --by "Nguyễn Văn A"    # về phiên bản 3
dqtv-config rollback 0 --by "Nguyễn Văn A"    # về khai báo gốc
docker compose -f docker-compose.deploy.yml restart app
```

#### So sánh hai phiên bản

Mỗi bên so sánh là một thư mục, hoặc một phiên bản đã lưu `v<số>` (`v0` là khai báo gốc):

```sh
dqtv-config diff v5 v3              # bản 5 so với bản 3
dqtv-config diff /tmp/bo-moi v2
```

#### Nhật ký

```sh
dqtv-config log
```

Mỗi dòng nhật ký gồm: số phiên bản, thời điểm, áp hay lùi, người thực hiện, phiên bản bị thay, số tệp, số thay đổi, mã băm, mã commit Git. Dấu `*` sau mã commit nghĩa là có tệp sửa chưa commit.

#### Màn Quản trị › Cấu hình quy trình

Màn dành cho vai Quản trị hệ thống (`AC-QTHT`), có ba thẻ:
- **Đang chạy:** bộ đang chạy, kèm lời báo khi đã ghi phiên bản mới mà chưa khởi động lại. Có nhật ký phiên bản; mở từng bản xem được nguyên văn tệp, các thay đổi và commit Git; so sánh được hai phiên bản bất kỳ.
- **Kiểm thử tệp:** dán một tệp để kiểm. Thẻ này không ghi gì.
- **Danh mục bước:** nội dung của Phụ lục A, xem trên màn.

### 12.6 Bộ kiểm tra hợp lệ

Lệnh `validate`, lệnh `apply` và thẻ Kiểm thử tệp dùng **đúng bộ kiểm hệ chạy lúc khởi động**. Đã báo hợp lệ ở đây thì hệ nạp được. Mọi lời báo đều chỉ chỗ theo dạng `tệp › quy trình › bước › khoá`.

**Lỗi** (không áp):
- quy trình hoặc bước không có trong hệ ("bước chưa được lập trình — ngoài phạm vi cấu hình");
- khoá không cấu hình được; thay đổi nằm ngoài Phụ lục A;
- chặng hoặc vai không có;
- trường điều kiện không có trên hồ sơ; phép sai; `between` dùng cho trường chữ; `in` không kèm `values`; `between` không có cận nào; điều kiện dựng sẵn không có tên;
- bước mới:
  - loại không có; tên trùng bước có sẵn;
  - thiếu `label`, `from` hoặc `role`;
  - `before` trỏ tới bước không có, bước hệ, bước tạo hồ sơ, bước đang bị tắt, hoặc bước chạy ở chặng khác;
  - `to` nằm ngoài các chặng được đưa về;
  - hai bước mới chờ nhau thành vòng;
- tự chuyển một bước ngoài Phụ lục A; `message` trên bước tự chuyển;
- đặt chặng đến ngoài các chặng Phụ lục A ghi (lùi về chặng trước, sang nhánh trả lại);
- `allOpinionsIn` không kê `fields` trên quy trình không có bước ghi ý kiến nào;
- `overdue` không kê `field` trên hồ sơ không có hạn xử lý; hoặc kê `field` không phải kiểu ngày;
- `requiredFieldsComplete` không kê `fields` ở bước mà Phụ lục A không ghi trường bắt buộc nào;
- một chặng **chỉ còn bước hệ** đưa hồ sơ ra, không còn bước người làm nào. Hồ sơ kẹt;
- một chặng thành **ngõ cụt**, không còn bước nào đưa hồ sơ ra. Lời báo nêu số hồ sơ đang kẹt ở chặng ấy;
- hai bước **chờ lẫn nhau**: A chờ trường B ghi, B chờ trường A ghi;
- phiên bản quy trình:
  - tệp có đổi bước mà thiếu `basis` hoặc `effective`;
  - `effective` không phải ngày có thật;
  - ghi hai khoá ấy ở tệp không đổi bước nào;
- bảng thẩm quyền:
  - quy trình không có bảng; dòng không có trong bảng;
  - giá trị ngoài các giá trị chọn được (lời báo kê các giá trị chọn được); dòng danh sách không phải danh sách;
  - thiếu `basis`; `effective` không phải ngày có thật; hai phiên bản cùng ngày hiệu lực;
  - khoá lạ; `set` rỗng.

**Cảnh báo** (áp được, kèm `--yes`):
- tắt bước trong khi có hồ sơ đang chờ ở chặng của bước;
- một bước chờ trường mà chỉ **bước đứng sau** nó ghi. Nếu hồ sơ không có sẵn giá trị thì bước không bao giờ mở;
- một chặng không còn tới được từ lúc tạo hồ sơ;
- trong bộ có tệp mang ngày hiệu lực tương lai sớm hơn ngày của bộ. Nên tách thành hai lần áp, mỗi văn bản một lần;
- áp bằng tay khi còn lịch đang chờ.

Nếu hệ khởi động với một bộ tệp sai (có người sửa tay thư mục), hệ **dừng lại và báo lỗi** bằng đủ bộ kiểm ở trên, không chạy nửa vời. Cách xử lý: lùi về phiên bản trước bằng `rollback`, rồi khởi động lại.

### 12.7 Con số của văn bản: danh mục dùng chung

Văn bản đổi **mức** (tiền, số ngày, tỉ lệ) mà không đổi luồng thì không viết tệp cấu hình quy trình. Quản trị hệ thống **ban hành mức mới vào danh mục** bằng một tệp ban hành nhỏ và lệnh `dqtv-catalog`. Lệnh này có sẵn trong ảnh, như `dqtv-config`. Đầy đủ là `docker compose -f docker-compose.deploy.yml exec app node tools/dqtv-catalog.ts …`.

```yaml
# danh-muc-phu-cap-chuc-vu.yaml — cùng ba từ khoá effective / basis / set, thêm group (nhóm danh mục)
group: position_allowance
effective: 2027-01-01
basis: "Nghị định …/2026/NĐ-CP Đ.1 — hệ số phụ cấp chức vụ Thôn đội trưởng 0,15 mức lương cơ sở (giả định cho ví dụ)"
set:
  tier_dd_hamlet: 351000      # khoá: mức mới, viết như mức đang có (ở đây là đồng/tháng)
```

```sh
dqtv-catalog groups                                   # nhóm ban hành được
dqtv-catalog show position_allowance                  # khoá và mức đang áp hôm nay (--on YYYY-MM-DD: vào ngày khác)
dqtv-catalog check danh-muc-phu-cap-chuc-vu.yaml      # kiểm, không ghi gì
dqtv-catalog issue danh-muc-phu-cap-chuc-vu.yaml --by "Nguyễn Văn A" --note "NĐ …/2026"
#   ⏰ Khai trước: tới ngày 2027-01-01 hệ tự dùng mức mới — không cần khởi động lại, không có lịch phải chạy.
dqtv-catalog history position_allowance tier_dd_hamlet   # mọi mức theo thời gian
dqtv-catalog log                                      # ai ban hành, rút, lúc nào
dqtv-catalog withdraw position_allowance --from 2027-01-01 --by "Nguyễn Văn A"   # rút mức khai trước (chưa tới ngày)
```

- **Mức mới không đè mức cũ.** Mức cũ áp tới hết ngày liền trước ngày hiệu lực. Bảng tính của tháng trước ngày hiệu lực, kể cả lập muộn, vẫn ra mức cũ. Bảng phụ cấp lấy mức áp vào **ngày đầu tháng** của bảng.
- **Đã tới ngày hiệu lực thì không rút được.** Muốn thay thì ban hành một mức mới, kèm căn cứ.
- **Chỉ ban hành được cho các nhóm mà lệnh `dqtv-catalog groups` kê ra.** Hiện gồm mức phụ cấp chức vụ, phụ cấp thâm niên và phụ cấp đặc thù. Các nhóm khác vẫn thay đổi theo bản phát hành (mục 6.1).
- Mỗi lần ban hành hoặc rút đều ghi vào sổ sự kiện, người làm ghi là `AC-QTHT:<tên ở --by>`.

### 12.8 Báo cấp trên khi việc quá hạn (dòng 3)

Hạn xử lý của từng bước đặt bằng `deadline` (mục 12.2). Điều kiện quá hạn dùng `overdue`. Ngày nghỉ lễ dùng để đếm ngày làm việc đặt ở mục 3.2. Riêng việc **báo lên cấp trên khi việc quá hạn** khai trong tệp `overdue-escalation.yaml`. Bản gốc nằm trong ảnh, ở `/app/core/platform/declarations/overdue-escalation.yaml`. Muốn đổi thì chép bản gốc vào thư mục con `nen/` của bộ tệp cấu hình (`nen/overdue-escalation.yaml`), sửa ở đó rồi áp bằng `dqtv-config` (mục 12.5).

Khi việc quá hạn, hệ **chỉ báo** cho chỉ huy và cơ quan Dân quân tự vệ của đơn vị cấp trên trực tiếp, qua chuông đầu trang. Hệ **không** chuyển việc, không đổi người xử lý, không đổi chặng của hồ sơ. Việc vẫn do đơn vị phụ trách làm tiếp. Khi việc xong hoặc đã gửi, lời báo tự rời khỏi chuông.

| Khoá | Nghĩa |
|---|---|
| `bat` | `true` hoặc `false`: bật, tắt cả việc báo cấp trên |
| `sauNgay` | quá hạn bao nhiêu ngày thì báo, từ 0 đến 60. `0` là báo ngay ngày đầu quá hạn |
| `vaiNhan` | các vai nhận lời báo ở đơn vị cấp trên |
| `loaiViec` | danh sách loại việc có hạn. Mỗi loại có các khoá dưới đây |
| `ma`, `ten` | mã loại (chữ thường, gạch nối, không trùng) và tên hiện trên chuông |
| `bat`, `sauNgay` | bật, tắt riêng loại này; số ngày riêng, ghi đè số ngày chung |
| `bang`, `han` | nguồn dữ liệu của loại việc; cột hạn. Nhiều cột thì lấy cột đầu tiên có giá trị |
| `dangMo` | các chặng còn phải làm. Việc ở chặng khác (đã xong, đã gửi, đã huỷ) thì không báo |
| `chuaCo` | (không bắt buộc) cột mốc mà có giá trị nghĩa là việc đã xong, ví dụ `sent_at` |
| `donVi` | cột đơn vị phụ trách việc |
| `baoCho` | `cap-tren`: báo chỉ huy cấp trên trực tiếp của đơn vị phụ trách.<br>`chu-ho-so`: báo đơn vị chủ hồ sơ, dùng khi chính cấp trên lập hồ sơ giao xuống |
| `mo` | trang mở ra khi bấm vào lời báo |

Ví dụ: báo cáo định kỳ chưa gửi, quá hạn 3 ngày thì báo cấp trên.

```yaml
bat: true
sauNgay: 0
vaiNhan: [AC-BCHt, AC-BDQt, AC-TLqk, AC-PDQqk, AC-CUC, AC-PKH]
loaiViec:
  - ma: bao-cao-dinh-ky
    ten: "Báo cáo định kỳ"
    sauNgay: 3                 # riêng loại này: quá 3 ngày mới báo
    bang: v_periodic_report
    han: [due_date]
    dangMo: [DRAFT]
    chuaCo: sent_at
    donVi: owner_unit
    baoCho: cap-tren
    mo: /periodic-reports
```

Tệp cài sẵn khai bốn loại việc: việc luật giao, chỉ tiêu giao xuống, báo cáo định kỳ, báo cáo đột xuất.

Tệp đi qua cùng bộ lệnh `dqtv-config` như tệp quy trình (mục 12.5, 12.6):
- `validate` kiểm tệp bằng đúng bộ kiểm hệ dùng lúc nạp. Tệp sai dạng thì báo đúng khoá sai, ví dụ `nen/overdue-escalation.yaml: … "sauNgay" phải là số nguyên từ 0 đến 60`;
- `diff` so từng khoá, ví dụ `overdue-escalation › tệp nền › sauNgay: 0 → 3`, hoặc `loaiViec chi-tieu-giao › baoCho`;
- `apply`, `schedule`, `rollback`, `log` như tệp quy trình. Mỗi lần áp, lùi là một phiên bản trong CSDL, giữ nguyên văn tệp, có nhật ký và sổ kiểm toán;
- áp xong thì khởi động lại `app`, như tệp quy trình. Lịch áp theo ngày hiệu lực tự khởi động lại lúc 03:00;
- bộ tệp không có `nen/overdue-escalation.yaml` thì hệ chạy theo bản gốc. `rollback 0` đưa về bản gốc.

### 12.9 Lịch tự tạo báo cáo định kỳ (dòng 5)

Nhịp báo cáo của từng cấp khai trong tệp `reporting-cadence.yaml`. Bản gốc nằm trong ảnh, ở `/app/core/platform/declarations/reporting-cadence.yaml`. Muốn đổi thì chép bản gốc vào `nen/reporting-cadence.yaml` của bộ tệp cấu hình, sửa ở đó rồi áp bằng `dqtv-config` như tệp dòng 3 (mục 12.8). Mỗi dòng báo cáo ghi:
- kỳ: tuần, tháng, 6 tháng, năm;
- hạn nộp, ví dụ `truoc-ngay-15`;
- cửa sổ chốt số liệu;
- căn cứ;
- khoá `tuTao`: hệ có tự lập sẵn bản Dự thảo hay không.

Tới **ngày mở kỳ**, hệ lập sẵn bản Dự thảo, có số liệu tự rút, cho mỗi đơn vị đã được phân công báo cáo ấy. Trợ lý sửa, trình ký và gửi như bản lập tay.

```yaml
commune:
  - id: xa.bao-cao-thang
    ky: thang
    viec: "Báo cáo công tác quốc phòng lên cấp tỉnh"
    han: "truoc-ngay-15"
    cutoff: thang-nd09
    gopVaoThang: { "6": xa.bao-cao-6thang, "11": xa.bao-cao-nam }   # tháng 6, 11 gộp vào báo cáo 6 tháng, năm
    tuTao: { bat: true, mo: truoc-han-7 }                            # lập sẵn 7 ngày trước hạn nộp
    basis: "NĐ168/2018 Điều 15 khoản 1 điểm a (NĐ220/2025 sửa đổi)"
```

| Khoá `tuTao` | Nghĩa |
|---|---|
| `bat` | `true`: hệ lập sẵn. `false`: không lập, trợ lý lập tay |
| `mo` | ngày mở kỳ. Ghi một trong hai:<br>• `truoc-han-N`: N ngày (1–60) trước hạn nộp;<br>• `dau-cua-so`: ngày đầu cửa sổ chốt số liệu. |

- Dòng báo cáo không ghi `tuTao` thì hệ coi như `{ bat: true, mo: truoc-han-7 }`.
- Qua hạn nộp mà chưa lập thì hệ không lập nữa, vì việc quá hạn đã được báo (mục 12.8). Trợ lý vẫn lập tay được.
- Kiểm, so, áp, lên lịch, lùi, nhật ký: như tệp dòng 3 (mục 12.8). `diff` so từng dòng báo cáo, ví dụ `reporting-cadence › tệp nền › commune xa.bao-cao-thang › tuTao: {"bat":true,"mo":"truoc-han-7"} → {"bat":true,"mo":"truoc-han-10"}`.
- Tệp khai sai dạng thì `validate` và `apply` từ chối, báo đúng dòng sai. Hệ vẫn chạy bộ đang dùng, không lập bản nào theo tệp sai.

### 12.10 Kiểm chứng trên môi trường thử (staging)

Bên A kiểm chứng bằng sáu bộ mẫu kèm theo (`DQTV-ADM-H1-v1.1-mau/`). Mỗi bước dưới đây cho biết kết quả mong đợi.

1. `validate` rồi `diff` cho `bo-1`: hợp lệ, có một cảnh báo là chặng "Chờ CHT duyệt" không còn tới được.
2. `apply bo-1 --by … --yes`, khởi động lại, rồi soát:
   - bảng phụ cấp: Nhân viên Tài chính trình bảng thì bảng sang thẳng **"Đã duyệt, chờ chi"**, Chỉ huy trưởng không còn việc "Duyệt bảng";
   - bảng chưa có ghi chú: việc "Huỷ bảng" hiện ở hàng việc nhưng bị khoá, kèm lời nhắc "Ghi chú lý do vào bảng trước khi huỷ". Bảng có ghi chú thì huỷ được;
   - báo cáo đột xuất đã gửi lên: việc tiếp nhận thuộc Chỉ huy của cấp trên, không còn thuộc trợ lý;
   - dòng thời gian của bảng ghi lần hệ đặt chặng theo cấu hình.
3. `apply bo-2 …`, khởi động lại: bảng có tổng ≤ 1.000.000đ tự được duyệt ngay khi trình; bảng lớn hơn chờ Chỉ huy trưởng duyệt tay.
4. `diff v<bản 2> v<bản 1>` và thẻ So sánh hai phiên bản: thấy đúng các thay đổi.
5. `apply bo-3 …`, khởi động lại, rồi soát trên hồ sơ bổ nhiệm, miễn nhiệm chỉ huy:
   - hồ sơ mới đã có ý kiến Chủ tịch UBND xã: việc "Trình ký quyết định bổ nhiệm" bị khoá, kèm lời nhắc. Ghi thêm ý kiến Bộ CHQS tỉnh (đồng ý hay không) thì trình được;
   - việc "Rút hồ sơ về quy hoạch" chỉ mở khi hồ sơ đã quá hạn xử lý và tỉnh chưa cho ý kiến;
   - "Trình ký quyết định miễn nhiệm" chỉ mở cho thôn đội trưởng, tiểu đội trưởng, trung đội trưởng có hồ sơ đủ trường bắt buộc;
   - bước tỉnh trình ký quyết định bổ nhiệm có hạn 7 ngày làm việc (gốc là 5).
6. `apply bo-4 …`, khởi động lại, rồi soát:
   - Bộ CHQS tỉnh mở hồ sơ đại đội trưởng: không còn việc "Trình ký thẳng quyết định", thay vào đó là việc trình ký tờ trình. Tờ trình gửi quân khu; quân khu tiếp nhận, trình ký, Tư lệnh ký, văn thư quân khu phát hành. Quyết định mang số của quân khu;
   - hồ sơ đại đội trưởng lập trước 01/01/2026 vẫn do tỉnh tự quyết;
   - hồ sơ khen Giấy khen của Bộ CHQS tỉnh lập mới: người quyết định là Tư lệnh quân khu, tỉnh xét xong phải trình tiếp quân khu;
   - vụ việc kỷ luật: Bộ CHQS tỉnh (khoản 8) ký được quyết định khiển trách tiểu đoàn trưởng.
7. Thêm bước mới: áp tệp ví dụ ở mục 12.3, khởi động lại, rồi soát trên hồ sơ thành lập tổ chức DQTV:
   - hồ sơ trung đội, đại đội vào chặng "Đã thẩm định": người giữ vai `AC-PCTt` thấy việc "Cơ quan chính trị tỉnh cho ý kiến" ở Việc của tôi, còn việc trình ký quyết định bị khoá, kèm lời "còn chờ…";
   - cho ý kiến xong thì việc trình ký mở;
   - hồ sơ tiểu đội: chỉ có việc "Báo cơ quan chính trị tỉnh", việc trình ký không bị giữ.
8. Thử các ca sai: bước không có, vai ngoài Phụ lục A, tắt bước tạo hồ sơ, tắt bước trình ký báo cáo đột xuất (hồ sơ sẽ kẹt), cho tự chuyển bước vào sổ trang bị, lùi chặng đến, bước mới thiếu `before`, điều kiện `between` trên trường chữ… Mỗi ca phải bị từ chối, và lời báo chỉ đúng chỗ.
9. `rollback 0`, khởi động lại: hệ chạy y như trước khi cấu hình.

### 12.11 Nội dung chưa có trong bản này

| Nội dung | Kế hoạch bổ sung |
|---|---|
| Lịch AI tự soạn báo cáo (dòng 6) | Thuộc Hạng mục 2 (AI-7); trình bày tại BG3.15 |
| Mẫu văn bản | Bổ sung ở bản sau: nơi lưu, cách thay mẫu văn bản |
| Bảng đối chiếu mã danh mục khi sáp nhập, chia tách đơn vị hành chính, đơn vị | Bổ sung ở bản sau: cấu trúc bảng đối chiếu mã, cách nạp, cách hệ thống áp dụng cho hồ sơ đang có. Hiện danh mục địa bàn và đơn vị cập nhật theo bản phát hành (mục 5.1, 5.2) |

## 13. Đối chiếu nội dung tối thiểu theo Phụ lục 01

| Yêu cầu (Phụ lục 01, mục VIII, BG1.24) | Mục trong tài liệu | Tình trạng |
|---|---|---|
| Tách riêng khỏi hướng dẫn sử dụng | Tài liệu riêng, mã DQTV-ADM-H1 | Đã có |
| Cấu hình hệ thống | Mục 3 | Đã có |
| Quản lý quy trình, quy tắc nghiệp vụ theo phiên bản và cấu hình điều kiện chuyển trạng thái | Mục 12.1–12.4 | Đã có |
| Quản lý tài khoản, vai trò, phân quyền | Mục 4 | Đã có |
| Quản lý danh mục dùng chung | Mục 5, mục 6, mục 12.7 | Đã có |
| Bảng đối chiếu mã khi sáp nhập, chia tách | Mục 12.11 | Kế hoạch bổ sung |
| Cấu hình nhắc hạn, chuyển cấp, lịch báo cáo tự động và mẫu văn bản | Mục 3.2, mục 12.2, mục 12.8, mục 12.9, mục 12.11 | Đã có, trừ mẫu văn bản (kế hoạch bổ sung tại mục 12.11) |
| Quản trị nội dung ứng dụng di động | Mục 7 | Đã có |
| Sao lưu và khôi phục | Mục 10 | Đã có |
| Xem và trích xuất nhật ký | Mục 11, mục 12.5 | Đã có |
| Cấu trúc tệp cấu hình kèm ví dụ từng dòng bảng Danh mục chức năng cấu hình (trừ dòng 4, 7); bộ kiểm tra hợp lệ; lệnh áp dụng, quay lui | Mục 12.1–12.10; Phụ lục A, B; bộ mẫu | Đã có cho dòng 1, 2, 3, 5. Tệp dòng 3 và dòng 5 kiểm, áp, lùi bằng cùng bộ lệnh `dqtv-config` (mục 12.8, 12.9) |
| Quản trị hệ thống AI (dòng 7) | Mục 8 (phần đã có trên Web); phần đầy đủ trình bày tại BG3.15 | Một phần |
