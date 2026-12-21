# TÀI LIỆU ĐẦU VÀO HƯỚNG DẪN SỬ DỤNG — HẠNG MỤC 1

**Chức năng theo vai trò, mô tả màn hình và luồng thao tác (Web và ứng dụng di động)**

| | |
|---|---|
| **Mã tài liệu** | DQTV-MAN-H1-v1.0 — Phần 2: Tài liệu đầu vào hướng dẫn sử dụng |
| **Hạng mục bàn giao** | BG1.23 — Hướng dẫn cài đặt và tài liệu đầu vào cho hướng dẫn sử dụng bản 1.0 |
| **Dự án** | Hệ thống Dân quân tự vệ — Hợp đồng số 01/2026/HĐKT/LANCS-DQA |
| **Phiên bản** | 1.0 |
| **Ngày ban hành** | 10/12/2026 |
| **Người lập** | |
| **Người kiểm tra** | |
| **Người phê duyệt** | |

## Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi | Người thực hiện |
|---|---|---|---|
| 0.9 | 09/12/2026 | Bản nháp nội bộ | |
| 1.0 | 10/12/2026 | Soát, bổ sung trang đầu, mục lục, đối chiếu nội dung tối thiểu theo Phụ lục 01 — gửi Bên A | |

## Mục lục

1\. Giới thiệu\
2\. Danh sách vai trò\
3\. Chức năng theo từng vai trò\
4\. Mô tả các kiểu màn hình chung (Web)\
5\. Luồng thao tác mẫu (Web)\
6\. Ứng dụng di động\
7\. Danh mục ảnh màn hình\
8\. Đối chiếu nội dung tối thiểu theo Phụ lục 01

---

## 1. Giới thiệu

### 1.1. Mục đích

Tài liệu này là đầu vào để Bên A lập Hướng dẫn sử dụng cho Hệ thống quản lý Dân quân tự vệ (DQTV). Tài liệu nêu:

- các vai trò người dùng của hệ thống và tên gọi tiếng Việt của từng vai;
- với từng vai: các mục trên thanh điều hướng (menu) mà vai ấy thấy và các việc (bước nghiệp vụ) mà vai ấy được làm, nhóm theo mảng công tác;
- cách bố trí các kiểu màn hình dùng chung (danh sách, hồ sơ, biểu mẫu, đầu trang hồ sơ, Việc của tôi…) và luồng thao tác mẫu của năm quy trình tiêu biểu;
- các màn hình và luồng thao tác của ứng dụng di động dành cho chiến sĩ dân quân tự vệ.

Bảng đầy đủ "vai — mảng — màn hình — đường dẫn — việc được làm" đi kèm dưới dạng tệp CSV: `DQTV-MAN-H1-chuc-nang-theo-vai-v1.0.csv` (mã hoá UTF-8, mở được bằng Excel).

### 1.2. Phạm vi

- **Ứng dụng Web cho cán bộ** — một không gian làm việc hợp nhất cả ba mảng công tác (Dân quân tự vệ, Công tác quốc phòng, Giáo dục quốc phòng và an ninh), sắp theo mặt công tác và chức trách của từng vai; dùng ở các cấp: xã, tỉnh, quân khu, Cục Dân quân tự vệ, Ban chỉ huy quân sự (CHQS) cơ quan, tổ chức, Ban CHQS bộ, ngành Trung ương, Trung tâm giáo dục quốc phòng và an ninh (GDQP&AN), cơ sở động viên công nghiệp.
- **Màn quản trị** cho hai vai quản trị (Quản trị hệ thống, Quản trị AI) — hai vai này không vào mảng công tác nào, chỉ thấy màn quản trị của mình.
- **Ứng dụng di động** cho chiến sĩ dân quân tự vệ.

### 1.3. Nguồn và cách lập

Nội dung được lập từ mã nguồn bản phát hành hiện hành của hệ thống: khai báo thanh điều hướng (mục menu và vai được thấy), khai báo quy trình nghiệp vụ (các bước, vai thực hiện, tên bước tiếng Việt, các chặng trạng thái), khai báo đường dẫn màn hình và mã nguồn ứng dụng di động. Tên bước trong tài liệu chính là chữ trên nút bấm hoặc tiêu đề hộp thoại mà người dùng thấy trên màn hình.

Về **việc được làm** của một vai, cần lưu ý:

- Hệ thống chấm quyền ở máy chủ theo **vai** và theo **cấp của hồ sơ**: cùng một bước, ở hồ sơ cấp xã do vai cấp xã làm, ở hồ sơ cấp tỉnh do vai tương ứng của tỉnh làm. Bảng trong tài liệu liệt kê mọi bước một vai có thể được giao, ở bất kỳ cấp hồ sơ nào vai ấy làm chủ.
- Ngoài vai, nhiều bước còn có điều kiện về hồ sơ (người được phân công, đơn vị chủ hồ sơ, chặng hiện tại, giấy tờ bắt buộc đã đính kèm…). Nút của một bước chỉ hiện khi hồ sơ đang ở đúng chặng và người dùng thoả đủ điều kiện; khi bị chặn, màn hình nói lý do.
- Bước ghi "(hệ tự làm khi đủ điều kiện)" là bước hệ thống tự thực hiện ngay khi điều kiện được thoả; người dùng không phải bấm.

### 1.4. Thuật ngữ

| Thuật ngữ | Giải thích |
|---|---|
| Vai trò (vai) | Chức danh sử dụng hệ thống, có mã dạng `AC-…` (ví dụ `AC-TLQL` — Trợ lý Quân lực). Một tài khoản mang một hoặc nhiều vai. |
| Mảng công tác | Ba mảng DQTV, CTQP, GDQP&AN theo Phụ lục 01. Trên Web, chức năng của cả ba mảng nằm chung trong một ứng dụng hợp nhất (đường dẫn bắt đầu bằng `/dqtv`), sắp theo mặt công tác (Tác chiến, SSCĐ · Huấn luyện, giáo dục · Quân lực · Chính trị · Hậu cần – kỹ thuật · Tài chính · Văn thư). Cột "Mảng" trong các bảng dưới đây là mặt công tác. |
| Rãnh điều hướng (sidebar) | Cột menu bên trái màn hình Web, chia theo nhóm mặt công tác; mỗi vai chỉ thấy mục của mình. |
| Hồ sơ | Một bản ghi nghiệp vụ (một lệnh điều động, một văn bản đến, một đợt huấn luyện…). |
| Bước (việc) | Một thao tác nghiệp vụ trên hồ sơ (lập, trình ký, ký, cấp số, phê duyệt…); thường hiện thành một nút bấm. |
| Chặng (trạng thái) | Hồ sơ đang ở đâu trong quy trình (Dự thảo, Chờ ký, Đã phát hành…). |
| Việc của tôi | Màn tổng hợp mọi hồ sơ đang chờ chính người dùng xử lý. |
| Tờ trình ký | Hồ sơ văn bản đi do trợ lý tạo, trình người có thẩm quyền ký, rồi văn thư vào sổ, cấp số, phát hành. |

### 1.5. Quy ước ảnh màn hình

Ảnh màn hình được đặt chỗ bằng dòng dạng *[Chỗ đặt ảnh: <tên màn> — tệp `anh/<tên-tệp>.png`]*. Danh mục ảnh (tên tệp, màn hình) ở mục 7. Ảnh lưu trong thư mục `anh/` cạnh tài liệu này.

---

## 2. Danh sách vai trò

Bảng dưới đây liệt kê các vai đăng nhập được và có màn hình trên hệ thống. Cột *Số việc được làm* đếm số bước nghiệp vụ khác nhau mà vai có thể được giao (xem lưu ý ở mục 1.3).

| STT | Mã vai | Tên vai | Cấp sử dụng | Số mục trên rãnh | Số việc được làm |
|---|---|---|---|---|---|
| 1 | AC-TLQL | Trợ lý Quân lực | Xã | 37 | 291 |
| 2 | AC-TLTH | Trợ lý Tác huấn | Xã | 24 | 260 |
| 3 | AC-NVQK | Nhân viên quân khí kiêm thủ kho | Xã | 8 | 55 |
| 4 | AC-NVVT | Nhân viên văn thư | Xã | 10 | 59 |
| 5 | AC-NVTC | Nhân viên tài chính kiêm hậu cần | Xã | 18 | 71 |
| 6 | AC-CHT | Chỉ huy trưởng Ban CHQS xã | Xã | 54 | 248 |
| 7 | AC-TCt | Cán bộ tài chính Bộ CHQS tỉnh | Tỉnh | 6 | 30 |
| 8 | AC-BCHt | Bộ CHQS cấp tỉnh | Tỉnh | 53 | 196 |
| 9 | AC-CUC | Cục Dân quân tự vệ | Cục / Bộ | 37 | 165 |
| 10 | AC-CTV | Chính trị viên | Xã | 10 | 91 |
| 11 | AC-BQP | Bộ Quốc phòng/Nhà nước | Cục / Bộ | 4 | 0 |
| 12 | AC-CTT | Chủ tịch UBND cấp tỉnh | Tỉnh | 2 | 0 |
| 13 | AC-BDQt | Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh | Tỉnh | 52 | 366 |
| 14 | AC-PDQqk | Phòng Dân quân tự vệ, quân khu | Quân khu | 22 | 313 |
| 15 | AC-TLqk | Tư lệnh quân khu | Quân khu | 22 | 88 |
| 16 | AC-PKH | Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ | Cục / Bộ | 37 | 214 |
| 17 | AC-CHKV | Ban Chỉ huy Phòng thủ khu vực | Tỉnh | 3 | 0 |
| 18 | AC-PCTt | Phòng Chính trị, Bộ CHQS cấp tỉnh | Tỉnh | 4 | 80 |
| 19 | AC-CSDV | Người của cơ sở động viên công nghiệp | Cơ sở động viên CN | 6 | 8 |
| 20 | AC-NVCS | Nhân viên cơ sở động viên công nghiệp (chỉ xem) | Cơ sở động viên CN | 3 | 0 |
| 21 | AC-TTGD | Trung tâm giáo dục quốc phòng và an ninh | Trung tâm GDQP&AN | 6 | 42 |
| 22 | AC-CCTqk | Cục Chính trị, quân khu | Quân khu | 3 | 47 |
| 23 | AC-BCTc | Ban Chính trị, Cục Dân quân tự vệ | Cục / Bộ | 3 | 60 |
| 24 | AC-NVVTt | Văn thư Bộ CHQS cấp tỉnh | Tỉnh | 5 | 48 |
| 25 | AC-NVVTqk | Văn thư quân khu | Quân khu | 5 | 29 |
| 26 | AC-CUYt | Chính uỷ Bộ CHQS cấp tỉnh | Tỉnh | 4 | 0 |
| 27 | AC-CUYqk | Chính uỷ quân khu | Quân khu | 4 | 0 |
| 28 | AC-CUYc | Chính uỷ Cục Dân quân tự vệ | Cục / Bộ | 3 | 0 |
| 29 | AC-NVVTc | Văn thư Cục Dân quân tự vệ | Cục / Bộ | 6 | 43 |
| 30 | AC-NVVTgd | Văn thư Trung tâm GDQP&AN | Trung tâm GDQP&AN | 4 | 7 |
| 31 | AC-CHTcq | Chỉ huy trưởng Ban CHQS cơ quan, tổ chức | Cơ quan, tổ chức | 7 | 58 |
| 32 | AC-PCHTcq | Phó chỉ huy trưởng Ban CHQS cơ quan, tổ chức | Cơ quan, tổ chức | 7 | 187 |
| 33 | AC-CTVcq | Chính trị viên Ban CHQS cơ quan, tổ chức | Cơ quan, tổ chức | 6 | 28 |
| 34 | AC-CHTbn | Chỉ huy trưởng Ban CHQS bộ, ngành trung ương | Bộ, ngành TW | 6 | 41 |
| 35 | AC-PCHTbn | Phó chỉ huy trưởng Ban CHQS bộ, ngành trung ương | Bộ, ngành TW | 6 | 115 |
| 36 | AC-QTKT | Quản trị kho tri thức AI | Cục / Bộ | 4 | 5 |
| 37 | AC-QTHT | Quản trị hệ thống | Cục / Bộ | 1 | 2 |
| 38 | AC-QTAI | Quản trị AI | Cục / Bộ | 1 | 0 |

Ghi chú về cấp sử dụng: *Xã* — Ban CHQS cấp xã; *Tỉnh* — Bộ CHQS cấp tỉnh; *Quân khu*; *Cục / Bộ* — Cục Dân quân tự vệ và cơ quan cấp Bộ; *Cơ quan, tổ chức* — Ban CHQS cơ quan, tổ chức; *Bộ, ngành TW* — Ban CHQS bộ, ngành Trung ương; *Trung tâm GDQP&AN*; *Cơ sở động viên CN* — cơ sở động viên công nghiệp. Một tài khoản có thể mang nhiều vai (ví dụ Ban CHQS cơ quan, tổ chức kiêm nhiệm), khi đó rãnh điều hướng gộp mục của các vai.

---

## 3. Chức năng theo từng vai trò

Với mỗi vai: các màn hình (mục trên rãnh điều hướng) vai ấy thấy, đường dẫn và các việc được làm ở màn ấy, nhóm theo mảng công tác. Dòng ghi *"mở từ Việc của tôi hoặc từ hồ sơ liên quan"* là việc của vai ở một loại hồ sơ không có mục riêng trên rãnh của vai: người dùng vào hồ sơ ấy từ *Việc của tôi* (khi hồ sơ chờ mình) hoặc từ liên kết trên hồ sơ gốc. Cùng nội dung ở dạng bảng tính: tệp `DQTV-MAN-H1-chuc-nang-theo-vai-v1.0.csv`.

### AC-TLQL — Trợ lý Quân lực

Cấp sử dụng: Xã. Mục trên rãnh điều hướng: 37. Số việc (bước) được làm: 291.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Trợ lý Quân lực — tệp `anh/vai-tlql-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Số đạt đã báo — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/ke-hoach` | Báo số đạt; Thay bằng số khác |
| Chung | Kế hoạch, văn kiện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/van-kien` | Xem nội dung văn kiện mật (người được giao) |
| Chung | Khởi tạo hiện trạng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/khoi-tao` | Mở đợt khởi tạo hiện trạng; Nạp tệp danh sách |
| Tác chiến, SSCĐ | Ứng phó sự cố | `/dqtv/alerts` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Điều động làm nhiệm vụ | `/dqtv/orders` | Lập đề nghị trợ cấp ngày công; Ghi điều động vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện) |
| Tác chiến, SSCĐ | Điều động trong tình trạng đặc biệt | `/dqtv/special-deployments` | Lập hồ sơ chế độ ngày công |
| Tác chiến, SSCĐ | Mở rộng lực lượng | `/dqtv/mo-rong` | Xác nhận lệnh mở rộng đã ký, mở đợt; Chọn người từ sổ nghĩa vụ; Chốt danh sách, trình ký; Xác nhận quyết định đã ký, đính kèm ảnh |
| Tác chiến, SSCĐ | Xử lý tàu bay không người lái — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/drone-cases` | Ghi tin tàu bay không người lái; Kiểm tra phép bay; Đình chỉ bay; Gây nhiễu, buộc hạ cánh, thu giữ; Bàn giao thiết bị thu giữ; Khép vụ |
| Tác chiến, SSCĐ | Vụ việc ứng phó — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/cases` | Ghi ngày làm nhiệm vụ vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện); Lập đề nghị trợ cấp ngày công (hệ tự làm khi đủ điều kiện) |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Lập đề nghị trợ cấp ngày công; Ghi kết quả vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện) |
| Huấn luyện, giáo dục | Đào tạo chỉ huy | `/dqtv/dao-tao` | Ghi nhận học viên đang học; Ghi nhận hợp đồng đào tạo, nhập học; Ghi nhận kết quả năm học; Ghi nhận buộc thôi học; Ghi nhận tốt nghiệp; Bố trí sử dụng, bắt đầu cam kết công tác; Ghi nhận số căn cước của học viên; Xác nhận hoàn thành cam kết công tác; Ghi nhận vi phạm cam kết công tác; Ghi nhận nghĩa vụ bồi hoàn chi phí đào tạo |
| Huấn luyện, giáo dục | Dân quân tham gia huấn luyện do cấp trên tổ chức — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/ke-hoach` | Nhận kết quả về hồ sơ |
| Quân lực | Sổ nghĩa vụ | `/dqtv/so-nguon` | Sổ nghĩa vụ: Cập nhật sổ theo dữ liệu dân cư; Dựng hồ sơ người từ danh sách bồi dưỡng; Vào sổ nghĩa vụ từ danh sách bồi dưỡng; Rời sổ vì quá độ tuổi — người trong danh sách bồi dưỡng; Nhận danh sách quân nhân dự bị; Tiếp nhận đơn xin tạm hoãn của công dân; Kết thúc thời gian tạm hoãn; Xác nhận quyết định miễn, tạm hoãn đã ký, đính kèm ảnh; Ghi kết quả khám tuyển chọn; Ghi đơn vị dự kiến cho người đã khám; Đưa ra khỏi sổ; Ghi quyết định đưa ra khỏi sổ — người đang tại ngũ đã chết; Sang chặng Đang tại ngũ — giao quân; Sang chặng Đang tại ngũ — trúng tuyển trường Quân đội; Sang chặng Đang tại ngũ — hiện trạng khi đưa hệ vào dùng; Về lại sổ — xuất ngũ; Về lại sổ — đơn vị nhận quân trả về; Đưa vào lại sổ<br>Đăng ký nghĩa vụ quân sự: Ghi quyết định gọi đăng ký; Đăng ký, cấp giấy chứng nhận; Chuyển đăng ký đi xã khác; Nhận đăng ký chuyển đến; Đưa ra khỏi đăng ký nghĩa vụ quân sự<br>Đăng ký quân nhân dự bị: Vào sổ quân nhân dự bị từ xuất ngũ; Đăng ký quân nhân dự bị; Nhận quân nhân dự bị chuyển đến; Đưa ra khỏi sổ quân nhân dự bị; Đóng sổ quân nhân dự bị khi chuyển đi; Ghi thời gian đã huấn luyện trước khi có hệ; Ghi người đã chết — mở việc trình Chủ tịch xã quyết định |
| Quân lực | Chiến sĩ | `/dqtv/members` | Xác nhận quyết định đã ký, đính kèm ảnh; Chuyển sang đơn vị khác; Ghi nhận tai nạn khi làm nhiệm vụ; Cắm cờ chờ quyết định cho thôi, đưa ra khỏi danh sách; Gỡ cờ chờ quyết định cho thôi — căn cứ không còn; Ghi nhận tạm vắng; Kết thúc tạm vắng, trở lại đơn vị; Đề nghị khen thưởng; Ghi hết căn cứ đưa ra khỏi danh sách; Đề nghị xử lý vi phạm tự ý thôi nghĩa vụ |
| Quân lực | Quyết định cho thôi, đưa ra, kéo dài | `/dqtv/decisions` | Dòng quyết định cho thôi, đưa ra khỏi danh sách: Ghi quyết định cho thôi, đưa ra khỏi danh sách<br>Dòng quyết định kéo dài: Ghi quyết định kéo dài |
| Quân lực | Chức vụ của công dân | `/dqtv/chuc-vu-cong-dan` | Ghi chức vụ của công dân; Gửi Chỉ huy trưởng duyệt; Rút về để sửa; Đề nghị thôi giữ chức; Hết hạn giữ chức |
| Quân lực | Quyết định về một người | `/dqtv/person-decisions` | Ghi quyết định về một người |
| Quân lực | Tuyển sinh quân sự | `/dqtv/military-candidates` | Đăng ký thí sinh sơ tuyển; Ghi kết quả khám sơ tuyển sức khoẻ; Ghi kết quả xác minh chính trị; Trình ký văn bản gửi hồ sơ sơ tuyển lên tỉnh; Gửi hồ sơ sơ tuyển lên tỉnh; Thông báo kết quả sơ tuyển cho thí sinh; Ghi trúng tuyển; Ghi không trúng tuyển; Rút khỏi sơ tuyển |
| Quân lực | Tuyển quân, giao quân | `/dqtv/tuyen-quan` | Mở đợt tuyển quân; Ghi kết quả sơ tuyển; Ghi kết quả khám sức khoẻ; Trình ký văn bản gửi danh sách lên tỉnh; Gửi danh sách lên tỉnh; Ghi quyết định gọi nhập ngũ; Ghi kết quả giao quân; Đóng đợt tuyển quân; Lập biên bản người vắng không lý do; Ghi người bị trả về; Ghi gọi bổ sung; Ghi niêm yết danh sách tạm hoãn, miễn; Đánh dấu dân quân thường trực thuộc diện tạm hoãn |
| Quân lực | Đơn vị | `/dqtv/units` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Lập đề án thành lập tổ chức; Sửa đề án thành lập; Trình ký tờ trình thành lập; Huỷ đề nghị thành lập; Rút tờ trình đã gửi về sửa; Trả hồ sơ đã tiếp nhận về để bổ sung; Ghi nhận ý kiến Chủ tịch UBND xã; Trình ký quyết định thành lập; Trình ký văn bản không đồng ý thành lập; Ghi nhận quyết định thành lập của cấp trên; Ghi văn bản không đồng ý thành lập của cấp trên; Chuyển người theo danh sách vào đơn vị mới; Ghi quy chế hoạt động của Hội đồng; Ghi thành viên Hội đồng |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Trình ký tờ trình giải thể; Sửa lại hồ sơ giải thể; Huỷ đề nghị giải thể; Ghi nhận ý kiến Chủ tịch UBND xã về giải thể; Tiếp nhận hồ sơ đề nghị giải thể; Trình ký văn bản trả hồ sơ cho cấp đề nghị; Trả hồ sơ cho cấp đề nghị; Trả lại tờ trình giải thể về cấp đề nghị khi văn thư cấp nhận trả văn bản; Trình ký quyết định giải thể; Ghi quyết định giải thể Ban chỉ huy quân sự cấp xã; Trình ký văn bản không đồng ý giải thể |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Đưa vào quy hoạch nguồn chỉ huy; Mở hồ sơ bổ nhiệm theo danh sách kèm tờ trình thành lập đơn vị; Sửa thông tin quy hoạch; Trình ký tờ trình xin ý kiến bổ nhiệm; Ghi nhận ý kiến Chủ tịch UBND xã; Trình ký quyết định bổ nhiệm; Trình ký quyết định bổ nhiệm (đơn vị tự quyết định, không qua tờ trình); Ghi nhận quyết định bổ nhiệm của cấp trên; Rút hồ sơ về quy hoạch; Trình ký quyết định miễn nhiệm; Ghi nhận quyết định miễn nhiệm của cấp trên; Trình ký tờ trình đề nghị miễn nhiệm; Ghi nhận ý kiến Chủ tịch UBND xã về hồ sơ đề nghị của cơ quan, tổ chức (Ban CHQS cấp xã); Tiếp nhận hồ sơ đề nghị bổ nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức); Trình ký văn bản trả hồ sơ đề nghị bổ nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức); Trình ký quyết định bổ nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức); Trình ký quyết định miễn nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức); Tiếp nhận hồ sơ đề nghị miễn nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức); Trình ký văn bản trả hồ sơ đề nghị miễn nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức) |
| Quân lực | Nhân sự Ban CHQS | `/dqtv/assignments` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Trình độ cán bộ | `/dqtv/cadre-qualifications` | Ghi nhận trình độ đào tạo, bồi dưỡng; Ghi trình độ khi học viên tốt nghiệp; Gửi lại để duyệt |
| Quân lực | Xã trọng điểm quốc phòng | `/dqtv/key-commune-batches` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Sổ phương tiện | `/dqtv/vehicles` | Ghi phương tiện vào phương án phòng thủ dân sự; Sửa thông tin phương tiện trong phương án; Đưa ra khỏi phương án phòng thủ dân sự; Khai phương tiện kỹ thuật dự bị; Khai phương tiện của cơ quan, tổ chức; Báo thay đổi của phương tiện |
| Quân lực | Sắp xếp đơn vị dự bị động viên | `/dqtv/reserve-arrangements` | Mở bản sắp xếp; Thêm người, phương tiện; Bỏ dòng; Trình ký văn bản gửi bản sắp xếp lên tỉnh; Gửi tỉnh duyệt; Ghi đã báo cho người được xếp; Ghi biên bản giao nhận; Đưa người, phương tiện ra; Khép bản sắp xếp |
| Quân lực | Gọi quân nhân dự bị huấn luyện | `/dqtv/reserve-calls` | Mở đợt gọi; Ghi kết quả phúc tra; Chọn người đề nghị gọi; Trình ký văn bản gửi danh sách đề nghị; Gửi danh sách đề nghị; Ghi nhận lệnh gọi; Nhận lệnh gọi của cấp trên; Ghi kết quả giao lệnh; Ghi có mặt ngày tập trung; Lập biên bản người vắng không lý do; Ghi đã báo cấp trên người không chuyển được lệnh; Ghi bàn giao cho đơn vị nhận quân |
| Quân lực | Huy động lực lượng dự bị động viên | `/dqtv/reserve-mobilizations` | Lập sẵn lệnh; Rà soát danh sách; Ghi kết quả giao lệnh; Ghi có mặt tại nơi tập trung; Lập biên bản người vắng không lý do; Lập biên bản chủ phương tiện không đưa xe đến tập trung; Ghi bàn giao cho đơn vị nhận quân; Ghi tiếp nhận lại lực lượng |
| Quân lực | Hồ sơ chế độ | `/dqtv/claims` | Chế độ chính sách: Nộp đơn đề nghị hưởng chế độ; Lập đề nghị trợ cấp từ kết quả đợt; Lập đề nghị trợ cấp từ nhiệm vụ; Lập hồ sơ trợ cấp một lần từ công nhận hoàn thành NVQS tại ngũ; Lập đề nghị trợ cấp từ điều động trong tình trạng đặc biệt; Lập đề nghị trợ cấp từ vụ việc ứng phó; Hướng dẫn bổ sung hồ sơ; Xác nhận hồ sơ hợp lệ; Trình ký tờ trình chế độ; Ghi nhận cấp có thẩm quyền không đồng ý; Rút hồ sơ về để sửa; Xác nhận quyết định đã ký (chọn trong sổ văn bản đến); Kiểm đủ thành phần hồ sơ; Xác nhận của Chủ tịch UBND cấp xã (chọn trong sổ văn bản đến); Trình ký văn bản chuyển hồ sơ sang ngành Người có công; Chuyển hồ sơ sang ngành Người có công; Ghi nhận kết quả ngành ngoài trả về; Ghi nhận kết quả trả về từ Người có công; Trình ký văn bản chuyển hồ sơ sang cơ quan Bảo hiểm xã hội; Chuyển hồ sơ sang cơ quan Bảo hiểm xã hội; Rút hồ sơ đã chuyển về xã; Đánh dấu hồ sơ chế độ quá hạn<br>Đề nghị khép hồ sơ chế độ: Đề nghị khép hồ sơ; Rút đề nghị khép hồ sơ |
| Quân lực | Quyết định gọi nhập ngũ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/nhap-ngu` | Ghi quyết định gọi nhập ngũ; Ghi đơn vị trả về địa phương; Sang chặng Đang tại ngũ — giao quân; Ghi không nhập ngũ — vắng lúc giao quân; Mở bản ghi Đang tại ngũ — hiện trạng khi đưa hệ vào dùng; Ghi xuất ngũ từ hồ sơ tiếp nhận |
| Quân lực | Tiếp nhận quân nhân xuất ngũ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/xuat-ngu` | Ghi nhận quân nhân đã về địa phương; Ghi quá hạn đăng ký ngạch dự bị; Đăng ký phục vụ trong ngạch dự bị; Đề nghị xử lý vi phạm vì đăng ký muộn |
| Quân lực | Đề nghị của xã về xã trọng điểm quốc phòng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/key-commune-proposals` | Lập đề nghị xã trọng điểm; Trình ký văn bản đề nghị xã trọng điểm; Trình ký văn bản gửi lại đề nghị |
| Quân lực | Kỳ tuyển chọn — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/ky-tuyen-chon` | Mở kỳ tuyển chọn; Đưa vào diện xét tuyển chọn; Chốt danh sách, chuyển sang khám sức khoẻ; Ghi kết quả khám của kỳ; Ghi đơn vị cho người trong kỳ; Trình ký tờ trình tuyển chọn; Ghi quyết định tuyển chọn đã ký, đính kèm ảnh; Đổi đơn vị dự kiến cho người vướng đơn vị giải thể |
| Quân lực | Đợt hoàn thành nghĩa vụ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/dot-hoan-thanh-nghia-vu` | Lập đợt hoàn thành nghĩa vụ; Trình ký tờ trình hoàn thành nghĩa vụ; Ghi Uỷ ban trả lại tờ trình; Ghi quyết định công nhận hoàn thành nghĩa vụ đã ký, đính kèm ảnh |
| Quân lực | Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/members/cong-nhan-nvqs` | Lập bản trình đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ; Trình ký văn bản trình Chủ tịch UBND xã đề nghị công nhận; Ghi đã trình Chủ tịch UBND xã — văn bản trình đã phát hành; Ghi đề nghị Chủ tịch xã đã ký; Gửi đề nghị Chủ tịch xã đã ký lên Bộ CHQS tỉnh (hệ tự làm khi đủ điều kiện); Lập hồ sơ trợ cấp một lần |
| Quân lực | Ban chỉ huy quân sự cấp xã — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/ban-chqs` | Xác nhận đã bố trí đủ chức danh |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Ghi kết quả xác minh; Trình ký quyết định tạm đình chỉ, đình chỉ, mở lại; Tạm đình chỉ giải quyết đơn — quyết định đã phát hành; Mở lại giải quyết đơn — quyết định đã phát hành; Đình chỉ giải quyết đơn — quyết định đã phát hành; Trình ký văn bản giải quyết đơn; Ghi văn bản giải quyết đơn đã phát hành; Trình ký thông báo kết luận cho người tố cáo |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Lập danh mục bảo đảm; Thêm dòng danh mục; Gửi lại cho thủ kho; Tổng hợp danh mục cấp dưới; Nhắc cấp dưới chưa nộp; Xác nhận đã báo danh mục lên cấp trên — văn bản báo đã phát hành |
| Hậu cần – kỹ thuật | Trang bị | `/dqtv/equipment` | Trang cấp, đăng ký số hiệu vũ khí; Đăng ký, lập sổ số hiệu vũ khí; Vào sổ từ phiếu nhập (chờ ký) |
| Hậu cần – kỹ thuật | Trang phục | `/dqtv/uniforms` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Sự cố trang phục (mất, hỏng) — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/uniform-incidents` | Báo mất, hỏng trang phục; Ghi đã nộp tiền bồi thường; Đề nghị xử lý kỷ luật người làm mất, hỏng trang phục |
| Hậu cần – kỹ thuật | Đề nghị trang bị — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/provision-requests` | Lập đề nghị trang bị; Thêm dòng đề nghị; Bỏ dòng đề nghị; Gửi lại cho Chỉ huy trưởng; Trình ký văn bản đề nghị trang bị; Xác nhận đã trình cấp trên — văn bản đề nghị đã phát hành |
| Hậu cần – kỹ thuật | Phiếu nhập kho — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/stock-in-slips` | Vào sổ đăng ký |
| Tài chính | Bảng thanh toán trợ cấp | `/dqtv/benefit-batches` | Lập bảng thanh toán |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi; Người tạo tờ trình xem nội dung văn bản mật; Trình ký văn bản giao việc; Rút về văn bản giao việc đang chờ ký |
| Ứng dụng di động | Tài khoản ứng dụng di động | `/dqtv/tai-khoan-di-dong` | Cấp tài khoản di động; Ghi nhận người dùng đã kích hoạt; Khoá tài khoản; Mở khoá tài khoản; Đặt lại xác thực hai lớp; Gửi lại hồ sơ ra ứng dụng; Cấp lại mật khẩu; Thu hồi tài khoản |
| Ứng dụng di động | Đề nghị sửa thông tin hồ sơ | `/dqtv/de-nghi-sua-ho-so` | Nhận đề nghị sửa thông tin hồ sơ từ ứng dụng; Đề xuất sửa hoặc không sửa |

### AC-TLTH — Trợ lý Tác huấn

Cấp sử dụng: Xã. Mục trên rãnh điều hướng: 24. Số việc (bước) được làm: 260.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Trợ lý Tác huấn — tệp `anh/vai-tlth-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Điều chỉnh, thu hồi bản giao: Văn thư cấp nhận trả lại văn bản điều chỉnh; Văn thư cấp nhận trả lại văn bản thu hồi; Mở đề nghị điều chỉnh; Sửa đề nghị điều chỉnh; Huỷ đề nghị điều chỉnh; Trình ký văn bản đề nghị điều chỉnh; Đề nghị điều chỉnh được gửi đi<br>Kết quả trả lên cấp trên: Soạn kết quả trả lên; Sửa kết quả đang soạn; Huỷ bản kết quả chưa trả lên<br>Bản giao xuống cấp dưới: Bị cấp nhận trả lại; Báo cáo đã thực hiện xong; Báo tiến độ theo lời nhắc<br>Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi chỉ tiêu bồi dưỡng; Gỡ chỉ tiêu khỏi dự thảo<br>Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi thời gian, địa điểm bồi dưỡng; Thay thời gian, địa điểm đã ghi<br>Kế hoạch, văn kiện: Soạn dự thảo kế hoạch, văn kiện; Sửa nội dung dự thảo; Ghi thời gian chuyển trạng thái; Ghi quy mô mở rộng; Nối căn cứ nhiệm vụ; Nối vào nhiệm vụ và kế hoạch cấp trên; Đưa dự thảo về sửa; Soạn một điều; Sửa một điều; Chọn lực lượng phối hợp; Chuyển Chỉ huy trưởng — đã soạn xong; Huỷ dự thảo; Thu bản thảo về để sửa tiếp; Trình ký tờ trình văn kiện; Cấp trên trả lại tờ trình kế hoạch về dự thảo; Xác nhận phê duyệt, đính kèm ảnh; Ghi văn bản Uỷ ban nhân dân ban hành; Nhắc đến hạn rà soát; Dự kiến một tình huống; Sửa tình huống đã dự kiến; Gỡ tình huống khỏi kế hoạch; Mở bản điều chỉnh; Xem nội dung văn kiện mật (người soạn); Xem nội dung văn kiện mật (người được giao)<br>Nhiệm vụ trên giao: Mở việc theo luật; Sửa nội dung nhiệm vụ; Thêm chỉ tiêu; Chép chỉ tiêu từ bản giao; Xếp việc vào một việc luật giao; Sửa chỉ tiêu; Gỡ chỉ tiêu khỏi kế hoạch; Gỡ việc phải làm khỏi kế hoạch; Sửa việc phải làm; Bổ chỉ tiêu theo kỳ; Thêm mốc thời gian; Mở lại để sửa chỉ tiêu; Đánh dấu đã xong; Đóng việc — cấp trên đã thu hồi; Mở lại việc<br>Dân quân tham gia huấn luyện do cấp trên tổ chức: Đưa người đi; Rút lại |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Thanh tra, kiểm tra (thẻ trong màn Kế hoạch, chỉ tiêu) | `/dqtv/ke-hoach?the=kiem-tra` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Ứng phó sự cố | `/dqtv/alerts` | Tiếp nhận tin cảnh báo; Bắt đầu xác minh; Chuyển tin sang cơ quan khác |
| Tác chiến, SSCĐ | Điều động làm nhiệm vụ | `/dqtv/orders` | Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh; Trình ký tờ trình điều động; Trình ký lệnh điều động; Chủ tịch UBND xã không nhất trí; Tiếp nhận, triển khai lệnh; Nhận quyết định điều động của cấp trên; Xếp người theo quyết định; Xác nhận đủ người, thực hiện nhiệm vụ; Ghi nhận phối hợp lực lượng; Trình ký đề nghị UBND huy động; Ghi kết quả huy động; Hoàn thành nhiệm vụ, báo cáo; Khóa số ngày làm nhiệm vụ; Đề nghị xử lý vi phạm người không chấp hành điều động |
| Tác chiến, SSCĐ | Điều động trong tình trạng đặc biệt | `/dqtv/special-deployments` | Nhận lệnh cấp trên; Mở hồ sơ theo lệnh cấp trên ngoài hệ; Trình ký mệnh lệnh điều động; Trình ký báo cáo tình hình lên Bộ CHQS tỉnh; Báo cáo tình hình lên Bộ CHQS tỉnh; Gắn vào vụ việc ứng phó; Gắn văn bản lệnh cấp trên; Kết thúc, nhận người và vũ khí về; Khoá ngày công |
| Tác chiến, SSCĐ | Xử lý tàu bay không người lái | `/dqtv/drone-cases` | Ghi tin tàu bay không người lái; Kiểm tra phép bay; Đình chỉ bay; Gây nhiễu, buộc hạ cánh, thu giữ; Bàn giao thiết bị thu giữ; Khép vụ |
| Tác chiến, SSCĐ | Lực lượng trên địa bàn | `/dqtv/forces` | Ghi nhận lực lượng trên địa bàn; Sửa thông tin lực lượng; Mở đợt rà soát định kỳ; Xác nhận còn phù hợp, đặt hạn kế tiếp; Ghi nhận thôi đóng quân trên địa bàn |
| Tác chiến, SSCĐ | Trạng thái sẵn sàng chiến đấu — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/trang-thai-sscd` | Chuyển mức sẵn sàng chiến đấu của một đơn vị; Ghi giờ chuyển xong trạng thái; Mở việc lập kế hoạch của mức cao, toàn bộ (hệ tự làm khi đủ điều kiện) |
| Tác chiến, SSCĐ | Cấp độ phòng thủ dân sự của vụ việc — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/cases` | Soạn đề xuất ban bố cấp độ phòng thủ dân sự; Sửa dự thảo đề xuất ban bố; Trình ký văn bản đề xuất ban bố cấp độ phòng thủ dân sự; Rút đề xuất ban bố về để sửa; Kéo dài, rút ngắn thời gian áp dụng; Trình ký văn bản đề xuất bãi bỏ cấp độ phòng thủ dân sự |
| Tác chiến, SSCĐ | Vụ việc ứng phó — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/cases` | Ghi diễn biến; Ghi nhận hiệp đồng; Trình ký đề nghị Uỷ ban nhân dân huy động; Ghi kết quả huy động; Gắn lệnh giới nghiêm; Ghi tình trạng khẩn cấp; Thống kê thiệt hại; Chốt ngày công của vụ việc; Đề nghị xử lý vi phạm người không chấp hành điều động ứng phó |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Lập kế hoạch huấn luyện; Sửa kế hoạch; Trình ký tờ trình kế hoạch huấn luyện; Xác nhận văn bản cho phép dùng đạn thật; Ghi phê duyệt của cấp trên; Ghi cấp trên không duyệt; Nhận lại để sửa; Trình ký tờ trình nội dung, thời gian huấn luyện; Gửi tờ trình nội dung, thời gian lên quân khu; Triệu tập chiến sĩ; Điểm danh, bắt đầu huấn luyện; Ghi lượt quét mã QR điểm danh; Báo cáo kết quả huấn luyện; Khóa số ngày tham gia (hệ tự làm khi đủ điều kiện); Dựng dự thảo văn bản báo cáo kết quả (hệ tự làm khi đủ điều kiện); Trình ký quyết định trao giải hội thi, hội thao; Ghi giải hội thi, hội thao — quyết định đã phát hành; Ghi giấy chứng nhận tập huấn; Đề nghị xử lý vi phạm người vắng huấn luyện |
| Huấn luyện, giáo dục | Người thuộc diện bồi dưỡng QP&AN | `/dqtv/gdqp-trainees` | Giấy chứng nhận bồi dưỡng kiến thức QP&AN: Cấp giấy chứng nhận cho người học; Nhập giấy chứng nhận cấp từ trước; Thay giấy chứng nhận bằng giấy cấp lại; Thu hồi giấy chứng nhận theo quyết định<br>Sổ người thuộc diện bồi dưỡng kiến thức QP&AN: Nạp người vào sổ bồi dưỡng; Hệ đưa người có chức vụ vào sổ bồi dưỡng; Nối người thuộc diện bồi dưỡng với hồ sơ công dân<br>Nhóm đối tượng bồi dưỡng của người: Ghi nhóm đối tượng; Khép nhóm đối tượng; Hệ xếp nhóm đối tượng theo chức vụ; Hệ khép nhóm đối tượng khi thôi giữ chức vụ |
| Huấn luyện, giáo dục | Khoá bồi dưỡng QP&AN | `/dqtv/refresher-courses` | Học viên của khoá bồi dưỡng: Triệu tập người học vào khoá; Ghi người học hoàn thành; Ghi người học không hoàn thành<br>Khoá bồi dưỡng kiến thức QP&AN: Lập kế hoạch khoá bồi dưỡng; Ghi quyết định duyệt kế hoạch khoá; Triệu tập người học; Trình ký văn bản trình duyệt kế hoạch khoá; Trình Tư lệnh duyệt kế hoạch khoá; Trình ký văn bản đề nghị triệu tập; Trình Tư lệnh ký triệu tập; Gửi kế hoạch khoá cho Chủ tịch Hội đồng GDQPAN; Gửi đề nghị triệu tập cho Chủ tịch Hội đồng GDQPAN; Ghi kết quả khoá; Ghi quyết định cấp giấy chứng nhận; Trình Chỉ huy trưởng ký quyết định cấp giấy |
| Huấn luyện, giáo dục | Cấp lại, thu hồi giấy chứng nhận QP&AN | `/dqtv/certificate-cases` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Chiến sĩ | `/dqtv/members` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Đơn vị | `/dqtv/units` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Nhận đề nghị về giấy chứng nhận; Ghi quyết định giải quyết đề nghị; Đánh dấu đề nghị quá hạn xem xét; Cấp lại giấy chứng nhận; Cấp bản sao từ sổ gốc; Ghi chỉnh sửa nội dung giấy |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Mở hồ sơ thu hồi giấy chứng nhận; Ghi quyết định thu hồi giấy chứng nhận |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi nhận đơn khiếu nại quyết định kỷ luật; Thẩm định điều kiện khiếu nại; Soạn dự thảo quyết định giải quyết khiếu nại; Trình ký quyết định giải quyết khiếu nại; Ghi quyết định giải quyết khiếu nại đã ký ngoài hệ thống, đính kèm ảnh; Tạo yêu cầu báo cáo lên cấp trên<br>Lượt trình đề nghị kỷ luật: Ghi nhận quyết định của Chủ tịch UBND cấp xã từ văn bản đến (khoản 5); Ghi nhận quyết định của người đứng đầu cơ quan, tổ chức từ văn bản đến (khoản 5); Ghi nhận văn bản không đồng ý tước danh hiệu (khoản 5)<br>Vụ việc kỷ luật: Lập hồ sơ vụ việc kỷ luật; Lập hồ sơ vụ việc kỷ luật của chỉ huy Ban CHQS cơ quan, tổ chức; Mở hồ sơ kỷ luật từ đề nghị ở hồ sơ nguồn; Xác minh hành vi vi phạm; Bước 1/7 — Tự kiểm điểm; Bước 2/7 — Họp kiểm điểm; Bước 3/7 — Xác minh; Bước 4/7 — Lập kết luận vi phạm; Bước 6/7 — Hoàn thiện hồ sơ kết luận; Đề xuất hình thức kỷ luật và cấp có thẩm quyền quyết định; Trình ký tờ đề nghị quyết định kỷ luật; Báo cấp trên: Ban CHQS trả lại quyết định kỷ luật, cần ban hành bản thay thế; Trình ký quyết định kỷ luật (khoản 3); Ghi quyết định của tiểu đội trưởng, thuyền trưởng, khẩu đội trưởng (khoản 1), đính bản đã ký; Ghi quyết định của trung đội trưởng, thôn đội trưởng (khoản 2), đính bản đã ký; Ghi quyết định của tiểu đoàn trưởng, hải đoàn trưởng (khoản 4), đính bản đã ký; Công bố quyết định kỷ luật; Tính lại thời hạn công nhận tiến bộ; Tạm dừng xử lý vụ việc; Tiếp tục xử lý — về chặng đã dừng; Bàn giao người/phương tiện/hồ sơ (khoản 5, Điều 32 khoản 3); Miễn bàn giao (bị tòa án tuyên án phạt tù); Ghi nhận ngăn chặn khẩn cấp và báo cáo (Điều 32 khoản 1); Đánh dấu không chấp hành kiểm điểm (Điều 32 khoản 2); Bước 2/7 (thay thế) — Họp chỉ huy, cấp ủy quyết định hình thức kỷ luật; Ghi hình thức kỷ luật mới theo quyết định giải quyết khiếu nại; Khép vụ việc khi quyết định giải quyết khiếu nại huỷ bỏ quyết định kỷ luật; Công nhận tiến bộ khi đủ 12 tháng (khiển trách, cảnh cáo); Công nhận tiến bộ khi đủ 24 tháng (giáng chức, cách chức); Đánh dấu vụ việc sắp hết thời hạn xử lý kỷ luật |
| Chính trị | Vi phạm hành chính | `/dqtv/violation-cases` | Lập biên bản vi phạm hành chính; Lập vụ vi phạm từ đề nghị ở hồ sơ nguồn; Xác minh tình tiết; Tiếp nhận giải trình; Hoàn tất xác minh; Trình ký văn bản chuyển cơ quan tố tụng; Chuyển cơ quan tố tụng; Đề xuất mức phạt, định tuyến cấp thẩm quyền; Trình ký tờ trình kèm dự thảo quyết định xử phạt; Trình ký văn bản chuyển cấp tỉnh; Chuyển cấp tỉnh; Ghi nhận quyết định xử phạt đã ký, đính kèm ảnh; Giao, gửi quyết định xử phạt; Ghi nhận đối tượng tự nguyện chấp hành; Lập hồ sơ đề nghị cưỡng chế thi hành; Ghi nhận quyết định cưỡng chế đã ký, đính kèm ảnh; Ghi nhận kết quả thi hành cưỡng chế; Ghi nhận đã thi hành tịch thu tang vật; Cập nhật tiến độ khắc phục hậu quả; Xác nhận hoàn thành khắc phục hậu quả; Nộp đơn khiếu nại quyết định xử phạt; Ghi nhận quyết định giải quyết khiếu nại đã ký, đính kèm ảnh; Đối chiếu, ghi nhận kết quả giải quyết khiếu nại; Ghi nhận quyết định hủy bỏ toàn bộ quyết định xử phạt đã ký, đính kèm ảnh; Đối chiếu, ghi nhận quyết định hủy bỏ toàn bộ đã ký; Trình ký văn bản chuyển cơ quan tố tụng sau khi hủy bỏ quyết định xử phạt; Chuyển cơ quan tố tụng sau khi hủy bỏ quyết định xử phạt; Ghi nhận quyết định đính chính/sửa đổi một phần đã ký, đính kèm ảnh; Đối chiếu, ghi nhận quyết định đính chính/sửa đổi một phần đã ký; Đề nghị xử lý kỷ luật người vi phạm |
| Chính trị | Tuyên truyền, vận động | `/dqtv/outreach-sessions` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Lưu hồ sơ của việc vào lưu trữ; Lưu hồ sơ nghiệp vụ vào lưu trữ; Cập nhật năm công việc kết thúc; Điều chỉnh thời hạn lưu trữ |
| Văn thư | Báo cáo định kỳ | `/dqtv/periodic-reports` | Lập báo cáo định kỳ; Ghi chỉ tiêu báo cáo; Tổng hợp báo cáo cấp dưới; Nhắc đơn vị chưa nộp; Đánh dấu báo cáo quá hạn nộp; Trình ký văn bản báo cáo định kỳ; Gửi báo cáo; Bổ sung phụ lục, ghi chú; Gửi lại báo cáo |
| Văn thư | Báo cáo đột xuất | `/dqtv/ad-hoc-reports` | Lập báo cáo đột xuất; Soạn nội dung báo cáo; Trình ký văn bản báo cáo đột xuất; Gửi báo cáo đột xuất; Đánh dấu báo cáo đột xuất quá hạn trả |

### AC-NVQK — Nhân viên quân khí kiêm thủ kho

Cấp sử dụng: Xã. Mục trên rãnh điều hướng: 8. Số việc (bước) được làm: 55.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Nhân viên quân khí kiêm thủ kho — tệp `anh/vai-nvqk-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, văn kiện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/van-kien` | Xem nội dung văn kiện mật (người được giao) |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Xác nhận bảo đảm vật chất |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Ghi chú dòng danh mục; Đối chiếu tồn thật; Trả lại cho người lập; Trình ký văn bản báo danh mục |
| Hậu cần – kỹ thuật | Trang bị | `/dqtv/equipment` | Lập phiếu đưa đi bảo dưỡng, sửa chữa; Nhận về từ bảo dưỡng; Khai báo mất, hư hỏng; Trình ký văn bản báo tỉnh việc mất vũ khí, đạn, vật liệu nổ; Báo tỉnh việc mất vũ khí, đạn, vật liệu nổ; Đề nghị xử lý kỷ luật người làm mất, hỏng; Đăng ký bổ sung khoản thừa từ kiểm kê; Giữ chỗ cho đợt huấn luyện; Khóa khẩu mất khi huấn luyện; Nhận về sau huấn luyện |
| Hậu cần – kỹ thuật | Trang phục | `/dqtv/uniforms` | Lập nhu cầu, dự trù trang phục; Huỷ bản dự trù lập sai |
| Hậu cần – kỹ thuật | Trang phục cấp cho từng cá nhân — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/member-uniforms` | Cấp trang phục cho chiến sĩ; Cấp đổi trang phục hết niên hạn; Thu hồi trang phục cá nhân |
| Hậu cần – kỹ thuật | Phiếu cấp phát huấn luyện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/training-allocations` | Lập phiếu cấp phát huấn luyện; Thêm dòng trang bị; Bỏ dòng trang bị; Hoàn tất phiếu; Trình ký tờ trình phân bổ trang bị huấn luyện; Ghi đã xuất cấp; Ghi quyết toán dòng trang bị; Đóng đợt, cập nhật sổ |
| Hậu cần – kỹ thuật | Phiếu xuất kho trang phục — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/uniform-stock-out-slips` | Lập phiếu xuất kho theo lệnh cấp phát; Ký xuất kho, chốt chứng từ |
| Hậu cần – kỹ thuật | Đợt thu hồi, thanh lý — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/disposal-batches` | Thêm khoản vào đợt; Trình ký tờ trình thanh, xử lý; Nhận quyết định thanh lý, đính kèm ảnh |
| Hậu cần – kỹ thuật | Sự cố trang phục (mất, hỏng) — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/uniform-incidents` | Xác nhận đã cấp lại |
| Hậu cần – kỹ thuật | Dòng kiểm kê — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/inventory-checks` | Ghi kết quả đếm một khoản; Sửa kết quả đếm; Ghi nhận đã xử lý chênh lệch |
| Hậu cần – kỹ thuật | Đợt kiểm kê — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/inventory-checks` | Trình ký tờ trình kết quả kiểm kê |
| Hậu cần – kỹ thuật | Đợt mua sắm — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/procurements` | Nhận hàng |
| Hậu cần – kỹ thuật | Đề nghị trang bị — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/provision-requests` | Khép đề nghị — đã nhập kho đủ |
| Hậu cần – kỹ thuật | Phiếu nhập kho — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/stock-in-slips` | Lập phiếu nhập kho; Thêm dòng vào phiếu nhập; Đính ảnh chứng từ nhập kho; Ghi nhận thiếu (biên bản); Chuyển sang ghi sổ |
| Hậu cần – kỹ thuật | Phiếu nhập kho trang phục — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/uniform-stock-in-slips` | Lập phiếu nhập kho trang phục; Thêm dòng vào phiếu nhập; Đính ảnh biên bản giao nhận; Ghi nhận thiếu (biên bản) |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi |

### AC-NVVT — Nhân viên văn thư

Cấp sử dụng: Xã. Mục trên rãnh điều hướng: 10. Số việc (bước) được làm: 59.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Nhân viên văn thư — tệp `anh/vai-nvvt-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, văn kiện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/van-kien` | Gửi cấp có thẩm quyền; Vào sổ, cấp số và ban hành; Nhắc đến hạn rà soát; Xem nội dung văn kiện mật (văn thư); Xem nội dung văn kiện mật (người được giao) |
| Tác chiến, SSCĐ | Điều động trong tình trạng đặc biệt | `/dqtv/special-deployments` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Điều động làm nhiệm vụ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/orders` | Vào sổ và gửi Bộ CHQS tỉnh; Cấp số lệnh điều động |
| Tác chiến, SSCĐ | Đợt mở rộng lực lượng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/mo-rong` | Gửi Chủ tịch Uỷ ban nhân dân cấp xã |
| Huấn luyện, giáo dục | Huấn luyện, hội nghị — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/plans` | Gửi Bộ CHQS tỉnh |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Gửi tờ trình thành lập; Vào sổ, phát hành quyết định thành lập; Vào sổ, phát hành văn bản không đồng ý thành lập |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Gửi tờ trình giải thể; Vào sổ, phát hành quyết định giải thể; Vào sổ, phát hành văn bản không đồng ý giải thể |
| Quân lực | Ban CHQS cấp xã | `/dqtv/ban-chqs` | Ghi nhận con dấu, đăng ký mẫu dấu; Đổi con dấu |
| Quân lực | Chế độ chính sách — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/claims` | Trình cấp có thẩm quyền |
| Quân lực | Chức vụ chỉ huy dân quân tự vệ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/chuc-vu` | Gửi tờ trình xin ý kiến Chủ tịch UBND xã và Bộ CHQS tỉnh; Gửi tờ trình đề nghị bổ nhiệm lên cấp có thẩm quyền; Vào sổ, phát hành quyết định bổ nhiệm; Vào sổ, phát hành quyết định miễn nhiệm; Vào sổ, gửi tờ trình đề nghị miễn nhiệm lên cấp có thẩm quyền; Vào sổ, cấp số và phát hành quyết định bổ nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức); Vào sổ, cấp số và phát hành quyết định miễn nhiệm (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức) |
| Quân lực | Kỳ tuyển chọn — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/ky-tuyen-chon` | Gửi Chủ tịch Uỷ ban nhân dân cấp xã |
| Quân lực | Đợt hoàn thành nghĩa vụ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/dot-hoan-thanh-nghia-vu` | Gửi Chủ tịch Uỷ ban nhân dân cấp xã |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi giải quyết khiếu nại — quyết định đã phát hành<br>Lượt trình đề nghị kỷ luật: Mở lượt trình khi phát hành tờ đề nghị; Văn thư cấp trên trả lại tờ đề nghị<br>Vụ việc kỷ luật: Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3); Đã gửi tờ đề nghị — chờ cấp có thẩm quyền; Cấp trên trả lại tờ đề nghị — nộp lại; Cấp có thẩm quyền đã quyết định; Cấp có thẩm quyền không đồng ý |
| Chính trị | Lượt trình và xem xét hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-submissions` | Mở lượt trình lên cấp trên; Văn bản trình cấp Bộ Quốc phòng, Nhà nước đã phát hành |
| Chính trị | Vụ việc vi phạm hành chính — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/violation-cases` | Gửi tờ trình kèm dự thảo quyết định xử phạt lên Chủ tịch UBND |
| Hậu cần – kỹ thuật | Phiếu cấp phát huấn luyện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/training-allocations` | Gửi Bộ CHQS tỉnh |
| Hậu cần – kỹ thuật | Đợt thu hồi, thanh lý — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/disposal-batches` | Gửi đề nghị thanh lý lên tỉnh |
| Hậu cần – kỹ thuật | Đợt kiểm kê — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/inventory-checks` | Gửi Bộ CHQS tỉnh |
| Tài chính | Dự toán, theo dõi ngân sách cấp xã — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/du-toan-ngan-sach` | Gửi Uỷ ban nhân dân cấp xã |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Tiếp nhận, đăng ký văn bản đến; Văn bản trong hệ tới sổ đến; Tiếp nhận vào sổ đến; Chuyển thẳng người xử lý; Trả lại nơi gửi; Bổ sung phụ lục, ghi chú; Đánh dấu văn bản trong hệ quá hạn tiếp nhận; Văn thư xem nội dung văn bản mật; Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Nhập văn bản đã ký ngoài hệ; Vào sổ theo dõi mẫu KC (chưa ghi số); Vào sổ, cấp số và phát hành; Bổ sung phụ lục, ghi chú; Văn thư xem nội dung văn bản mật; Đánh dấu văn bản đã ký quá hạn phát hành; Báo văn thư văn bản khẩn đã ký chờ phát hành |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Ghi vị trí bản giấy |

### AC-NVTC — Nhân viên tài chính kiêm hậu cần

Cấp sử dụng: Xã. Mục trên rãnh điều hướng: 18. Số việc (bước) được làm: 71.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Nhân viên tài chính kiêm hậu cần — tệp `anh/vai-nvtc-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, văn kiện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/van-kien` | Xem nội dung văn kiện mật (người được giao) |
| Tác chiến, SSCĐ | Ứng phó sự cố | `/dqtv/alerts` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Công trình, đất đai | `/dqtv/defence-works` | Lập phương án, hoàn thiện pháp lý quỹ đất; Trình ký tờ trình phương án quỹ đất; Trình phương án quỹ đất; Trả lại phương án quỹ đất về nháp khi tỉnh trả tờ trình; Trình ký tờ trình đầu tư; Trình chủ trương, thiết kế đầu tư xây dựng; Trả lại hồ sơ về quỹ đất sẵn sàng khi tỉnh trả tờ trình đầu tư; Nghiệm thu công trình; Ghi tăng tài sản, đưa vào sổ quản lý; Ghi nhận hiện trạng khai thác, sử dụng; Đề nghị sửa chữa, bảo trì; Hoàn thành, nghiệm thu sửa chữa; Đề nghị thu hồi, bàn giao, chuyển mục đích; Ghi kiểm kê công trình, đất; Cập nhật phạm vi bảo vệ; Mở hồ sơ công trình, đất đang quản lý từ đợt khởi tạo |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Lập dự trù kinh phí; Xác nhận bảo đảm kinh phí |
| Huấn luyện, giáo dục | Đào tạo chỉ huy | `/dqtv/dao-tao` | Ghi nhận đã thanh toán cho nhà trường |
| Quân lực | Ban CHQS cấp xã | `/dqtv/ban-chqs` | Ghi nhận tài khoản riêng; Ghi nhận trụ sở, thao trường |
| Quân lực | Hồ sơ chế độ | `/dqtv/claims` | Chi trả chế độ; Chi trả theo bảng thanh toán |
| Quân lực | Hồ sơ bồi thường thiệt hại | `/dqtv/compensation-cases` | Tiếp nhận đơn yêu cầu bồi thường; Kiểm tra tính hợp lệ; Lập hồ sơ trình quyết định chi trả; Ghi nhận đã thu tiền bồi thường |
| Quân lực | Bảng phụ cấp chức vụ tháng | `/dqtv/allowance-sheets` | Lập bảng chi trả phụ cấp tháng; Điều chỉnh một dòng của bảng; Trình bảng phụ cấp cho Chỉ huy trưởng duyệt; Huỷ bảng phụ cấp; Ghi nhận đã chi phụ cấp tháng |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Chi trả tiền thưởng |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Trang bị | `/dqtv/equipment` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Trang phục | `/dqtv/uniforms` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Đợt mua sắm — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/procurements` | Lập đợt mua sắm; Thêm dòng mua; Ghi đơn giá dòng mua; Gắn khoản dự toán đã quyết; Ghi phê duyệt danh mục mua sắm; Trình ký văn bản đề nghị cấp giấy phép trang bị; Ghi giấy phép trang bị; Ghi giấy phép trang bị hết hạn; Thanh toán, quyết toán |
| Tài chính | Ngân sách | `/dqtv/du-toan-ngan-sach` | Lập dự toán ngân sách năm; Thêm khoản con; Sửa khoản con; Xoá khoản con; Trình ký tờ trình; Xác nhận UBND đã duyệt dự toán, đính kèm văn bản; Khoá sổ, lập quyết toán; Trình ký báo cáo quyết toán; Đã nộp báo cáo quyết toán cho Phòng Kinh tế xã; Lập bản điều chỉnh dự toán; Áp các dòng khoản điều chỉnh vào dự toán năm; Đóng ghi chi dự toán năm cũ; Mở khoảng khoá sổ dự toán; Bản điều chỉnh đã áp dụng |
| Tài chính | Bảng thanh toán trợ cấp | `/dqtv/benefit-batches` | Chi trả |
| Tài chính | Phiếu chi — ghi từng lần chi trên một dự trù đã duyệt, hoặc ghi thẳng vào khoản dự toán năm — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/de-nghi-cap-kinh-phi` | Ghi phiếu chi; Huỷ phiếu chi |
| Tài chính | Đề nghị cấp kinh phí theo nhiệm vụ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/de-nghi-cap-kinh-phi` | Lập dự trù kinh phí; Chốt số thực tế, lập đề nghị thanh toán; Tự khoá dự trù quá hạn quyết toán; Huỷ dự trù; Thêm dòng khoản; Bớt dòng khoản |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi |

### AC-CHT — Chỉ huy trưởng Ban CHQS xã

Cấp sử dụng: Xã. Mục trên rãnh điều hướng: 54. Số việc (bước) được làm: 248.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chỉ huy trưởng Ban CHQS xã — tệp `anh/vai-cht-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Duyệt và trả kết quả lên trên; Trả lại trợ lý sửa; Rút lại để bổ sung; Thay bằng bản mới<br>Bản giao xuống cấp dưới: Duyệt và giao xuống; Nhận việc cấp trên giao<br>Kế hoạch, văn kiện: Ghi nhận các bên đã cùng ký; Ký phê duyệt; Triển khai, tổ chức thực hiện; Mở đợt rà soát định kỳ; Nhắc đến hạn rà soát; Chốt số đã đạt của chỉ tiêu cuối kỳ; Kết luận rà soát, đặt hạn kế tiếp; Kết thúc kỳ, sơ kết, lưu; Thay bằng bản điều chỉnh; Giao người được xem văn kiện mật; Xem nội dung văn kiện mật (người ký); Xem nội dung văn kiện mật (người được giao)<br>Nhiệm vụ trên giao: Ghi nhận nhiệm vụ được giao; Phân công người xử lý; Xác nhận đã bóc đủ chỉ tiêu; Chuyển trả nơi giao; Mở lại khi rà soát |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Thanh tra, kiểm tra (thẻ trong màn Kế hoạch, chỉ tiêu) | `/dqtv/ke-hoach?the=kiem-tra` | Ban hành quyết định, kế hoạch kiểm tra; Tiến hành kiểm tra; Ký kết luận, nêu kiến nghị; Bắt đầu theo dõi khắc phục; Báo cáo đã khắc phục; Chấp nhận kết quả khắc phục; Trả lại, yêu cầu khắc phục tiếp; Xác nhận khắc phục xong, đóng cuộc; Ghi nhận đã công khai kết luận; Mở hồ sơ theo dõi kết luận giám sát; Khép hồ sơ theo dõi kết luận giám sát |
| Chung | Khởi tạo hiện trạng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/khoi-tao` | Xác nhận cả đợt khởi tạo |
| Tác chiến, SSCĐ | Ứng phó sự cố | `/dqtv/alerts` | Xác minh có thật; Bỏ tin — không có căn cứ |
| Tác chiến, SSCĐ | Điều động làm nhiệm vụ | `/dqtv/orders` | Lập lệnh điều động; Sửa dự thảo lệnh điều động; Nhận lại dự thảo để sửa; Huỷ dự thảo lệnh điều động; Đề nghị UBND huy động |
| Tác chiến, SSCĐ | Điều động trong tình trạng đặc biệt | `/dqtv/special-deployments` | Nhận lệnh cấp trên; Mở hồ sơ theo lệnh cấp trên ngoài hệ; Ra mệnh lệnh điều động; Bố trí người, vị trí, trạm; Huỷ hồ sơ |
| Tác chiến, SSCĐ | Xử lý tàu bay không người lái | `/dqtv/drone-cases` | Ghi tin tàu bay không người lái; Kiểm tra phép bay; Đình chỉ bay; Gây nhiễu, buộc hạ cánh, thu giữ; Bàn giao thiết bị thu giữ; Khép vụ |
| Tác chiến, SSCĐ | Mở rộng lực lượng | `/dqtv/mo-rong` | Đối chiếu bản ký gốc; Gọi vào lực lượng, khép đợt; Giải thể lực lượng mở rộng theo lệnh bãi bỏ; Huỷ đợt mở rộng |
| Tác chiến, SSCĐ | Công trình, đất đai | `/dqtv/defence-works` | Xác nhận hiện trạng công trình; Trả lại, đề nghị ghi lại hiện trạng |
| Tác chiến, SSCĐ | Công trình trong phạm vi bảo vệ | `/dqtv/zone-structures` | Báo công trình trong phạm vi bảo vệ |
| Tác chiến, SSCĐ | Lực lượng trên địa bàn | `/dqtv/forces` | Xác nhận đã trao đổi, thống nhất; Ghi nhận đã vào quy chế phối hợp; Ghi nhận biên bản buổi thống nhất |
| Tác chiến, SSCĐ | Trạng thái sẵn sàng chiến đấu — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/trang-thai-sscd` | Ghi nhận mức sẵn sàng chiến đấu của địa bàn; Nâng lên mức tăng cường; Nâng lên mức cao; Nâng lên mức toàn bộ; Hạ xuống mức cao; Hạ xuống mức tăng cường; Hạ xuống mức thường xuyên |
| Tác chiến, SSCĐ | Cấp độ phòng thủ dân sự của vụ việc — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/cases` | Gửi đề xuất ban bố cấp độ phòng thủ dân sự; Rút hẳn đề xuất ban bố; Ghi nhận quyết định ban bố đã ký; Ghi nhận quyết định ban bố theo chỉ đạo của cấp trên; Ghi nhận không ban bố; Ghi nhận đã công bố, đã báo cáo cấp trên; Đề xuất bãi bỏ cấp độ phòng thủ dân sự; Ghi nhận quyết định bãi bỏ, đã công bố; Ghi nhận không bãi bỏ; Ghi nhận cấp trên bãi bỏ cấp độ; Cấp độ hết hiệu lực; Thay bằng hồ sơ cấp độ mới |
| Tác chiến, SSCĐ | Tài sản đã huy động của dân — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/cases` | Kê tài sản đã huy động; Hoàn trả tài sản cho chủ sở hữu; Ghi nhận tài sản hư hỏng; Trình ký văn bản thông báo gia hạn; Gia hạn trả tiền bồi thường; Ghi trễ hạn trả tiền bồi thường; Ghi nhận đã bồi thường |
| Tác chiến, SSCĐ | Vụ việc ứng phó — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/cases` | Mở vụ việc ứng phó; Huy động lực lượng, phương tiện; Rút đơn vị, trả phương tiện về kho; Bắt đầu ứng phó (hệ tự làm khi đủ điều kiện); Lập phương án hiệp đồng; Nâng cấp độ phòng thủ dân sự; Báo vụ việc lên Bộ CHQS tỉnh; Ghi nhận đã đề nghị Uỷ ban nhân dân huy động; Duyệt số ngày công; Kết thúc vụ việc |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Duyệt kết quả huấn luyện |
| Huấn luyện, giáo dục | Đào tạo chỉ huy | `/dqtv/dao-tao` | Ghi nhận học viên rời ghế theo diện được miễn 36 tháng; Ghi nhận học viên rời ghế trước hạn cam kết; Ghi nhận học viên rời ghế không do lỗi |
| Huấn luyện, giáo dục | Người thuộc diện bồi dưỡng QP&AN | `/dqtv/gdqp-trainees` | Đối chiếu giấy chứng nhận cấp từ trước; Trả lại giấy chứng nhận cấp từ trước |
| Huấn luyện, giáo dục | Khoá bồi dưỡng QP&AN | `/dqtv/refresher-courses` | Học viên của khoá bồi dưỡng: Triệu tập người học vào khoá<br>Khoá bồi dưỡng kiến thức QP&AN: Duyệt kế hoạch khoá; Trả lại kế hoạch khoá; Ký triệu tập người học; Trả lại danh sách triệu tập; Trả lại quyết định cấp giấy; Đối chiếu quyết định cấp giấy; Ký quyết định cấp giấy chứng nhận; Trả lại, chưa ký cấp giấy; Huỷ khoá bồi dưỡng |
| Huấn luyện, giáo dục | Cấp lại, thu hồi giấy chứng nhận QP&AN | `/dqtv/certificate-cases` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Sổ nghĩa vụ | `/dqtv/so-nguon` | Sổ nghĩa vụ: Cho tạm hoãn thực hiện nghĩa vụ; Đối chiếu quyết định đã ký; Đánh dấu quyết định đã dùng; Ghi miễn; Ghi miễn đăng ký; Hết căn cứ miễn, đưa về sổ; Ghi quyết định kéo dài độ tuổi; Kết nạp từ kỳ tuyển chọn; Trả người không kết nạp về sổ khi kỳ tuyển chọn khép; Đưa ra khỏi sổ vì đã chết<br>Đăng ký nghĩa vụ quân sự: Báo danh sách công dân đến tuổi đăng ký; Báo cáo kết quả đăng ký |
| Quân lực | Chiến sĩ | `/dqtv/members` | Kết nạp từ sổ nghĩa vụ; Kết nạp trong đợt mở rộng lực lượng; Cho thôi thực hiện nghĩa vụ trước thời hạn; Đưa ra khỏi danh sách dân quân tự vệ; Hoàn thành nghĩa vụ theo đợt; Kéo dài độ tuổi, thời hạn thực hiện nghĩa vụ |
| Quân lực | Quyết định cho thôi, đưa ra, kéo dài | `/dqtv/decisions` | Dòng quyết định cho thôi, đưa ra khỏi danh sách: Đối chiếu quyết định cho thôi, đưa ra khỏi danh sách; Đánh dấu đã áp dụng<br>Dòng quyết định kéo dài: Đối chiếu quyết định kéo dài; Đánh dấu đã áp dụng |
| Quân lực | Chức vụ của công dân | `/dqtv/chuc-vu-cong-dan` | Trả lại để sửa; Duyệt chức vụ; Trả lại đề nghị thôi giữ chức; Duyệt thôi giữ chức |
| Quân lực | Quyết định về một người | `/dqtv/person-decisions` | Đối chiếu quyết định về một người |
| Quân lực | Tuyển quân, giao quân | `/dqtv/tuyen-quan` | Huỷ đợt tuyển quân |
| Quân lực | Đơn vị | `/dqtv/units` | Chuyển trạng thái sẵn sàng chiến đấu |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Giáng chức, cách chức; Hết hiệu lực kỷ luật, trở lại giữ chức; Trả hồ sơ đề nghị bổ nhiệm về đơn vị đề nghị (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức); Trả hồ sơ đề nghị miễn nhiệm về đơn vị đề nghị (Ban CHQS cấp xã — hồ sơ của cơ quan, tổ chức); Thôi giữ chức do bị cách chức |
| Quân lực | Ban CHQS cấp xã | `/dqtv/ban-chqs` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Nhân sự Ban CHQS | `/dqtv/assignments` | Bố trí người vào chức danh; Sửa thông tin bố trí; Chuyển công tác, bắt đầu bàn giao; Đóng hồ sơ chức danh; Ghi nhận thay đổi, chuyển công tác; Chốt số tháng công tác tính thâm niên |
| Quân lực | Trình độ cán bộ | `/dqtv/cadre-qualifications` | Duyệt trình độ của trợ lý, nhân viên; Trả lại trình độ để sửa |
| Quân lực | Xã trọng điểm quốc phòng | `/dqtv/key-commune-batches` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Gọi quân nhân dự bị huấn luyện | `/dqtv/reserve-calls` | Ký biên bản, lập vụ vi phạm; Huỷ đợt gọi |
| Quân lực | Huy động lực lượng dự bị động viên | `/dqtv/reserve-mobilizations` | Huỷ lệnh lập sẵn; Ghi số, phát lệnh; Ký biên bản, lập vụ vi phạm; Ký biên bản chủ phương tiện, lập vụ vi phạm |
| Quân lực | Hồ sơ chế độ | `/dqtv/claims` | Chế độ chính sách: Khép hồ sơ theo đề nghị đã duyệt; Đối chiếu quyết định và ghi nhận mức hưởng; Chuẩn chi; Thu hồi chuẩn chi; Chuẩn chi theo bảng thanh toán; Thu hồi chuẩn chi theo bảng (huỷ bảng)<br>Đề nghị khép hồ sơ chế độ: Duyệt khép hồ sơ; Không đồng ý khép hồ sơ |
| Quân lực | Hồ sơ bồi thường thiệt hại | `/dqtv/compensation-cases` | Ký quyết định chi trả; Trả lại hồ sơ để lập lại; Khép hồ sơ, không chi trả |
| Quân lực | Bảng phụ cấp chức vụ tháng | `/dqtv/allowance-sheets` | Duyệt bảng chi trả phụ cấp tháng; Trả lại bảng phụ cấp để sửa |
| Quân lực | Tiếp nhận quân nhân xuất ngũ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/xuat-ngu` | Lập biên bản vi phạm vì đăng ký muộn |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Từ chối đề nghị, ghi lý do |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Khép hồ sơ, không thu hồi |
| Quân lực | Đề nghị của xã về xã trọng điểm quốc phòng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/key-commune-proposals` | Gửi đề nghị lên tỉnh — văn bản đã phát hành; Gửi lại đề nghị — văn bản đã phát hành; Rút đề nghị |
| Quân lực | Kỳ tuyển chọn — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/ky-tuyen-chon` | Đối chiếu bản ký gốc; Kết nạp vào Dân quân tự vệ |
| Quân lực | Đợt hoàn thành nghĩa vụ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/dot-hoan-thanh-nghia-vu` | Trả lại quyết định đã ghi; Đối chiếu bản ký gốc, hoàn thành nghĩa vụ |
| Quân lực | Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/members/cong-nhan-nvqs` | Trả lại Trợ lý Quân lực |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi nhận giải quyết khiếu nại của Chủ tịch UBND cấp xã (văn bản đến); Ghi nhận giải quyết khiếu nại của tiểu đội trưởng (quyết định nội bộ); Ghi nhận giải quyết khiếu nại của trung đội trưởng, thôn đội trưởng (quyết định nội bộ)<br>Vụ việc kỷ luật: Bước 5/7 — Cấp ủy thông qua kết luận; Bước 5/7 — Cấp ủy trả lại kết luận để sửa; Đối chiếu, công bố quyết định (khoản 1), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 2), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 4), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 5), chuyển K2→K3; Đình chỉ vụ việc, không xử lý kỷ luật; Đề xuất lại hình thức kỷ luật sau khi bị từ chối; Gia hạn thời hạn xử lý kỷ luật |
| Chính trị | Vi phạm hành chính | `/dqtv/violation-cases` | Kết thúc vụ việc, lưu hồ sơ |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Tuyên truyền, vận động | `/dqtv/outreach-sessions` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Trả lại, chưa ký |
| Hậu cần – kỹ thuật | Trang bị | `/dqtv/equipment` | Duyệt đưa đi bảo dưỡng, sửa chữa; Không duyệt, trả về kho; Xác minh có sự cố — do lỗi cá nhân; Xác minh có sự cố — bất khả kháng; Xác minh nhầm, trả về khả dụng; Ký xác nhận vào lực lượng (từ phiếu nhập); Huy động vào vụ việc; Trả về kho sau vụ việc; Loại khỏi sổ theo đợt thanh lý; Giao trang bị về đơn vị nhận theo quyết định giải thể |
| Hậu cần – kỹ thuật | Trang phục | `/dqtv/uniforms` | Cấp phát trang phục, sao mũ, phù hiệu; Không ký, trả lại vì dự trù không đúng |
| Hậu cần – kỹ thuật | Phiếu cấp phát huấn luyện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/training-allocations` | Chỉ huy trưởng tự duyệt |
| Hậu cần – kỹ thuật | Đợt thu hồi, thanh lý — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/disposal-batches` | Lập đợt thu hồi, thanh lý; Loại khỏi trang bị cả đợt |
| Hậu cần – kỹ thuật | Sự cố trang phục (mất, hỏng) — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/uniform-incidents` | Chính đáng — cho cấp lại; Không chính đáng — phải bồi thường |
| Hậu cần – kỹ thuật | Đợt kiểm kê — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/inventory-checks` | Mở đợt kiểm kê |
| Hậu cần – kỹ thuật | Đợt mua sắm — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/procurements` | Ký hợp đồng, chọn nhà thầu |
| Hậu cần – kỹ thuật | Đề nghị trang bị — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/provision-requests` | Trả lại cho người lập; Thu hồi bản đã trình; Ghi nhận quyết định trang bị của cấp trên |
| Hậu cần – kỹ thuật | Phiếu nhập kho — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/stock-in-slips` | Ký xác nhận phiếu nhập |
| Hậu cần – kỹ thuật | Phiếu nhập kho trang phục — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/uniform-stock-in-slips` | Ký xác nhận phiếu nhập, cộng tồn |
| Tài chính | Ngân sách | `/dqtv/du-toan-ngan-sach` | Rút về điều chỉnh; Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán |
| Tài chính | Bảng thanh toán trợ cấp | `/dqtv/benefit-batches` | Chuẩn chi; Huỷ bảng thanh toán |
| Tài chính | Đề nghị cấp kinh phí theo nhiệm vụ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/de-nghi-cap-kinh-phi` | Duyệt dự trù kinh phí; Duyệt quyết toán |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Ký duyệt, công bố phân phối; Xét văn bản có giao nhiệm vụ; Nêu tên người được xem văn bản mật; Chỉ huy xem nội dung văn bản mật; Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Ký số văn bản đi; Trả lại hồ sơ trình ký để sửa; Rút chữ ký trước khi phát hành; Người ký xem nội dung văn bản mật; Trả lại văn bản giao việc trình ký; Ký văn bản giao việc; Rút lại văn bản giao việc đã ký |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Duyệt rút ngắn thời hạn; Không duyệt rút ngắn thời hạn |
| Văn thư | Báo cáo định kỳ | `/dqtv/periodic-reports` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Báo cáo đột xuất | `/dqtv/ad-hoc-reports` | Xem danh sách, lọc, mở hồ sơ |
| Ứng dụng di động | Tài khoản ứng dụng di động | `/dqtv/tai-khoan-di-dong` | Xem danh sách, lọc, mở hồ sơ |
| Ứng dụng di động | Đề nghị sửa thông tin hồ sơ | `/dqtv/de-nghi-sua-ho-so` | Trả lại trợ lý; Duyệt sửa; Duyệt không sửa |

### AC-TCt — Cán bộ tài chính Bộ CHQS tỉnh

Cấp sử dụng: Tỉnh. Mục trên rãnh điều hướng: 6. Số việc (bước) được làm: 30.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Cán bộ tài chính Bộ CHQS tỉnh — tệp `anh/vai-tct-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Lập dự trù kinh phí; Xác nhận bảo đảm kinh phí |
| Chính trị | Hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-cases` | Chi trả tiền thưởng |
| Hậu cần – kỹ thuật | Đợt mua sắm — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/procurements` | Lập đợt mua sắm; Thêm dòng mua; Ghi đơn giá dòng mua; Gắn khoản dự toán đã quyết; Ghi phê duyệt danh mục mua sắm; Trình ký văn bản đề nghị cấp giấy phép trang bị; Ghi giấy phép trang bị; Ghi giấy phép trang bị hết hạn; Thanh toán, quyết toán |
| Tài chính | Ngân sách | `/dqtv/du-toan-ngan-sach` | Lập dự toán ngân sách năm (tổng hợp các xã); Thêm khoản con; Sửa khoản con; Xoá khoản con; Trình ký tờ trình; Xác nhận UBND tỉnh đã duyệt dự toán + định mức, đính kèm văn bản; Khoá sổ, lập quyết toán; Báo cáo cơ quan tài chính địa phương, đóng quyết toán; Lập bản điều chỉnh dự toán; Áp các dòng khoản điều chỉnh vào dự toán năm; Bản điều chỉnh đã áp dụng |
| Tài chính | Phiếu chi — ghi từng lần chi trên một dự trù đã duyệt, hoặc ghi thẳng vào khoản dự toán năm — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/de-nghi-cap-kinh-phi` | Ghi phiếu chi; Huỷ phiếu chi |
| Tài chính | Đề nghị cấp kinh phí theo nhiệm vụ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/de-nghi-cap-kinh-phi` | Lập dự trù kinh phí; Chốt số thực tế, lập đề nghị thanh toán; Huỷ dự trù; Thêm dòng khoản; Bớt dòng khoản |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Xem danh sách, lọc, mở hồ sơ |

### AC-BCHt — Bộ CHQS cấp tỉnh

Cấp sử dụng: Tỉnh. Mục trên rãnh điều hướng: 53. Số việc (bước) được làm: 196.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Bộ CHQS cấp tỉnh — tệp `anh/vai-bcht-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Duyệt và trả kết quả lên trên; Trả lại trợ lý sửa; Rút lại để bổ sung; Thay bằng bản mới<br>Bản giao xuống cấp dưới: Duyệt và giao xuống; Nhận việc cấp trên giao<br>Kế hoạch, văn kiện: Ghi nhận các bên đã cùng ký; Ký phê duyệt; Ghi nhận đã thẩm định; Phê duyệt kế hoạch của xã; Trả lại để bổ sung; Triển khai, tổ chức thực hiện; Mở đợt rà soát định kỳ; Nhắc đến hạn rà soát; Chốt số đã đạt của chỉ tiêu cuối kỳ; Kết luận rà soát, đặt hạn kế tiếp; Kết thúc kỳ, sơ kết, lưu; Thay bằng bản điều chỉnh; Giao người được xem văn kiện mật; Xem nội dung văn kiện mật (người ký)<br>Nhiệm vụ trên giao: Ghi nhận nhiệm vụ được giao; Phân công người xử lý; Xác nhận đã bóc đủ chỉ tiêu; Chuyển trả nơi giao; Mở lại khi rà soát |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Thanh tra, kiểm tra (thẻ trong màn Kế hoạch, chỉ tiêu) | `/dqtv/ke-hoach?the=kiem-tra` | Ban hành quyết định, kế hoạch kiểm tra; Tiến hành kiểm tra; Ký kết luận, nêu kiến nghị; Bắt đầu theo dõi khắc phục; Báo cáo đã khắc phục; Chấp nhận kết quả khắc phục; Trả lại, yêu cầu khắc phục tiếp; Xác nhận khắc phục xong, đóng cuộc; Ghi nhận đã công khai kết luận; Mở hồ sơ theo dõi kết luận giám sát; Khép hồ sơ theo dõi kết luận giám sát |
| Chung | Tham số — Mức trợ cấp ngày công lao động theo tỉnh — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/tham-so/dinh-muc-chi` | Duyệt mức; Trả về sửa |
| Tác chiến, SSCĐ | Ứng phó sự cố | `/dqtv/alerts` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Điều động làm nhiệm vụ | `/dqtv/orders` | Lập lệnh điều động; Nhất trí lệnh điều động; Không nhất trí; Sửa dự thảo lệnh điều động; Nhận lại dự thảo để sửa; Huỷ dự thảo lệnh điều động; Đề nghị UBND huy động |
| Tác chiến, SSCĐ | Điều động trong tình trạng đặc biệt | `/dqtv/special-deployments` | Ra lệnh cho xã trong tình trạng đặc biệt; Rút lệnh đã ra cho xã |
| Tác chiến, SSCĐ | Xử lý tàu bay không người lái | `/dqtv/drone-cases` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Mở rộng lực lượng | `/dqtv/mo-rong` | Đối chiếu bản ký gốc; Gọi vào lực lượng, khép đợt; Giải thể lực lượng mở rộng theo lệnh bãi bỏ; Huỷ đợt mở rộng |
| Tác chiến, SSCĐ | Công trình, đất đai | `/dqtv/defence-works` | Ký quyết định giao đất quốc phòng; Trình ký văn bản không duyệt phương án quỹ đất; Không duyệt phương án quỹ đất; Quyết định đầu tư; Trình ký văn bản không duyệt chủ trương đầu tư; Không duyệt chủ trương đầu tư; Duyệt sửa chữa, bảo trì; Trình ký văn bản không duyệt đề nghị sửa chữa; Không duyệt đề nghị sửa chữa; Ký quyết định thu hồi, bàn giao; Trình ký văn bản không duyệt đề nghị thu hồi; Không duyệt đề nghị thu hồi; Ghi nhận công trình của đơn vị quân đội; Cập nhật công trình của đơn vị quân đội; Ghi nhận công trình ra khỏi danh sách; Mở hồ sơ công trình của đơn vị quân đội từ đợt khởi tạo |
| Tác chiến, SSCĐ | Công trình trong phạm vi bảo vệ | `/dqtv/zone-structures` | Thêm công trình trong phạm vi bảo vệ; Xác nhận, phân loại công trình; Bác bỏ — không thuộc diện; Ghi phương án Thủ tướng phê duyệt; Ghi quyết định bồi thường; Ghi kết quả xử lý công trình không hợp pháp; Ghi xử lý xong; Dừng xử lý — công trình quốc phòng đã rút khỏi danh mục, ra khỏi danh sách |
| Tác chiến, SSCĐ | Lực lượng trên địa bàn | `/dqtv/forces` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Phê duyệt kế hoạch huấn luyện; Phê duyệt kế hoạch huấn luyện của tỉnh; Phê duyệt kế hoạch của cấp mình; Trả lại kế hoạch huấn luyện; Phê duyệt nội dung, thời gian huấn luyện; Trả lại nội dung, thời gian huấn luyện; Duyệt kết quả huấn luyện; Ghi nhận kiểm tra công tác tổ chức |
| Huấn luyện, giáo dục | Đào tạo chỉ huy | `/dqtv/dao-tao` | Phong quân hàm thiếu úy sĩ quan dự bị; Ghi nhận học viên mất ghế vì xã dư Phó |
| Huấn luyện, giáo dục | Người thuộc diện bồi dưỡng QP&AN | `/dqtv/gdqp-trainees` | Đối chiếu giấy chứng nhận cấp từ trước; Trả lại giấy chứng nhận cấp từ trước |
| Huấn luyện, giáo dục | Khoá bồi dưỡng QP&AN | `/dqtv/refresher-courses` | Học viên của khoá bồi dưỡng: Triệu tập người học vào khoá<br>Khoá bồi dưỡng kiến thức QP&AN: Duyệt kế hoạch khoá; Trả lại kế hoạch khoá; Ký triệu tập người học; Trả lại danh sách triệu tập; Trả lại quyết định cấp giấy; Đối chiếu quyết định cấp giấy; Ký quyết định cấp giấy chứng nhận; Trả lại, chưa ký cấp giấy; Huỷ khoá bồi dưỡng |
| Huấn luyện, giáo dục | Cấp lại, thu hồi giấy chứng nhận QP&AN | `/dqtv/certificate-cases` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Sổ nghĩa vụ | `/dqtv/so-nguon` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Chiến sĩ | `/dqtv/members` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Quyết định về một người | `/dqtv/person-decisions` | Đối chiếu quyết định về một người |
| Quân lực | Tuyển sinh quân sự | `/dqtv/military-candidates` | Kết luận đủ tiêu chuẩn; Kết luận không đủ tiêu chuẩn; Bàn giao hồ sơ cho trường |
| Quân lực | Tuyển quân, giao quân | `/dqtv/tuyen-quan` | Yêu cầu xã bổ sung danh sách; Trình ký văn bản xác nhận danh sách; Tỉnh xác nhận danh sách — văn bản đã phát hành |
| Quân lực | Đơn vị | `/dqtv/units` | Chuyển trạng thái sẵn sàng chiến đấu; Chuyển đơn vị con theo quyết định giải thể đơn vị cấp trên |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Xác nhận hồ sơ đề nghị hợp lệ; Yêu cầu bổ sung hồ sơ; Ghi ngày công bố quyết định thành lập; Ghi nhận đã bổ nhiệm chỉ huy; Ghi quyết định kiện toàn Hội đồng GDQP&AN |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Giáng chức, cách chức; Hết hiệu lực kỷ luật, trở lại giữ chức; Thôi giữ chức do bị cách chức |
| Quân lực | Ban CHQS cấp xã | `/dqtv/ban-chqs` | Tổ chức lại Ban chỉ huy quân sự cấp xã: Đối chiếu quyết định tổ chức lại với bản gốc<br>Ban chỉ huy quân sự cấp xã: Đối chiếu quyết định thành lập với bản gốc; Sửa thông tin Ban chỉ huy quân sự; Đóng Ban chỉ huy quân sự cấp xã theo quyết định giải thể; Ghi tổ chức lại Ban chỉ huy quân sự cấp xã theo quyết định |
| Quân lực | Nhân sự Ban CHQS | `/dqtv/assignments` | Đối chiếu quyết định bổ nhiệm với bản gốc; Ghi quyết định miễn nhiệm Phó chỉ huy trưởng dư |
| Quân lực | Trình độ cán bộ | `/dqtv/cadre-qualifications` | Duyệt trình độ; Trả lại để sửa |
| Quân lực | Xã trọng điểm quốc phòng | `/dqtv/key-commune-batches` | Việc rà Phó chỉ huy trưởng dư: Khép việc rà Phó chỉ huy trưởng dư<br>Đợt đề nghị xã trọng điểm về quốc phòng: Mở đợt đề nghị xã trọng điểm; Thêm xã vào đợt; Bỏ xã khỏi đợt; Trình ký tờ trình gửi Quân khu; Gửi đợt lên Quân khu — văn bản đã phát hành |
| Quân lực | Sổ phương tiện | `/dqtv/vehicles` | Nhập phương tiện từ dữ liệu đăng ký của Công an, Sở; Duyệt, đăng ký và cấp giấy chứng nhận; Từ chối đăng ký; Sửa thông tin phương tiện; Xoá đăng ký |
| Quân lực | Sắp xếp đơn vị dự bị động viên | `/dqtv/reserve-arrangements` | Duyệt bản sắp xếp; Trình ký văn bản yêu cầu xã bổ sung bản sắp xếp; Yêu cầu xã bổ sung |
| Quân lực | Cơ sở động viên công nghiệp | `/dqtv/industrial-facilities` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Danh mục năng lực | `/dqtv/capacity-entries` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Dây chuyền động viên | `/dqtv/mobilization-lines` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Thực hiện động viên công nghiệp | `/dqtv/mobilization-executions` | Lập hồ sơ thông báo quyết định tới cơ sở; Gửi tờ trình thông báo lên UBND tỉnh — văn bản đã phát hành; Ghi thông báo UBND tỉnh đã ký tới cơ sở; Ghi UBND tỉnh trả lại tờ trình thông báo; Ghi cơ sở đã nhận thông báo giấy; Bố trí di chuyển; Kết thúc thực hiện quyết định; Nối quyết định của Bộ trưởng (văn bản đến) |
| Quân lực | Hồ sơ chế độ | `/dqtv/claims` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Tiếp nhận quân nhân xuất ngũ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/xuat-ngu` | Nhận công văn báo xuất ngũ; Huỷ hồ sơ nhập nhầm; Sửa thông tin công văn báo xuất ngũ; Thêm quân nhân vào công văn đã nhận; Ghi nhận bàn giao quân nhân xuất ngũ; Ghi bàn giao — quân nhân chưa về địa phương; Khép hồ sơ tiếp nhận |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Từ chối đề nghị, ghi lý do |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Khép hồ sơ, không thu hồi |
| Quân lực | Đề nghị của xã về xã trọng điểm quốc phòng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/key-commune-proposals` | Nhận vào đợt của tỉnh; Trả đề nghị về xã — văn bản đã phát hành |
| Quân lực | Đề nghị công nhận hoàn thành nghĩa vụ quân sự tại ngũ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/members/cong-nhan-nvqs` | Công nhận hoàn thành nghĩa vụ quân sự tại ngũ; Trả lại xã |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi nhận giải quyết khiếu nại của Chủ tịch UBND cấp xã (văn bản đến); Ghi nhận giải quyết khiếu nại của tiểu đội trưởng (quyết định nội bộ); Ghi nhận giải quyết khiếu nại của trung đội trưởng, thôn đội trưởng (quyết định nội bộ)<br>Vụ việc kỷ luật: Bước 5/7 — Cấp ủy thông qua kết luận; Bước 5/7 — Cấp ủy trả lại kết luận để sửa; Đối chiếu, công bố quyết định (khoản 1), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 2), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 4), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 5), chuyển K2→K3; Đình chỉ vụ việc, không xử lý kỷ luật; Đề xuất lại hình thức kỷ luật sau khi bị từ chối; Gia hạn thời hạn xử lý kỷ luật |
| Chính trị | Vi phạm hành chính | `/dqtv/violation-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Tuyên truyền, vận động | `/dqtv/outreach-sessions` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Trả lại, chưa ký |
| Hậu cần – kỹ thuật | Trang bị | `/dqtv/equipment` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Cấp phát xuống dưới | `/dqtv/provision-issues` | Ký lệnh cấp phát |
| Hậu cần – kỹ thuật | Phiếu cấp phát huấn luyện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/training-allocations` | Duyệt phiếu cấp phát; Không duyệt, trả về sửa phiếu; Ghi người ký nhận vũ khí đã thôi phục vụ |
| Hậu cần – kỹ thuật | Đợt thu hồi, thanh lý — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/disposal-batches` | Chuyển đề nghị thanh lý lên cấp có thẩm quyền |
| Hậu cần – kỹ thuật | Đợt kiểm kê — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/inventory-checks` | Duyệt kết quả kiểm kê; Không duyệt, trả về kiểm kê lại |
| Hậu cần – kỹ thuật | Đợt mua sắm — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/procurements` | Ký hợp đồng, chọn nhà thầu |
| Tài chính | Ngân sách | `/dqtv/du-toan-ngan-sach` | Rút về điều chỉnh; Đối chiếu văn bản duyệt, chuyển sang chấp hành dự toán |
| Tài chính | Bảng thanh toán trợ cấp | `/dqtv/benefit-batches` | Xem danh sách, lọc, mở hồ sơ |
| Tài chính | Đề nghị cấp kinh phí theo nhiệm vụ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/de-nghi-cap-kinh-phi` | Duyệt dự trù kinh phí; Duyệt quyết toán |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Ký duyệt, công bố phân phối; Xét văn bản có giao nhiệm vụ; Nêu tên người được xem văn bản mật; Chỉ huy xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Ký số văn bản đi; Trả lại hồ sơ trình ký để sửa; Rút chữ ký trước khi phát hành; Người ký xem nội dung văn bản mật; Trả lại văn bản giao việc trình ký; Ký văn bản giao việc; Rút lại văn bản giao việc đã ký |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Duyệt rút ngắn thời hạn; Không duyệt rút ngắn thời hạn |
| Văn thư | Báo cáo định kỳ | `/dqtv/periodic-reports` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Báo cáo đột xuất | `/dqtv/ad-hoc-reports` | Xem danh sách, lọc, mở hồ sơ |

### AC-CUC — Cục Dân quân tự vệ

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 37. Số việc (bước) được làm: 165.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Cục Dân quân tự vệ — tệp `anh/vai-cuc-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Duyệt và trả kết quả lên trên; Trả lại trợ lý sửa; Rút lại để bổ sung; Thay bằng bản mới<br>Bản giao xuống cấp dưới: Duyệt và giao xuống; Nhận việc cấp trên giao<br>Kế hoạch, văn kiện: Ghi nhận các bên đã cùng ký; Ký phê duyệt; Ghi nhận đã thẩm định; Phê duyệt kế hoạch của xã; Trả lại để bổ sung; Triển khai, tổ chức thực hiện; Mở đợt rà soát định kỳ; Nhắc đến hạn rà soát; Chốt số đã đạt của chỉ tiêu cuối kỳ; Kết luận rà soát, đặt hạn kế tiếp; Kết thúc kỳ, sơ kết, lưu; Thay bằng bản điều chỉnh; Giao người được xem văn kiện mật; Xem nội dung văn kiện mật (người ký)<br>Nhiệm vụ trên giao: Ghi nhận nhiệm vụ được giao; Phân công người xử lý; Xác nhận đã bóc đủ chỉ tiêu; Chuyển trả nơi giao; Mở lại khi rà soát |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Thanh tra, kiểm tra (thẻ trong màn Kế hoạch, chỉ tiêu) | `/dqtv/ke-hoach?the=kiem-tra` | Ban hành quyết định, kế hoạch kiểm tra; Tiến hành kiểm tra; Ký kết luận, nêu kiến nghị; Bắt đầu theo dõi khắc phục; Báo cáo đã khắc phục; Chấp nhận kết quả khắc phục; Trả lại, yêu cầu khắc phục tiếp; Xác nhận khắc phục xong, đóng cuộc; Ghi nhận đã công khai kết luận; Ghi quyết định cho ngừng giảng dạy; Ghi quyết định điều chỉnh, phân luồng; Mở hồ sơ theo dõi kết luận giám sát; Khép hồ sơ theo dõi kết luận giám sát |
| Tác chiến, SSCĐ | Ứng phó sự cố | `/dqtv/alerts` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Điều động làm nhiệm vụ | `/dqtv/orders` | Lập lệnh điều động; Nhất trí lệnh điều động; Không nhất trí; Sửa dự thảo lệnh điều động; Nhận lại dự thảo để sửa; Huỷ dự thảo lệnh điều động; Đề nghị UBND huy động |
| Tác chiến, SSCĐ | Mở rộng lực lượng | `/dqtv/mo-rong` | Đối chiếu bản ký gốc; Gọi vào lực lượng, khép đợt; Giải thể lực lượng mở rộng theo lệnh bãi bỏ; Huỷ đợt mở rộng |
| Tác chiến, SSCĐ | Lực lượng trên địa bàn | `/dqtv/forces` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Phê duyệt kế hoạch huấn luyện; Phê duyệt kế hoạch huấn luyện của tỉnh; Phê duyệt kế hoạch của cấp mình; Trả lại kế hoạch huấn luyện; Phê duyệt nội dung, thời gian huấn luyện; Trả lại nội dung, thời gian huấn luyện; Duyệt kết quả huấn luyện; Ghi nhận kiểm tra công tác tổ chức |
| Huấn luyện, giáo dục | Danh mục chương trình huấn luyện | `/dqtv/training-programmes` | Ghi chương trình bắt đầu hiệu lực; Đánh dấu chương trình đã bị thay thế |
| Huấn luyện, giáo dục | Đào tạo chỉ huy | `/dqtv/dao-tao` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Danh sách liên kết GDQP&AN | `/dqtv/linkage-batches` | Đề nghị điều chỉnh liên kết của trung tâm GDQP&AN: Nhận đề nghị vào đợt điều chỉnh; Trình ký văn bản trả lại đề nghị; Đề nghị được trả lại trung tâm; Ghi kết quả của đề nghị<br>Đợt điều chỉnh danh sách liên kết GDQP&AN: Mở đợt điều chỉnh danh sách liên kết; Thêm dòng điều chỉnh; Gỡ dòng điều chỉnh; Gắn ý kiến của Bộ GD&ĐT; Ghi quyết định của Bộ trưởng Bộ Quốc phòng, đính kèm ảnh; Ghi việc Bộ trưởng Bộ Quốc phòng không duyệt; Huỷ đợt điều chỉnh; Cập nhật danh mục liên kết theo quyết định (hệ tự làm khi đủ điều kiện) |
| Huấn luyện, giáo dục | Đề nghị điều chỉnh liên kết GDQP&AN | `/dqtv/centre-proposals` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Đợt học liên kết GDQP&AN | `/dqtv/linkage-courses` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Người thuộc diện bồi dưỡng QP&AN | `/dqtv/gdqp-trainees` | Đối chiếu giấy chứng nhận cấp từ trước; Trả lại giấy chứng nhận cấp từ trước |
| Huấn luyện, giáo dục | Khoá bồi dưỡng QP&AN | `/dqtv/refresher-courses` | Học viên của khoá bồi dưỡng: Triệu tập người học vào khoá<br>Khoá bồi dưỡng kiến thức QP&AN: Duyệt kế hoạch khoá; Trả lại kế hoạch khoá; Ký triệu tập người học; Trả lại danh sách triệu tập; Trả lại quyết định cấp giấy; Đối chiếu quyết định cấp giấy; Ký quyết định cấp giấy chứng nhận; Trả lại, chưa ký cấp giấy; Huỷ khoá bồi dưỡng |
| Huấn luyện, giáo dục | Cấp lại, thu hồi giấy chứng nhận QP&AN | `/dqtv/certificate-cases` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Sổ nghĩa vụ | `/dqtv/so-nguon` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Chiến sĩ | `/dqtv/members` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Đơn vị | `/dqtv/units` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Thành lập tổ chức: Nhận hồ sơ đề nghị trung tâm GDQP&AN; Ghi quyết định thành lập của cấp Bộ trở lên; Ghi văn bản không đồng ý thành lập của cấp Bộ trở lên; Ghi quyết định thành lập Hội đồng GDQP&AN cấp quân khu, trung ương; Trình ký báo cáo Thủ tướng danh sách thành viên Hội đồng; Báo cáo Thủ tướng danh sách thành viên Hội đồng; Ghi trung tâm vào danh mục<br>Hồ sơ thẩm định dùng chung: Nhận hồ sơ đề nghị để thẩm định; Xác nhận hồ sơ đủ thành phần; Ghi kết luận thẩm định; Trình ký văn bản thông báo kết quả thẩm định; Ghi thông báo kết quả thẩm định; Trình ký văn bản yêu cầu bổ sung hồ sơ; Yêu cầu bên đề nghị bổ sung hồ sơ; Ghi đã nhận hồ sơ bổ sung; Trình ký văn bản yêu cầu hoàn thiện hồ sơ sau thẩm định; Yêu cầu bên đề nghị hoàn thiện hồ sơ sau thẩm định; Ghi đã nhận hồ sơ hoàn thiện; Đánh dấu hồ sơ thẩm định quá hạn |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Trình ký tờ trình giải thể; Sửa lại hồ sơ giải thể; Huỷ đề nghị giải thể; Ghi nhận ý kiến Chủ tịch UBND xã về giải thể; Tiếp nhận hồ sơ đề nghị giải thể; Trình ký văn bản trả hồ sơ cho cấp đề nghị; Trả hồ sơ cho cấp đề nghị; Trả lại tờ trình giải thể về cấp đề nghị khi văn thư cấp nhận trả văn bản; Trình ký quyết định giải thể; Ghi quyết định giải thể Ban chỉ huy quân sự cấp xã; Trình ký văn bản không đồng ý giải thể; Đánh dấu hồ sơ giải thể quá hạn |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Giáng chức, cách chức; Hết hiệu lực kỷ luật, trở lại giữ chức; Trả hồ sơ đề nghị bổ nhiệm về đơn vị đề nghị (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ, ngành); Trả hồ sơ đề nghị miễn nhiệm về đơn vị đề nghị (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ, ngành); Thôi giữ chức do bị cách chức |
| Quân lực | Ban CHQS cấp xã | `/dqtv/ban-chqs` | Công nhận xã trọng điểm về quốc phòng; Thôi công nhận xã trọng điểm về quốc phòng |
| Quân lực | Nhân sự Ban CHQS | `/dqtv/assignments` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Xã trọng điểm quốc phòng | `/dqtv/key-commune-batches` | Việc rà Phó chỉ huy trưởng dư: Mở việc rà Phó chỉ huy trưởng dư; Khép việc rà vì xã không còn dư Phó; Đánh dấu việc rà Phó dư quá hạn<br>Đợt đề nghị xã trọng điểm về quốc phòng: Trả đợt về tỉnh — văn bản đã phát hành; Thẩm định đợt; Ghi quyết định của Bộ trưởng Bộ Quốc phòng; Áp quyết định vào danh mục xã |
| Quân lực | Hồ sơ chế độ | `/dqtv/claims` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Từ chối đề nghị, ghi lý do |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Khép hồ sơ, không thu hồi |
| Quân lực | Đề nghị của xã về xã trọng điểm quốc phòng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/key-commune-proposals` | Ghi kết quả đề nghị theo quyết định |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Thu hồi khen thưởng: Ghi quyết định huỷ khen thưởng; Ghi kết quả thu hồi hiện vật, tiền thưởng<br>Lượt trình và xem xét hồ sơ khen thưởng: Soạn đề xuất của cơ quan xét, trình người có thẩm quyền; Trình ký tờ trình tiếp hồ sơ lên cấp trên; Trình tiếp hồ sơ lên cấp trên — tờ trình đã phát hành; Trình ký quyết định khen thưởng của cấp xét; Quyết định khen thưởng của cấp xét đã phát hành; Lập hồ sơ trình quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước; Ghi nhận cấp có thẩm quyền từ chối đề nghị của Cục; Trình ký văn bản trình cấp Bộ Quốc phòng, Nhà nước; Thông báo hồ sơ không đủ điều kiện, trả lại; Khép lượt trình khi đơn vị rút hồ sơ khen thưởng |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Tuyên truyền, vận động | `/dqtv/outreach-sessions` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Hồ sơ Kỷ niệm chương — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/medal-cases` | Trình ký văn bản quyết định tặng Kỷ niệm chương; Ghi quyết định tặng Kỷ niệm chương — văn bản đã phát hành; Trình ký văn bản từ chối tặng Kỷ niệm chương; Ghi từ chối tặng Kỷ niệm chương — văn bản đã phát hành |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Trả lại, chưa ký |
| Tài chính | Bảng thanh toán trợ cấp | `/dqtv/benefit-batches` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Ký duyệt, công bố phân phối; Xét văn bản có giao nhiệm vụ; Nêu tên người được xem văn bản mật; Chỉ huy xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Ký số văn bản đi; Trả lại hồ sơ trình ký để sửa; Rút chữ ký trước khi phát hành; Người ký xem nội dung văn bản mật; Trả lại văn bản giao việc trình ký; Ký văn bản giao việc; Rút lại văn bản giao việc đã ký |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Duyệt rút ngắn thời hạn; Không duyệt rút ngắn thời hạn |
| Kho tri thức AI | Văn bản trong kho tri thức AI | `/dqtv/kho-tri-thuc-ai` | Xem danh sách, lọc, mở hồ sơ |

### AC-CTV — Chính trị viên

Cấp sử dụng: Xã. Mục trên rãnh điều hướng: 10. Số việc (bước) được làm: 91.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chính trị viên — tệp `anh/vai-ctv-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Kế hoạch, văn kiện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/van-kien` | Xem nội dung văn kiện mật (người được giao) |
| Chung | Yêu cầu báo cáo cấp trên — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `—` | Cập nhật trạng thái theo dõi — đã phản hồi; Gắn văn bản báo cáo đã lập; Từ chối cập nhật trạng thái — chưa phản hồi |
| Tác chiến, SSCĐ | Mở rộng lực lượng | `/dqtv/mo-rong` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Xử lý tàu bay không người lái — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/drone-cases` | Ghi tin tàu bay không người lái; Kiểm tra phép bay; Đình chỉ bay; Gây nhiễu, buộc hạ cánh, thu giữ; Bàn giao thiết bị thu giữ; Khép vụ |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Thu hồi khen thưởng: Đề nghị huỷ quyết định khen thưởng; Ghi quyết định huỷ khen thưởng; Ghi kết quả thu hồi hiện vật, tiền thưởng<br>Lượt trình và xem xét hồ sơ khen thưởng: Nối văn bản quyết định của cấp Bộ Quốc phòng, Nhà nước nhận về; Ghi nhận quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước từ văn bản đến<br>Hồ sơ khen thưởng: Ghi nhận kết quả bình xét khen thưởng cho cá nhân; Ghi nhận kết quả bình xét khen thưởng cho tập thể; Lập hồ sơ đề nghị khen thưởng; Đính một thành phần hồ sơ; Gỡ một thành phần hồ sơ; Ghi nhận biên bản họp hội đồng thi đua - khen thưởng; Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh; Cấp uỷ không nhất trí; Trình ký tờ trình đề nghị khen thưởng; Công bố hồ sơ đề nghị đã ký; Ghi nhận quyết định khen thưởng của Chủ tịch UBND xã từ văn bản đến; Ghi quyết định khen thưởng của thủ trưởng cấp mình; Thông báo cho người được khen, ghi vào hồ sơ; Tổ chức trao tặng, đón nhận; Đóng hồ sơ, không khen thưởng; Rút hồ sơ đã trình, không đề nghị khen nữa; Thông báo kết quả khen thưởng; Khép hồ sơ đã khen xong; Hồ sơ đã được cấp trên nhận xem xét; Lượt xét đã quyết định khen thưởng; Lượt xét báo hồ sơ không đủ điều kiện; Quyết định huỷ khen thưởng đã ghi; Đã thu hồi hiện vật, tiền thưởng |
| Chính trị | Kỷ niệm chương | `/dqtv/medal-cases` | Lập hồ sơ đề nghị xét tặng Kỷ niệm chương; Trình ký văn bản đề nghị tặng Kỷ niệm chương; Gửi đề nghị tặng Kỷ niệm chương; Trình ký văn bản đề nghị lại tặng Kỷ niệm chương; Sửa hồ sơ và đề nghị lại; Đóng hồ sơ Kỷ niệm chương |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Tiếp nhận đơn; Nhận đơn gửi từ ứng dụng di động; Nhận đơn tố cáo gửi từ ứng dụng di động; Trình ký văn bản phân loại đơn; Xác nhận thụ lý đơn — văn bản thụ lý đã phát hành; Xác nhận không thụ lý đơn — văn bản không thụ lý đã phát hành; Xác nhận chuyển đơn — văn bản chuyển đơn đã phát hành; Bàn giao đơn cho đơn vị nhận — văn bản chuyển đơn đã phát hành; Tiếp nhận đơn chuyển đến; Trả lại đơn chuyển đến; Ghi gợi ý phân loại của AI; Tự chuyển đơn theo gợi ý của AI; Rút lại đơn AI đã tự chuyển; Xác nhận không thụ lý khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn; Xác nhận chuyển đơn khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn; Đình chỉ giải quyết khiếu nại, tố cáo — quyết định đã phát hành, báo luôn người viết đơn; Ghi thụ lý đơn kiến nghị, phản ánh; Ghi không thụ lý đơn kiến nghị, phản ánh; Trình ký thông báo thụ lý cho người tố cáo; Ghi thông báo thụ lý cho người tố cáo đã phát hành; Trình ký thông báo nội dung tố cáo cho người bị tố cáo; Ghi thông báo nội dung tố cáo cho người bị tố cáo đã phát hành; Ghi người viết đơn rút đơn; Gửi văn bản trả lời cho người viết đơn; Trình ký thông báo cho người viết đơn kiến nghị, phản ánh; Gửi thông báo cho người viết đơn; Ghi nhận người viết đơn đã nhận; Nhắc đơn khiếu nại, tố cáo quá hạn phân loại; Nhắc đơn kiến nghị, phản ánh quá hạn phân loại; Nhắc đơn tố cáo quá hạn thông báo kết luận; Đánh dấu đơn quá hạn; Nhắc thông báo thụ lý tố cáo quá hạn |
| Chính trị | Tuyên truyền, vận động | `/dqtv/outreach-sessions` | Lập kế hoạch buổi tuyên truyền; Ghi nhận buổi tuyên truyền đã tổ chức; Huỷ buổi tuyên truyền đã lập |
| Chính trị | Phong trào thi đua — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-campaigns` | Lập phong trào thi đua; Ghi nhận văn bản phát động phong trào; Theo dõi, đôn đốc tiến độ phong trào; Ban hành báo cáo sơ kết giữa đợt; Lập hồ sơ sơ kết, tổng kết phong trào; Ban hành báo cáo, quyết định tổng kết; Huỷ phong trào thi đua |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi |

### AC-BQP — Bộ Quốc phòng/Nhà nước

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 4. Số việc (bước) được làm: 0.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Bộ Quốc phòng/Nhà nước — tệp `anh/vai-bqp-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Kỷ niệm chương | `/dqtv/medal-cases` | Xem danh sách, lọc, mở hồ sơ |

### AC-CTT — Chủ tịch UBND cấp tỉnh

Cấp sử dụng: Tỉnh. Mục trên rãnh điều hướng: 2. Số việc (bước) được làm: 0.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chủ tịch UBND cấp tỉnh — tệp `anh/vai-ctt-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |

### AC-BDQt — Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh

Cấp sử dụng: Tỉnh. Mục trên rãnh điều hướng: 52. Số việc (bước) được làm: 366.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh — tệp `anh/vai-bdqt-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Điều chỉnh, thu hồi bản giao: Mở điều chỉnh, thu hồi; Sửa điều chỉnh, thu hồi; Huỷ điều chỉnh, thu hồi; Trình ký văn bản điều chỉnh; Trình ký văn bản thu hồi; Văn bản điều chỉnh được phát hành; Văn bản thu hồi được phát hành; Trả lời đề nghị, soạn điều chỉnh; Văn bản không chấp nhận được phát hành; Trình ký văn bản không chấp nhận đề nghị<br>Kết quả trả lên cấp trên: Soạn kết quả trả lên; Sửa kết quả đang soạn; Huỷ bản kết quả chưa trả lên; Trình ký yêu cầu bổ sung; Yêu cầu bổ sung<br>Bản giao xuống cấp dưới: Đề xuất phần chia; Sửa phần chia; Bỏ dòng này; Trình ký văn bản giao việc; Bị cấp nhận trả lại; Báo cáo đã thực hiện xong; Xác nhận hoàn thành; Nhắc cấp nhận; Báo tiến độ theo lời nhắc; Bản giao mang số, hạn mới; Bản giao bị thu hồi; Bản giao lùi về số, hạn trước điều chỉnh; Bản giao đã nhận được khôi phục (văn bản thu hồi bị trả); Bản giao chưa nhận được khôi phục (văn bản thu hồi bị trả)<br>Số đạt đã báo: Báo số đạt; Thay bằng số khác<br>Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi chỉ tiêu bồi dưỡng; Gỡ chỉ tiêu khỏi dự thảo<br>Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi thời gian, địa điểm bồi dưỡng; Thay thời gian, địa điểm đã ghi<br>Kế hoạch, văn kiện: Soạn dự thảo kế hoạch, văn kiện; Sửa nội dung dự thảo; Ghi thời gian chuyển trạng thái; Ghi quy mô mở rộng; Nối căn cứ nhiệm vụ; Nối vào nhiệm vụ và kế hoạch cấp trên; Đưa dự thảo về sửa; Soạn một điều; Sửa một điều; Chọn lực lượng phối hợp; Chuyển Chỉ huy trưởng — đã soạn xong; Huỷ dự thảo; Thu bản thảo về để sửa tiếp; Trình ký tờ trình văn kiện; Cấp trên trả lại tờ trình kế hoạch về dự thảo; Xác nhận phê duyệt, đính kèm ảnh; Trình ký văn bản trả lại kế hoạch; Ghi văn bản Uỷ ban nhân dân ban hành; Nhắc đến hạn rà soát; Dự kiến một tình huống; Sửa tình huống đã dự kiến; Gỡ tình huống khỏi kế hoạch; Mở bản điều chỉnh; Xem nội dung văn kiện mật (người soạn); Xem nội dung văn kiện mật (người được giao)<br>Nhiệm vụ trên giao: Mở việc theo luật; Sửa nội dung nhiệm vụ; Thêm chỉ tiêu; Chép chỉ tiêu từ bản giao; Xếp việc vào một việc luật giao; Sửa chỉ tiêu; Gỡ chỉ tiêu khỏi kế hoạch; Gỡ việc phải làm khỏi kế hoạch; Sửa việc phải làm; Bổ chỉ tiêu theo kỳ; Thêm mốc thời gian; Mở lại để sửa chỉ tiêu; Đánh dấu đã xong; Đóng việc — cấp trên đã thu hồi; Mở lại việc |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Thanh tra, kiểm tra (thẻ trong màn Kế hoạch, chỉ tiêu) | `/dqtv/ke-hoach?the=kiem-tra` | Xem danh sách, lọc, mở hồ sơ |
| Chung | Tham số — Mức trợ cấp ngày công lao động theo tỉnh — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/tham-so/dinh-muc-chi` | Cập nhật mức trợ cấp ngày công theo tỉnh; Cập nhật mức phụ cấp Thôn đội trưởng theo tỉnh; Gửi duyệt lại |
| Tác chiến, SSCĐ | Ứng phó sự cố | `/dqtv/alerts` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Điều động làm nhiệm vụ | `/dqtv/orders` | Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh; Trình ký tờ trình điều động; Vào sổ và gửi Bộ CHQS tỉnh; Trình ký văn bản không nhất trí lệnh điều động; Trình ký lệnh điều động; Cấp số lệnh điều động; Chủ tịch UBND xã không nhất trí; Tiếp nhận, triển khai lệnh; Nhận quyết định điều động của cấp trên; Xếp người theo quyết định; Xác nhận đủ người, thực hiện nhiệm vụ; Ghi nhận phối hợp lực lượng; Trình ký đề nghị UBND huy động; Ghi kết quả huy động; Hoàn thành nhiệm vụ, báo cáo; Khóa số ngày làm nhiệm vụ; Lập đề nghị trợ cấp ngày công; Ghi điều động vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện); Đề nghị xử lý vi phạm người không chấp hành điều động |
| Tác chiến, SSCĐ | Điều động trong tình trạng đặc biệt | `/dqtv/special-deployments` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Xử lý tàu bay không người lái | `/dqtv/drone-cases` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Mở rộng lực lượng | `/dqtv/mo-rong` | Xác nhận lệnh mở rộng đã ký, mở đợt; Chọn người từ sổ nghĩa vụ; Chốt danh sách, trình ký; Gửi Chủ tịch Uỷ ban nhân dân cấp xã; Xác nhận quyết định đã ký, đính kèm ảnh |
| Tác chiến, SSCĐ | Công trình, đất đai | `/dqtv/defence-works` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Công trình trong phạm vi bảo vệ | `/dqtv/zone-structures` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Lực lượng trên địa bàn | `/dqtv/forces` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Trạng thái sẵn sàng chiến đấu — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/trang-thai-sscd` | Chuyển mức sẵn sàng chiến đấu của một đơn vị; Ghi giờ chuyển xong trạng thái; Mở việc lập kế hoạch của mức cao, toàn bộ (hệ tự làm khi đủ điều kiện) |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Lập kế hoạch huấn luyện; Sửa kế hoạch; Trình ký tờ trình kế hoạch huấn luyện; Gửi Bộ CHQS tỉnh; Xác nhận văn bản cho phép dùng đạn thật; Ghi phê duyệt của cấp trên; Ghi cấp trên không duyệt; Trình ký văn bản trả lại kế hoạch huấn luyện; Nhận lại để sửa; Trình ký tờ trình nội dung, thời gian huấn luyện; Gửi tờ trình nội dung, thời gian lên quân khu; Trình ký văn bản trả lại nội dung, thời gian huấn luyện; Triệu tập chiến sĩ; Xác nhận bảo đảm vật chất; Điểm danh, bắt đầu huấn luyện; Ghi lượt quét mã QR điểm danh; Báo cáo kết quả huấn luyện; Khóa số ngày tham gia (hệ tự làm khi đủ điều kiện); Lập đề nghị trợ cấp ngày công; Ghi kết quả vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện); Dựng dự thảo văn bản báo cáo kết quả (hệ tự làm khi đủ điều kiện); Trình ký quyết định trao giải hội thi, hội thao; Ghi giải hội thi, hội thao — quyết định đã phát hành; Ghi giấy chứng nhận tập huấn; Đề nghị xử lý vi phạm người vắng huấn luyện |
| Huấn luyện, giáo dục | Đào tạo chỉ huy | `/dqtv/dao-tao` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Người thuộc diện bồi dưỡng QP&AN | `/dqtv/gdqp-trainees` | Giấy chứng nhận bồi dưỡng kiến thức QP&AN: Cấp giấy chứng nhận cho người học; Nhập giấy chứng nhận cấp từ trước; Thay giấy chứng nhận bằng giấy cấp lại; Thu hồi giấy chứng nhận theo quyết định<br>Sổ người thuộc diện bồi dưỡng kiến thức QP&AN: Nạp người vào sổ bồi dưỡng; Hệ đưa người có chức vụ vào sổ bồi dưỡng; Nối người thuộc diện bồi dưỡng với hồ sơ công dân<br>Nhóm đối tượng bồi dưỡng của người: Ghi nhóm đối tượng; Khép nhóm đối tượng; Hệ xếp nhóm đối tượng theo chức vụ; Hệ khép nhóm đối tượng khi thôi giữ chức vụ |
| Huấn luyện, giáo dục | Khoá bồi dưỡng QP&AN | `/dqtv/refresher-courses` | Học viên của khoá bồi dưỡng: Triệu tập người học vào khoá; Ghi người học hoàn thành; Ghi người học không hoàn thành<br>Khoá bồi dưỡng kiến thức QP&AN: Lập kế hoạch khoá bồi dưỡng; Ghi quyết định duyệt kế hoạch khoá; Triệu tập người học; Trình ký văn bản trình duyệt kế hoạch khoá; Trình Tư lệnh duyệt kế hoạch khoá; Trình ký văn bản đề nghị triệu tập; Trình Tư lệnh ký triệu tập; Gửi kế hoạch khoá cho Chủ tịch Hội đồng GDQPAN; Gửi đề nghị triệu tập cho Chủ tịch Hội đồng GDQPAN; Ghi kết quả khoá; Ghi quyết định cấp giấy chứng nhận; Trình Chỉ huy trưởng ký quyết định cấp giấy |
| Huấn luyện, giáo dục | Cấp lại, thu hồi giấy chứng nhận QP&AN | `/dqtv/certificate-cases` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Sổ nghĩa vụ | `/dqtv/so-nguon` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Chiến sĩ | `/dqtv/members` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Quyết định về một người | `/dqtv/person-decisions` | Ghi quyết định về một người |
| Quân lực | Tuyển sinh quân sự | `/dqtv/military-candidates` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Tuyển quân, giao quân | `/dqtv/tuyen-quan` | Trình ký văn bản yêu cầu xã bổ sung danh sách |
| Quân lực | Đơn vị | `/dqtv/units` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Lập đề án thành lập tổ chức; Sửa đề án thành lập; Trình ký tờ trình thành lập; Huỷ đề nghị thành lập; Rút tờ trình đã gửi về sửa; Trả hồ sơ đã tiếp nhận về để bổ sung; Trình ký văn bản trả hồ sơ (Bộ CHQS cấp tỉnh); Trả hồ sơ đã tiếp nhận về cấp đề nghị (Bộ CHQS cấp tỉnh); Trả lại tờ trình thành lập về cấp đề nghị khi văn thư cấp nhận trả văn bản; Ghi nhận ý kiến Chủ tịch UBND xã; Ghi ý kiến của Bộ CHQS tỉnh; Trình ký quyết định thành lập; Trình ký quyết định thành lập (Bộ CHQS cấp tỉnh); Trình ký văn bản không đồng ý thành lập; Trình ký văn bản không đồng ý thành lập (Bộ CHQS cấp tỉnh); Ghi nhận quyết định thành lập của cấp trên; Ghi văn bản không đồng ý thành lập của cấp trên; Chuyển người theo danh sách vào đơn vị mới; Ghi quy chế hoạt động của Hội đồng; Ghi thành viên Hội đồng; Ghi con dấu của Ban CHQS cơ quan, tổ chức; Cấp tài khoản cho Ban CHQS cơ quan, tổ chức; Đổi người giữ tài khoản của Ban; Đánh dấu hồ sơ thành lập quá hạn |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Trình ký tờ trình giải thể; Sửa lại hồ sơ giải thể; Huỷ đề nghị giải thể; Ghi nhận ý kiến Chủ tịch UBND xã về giải thể; Ghi ý kiến của Bộ CHQS tỉnh về giải thể; Tiếp nhận hồ sơ đề nghị giải thể; Trình ký văn bản trả hồ sơ cho cấp đề nghị; Trả hồ sơ cho cấp đề nghị; Trả lại tờ trình giải thể về cấp đề nghị khi văn thư cấp nhận trả văn bản; Trình ký quyết định giải thể; Ghi quyết định giải thể Ban chỉ huy quân sự cấp xã; Trình ký văn bản không đồng ý giải thể; Ghi thu hồi con dấu; Khoá tài khoản của Ban CHQS cơ quan, tổ chức |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Đưa vào quy hoạch nguồn chỉ huy; Mở hồ sơ bổ nhiệm theo danh sách kèm tờ trình thành lập đơn vị; Sửa thông tin quy hoạch; Trình ký tờ trình xin ý kiến bổ nhiệm; Ghi nhận ý kiến Chủ tịch UBND xã; Ghi ý kiến của Bộ CHQS tỉnh; Trình ký quyết định bổ nhiệm; Trình ký quyết định bổ nhiệm (đơn vị tự quyết định, không qua tờ trình); Ghi nhận quyết định bổ nhiệm của cấp trên; Rút hồ sơ về quy hoạch; Tiếp nhận hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh); Trình ký văn bản trả lại hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh); Trả lại hồ sơ đề nghị bổ nhiệm (Bộ CHQS cấp tỉnh) — văn bản trả lại đã phát hành; Trình ký quyết định bổ nhiệm (Bộ CHQS cấp tỉnh); Trình ký quyết định miễn nhiệm; Ghi nhận quyết định miễn nhiệm của cấp trên; Trình ký quyết định miễn nhiệm (Bộ CHQS cấp tỉnh); Trình ký tờ trình đề nghị miễn nhiệm; Tiếp nhận hồ sơ đề nghị miễn nhiệm (Bộ CHQS cấp tỉnh); Trình ký văn bản trả lại hồ sơ đề nghị miễn nhiệm (Bộ CHQS cấp tỉnh); Trả lại hồ sơ đề nghị miễn nhiệm (Bộ CHQS cấp tỉnh) — văn bản trả lại đã phát hành; Ghi ý kiến của Bộ CHQS tỉnh về hồ sơ đề nghị của cơ quan, tổ chức gửi Ban CHQS cấp xã; Đánh dấu hồ sơ bổ nhiệm, miễn nhiệm quá hạn; Ghi người giữ chức đã thôi làm dân quân — mở việc miễn nhiệm; Ghi người giữ chức đã chuyển đơn vị — mở việc miễn nhiệm; Thôi giữ chức theo quyết định giải thể đơn vị |
| Quân lực | Ban CHQS cấp xã | `/dqtv/ban-chqs` | Tổ chức lại Ban chỉ huy quân sự cấp xã: Ghi quyết định tổ chức lại Ban chỉ huy quân sự cấp xã<br>Ban chỉ huy quân sự cấp xã: Ghi quyết định thành lập Ban chỉ huy quân sự cấp xã |
| Quân lực | Nhân sự Ban CHQS | `/dqtv/assignments` | Ghi nhận quyết định bổ nhiệm |
| Quân lực | Trình độ cán bộ | `/dqtv/cadre-qualifications` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Xã trọng điểm quốc phòng | `/dqtv/key-commune-batches` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Sổ phương tiện | `/dqtv/vehicles` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Sắp xếp đơn vị dự bị động viên | `/dqtv/reserve-arrangements` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Cơ sở động viên công nghiệp | `/dqtv/industrial-facilities` | Khảo sát cơ sở; Không chọn cơ sở; Đăng ký vào danh mục; Trình ký văn bản báo cáo thay đổi cơ sở; Xác nhận thay đổi cơ sở đã báo — văn bản báo cáo đã phát hành; Ghi thay đổi của cơ sở; Đưa khỏi danh mục |
| Quân lực | Danh mục năng lực | `/dqtv/capacity-entries` | Thêm năng lực vào danh mục |
| Quân lực | Dây chuyền động viên | `/dqtv/mobilization-lines` | Mở dây chuyền; Đưa vào hoạt động; Ghi bàn giao trang thiết bị; Ghi chỉ tiêu; Trình ký văn bản báo cáo thay đổi dây chuyền; Xác nhận thay đổi dây chuyền đã báo — văn bản báo cáo đã phát hành; Xác nhận đã trình UBND tỉnh — tờ trình thay đổi dây chuyền đã phát hành; Ghi văn bản UBND tỉnh về thay đổi dây chuyền; Ghi UBND tỉnh trả lại tờ trình thay đổi dây chuyền; Ghi thay đổi của dây chuyền; Ghi quyết định thu hồi dây chuyền; Ghi quyết định hủy thu hồi dây chuyền; Ghi trả trang thiết bị khi thu hồi; Ghi bồi thường thiết bị mất, hỏng; Khép thu hồi dây chuyền |
| Quân lực | Thực hiện động viên công nghiệp | `/dqtv/mobilization-executions` | Trình ký tờ trình UBND tỉnh ký thông báo quyết định tới cơ sở |
| Quân lực | Hồ sơ chế độ | `/dqtv/claims` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Nhận đề nghị về giấy chứng nhận; Ghi quyết định giải quyết đề nghị; Đánh dấu đề nghị quá hạn xem xét; Cấp lại giấy chứng nhận; Cấp bản sao từ sổ gốc; Ghi chỉnh sửa nội dung giấy |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Mở hồ sơ thu hồi giấy chứng nhận; Ghi quyết định thu hồi giấy chứng nhận |
| Quân lực | Đề nghị của xã về xã trọng điểm quốc phòng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/key-commune-proposals` | Trình ký văn bản trả đề nghị về xã |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi nhận đơn khiếu nại quyết định kỷ luật; Thẩm định điều kiện khiếu nại; Soạn dự thảo quyết định giải quyết khiếu nại; Trình ký quyết định giải quyết khiếu nại; Ghi giải quyết khiếu nại — quyết định đã phát hành; Trình ký quyết định giải quyết khiếu nại (quyết định gốc khoản 8); Ghi quyết định giải quyết khiếu nại đã ký ngoài hệ thống, đính kèm ảnh; Tạo yêu cầu báo cáo lên cấp trên<br>Lượt trình đề nghị kỷ luật: Trình ký quyết định kỷ luật (khoản 8 — Bộ CHQS cấp tỉnh); Ghi nhận quyết định của Chủ tịch UBND cấp xã từ văn bản đến (khoản 5); Ghi nhận quyết định của người đứng đầu cơ quan, tổ chức từ văn bản đến (khoản 5); Ghi nhận văn bản không đồng ý tước danh hiệu (khoản 5)<br>Vụ việc kỷ luật: Lập hồ sơ vụ việc kỷ luật; Lập hồ sơ vụ việc kỷ luật của chỉ huy Ban CHQS cơ quan, tổ chức; Mở hồ sơ kỷ luật từ đề nghị ở hồ sơ nguồn; Xác minh hành vi vi phạm; Bước 1/7 — Tự kiểm điểm; Bước 2/7 — Họp kiểm điểm; Bước 3/7 — Xác minh; Bước 4/7 — Lập kết luận vi phạm; Bước 6/7 — Hoàn thiện hồ sơ kết luận; Đề xuất hình thức kỷ luật và cấp có thẩm quyền quyết định; Trình ký tờ đề nghị quyết định kỷ luật; Báo cấp trên: Ban CHQS trả lại quyết định kỷ luật, cần ban hành bản thay thế; Trình ký quyết định kỷ luật (khoản 3); Ghi quyết định của tiểu đội trưởng, thuyền trưởng, khẩu đội trưởng (khoản 1), đính bản đã ký; Ghi quyết định của trung đội trưởng, thôn đội trưởng (khoản 2), đính bản đã ký; Ghi quyết định của tiểu đoàn trưởng, hải đoàn trưởng (khoản 4), đính bản đã ký; Công bố quyết định kỷ luật; Tính lại thời hạn công nhận tiến bộ; Tạm dừng xử lý vụ việc; Tiếp tục xử lý — về chặng đã dừng; Bàn giao người/phương tiện/hồ sơ (khoản 5, Điều 32 khoản 3); Miễn bàn giao (bị tòa án tuyên án phạt tù); Ghi nhận ngăn chặn khẩn cấp và báo cáo (Điều 32 khoản 1); Đánh dấu không chấp hành kiểm điểm (Điều 32 khoản 2); Bước 2/7 (thay thế) — Họp chỉ huy, cấp ủy quyết định hình thức kỷ luật; Ghi hình thức kỷ luật mới theo quyết định giải quyết khiếu nại; Khép vụ việc khi quyết định giải quyết khiếu nại huỷ bỏ quyết định kỷ luật; Công nhận tiến bộ khi đủ 12 tháng (khiển trách, cảnh cáo); Công nhận tiến bộ khi đủ 24 tháng (giáng chức, cách chức); Đánh dấu vụ việc sắp hết thời hạn xử lý kỷ luật |
| Chính trị | Vi phạm hành chính | `/dqtv/violation-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Ghi kết quả xác minh; Trình ký quyết định tạm đình chỉ, đình chỉ, mở lại; Tạm đình chỉ giải quyết đơn — quyết định đã phát hành; Mở lại giải quyết đơn — quyết định đã phát hành; Đình chỉ giải quyết đơn — quyết định đã phát hành; Trình ký văn bản giải quyết đơn; Ghi văn bản giải quyết đơn đã phát hành; Trình ký thông báo kết luận cho người tố cáo |
| Chính trị | Tuyên truyền, vận động | `/dqtv/outreach-sessions` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Lập danh mục bảo đảm; Thêm dòng danh mục; Ghi chú dòng danh mục; Gửi lại cho thủ kho; Đối chiếu tồn thật; Trả lại cho người lập; Trình ký văn bản báo danh mục; Tổng hợp danh mục cấp dưới; Nhắc cấp dưới chưa nộp; Xác nhận đã báo danh mục lên cấp trên — văn bản báo đã phát hành |
| Hậu cần – kỹ thuật | Trang bị | `/dqtv/equipment` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Cấp phát xuống dưới | `/dqtv/provision-issues` | Lập đợt cấp phát; Thêm dòng cấp cho xã; Giao hàng; Xử lý phần nhận thiếu; Đóng đợt (mọi xã đã vào sổ) |
| Hậu cần – kỹ thuật | Phiếu cấp phát huấn luyện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/training-allocations` | Trình ký văn bản trả phiếu cấp phát về |
| Hậu cần – kỹ thuật | Đợt kiểm kê — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/inventory-checks` | Trình ký văn bản trả về kết quả kiểm kê |
| Tài chính | Bảng thanh toán trợ cấp | `/dqtv/benefit-batches` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi; Người tạo tờ trình xem nội dung văn bản mật; Trình ký văn bản giao việc; Rút về văn bản giao việc đang chờ ký |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Lưu hồ sơ của việc vào lưu trữ; Lưu hồ sơ nghiệp vụ vào lưu trữ; Cập nhật năm công việc kết thúc; Ghi vị trí bản giấy; Điều chỉnh thời hạn lưu trữ |
| Văn thư | Báo cáo định kỳ | `/dqtv/periodic-reports` | Lập báo cáo định kỳ; Ghi chỉ tiêu báo cáo; Tổng hợp báo cáo cấp dưới; Nhắc đơn vị chưa nộp; Đánh dấu báo cáo quá hạn nộp; Trình ký văn bản báo cáo định kỳ; Gửi báo cáo; Bổ sung phụ lục, ghi chú; Tiếp nhận báo cáo; Góp ý báo cáo; Trình ký văn bản trả lại báo cáo; Trả lại đề nghị điều chỉnh; Gửi lại báo cáo |
| Văn thư | Báo cáo đột xuất | `/dqtv/ad-hoc-reports` | Lập báo cáo đột xuất; Soạn nội dung báo cáo; Trình ký văn bản báo cáo đột xuất; Gửi báo cáo đột xuất; Đánh dấu báo cáo đột xuất quá hạn trả; Tiếp nhận báo cáo đột xuất; Góp ý báo cáo đột xuất; Trình ký văn bản trả lại báo cáo đột xuất; Trả lại báo cáo đột xuất |

### AC-PDQqk — Phòng Dân quân tự vệ, quân khu

Cấp sử dụng: Quân khu. Mục trên rãnh điều hướng: 22. Số việc (bước) được làm: 313.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Phòng Dân quân tự vệ, quân khu — tệp `anh/vai-pdqqk-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Soạn kết quả trả lên; Sửa kết quả đang soạn; Huỷ bản kết quả chưa trả lên; Trình ký yêu cầu bổ sung; Yêu cầu bổ sung<br>Bản giao xuống cấp dưới: Đề xuất phần chia; Sửa phần chia; Bỏ dòng này; Trình ký văn bản giao việc; Bị cấp nhận trả lại; Báo cáo đã thực hiện xong; Xác nhận hoàn thành; Nhắc cấp nhận; Báo tiến độ theo lời nhắc; Bản giao mang số, hạn mới; Bản giao bị thu hồi; Bản giao lùi về số, hạn trước điều chỉnh; Bản giao đã nhận được khôi phục (văn bản thu hồi bị trả); Bản giao chưa nhận được khôi phục (văn bản thu hồi bị trả)<br>Số đạt đã báo: Báo số đạt; Thay bằng số khác<br>Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi chỉ tiêu bồi dưỡng; Gỡ chỉ tiêu khỏi dự thảo<br>Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi thời gian, địa điểm bồi dưỡng; Thay thời gian, địa điểm đã ghi<br>Kế hoạch, văn kiện: Soạn dự thảo kế hoạch, văn kiện; Sửa nội dung dự thảo; Ghi thời gian chuyển trạng thái; Ghi quy mô mở rộng; Nối căn cứ nhiệm vụ; Nối vào nhiệm vụ và kế hoạch cấp trên; Đưa dự thảo về sửa; Soạn một điều; Sửa một điều; Chọn lực lượng phối hợp; Chuyển Chỉ huy trưởng — đã soạn xong; Huỷ dự thảo; Thu bản thảo về để sửa tiếp; Trình ký tờ trình văn kiện; Cấp trên trả lại tờ trình kế hoạch về dự thảo; Xác nhận phê duyệt, đính kèm ảnh; Trình ký văn bản trả lại kế hoạch; Ghi văn bản Uỷ ban nhân dân ban hành; Nhắc đến hạn rà soát; Dự kiến một tình huống; Sửa tình huống đã dự kiến; Gỡ tình huống khỏi kế hoạch; Mở bản điều chỉnh; Xem nội dung văn kiện mật (người soạn); Xem nội dung văn kiện mật (người được giao)<br>Nhiệm vụ trên giao: Mở việc theo luật; Sửa nội dung nhiệm vụ; Thêm chỉ tiêu; Chép chỉ tiêu từ bản giao; Xếp việc vào một việc luật giao; Sửa chỉ tiêu; Gỡ chỉ tiêu khỏi kế hoạch; Gỡ việc phải làm khỏi kế hoạch; Sửa việc phải làm; Bổ chỉ tiêu theo kỳ; Thêm mốc thời gian; Mở lại để sửa chỉ tiêu; Đánh dấu đã xong; Đóng việc — cấp trên đã thu hồi; Mở lại việc |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Tác chiến, SSCĐ | Điều động trong tình trạng đặc biệt | `/dqtv/special-deployments` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Trạng thái sẵn sàng chiến đấu — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/trang-thai-sscd` | Chuyển mức sẵn sàng chiến đấu của một đơn vị; Ghi giờ chuyển xong trạng thái; Mở việc lập kế hoạch của mức cao, toàn bộ (hệ tự làm khi đủ điều kiện) |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Lập kế hoạch huấn luyện; Sửa kế hoạch; Trình ký tờ trình kế hoạch huấn luyện; Gửi Bộ CHQS tỉnh; Xác nhận văn bản cho phép dùng đạn thật; Ghi phê duyệt của cấp trên; Ghi cấp trên không duyệt; Trình ký văn bản trả lại kế hoạch huấn luyện; Nhận lại để sửa; Trình ký tờ trình nội dung, thời gian huấn luyện; Gửi tờ trình nội dung, thời gian lên quân khu; Trình ký văn bản trả lại nội dung, thời gian huấn luyện; Triệu tập chiến sĩ; Xác nhận bảo đảm vật chất; Lập dự trù kinh phí; Xác nhận bảo đảm kinh phí; Điểm danh, bắt đầu huấn luyện; Ghi lượt quét mã QR điểm danh; Báo cáo kết quả huấn luyện; Khóa số ngày tham gia (hệ tự làm khi đủ điều kiện); Lập đề nghị trợ cấp ngày công; Ghi kết quả vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện); Dựng dự thảo văn bản báo cáo kết quả (hệ tự làm khi đủ điều kiện); Trình ký quyết định trao giải hội thi, hội thao; Ghi giải hội thi, hội thao — quyết định đã phát hành; Ghi giấy chứng nhận tập huấn; Đề nghị xử lý vi phạm người vắng huấn luyện |
| Huấn luyện, giáo dục | Người thuộc diện bồi dưỡng QP&AN | `/dqtv/gdqp-trainees` | Giấy chứng nhận bồi dưỡng kiến thức QP&AN: Cấp giấy chứng nhận cho người học; Nhập giấy chứng nhận cấp từ trước; Thay giấy chứng nhận bằng giấy cấp lại; Thu hồi giấy chứng nhận theo quyết định<br>Sổ người thuộc diện bồi dưỡng kiến thức QP&AN: Nạp người vào sổ bồi dưỡng; Hệ đưa người có chức vụ vào sổ bồi dưỡng; Nối người thuộc diện bồi dưỡng với hồ sơ công dân<br>Nhóm đối tượng bồi dưỡng của người: Ghi nhóm đối tượng; Khép nhóm đối tượng; Hệ xếp nhóm đối tượng theo chức vụ; Hệ khép nhóm đối tượng khi thôi giữ chức vụ |
| Huấn luyện, giáo dục | Khoá bồi dưỡng QP&AN | `/dqtv/refresher-courses` | Học viên của khoá bồi dưỡng: Triệu tập người học vào khoá; Ghi người học hoàn thành; Ghi người học không hoàn thành<br>Khoá bồi dưỡng kiến thức QP&AN: Lập kế hoạch khoá bồi dưỡng; Ghi quyết định duyệt kế hoạch khoá; Triệu tập người học; Trình ký văn bản trình duyệt kế hoạch khoá; Trình Tư lệnh duyệt kế hoạch khoá; Trình ký văn bản đề nghị triệu tập; Trình Tư lệnh ký triệu tập; Gửi kế hoạch khoá cho Chủ tịch Hội đồng GDQPAN; Gửi đề nghị triệu tập cho Chủ tịch Hội đồng GDQPAN; Ghi kết quả khoá; Ghi quyết định cấp giấy chứng nhận; Trình Chỉ huy trưởng ký quyết định cấp giấy |
| Huấn luyện, giáo dục | Cấp lại, thu hồi giấy chứng nhận QP&AN | `/dqtv/certificate-cases` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Trình ký văn bản trả hồ sơ (quân khu); Trả hồ sơ đã tiếp nhận về cấp đề nghị (quân khu); Trình ký quyết định thành lập (quân khu); Trình ký văn bản không đồng ý thành lập (quân khu); Ghi quy chế hoạt động của Hội đồng; Ghi thành viên Hội đồng; Ghi quyết định thành lập Hội đồng GDQP&AN cấp quân khu, trung ương |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Trình ký tờ trình giải thể; Sửa lại hồ sơ giải thể; Huỷ đề nghị giải thể; Ghi nhận ý kiến Chủ tịch UBND xã về giải thể; Tiếp nhận hồ sơ đề nghị giải thể; Trình ký văn bản trả hồ sơ cho cấp đề nghị; Trả hồ sơ cho cấp đề nghị; Trả lại tờ trình giải thể về cấp đề nghị khi văn thư cấp nhận trả văn bản; Trình ký quyết định giải thể; Ghi quyết định giải thể Ban chỉ huy quân sự cấp xã; Trình ký văn bản không đồng ý giải thể |
| Quân lực | Xã trọng điểm quốc phòng | `/dqtv/key-commune-batches` | Trình ký văn bản yêu cầu tỉnh bổ sung; Yêu cầu tỉnh bổ sung — văn bản đã phát hành; Lập tờ trình của Quân khu |
| Quân lực | Dây chuyền động viên | `/dqtv/mobilization-lines` | Mở dây chuyền; Đưa vào hoạt động; Ghi bàn giao trang thiết bị; Ghi chỉ tiêu; Trình ký văn bản báo cáo thay đổi dây chuyền; Xác nhận thay đổi dây chuyền đã báo — văn bản báo cáo đã phát hành; Xác nhận đã trình UBND tỉnh — tờ trình thay đổi dây chuyền đã phát hành; Ghi văn bản UBND tỉnh về thay đổi dây chuyền; Ghi UBND tỉnh trả lại tờ trình thay đổi dây chuyền; Ghi thay đổi của dây chuyền; Ghi quyết định thu hồi dây chuyền; Ghi quyết định hủy thu hồi dây chuyền; Ghi trả trang thiết bị khi thu hồi; Ghi bồi thường thiết bị mất, hỏng; Khép thu hồi dây chuyền |
| Quân lực | Chức vụ chỉ huy dân quân tự vệ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/chuc-vu` | Tiếp nhận hồ sơ đề nghị bổ nhiệm (quân khu); Trình ký văn bản trả lại hồ sơ đề nghị bổ nhiệm (quân khu); Trả lại hồ sơ đề nghị bổ nhiệm (quân khu) — văn bản trả lại đã phát hành; Trình ký quyết định bổ nhiệm (quân khu); Trình ký quyết định miễn nhiệm (quân khu); Tiếp nhận hồ sơ đề nghị miễn nhiệm (quân khu); Trình ký văn bản trả lại hồ sơ đề nghị miễn nhiệm (quân khu); Trả lại hồ sơ đề nghị miễn nhiệm (quân khu) — văn bản trả lại đã phát hành |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Nhận đề nghị về giấy chứng nhận; Ghi quyết định giải quyết đề nghị; Đánh dấu đề nghị quá hạn xem xét; Cấp lại giấy chứng nhận; Cấp bản sao từ sổ gốc; Ghi chỉnh sửa nội dung giấy |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Mở hồ sơ thu hồi giấy chứng nhận; Ghi quyết định thu hồi giấy chứng nhận |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Chi trả tiền thưởng |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi nhận đơn khiếu nại quyết định kỷ luật; Thẩm định điều kiện khiếu nại; Soạn dự thảo quyết định giải quyết khiếu nại; Trình ký quyết định giải quyết khiếu nại; Ghi giải quyết khiếu nại — quyết định đã phát hành; Ghi quyết định giải quyết khiếu nại đã ký ngoài hệ thống, đính kèm ảnh; Tạo yêu cầu báo cáo lên cấp trên<br>Lượt trình đề nghị kỷ luật: Mở lượt trình khi phát hành tờ đề nghị; Trình ký quyết định kỷ luật (khoản 9 — quân khu); Ghi nhận quyết định của Chủ tịch UBND cấp xã từ văn bản đến (khoản 5); Ghi nhận quyết định của người đứng đầu cơ quan, tổ chức từ văn bản đến (khoản 5); Ghi nhận văn bản không đồng ý tước danh hiệu (khoản 5); Văn thư cấp trên trả lại tờ đề nghị<br>Vụ việc kỷ luật: Lập hồ sơ vụ việc kỷ luật; Lập hồ sơ vụ việc kỷ luật của chỉ huy Ban CHQS cơ quan, tổ chức; Mở hồ sơ kỷ luật từ đề nghị ở hồ sơ nguồn; Xác minh hành vi vi phạm; Bước 1/7 — Tự kiểm điểm; Bước 2/7 — Họp kiểm điểm; Bước 3/7 — Xác minh; Bước 4/7 — Lập kết luận vi phạm; Bước 6/7 — Hoàn thiện hồ sơ kết luận; Đề xuất hình thức kỷ luật và cấp có thẩm quyền quyết định; Trình ký tờ đề nghị quyết định kỷ luật; Báo cấp trên: Ban CHQS trả lại quyết định kỷ luật, cần ban hành bản thay thế; Trình ký quyết định kỷ luật (khoản 3); Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3); Ghi quyết định của tiểu đội trưởng, thuyền trưởng, khẩu đội trưởng (khoản 1), đính bản đã ký; Ghi quyết định của trung đội trưởng, thôn đội trưởng (khoản 2), đính bản đã ký; Ghi quyết định của tiểu đoàn trưởng, hải đoàn trưởng (khoản 4), đính bản đã ký; Công bố quyết định kỷ luật; Tính lại thời hạn công nhận tiến bộ; Đã gửi tờ đề nghị — chờ cấp có thẩm quyền; Cấp trên trả lại tờ đề nghị — nộp lại; Cấp có thẩm quyền đã quyết định; Cấp có thẩm quyền không đồng ý; Tạm dừng xử lý vụ việc; Tiếp tục xử lý — về chặng đã dừng; Bàn giao người/phương tiện/hồ sơ (khoản 5, Điều 32 khoản 3); Miễn bàn giao (bị tòa án tuyên án phạt tù); Ghi nhận ngăn chặn khẩn cấp và báo cáo (Điều 32 khoản 1); Đánh dấu không chấp hành kiểm điểm (Điều 32 khoản 2); Bước 2/7 (thay thế) — Họp chỉ huy, cấp ủy quyết định hình thức kỷ luật; Ghi hình thức kỷ luật mới theo quyết định giải quyết khiếu nại; Khép vụ việc khi quyết định giải quyết khiếu nại huỷ bỏ quyết định kỷ luật; Công nhận tiến bộ khi đủ 12 tháng (khiển trách, cảnh cáo); Công nhận tiến bộ khi đủ 24 tháng (giáng chức, cách chức); Đánh dấu vụ việc sắp hết thời hạn xử lý kỷ luật |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Tiếp nhận đơn; Nhận đơn gửi từ ứng dụng di động; Nhận đơn tố cáo gửi từ ứng dụng di động; Trình ký văn bản phân loại đơn; Xác nhận thụ lý đơn — văn bản thụ lý đã phát hành; Xác nhận không thụ lý đơn — văn bản không thụ lý đã phát hành; Xác nhận chuyển đơn — văn bản chuyển đơn đã phát hành; Bàn giao đơn cho đơn vị nhận — văn bản chuyển đơn đã phát hành; Tiếp nhận đơn chuyển đến; Trả lại đơn chuyển đến; Ghi gợi ý phân loại của AI; Tự chuyển đơn theo gợi ý của AI; Rút lại đơn AI đã tự chuyển; Xác nhận không thụ lý khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn; Xác nhận chuyển đơn khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn; Đình chỉ giải quyết khiếu nại, tố cáo — quyết định đã phát hành, báo luôn người viết đơn; Ghi thụ lý đơn kiến nghị, phản ánh; Ghi không thụ lý đơn kiến nghị, phản ánh; Ghi kết quả xác minh; Trình ký thông báo thụ lý cho người tố cáo; Ghi thông báo thụ lý cho người tố cáo đã phát hành; Trình ký thông báo nội dung tố cáo cho người bị tố cáo; Ghi thông báo nội dung tố cáo cho người bị tố cáo đã phát hành; Trình ký quyết định tạm đình chỉ, đình chỉ, mở lại; Tạm đình chỉ giải quyết đơn — quyết định đã phát hành; Mở lại giải quyết đơn — quyết định đã phát hành; Đình chỉ giải quyết đơn — quyết định đã phát hành; Ghi người viết đơn rút đơn; Trình ký văn bản giải quyết đơn; Ghi văn bản giải quyết đơn đã phát hành; Trình ký thông báo kết luận cho người tố cáo; Gửi văn bản trả lời cho người viết đơn; Trình ký thông báo cho người viết đơn kiến nghị, phản ánh; Gửi thông báo cho người viết đơn; Ghi nhận người viết đơn đã nhận; Nhắc đơn khiếu nại, tố cáo quá hạn phân loại; Nhắc đơn kiến nghị, phản ánh quá hạn phân loại; Nhắc đơn tố cáo quá hạn thông báo kết luận; Đánh dấu đơn quá hạn; Nhắc thông báo thụ lý tố cáo quá hạn |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Lập danh mục bảo đảm; Thêm dòng danh mục; Ghi chú dòng danh mục; Gửi lại cho thủ kho; Đối chiếu tồn thật; Trả lại cho người lập; Trình ký văn bản báo danh mục; Tổng hợp danh mục cấp dưới; Nhắc cấp dưới chưa nộp; Xác nhận đã báo danh mục lên cấp trên — văn bản báo đã phát hành |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi; Người tạo tờ trình xem nội dung văn bản mật; Trình ký văn bản giao việc; Rút về văn bản giao việc đang chờ ký |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Lưu hồ sơ của việc vào lưu trữ; Lưu hồ sơ nghiệp vụ vào lưu trữ; Cập nhật năm công việc kết thúc; Ghi vị trí bản giấy; Điều chỉnh thời hạn lưu trữ |
| Văn thư | Báo cáo định kỳ | `/dqtv/periodic-reports` | Lập báo cáo định kỳ; Ghi chỉ tiêu báo cáo; Tổng hợp báo cáo cấp dưới; Nhắc đơn vị chưa nộp; Đánh dấu báo cáo quá hạn nộp; Trình ký văn bản báo cáo định kỳ; Gửi báo cáo; Bổ sung phụ lục, ghi chú; Tiếp nhận báo cáo; Góp ý báo cáo; Trình ký văn bản trả lại báo cáo; Trả lại đề nghị điều chỉnh; Gửi lại báo cáo |
| Văn thư | Báo cáo đột xuất | `/dqtv/ad-hoc-reports` | Lập báo cáo đột xuất; Soạn nội dung báo cáo; Trình ký văn bản báo cáo đột xuất; Gửi báo cáo đột xuất; Đánh dấu báo cáo đột xuất quá hạn trả; Tiếp nhận báo cáo đột xuất; Góp ý báo cáo đột xuất; Trình ký văn bản trả lại báo cáo đột xuất; Trả lại báo cáo đột xuất |

### AC-TLqk — Tư lệnh quân khu

Cấp sử dụng: Quân khu. Mục trên rãnh điều hướng: 22. Số việc (bước) được làm: 88.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Tư lệnh quân khu — tệp `anh/vai-tlqk-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Duyệt và trả kết quả lên trên; Trả lại trợ lý sửa; Rút lại để bổ sung; Thay bằng bản mới<br>Bản giao xuống cấp dưới: Duyệt và giao xuống; Nhận việc cấp trên giao<br>Kế hoạch, văn kiện: Ghi nhận các bên đã cùng ký; Ký phê duyệt; Ghi nhận đã thẩm định; Phê duyệt kế hoạch của xã; Trả lại để bổ sung; Triển khai, tổ chức thực hiện; Mở đợt rà soát định kỳ; Nhắc đến hạn rà soát; Chốt số đã đạt của chỉ tiêu cuối kỳ; Kết luận rà soát, đặt hạn kế tiếp; Kết thúc kỳ, sơ kết, lưu; Thay bằng bản điều chỉnh; Giao người được xem văn kiện mật; Xem nội dung văn kiện mật (người ký)<br>Nhiệm vụ trên giao: Ghi nhận nhiệm vụ được giao; Phân công người xử lý; Xác nhận đã bóc đủ chỉ tiêu; Chuyển trả nơi giao; Mở lại khi rà soát |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Cuộc thanh tra, kiểm tra — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/thanh-tra` | Ban hành quyết định, kế hoạch kiểm tra; Tiến hành kiểm tra; Ký kết luận, nêu kiến nghị; Bắt đầu theo dõi khắc phục; Báo cáo đã khắc phục; Chấp nhận kết quả khắc phục; Trả lại, yêu cầu khắc phục tiếp; Xác nhận khắc phục xong, đóng cuộc; Ghi nhận đã công khai kết luận; Mở hồ sơ theo dõi kết luận giám sát; Khép hồ sơ theo dõi kết luận giám sát |
| Tác chiến, SSCĐ | Điều động trong tình trạng đặc biệt | `/dqtv/special-deployments` | Ra lệnh cho xã trong tình trạng đặc biệt |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Phê duyệt kế hoạch huấn luyện; Phê duyệt kế hoạch huấn luyện của tỉnh; Phê duyệt kế hoạch của cấp mình; Trả lại kế hoạch huấn luyện; Phê duyệt nội dung, thời gian huấn luyện; Trả lại nội dung, thời gian huấn luyện; Duyệt kết quả huấn luyện; Ghi nhận kiểm tra công tác tổ chức |
| Huấn luyện, giáo dục | Người thuộc diện bồi dưỡng QP&AN | `/dqtv/gdqp-trainees` | Đối chiếu giấy chứng nhận cấp từ trước; Trả lại giấy chứng nhận cấp từ trước |
| Huấn luyện, giáo dục | Khoá bồi dưỡng QP&AN | `/dqtv/refresher-courses` | Học viên của khoá bồi dưỡng: Triệu tập người học vào khoá<br>Khoá bồi dưỡng kiến thức QP&AN: Duyệt kế hoạch khoá; Trả lại kế hoạch khoá; Ký triệu tập người học; Trả lại danh sách triệu tập; Trả lại quyết định cấp giấy; Đối chiếu quyết định cấp giấy; Ký quyết định cấp giấy chứng nhận; Trả lại, chưa ký cấp giấy; Huỷ khoá bồi dưỡng |
| Huấn luyện, giáo dục | Cấp lại, thu hồi giấy chứng nhận QP&AN | `/dqtv/certificate-cases` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Xã trọng điểm quốc phòng | `/dqtv/key-commune-batches` | Trả tờ trình về phòng dân quân; Ký tờ trình gửi Bộ Quốc phòng |
| Quân lực | Dây chuyền động viên | `/dqtv/mobilization-lines` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Từ chối đề nghị, ghi lý do |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Khép hồ sơ, không thu hồi |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi nhận giải quyết khiếu nại của Chủ tịch UBND cấp xã (văn bản đến); Ghi nhận giải quyết khiếu nại của Tư lệnh quân khu (văn bản đến); Ghi nhận giải quyết khiếu nại của tiểu đội trưởng (quyết định nội bộ); Ghi nhận giải quyết khiếu nại của trung đội trưởng, thôn đội trưởng (quyết định nội bộ)<br>Vụ việc kỷ luật: Bước 5/7 — Cấp ủy thông qua kết luận; Bước 5/7 — Cấp ủy trả lại kết luận để sửa; Đối chiếu, công bố quyết định (khoản 1), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 2), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 4), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 5), chuyển K2→K3; Đình chỉ vụ việc, không xử lý kỷ luật; Đề xuất lại hình thức kỷ luật sau khi bị từ chối; Gia hạn thời hạn xử lý kỷ luật |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Trả lại, chưa ký |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Ký duyệt, công bố phân phối; Xét văn bản có giao nhiệm vụ; Nêu tên người được xem văn bản mật; Chỉ huy xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Ký số văn bản đi; Trả lại hồ sơ trình ký để sửa; Rút chữ ký trước khi phát hành; Người ký xem nội dung văn bản mật; Trả lại văn bản giao việc trình ký; Ký văn bản giao việc; Rút lại văn bản giao việc đã ký |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Duyệt rút ngắn thời hạn; Không duyệt rút ngắn thời hạn |
| Văn thư | Báo cáo định kỳ | `/dqtv/periodic-reports` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Báo cáo đột xuất | `/dqtv/ad-hoc-reports` | Xem danh sách, lọc, mở hồ sơ |

### AC-PKH — Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 37. Số việc (bước) được làm: 214.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ — tệp `anh/vai-pkh-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Soạn kết quả trả lên; Sửa kết quả đang soạn; Huỷ bản kết quả chưa trả lên; Trình ký yêu cầu bổ sung; Yêu cầu bổ sung<br>Bản giao xuống cấp dưới: Đề xuất phần chia; Sửa phần chia; Bỏ dòng này; Trình ký văn bản giao việc; Bị cấp nhận trả lại; Báo cáo đã thực hiện xong; Xác nhận hoàn thành; Nhắc cấp nhận; Báo tiến độ theo lời nhắc; Bản giao mang số, hạn mới; Bản giao bị thu hồi; Bản giao lùi về số, hạn trước điều chỉnh; Bản giao đã nhận được khôi phục (văn bản thu hồi bị trả); Bản giao chưa nhận được khôi phục (văn bản thu hồi bị trả)<br>Số đạt đã báo: Báo số đạt; Thay bằng số khác<br>Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi chỉ tiêu bồi dưỡng; Gỡ chỉ tiêu khỏi dự thảo<br>Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi thời gian, địa điểm bồi dưỡng; Thay thời gian, địa điểm đã ghi<br>Kế hoạch, văn kiện: Soạn dự thảo kế hoạch, văn kiện; Sửa nội dung dự thảo; Ghi thời gian chuyển trạng thái; Ghi quy mô mở rộng; Nối căn cứ nhiệm vụ; Nối vào nhiệm vụ và kế hoạch cấp trên; Đưa dự thảo về sửa; Soạn một điều; Sửa một điều; Chọn lực lượng phối hợp; Chuyển Chỉ huy trưởng — đã soạn xong; Huỷ dự thảo; Thu bản thảo về để sửa tiếp; Trình ký tờ trình văn kiện; Cấp trên trả lại tờ trình kế hoạch về dự thảo; Xác nhận phê duyệt, đính kèm ảnh; Trình ký văn bản trả lại kế hoạch; Ghi văn bản Uỷ ban nhân dân ban hành; Nhắc đến hạn rà soát; Dự kiến một tình huống; Sửa tình huống đã dự kiến; Gỡ tình huống khỏi kế hoạch; Mở bản điều chỉnh; Xem nội dung văn kiện mật (người soạn); Xem nội dung văn kiện mật (người được giao)<br>Nhiệm vụ trên giao: Mở việc theo luật; Sửa nội dung nhiệm vụ; Thêm chỉ tiêu; Chép chỉ tiêu từ bản giao; Xếp việc vào một việc luật giao; Sửa chỉ tiêu; Gỡ chỉ tiêu khỏi kế hoạch; Gỡ việc phải làm khỏi kế hoạch; Sửa việc phải làm; Bổ chỉ tiêu theo kỳ; Thêm mốc thời gian; Mở lại để sửa chỉ tiêu; Đánh dấu đã xong; Đóng việc — cấp trên đã thu hồi; Mở lại việc |
| Chung | Lịch công tác | `/dqtv/lich-cong-tac` | Xem việc đã có ngày của mình trên lưới tuần |
| Chung | Thanh tra, kiểm tra (thẻ trong màn Kế hoạch, chỉ tiêu) | `/dqtv/ke-hoach?the=kiem-tra` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Ứng phó sự cố | `/dqtv/alerts` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Điều động làm nhiệm vụ | `/dqtv/orders` | Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh; Trình ký tờ trình điều động; Trình ký văn bản không nhất trí lệnh điều động; Trình ký lệnh điều động; Chủ tịch UBND xã không nhất trí; Tiếp nhận, triển khai lệnh; Nhận quyết định điều động của cấp trên; Xếp người theo quyết định; Xác nhận đủ người, thực hiện nhiệm vụ; Ghi nhận phối hợp lực lượng; Trình ký đề nghị UBND huy động; Ghi kết quả huy động; Hoàn thành nhiệm vụ, báo cáo; Khóa số ngày làm nhiệm vụ; Lập đề nghị trợ cấp ngày công; Ghi điều động vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện); Đề nghị xử lý vi phạm người không chấp hành điều động |
| Tác chiến, SSCĐ | Mở rộng lực lượng | `/dqtv/mo-rong` | Xác nhận lệnh mở rộng đã ký, mở đợt; Chọn người từ sổ nghĩa vụ; Chốt danh sách, trình ký; Xác nhận quyết định đã ký, đính kèm ảnh |
| Tác chiến, SSCĐ | Lực lượng trên địa bàn | `/dqtv/forces` | Xem danh sách, lọc, mở hồ sơ |
| Tác chiến, SSCĐ | Trạng thái sẵn sàng chiến đấu — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/trang-thai-sscd` | Chuyển mức sẵn sàng chiến đấu của một đơn vị; Ghi giờ chuyển xong trạng thái; Mở việc lập kế hoạch của mức cao, toàn bộ (hệ tự làm khi đủ điều kiện) |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Lập kế hoạch huấn luyện; Sửa kế hoạch; Trình ký tờ trình kế hoạch huấn luyện; Xác nhận văn bản cho phép dùng đạn thật; Ghi phê duyệt của cấp trên; Ghi cấp trên không duyệt; Trình ký văn bản trả lại kế hoạch huấn luyện; Nhận lại để sửa; Trình ký tờ trình nội dung, thời gian huấn luyện; Gửi tờ trình nội dung, thời gian lên quân khu; Trình ký văn bản trả lại nội dung, thời gian huấn luyện; Triệu tập chiến sĩ; Xác nhận bảo đảm vật chất; Lập dự trù kinh phí; Xác nhận bảo đảm kinh phí; Điểm danh, bắt đầu huấn luyện; Ghi lượt quét mã QR điểm danh; Báo cáo kết quả huấn luyện; Khóa số ngày tham gia (hệ tự làm khi đủ điều kiện); Lập đề nghị trợ cấp ngày công; Ghi kết quả vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện); Dựng dự thảo văn bản báo cáo kết quả (hệ tự làm khi đủ điều kiện); Trình ký quyết định trao giải hội thi, hội thao; Ghi giải hội thi, hội thao — quyết định đã phát hành; Ghi giấy chứng nhận tập huấn; Đề nghị xử lý vi phạm người vắng huấn luyện |
| Huấn luyện, giáo dục | Danh mục chương trình huấn luyện | `/dqtv/training-programmes` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Đào tạo chỉ huy | `/dqtv/dao-tao` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Danh sách liên kết GDQP&AN | `/dqtv/linkage-batches` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Đề nghị điều chỉnh liên kết GDQP&AN | `/dqtv/centre-proposals` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Đợt học liên kết GDQP&AN | `/dqtv/linkage-courses` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Người thuộc diện bồi dưỡng QP&AN | `/dqtv/gdqp-trainees` | Giấy chứng nhận bồi dưỡng kiến thức QP&AN: Cấp giấy chứng nhận cho người học; Nhập giấy chứng nhận cấp từ trước; Thay giấy chứng nhận bằng giấy cấp lại; Thu hồi giấy chứng nhận theo quyết định<br>Sổ người thuộc diện bồi dưỡng kiến thức QP&AN: Nạp người vào sổ bồi dưỡng; Hệ đưa người có chức vụ vào sổ bồi dưỡng; Nối người thuộc diện bồi dưỡng với hồ sơ công dân<br>Nhóm đối tượng bồi dưỡng của người: Ghi nhóm đối tượng; Khép nhóm đối tượng; Hệ xếp nhóm đối tượng theo chức vụ; Hệ khép nhóm đối tượng khi thôi giữ chức vụ |
| Huấn luyện, giáo dục | Khoá bồi dưỡng QP&AN | `/dqtv/refresher-courses` | Học viên của khoá bồi dưỡng: Triệu tập người học vào khoá; Ghi người học hoàn thành; Ghi người học không hoàn thành<br>Khoá bồi dưỡng kiến thức QP&AN: Lập kế hoạch khoá bồi dưỡng; Ghi quyết định duyệt kế hoạch khoá; Triệu tập người học; Trình ký văn bản trình duyệt kế hoạch khoá; Trình Tư lệnh duyệt kế hoạch khoá; Trình ký văn bản đề nghị triệu tập; Trình Tư lệnh ký triệu tập; Gửi kế hoạch khoá cho Chủ tịch Hội đồng GDQPAN; Gửi đề nghị triệu tập cho Chủ tịch Hội đồng GDQPAN; Ghi kết quả khoá; Ghi quyết định cấp giấy chứng nhận; Trình Chỉ huy trưởng ký quyết định cấp giấy |
| Huấn luyện, giáo dục | Cấp lại, thu hồi giấy chứng nhận QP&AN | `/dqtv/certificate-cases` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Sổ nghĩa vụ | `/dqtv/so-nguon` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Chiến sĩ | `/dqtv/members` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Đơn vị | `/dqtv/units` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Hồ sơ thành lập tổ chức | `/dqtv/establishments` | Ghi quy chế hoạt động của Hội đồng; Ghi thành viên Hội đồng |
| Quân lực | Hồ sơ giải thể tổ chức | `/dqtv/dissolutions` | Nhận hồ sơ giải thể trung tâm GDQP&AN; Ghi quyết định giải thể của cấp có thẩm quyền; Ghi không đồng ý giải thể của cấp có thẩm quyền |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Trình ký quyết định bổ nhiệm; Trình ký quyết định bổ nhiệm (đơn vị tự quyết định, không qua tờ trình); Trình ký quyết định miễn nhiệm; Ghi quyết định bổ nhiệm của Bộ trưởng Bộ Quốc phòng (Cục Dân quân tự vệ); Ghi quyết định miễn nhiệm của Bộ trưởng Bộ Quốc phòng (Cục Dân quân tự vệ); Tiếp nhận hồ sơ đề nghị bổ nhiệm (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ, ngành); Trình ký văn bản trả hồ sơ đề nghị bổ nhiệm (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ, ngành); Tiếp nhận hồ sơ đề nghị miễn nhiệm (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ, ngành); Trình ký văn bản trả hồ sơ đề nghị miễn nhiệm (Cục Dân quân tự vệ — hồ sơ của Ban CHQS bộ, ngành) |
| Quân lực | Ban CHQS cấp xã | `/dqtv/ban-chqs` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Nhân sự Ban CHQS | `/dqtv/assignments` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Xã trọng điểm quốc phòng | `/dqtv/key-commune-batches` | Trình ký văn bản trả đợt về tỉnh |
| Quân lực | Hồ sơ chế độ | `/dqtv/claims` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Nhận đề nghị về giấy chứng nhận; Ghi quyết định giải quyết đề nghị; Đánh dấu đề nghị quá hạn xem xét; Cấp lại giấy chứng nhận; Cấp bản sao từ sổ gốc; Ghi chỉnh sửa nội dung giấy |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Mở hồ sơ thu hồi giấy chứng nhận; Ghi quyết định thu hồi giấy chứng nhận |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Chi trả tiền thưởng |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Ghi kết quả xác minh; Trình ký quyết định tạm đình chỉ, đình chỉ, mở lại; Tạm đình chỉ giải quyết đơn — quyết định đã phát hành; Mở lại giải quyết đơn — quyết định đã phát hành; Đình chỉ giải quyết đơn — quyết định đã phát hành; Trình ký văn bản giải quyết đơn; Ghi văn bản giải quyết đơn đã phát hành; Trình ký thông báo kết luận cho người tố cáo |
| Chính trị | Tuyên truyền, vận động | `/dqtv/outreach-sessions` | Xem danh sách, lọc, mở hồ sơ |
| Hậu cần – kỹ thuật | Danh mục bảo đảm | `/dqtv/provision-demands` | Lập danh mục bảo đảm; Thêm dòng danh mục; Ghi chú dòng danh mục; Gửi lại cho thủ kho; Đối chiếu tồn thật; Trả lại cho người lập; Trình ký văn bản báo danh mục; Tổng hợp danh mục cấp dưới; Nhắc cấp dưới chưa nộp; Xác nhận đã báo danh mục lên cấp trên — văn bản báo đã phát hành |
| Hậu cần – kỹ thuật | Dây chuyền động viên công nghiệp — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/mobilization-lines` | Mở dây chuyền; Đưa vào hoạt động; Ghi bàn giao trang thiết bị; Ghi chỉ tiêu; Trình ký văn bản báo cáo thay đổi dây chuyền; Xác nhận thay đổi dây chuyền đã báo — văn bản báo cáo đã phát hành; Xác nhận đã trình UBND tỉnh — tờ trình thay đổi dây chuyền đã phát hành; Ghi văn bản UBND tỉnh về thay đổi dây chuyền; Ghi UBND tỉnh trả lại tờ trình thay đổi dây chuyền; Ghi thay đổi của dây chuyền; Ghi quyết định thu hồi dây chuyền; Ghi quyết định hủy thu hồi dây chuyền; Ghi trả trang thiết bị khi thu hồi; Ghi bồi thường thiết bị mất, hỏng; Khép thu hồi dây chuyền |
| Tài chính | Bảng thanh toán trợ cấp | `/dqtv/benefit-batches` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi; Người tạo tờ trình xem nội dung văn bản mật; Trình ký văn bản giao việc; Rút về văn bản giao việc đang chờ ký |
| Văn thư | Hồ sơ lưu trữ | `/dqtv/ho-so-luu-tru` | Lưu hồ sơ của việc vào lưu trữ; Lưu hồ sơ nghiệp vụ vào lưu trữ; Cập nhật năm công việc kết thúc; Điều chỉnh thời hạn lưu trữ |
| Kho tri thức AI | Văn bản trong kho tri thức AI | `/dqtv/kho-tri-thuc-ai` | Duyệt cho AI dùng; Trả lại |

### AC-CHKV — Ban Chỉ huy Phòng thủ khu vực

Cấp sử dụng: Tỉnh. Mục trên rãnh điều hướng: 3. Số việc (bước) được làm: 0.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Ban Chỉ huy Phòng thủ khu vực — tệp `anh/vai-chkv-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |

### AC-PCTt — Phòng Chính trị, Bộ CHQS cấp tỉnh

Cấp sử dụng: Tỉnh. Mục trên rãnh điều hướng: 4. Số việc (bước) được làm: 80.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Phòng Chính trị, Bộ CHQS cấp tỉnh — tệp `anh/vai-pctt-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Quân lực | Hồ sơ thẩm định dùng chung — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/establishments` | Nhận hồ sơ đề nghị để thẩm định; Xác nhận hồ sơ đủ thành phần; Ghi kết luận thẩm định; Trình ký văn bản thông báo kết quả thẩm định; Ghi thông báo kết quả thẩm định; Trình ký văn bản yêu cầu bổ sung hồ sơ; Yêu cầu bên đề nghị bổ sung hồ sơ; Ghi đã nhận hồ sơ bổ sung; Trình ký văn bản yêu cầu hoàn thiện hồ sơ sau thẩm định; Yêu cầu bên đề nghị hoàn thiện hồ sơ sau thẩm định; Ghi đã nhận hồ sơ hoàn thiện; Đánh dấu hồ sơ thẩm định quá hạn |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Thu hồi khen thưởng: Đề nghị huỷ quyết định khen thưởng; Ghi quyết định huỷ khen thưởng; Ghi kết quả thu hồi hiện vật, tiền thưởng<br>Lượt trình và xem xét hồ sơ khen thưởng: Soạn đề xuất của cơ quan xét, trình người có thẩm quyền; Trình ký tờ trình tiếp hồ sơ lên cấp trên; Trình tiếp hồ sơ lên cấp trên — tờ trình đã phát hành; Trình ký quyết định khen thưởng của cấp xét; Quyết định khen thưởng của cấp xét đã phát hành; Nối văn bản quyết định của cấp Bộ Quốc phòng, Nhà nước nhận về; Ghi nhận quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước từ văn bản đến; Ghi nhận quyết định khen thưởng của Chủ tịch UBND tỉnh từ văn bản đến; Thông báo hồ sơ không đủ điều kiện, trả lại; Khép lượt trình khi đơn vị rút hồ sơ khen thưởng<br>Hồ sơ khen thưởng: Ghi nhận kết quả bình xét khen thưởng cho cá nhân; Ghi nhận kết quả bình xét khen thưởng cho tập thể; Lập hồ sơ đề nghị khen thưởng; Đính một thành phần hồ sơ; Gỡ một thành phần hồ sơ; Ghi nhận biên bản họp hội đồng thi đua - khen thưởng; Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh; Cấp uỷ không nhất trí; Trình ký tờ trình đề nghị khen thưởng; Công bố hồ sơ đề nghị đã ký; Ghi nhận quyết định khen thưởng của Chủ tịch UBND xã từ văn bản đến; Ghi quyết định khen thưởng của thủ trưởng cấp mình; Thông báo cho người được khen, ghi vào hồ sơ; Tổ chức trao tặng, đón nhận; Đóng hồ sơ, không khen thưởng; Rút hồ sơ đã trình, không đề nghị khen nữa; Thông báo kết quả khen thưởng; Khép hồ sơ đã khen xong; Hồ sơ đã được cấp trên nhận xem xét; Lượt xét đã quyết định khen thưởng; Lượt xét báo hồ sơ không đủ điều kiện; Quyết định huỷ khen thưởng đã ghi; Đã thu hồi hiện vật, tiền thưởng |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Tiếp nhận đơn; Nhận đơn gửi từ ứng dụng di động; Nhận đơn tố cáo gửi từ ứng dụng di động; Trình ký văn bản phân loại đơn; Xác nhận thụ lý đơn — văn bản thụ lý đã phát hành; Xác nhận không thụ lý đơn — văn bản không thụ lý đã phát hành; Xác nhận chuyển đơn — văn bản chuyển đơn đã phát hành; Bàn giao đơn cho đơn vị nhận — văn bản chuyển đơn đã phát hành; Tiếp nhận đơn chuyển đến; Trả lại đơn chuyển đến; Ghi gợi ý phân loại của AI; Tự chuyển đơn theo gợi ý của AI; Rút lại đơn AI đã tự chuyển; Xác nhận không thụ lý khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn; Xác nhận chuyển đơn khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn; Đình chỉ giải quyết khiếu nại, tố cáo — quyết định đã phát hành, báo luôn người viết đơn; Ghi thụ lý đơn kiến nghị, phản ánh; Ghi không thụ lý đơn kiến nghị, phản ánh; Trình ký thông báo thụ lý cho người tố cáo; Ghi thông báo thụ lý cho người tố cáo đã phát hành; Trình ký thông báo nội dung tố cáo cho người bị tố cáo; Ghi thông báo nội dung tố cáo cho người bị tố cáo đã phát hành; Ghi người viết đơn rút đơn; Gửi văn bản trả lời cho người viết đơn; Trình ký thông báo cho người viết đơn kiến nghị, phản ánh; Gửi thông báo cho người viết đơn; Ghi nhận người viết đơn đã nhận; Nhắc đơn khiếu nại, tố cáo quá hạn phân loại; Nhắc đơn kiến nghị, phản ánh quá hạn phân loại; Nhắc đơn tố cáo quá hạn thông báo kết luận; Đánh dấu đơn quá hạn; Nhắc thông báo thụ lý tố cáo quá hạn |

### AC-CSDV — Người của cơ sở động viên công nghiệp

Cấp sử dụng: Cơ sở động viên CN. Mục trên rãnh điều hướng: 6. Số việc (bước) được làm: 8.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Người của cơ sở động viên công nghiệp — tệp `anh/vai-csdv-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Quân lực | Cơ sở động viên công nghiệp | `/dqtv/industrial-facilities` | Báo thay đổi của cơ sở |
| Quân lực | Danh mục năng lực | `/dqtv/capacity-entries` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Dây chuyền động viên | `/dqtv/mobilization-lines` | Báo thay đổi của dây chuyền |
| Quân lực | Thực hiện động viên công nghiệp | `/dqtv/mobilization-executions` | Xác nhận đã nhận thông báo; Bắt đầu di chuyển; Báo thiếu phương tiện di chuyển; Báo di chuyển xong; Báo bàn giao sản phẩm; Báo thay đổi khi thực hiện |

### AC-NVCS — Nhân viên cơ sở động viên công nghiệp (chỉ xem)

Cấp sử dụng: Cơ sở động viên CN. Mục trên rãnh điều hướng: 3. Số việc (bước) được làm: 0.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Nhân viên cơ sở động viên công nghiệp (chỉ xem) — tệp `anh/vai-nvcs-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Quân lực | Thực hiện động viên công nghiệp | `/dqtv/mobilization-executions` | Xem danh sách, lọc, mở hồ sơ |

### AC-TTGD — Trung tâm giáo dục quốc phòng và an ninh

Cấp sử dụng: Trung tâm GDQP&AN. Mục trên rãnh điều hướng: 6. Số việc (bước) được làm: 42.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Trung tâm giáo dục quốc phòng và an ninh — tệp `anh/vai-ttgd-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Huấn luyện, giáo dục | Đề nghị điều chỉnh liên kết GDQP&AN | `/dqtv/centre-proposals` | Xem danh sách, lọc, mở hồ sơ |
| Huấn luyện, giáo dục | Đợt học liên kết GDQP&AN | `/dqtv/linkage-courses` | Ký hợp đồng liên kết; Nạp danh sách sinh viên; Ghi miễn, hoãn của sinh viên; Ghi hợp đồng bảo đảm thao trường; Nhận sinh viên vào học; Ghi cấp phát trang phục; Ghi thu hồi trang phục; Nhập kết quả thi; Ghi cấp chứng chỉ; Bàn giao kết quả cho trường; Thanh lý hợp đồng |
| Quân lực | Đề nghị điều chỉnh liên kết của trung tâm GDQP&AN — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/linkage-batches` | Soạn đề nghị điều chỉnh liên kết; Trình ký văn bản đề nghị gửi Cục; Đề nghị được gửi sang Cục; Đề nghị (đã sửa) được gửi lại sang Cục; Rút đề nghị |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Tiếp nhận, đăng ký văn bản đến; Văn bản trong hệ tới sổ đến; Tiếp nhận vào sổ đến; Ký duyệt, công bố phân phối; Chuyển thẳng người xử lý; Trả lại nơi gửi; Bổ sung phụ lục, ghi chú; Xét văn bản có giao nhiệm vụ; Đánh dấu văn bản trong hệ quá hạn tiếp nhận; Nêu tên người được xem văn bản mật; Văn thư xem nội dung văn bản mật; Chỉ huy xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Ký số văn bản đi; Trả lại hồ sơ trình ký để sửa; Rút văn bản về dự thảo; Rút chữ ký trước khi phát hành; Huỷ dự thảo văn bản đi; Người tạo tờ trình xem nội dung văn bản mật; Người ký xem nội dung văn bản mật; Trình ký văn bản giao việc; Rút về văn bản giao việc đang chờ ký; Trả lại văn bản giao việc trình ký; Ký văn bản giao việc; Rút lại văn bản giao việc đã ký |

### AC-CCTqk — Cục Chính trị, quân khu

Cấp sử dụng: Quân khu. Mục trên rãnh điều hướng: 3. Số việc (bước) được làm: 47.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Cục Chính trị, quân khu — tệp `anh/vai-cctqk-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Quân lực | Hồ sơ thẩm định dùng chung — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/establishments` | Nhận hồ sơ đề nghị để thẩm định; Xác nhận hồ sơ đủ thành phần; Ghi kết luận thẩm định; Trình ký văn bản thông báo kết quả thẩm định; Ghi thông báo kết quả thẩm định; Trình ký văn bản yêu cầu bổ sung hồ sơ; Yêu cầu bên đề nghị bổ sung hồ sơ; Ghi đã nhận hồ sơ bổ sung; Trình ký văn bản yêu cầu hoàn thiện hồ sơ sau thẩm định; Yêu cầu bên đề nghị hoàn thiện hồ sơ sau thẩm định; Ghi đã nhận hồ sơ hoàn thiện; Đánh dấu hồ sơ thẩm định quá hạn |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Thu hồi khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-revocations` | Đề nghị huỷ quyết định khen thưởng; Ghi quyết định huỷ khen thưởng; Ghi kết quả thu hồi hiện vật, tiền thưởng |
| Chính trị | Lượt trình và xem xét hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-submissions` | Soạn đề xuất của cơ quan xét, trình người có thẩm quyền; Trình ký tờ trình tiếp hồ sơ lên cấp trên; Trình tiếp hồ sơ lên cấp trên — tờ trình đã phát hành; Trình ký quyết định khen thưởng của cấp xét; Quyết định khen thưởng của cấp xét đã phát hành; Nối văn bản quyết định của cấp Bộ Quốc phòng, Nhà nước nhận về; Ghi nhận quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước từ văn bản đến; Thông báo hồ sơ không đủ điều kiện, trả lại; Khép lượt trình khi đơn vị rút hồ sơ khen thưởng |
| Chính trị | Hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-cases` | Ghi nhận kết quả bình xét khen thưởng cho cá nhân; Ghi nhận kết quả bình xét khen thưởng cho tập thể; Lập hồ sơ đề nghị khen thưởng; Đính một thành phần hồ sơ; Gỡ một thành phần hồ sơ; Ghi nhận biên bản họp hội đồng thi đua - khen thưởng; Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh; Cấp uỷ không nhất trí; Trình ký tờ trình đề nghị khen thưởng; Công bố hồ sơ đề nghị đã ký; Ghi nhận quyết định khen thưởng của Chủ tịch UBND xã từ văn bản đến; Ghi quyết định khen thưởng của thủ trưởng cấp mình; Thông báo cho người được khen, ghi vào hồ sơ; Tổ chức trao tặng, đón nhận; Đóng hồ sơ, không khen thưởng; Rút hồ sơ đã trình, không đề nghị khen nữa; Thông báo kết quả khen thưởng; Khép hồ sơ đã khen xong; Hồ sơ đã được cấp trên nhận xem xét; Lượt xét đã quyết định khen thưởng; Lượt xét báo hồ sơ không đủ điều kiện; Quyết định huỷ khen thưởng đã ghi; Đã thu hồi hiện vật, tiền thưởng |

### AC-BCTc — Ban Chính trị, Cục Dân quân tự vệ

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 3. Số việc (bước) được làm: 60.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Ban Chính trị, Cục Dân quân tự vệ — tệp `anh/vai-bctc-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chính trị | Đơn khiếu nại, tố cáo | `/dqtv/petitions` | Tiếp nhận đơn; Nhận đơn gửi từ ứng dụng di động; Nhận đơn tố cáo gửi từ ứng dụng di động; Trình ký văn bản phân loại đơn; Xác nhận thụ lý đơn — văn bản thụ lý đã phát hành; Xác nhận không thụ lý đơn — văn bản không thụ lý đã phát hành; Xác nhận chuyển đơn — văn bản chuyển đơn đã phát hành; Bàn giao đơn cho đơn vị nhận — văn bản chuyển đơn đã phát hành; Tiếp nhận đơn chuyển đến; Trả lại đơn chuyển đến; Ghi gợi ý phân loại của AI; Tự chuyển đơn theo gợi ý của AI; Rút lại đơn AI đã tự chuyển; Xác nhận không thụ lý khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn; Xác nhận chuyển đơn khiếu nại, tố cáo — văn bản đã phát hành, báo luôn người viết đơn; Đình chỉ giải quyết khiếu nại, tố cáo — quyết định đã phát hành, báo luôn người viết đơn; Ghi thụ lý đơn kiến nghị, phản ánh; Ghi không thụ lý đơn kiến nghị, phản ánh; Trình ký thông báo thụ lý cho người tố cáo; Ghi thông báo thụ lý cho người tố cáo đã phát hành; Trình ký thông báo nội dung tố cáo cho người bị tố cáo; Ghi thông báo nội dung tố cáo cho người bị tố cáo đã phát hành; Ghi người viết đơn rút đơn; Gửi văn bản trả lời cho người viết đơn; Trình ký thông báo cho người viết đơn kiến nghị, phản ánh; Gửi thông báo cho người viết đơn; Ghi nhận người viết đơn đã nhận; Nhắc đơn khiếu nại, tố cáo quá hạn phân loại; Nhắc đơn kiến nghị, phản ánh quá hạn phân loại; Nhắc đơn tố cáo quá hạn thông báo kết luận; Đánh dấu đơn quá hạn; Nhắc thông báo thụ lý tố cáo quá hạn |
| Chính trị | Thu hồi khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-revocations` | Đề nghị huỷ quyết định khen thưởng; Ghi quyết định huỷ khen thưởng; Ghi kết quả thu hồi hiện vật, tiền thưởng |
| Chính trị | Lượt trình và xem xét hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-submissions` | Nối văn bản quyết định của cấp Bộ Quốc phòng, Nhà nước nhận về; Ghi nhận quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước từ văn bản đến |
| Chính trị | Hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-cases` | Ghi nhận kết quả bình xét khen thưởng cho cá nhân; Ghi nhận kết quả bình xét khen thưởng cho tập thể; Lập hồ sơ đề nghị khen thưởng; Đính một thành phần hồ sơ; Gỡ một thành phần hồ sơ; Ghi nhận biên bản họp hội đồng thi đua - khen thưởng; Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh; Cấp uỷ không nhất trí; Trình ký tờ trình đề nghị khen thưởng; Công bố hồ sơ đề nghị đã ký; Ghi nhận quyết định khen thưởng của Chủ tịch UBND xã từ văn bản đến; Ghi quyết định khen thưởng của thủ trưởng cấp mình; Thông báo cho người được khen, ghi vào hồ sơ; Tổ chức trao tặng, đón nhận; Đóng hồ sơ, không khen thưởng; Rút hồ sơ đã trình, không đề nghị khen nữa; Thông báo kết quả khen thưởng; Khép hồ sơ đã khen xong; Hồ sơ đã được cấp trên nhận xem xét; Lượt xét đã quyết định khen thưởng; Lượt xét báo hồ sơ không đủ điều kiện; Quyết định huỷ khen thưởng đã ghi; Đã thu hồi hiện vật, tiền thưởng |

### AC-NVVTt — Văn thư Bộ CHQS cấp tỉnh

Cấp sử dụng: Tỉnh. Mục trên rãnh điều hướng: 5. Số việc (bước) được làm: 48.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Văn thư Bộ CHQS cấp tỉnh — tệp `anh/vai-nvvtt-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, văn kiện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/van-kien` | Gửi cấp có thẩm quyền; Vào sổ, cấp số và ban hành; Nhắc đến hạn rà soát; Xem nội dung văn kiện mật (văn thư) |
| Quân lực | Chức vụ chỉ huy dân quân tự vệ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/chuc-vu` | Gửi tờ trình xin ý kiến Chủ tịch UBND xã và Bộ CHQS tỉnh; Gửi tờ trình đề nghị bổ nhiệm lên cấp có thẩm quyền; Vào sổ, phát hành quyết định bổ nhiệm; Vào sổ, cấp số và phát hành quyết định bổ nhiệm (Bộ CHQS cấp tỉnh); Vào sổ, phát hành quyết định miễn nhiệm; Vào sổ, cấp số và phát hành quyết định miễn nhiệm (Bộ CHQS cấp tỉnh); Vào sổ, gửi tờ trình đề nghị miễn nhiệm lên cấp có thẩm quyền; Trả hồ sơ đề nghị bổ nhiệm về đơn vị khi văn thư cấp quyết định trả lại tờ trình; Trả hồ sơ đề nghị miễn nhiệm về đơn vị khi văn thư cấp quyết định trả lại tờ trình |
| Quân lực | Giải thể tổ chức — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/dissolutions` | Gửi tờ trình giải thể; Vào sổ, phát hành quyết định giải thể; Vào sổ, phát hành văn bản không đồng ý giải thể |
| Quân lực | Thành lập tổ chức — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/establishments` | Gửi tờ trình thành lập; Vào sổ, phát hành quyết định thành lập; Vào sổ, cấp số và phát hành quyết định thành lập (Bộ CHQS cấp tỉnh); Vào sổ, phát hành văn bản không đồng ý thành lập; Vào sổ, phát hành văn bản không đồng ý thành lập (Bộ CHQS cấp tỉnh) |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi giải quyết khiếu nại (khoản 8) — quyết định đã phát hành<br>Lượt trình đề nghị kỷ luật: Mở lượt trình khi phát hành tờ đề nghị; Phát hành quyết định kỷ luật (khoản 8); Văn thư cấp trên trả lại tờ đề nghị<br>Vụ việc kỷ luật: Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3); Đã gửi tờ đề nghị — chờ cấp có thẩm quyền; Cấp trên trả lại tờ đề nghị — nộp lại; Cấp có thẩm quyền đã quyết định; Cấp có thẩm quyền không đồng ý |
| Chính trị | Lượt trình và xem xét hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-submissions` | Mở lượt trình lên cấp trên; Văn bản trình cấp Bộ Quốc phòng, Nhà nước đã phát hành |
| Tài chính | Dự toán, theo dõi ngân sách cấp tỉnh — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/du-toan-ngan-sach` | Gửi Uỷ ban nhân dân cấp tỉnh |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Tiếp nhận, đăng ký văn bản đến; Văn bản trong hệ tới sổ đến; Tiếp nhận vào sổ đến; Chuyển thẳng người xử lý; Trả lại nơi gửi; Bổ sung phụ lục, ghi chú; Đánh dấu văn bản trong hệ quá hạn tiếp nhận; Văn thư xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Nhập văn bản đã ký ngoài hệ; Vào sổ theo dõi mẫu KC (chưa ghi số); Vào sổ, cấp số và phát hành; Bổ sung phụ lục, ghi chú; Văn thư xem nội dung văn bản mật; Đánh dấu văn bản đã ký quá hạn phát hành; Báo văn thư văn bản khẩn đã ký chờ phát hành |

### AC-NVVTqk — Văn thư quân khu

Cấp sử dụng: Quân khu. Mục trên rãnh điều hướng: 5. Số việc (bước) được làm: 29.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Văn thư quân khu — tệp `anh/vai-nvvtqk-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, văn kiện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/van-kien` | Gửi cấp có thẩm quyền; Vào sổ, cấp số và ban hành; Nhắc đến hạn rà soát; Xem nội dung văn kiện mật (văn thư) |
| Quân lực | Chức vụ chỉ huy dân quân tự vệ — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/chuc-vu` | Vào sổ, cấp số và phát hành quyết định bổ nhiệm (quân khu); Vào sổ, cấp số và phát hành quyết định miễn nhiệm (quân khu) |
| Quân lực | Giải thể tổ chức — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/dissolutions` | Gửi tờ trình giải thể; Vào sổ, phát hành quyết định giải thể; Vào sổ, phát hành văn bản không đồng ý giải thể |
| Quân lực | Thành lập tổ chức — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/establishments` | Vào sổ, cấp số và phát hành quyết định thành lập (quân khu); Vào sổ, phát hành văn bản không đồng ý thành lập (quân khu) |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Phát hành quyết định kỷ luật (khoản 9) |
| Chính trị | Lượt trình và xem xét hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-submissions` | Mở lượt trình lên cấp trên; Văn bản trình cấp Bộ Quốc phòng, Nhà nước đã phát hành |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Tiếp nhận, đăng ký văn bản đến; Văn bản trong hệ tới sổ đến; Tiếp nhận vào sổ đến; Chuyển thẳng người xử lý; Trả lại nơi gửi; Bổ sung phụ lục, ghi chú; Đánh dấu văn bản trong hệ quá hạn tiếp nhận; Văn thư xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Nhập văn bản đã ký ngoài hệ; Vào sổ theo dõi mẫu KC (chưa ghi số); Vào sổ, cấp số và phát hành; Bổ sung phụ lục, ghi chú; Văn thư xem nội dung văn bản mật; Đánh dấu văn bản đã ký quá hạn phát hành; Báo văn thư văn bản khẩn đã ký chờ phát hành |

### AC-CUYt — Chính uỷ Bộ CHQS cấp tỉnh

Cấp sử dụng: Tỉnh. Mục trên rãnh điều hướng: 4. Số việc (bước) được làm: 0.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chính uỷ Bộ CHQS cấp tỉnh — tệp `anh/vai-cuyt-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Xem danh sách, lọc, mở hồ sơ |

### AC-CUYqk — Chính uỷ quân khu

Cấp sử dụng: Quân khu. Mục trên rãnh điều hướng: 4. Số việc (bước) được làm: 0.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chính uỷ quân khu — tệp `anh/vai-cuyqk-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Xem danh sách, lọc, mở hồ sơ |

### AC-CUYc — Chính uỷ Cục Dân quân tự vệ

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 3. Số việc (bước) được làm: 0.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chính uỷ Cục Dân quân tự vệ — tệp `anh/vai-cuyc-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chính trị | Thi đua, khen thưởng | `/dqtv/award-cases` | Xem danh sách, lọc, mở hồ sơ |

### AC-NVVTc — Văn thư Cục Dân quân tự vệ

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 6. Số việc (bước) được làm: 43.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Văn thư Cục Dân quân tự vệ — tệp `anh/vai-nvvtc-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, văn kiện — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/van-kien` | Gửi cấp có thẩm quyền; Vào sổ, cấp số và ban hành; Nhắc đến hạn rà soát; Xem nội dung văn kiện mật (văn thư) |
| Quân lực | Giải thể tổ chức — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/dissolutions` | Gửi tờ trình giải thể; Vào sổ, phát hành quyết định giải thể; Vào sổ, phát hành văn bản không đồng ý giải thể |
| Chính trị | Vụ việc kỷ luật | `/dqtv/discipline-cases` | Khiếu nại quyết định kỷ luật: Ghi giải quyết khiếu nại — quyết định đã phát hành<br>Lượt trình đề nghị kỷ luật: Mở lượt trình khi phát hành tờ đề nghị; Văn thư cấp trên trả lại tờ đề nghị<br>Vụ việc kỷ luật: Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3); Đã gửi tờ đề nghị — chờ cấp có thẩm quyền; Cấp trên trả lại tờ đề nghị — nộp lại; Cấp có thẩm quyền đã quyết định; Cấp có thẩm quyền không đồng ý |
| Chính trị | Lượt trình và xem xét hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-submissions` | Mở lượt trình lên cấp trên; Văn bản trình cấp Bộ Quốc phòng, Nhà nước đã phát hành |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Tiếp nhận, đăng ký văn bản đến; Văn bản trong hệ tới sổ đến; Tiếp nhận vào sổ đến; Chuyển thẳng người xử lý; Trả lại nơi gửi; Bổ sung phụ lục, ghi chú; Đánh dấu văn bản trong hệ quá hạn tiếp nhận; Văn thư xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Nhập văn bản đã ký ngoài hệ; Vào sổ theo dõi mẫu KC (chưa ghi số); Vào sổ, cấp số và phát hành; Bổ sung phụ lục, ghi chú; Văn thư xem nội dung văn bản mật; Đánh dấu văn bản đã ký quá hạn phát hành; Báo văn thư văn bản khẩn đã ký chờ phát hành |
| Kho tri thức AI | Văn bản trong kho tri thức AI | `/dqtv/kho-tri-thuc-ai` | Tải văn bản lên; Từ chối văn bản mật; Ghi không đọc được; Ghi bản đọc; Sửa bản đọc; Trình duyệt; Gỡ khỏi kho; Bỏ qua văn bản; Xoá văn bản; Ghi hết hiệu lực; Rút khỏi kho AI để sửa bản đọc |

### AC-NVVTgd — Văn thư Trung tâm GDQP&AN

Cấp sử dụng: Trung tâm GDQP&AN. Mục trên rãnh điều hướng: 4. Số việc (bước) được làm: 7.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Văn thư Trung tâm GDQP&AN — tệp `anh/vai-nvvtgd-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Nhập văn bản đã ký ngoài hệ; Vào sổ theo dõi mẫu KC (chưa ghi số); Vào sổ, cấp số và phát hành; Bổ sung phụ lục, ghi chú; Văn thư xem nội dung văn bản mật; Đánh dấu văn bản đã ký quá hạn phát hành; Báo văn thư văn bản khẩn đã ký chờ phát hành |

### AC-CHTcq — Chỉ huy trưởng Ban CHQS cơ quan, tổ chức

Cấp sử dụng: Cơ quan, tổ chức. Mục trên rãnh điều hướng: 7. Số việc (bước) được làm: 58.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chỉ huy trưởng Ban CHQS cơ quan, tổ chức — tệp `anh/vai-chtcq-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Duyệt và trả kết quả lên trên; Trả lại trợ lý sửa; Rút lại để bổ sung; Thay bằng bản mới<br>Bản giao xuống cấp dưới: Duyệt và giao xuống; Nhận việc cấp trên giao<br>Kế hoạch, văn kiện: Ghi nhận các bên đã cùng ký; Ký phê duyệt; Triển khai, tổ chức thực hiện; Mở đợt rà soát định kỳ; Nhắc đến hạn rà soát; Chốt số đã đạt của chỉ tiêu cuối kỳ; Kết luận rà soát, đặt hạn kế tiếp; Kết thúc kỳ, sơ kết, lưu; Thay bằng bản điều chỉnh; Giao người được xem văn kiện mật; Xem nội dung văn kiện mật (người ký)<br>Nhiệm vụ trên giao: Ghi nhận nhiệm vụ được giao; Phân công người xử lý; Xác nhận đã bóc đủ chỉ tiêu; Chuyển trả nơi giao; Mở lại khi rà soát |
| Chung | Cuộc thanh tra, kiểm tra — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/thanh-tra` | Báo cáo đã khắc phục; Mở hồ sơ theo dõi kết luận giám sát; Khép hồ sơ theo dõi kết luận giám sát |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Phê duyệt kế hoạch huấn luyện; Phê duyệt kế hoạch huấn luyện của tỉnh; Phê duyệt kế hoạch của cấp mình; Duyệt kết quả huấn luyện |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Giáng chức, cách chức; Hết hiệu lực kỷ luật, trở lại giữ chức; Thôi giữ chức do bị cách chức |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Từ chối đề nghị, ghi lý do |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Khép hồ sơ, không thu hồi |
| Quân lực | Thành lập tổ chức — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/establishments` | Ghi con dấu của Ban (Ban tự ghi) |
| Chính trị | Khiếu nại quyết định kỷ luật — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/discipline-cases` | Ghi nhận giải quyết khiếu nại của Chủ tịch UBND cấp xã (văn bản đến); Ghi nhận giải quyết khiếu nại của tiểu đội trưởng (quyết định nội bộ); Ghi nhận giải quyết khiếu nại của trung đội trưởng, thôn đội trưởng (quyết định nội bộ) |
| Chính trị | Vụ việc kỷ luật — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/discipline-cases` | Bước 5/7 — Cấp ủy thông qua kết luận; Bước 5/7 — Cấp ủy trả lại kết luận để sửa; Đối chiếu, công bố quyết định (khoản 1), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 2), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 4), chuyển K2→K3; Đối chiếu, công bố quyết định (khoản 5), chuyển K2→K3; Đình chỉ vụ việc, không xử lý kỷ luật; Đề xuất lại hình thức kỷ luật sau khi bị từ chối; Gia hạn thời hạn xử lý kỷ luật |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Ký duyệt, công bố phân phối; Xét văn bản có giao nhiệm vụ; Nêu tên người được xem văn bản mật; Chỉ huy xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Ký số văn bản đi; Trả lại hồ sơ trình ký để sửa; Rút chữ ký trước khi phát hành; Người ký xem nội dung văn bản mật; Trả lại văn bản giao việc trình ký; Ký văn bản giao việc; Rút lại văn bản giao việc đã ký |

### AC-PCHTcq — Phó chỉ huy trưởng Ban CHQS cơ quan, tổ chức

Cấp sử dụng: Cơ quan, tổ chức. Mục trên rãnh điều hướng: 7. Số việc (bước) được làm: 187.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Phó chỉ huy trưởng Ban CHQS cơ quan, tổ chức — tệp `anh/vai-pchtcq-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Soạn kết quả trả lên; Sửa kết quả đang soạn; Huỷ bản kết quả chưa trả lên; Trình ký yêu cầu bổ sung; Yêu cầu bổ sung<br>Bản giao xuống cấp dưới: Đề xuất phần chia; Sửa phần chia; Bỏ dòng này; Trình ký văn bản giao việc; Bị cấp nhận trả lại; Báo cáo đã thực hiện xong; Xác nhận hoàn thành; Nhắc cấp nhận; Báo tiến độ theo lời nhắc; Bản giao mang số, hạn mới; Bản giao bị thu hồi; Bản giao lùi về số, hạn trước điều chỉnh; Bản giao đã nhận được khôi phục (văn bản thu hồi bị trả); Bản giao chưa nhận được khôi phục (văn bản thu hồi bị trả)<br>Số đạt đã báo: Báo số đạt; Thay bằng số khác<br>Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi chỉ tiêu bồi dưỡng; Gỡ chỉ tiêu khỏi dự thảo<br>Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi thời gian, địa điểm bồi dưỡng; Thay thời gian, địa điểm đã ghi<br>Kế hoạch, văn kiện: Soạn dự thảo kế hoạch, văn kiện; Sửa nội dung dự thảo; Ghi thời gian chuyển trạng thái; Ghi quy mô mở rộng; Nối căn cứ nhiệm vụ; Nối vào nhiệm vụ và kế hoạch cấp trên; Đưa dự thảo về sửa; Soạn một điều; Sửa một điều; Chọn lực lượng phối hợp; Chuyển Chỉ huy trưởng — đã soạn xong; Huỷ dự thảo; Thu bản thảo về để sửa tiếp; Trình ký tờ trình văn kiện; Gửi cấp có thẩm quyền; Cấp trên trả lại tờ trình kế hoạch về dự thảo; Xác nhận phê duyệt, đính kèm ảnh; Vào sổ, cấp số và ban hành; Ghi văn bản Uỷ ban nhân dân ban hành; Nhắc đến hạn rà soát; Dự kiến một tình huống; Sửa tình huống đã dự kiến; Gỡ tình huống khỏi kế hoạch; Mở bản điều chỉnh; Xem nội dung văn kiện mật (người soạn); Xem nội dung văn kiện mật (văn thư); Xem nội dung văn kiện mật (người được giao)<br>Nhiệm vụ trên giao: Mở việc theo luật; Sửa nội dung nhiệm vụ; Thêm chỉ tiêu; Chép chỉ tiêu từ bản giao; Xếp việc vào một việc luật giao; Sửa chỉ tiêu; Gỡ chỉ tiêu khỏi kế hoạch; Gỡ việc phải làm khỏi kế hoạch; Sửa việc phải làm; Bổ chỉ tiêu theo kỳ; Thêm mốc thời gian; Mở lại để sửa chỉ tiêu; Đánh dấu đã xong; Đóng việc — cấp trên đã thu hồi; Mở lại việc |
| Huấn luyện, giáo dục | Kế hoạch huấn luyện | `/dqtv/plans` | Lập kế hoạch huấn luyện; Sửa kế hoạch; Trình ký tờ trình kế hoạch huấn luyện; Gửi Bộ CHQS tỉnh; Xác nhận văn bản cho phép dùng đạn thật; Ghi phê duyệt của cấp trên; Ghi cấp trên không duyệt; Nhận lại để sửa; Trình ký tờ trình nội dung, thời gian huấn luyện; Gửi tờ trình nội dung, thời gian lên quân khu; Triệu tập chiến sĩ; Xác nhận bảo đảm vật chất; Lập dự trù kinh phí; Xác nhận bảo đảm kinh phí; Điểm danh, bắt đầu huấn luyện; Ghi lượt quét mã QR điểm danh; Báo cáo kết quả huấn luyện; Khóa số ngày tham gia (hệ tự làm khi đủ điều kiện); Lập đề nghị trợ cấp ngày công; Ghi kết quả vào hồ sơ chiến sĩ (hệ tự làm khi đủ điều kiện); Dựng dự thảo văn bản báo cáo kết quả (hệ tự làm khi đủ điều kiện); Trình ký quyết định trao giải hội thi, hội thao; Ghi giải hội thi, hội thao — quyết định đã phát hành; Ghi giấy chứng nhận tập huấn; Đề nghị xử lý vi phạm người vắng huấn luyện |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Đưa vào quy hoạch nguồn chỉ huy; Mở hồ sơ bổ nhiệm theo danh sách kèm tờ trình thành lập đơn vị; Sửa thông tin quy hoạch; Trình ký tờ trình xin ý kiến bổ nhiệm; Gửi tờ trình xin ý kiến Chủ tịch UBND xã và Bộ CHQS tỉnh; Gửi tờ trình đề nghị bổ nhiệm lên cấp có thẩm quyền; Ghi nhận ý kiến Chủ tịch UBND xã; Trình ký quyết định bổ nhiệm; Vào sổ, phát hành quyết định bổ nhiệm; Trình ký quyết định bổ nhiệm (đơn vị tự quyết định, không qua tờ trình); Ghi nhận quyết định bổ nhiệm của cấp trên; Rút hồ sơ về quy hoạch; Trình ký quyết định miễn nhiệm; Vào sổ, phát hành quyết định miễn nhiệm; Ghi nhận quyết định miễn nhiệm của cấp trên; Trình ký tờ trình đề nghị miễn nhiệm; Vào sổ, gửi tờ trình đề nghị miễn nhiệm lên cấp có thẩm quyền |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Nhận đề nghị về giấy chứng nhận; Ghi quyết định giải quyết đề nghị; Đánh dấu đề nghị quá hạn xem xét; Cấp lại giấy chứng nhận; Cấp bản sao từ sổ gốc; Ghi chỉnh sửa nội dung giấy |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Mở hồ sơ thu hồi giấy chứng nhận; Ghi quyết định thu hồi giấy chứng nhận |
| Quân lực | Thành lập tổ chức — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/establishments` | Ghi con dấu của Ban (Ban tự ghi) |
| Chính trị | Khiếu nại quyết định kỷ luật — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/discipline-cases` | Ghi nhận đơn khiếu nại quyết định kỷ luật; Thẩm định điều kiện khiếu nại; Soạn dự thảo quyết định giải quyết khiếu nại; Trình ký quyết định giải quyết khiếu nại; Ghi quyết định giải quyết khiếu nại đã ký ngoài hệ thống, đính kèm ảnh; Tạo yêu cầu báo cáo lên cấp trên |
| Chính trị | Lượt trình đề nghị kỷ luật — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/discipline-cases` | Mở lượt trình khi phát hành tờ đề nghị; Ghi nhận quyết định của Chủ tịch UBND cấp xã từ văn bản đến (khoản 5); Ghi nhận quyết định của người đứng đầu cơ quan, tổ chức từ văn bản đến (khoản 5); Ghi nhận văn bản không đồng ý tước danh hiệu (khoản 5); Văn thư cấp trên trả lại tờ đề nghị |
| Chính trị | Vụ việc kỷ luật — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/discipline-cases` | Lập hồ sơ vụ việc kỷ luật; Lập hồ sơ vụ việc kỷ luật của chỉ huy Ban CHQS cơ quan, tổ chức; Mở hồ sơ kỷ luật từ đề nghị ở hồ sơ nguồn; Xác minh hành vi vi phạm; Bước 1/7 — Tự kiểm điểm; Bước 2/7 — Họp kiểm điểm; Bước 3/7 — Xác minh; Bước 4/7 — Lập kết luận vi phạm; Bước 6/7 — Hoàn thiện hồ sơ kết luận; Đề xuất hình thức kỷ luật và cấp có thẩm quyền quyết định; Trình ký tờ đề nghị quyết định kỷ luật; Báo cấp trên: Ban CHQS trả lại quyết định kỷ luật, cần ban hành bản thay thế; Trình ký quyết định kỷ luật (khoản 3); Vào sổ, cấp số và phát hành quyết định kỷ luật (khoản 3); Ghi quyết định của tiểu đội trưởng, thuyền trưởng, khẩu đội trưởng (khoản 1), đính bản đã ký; Ghi quyết định của trung đội trưởng, thôn đội trưởng (khoản 2), đính bản đã ký; Ghi quyết định của tiểu đoàn trưởng, hải đoàn trưởng (khoản 4), đính bản đã ký; Công bố quyết định kỷ luật; Tính lại thời hạn công nhận tiến bộ; Đã gửi tờ đề nghị — chờ cấp có thẩm quyền; Cấp trên trả lại tờ đề nghị — nộp lại; Cấp có thẩm quyền đã quyết định; Cấp có thẩm quyền không đồng ý; Tạm dừng xử lý vụ việc; Tiếp tục xử lý — về chặng đã dừng; Bàn giao người/phương tiện/hồ sơ (khoản 5, Điều 32 khoản 3); Miễn bàn giao (bị tòa án tuyên án phạt tù); Ghi nhận ngăn chặn khẩn cấp và báo cáo (Điều 32 khoản 1); Đánh dấu không chấp hành kiểm điểm (Điều 32 khoản 2); Bước 2/7 (thay thế) — Họp chỉ huy, cấp ủy quyết định hình thức kỷ luật; Ghi hình thức kỷ luật mới theo quyết định giải quyết khiếu nại; Khép vụ việc khi quyết định giải quyết khiếu nại huỷ bỏ quyết định kỷ luật; Công nhận tiến bộ khi đủ 12 tháng (khiển trách, cảnh cáo); Công nhận tiến bộ khi đủ 24 tháng (giáng chức, cách chức); Đánh dấu vụ việc sắp hết thời hạn xử lý kỷ luật |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Tiếp nhận, đăng ký văn bản đến; Văn bản trong hệ tới sổ đến; Tiếp nhận vào sổ đến; Chuyển thẳng người xử lý; Trả lại nơi gửi; Bổ sung phụ lục, ghi chú; Đánh dấu văn bản trong hệ quá hạn tiếp nhận; Văn thư xem nội dung văn bản mật; Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi; Nhập văn bản đã ký ngoài hệ; Vào sổ theo dõi mẫu KC (chưa ghi số); Vào sổ, cấp số và phát hành; Bổ sung phụ lục, ghi chú; Người tạo tờ trình xem nội dung văn bản mật; Văn thư xem nội dung văn bản mật; Trình ký văn bản giao việc; Rút về văn bản giao việc đang chờ ký; Đánh dấu văn bản đã ký quá hạn phát hành; Báo văn thư văn bản khẩn đã ký chờ phát hành |

### AC-CTVcq — Chính trị viên Ban CHQS cơ quan, tổ chức

Cấp sử dụng: Cơ quan, tổ chức. Mục trên rãnh điều hướng: 6. Số việc (bước) được làm: 28.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chính trị viên Ban CHQS cơ quan, tổ chức — tệp `anh/vai-ctvcq-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Xem danh sách, lọc, mở hồ sơ |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Xem danh sách, lọc, mở hồ sơ |
| Chính trị | Thu hồi khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-revocations` | Đề nghị huỷ quyết định khen thưởng; Ghi quyết định huỷ khen thưởng; Ghi kết quả thu hồi hiện vật, tiền thưởng |
| Chính trị | Lượt trình và xem xét hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-submissions` | Nối văn bản quyết định của cấp Bộ Quốc phòng, Nhà nước nhận về; Ghi nhận quyết định khen thưởng cấp Bộ Quốc phòng, Nhà nước từ văn bản đến |
| Chính trị | Hồ sơ khen thưởng — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/award-cases` | Ghi nhận kết quả bình xét khen thưởng cho cá nhân; Ghi nhận kết quả bình xét khen thưởng cho tập thể; Lập hồ sơ đề nghị khen thưởng; Đính một thành phần hồ sơ; Gỡ một thành phần hồ sơ; Ghi nhận biên bản họp hội đồng thi đua - khen thưởng; Xác nhận quyết nghị của cấp uỷ, đính kèm ảnh; Cấp uỷ không nhất trí; Trình ký tờ trình đề nghị khen thưởng; Công bố hồ sơ đề nghị đã ký; Ghi nhận quyết định khen thưởng của Chủ tịch UBND xã từ văn bản đến; Ghi quyết định khen thưởng của thủ trưởng cấp mình; Thông báo cho người được khen, ghi vào hồ sơ; Tổ chức trao tặng, đón nhận; Đóng hồ sơ, không khen thưởng; Rút hồ sơ đã trình, không đề nghị khen nữa; Thông báo kết quả khen thưởng; Khép hồ sơ đã khen xong; Hồ sơ đã được cấp trên nhận xem xét; Lượt xét đã quyết định khen thưởng; Lượt xét báo hồ sơ không đủ điều kiện; Quyết định huỷ khen thưởng đã ghi; Đã thu hồi hiện vật, tiền thưởng |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Xem danh sách, lọc, mở hồ sơ |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Xem danh sách, lọc, mở hồ sơ |

### AC-CHTbn — Chỉ huy trưởng Ban CHQS bộ, ngành trung ương

Cấp sử dụng: Bộ, ngành TW. Mục trên rãnh điều hướng: 6. Số việc (bước) được làm: 41.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Chỉ huy trưởng Ban CHQS bộ, ngành trung ương — tệp `anh/vai-chtbn-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Duyệt và trả kết quả lên trên; Trả lại trợ lý sửa; Rút lại để bổ sung; Thay bằng bản mới<br>Bản giao xuống cấp dưới: Duyệt và giao xuống; Nhận việc cấp trên giao<br>Kế hoạch, văn kiện: Ghi nhận các bên đã cùng ký; Ký phê duyệt; Triển khai, tổ chức thực hiện; Mở đợt rà soát định kỳ; Nhắc đến hạn rà soát; Chốt số đã đạt của chỉ tiêu cuối kỳ; Kết luận rà soát, đặt hạn kế tiếp; Kết thúc kỳ, sơ kết, lưu; Thay bằng bản điều chỉnh; Giao người được xem văn kiện mật; Xem nội dung văn kiện mật (người ký)<br>Nhiệm vụ trên giao: Ghi nhận nhiệm vụ được giao; Phân công người xử lý; Xác nhận đã bóc đủ chỉ tiêu; Chuyển trả nơi giao; Mở lại khi rà soát |
| Chung | Cuộc thanh tra, kiểm tra — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/thanh-tra` | Báo cáo đã khắc phục; Mở hồ sơ theo dõi kết luận giám sát; Khép hồ sơ theo dõi kết luận giám sát |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Giáng chức, cách chức; Hết hiệu lực kỷ luật, trở lại giữ chức; Thôi giữ chức do bị cách chức |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Từ chối đề nghị, ghi lý do |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Khép hồ sơ, không thu hồi |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Ký duyệt, công bố phân phối; Xét văn bản có giao nhiệm vụ; Nêu tên người được xem văn bản mật; Chỉ huy xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Ký số văn bản đi; Trả lại hồ sơ trình ký để sửa; Rút chữ ký trước khi phát hành; Người ký xem nội dung văn bản mật; Trả lại văn bản giao việc trình ký; Ký văn bản giao việc; Rút lại văn bản giao việc đã ký |

### AC-PCHTbn — Phó chỉ huy trưởng Ban CHQS bộ, ngành trung ương

Cấp sử dụng: Bộ, ngành TW. Mục trên rãnh điều hướng: 6. Số việc (bước) được làm: 115.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Phó chỉ huy trưởng Ban CHQS bộ, ngành trung ương — tệp `anh/vai-pchtbn-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Chung | Kế hoạch, chỉ tiêu | `/dqtv/ke-hoach` | Kết quả trả lên cấp trên: Soạn kết quả trả lên; Sửa kết quả đang soạn; Huỷ bản kết quả chưa trả lên; Trình ký yêu cầu bổ sung; Yêu cầu bổ sung<br>Bản giao xuống cấp dưới: Đề xuất phần chia; Sửa phần chia; Bỏ dòng này; Trình ký văn bản giao việc; Bị cấp nhận trả lại; Báo cáo đã thực hiện xong; Xác nhận hoàn thành; Nhắc cấp nhận; Báo tiến độ theo lời nhắc; Bản giao mang số, hạn mới; Bản giao bị thu hồi; Bản giao lùi về số, hạn trước điều chỉnh; Bản giao đã nhận được khôi phục (văn bản thu hồi bị trả); Bản giao chưa nhận được khôi phục (văn bản thu hồi bị trả)<br>Số đạt đã báo: Báo số đạt; Thay bằng số khác<br>Chỉ tiêu của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi chỉ tiêu bồi dưỡng; Gỡ chỉ tiêu khỏi dự thảo<br>Thời gian, địa điểm của kế hoạch bồi dưỡng kiến thức QP&AN năm: Ghi thời gian, địa điểm bồi dưỡng; Thay thời gian, địa điểm đã ghi<br>Kế hoạch, văn kiện: Soạn dự thảo kế hoạch, văn kiện; Sửa nội dung dự thảo; Ghi thời gian chuyển trạng thái; Ghi quy mô mở rộng; Nối căn cứ nhiệm vụ; Nối vào nhiệm vụ và kế hoạch cấp trên; Đưa dự thảo về sửa; Soạn một điều; Sửa một điều; Chọn lực lượng phối hợp; Chuyển Chỉ huy trưởng — đã soạn xong; Huỷ dự thảo; Thu bản thảo về để sửa tiếp; Trình ký tờ trình văn kiện; Gửi cấp có thẩm quyền; Cấp trên trả lại tờ trình kế hoạch về dự thảo; Xác nhận phê duyệt, đính kèm ảnh; Vào sổ, cấp số và ban hành; Ghi văn bản Uỷ ban nhân dân ban hành; Nhắc đến hạn rà soát; Dự kiến một tình huống; Sửa tình huống đã dự kiến; Gỡ tình huống khỏi kế hoạch; Mở bản điều chỉnh; Xem nội dung văn kiện mật (người soạn); Xem nội dung văn kiện mật (văn thư); Xem nội dung văn kiện mật (người được giao)<br>Nhiệm vụ trên giao: Mở việc theo luật; Sửa nội dung nhiệm vụ; Thêm chỉ tiêu; Chép chỉ tiêu từ bản giao; Xếp việc vào một việc luật giao; Sửa chỉ tiêu; Gỡ chỉ tiêu khỏi kế hoạch; Gỡ việc phải làm khỏi kế hoạch; Sửa việc phải làm; Bổ chỉ tiêu theo kỳ; Thêm mốc thời gian; Mở lại để sửa chỉ tiêu; Đánh dấu đã xong; Đóng việc — cấp trên đã thu hồi; Mở lại việc |
| Quân lực | Chức vụ chỉ huy | `/dqtv/chuc-vu` | Đưa vào quy hoạch nguồn chỉ huy; Mở hồ sơ bổ nhiệm theo danh sách kèm tờ trình thành lập đơn vị; Sửa thông tin quy hoạch; Trình ký tờ trình xin ý kiến bổ nhiệm; Gửi tờ trình xin ý kiến Chủ tịch UBND xã và Bộ CHQS tỉnh; Gửi tờ trình đề nghị bổ nhiệm lên cấp có thẩm quyền; Ghi nhận ý kiến Chủ tịch UBND xã; Trình ký quyết định bổ nhiệm; Vào sổ, phát hành quyết định bổ nhiệm; Trình ký quyết định bổ nhiệm (đơn vị tự quyết định, không qua tờ trình); Ghi nhận quyết định bổ nhiệm của cấp trên; Rút hồ sơ về quy hoạch; Trình ký quyết định miễn nhiệm; Vào sổ, phát hành quyết định miễn nhiệm; Ghi nhận quyết định miễn nhiệm của cấp trên; Trình ký tờ trình đề nghị miễn nhiệm; Vào sổ, gửi tờ trình đề nghị miễn nhiệm lên cấp có thẩm quyền |
| Quân lực | Đề nghị cấp lại, bản sao, chỉnh sửa giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-requests` | Nhận đề nghị về giấy chứng nhận; Ghi quyết định giải quyết đề nghị; Đánh dấu đề nghị quá hạn xem xét; Cấp lại giấy chứng nhận; Cấp bản sao từ sổ gốc; Ghi chỉnh sửa nội dung giấy |
| Quân lực | Hồ sơ thu hồi, huỷ bỏ giấy chứng nhận — mở từ Việc của tôi hoặc từ hồ sơ liên quan | `/dqtv/certificate-revocations` | Mở hồ sơ thu hồi giấy chứng nhận; Ghi quyết định thu hồi giấy chứng nhận |
| Văn thư | Văn bản đến | `/dqtv/incoming-documents` | Tiếp nhận, đăng ký văn bản đến; Văn bản trong hệ tới sổ đến; Tiếp nhận vào sổ đến; Chuyển thẳng người xử lý; Trả lại nơi gửi; Bổ sung phụ lục, ghi chú; Đánh dấu văn bản trong hệ quá hạn tiếp nhận; Văn thư xem nội dung văn bản mật; Người được nêu tên xem nội dung văn bản mật |
| Văn thư | Văn bản đi | `/dqtv/outgoing-documents` | Tạo tờ trình ký; Trình ký; Rút văn bản về dự thảo; Huỷ dự thảo văn bản đi; Nhập văn bản đã ký ngoài hệ; Vào sổ theo dõi mẫu KC (chưa ghi số); Vào sổ, cấp số và phát hành; Bổ sung phụ lục, ghi chú; Người tạo tờ trình xem nội dung văn bản mật; Văn thư xem nội dung văn bản mật; Trình ký văn bản giao việc; Rút về văn bản giao việc đang chờ ký; Đánh dấu văn bản đã ký quá hạn phát hành; Báo văn thư văn bản khẩn đã ký chờ phát hành |

### AC-QTKT — Quản trị kho tri thức AI

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 4. Số việc (bước) được làm: 5.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Quản trị kho tri thức AI — tệp `anh/vai-qtkt-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Chung | Tổng quan lực lượng | `/dqtv/` | Xem số liệu tổng quan lực lượng trong phạm vi được giao |
| Chung | Việc của tôi | `/dqtv/viec-cua-toi` | Xem các hồ sơ đang chờ mình xử lý, mở hồ sơ và làm bước kế tiếp |
| Kho tri thức AI | Văn bản trong kho tri thức AI | `/dqtv/kho-tri-thuc-ai` | Xem danh sách, lọc, mở hồ sơ |
| Kho tri thức AI | Câu trả lời AI bị báo sai | `/dqtv/kho-tri-thuc-ai/bao-sai` | Báo câu trả lời sai; Đính chính sổ kho; Kho không nhận đính chính; Rút văn bản khỏi kho AI để sửa bản đọc; Đóng — AI trả lời đúng |

### AC-QTHT — Quản trị hệ thống

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 1. Số việc (bước) được làm: 2.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Quản trị hệ thống — tệp `anh/vai-qtht-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Quản trị | Ngày nghỉ lễ | `/quan-tri/ngay-nghi-le` | Thêm ngày nghỉ lễ; Bỏ ngày nghỉ lễ |

### AC-QTAI — Quản trị AI

Cấp sử dụng: Cục / Bộ. Mục trên rãnh điều hướng: 1. Số việc (bước) được làm: 0.

> *[Chỗ đặt ảnh: Rãnh điều hướng của vai Quản trị AI — tệp `anh/vai-qtai-ranh.png`; ảnh bổ sung theo mục 8]*
| Mảng | Màn hình / chức năng | Đường dẫn | Việc được làm |
|---|---|---|---|
| Quản trị | Quản trị AI | `/quan-tri-ai` | Xem danh sách, lọc, mở hồ sơ |

---

## 4. Mô tả các kiểu màn hình chung (Web)

Mọi màn hình của ứng dụng Web dựng trên một số khuôn dùng chung. Hướng dẫn sử dụng có thể mô tả các khuôn này một lần, rồi ở từng chức năng chỉ nêu phần riêng.

### 4.1. Đăng nhập

> *[Chỗ đặt ảnh: Màn đăng nhập — tệp `anh/web-dang-nhap.png`; ảnh bổ sung theo mục 8]*
- Cột trái: tên hệ thống *"Hệ thống quản lý Dân quân tự vệ"*, cơ quan *"Cục Dân quân tự vệ · Bộ Tổng Tham mưu"*, phạm vi sử dụng.
- Cột phải: phù hiệu Dân quân tự vệ và khối đăng nhập. Hệ thống hỗ trợ hai cách, tuỳ cấu hình máy chủ:
  - **Đăng nhập tập trung**: nút *"Đăng nhập bằng tài khoản hệ thống"* chuyển sang trang đăng nhập của máy chủ xác thực, xong thì quay về hệ thống.
  - **Tài khoản cục bộ**: nhập *Tài khoản*, *Mật khẩu*, bấm *"Vào hệ thống"*.
- Sau khi đăng nhập, người dùng vào thẳng mảng *Dân quân tự vệ*. Hai vai quản trị (Quản trị hệ thống, Quản trị AI) vào thẳng màn quản trị của mình (mục 4.12).

### 4.2. Khung màn hình chung

> *[Chỗ đặt ảnh: Khung màn hình chung — đầu trang, rãnh điều hướng, nội dung, thanh trạng thái — tệp `anh/web-khung-chung.png`; ảnh bổ sung theo mục 8]*
| Vùng | Nội dung |
|---|---|
| Đầu trang | Tên hệ thống; nút mở/đóng điều hướng (màn hẹp); ô **Tìm hồ sơ, người, văn bản**; chuông **Thông báo**; hộp **tài khoản** (tên, chức danh, phạm vi dữ liệu đang xem, thoát khỏi hệ thống). |
| Rãnh điều hướng (trái) | Các mục chung (*Tổng quan lực lượng*, *Việc của tôi*, *Kế hoạch, chỉ tiêu*, *Lịch công tác*) và các nhóm theo mặt công tác: *Tác chiến, SSCĐ* · *Huấn luyện, giáo dục* · *Quân lực* · *Chính trị* · *Hậu cần – kỹ thuật* · *Tài chính* · *Văn thư* · *Ứng dụng di động* · *Kho tri thức AI*. Mỗi vai chỉ thấy mục của mình; nhóm thuộc mặt công tác của vai mở sẵn, nhóm khác gập lại. Mục có việc chờ mang số đếm. |
| Vùng nội dung | Màn hình đang mở. |
| Chân màn hình | Bên trái: dải **Sự cố đang xử lý** (chỉ hiện khi có sự cố chưa khép; bấm để xem danh sách). Bên phải: **Trạng thái sẵn sàng chiến đấu** của địa bàn (Thường xuyên · Tăng cường · Toàn bộ; bấm để xem căn cứ và lịch sử). |
| Góc dưới phải | Nút **Hỏi đáp** mở khung hỏi đáp với trợ lý AI (mục 4.11). |

Khi mất kết nối máy chủ, đầu màn hình hiện dải *"Mất liên lạc với máy chủ"*: vẫn đọc được trang đang mở nhưng chưa gửi được thao tác; không đóng hộp đang nhập, có mạng lại thì bấm gửi tiếp.

Gõ một đường dẫn không có, hệ thống báo *"Không có màn hình ở đường dẫn này"* kèm lối về *Việc của tôi*. Mở một màn không thuộc vai của mình, hệ thống báo *"Việc này không thuộc vai của bạn"* và nêu vai thực hiện màn ấy.

### 4.3. Tổng quan lực lượng

> *[Chỗ đặt ảnh: Tổng quan lực lượng — tệp `anh/web-tong-quan.png`; ảnh bổ sung theo mục 8]*
Đường dẫn `/dqtv/`. Số liệu tổng hợp của địa bàn trong phạm vi người xem: thành phần Dân quân tự vệ, cơ cấu lực lượng (theo binh chủng, thâm niên phục vụ, chất lượng chính trị), phân bố theo thôn, tổ dân phố, bố trí cán bộ Ban CHQS cấp xã, hạn luật định về chiến sĩ, phân loại địa bàn cấp xã, xã trọng điểm về quốc phòng. Thanh lọc ở đầu màn cho chọn địa bàn trong đúng tầng người xem được phép (cán bộ tỉnh chọn xã trong tỉnh, cán bộ Cục chọn quân khu, tỉnh…).

### 4.4. Việc của tôi

> *[Chỗ đặt ảnh: Việc của tôi — tệp `anh/web-viec-cua-toi.png`; ảnh bổ sung theo mục 8]*
Đường dẫn `/dqtv/viec-cua-toi`. Mọi hồ sơ đang chờ chính người dùng xử lý, ở mọi quy trình.

- Dòng tiêu đề: số hồ sơ chờ và số đầu việc có gốc.
- Bộ lọc theo trục: **Tất cả** · **Sự việc** · **Nhiệm vụ** · **Khác** (hồ sơ không thuộc nhiệm vụ hay sự việc nào), mỗi trục kèm số đếm.
- Phần **"Cần làm trước"**: việc quá hạn, tới hạn trong 7 ngày và sự việc đang diễn ra.
- Phần **"Việc khác, theo loại"**: các nhóm gập theo loại hồ sơ gốc; bấm tên nhóm để mở.
- Mỗi dòng: tên hồ sơ gốc, nhãn hạn (*Quá hạn …*, *Hạn … · còn n ngày*), loại hồ sơ, nút **việc kế tiếp** (chữ trên nút là tên bước, ví dụ *"Trình ký"*) và nút **Mở cây việc** để xem các hồ sơ con cùng bước đang chờ.

Chuông **Thông báo** ở đầu trang tóm tắt việc đang chờ và *Hạn luật định sắp tới*, có lối *Mở Việc của tôi*. Bấm số đếm trên một mục rãnh mở **hàng đợi** (`/dqtv/viec/<loại việc>`): danh sách *Hồ sơ đang chờ* của đúng loại việc ấy, mỗi dòng có nút *Xử lý*.

### 4.5. Màn danh sách

> *[Chỗ đặt ảnh: Màn danh sách (ví dụ Lệnh điều động) — tệp `anh/web-danh-sach.png`; ảnh bổ sung theo mục 8]*
Ví dụ: *Lệnh điều động* (`/dqtv/orders`), *Văn bản đến* (`/dqtv/incoming-documents`), *Kế hoạch huấn luyện* (`/dqtv/plans`).

- **Đầu trang**: tên danh sách và các nút mở hồ sơ mới (ví dụ *"Lập lệnh điều động"*, *"Tiếp nhận, đăng ký văn bản đến"*, *"Tạo tờ trình ký"*). Nút chỉ hiện với vai được lập loại hồ sơ ấy.
- **Bảng**: tiêu đề *"… trong phạm vi của bạn"*; mỗi dòng một hồ sơ, cột chặng (trạng thái) bằng nhãn màu, nút **Mở** cuối dòng; bấm dòng để mở hồ sơ.
- **Bộ lọc**: nút lọc theo *Trạng thái* (có số đếm từng chặng, lấy trên toàn phạm vi), một số danh sách lọc thêm theo *hạn* (Quá hạn · Hết hạn hôm nay · Mọi mức hạn). Nút *"Bỏ lọc"* trả về toàn bộ.
- **Phân trang**: 20 dòng mỗi trang; nút về trang đầu, trang trước, trang sau, tới trang cuối.
- Một số danh sách cho **chọn nhiều hồ sơ** (ô chọn đầu dòng, *Chọn cả trang*) để làm cùng một việc cho cả lô.
- Đoạn chú giải ngắn dưới tiêu đề nói quy tắc nghiệp vụ chính của danh sách (ví dụ lệnh điều động cần hai chấp thuận).

### 4.6. Màn hồ sơ và đầu trang hồ sơ

> *[Chỗ đặt ảnh: Màn hồ sơ — đầu trang, dải mốc, thanh việc, các thẻ nội dung — tệp `anh/web-ho-so.png`; ảnh bổ sung theo mục 8]*
Ví dụ: một lệnh điều động (`/dqtv/orders/<mã hồ sơ>`).

- **Lối quay lại** (ví dụ *"← Lệnh điều động"*) về đúng nơi người dùng vừa đứng.
- **Đầu trang hồ sơ**: tiêu đề hồ sơ; dòng phụ gồm nhãn chặng hiện tại, địa bàn, thời gian, số văn bản (nếu đã cấp).
- **Dải mốc**: các chặng của quy trình theo thứ tự, đánh dấu chặng đã qua, chặng hiện tại, và mốc kế tiếp là việc của ai.
- **Thanh việc của hồ sơ** (*"Việc của hồ sơ"*): một nút việc chính (nổi bật), tối đa hai nút việc phụ, các việc khác trong menu *Thêm*. Chỉ hiện những việc người đang đăng nhập được làm ở chặng hiện tại. Việc chưa làm được thì nút ghi *"Chưa làm được lúc này"* kèm lý do.
- **Các thẻ nội dung**: thông tin chính của hồ sơ (dạng cặp nhãn – giá trị), các bảng con (người, đơn vị, dòng chi tiết), *Việc gốc* (nhiệm vụ cấp trên giao hoặc vụ việc phát sinh) với liên kết mở được, khối **Văn bản** của hồ sơ (văn bản đến, văn bản đi, bản chụp đã đính kèm), **Dòng thời gian** (ai làm việc gì, lúc nào).
- Nguồn gốc dữ liệu (ai ghi, khi nào) ghi ở chân từng thẻ.

### 4.7. Biểu mẫu lập hồ sơ mới

> *[Chỗ đặt ảnh: Biểu mẫu lập hồ sơ mới (ví dụ Lập lệnh điều động) — tệp `anh/web-bieu-mau-moi.png`; ảnh bổ sung theo mục 8]*
Ví dụ: *Lập lệnh điều động* (`/dqtv/orders/moi`), *Tiếp nhận, đăng ký văn bản đến* (`/dqtv/incoming-documents/moi`), *Tạo tờ trình ký* (`/dqtv/outgoing-documents/moi`).

- Các ô nhập chia nhóm (ví dụ *Nội dung nhiệm vụ*, *Lực lượng điều động*); ô không bắt buộc ghi *"không bắt buộc"*; ô chọn danh mục có mục *"— chọn —"*.
- Ô **chọn tệp** (bản chụp, bản quét, bản dự thảo): bấm vào cả vùng hoặc kéo thả tệp vào.
- Biểu mẫu nhập nhiều (lập kế hoạch huấn luyện, lập lệnh điều động, tiếp nhận tin cảnh báo, báo cáo kết quả…) **tự lưu nháp** trên máy; mở lại biểu mẫu thì nội dung đang gõ dở được khôi phục.
- Nút việc chính ở chân biểu mẫu; lưu xong hệ thống mở hồ sơ vừa tạo.

### 4.8. Hộp thoại một bước

> *[Chỗ đặt ảnh: Hộp thoại một bước (ví dụ Trình ký) — tệp `anh/web-hop-thoai-buoc.png`; ảnh bổ sung theo mục 8]*
Bấm một nút việc trên hồ sơ thường mở hộp thoại của bước ấy: tiêu đề là tên bước, các ô cần nhập theo đúng bước (ý kiến, ngày, số văn bản, người được chọn, tệp đính kèm…), ô không bắt buộc ghi rõ. Lối thoát là dấu ✕ ở đầu hộp. Gửi xong, hồ sơ chuyển chặng (nếu bước ấy chuyển chặng), dải mốc, thanh việc và số đếm trên rãnh cập nhật ngay.

### 4.9. Tra cứu

> *[Chỗ đặt ảnh: Ô tìm kiếm ở đầu trang — tệp `anh/web-tim-kiem.png`; ảnh bổ sung theo mục 8]*
- Ô **Tìm hồ sơ, người, văn bản** ở đầu trang tìm trên toàn bộ dữ liệu trong phạm vi người dùng.
- Màn **Tra cứu văn bản đến/đi** (`/dqtv/outgoing-documents/tra-cuu`), mở từ nút cùng tên ở danh sách Văn bản đến, Văn bản đi.

### 4.10. Lịch công tác

> *[Chỗ đặt ảnh: Lịch công tác — tệp `anh/web-lich-cong-tac.png`; ảnh bổ sung theo mục 8]*
Đường dẫn `/dqtv/lich-cong-tac`. Việc đã có ngày của chính người dùng trên lưới tuần — huấn luyện, điều động, đào tạo, hạn việc cấp trên giao; phần *"Có ngày nhưng chưa lên lịch"* liệt kê việc có hạn chưa xếp vào tuần.

### 4.11. Khung hỏi đáp AI

> *[Chỗ đặt ảnh: Khung hỏi đáp AI — tệp `anh/web-hoi-dap-ai.png`; ảnh bổ sung theo mục 8]*
Nút **Hỏi đáp** ở góc dưới phải mở khung hỏi đáp: lịch sử hỏi đáp (tìm trong lịch sử, *Cuộc hỏi đáp mới*, *Xoá toàn bộ lịch sử*), phần *Trước khi hỏi* (người dùng bấm *Xác nhận đã đọc*), *Câu hỏi thường gặp*, ô *Câu hỏi cho trợ lý AI* với nút *Gửi câu hỏi* / *Dừng câu trả lời*. Dưới mỗi câu trả lời có hai nút đánh giá *Câu trả lời đúng* / *Câu trả lời sai*; câu bị đánh giá sai đi vào màn *Câu trả lời AI bị báo sai* của vai Quản trị kho tri thức AI.

### 4.12. Màn quản trị

> *[Chỗ đặt ảnh: Quản trị hệ thống — Ngày nghỉ lễ — tệp `anh/web-quan-tri-ngay-nghi-le.png`; ảnh bổ sung theo mục 8]*
- **Quản trị hệ thống** (`AC-QTHT`) — màn duy nhất *Ngày nghỉ lễ* (`/quan-tri/ngay-nghi-le`): danh sách ngày nghỉ lễ theo năm, thêm ngày (tên ngày nghỉ, ví dụ *"Tết Nguyên đán"*), bỏ ngày, *Lưu ngày nghỉ lễ*. Ngày nghỉ lễ dùng để tính hạn xử lý theo ngày làm việc.

> *[Chỗ đặt ảnh: Quản trị AI — tệp `anh/web-quan-tri-ai.png`; ảnh bổ sung theo mục 8]*
- **Quản trị AI** (`AC-QTAI`) — màn *Quản trị AI* (`/quan-tri-ai`) gồm các phần: *Công tắc AI*, *Chủ đề cấm*, *Hàng chờ hỏi đáp* (đang chờ, đang trả lời / số chỗ), *Sử dụng và an toàn* (lượt hỏi, không trả lời được, bị báo sai, thuộc chủ đề cấm, câu hỏi có dấu hiệu cài lệnh…), *Nhật ký hội thoại*, *Nhật ký quản trị*. Mỗi thay đổi ở màn này phải ghi lý do.

Hai vai quản trị không thấy rãnh điều hướng và không vào mảng công tác nào; mọi đường dẫn khác đưa về màn quản trị của vai.

---

## 5. Luồng thao tác mẫu (Web)

Năm quy trình dưới đây tiêu biểu cho cách hệ thống vận hành: hồ sơ đi qua các chặng, mỗi bước do một vai làm, văn bản đi luôn qua *trợ lý soạn → chỉ huy ký → văn thư vào sổ, cấp số, phát hành*. Bảng ghi vai cấp xã; ở hồ sơ cấp trên, cùng bước do vai tương ứng của cấp ấy làm (ví dụ ở tỉnh: Ban Dân quân tự vệ thay trợ lý, Bộ CHQS cấp tỉnh thay Chỉ huy trưởng, Văn thư Bộ CHQS cấp tỉnh thay văn thư xã).

### 5.1. Văn bản đến — tiếp nhận, phân phối, xét giao việc

Màn: *Văn thư › Văn bản đến* (`/dqtv/incoming-documents`). Chặng: **Chờ tiếp nhận → Đã tiếp nhận → Đã phân phối** (hoặc **Đã trả lại nơi gửi**).

| # | Việc (chữ trên nút) | Vai (cấp xã) | Chặng sau bước |
|---|---|---|---|
| 1a | *Tiếp nhận, đăng ký văn bản đến* — văn bản giấy, văn bản ngoài hệ: nhập thông tin, chọn bản chụp hoặc bản quét | Nhân viên văn thư | Đã tiếp nhận |
| 1b | Văn bản do đơn vị khác phát hành trên hệ thống tự tới sổ đến ở chặng *Chờ tiếp nhận*; văn thư bấm *Tiếp nhận vào sổ đến* | Nhân viên văn thư | Đã tiếp nhận |
| 2 | *Ký duyệt, công bố phân phối* (chỉ huy duyệt, chọn nơi nhận) — hoặc *Chuyển thẳng người xử lý* (văn thư) | Chỉ huy trưởng / Nhân viên văn thư | Đã phân phối |
| 3 | *Xét văn bản có giao nhiệm vụ*: nếu có, hệ thống mở đầu việc ở *Kế hoạch, chỉ tiêu* để giao người xử lý | Chỉ huy trưởng | (giữ chặng) |
| — | *Trả lại nơi gửi* (văn bản sai nơi nhận, thiếu thành phần) | Nhân viên văn thư | Đã trả lại nơi gửi |
| — | Văn bản mật: *Nêu tên người được xem văn bản mật*; người được nêu tên mới xem được nội dung | Chỉ huy trưởng | (giữ chặng) |

> *[Chỗ đặt ảnh: Danh sách Văn bản đến — tệp `anh/luong-van-ban-den-danh-sach.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Tiếp nhận, đăng ký văn bản đến — tệp `anh/luong-van-ban-den-tiep-nhan.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Hồ sơ văn bản đến — Ký duyệt, công bố phân phối — tệp `anh/luong-van-ban-den-phan-phoi.png`; ảnh bổ sung theo mục 8]*
### 5.2. Văn bản đi — tạo tờ trình, ký, cấp số, phát hành

Màn: *Văn thư › Văn bản đi* (`/dqtv/outgoing-documents`). Chặng: **Dự thảo → Chờ ký → Đã ký → Đã phát hành** (hoặc **Đã huỷ dự thảo**).

| # | Việc | Vai (cấp xã) | Chặng sau bước |
|---|---|---|---|
| 1 | *Tạo tờ trình ký*: nhập nội dung dự thảo, chọn bản dự thảo | Trợ lý (Quân lực, Tác huấn, Chính trị viên, nhân viên quân khí, tài chính…) | Dự thảo |
| 2 | *Trình ký* | Người tạo tờ trình | Chờ ký |
| 3 | *Ký số văn bản đi* — hoặc *Trả lại hồ sơ trình ký để sửa* | Chỉ huy trưởng | Đã ký / Dự thảo |
| 4 | *Vào sổ, cấp số và phát hành* | Nhân viên văn thư | Đã phát hành |
| — | *Rút văn bản về dự thảo* (khi đang chờ ký), *Huỷ dự thảo văn bản đi* | Người tạo tờ trình | Dự thảo / Đã huỷ dự thảo |
| — | *Nhập văn bản đã ký ngoài hệ* (văn bản ký trên giấy) | Nhân viên văn thư | Đã ký |

Văn bản đi phát hành cho đơn vị khác trên hệ thống sẽ tự tới sổ văn bản đến của đơn vị nhận (luồng 5.1, bước 1b). Nhiều quy trình nghiệp vụ (lệnh điều động, kế hoạch, báo cáo…) dùng đúng luồng này qua bước *"Trình ký …"* của chính hồ sơ ấy.

> *[Chỗ đặt ảnh: Tạo tờ trình ký — tệp `anh/luong-van-ban-di-tao.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Hồ sơ văn bản đi chờ ký — Ký số văn bản đi — tệp `anh/luong-van-ban-di-ky.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Vào sổ, cấp số và phát hành — tệp `anh/luong-van-ban-di-phat-hanh.png`; ảnh bổ sung theo mục 8]*
### 5.3. Điều động dân quân làm nhiệm vụ

Màn: *Tác chiến, SSCĐ › Điều động làm nhiệm vụ* (`/dqtv/orders`). Chặng: **Đang lập, chờ nhất trí → Đã trình Bộ CHQS tỉnh → Lệnh đã có số, chờ triển khai → Đang thực hiện nhiệm vụ → Đã hoàn thành, đã báo cáo → Đã chốt ngày công** (hoặc **Đã huỷ dự thảo**). Lệnh xã tự lập cần hai chấp thuận: Chủ tịch UBND xã (ký trên giấy) và Bộ CHQS tỉnh (nhất trí trên hệ thống).

| # | Việc | Vai | Chặng sau bước |
|---|---|---|---|
| 1 | *Lập lệnh điều động* (loại nhiệm vụ, địa bàn, thời gian, đơn vị, việc gốc) | Chỉ huy trưởng Ban CHQS xã | Đang lập, chờ nhất trí |
| 2 | *Xác nhận nhất trí của Chủ tịch UBND xã, đính kèm ảnh* (chọn văn bản trong sổ văn bản đến) — hoặc *Chủ tịch UBND xã không nhất trí* | Trợ lý Tác huấn | (giữ chặng) |
| 3 | *Trình ký tờ trình điều động*; sau khi ký, *Vào sổ và gửi Bộ CHQS tỉnh* | Trợ lý Tác huấn; Nhân viên văn thư | Đã trình Bộ CHQS tỉnh |
| 4 | *Nhất trí lệnh điều động* — hoặc *Không nhất trí* (kèm văn bản không nhất trí) | Bộ CHQS cấp tỉnh | (giữ chặng) |
| 5 | *Trình ký lệnh điều động*; *Cấp số lệnh điều động* | Trợ lý Tác huấn; Nhân viên văn thư | Lệnh đã có số, chờ triển khai |
| 6 | *Tiếp nhận, triển khai lệnh* | Trợ lý Tác huấn | Đang thực hiện nhiệm vụ |
| 7 | Trong khi làm nhiệm vụ: *Ghi nhận phối hợp lực lượng*, *Đề nghị UBND huy động* / *Ghi kết quả huy động*, *Đề nghị xử lý vi phạm người không chấp hành điều động* | Trợ lý Tác huấn, Chỉ huy trưởng | (giữ chặng) |
| 8 | *Hoàn thành nhiệm vụ, báo cáo*; hệ thống tự *Ghi điều động vào hồ sơ chiến sĩ* | Trợ lý Tác huấn | Đã hoàn thành, đã báo cáo |
| 9 | *Khóa số ngày làm nhiệm vụ*; *Lập đề nghị trợ cấp ngày công* | Trợ lý Tác huấn; Trợ lý Quân lực | Đã chốt ngày công |

Đường thứ hai: khi cấp trên ra quyết định điều động, trợ lý dùng nút *"Nhận quyết định của cấp trên"* trên danh sách → hồ sơ ở chặng **Đang xếp người** → *Xếp người theo quyết định* → *Xác nhận đủ người, thực hiện nhiệm vụ* → tiếp tục từ bước 7.

> *[Chỗ đặt ảnh: Lập lệnh điều động — tệp `anh/luong-dieu-dong-lap.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Hồ sơ lệnh điều động — khối hai chấp thuận — tệp `anh/luong-dieu-dong-hai-chap-thuan.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Hồ sơ lệnh điều động đang thực hiện nhiệm vụ — tệp `anh/luong-dieu-dong-thuc-hien.png`; ảnh bổ sung theo mục 8]*
### 5.4. Đợt huấn luyện

Màn: *Huấn luyện, giáo dục › Kế hoạch huấn luyện* (`/dqtv/plans`). Chặng chính ở cấp xã: **Bản nháp → Đã trình cấp trên → Đã phê duyệt → Đã triệu tập → Đang huấn luyện → Đã báo cáo kết quả → Đã khoá số ngày**.

| # | Việc | Vai (cấp xã) | Chặng sau bước |
|---|---|---|---|
| 1 | *Lập kế hoạch huấn luyện* (nút *"Lập kế hoạch"*), *Sửa kế hoạch* | Trợ lý Tác huấn | Bản nháp |
| 2 | *Trình ký tờ trình kế hoạch huấn luyện*; *Gửi Bộ CHQS tỉnh* | Trợ lý Tác huấn; Nhân viên văn thư | Đã trình cấp trên |
| 3 | *Phê duyệt kế hoạch huấn luyện* — hoặc *Trả lại kế hoạch huấn luyện* | Bộ CHQS cấp tỉnh | Đã phê duyệt / Bản nháp |
| 4 | *Xác nhận bảo đảm vật chất*; *Lập dự trù kinh phí*, *Xác nhận bảo đảm kinh phí* | Nhân viên quân khí; Nhân viên tài chính | (giữ chặng) |
| 5 | *Triệu tập chiến sĩ* | Trợ lý Tác huấn | Đã triệu tập |
| 6 | *Điểm danh, bắt đầu huấn luyện*; lượt quét mã QR của chiến sĩ trên ứng dụng di động được ghi vào đợt (*Ghi lượt quét mã QR điểm danh*) | Trợ lý Tác huấn | Đang huấn luyện |
| 7 | *Báo cáo kết quả huấn luyện* | Trợ lý Tác huấn | Đã báo cáo kết quả |
| 8 | *Duyệt kết quả huấn luyện*; hệ thống tự *Khóa số ngày tham gia*, *Ghi kết quả vào hồ sơ chiến sĩ* | Chỉ huy trưởng | Đã khoá số ngày |
| 9 | *Lập đề nghị trợ cấp ngày công* | Trợ lý Quân lực | (giữ chặng) |

Kế hoạch của tỉnh còn qua chặng *Chờ quân khu phê duyệt nội dung, thời gian* → *Đã trình quân khu nội dung, thời gian* trước khi được phê duyệt.

> *[Chỗ đặt ảnh: Danh sách Kế hoạch huấn luyện — tệp `anh/luong-huan-luyen-danh-sach.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Hồ sơ đợt huấn luyện — dải mốc và điểm danh — tệp `anh/luong-huan-luyen-ho-so.png`; ảnh bổ sung theo mục 8]*
### 5.5. Báo cáo định kỳ

Màn: *Văn thư › Báo cáo định kỳ* (`/dqtv/periodic-reports`). Chặng: **Dự thảo → Đã gửi → Cấp trên đã tiếp nhận** (hoặc **Cấp trên trả lại** → gửi lại).

| # | Việc | Vai | Chặng sau bước |
|---|---|---|---|
| 1 | *Lập báo cáo định kỳ* | Trợ lý Tác huấn (xã); Ban Dân quân tự vệ (tỉnh); Phòng Dân quân tự vệ (quân khu) | Dự thảo |
| 2 | *Ghi chỉ tiêu báo cáo*; *Tổng hợp báo cáo cấp dưới*; *Nhắc đơn vị chưa nộp* | Người lập | (giữ chặng) |
| 3 | *Trình ký văn bản báo cáo định kỳ* (đi theo luồng 5.2) | Người lập | (giữ chặng) |
| 4 | *Gửi báo cáo* | Người lập | Đã gửi |
| 5 | Cấp trên: *Tiếp nhận báo cáo*, *Góp ý báo cáo*, hoặc *Trình ký văn bản trả lại báo cáo* rồi *Trả lại đề nghị điều chỉnh* | Ban Dân quân tự vệ tỉnh (với báo cáo xã); Phòng Dân quân tự vệ quân khu (với báo cáo tỉnh) | Cấp trên đã tiếp nhận / Cấp trên trả lại |
| 6 | *Gửi lại báo cáo* | Người lập | Đã gửi |

Hồ sơ báo cáo có các thẻ *Chỉ tiêu báo cáo*, *Số liệu báo cáo*, *Báo cáo cấp dưới*, *Ý kiến cấp trên* và *Dòng thời gian*.

> *[Chỗ đặt ảnh: Hồ sơ báo cáo định kỳ — tệp `anh/luong-bao-cao-dinh-ky.png`; ảnh bổ sung theo mục 8]*
---

## 6. Ứng dụng di động

### 6.1. Người dùng và tài khoản

Ứng dụng di động dành cho **chiến sĩ dân quân tự vệ**. Chiến sĩ dùng **tài khoản đơn vị cấp**: Trợ lý Quân lực của đơn vị cấp tài khoản trên Web (màn *Ứng dụng di động › Tài khoản ứng dụng di động*, `/dqtv/tai-khoan-di-dong`) và báo tên đăng nhập, mật khẩu tạm cho chiến sĩ. Ứng dụng không cho tự đăng ký tài khoản. Đề nghị sửa thông tin hồ sơ chiến sĩ gửi từ ứng dụng được trợ lý xử lý, Chỉ huy trưởng duyệt trên Web (màn *Đề nghị sửa thông tin hồ sơ*, `/dqtv/de-nghi-sua-ho-so`).

### 6.2. Lần đăng nhập đầu tiên

Ứng dụng dẫn người dùng qua các bước theo thứ tự; bước đã làm rồi thì các lần sau không hỏi lại.

| # | Màn | Người dùng làm gì |
|---|---|---|
| 1 | **Đăng nhập** › *Đăng nhập bằng tài khoản đơn vị cấp* | Nhập *Tài khoản*, *Mật khẩu*, bấm **Vào hệ thống**. Quên mật khẩu: bấm *Quên mật khẩu?* |
| 2 | **Đặt mật khẩu mới** (bắt buộc khi đang dùng mật khẩu tạm) | Nhập *Mật khẩu mới*, *Nhập lại mật khẩu mới*, bấm **Lưu mật khẩu mới**. Mật khẩu dài 12–64 ký tự; không bắt buộc chữ hoa, chữ số, ký tự đặc biệt; mật khẩu đã từng bị lộ bị từ chối. |
| 3 | **Thiết lập xác thực hai lớp** (làm một lần) | Cài ứng dụng xác thực (Google Authenticator, Microsoft Authenticator…), bấm *Mở ứng dụng xác thực* hoặc quét mã QR trên màn (không quét được: *Nhập khoá*), nhập **mã 6 số**, bấm **Xác nhận và tiếp tục**. |
| 4 | **Chính sách quyền riêng tư** | Đọc sáu ý giải thích, đánh dấu *Tôi đã đọc và đồng ý…*, bấm **Đồng ý và tiếp tục** (hoặc *Không đồng ý — đăng xuất*). Khi chính sách đổi phiên bản, ứng dụng hỏi đồng ý lại. |
| 5 | **Đặt mã PIN** | Đặt mã PIN 6 số (khác mật khẩu, không dùng dãy dễ đoán như 123456), bấm **Lưu mã PIN**. Mã PIN dùng để xác nhận khi gửi đơn, rút đơn, gửi đề nghị sửa thông tin và để mở khoá ứng dụng. |

Các lần đăng nhập sau: tài khoản, mật khẩu, rồi màn **Xác thực hai lớp** (nhập mã 6 số từ ứng dụng xác thực, mã đổi mỗi 30 giây). Máy đã bật đăng nhập bằng sinh trắc thì dùng nút *Dùng sinh trắc (máy đã đăng ký)*.

**Quên mật khẩu**: màn *Quên mật khẩu* — nhập *Tên đăng nhập*, bấm **Gửi yêu cầu**; Trợ lý Quân lực đặt lại mật khẩu và báo trực tiếp, mật khẩu tạm chỉ dùng được một lần. Mỗi tài khoản gửi tối đa 3 yêu cầu trong 24 giờ. Mất điện thoại hoặc không vào được ứng dụng xác thực: liên hệ Trợ lý Quân lực để đặt lại.

> *[Chỗ đặt ảnh: Đăng nhập — chọn cách đăng nhập — tệp `anh/di-dong-dang-nhap.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Đăng nhập bằng tài khoản đơn vị cấp — tệp `anh/di-dong-dang-nhap-tai-khoan-don-vi.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Đặt mật khẩu mới — tệp `anh/di-dong-dat-mat-khau-moi.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Thiết lập xác thực hai lớp — tệp `anh/di-dong-thiet-lap-xac-thuc-hai-lop.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Xác thực hai lớp — nhập mã 6 số — tệp `anh/di-dong-xac-thuc-hai-lop.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Chính sách quyền riêng tư — tệp `anh/di-dong-dong-y-chinh-sach.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Đặt mã PIN — tệp `anh/di-dong-dat-ma-pin.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Quên mật khẩu — tệp `anh/di-dong-quen-mat-khau.png`; ảnh bổ sung theo mục 8]*
### 6.3. Khoá ứng dụng và phiên đăng nhập

- Ứng dụng tự **khoá** khi không thao tác 15 phút hoặc khi bị đưa ra nền. Màn **Ứng dụng đã khoá**: nhập mã PIN 6 số, hoặc *Mở bằng vân tay / khuôn mặt* (nếu đã bật), hoặc *Quên mã PIN? Đăng nhập lại*.
- Nhập sai PIN nhiều lần phải chờ (từ lần sai thứ 3: 30 giây, rồi 1 phút, 5 phút; từ lần thứ 6: 15 phút); sai 5 lần liên tiếp thì bị đăng xuất.
- Sau 2 giờ kể từ lần đăng nhập đầy đủ, ứng dụng yêu cầu đăng nhập lại.
- Sai mật khẩu 5 lần trong 24 giờ thì tài khoản bị khoá; liên hệ Trợ lý Quân lực.
- Màn *Hồ sơ của tôi* và màn đặt, đổi mật khẩu chặn chụp ảnh màn hình.

> *[Chỗ đặt ảnh: Màn khoá ứng dụng — tệp `anh/di-dong-man-khoa.png`; ảnh bổ sung theo mục 8]*
### 6.4. Thanh điều hướng

Năm mục ở chân màn hình: **Trang chủ** (kèm số tin chưa đọc) · **Điểm danh** · **Phản ánh** · **Hồ sơ** · **Hỏi AI**.

Khi mất mạng, đầu màn hiện dải *"Mất kết nối — đang hiện dữ liệu đã tải. Phản ánh, điểm danh sẽ tự gửi khi có mạng."*; bấm **Xem** mở màn *Việc chờ gửi* (6.10).

### 6.5. Trang chủ, tin và thông báo

- **Đầu trang**: *Dân quân tự vệ*, ngày, *Xin chào, <họ tên>*, đơn vị, số tin chưa đọc.
- **Việc cần làm** (chỉ hiện khi có): *Đang mở điểm danh* (nút *Quét mã điểm danh*), *Lượt quét chờ gửi*, đơn *bị từ chối*, đơn *đã có kết quả*, *N biểu mẫu cần trả lời*, *N phản ánh đang chờ gửi*. Bấm từng dòng để đi tới đúng màn.
- **Lối tắt**: Điểm danh · Gửi đơn · Biểu mẫu · Hồ sơ · Hỏi AI.
- **Tin và thông báo**: một tin nổi bật và hai tin mới nhất, nút **Tất cả** mở danh sách tin (lọc *Tất cả* / *Chưa đọc* / theo loại tin, nút *Đọc hết*; tin đã tải xem được khi mất mạng). Kéo xuống để làm mới.
- **Chi tiết tin**: nội dung tin (cần có mạng), nút **Aa** chọn cỡ chữ (Vừa / Lớn / Rất lớn), nút *Hỏi trợ lý AI* và *Gửi kiến nghị* về nội dung tin.

> *[Chỗ đặt ảnh: Trang chủ — tệp `anh/di-dong-trang-chu.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Danh sách tin và thông báo — tệp `anh/di-dong-tin-tuc.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Chi tiết tin — tệp `anh/di-dong-chi-tiet-tin.png`; ảnh bổ sung theo mục 8]*
### 6.6. Điểm danh bằng mã QR

Gắn với đợt huấn luyện trên Web (luồng 5.4, bước 6): trợ lý tác huấn mở mã QR điểm danh trên màn hình của mình, chiến sĩ có tên trong danh sách triệu tập quét mã bằng ứng dụng.

| # | Màn / thao tác | Mô tả |
|---|---|---|
| 1 | Mục **Điểm danh** | Thẻ đợt đang mở: buổi, ngày, địa điểm, *Đã điểm danh x/y ngày · xác nhận x/y ngày*; nút **Quét mã điểm danh <buổi>**. Dưới là *Các đợt của tôi*. Không có đợt mở: *"Hiện không có buổi điểm danh nào đang mở cho bạn."* |
| 2 | Màn **quét mã** | Hướng camera vào mã trên màn hình của trợ lý tác huấn (mã đổi sau mỗi 30 giây); nút bật/tắt đèn; liên kết *Không quét được? Xem cách xử lý*. |
| 3 | Kết quả | *Đã ghi nhận có mặt* / *Đã ghi nhận, chờ trợ lý xét* / *Đã quét, chờ gửi* (đang mất mạng) / *Lượt quét này đã được ghi từ trước*; kèm trạng thái và ngày công dự kiến; nút **Xong**. |
| 4 | Lỗi | *Không điểm danh được* kèm lý do: mã đã hết hạn, không phải mã điểm danh, không có tên trong danh sách triệu tập, mã không hợp lệ; nút *Quét lại*. Camera chưa được phép: nút *Mở Cài đặt*. |
| 5 | **Chi tiết đợt** (*Xem từng buổi của đợt*) | *Ngày công được tính chế độ* với thanh tiến độ; danh sách từng buổi tập và trạng thái (Chưa điểm danh · Đã quét, chờ gửi · Đã ghi nhận, chờ xác nhận · Gửi muộn, chờ trợ lý xét · Đã xác nhận); kết quả các đợt trước; *Số buổi chưa đúng?* → *Gửi kiến nghị*. |

Khi mất mạng, ứng dụng vẫn kiểm tra mã ngay trên máy và giữ lượt quét trong hàng chờ, tự gửi khi có mạng; giờ có mặt tính theo thời điểm in trong mã. Lượt gửi muộn do trợ lý xét nhận hay không.

> *[Chỗ đặt ảnh: Điểm danh — tệp `anh/di-dong-diem-danh.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Quét mã QR điểm danh — tệp `anh/di-dong-quet-ma-qr.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Quét mã thành công — tệp `anh/di-dong-quet-ma-thanh-cong.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Quét mã không thành công — tệp `anh/di-dong-quet-ma-loi.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Chi tiết đợt — từng buổi — tệp `anh/di-dong-diem-danh-tung-buoi.png`; ảnh bổ sung theo mục 8]*
### 6.7. Phản ánh — gửi và theo dõi đơn

Đơn gửi từ ứng dụng vào màn *Đơn khiếu nại, tố cáo* trên Web của cơ quan có thẩm quyền.

| # | Màn | Mô tả |
|---|---|---|
| 1 | **Đơn của tôi** (mục *Phản ánh*) | Danh sách đơn đã gửi và nháp, lọc *Tất cả / Đang xử lý / Có kết quả / Đã kết thúc*; mỗi dòng: loại, mã đơn, trạng thái, hạn (tính theo ngày làm việc). Nút **Gửi đơn**. |
| 2 | **Chọn loại đơn** | Bốn loại: *Phản ánh*, *Kiến nghị*, *Khiếu nại*, *Tố cáo*, mỗi loại có giải thích và ví dụ; chưa chắc thì *Hỏi trợ lý AI*. |
| 3 | **Điền đơn** (Bước 1/2) | Khiếu nại: người khiếu nại (lấy từ hồ sơ), bên bị khiếu nại, quyết định hoặc việc làm bị khiếu nại, nội dung, yêu cầu, cam kết. Tố cáo: người tố cáo, số điện thoại, ô *Đề nghị giữ bí mật danh tính*, người bị tố cáo, hành vi vi phạm (thời gian, địa điểm, mô tả), cam đoan. Kiến nghị, phản ánh: tiêu đề ngắn (không bắt buộc), nội dung. Nút *Lưu nháp* và **Xem lại đơn**. |
| 4 | **Xem lại đơn** (Bước 2/2) | Toàn bộ nội dung (nút *Sửa*), các mốc hạn giải quyết theo luật; bấm **Xác nhận bằng mã PIN và gửi**. Sau khi gửi không sửa được nội dung. |
| 5 | **Theo dõi đơn** | Trạng thái, hạn, dải mốc *Đã gửi → Đã nhận đơn → Đang giải quyết → Có kết quả*, nơi giải quyết; khi có kết quả: kết quả và tệp quyết định. Các nút: *Bổ sung tài liệu*, *Xem đơn đã gửi*, *Rút đơn*; với khiếu nại đã có kết quả: *Khiếu nại lần hai*; đánh giá việc giải quyết (không bắt buộc). |
| 6 | **Rút đơn** | Chọn nội dung muốn rút, nhập lý do, đọc hệ quả, đánh dấu đã hiểu, bấm **Rút đơn** (hỏi PIN). |
| 7 | **Đơn chưa gửi được** | Đơn bị từ chối tiếp nhận: lý do, hạn giữ bản nháp; *Sửa nội dung* rồi **Gửi lại** (hỏi PIN). |

> *[Chỗ đặt ảnh: Đơn của tôi — tệp `anh/di-dong-don-cua-toi.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Chọn loại đơn — tệp `anh/di-dong-chon-loai-don.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Điền đơn khiếu nại — tệp `anh/di-dong-don-khieu-nai.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Điền đơn tố cáo — tệp `anh/di-dong-don-to-cao.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Xem lại đơn — tệp `anh/di-dong-xem-lai-don.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Theo dõi đơn — tệp `anh/di-dong-theo-doi-don.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Rút đơn — tệp `anh/di-dong-rut-don.png`; ảnh bổ sung theo mục 8]*
### 6.8. Hồ sơ, tài khoản, đề nghị sửa thông tin

- **Hồ sơ của tôi** (chỉ đọc, lấy từ hồ sơ đơn vị): hồ sơ dân quân, lịch tập trung, kết quả huấn luyện (tải giấy chứng nhận), chế độ đã chi và chờ chi, khen thưởng, kỷ luật. Mỗi nhóm có nút **Đề nghị sửa nhóm này**.
- **Đề nghị sửa thông tin**: chọn thông tin cần sửa, xem giá trị đang ghi, nhập *Đề nghị sửa thành*, *Căn cứ, lý do*; bấm **Gửi đề nghị** (hỏi PIN). Theo dõi ở *Đề nghị sửa của tôi* (Đang xử lý / Đã sửa / Không sửa, kèm lý do).
- **Tài khoản** (nút ở góc màn Hồ sơ): *Đổi mật khẩu*, *Đổi mã PIN*, bật/tắt *Đăng nhập bằng sinh trắc* (trên máy này), *Quyền riêng tư*, **Đăng xuất** (dữ liệu đã tải bị xoá khỏi máy).
- **Quyền riêng tư**: phiên bản chính sách đã đồng ý, *Đề nghị sửa thông tin*, các thiết bị đang đăng nhập (*Đăng xuất tất cả thiết bị khác*), *Xoá dữ liệu trên thiết bị*.

> *[Chỗ đặt ảnh: Hồ sơ của tôi — tệp `anh/di-dong-ho-so.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Đề nghị sửa thông tin — tệp `anh/di-dong-de-nghi-sua-thong-tin.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Tài khoản — tệp `anh/di-dong-tai-khoan.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Quyền riêng tư — tệp `anh/di-dong-quyen-rieng-tu.png`; ảnh bổ sung theo mục 8]*
### 6.9. Hỏi AI và biểu mẫu

- **Hỏi AI**: màn đầu là *Lịch sử hỏi đáp* (tìm, xoá từng cuộc hoặc *Xoá tất cả*, nút **+** mở cuộc mới). Mỗi cuộc mới qua màn *Trước khi hỏi* (không nhập số căn cước, mật khẩu, thông tin sức khoẻ; bấm *Đã đọc*). Màn hỏi đáp: dải nhắc *đang trao đổi với trợ lý AI, không phải cán bộ*, *Câu hỏi thường gặp*, ô nhập câu hỏi (tối đa 1.000 ký tự), *Gửi câu hỏi* / *Dừng trả lời*. Câu trả lời kèm trích dẫn văn bản và nhãn còn hiệu lực / hết hiệu lực.
- **Biểu mẫu và khảo sát** (từ lối tắt *Biểu mẫu* ở Trang chủ): *Cần làm* (kèm hạn, nút **Bắt đầu**), *Đã gửi*, *Hết hạn*. Điền xong, ứng dụng báo *"Đã gửi câu trả lời."*

> *[Chỗ đặt ảnh: Hỏi AI — lịch sử — tệp `anh/di-dong-hoi-ai-lich-su.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Hỏi AI — hỏi đáp — tệp `anh/di-dong-hoi-ai.png`; ảnh bổ sung theo mục 8]*
> *[Chỗ đặt ảnh: Biểu mẫu và khảo sát — tệp `anh/di-dong-bieu-mau.png`; ảnh bổ sung theo mục 8]*
### 6.10. Việc chờ gửi (khi mất mạng)

Lượt quét QR và đơn đã bấm gửi khi mất mạng được cất mã hoá trên máy và tự gửi khi có mạng, không tạo bản trùng. Màn **Việc chờ gửi** (từ dải mất mạng, từ kết quả quét, hoặc từ *Việc cần làm*): mỗi việc có số lần đã thử, lần thử tới, tiến trình *Trên máy → Đã gửi lên → Đã tới đơn vị → Có kết quả*; nút **Gửi lại ngay** khi có mạng, nút *Xoá* (lượt quét trở về *Chưa điểm danh*, đơn trở về nháp). Hàng chờ chỉ gửi khi đang đăng nhập; người khác đăng nhập trên cùng máy thì hàng chờ của người trước bị xoá.

> *[Chỗ đặt ảnh: Việc chờ gửi — tệp `anh/di-dong-viec-cho-gui.png`; ảnh bổ sung theo mục 8]*
---

## 7. Danh mục ảnh màn hình

Ảnh lưu ở thư mục `anh/` cạnh tài liệu, đúng tên tệp dưới đây.

| STT | Tệp ảnh | Màn hình |
|---|---|---|
| 1 | `vai-tlql-ranh.png` | Rãnh điều hướng của vai Trợ lý Quân lực |
| 2 | `vai-tlth-ranh.png` | Rãnh điều hướng của vai Trợ lý Tác huấn |
| 3 | `vai-nvqk-ranh.png` | Rãnh điều hướng của vai Nhân viên quân khí kiêm thủ kho |
| 4 | `vai-nvvt-ranh.png` | Rãnh điều hướng của vai Nhân viên văn thư |
| 5 | `vai-nvtc-ranh.png` | Rãnh điều hướng của vai Nhân viên tài chính kiêm hậu cần |
| 6 | `vai-cht-ranh.png` | Rãnh điều hướng của vai Chỉ huy trưởng Ban CHQS xã |
| 7 | `vai-tct-ranh.png` | Rãnh điều hướng của vai Cán bộ tài chính Bộ CHQS tỉnh |
| 8 | `vai-bcht-ranh.png` | Rãnh điều hướng của vai Bộ CHQS cấp tỉnh |
| 9 | `vai-cuc-ranh.png` | Rãnh điều hướng của vai Cục Dân quân tự vệ |
| 10 | `vai-ctv-ranh.png` | Rãnh điều hướng của vai Chính trị viên |
| 11 | `vai-bqp-ranh.png` | Rãnh điều hướng của vai Bộ Quốc phòng/Nhà nước |
| 12 | `vai-ctt-ranh.png` | Rãnh điều hướng của vai Chủ tịch UBND cấp tỉnh |
| 13 | `vai-bdqt-ranh.png` | Rãnh điều hướng của vai Ban Dân quân tự vệ, Bộ CHQS cấp tỉnh |
| 14 | `vai-pdqqk-ranh.png` | Rãnh điều hướng của vai Phòng Dân quân tự vệ, quân khu |
| 15 | `vai-tlqk-ranh.png` | Rãnh điều hướng của vai Tư lệnh quân khu |
| 16 | `vai-pkh-ranh.png` | Rãnh điều hướng của vai Phòng Kế hoạch tổng hợp, Cục Dân quân tự vệ |
| 17 | `vai-chkv-ranh.png` | Rãnh điều hướng của vai Ban Chỉ huy Phòng thủ khu vực |
| 18 | `vai-pctt-ranh.png` | Rãnh điều hướng của vai Phòng Chính trị, Bộ CHQS cấp tỉnh |
| 19 | `vai-csdv-ranh.png` | Rãnh điều hướng của vai Người của cơ sở động viên công nghiệp |
| 20 | `vai-nvcs-ranh.png` | Rãnh điều hướng của vai Nhân viên cơ sở động viên công nghiệp (chỉ xem) |
| 21 | `vai-ttgd-ranh.png` | Rãnh điều hướng của vai Trung tâm giáo dục quốc phòng và an ninh |
| 22 | `vai-cctqk-ranh.png` | Rãnh điều hướng của vai Cục Chính trị, quân khu |
| 23 | `vai-bctc-ranh.png` | Rãnh điều hướng của vai Ban Chính trị, Cục Dân quân tự vệ |
| 24 | `vai-nvvtt-ranh.png` | Rãnh điều hướng của vai Văn thư Bộ CHQS cấp tỉnh |
| 25 | `vai-nvvtqk-ranh.png` | Rãnh điều hướng của vai Văn thư quân khu |
| 26 | `vai-cuyt-ranh.png` | Rãnh điều hướng của vai Chính uỷ Bộ CHQS cấp tỉnh |
| 27 | `vai-cuyqk-ranh.png` | Rãnh điều hướng của vai Chính uỷ quân khu |
| 28 | `vai-cuyc-ranh.png` | Rãnh điều hướng của vai Chính uỷ Cục Dân quân tự vệ |
| 29 | `vai-nvvtc-ranh.png` | Rãnh điều hướng của vai Văn thư Cục Dân quân tự vệ |
| 30 | `vai-nvvtgd-ranh.png` | Rãnh điều hướng của vai Văn thư Trung tâm GDQP&AN |
| 31 | `vai-chtcq-ranh.png` | Rãnh điều hướng của vai Chỉ huy trưởng Ban CHQS cơ quan, tổ chức |
| 32 | `vai-pchtcq-ranh.png` | Rãnh điều hướng của vai Phó chỉ huy trưởng Ban CHQS cơ quan, tổ chức |
| 33 | `vai-ctvcq-ranh.png` | Rãnh điều hướng của vai Chính trị viên Ban CHQS cơ quan, tổ chức |
| 34 | `vai-chtbn-ranh.png` | Rãnh điều hướng của vai Chỉ huy trưởng Ban CHQS bộ, ngành trung ương |
| 35 | `vai-pchtbn-ranh.png` | Rãnh điều hướng của vai Phó chỉ huy trưởng Ban CHQS bộ, ngành trung ương |
| 36 | `vai-qtkt-ranh.png` | Rãnh điều hướng của vai Quản trị kho tri thức AI |
| 37 | `vai-qtht-ranh.png` | Rãnh điều hướng của vai Quản trị hệ thống |
| 38 | `vai-qtai-ranh.png` | Rãnh điều hướng của vai Quản trị AI |
| 39 | `web-dang-nhap.png` | Màn đăng nhập |
| 40 | `web-khung-chung.png` | Khung màn hình chung — đầu trang, rãnh điều hướng, nội dung, thanh trạng thái |
| 41 | `web-tong-quan.png` | Tổng quan lực lượng |
| 42 | `web-viec-cua-toi.png` | Việc của tôi |
| 43 | `web-danh-sach.png` | Màn danh sách (ví dụ Lệnh điều động) |
| 44 | `web-ho-so.png` | Màn hồ sơ — đầu trang, dải mốc, thanh việc, các thẻ nội dung |
| 45 | `web-bieu-mau-moi.png` | Biểu mẫu lập hồ sơ mới (ví dụ Lập lệnh điều động) |
| 46 | `web-hop-thoai-buoc.png` | Hộp thoại một bước (ví dụ Trình ký) |
| 47 | `web-tim-kiem.png` | Ô tìm kiếm ở đầu trang |
| 48 | `web-lich-cong-tac.png` | Lịch công tác |
| 49 | `web-hoi-dap-ai.png` | Khung hỏi đáp AI |
| 50 | `web-quan-tri-ngay-nghi-le.png` | Quản trị hệ thống — Ngày nghỉ lễ |
| 51 | `web-quan-tri-ai.png` | Quản trị AI |
| 52 | `luong-van-ban-den-danh-sach.png` | Danh sách Văn bản đến |
| 53 | `luong-van-ban-den-tiep-nhan.png` | Tiếp nhận, đăng ký văn bản đến |
| 54 | `luong-van-ban-den-phan-phoi.png` | Hồ sơ văn bản đến — Ký duyệt, công bố phân phối |
| 55 | `luong-van-ban-di-tao.png` | Tạo tờ trình ký |
| 56 | `luong-van-ban-di-ky.png` | Hồ sơ văn bản đi chờ ký — Ký số văn bản đi |
| 57 | `luong-van-ban-di-phat-hanh.png` | Vào sổ, cấp số và phát hành |
| 58 | `luong-dieu-dong-lap.png` | Lập lệnh điều động |
| 59 | `luong-dieu-dong-hai-chap-thuan.png` | Hồ sơ lệnh điều động — khối hai chấp thuận |
| 60 | `luong-dieu-dong-thuc-hien.png` | Hồ sơ lệnh điều động đang thực hiện nhiệm vụ |
| 61 | `luong-huan-luyen-danh-sach.png` | Danh sách Kế hoạch huấn luyện |
| 62 | `luong-huan-luyen-ho-so.png` | Hồ sơ đợt huấn luyện — dải mốc và điểm danh |
| 63 | `luong-bao-cao-dinh-ky.png` | Hồ sơ báo cáo định kỳ |
| 64 | `di-dong-dang-nhap.png` | Đăng nhập — chọn cách đăng nhập |
| 65 | `di-dong-dang-nhap-tai-khoan-don-vi.png` | Đăng nhập bằng tài khoản đơn vị cấp |
| 66 | `di-dong-dat-mat-khau-moi.png` | Đặt mật khẩu mới |
| 67 | `di-dong-thiet-lap-xac-thuc-hai-lop.png` | Thiết lập xác thực hai lớp |
| 68 | `di-dong-xac-thuc-hai-lop.png` | Xác thực hai lớp — nhập mã 6 số |
| 69 | `di-dong-dong-y-chinh-sach.png` | Chính sách quyền riêng tư |
| 70 | `di-dong-dat-ma-pin.png` | Đặt mã PIN |
| 71 | `di-dong-quen-mat-khau.png` | Quên mật khẩu |
| 72 | `di-dong-man-khoa.png` | Màn khoá ứng dụng |
| 73 | `di-dong-trang-chu.png` | Trang chủ |
| 74 | `di-dong-tin-tuc.png` | Danh sách tin và thông báo |
| 75 | `di-dong-chi-tiet-tin.png` | Chi tiết tin |
| 76 | `di-dong-diem-danh.png` | Điểm danh |
| 77 | `di-dong-quet-ma-qr.png` | Quét mã QR điểm danh |
| 78 | `di-dong-quet-ma-thanh-cong.png` | Quét mã thành công |
| 79 | `di-dong-quet-ma-loi.png` | Quét mã không thành công |
| 80 | `di-dong-diem-danh-tung-buoi.png` | Chi tiết đợt — từng buổi |
| 81 | `di-dong-don-cua-toi.png` | Đơn của tôi |
| 82 | `di-dong-chon-loai-don.png` | Chọn loại đơn |
| 83 | `di-dong-don-khieu-nai.png` | Điền đơn khiếu nại |
| 84 | `di-dong-don-to-cao.png` | Điền đơn tố cáo |
| 85 | `di-dong-xem-lai-don.png` | Xem lại đơn |
| 86 | `di-dong-theo-doi-don.png` | Theo dõi đơn |
| 87 | `di-dong-rut-don.png` | Rút đơn |
| 88 | `di-dong-ho-so.png` | Hồ sơ của tôi |
| 89 | `di-dong-de-nghi-sua-thong-tin.png` | Đề nghị sửa thông tin |
| 90 | `di-dong-tai-khoan.png` | Tài khoản |
| 91 | `di-dong-quyen-rieng-tu.png` | Quyền riêng tư |
| 92 | `di-dong-hoi-ai-lich-su.png` | Hỏi AI — lịch sử |
| 93 | `di-dong-hoi-ai.png` | Hỏi AI — hỏi đáp |
| 94 | `di-dong-bieu-mau.png` | Biểu mẫu và khảo sát |
| 95 | `di-dong-viec-cho-gui.png` | Việc chờ gửi |

---

## 8. Đối chiếu nội dung tối thiểu theo Phụ lục 01

| Yêu cầu (Phụ lục 01, mục VIII, BG1.23) | Mục trong tài liệu | Tình trạng |
|---|---|---|
| Danh sách chức năng theo từng vai trò | Mục 2, mục 3; tệp kèm `DQTV-MAN-H1-chuc-nang-theo-vai-v1.0.csv` | Đã có |
| Mô tả màn hình và luồng thao tác — Web | Mục 4, mục 5 | Đã có |
| Mô tả màn hình và luồng thao tác — ứng dụng di động | Mục 6 | Đã có |
| Ảnh màn hình kèm mô tả, cho Web và ứng dụng di động | Mục 7 (danh mục 95 ảnh, đã đặt chỗ trong mục 3–6) | Kế hoạch bổ sung: chụp đủ 95 ảnh theo danh mục mục 7 trên bản phát hành bàn giao (Web trên môi trường staging; ứng dụng di động trên thiết bị iOS và Android), chèn vào đúng chỗ đặt sẵn, phát hành bản 1.1 |
| Bên B rà soát, xác nhận bằng văn bản hướng dẫn sử dụng do Bên A lập trong 05 ngày làm việc kể từ khi nhận | — | Thực hiện khi Bên A gửi bản hướng dẫn sử dụng: Bên B đối chiếu từng màn hình, từng bước với phần mềm và gửi văn bản xác nhận trong 05 ngày làm việc |
