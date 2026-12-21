# ĐẶC TẢ YÊU CẦU PHẦN MỀM — PHÂN HỆ DÙNG CHUNG

**Hệ thống Dân quân tự vệ — Hợp đồng số 01/2026/HĐKT/LANCS-DQA**

| | |
|---|---|
| **Mã tài liệu** | DQTV-SRS-DC-v1.0 |
| **Hạng mục bàn giao** | BG1.1 (Phụ lục 01, mục VIII.A) |
| **Phạm vi** | Phân hệ dùng chung của Phần mềm nội bộ — nền tảng cho mọi phân hệ khác (Phụ lục 01 mục II.1.1) |
| **Phiên bản** | 1.0 |
| **Ngày ban hành** | 10/12/2026 |
| **Người lập** | |
| **Người kiểm tra** | |
| **Người phê duyệt** | |

**Lịch sử thay đổi**

| Phiên bản | Ngày | Nội dung thay đổi | Người lập |
|---|---|---|---|
| 1.0 | 10/12/2026 | Bản đầu | |

---

## Mục lục

- 1\. Giới thiệu
    - 1.1\. Mục đích
    - 1.2\. Phạm vi
    - 1.3\. Người đọc
    - 1.4\. Thuật ngữ
    - 1.5\. Quy ước trong tài liệu
    - 1.6\. Tài liệu căn cứ
- 2\. Mô tả chung
    - 2.1\. Bối cảnh
    - 2.2\. Tác nhân
    - 2.3\. Ràng buộc
    - 2.4\. Giả định và phụ thuộc
- 3\. Yêu cầu chức năng
    - 3.1\. Tài khoản, đăng nhập một lần, xác thực hai lớp
    - 3.2\. Phân quyền theo vai trò, theo đơn vị và theo cấp quản lý
    - 3.3\. Cơ cấu tổ chức, đơn vị và cán bộ theo các cấp
    - 3.4\. Danh mục dùng chung
    - 3.5\. Quy trình phê duyệt nhiều cấp, cấu hình bằng tệp
    - 3.6\. Văn bản, tệp đính kèm, thông báo, email, mẫu văn bản, kho văn bản AI, ký số
    - 3.7\. Báo cáo, thống kê tổng hợp; bảng điều khiển cho lãnh đạo
    - 3.8\. Nhật ký hệ thống
    - 3.9\. Cấu hình hệ thống; cổng giao tiếp API
    - 3.10\. Quản lý quy trình và quy tắc nghiệp vụ theo phiên bản
    - 3.11\. Tự động hóa thao tác
- 4\. Danh sách thành phần cấu hình được
    - 4.1\. Loại bước xử lý
    - 4.2\. Phép điều kiện
    - 4.3\. Trường dùng làm điều kiện
    - 4.4\. Loại trường biểu mẫu
    - 4.5\. Cấu hình bằng tệp theo từng dòng của bảng Danh mục chức năng cấu hình
- 5\. Yêu cầu phi chức năng
- 6\. Giao diện với hệ khác
- 7\. Truy vết tới Phụ lục 01
- 8\. Nội dung cần Bên A xác nhận
- Phụ lục A. Danh sách vai theo cấp
- Phụ lục B. Danh mục chi tiết
- Phụ lục C. Loại hồ sơ có mẫu nhập Excel (đề xuất)

---

## 1. Giới thiệu

### 1.1. Mục đích

Tài liệu đặc tả yêu cầu phần mềm của Phân hệ dùng chung thuộc Hạng mục 1 của Hệ thống Dân quân tự vệ (Hệ thống DQTV). Tài liệu dùng để:

- Bên A phê duyệt danh sách chức năng chi tiết theo mục VIII, IX Phụ lục 01;
- làm căn cứ thiết kế (BG1.4 đến BG1.12), kiểm thử (BG1.14 đến BG1.17), hướng dẫn quản trị (BG1.24) và nghiệm thu;
- làm điểm gốc của ma trận truy vết yêu cầu (BG1.18);
- nêu danh sách thành phần cấu hình được (loại bước, phép điều kiện, trường dùng làm điều kiện, loại trường biểu mẫu) mà Phụ lục 01 giao Bên B đề xuất tại BG1.1.

### 1.2. Phạm vi

Phân hệ dùng chung là nền tảng cho Phân hệ 03 mảng công tác, Ứng dụng di động, nền tảng dữ liệu và hệ thống AI. Phạm vi gồm 11 nhóm chức năng của mục II.1.1 Phụ lục 01:

1. Tài khoản, đăng nhập một lần, xác thực hai lớp.
2. Phân quyền theo vai trò, đơn vị, cấp quản lý.
3. Cơ cấu tổ chức, đơn vị, cán bộ.
4. Danh mục dùng chung.
5. Quy trình phê duyệt nhiều cấp cấu hình bằng tệp.
6. Văn bản, tệp đính kèm, thông báo, email, mẫu văn bản, kho văn bản AI, ký số (ĐK).
7. Báo cáo, thống kê, bảng điều khiển.
8. Nhật ký hệ thống.
9. Cấu hình hệ thống, cổng giao tiếp API.
10. Quy trình, quy tắc nghiệp vụ theo phiên bản.
11. Tự động hóa thao tác: nhập liệu, quy trình, báo cáo.

Ngoài phạm vi tài liệu này:

- nghiệp vụ riêng của 03 mảng công tác (BG1.2: DQTV-SRS-MCT1, MCT2, MCT3);
- chức năng trên ứng dụng di động (BG1.3: DQTV-SRS-MOB);
- chức năng AI và giao diện quản trị AI (BG2.6: DQTV-SRS-AI; BG3.15). Tài liệu này chỉ nêu phần Phân hệ dùng chung cung cấp cho AI: kho văn bản, bộ lập lịch, đăng nhập và phân quyền dùng chung;
- nền tảng dữ liệu (BG2.3: DQTV-SRS-DP).

### 1.3. Người đọc

Cán bộ thẩm định của Bên A; quản trị viên của Bên A; nhóm thiết kế, phát triển, kiểm thử của Bên B; đơn vị vận hành.

### 1.4. Thuật ngữ

| Thuật ngữ | Giải thích |
|---|---|
| Phần mềm nội bộ | Phân hệ dùng chung và Phân hệ 03 mảng công tác, dùng trên Web trong mạng nội bộ |
| Đăng nhập một lần (SSO) | Đăng nhập một lần, dùng được mọi phân hệ của hệ thống mà không phải đăng nhập lại |
| Xác thực hai lớp | Đăng nhập cần hai yếu tố: điều người dùng biết (mật khẩu) và vật người dùng có (mã dùng một lần TOTP hoặc chứng thư số) |
| Vai | Tập chức năng, bước xử lý mà một chức trách được làm, có mã dạng `AC-…` |
| Phạm vi | Cấp và đơn vị của tài khoản; quyết định dữ liệu tài khoản được thấy |
| Hồ sơ | Một bản ghi nghiệp vụ đi qua quy trình (kế hoạch, đơn, quyết định…) |
| Chặng | Trạng thái của hồ sơ trong quy trình (ví dụ Dự thảo, Chờ duyệt, Đã ban hành) |
| Bước | Thao tác chuyển hồ sơ từ chặng này sang chặng khác hoặc ghi thêm dữ liệu vào hồ sơ |
| Tệp cấu hình | Tệp văn bản đọc và sửa được, khai báo cấu hình quy trình, quy tắc, tham số, danh mục, lịch |
| Phiên bản cấu hình | Một lần áp dụng tệp cấu hình; có số thứ tự, người áp dụng, thời điểm, nội dung |
| Văn bản căn cứ | Văn bản quy phạm pháp luật hoặc văn bản chỉ đạo mà một phiên bản quy trình, quy tắc dựa vào |
| Bảng đối chiếu mã | Bảng mã cũ – mã mới khi sáp nhập, chia tách, đổi tên đơn vị hoặc mục danh mục |
| Cổng giao tiếp API (API gateway) | Điểm vào duy nhất cho các hệ khác gọi Phần mềm nội bộ; xác thực, phân quyền, giới hạn tần suất, ghi nhật ký |
| Kho văn bản AI | Kho văn bản hệ thống AI dùng để trả lời; gồm văn bản quy phạm pháp luật và văn bản ban hành trên Hệ thống DQTV |
| Khóa kỳ | Chốt số liệu báo cáo của một kỳ; số liệu kỳ đã khóa không đổi khi dữ liệu gốc đổi |

### 1.5. Quy ước trong tài liệu

- **Mã yêu cầu** có dạng `YC-DC-nnn`. Mỗi mã là một yêu cầu kiểm thử được. Ma trận truy vết (BG1.18) và bộ ca kiểm thử (BG1.14) trỏ tới mã này. Danh sách mã có ở tệp XLSX đi kèm.
- **Mã ca sử dụng** có dạng `UC-DC-nn`. Mỗi ca sử dụng nêu tác nhân, tiền điều kiện, luồng chính, luồng phụ và tiêu chí chấp nhận. Tiêu chí chấp nhận có mã `UC-DC-nn-TCmm`.
- Cột **Căn cứ** chỉ điểm của Phụ lục 01 mà yêu cầu chi tiết hóa. Ví dụ "II.1.1 đ5" là mục II.1.1, gạch đầu dòng thứ 5; "I-CH" là đoạn "Danh mục chức năng cấu hình" và các đoạn đi kèm tại mục I; "IV" là bảng yêu cầu phi chức năng.
- **(ĐK)**: yêu cầu có điều kiện theo Phụ lục 01. Yêu cầu bắt buộc khi điều kiện nêu tại đó xảy ra.
- "Phải" là bắt buộc. Mọi yêu cầu trong tài liệu là bắt buộc, trừ yêu cầu ghi (ĐK).
- Tài liệu chi tiết hóa, không thu hẹp yêu cầu của Phụ lục 01. Khi có khác biệt, Phụ lục 01 được áp dụng. Chỗ có đề xuất thay đổi theo sổ BG0.7 được ghi "xem đề xuất thay đổi"; khi chưa được Bên A chấp thuận bằng văn bản, yêu cầu theo câu chữ Phụ lục 01.

### 1.6. Tài liệu căn cứ

| Tài liệu | Nội dung dùng |
|---|---|
| Phụ lục 01 kèm Hợp đồng số 01/2026/HĐKT/LANCS-DQA | Mục I (Thay đổi thực hiện bằng cấu hình; Danh mục chức năng cấu hình; Giới hạn của chức năng cấu hình; Cấu hình bằng tệp), II.1.1, III.2.2, III.2.3, IV, VI, VIII (BG1.1) |
| Tài liệu phân tích nghiệp vụ do Bên A bàn giao | Chức năng, danh mục, quy tắc, biểu mẫu, mẫu báo cáo |
| Luật An ninh mạng số 116/2025/QH15; Nghị định số 331/2026/NĐ-CP; TCVN 14423:2026 | Yêu cầu bảo mật thuộc phạm vi phần mềm |
| Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15; Nghị định số 356/2025/NĐ-CP | Dữ liệu cá nhân, nhật ký xem dữ liệu nhạy cảm |
| Nghị định số 30/2020/NĐ-CP | Thể thức, số và ký hiệu văn bản |
| Nghị định số 278/2025/NĐ-CP | Kết nối, chia sẻ dữ liệu |
| OWASP ASVS 5.0.0 Mức 2; OWASP API Security Top 10 2023 | Phương pháp kiểm tra bảo mật Web và API |
| DQTV-SRS-MOB-v1.0 (BG1.3) | Phần ứng dụng di động dùng tài khoản, danh mục, biểu mẫu của Phân hệ dùng chung |
| DQTV-CR-CHUNG-v1.0 (BG0.7) | Đề xuất thay đổi CR-04 về chủ đề AI, CR-05 về kho văn bản AI, CR-07 về nơi quản lý nội dung ứng dụng di động |

## 2. Mô tả chung

### 2.1. Bối cảnh

Hệ thống DQTV phục vụ các cấp: Cục Dân quân tự vệ (Bộ Quốc phòng), quân khu và Bộ Tư lệnh Thủ đô, Bộ CHQS cấp tỉnh, Ban CHQS cấp xã, Ban CHQS cơ quan, tổ chức, Ban CHQS bộ, ngành trung ương, cơ sở động viên công nghiệp, trung tâm GDQP&AN. Mọi phân hệ nghiệp vụ dùng chung một nền: một nơi giữ tài khoản, một cây đơn vị, một bộ danh mục, một bộ chạy quy trình, một nhật ký.

Phần mềm nội bộ chạy trong mạng nội bộ. Ứng dụng di động chạy ở vùng Internet. Hai vùng trao đổi qua cổng kết nối thiết kế theo TCVN 14423:2026. Mô hình triển khai (tập trung hay có thành phần đặt tại đơn vị), cách đồng bộ và hoạt động khi đơn vị mất kết nối với trung tâm được trình bày tại BG1.4, BG1.10.

### 2.2. Tác nhân

| Tác nhân | Mô tả |
|---|---|
| Cán bộ nghiệp vụ | Người dùng các phân hệ nghiệp vụ theo vai và phạm vi (ví dụ Trợ lý Quân lực, Chỉ huy trưởng Ban CHQS cấp xã, Ban DQTV Bộ CHQS tỉnh, Phòng DQTV quân khu, Phòng Kế hoạch tổng hợp Cục) |
| Lãnh đạo, chỉ huy | Người duyệt, ký, xem bảng điều khiển của cấp mình (Chỉ huy trưởng, Thủ trưởng Bộ CHQS tỉnh, Tư lệnh quân khu, Thủ trưởng Cục) |
| Văn thư | Vào sổ văn bản đến, cấp số, phát hành văn bản đi của cấp mình |
| Quản trị hệ thống | Vai `AC-QTHT`: cấu hình hệ thống, quy trình, quy tắc, lịch, ngày nghỉ lễ, danh mục do trung ương quản lý; không làm nghiệp vụ |
| Quản trị tài khoản | Cán bộ được giao tạo, khóa tài khoản, gán vai, phạm vi trong phạm vi đơn vị mình |
| Quản trị danh mục cấp dưới | Cán bộ được giao bổ sung mục danh mục trong phạm vi cấp mình |
| Người kiểm tra | Cán bộ được giao xem, trích xuất nhật ký hệ thống |
| Quản trị viên kỹ thuật | Cán bộ kỹ thuật Bên A: cài đặt, sao lưu, áp dụng tệp cấu hình bằng lệnh |
| Hệ thống khác | Ứng dụng di động, nền tảng dữ liệu, hệ thống AI, VNeID (ĐK), CSDL quốc gia về dân cư (ĐK), nền tảng chia sẻ dữ liệu theo Nghị định 278/2025/NĐ-CP, máy chủ thư điện tử, dịch vụ chữ ký số (ĐK) |
| Bộ lập lịch | Thành phần của hệ thống tự chạy việc theo thời gian: nhắc hạn, chuyển cấp, tạo báo cáo định kỳ, khóa kỳ, chuyển trạng thái tự động |

Danh sách vai đầy đủ, theo cấp, kèm chức trách: Phụ lục A.

### 2.3. Ràng buộc

- Ngôn ngữ giao diện, thông báo lỗi, tài liệu: tiếng Việt.
- Trình duyệt: Chrome, Edge hai phiên bản chính gần nhất; Safari, Firefox phiên bản chính mới nhất tại ngày ký Hợp đồng.
- Dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định.
- Mọi chức năng tại bảng Danh mục chức năng cấu hình dòng 1, 2, 3, 5 thực hiện được bằng tệp cấu hình, không sửa mã nguồn, không dựng lại, không phát hành lại phần mềm.
- Quyền thay đổi cấu hình tách khỏi các vai nghiệp vụ.

### 2.4. Giả định và phụ thuộc

| Nội dung | Bên cung cấp | Ảnh hưởng |
|---|---|---|
| Danh sách đơn vị, tài khoản, vai ban đầu | Bên A | Khởi tạo hệ thống |
| Bảng mã của cơ quan nhà nước có thẩm quyền (đơn vị hành chính, dân tộc, tôn giáo…) | Bên A, cơ quan ban hành | Danh mục dùng đúng bảng mã |
| Máy chủ thư điện tử (SMTP) và địa chỉ gửi | Bên A | Thông báo qua email |
| Dịch vụ chữ ký số | Bên A | YC-DC-059 (ĐK), hoàn thành trong 20 ngày làm việc kể từ ngày bàn giao dịch vụ |
| Kết nối VNeID, CSDL quốc gia về dân cư | Bên A (mục III.2.3) | YC-DC-012, YC-DC-098 (ĐK) |
| Hạ tầng chứng thư số dùng cho đăng nhập (nếu Bên A chọn) | Bên A | YC-DC-003 |
| GitLab của Bên A | Bên A | Lưu và quản lý phiên bản tệp cấu hình |

## 3. Yêu cầu chức năng

### 3.1. Tài khoản, đăng nhập một lần, xác thực hai lớp

Căn cứ: II.1.1 đ1; III.2.3 (dùng chung đăng nhập và phân quyền giữa Hạng mục 1 và Hạng mục 2); IV; VI điểm b (xác thực, mật khẩu, quản lý tài khoản và phiên làm việc).

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-001 | Hệ thống có một dịch vụ xác thực dùng chung giữ tài khoản, vai và phạm vi của mọi người dùng Web. Mọi phân hệ của Phần mềm nội bộ, giao diện quản trị AI và nền tảng dữ liệu xác thực qua dịch vụ này theo chuẩn OpenID Connect. | II.1.1 đ1; III.2.3 |
| YC-DC-002 | Đăng nhập một lần: người dùng đã đăng nhập vào một phân hệ thì mở phân hệ khác không phải đăng nhập lại. Đăng xuất ở một phân hệ kết thúc phiên ở mọi phân hệ. | II.1.1 đ1 |
| YC-DC-003 | Xác thực hai lớp bắt buộc cho mọi tài khoản Web: mật khẩu và mã dùng một lần theo thời gian (TOTP). Hệ thống cho phép thay yếu tố thứ hai bằng chứng thư số trên thiết bị lưu khóa (USB token) khi Bên A cung cấp hạ tầng chứng thư số. | II.1.1 đ1 |
| YC-DC-004 | Người dùng thiết lập TOTP ở lần đăng nhập đầu; quản trị tài khoản đặt lại được yếu tố thứ hai khi người dùng mất thiết bị; mỗi lần đặt lại được ghi nhật ký. | II.1.1 đ1 |
| YC-DC-005 | Vòng đời tài khoản: tạo, sửa thông tin, khóa tạm, mở khóa, đặt lại mật khẩu, buộc đăng xuất, ngừng sử dụng. Tài khoản đã có thao tác không bị xóa, chỉ ngừng sử dụng, để giữ nhật ký. | II.1.1 đ1 |
| YC-DC-006 | Mỗi tài khoản gắn với một cán bộ trong hồ sơ cán bộ và một đơn vị. Tài khoản thiếu vai hoặc thiếu phạm vi bắt buộc không đăng nhập được; hệ thống báo rõ thiếu gì. | II.1.1 đ1, đ3 |
| YC-DC-007 | Quản lý tài khoản trên giao diện Web của hệ thống theo phân cấp: quản trị tài khoản cấp nào tạo, khóa tài khoản của đơn vị cấp đó và cấp dưới trực thuộc. Danh sách tài khoản lọc được theo đơn vị, vai, trạng thái; xuất Excel. | II.1.1 đ1, đ2 |
| YC-DC-008 | Chính sách mật khẩu theo OWASP ASVS 5.0 Mức 2: tối thiểu 12 ký tự; cho phép tới 64 ký tự trở lên; chặn mật khẩu phổ biến, đã lộ, chứa tên đăng nhập; không dùng lại 5 mật khẩu gần nhất; mật khẩu ban đầu phải đổi ở lần đăng nhập đầu. | IV; VI |
| YC-DC-009 | Chống dò mật khẩu: khóa tạm 15 phút sau 5 lần sai liên tiếp (tham số cấu hình được, 3–10 lần, 5–60 phút); thông báo lỗi đăng nhập không cho biết tên đăng nhập có tồn tại hay không. | IV; VI |
| YC-DC-010 | Phiên làm việc: thẻ truy cập tối đa 30 phút; kết thúc phiên khi không thao tác 60 phút; thời gian phiên tối đa 10 giờ. Các mốc là tham số cấu hình. Khóa tài khoản hoặc đổi vai kết thúc phiên đang mở của tài khoản đó. | IV; VI |
| YC-DC-011 | Thẻ đăng nhập không lưu ở trình duyệt; trình duyệt chỉ giữ cookie phiên có ký, cờ HttpOnly, Secure, SameSite. | VI |
| YC-DC-012 | (ĐK) Đăng nhập, liên kết tài khoản qua VNeID khi kết nối tại mục III.2.3 sẵn sàng; dịch vụ xác thực dùng chung là nơi liên kết, các phân hệ không đổi. | II.1.1 đ1; III.2.3 |
| YC-DC-013 | Ghi nhật ký đăng nhập thành công, thất bại, đăng xuất, đổi mật khẩu, đổi yếu tố thứ hai, khóa, mở khóa, đổi vai, đổi phạm vi. | II.1.1 đ1, đ8 |

#### UC-DC-01. Đăng nhập một lần có xác thực hai lớp

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ nghiệp vụ |
| Mục đích | Vào được mọi phân hệ bằng một lần đăng nhập an toàn. |
| Tiền điều kiện | Tài khoản đang hoạt động, có vai và phạm vi. |
| Kết quả | Người dùng có phiên; màn làm việc hiện đúng chức năng của vai. |
| Yêu cầu đáp ứng | YC-DC-001, YC-DC-002, YC-DC-003, YC-DC-008, YC-DC-009, YC-DC-010, YC-DC-011, YC-DC-013 |

**Luồng chính**

1. Người dùng mở địa chỉ Phần mềm nội bộ; hệ thống chuyển tới trang đăng nhập dùng chung.
2. Người dùng nhập tên đăng nhập, mật khẩu.
3. Hệ thống yêu cầu mã TOTP (hoặc chứng thư số); người dùng nhập.
4. Hệ thống tạo phiên, đọc vai và phạm vi, mở màn làm việc của vai.
5. Người dùng mở phân hệ khác (ví dụ giao diện quản trị AI nếu có vai); hệ thống không hỏi đăng nhập lại.

**Luồng phụ**

- Lần đầu đăng nhập: buộc đổi mật khẩu ban đầu và thiết lập TOTP.
- Sai mật khẩu hoặc mã TOTP: báo lỗi chung; sai 5 lần liên tiếp thì khóa tạm 15 phút.
- Không thao tác 60 phút: phiên kết thúc, quay về trang đăng nhập; dữ liệu đang nhập dở trên biểu mẫu được cảnh báo trước khi mất.
- Tài khoản thiếu vai hoặc phạm vi: từ chối, báo thiếu gì.

**Tiêu chí chấp nhận**

- UC-DC-01-TC01. Không có cách vào màn nghiệp vụ nào khi chưa qua đủ hai yếu tố.
- UC-DC-01-TC02. Đăng xuất ở một phân hệ thì mở phân hệ còn lại bị đưa về trang đăng nhập.
- UC-DC-01-TC03. Sau 5 lần sai mật khẩu, lần thứ 6 dù đúng vẫn bị từ chối trong 15 phút.
- UC-DC-01-TC04. Thông báo lỗi giống nhau khi sai tên đăng nhập và khi sai mật khẩu.
- UC-DC-01-TC05. Mỗi lần đăng nhập thành công, thất bại có dòng nhật ký.

#### UC-DC-02. Quản lý tài khoản

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị tài khoản |
| Mục đích | Tạo và giữ tài khoản đúng người, đúng đơn vị. |
| Tiền điều kiện | Người thực hiện có quyền quản trị tài khoản của đơn vị; cán bộ đã có hồ sơ. |
| Kết quả | Tài khoản ở trạng thái đúng, có nhật ký. |
| Yêu cầu đáp ứng | YC-DC-005, YC-DC-006, YC-DC-007, YC-DC-004, YC-DC-013 |

**Luồng chính**

1. Quản trị tài khoản mở danh sách tài khoản của đơn vị mình.
2. Chọn Tạo tài khoản; chọn cán bộ trong hồ sơ cán bộ; hệ thống điền sẵn họ tên, đơn vị.
3. Chọn vai và phạm vi (UC-DC-03).
4. Hệ thống tạo tài khoản, mật khẩu ban đầu dùng một lần; ghi nhật ký.
5. Quản trị tài khoản giao thông tin đăng nhập cho cán bộ.

**Luồng phụ**

- Khóa tạm: mọi phiên của tài khoản kết thúc ngay.
- Đặt lại mật khẩu hoặc yếu tố thứ hai: người dùng phải thiết lập lại ở lần đăng nhập sau.
- Cán bộ chuyển đơn vị: đổi phạm vi; lịch sử thao tác cũ giữ nguyên đơn vị cũ.
- Ngừng sử dụng tài khoản đã có thao tác: tài khoản không đăng nhập được, không bị xóa.

**Tiêu chí chấp nhận**

- UC-DC-02-TC01. Quản trị tài khoản xã A không thấy tài khoản của xã B.
- UC-DC-02-TC02. Tài khoản đã có thao tác không có nút Xóa.
- UC-DC-02-TC03. Khóa tài khoản đang đăng nhập thì lời gọi kế tiếp của tài khoản đó bị từ chối.

### 3.2. Phân quyền theo vai trò, theo đơn vị và theo cấp quản lý

Căn cứ: II.1.1 đ2; I (Thay đổi thực hiện bằng cấu hình — phân quyền; điểm (c) tách quyền cấu hình); VI điểm b (phân quyền dữ liệu).

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-014 | Phân quyền theo vai: mỗi vai có danh sách màn, bước xử lý được làm. Nút của bước chỉ hiện với vai được làm bước đó ở chặng đó; máy chủ kiểm tra lại ở mọi lời gọi. | II.1.1 đ2 |
| YC-DC-015 | Phân quyền theo đơn vị: tài khoản chỉ thấy và thao tác dữ liệu của đơn vị mình và đơn vị cấp dưới theo phạm vi. Lọc dữ liệu thực hiện ở tầng cơ sở dữ liệu theo dòng; không có phạm vi thì không thấy dòng nào. | II.1.1 đ2; VI |
| YC-DC-016 | Phân quyền theo cấp quản lý: cấp xã, cấp tỉnh, quân khu, trung ương, Ban CHQS cơ quan tổ chức, Ban CHQS bộ ngành, cơ sở động viên công nghiệp, trung tâm GDQP&AN. Cấp trên xem dữ liệu của cấp dưới thuộc quyền; thao tác trên hồ sơ của cấp dưới chỉ khi quy trình quy định. | II.1.1 đ2 |
| YC-DC-017 | Tách nhiệm vụ: người lập và người duyệt, ký cùng một hồ sơ là hai tài khoản khác nhau; hệ thống chặn một người tự duyệt việc mình trình. | II.1.1 đ2; VI |
| YC-DC-018 | Vai quản trị (Quản trị hệ thống, Quản trị AI) tách khỏi vai nghiệp vụ: đăng nhập vào giao diện riêng, không xem, không làm nghiệp vụ; tài khoản nghiệp vụ không gọi được chức năng quản trị. Chặn ở máy chủ. | I (c); II.1.1 đ2 |
| YC-DC-019 | Quyền xem dữ liệu nhạy cảm (văn bản mật, dữ liệu cá nhân nhạy cảm) cấp riêng theo người hoặc vai; hồ sơ mật chỉ người được chỉ định xem được nội dung. | II.1.1 đ2, đ8 |
| YC-DC-020 | Ma trận phân quyền (vai – màn – bước – phạm vi) là cấu hình: Bên A sửa được bằng tệp cấu hình và giao diện quản trị mà không sửa mã nguồn; mỗi lần sửa có phiên bản và nhật ký. | I; II.1.1 đ2 |
| YC-DC-021 | Bị từ chối truy cập: hệ thống trả mã lỗi ổn định và thông báo tiếng Việt, ghi sự kiện an ninh. | VI |
| YC-DC-022 | Người dùng xem được vai, phạm vi và chức năng của mình trên màn Tài khoản của tôi. | II.1.1 đ2 |

#### UC-DC-03. Gán vai và phạm vi cho tài khoản

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị tài khoản |
| Mục đích | Mỗi người chỉ thấy, chỉ làm đúng việc của chức trách và đơn vị mình. |
| Tiền điều kiện | Tài khoản đã tạo; vai cần gán thuộc cấp của đơn vị. |
| Kết quả | Tài khoản có vai, phạm vi; hiệu lực từ lần đăng nhập hoặc làm mới thẻ kế tiếp. |
| Yêu cầu đáp ứng | YC-DC-014, YC-DC-015, YC-DC-016, YC-DC-017, YC-DC-020, YC-DC-013 |

**Luồng chính**

1. Quản trị tài khoản mở tài khoản, chọn Gán vai.
2. Hệ thống chỉ liệt kê vai thuộc cấp của đơn vị tài khoản.
3. Chọn vai; hệ thống điền phạm vi theo đơn vị của tài khoản.
4. Lưu; hệ thống ghi nhật ký, kết thúc phiên đang mở của tài khoản.

**Luồng phụ**

- Gán vai không thuộc cấp của đơn vị: từ chối.
- Gán cùng lúc vai lập và vai duyệt của cùng một quy trình cho một người: cảnh báo; hệ thống vẫn chặn tự duyệt ở từng hồ sơ.

**Tiêu chí chấp nhận**

- UC-DC-03-TC01. Tài khoản xã A với vai Trợ lý Quân lực mở danh sách hồ sơ chiến sĩ chỉ thấy chiến sĩ của xã A, kể cả khi gọi thẳng API.
- UC-DC-03-TC02. Tài khoản tỉnh thấy dữ liệu các xã thuộc tỉnh, không thấy tỉnh khác.
- UC-DC-03-TC03. Tài khoản Quản trị hệ thống gọi API nghiệp vụ bị từ chối.
- UC-DC-03-TC04. Người trình một hồ sơ không thấy nút Duyệt trên chính hồ sơ đó.

### 3.3. Cơ cấu tổ chức, đơn vị và cán bộ theo các cấp

Căn cứ: II.1.1 đ3, đ4 (sáp nhập, chia tách, đổi tên đơn vị).

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-023 | Hệ thống quản lý cây đơn vị: Cục Dân quân tự vệ; quân khu và Bộ Tư lệnh Thủ đô; Bộ CHQS cấp tỉnh; Ban CHQS cấp xã; Ban CHQS cơ quan, tổ chức; Ban CHQS bộ, ngành trung ương; cơ sở động viên công nghiệp; trung tâm GDQP&AN; đơn vị DQTV theo cấp tổ chức (tiểu đoàn, đại đội, trung đội, tiểu đội, khẩu đội…). | II.1.1 đ3 |
| YC-DC-024 | Mỗi đơn vị có: mã (không đổi), tên, loại, cấp, đơn vị cấp trên, địa bàn hành chính, trạng thái, ngày hiệu lực từ – đến, đơn vị kế thừa (khi sáp nhập, giải thể), lịch sử thay đổi. | II.1.1 đ3, đ4 |
| YC-DC-025 | Xem cây đơn vị, tìm đơn vị theo mã, tên; xem đơn vị cấp trên, cấp dưới; xem tổ chức tại một ngày trong quá khứ. | II.1.1 đ3 |
| YC-DC-026 | Sáp nhập, chia tách, đổi tên, giải thể đơn vị qua quy trình có duyệt. Hệ thống lập bảng đối chiếu mã cũ – mã mới; đơn vị cũ ngừng hiệu lực, không bị xóa; hồ sơ đang mở chuyển sang đơn vị mới theo bảng đối chiếu; số liệu, báo cáo các kỳ trước giữ theo đơn vị cũ. | II.1.1 đ3, đ4 |
| YC-DC-027 | Hồ sơ cán bộ: họ tên, số định danh cá nhân, cấp bậc, chức vụ, đơn vị, ngày nhận chức, quá trình công tác. Chuyển đơn vị, đổi chức vụ ghi thành quá trình, không ghi đè. | II.1.1 đ3 |
| YC-DC-028 | Hệ thống xác định người giữ chức trách của đơn vị tại một thời điểm (ví dụ Chỉ huy trưởng Ban CHQS xã) để quy trình chọn người xử lý, người ký theo đơn vị và vai. | II.1.1 đ3, đ5, đ11 |
| YC-DC-029 | Thêm, sửa đơn vị và cán bộ do cấp có thẩm quyền làm theo phân quyền; mọi thay đổi ghi nhật ký kèm văn bản căn cứ (quyết định thành lập, giải thể, bổ nhiệm). | II.1.1 đ3, đ8 |

#### UC-DC-04. Quản lý cây đơn vị và cán bộ

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ được giao quản lý tổ chức; lãnh đạo duyệt |
| Mục đích | Giữ cây đơn vị và cán bộ đúng thực tế để phân quyền và quy trình chạy đúng. |
| Tiền điều kiện | Người thực hiện có quyền quản lý tổ chức của cấp mình. |
| Kết quả | Đơn vị, cán bộ được cập nhật; có lịch sử. |
| Yêu cầu đáp ứng | YC-DC-023, YC-DC-024, YC-DC-025, YC-DC-027, YC-DC-028, YC-DC-029 |

**Luồng chính**

1. Cán bộ mở cây đơn vị của cấp mình.
2. Chọn đơn vị cha, bấm Thêm đơn vị trực thuộc; nhập tên, loại, địa bàn, ngày hiệu lực, văn bản căn cứ.
3. Trình lãnh đạo duyệt; khi duyệt, đơn vị có hiệu lực từ ngày ghi.
4. Cán bộ cập nhật hồ sơ cán bộ, chức vụ của đơn vị.

**Luồng phụ**

- Đổi chức vụ cán bộ: hệ thống đóng quá trình cũ, mở quá trình mới.
- Xem tổ chức tại ngày trong quá khứ: hiện cây đơn vị và người giữ chức trách tại ngày đó.

**Tiêu chí chấp nhận**

- UC-DC-04-TC01. Đơn vị mới hiện trong cây và trong ô chọn đơn vị của các phân hệ sau khi được duyệt.
- UC-DC-04-TC02. Sau khi đổi Chỉ huy trưởng, hồ sơ trình ký mới đi tới người mới.
- UC-DC-04-TC03. Mã đơn vị không sửa được sau khi tạo.

#### UC-DC-05. Sáp nhập, chia tách, đổi tên đơn vị

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ được giao quản lý tổ chức; lãnh đạo duyệt |
| Mục đích | Thay đổi tổ chức mà không làm sai số liệu cũ. |
| Tiền điều kiện | Có văn bản quyết định sáp nhập, chia tách, đổi tên. |
| Kết quả | Đơn vị mới có hiệu lực; dữ liệu đã chuyển theo bảng đối chiếu; báo cáo kỳ trước không đổi. |
| Yêu cầu đáp ứng | YC-DC-026, YC-DC-024, YC-DC-029, YC-DC-032 |

**Luồng chính**

1. Cán bộ tạo đợt thay đổi tổ chức: loại (sáp nhập, chia tách, đổi tên, giải thể), ngày hiệu lực, văn bản căn cứ.
2. Cán bộ lập bảng đối chiếu mã cũ – mã mới (sáp nhập: nhiều cũ về một mới; chia tách: một cũ về nhiều mới kèm quy tắc chia dữ liệu theo địa bàn).
3. Hệ thống kiểm tra bảng: mọi đơn vị cũ có đích, không trùng, không vòng; báo số hồ sơ, tài khoản sẽ chuyển.
4. Lãnh đạo duyệt.
5. Đến ngày hiệu lực, hệ thống tạo đơn vị mới, ngừng hiệu lực đơn vị cũ, chuyển hồ sơ đang mở và tài khoản theo bảng, ghi nhật ký từng hồ sơ chuyển.

**Luồng phụ**

- Bảng đối chiếu thiếu đích cho một đơn vị: không cho trình.
- Chia tách mà một hồ sơ không xác định được đơn vị đích theo quy tắc: hệ thống đưa vào danh sách chờ cán bộ chọn tay.

**Tiêu chí chấp nhận**

- UC-DC-05-TC01. Sau sáp nhập xã A và xã B thành xã C, báo cáo của kỳ trước ngày hiệu lực vẫn hiện số liệu riêng của A và B.
- UC-DC-05-TC02. Hồ sơ đang mở của A và B thuộc C sau ngày hiệu lực.
- UC-DC-05-TC03. Đơn vị A, B vẫn tra cứu được, trạng thái ngừng hiệu lực, có đơn vị kế thừa C.

### 3.4. Danh mục dùng chung

Căn cứ: II.1.1 đ4 (a) quy tắc, (b) danh mục tối thiểu; I (Thay đổi thực hiện bằng cấu hình — danh mục).

Danh mục tối thiểu theo Phụ lục 01. Danh sách chi tiết từng danh mục (mã, tên, cấp ban hành, nguồn bảng mã, cấp được bổ sung) ở Phụ lục B.

| Nhóm | Danh mục |
|---|---|
| Hành chính và tổ chức | Đơn vị hành chính kèm lịch sử sáp nhập, chia tách; cơ quan quân sự các cấp; cơ quan, tổ chức có tự vệ; đơn vị DQTV theo cấp tổ chức; cấp quản lý |
| Con người | Chức vụ DQTV; cấp bậc, chức vụ cán bộ quân sự; thành phần DQTV; trình độ học vấn, chuyên môn; dân tộc; tôn giáo; tình trạng hồ sơ |
| Vòng đời DQTV | Hình thức tuyển chọn; lý do tạm hoãn, miễn; lý do thôi, ra khỏi DQTV; trạng thái nghĩa vụ |
| Huấn luyện và hoạt động | Chương trình, nội dung huấn luyện; hình thức hoạt động, nhiệm vụ; loại diễn tập; kết quả, xếp loại |
| Chế độ và thi đua | Chế độ chính sách, phụ cấp; hình thức khen thưởng; hình thức kỷ luật |
| Trang bị | Loại trang bị; tình trạng; hình thức cấp phát, thu hồi |
| Giáo dục quốc phòng và an ninh | Đối tượng bồi dưỡng; loại khóa học; cơ sở giáo dục; loại chứng chỉ |
| Văn bản và báo cáo | Loại văn bản; cơ quan ban hành; lĩnh vực; mẫu báo cáo; kỳ báo cáo |
| Phản ánh và AI | Loại phản ánh, kiến nghị; mức độ khẩn; nhóm chủ đề AI được phép trả lời |
| Tham số và lịch | Định mức chi, mức phụ cấp; tham số thời hạn, ngưỡng cảnh báo; lịch ngày nghỉ lễ (danh mục bổ sung của Bên B) |

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-030 | Mỗi mục danh mục có: mã, tên, cấp cha, trạng thái, ngày hiệu lực từ – đến, văn bản căn cứ (khi có), lịch sử thay đổi. | II.1.1 đ4a |
| YC-DC-031 | Không xóa mục đã có dữ liệu sử dụng, chỉ ngừng hiệu lực. Mục ngừng hiệu lực không hiện ở ô chọn khi tạo mới, nhưng vẫn hiện đúng trên hồ sơ cũ và trong báo cáo kỳ cũ. | II.1.1 đ4a |
| YC-DC-032 | Khi sáp nhập, chia tách, đổi tên đơn vị hoặc mục danh mục: hệ thống có bảng đối chiếu mã cũ – mã mới, tự chuyển dữ liệu liên quan theo bảng và giữ đúng số liệu, báo cáo của các kỳ trước. | II.1.1 đ4a |
| YC-DC-033 | Một mục có nhiều phiên bản giá trị theo ngày hiệu lực (ví dụ mức phụ cấp); hệ thống dùng giá trị có hiệu lực tại ngày phát sinh của việc. | II.1.1 đ4a, đ10 |
| YC-DC-034 | Danh mục được quản lý tại một nơi duy nhất trên Phần mềm nội bộ và cung cấp qua API cho ứng dụng di động, nền tảng dữ liệu và hệ thống AI. Các thành phần này không lưu danh mục riêng ngoài bộ nhớ đệm tự đồng bộ; mỗi bản danh mục có số phiên bản tăng dần. | II.1.1 đ4a |
| YC-DC-035 | Danh mục đã có bảng mã do cơ quan nhà nước có thẩm quyền ban hành dùng đúng bảng mã đó (đơn vị hành chính, dân tộc, tôn giáo, trình độ…). | II.1.1 đ4a |
| YC-DC-036 | Cấp trên ban hành danh mục; cấp dưới bổ sung mục trong phạm vi được phân quyền. Mục do cấp dưới bổ sung chỉ dùng trong phạm vi cấp đó và cấp dưới của nó; cấp trên xem được. | II.1.1 đ4a |
| YC-DC-037 | Thêm, sửa, ngừng hiệu lực mục danh mục qua giao diện quản trị (có duyệt khi danh mục yêu cầu) hoặc tệp cấu hình; nhập, xuất danh mục bằng Excel; mọi thay đổi có nhật ký. | II.1.1 đ4; I |
| YC-DC-038 | Tra cứu danh mục theo mã, tên, trạng thái, ngày hiệu lực; xem lịch sử từng mục. | II.1.1 đ4 |
| YC-DC-039 | Hệ thống có đủ các danh mục tối thiểu của Phụ lục 01 (bảng trên) và các danh mục trong tài liệu phân tích nghiệp vụ, liệt kê tại Phụ lục B. | II.1.1 đ4b |

#### UC-DC-06. Quản lý mục danh mục

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị hệ thống hoặc cán bộ được giao quản lý danh mục; lãnh đạo duyệt (khi danh mục yêu cầu) |
| Mục đích | Giữ danh mục đúng văn bản quy định, có lịch sử. |
| Tiền điều kiện | Người thực hiện có quyền quản lý danh mục đó ở cấp mình. |
| Kết quả | Mục mới có hiệu lực từ ngày ghi; các thành phần dùng danh mục nhận bản mới. |
| Yêu cầu đáp ứng | YC-DC-030, YC-DC-031, YC-DC-033, YC-DC-035, YC-DC-037, YC-DC-038 |

**Luồng chính**

1. Người thực hiện mở danh mục, chọn Thêm mục hoặc Sửa mục.
2. Nhập mã, tên, cấp cha, ngày hiệu lực, văn bản căn cứ.
3. Hệ thống kiểm tra mã không trùng, cấp cha tồn tại, ngày hợp lệ.
4. Trình duyệt (nếu danh mục yêu cầu); khi duyệt, mục có hiệu lực từ ngày ghi.
5. Hệ thống tăng số phiên bản danh mục, đồng bộ tới các thành phần dùng danh mục.

**Luồng phụ**

- Ngừng hiệu lực mục đã có dữ liệu: nhập ngày hiệu lực đến; mục không hiện ở ô chọn mới.
- Xóa mục chưa có dữ liệu sử dụng: được xóa, ghi nhật ký.
- Xóa mục đã có dữ liệu: hệ thống từ chối, gợi ý ngừng hiệu lực.
- Đổi giá trị theo văn bản mới: tạo phiên bản giá trị mới với ngày hiệu lực mới; giá trị cũ giữ cho ngày cũ.

**Tiêu chí chấp nhận**

- UC-DC-06-TC01. Mục đã có dữ liệu không có thao tác xóa hiệu lực.
- UC-DC-06-TC02. Hồ sơ tạo trước khi mục ngừng hiệu lực vẫn hiện tên mục đúng.
- UC-DC-06-TC03. Mức phụ cấp đổi từ ngày 01/01: việc phát sinh ngày 31/12 tính mức cũ, ngày 01/01 tính mức mới.

#### UC-DC-07. Cấp dưới bổ sung mục danh mục

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị danh mục cấp dưới |
| Mục đích | Đáp ứng nhu cầu riêng của địa phương mà không làm sai danh mục của cấp trên. |
| Tiền điều kiện | Danh mục cho phép cấp dưới bổ sung; người thực hiện có quyền ở cấp mình. |
| Kết quả | Mục bổ sung dùng được trong phạm vi cấp dưới. |
| Yêu cầu đáp ứng | YC-DC-036, YC-DC-030, YC-DC-037 |

**Luồng chính**

1. Cán bộ cấp tỉnh mở danh mục cho phép bổ sung.
2. Hệ thống hiện mục của cấp trên (chỉ đọc) và mục của tỉnh.
3. Cán bộ thêm mục; hệ thống gắn phạm vi tỉnh.
4. Mục dùng được trong ô chọn của tỉnh và các xã thuộc tỉnh.

**Luồng phụ**

- Cán bộ cố sửa mục của cấp trên: không có thao tác sửa.
- Danh mục không cho phép bổ sung: không có nút Thêm.

**Tiêu chí chấp nhận**

- UC-DC-07-TC01. Mục do tỉnh A bổ sung không hiện ở tỉnh B.
- UC-DC-07-TC02. Cấp trung ương thấy mục bổ sung của tỉnh A, có nhãn phạm vi.

#### UC-DC-08. Cung cấp danh mục cho ứng dụng di động, nền tảng dữ liệu, hệ thống AI

| Mục | Nội dung |
|---|---|
| Tác nhân | Hệ thống khác; bộ lập lịch |
| Mục đích | Mọi thành phần dùng cùng một bản danh mục. |
| Tiền điều kiện | Thành phần đã được cấp quyền gọi API danh mục. |
| Kết quả | Bộ nhớ đệm của thành phần trùng phiên bản mới nhất. |
| Yêu cầu đáp ứng | YC-DC-034, YC-DC-032, YC-DC-081 |

**Luồng chính**

1. Danh mục đổi; hệ thống tăng số phiên bản.
2. Hệ thống gửi bản mới (hoặc phần thay đổi) tới các thành phần; thành phần cũng tự hỏi theo chu kỳ, gửi kèm số phiên bản đang giữ.
3. Thành phần cập nhật bộ nhớ đệm, báo số phiên bản đã nhận.

**Luồng phụ**

- Nội dung không đổi: hệ thống trả "không đổi", không gửi lại.
- Thành phần mất kết nối: dùng bộ nhớ đệm, tự đồng bộ khi có lại kết nối.

**Tiêu chí chấp nhận**

- UC-DC-08-TC01. Sửa một mục danh mục thì ứng dụng di động hiện mục mới trong tối đa 10 phút (đường truyền thông suốt).
- UC-DC-08-TC02. Gọi API danh mục không có quyền bị từ chối.

### 3.5. Quy trình phê duyệt nhiều cấp, cấu hình bằng tệp

Căn cứ: II.1.1 đ5; I (Danh mục chức năng cấu hình dòng 1; Giới hạn của chức năng cấu hình (a), (b); Cấu hình bằng tệp (a)–(e); Thay đổi thực hiện bằng cấu hình (a)–(c)). Danh sách thành phần cấu hình được ở mục 4.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-040 | Hệ thống có một bộ chạy quy trình dùng chung cho mọi mảng công tác. Mỗi quy trình khai báo: hồ sơ, chặng, chặng kết thúc, bước, vai làm bước, chặng trước – sau, điều kiện, thời hạn, văn bản căn cứ của bước. | II.1.1 đ5 |
| YC-DC-041 | Mọi thay đổi dữ liệu nghiệp vụ đi qua một bước của quy trình; bộ chạy kiểm tra theo thứ tự: vai, chặng, dữ liệu bắt buộc, đơn vị của người làm, điều kiện, thời hạn. | II.1.1 đ5 |
| YC-DC-042 | Hộp việc: mỗi người thấy hồ sơ đang chờ mình xử lý theo vai và phạm vi, kèm hạn, số ngày còn lại, quá hạn; lọc theo loại việc. | II.1.1 đ5, đ11b |
| YC-DC-043 | Mỗi hồ sơ có dòng thời gian: chặng đã qua, bước, người làm, thời điểm, ý kiến, tệp kèm. Bước trả lại, từ chối bắt buộc nhập lý do. | II.1.1 đ5 |
| YC-DC-044 | Bên A cấu hình bằng tệp: bật, tắt bước; sắp xếp lại bước; thêm, bớt cấp duyệt và đổi số cấp duyệt từ các loại bước tại mục 4.1; đổi vai làm bước trong danh sách vai hợp lệ; đổi chặng đích để bỏ qua chặng trung gian; đặt thời hạn xử lý theo ngày làm việc. | I-CH dòng 1; I (a) |
| YC-DC-045 | Điều kiện chuyển trạng thái gồm một hoặc nhiều điều kiện đơn phải đồng thời thỏa mãn. Mỗi điều kiện đơn xét một trường của hồ sơ đang xử lý thuộc danh sách trường dùng làm điều kiện (mục 4.3), theo phép: có giá trị, chưa có giá trị, thuộc danh sách giá trị cho trước; trường kiểu số và kiểu ngày có thêm phép trong khoảng, cho phép để trống một cận. Mỗi điều kiện kèm câu thông báo khi không đạt. | I (b) |
| YC-DC-046 | Điều kiện dựng sẵn để Bên A chọn: đủ ý kiến của các cấp theo quy trình; quá thời hạn xử lý; hồ sơ đủ trường bắt buộc. | I (b) |
| YC-DC-047 | Tự động chuyển trạng thái khi đủ điều kiện: bước được cấu hình tự động sẽ do hệ thống thực hiện ngay sau mỗi thao tác của người dùng trên hồ sơ và định kỳ tối thiểu mỗi giờ; dòng thời gian ghi người làm là hệ thống kèm điều kiện đã thỏa. | I-CH dòng 1; II.1.1 đ5 |
| YC-DC-048 | Bộ kiểm tra tự động tính hợp lệ của tệp cấu hình trước khi áp dụng. Lỗi chặn áp dụng: bước, chặng, vai, trường không tồn tại; phép không hợp lệ với kiểu trường; chặng không còn lối ra; quy trình không tới được chặng kết thúc. Cảnh báo phải xác nhận: tắt bước đang có hồ sơ chờ; chặng không còn lối vào. Mỗi lỗi nêu tệp, dòng, lý do bằng tiếng Việt. | I (b) Thay đổi bằng cấu hình; Cấu hình bằng tệp (b) |
| YC-DC-049 | Lệnh áp dụng và lệnh quay lui về phiên bản tệp trước do cán bộ Bên A tự thực hiện; áp dụng không phải sửa mã nguồn, không dựng lại, không phát hành lại phần mềm và ứng dụng di động. Áp dụng một bộ tệp là trọn gói: hoặc mọi tệp có hiệu lực, hoặc không tệp nào. | Cấu hình bằng tệp (c), (e) |
| YC-DC-050 | So sánh hai phiên bản cấu hình bất kỳ, kể cả với bản khai báo gốc; xem danh sách phiên bản đã áp dụng. | Thay đổi bằng cấu hình (c) |
| YC-DC-051 | Tệp cấu hình được lưu và quản lý phiên bản trên GitLab của Bên A; mỗi phiên bản áp dụng ghi mã lần ghi (commit) tương ứng. | Cấu hình bằng tệp (d) |
| YC-DC-052 | Mỗi lần áp dụng, quay lui ghi nhật ký: người thực hiện, thời điểm, ghi chú, phiên bản trước và sau, toàn văn tệp, kết quả kiểm tra. Nhật ký không sửa, không xóa được. | Cấu hình bằng tệp (e); Thay đổi bằng cấu hình (c) |
| YC-DC-053 | Hồ sơ đang xử lý khi đổi cấu hình: bước tiếp theo theo phiên bản đang hiệu lực; bước đã làm giữ phiên bản lúc làm. Bộ kiểm tra báo trước số hồ sơ đang ở chặng hoặc chờ bước bị thay đổi. | II.1.1 đ5, đ10 |
| YC-DC-054 | Giao diện quản trị cho vai Quản trị hệ thống: xem cấu hình đang chạy, so sánh phiên bản, kiểm thử một tệp trước khi áp dụng, tra danh mục bước và trường cấu hình được của từng quy trình. | I-CH dòng 1; Thay đổi bằng cấu hình (b), (c) |
| YC-DC-055 | Cấu trúc tệp cấu hình được mô tả đầy đủ trong hướng dẫn quản trị BG1.24, kèm ví dụ cho từng dòng 1, 2, 3, 5 của bảng Danh mục chức năng cấu hình. Khi không có tệp cấu hình, hệ thống chạy đúng như khai báo gốc. | Cấu hình bằng tệp (a) |

#### UC-DC-09. Xử lý hồ sơ qua quy trình nhiều cấp

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ nghiệp vụ; lãnh đạo, chỉ huy các cấp; bộ lập lịch |
| Mục đích | Hồ sơ đi từ lập tới ban hành qua đúng người, đúng cấp, đúng hạn. |
| Tiền điều kiện | Quy trình đã khai báo; người dùng có vai làm bước ở chặng hiện tại. |
| Kết quả | Hồ sơ ở chặng mới; dòng thời gian ghi đủ. |
| Yêu cầu đáp ứng | YC-DC-040, YC-DC-041, YC-DC-042, YC-DC-043, YC-DC-047, YC-DC-017 |

**Luồng chính**

1. Cán bộ lập hồ sơ, nhập dữ liệu, bấm Trình.
2. Bộ chạy kiểm tra vai, chặng, dữ liệu bắt buộc, điều kiện; chuyển hồ sơ sang chặng chờ duyệt cấp 1; giao việc cho người giữ vai duyệt của đơn vị (UC-DC-23).
3. Người duyệt cấp 1 mở hộp việc, xem hồ sơ, bấm Duyệt kèm ý kiến.
4. Hồ sơ đi tiếp các cấp theo cấu hình tới chặng kết thúc.
5. Mỗi bước ghi dòng thời gian, gửi thông báo cho người liên quan.

**Luồng phụ**

- Trả lại: người duyệt nhập lý do; hồ sơ về chặng được cấu hình; người lập nhận thông báo.
- Từ chối: nhập lý do; hồ sơ sang chặng kết thúc từ chối.
- Lấy ý kiến: hồ sơ gửi các đơn vị được hỏi; khi đủ ý kiến, bước tự động chuyển chặng nếu được cấu hình.
- Chuyển tiếp: hồ sơ chuyển sang đơn vị khác xử lý.
- Điều kiện không đạt: nút bước bị khóa, hiện câu thông báo của điều kiện.

**Tiêu chí chấp nhận**

- UC-DC-09-TC01. Người không có vai không thấy nút và gọi API bị từ chối.
- UC-DC-09-TC02. Trả lại không nhập lý do thì không lưu được.
- UC-DC-09-TC03. Dòng thời gian hiện đủ người làm, thời điểm, ý kiến của mọi bước.
- UC-DC-09-TC04. Bước tự động chạy trong tối đa 1 giờ sau khi điều kiện thỏa và ghi người làm là hệ thống.

#### UC-DC-10. Cấu hình quy trình bằng tệp: kiểm tra và áp dụng

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị hệ thống; quản trị viên kỹ thuật |
| Mục đích | Bên A tự đổi quy trình mà không sửa mã nguồn. |
| Tiền điều kiện | Tệp cấu hình đã sửa và ghi lên GitLab của Bên A; người thực hiện có quyền cấu hình. |
| Kết quả | Phiên bản cấu hình mới có hiệu lực; có nhật ký. |
| Yêu cầu đáp ứng | YC-DC-044, YC-DC-045, YC-DC-046, YC-DC-048, YC-DC-049, YC-DC-051, YC-DC-052, YC-DC-053, YC-DC-054, YC-DC-055 |

**Luồng chính**

1. Người thực hiện lấy tệp từ GitLab, chạy lệnh kiểm tra (hoặc tải tệp lên màn Kiểm thử tệp).
2. Hệ thống báo kết quả: hợp lệ, hoặc danh sách lỗi, cảnh báo kèm tệp, dòng, lý do.
3. Người thực hiện xem so sánh với phiên bản đang chạy.
4. Người thực hiện chạy lệnh áp dụng kèm tên người và ghi chú; xác nhận các cảnh báo.
5. Hệ thống ghi phiên bản mới, nhật ký, áp dụng cấu hình; hồ sơ mới và bước tiếp theo của hồ sơ đang mở theo cấu hình mới.

**Luồng phụ**

- Tệp có lỗi: lệnh áp dụng từ chối, không thay đổi gì.
- Có cảnh báo (ví dụ tắt bước đang có 12 hồ sơ chờ): phải xác nhận mới áp dụng.
- Bộ tệp có một tệp lỗi: không tệp nào được áp dụng.

**Tiêu chí chấp nhận**

- UC-DC-10-TC01. Bên A tự thực hiện được bộ thay đổi mẫu dòng 1 (thêm một cấp duyệt, bỏ một cấp duyệt, đặt điều kiện chuyển, đặt tự động chuyển) chỉ bằng tệp, lệnh và hướng dẫn, không cần Bên B.
- UC-DC-10-TC02. Sau khi áp dụng, phần mềm và ứng dụng di động không phải dựng lại, phát hành lại.
- UC-DC-10-TC03. Tệp tham chiếu một vai không tồn tại bị từ chối với thông báo nêu dòng lỗi.
- UC-DC-10-TC04. Mỗi lần áp dụng có dòng nhật ký với người, thời điểm, phiên bản trước – sau.

#### UC-DC-11. Quay lui và so sánh phiên bản cấu hình

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị hệ thống; quản trị viên kỹ thuật |
| Mục đích | Khôi phục nhanh khi cấu hình mới gây lỗi nghiệp vụ. |
| Tiền điều kiện | Có ít nhất hai phiên bản cấu hình. |
| Kết quả | Hệ thống chạy theo phiên bản được chọn; có nhật ký. |
| Yêu cầu đáp ứng | YC-DC-049, YC-DC-050, YC-DC-052 |

**Luồng chính**

1. Người thực hiện xem danh sách phiên bản; chọn hai phiên bản, xem so sánh.
2. Chạy lệnh quay lui về phiên bản được chọn (hoặc về khai báo gốc) kèm tên người.
3. Hệ thống kiểm tra phiên bản đích vẫn hợp lệ, áp dụng, ghi nhật ký.

**Luồng phụ**

- Phiên bản đích không còn hợp lệ với dữ liệu hiện tại: báo lỗi như khi áp dụng.

**Tiêu chí chấp nhận**

- UC-DC-11-TC01. Quay lui một lần đưa hệ thống về đúng hành vi của phiên bản trước.
- UC-DC-11-TC02. Lần quay lui có trong nhật ký như một phiên bản mới.

### 3.6. Văn bản, tệp đính kèm, thông báo, email, mẫu văn bản, kho văn bản AI, ký số

Căn cứ: II.1.1 đ6; III.2.2 (Kho văn bản cho AI, nguồn (b)); bảng Danh mục chức năng cấu hình (mẫu văn bản thuộc quyền cấu hình của Bên A).

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-056 | Quản lý văn bản đến, văn bản đi theo Nghị định 30/2020/NĐ-CP: số, ký hiệu, ngày, loại, cơ quan ban hành, trích yếu, lĩnh vực, người ký, độ mật, độ khẩn, nơi nhận, ngày hiệu lực, tệp. Văn bản đi được cấp số theo sổ của từng cấp, từng năm; văn bản gửi đơn vị khác trên hệ thống tự vào sổ văn bản đến của đơn vị nhận. | II.1.1 đ6 |
| YC-DC-057 | Tệp đính kèm: tải lên, xem, tải về; tối đa 20 MB mỗi tệp (tham số); chỉ nhận định dạng trong danh sách cho phép, kiểm tra theo nội dung tệp, không theo đuôi; từ chối tệp thực thi và tệp văn phòng có macro; quét mã độc trước khi cho tải về; lưu kèm mã băm SHA-256. Quyền với tệp theo quyền với hồ sơ chứa tệp. | II.1.1 đ6; VI |
| YC-DC-058 | Văn bản mật chỉ người được chỉ định xem được nội dung; mỗi lần xem ghi nhật ký (YC-DC-073). | II.1.1 đ6, đ8 |
| YC-DC-059 | (ĐK) Ký số văn bản trên hệ thống khi Bên A cung cấp dịch vụ chữ ký số; hoàn thành trong 20 ngày làm việc kể từ ngày Bên A bàn giao dịch vụ. Trước đó, văn bản ký tay được tải bản quét lên tại bước ký. | II.1.1 đ6 |
| YC-DC-060 | Thông báo trên hệ thống: chuông thông báo và danh sách thông báo của người dùng; mỗi thông báo dẫn tới hồ sơ; đánh dấu đã đọc; lọc chưa đọc. Sự kiện thông báo tối thiểu: có việc mới, bị trả lại, sắp đến hạn, quá hạn, hồ sơ được duyệt, văn bản đến, việc chuyển cấp. | II.1.1 đ6 |
| YC-DC-061 | Thông báo qua email: hệ thống gửi email theo sự kiện và người nhận được cấu hình; email chỉ gồm tiêu đề việc, hạn và đường dẫn, không chứa nội dung hồ sơ, không chứa dữ liệu mật; gộp email cho một người theo chu kỳ 15 phút (tham số); gửi lại khi lỗi; người dùng tắt được email của từng loại sự kiện không bắt buộc. | II.1.1 đ6 |
| YC-DC-062 | Mẫu văn bản: quản lý mẫu (thêm, sửa, ngừng dùng) có phiên bản, gắn loại văn bản và văn bản căn cứ; Bên A tự thêm, sửa mẫu bằng cấu hình. Mẫu khai báo các ô trộn lấy từ trường của hồ sơ. | II.1.1 đ6; I |
| YC-DC-063 | Sinh văn bản, quyết định từ mẫu với dữ liệu tự điền từ hồ sơ; cán bộ xem trước, chỉnh sửa phần lời văn rồi trình; xuất DOCX và PDF. Văn bản sinh ra lưu kèm phiên bản mẫu đã dùng. | II.1.1 đ6, đ11d |
| YC-DC-064 | Văn bản ban hành trên hệ thống tự đưa vào kho văn bản của hệ thống AI kèm ngày hiệu lực, cơ quan ban hành, số, ký hiệu và phạm vi được xem (đơn vị ban hành và nơi nhận). Xem đề xuất thay đổi CR-05 về tổ chức kho. | II.1.1 đ6; III.2.2 |
| YC-DC-065 | Khi văn bản bị thu hồi, sửa đổi, thay thế, bãi bỏ trên hệ thống, kho văn bản AI cập nhật tình trạng hiệu lực tương ứng. | II.1.1 đ6; III.2.2 |
| YC-DC-066 | Tra cứu văn bản theo số, ký hiệu, trích yếu, loại, cơ quan ban hành, khoảng ngày, tình trạng hiệu lực, trong phạm vi quyền. | II.1.1 đ6 |

#### UC-DC-12. Soạn, trình ký, phát hành văn bản đi

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ nghiệp vụ; lãnh đạo; văn thư |
| Mục đích | Ban hành văn bản đúng thể thức, có số, tới đúng nơi nhận. |
| Tiền điều kiện | Cán bộ có vai soạn văn bản của đơn vị. |
| Kết quả | Văn bản có số, ở chặng Đã phát hành; nơi nhận trên hệ thống có văn bản trong sổ đến. |
| Yêu cầu đáp ứng | YC-DC-056, YC-DC-057, YC-DC-059, YC-DC-060, YC-DC-066 |

**Luồng chính**

1. Cán bộ soạn dự thảo, đính kèm tệp, chọn nơi nhận, độ mật, độ khẩn.
2. Trình ký; lãnh đạo nhận thông báo, xem, ký (ký số khi có dịch vụ; hoặc tải bản quét đã ký).
3. Văn thư cấp số theo sổ văn bản đi, phát hành.
4. Hệ thống đưa văn bản vào sổ đến của các đơn vị nhận trên hệ thống, gửi thông báo.

**Luồng phụ**

- Lãnh đạo trả lại kèm lý do: văn bản về dự thảo.
- Tệp sai định dạng hoặc có mã độc: từ chối tải lên, nêu lý do.
- Văn bản mật: chỉ người được chỉ định trong đơn vị nhận xem nội dung.

**Tiêu chí chấp nhận**

- UC-DC-12-TC01. Số văn bản đi tăng liên tục theo sổ, không trùng trong năm của đơn vị.
- UC-DC-12-TC02. Tệp .exe đổi đuôi thành .pdf bị từ chối.
- UC-DC-12-TC03. Đơn vị nhận thấy văn bản trong sổ đến ngay sau khi phát hành.

#### UC-DC-13. Sinh văn bản, quyết định từ mẫu

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ nghiệp vụ |
| Mục đích | Không phải gõ lại dữ liệu đã có trong hồ sơ. |
| Tiền điều kiện | Hồ sơ đã có dữ liệu; loại văn bản có mẫu đang dùng. |
| Kết quả | Dự thảo văn bản điền sẵn dữ liệu, sẵn để trình. |
| Yêu cầu đáp ứng | YC-DC-062, YC-DC-063 |

**Luồng chính**

1. Trên hồ sơ, cán bộ chọn Tạo văn bản, chọn mẫu.
2. Hệ thống trộn dữ liệu hồ sơ vào mẫu, hiện bản xem trước.
3. Cán bộ chỉnh phần lời văn, lưu dự thảo.
4. Dự thảo đi tiếp UC-DC-12.

**Luồng phụ**

- Hồ sơ thiếu trường mà mẫu cần: hệ thống liệt kê ô còn thiếu để cán bộ bổ sung.
- Mẫu đổi phiên bản sau khi đã sinh dự thảo: dự thảo giữ phiên bản cũ, có nút sinh lại.

**Tiêu chí chấp nhận**

- UC-DC-13-TC01. Quyết định sinh từ mẫu có đúng họ tên, đơn vị, số liệu của hồ sơ.
- UC-DC-13-TC02. Bên A tự thêm một mẫu mới bằng cấu hình và dùng được mà không cần Bên B.
- UC-DC-13-TC03. Xuất được DOCX và PDF.

#### UC-DC-14. Đưa văn bản ban hành vào kho văn bản AI

| Mục | Nội dung |
|---|---|
| Tác nhân | Hệ thống; văn thư |
| Mục đích | Trợ lý AI dùng được văn bản mới ban hành, đúng hiệu lực, đúng người được xem. |
| Tiền điều kiện | Văn bản ở chặng Đã phát hành, có ngày hiệu lực. |
| Kết quả | Văn bản có trong kho AI với ngày hiệu lực, phạm vi xem. |
| Yêu cầu đáp ứng | YC-DC-064, YC-DC-065 |

**Luồng chính**

1. Văn bản được phát hành.
2. Hệ thống gửi văn bản, siêu dữ liệu, ngày hiệu lực, phạm vi xem sang kho văn bản AI.
3. Kho AI xác nhận đã nhận; hệ thống ghi trạng thái đồng bộ trên văn bản.

**Luồng phụ**

- Kho AI không phản hồi: hệ thống gửi lại theo lịch, báo quản trị khi quá hạn.
- Văn bản bị thu hồi, thay thế: hệ thống gửi cập nhật tình trạng hiệu lực.

**Tiêu chí chấp nhận**

- UC-DC-14-TC01. Văn bản phát hành hôm nay có trong kho AI trong 24 giờ.
- UC-DC-14-TC02. Văn bản bị thay thế được kho AI ghi tình trạng hết hiệu lực.
- UC-DC-14-TC03. Người không thuộc đơn vị ban hành hoặc nơi nhận không nhận được trích dẫn từ văn bản nội bộ đó.

#### UC-DC-15. Nhận thông báo trên hệ thống và qua email

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ nghiệp vụ; bộ lập lịch |
| Mục đích | Không bỏ sót việc. |
| Tiền điều kiện | Người dùng có tài khoản, có địa chỉ email (cho email). |
| Kết quả | Người dùng biết việc mới, việc sắp đến hạn. |
| Yêu cầu đáp ứng | YC-DC-060, YC-DC-061 |

**Luồng chính**

1. Phát sinh sự kiện (có việc mới, bị trả lại, sắp đến hạn…).
2. Hệ thống tạo thông báo trên hệ thống cho người liên quan; chuông hiện số chưa đọc.
3. Theo cấu hình, hệ thống gom email theo chu kỳ, gửi tiêu đề, hạn, đường dẫn.
4. Người dùng bấm đường dẫn, đăng nhập, mở đúng hồ sơ.

**Luồng phụ**

- Máy chủ thư lỗi: gửi lại sau 1, 5, 15, 60 phút; quá 24 giờ thì bỏ, ghi nhật ký.
- Người dùng tắt email của loại sự kiện không bắt buộc.

**Tiêu chí chấp nhận**

- UC-DC-15-TC01. Email không chứa nội dung hồ sơ.
- UC-DC-15-TC02. Bấm thông báo mở đúng hồ sơ; thông báo chuyển đã đọc.

### 3.7. Báo cáo, thống kê tổng hợp; bảng điều khiển cho lãnh đạo

Căn cứ: II.1.1 đ7; IV (thời gian phản hồi báo cáo tổng hợp, xuất tệp).

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-067 | Báo cáo, thống kê tổng hợp theo mẫu: lọc theo đơn vị, cấp, kỳ, khoảng ngày, danh mục; mỗi số liệu ghi "tính đến" thời điểm và danh sách đơn vị chưa có số liệu. | II.1.1 đ7 |
| YC-DC-068 | Văn bản báo cáo đã ký lưu dạng PDF, tải về được. Hệ thống không tự dựng bản in Excel, PDF theo mẫu báo cáo; soạn báo cáo theo mẫu là chức năng AI-7 (giai đoạn 2). | II.1.1 đ7; II.1.2 |
| YC-DC-069 | Bảng điều khiển cho lãnh đạo từng cấp: chỉ số chính của lực lượng, huấn luyện, kế hoạch, chế độ, trang bị, phản ánh, việc quá hạn; xem theo đơn vị cấp dưới; bấm vào chỉ số để xem danh sách chi tiết trong phạm vi quyền. | II.1.1 đ7 |
| YC-DC-070 | Số liệu báo cáo, bảng điều khiển chỉ gồm dữ liệu trong phạm vi quyền của người xem. | II.1.1 đ2, đ7 |
| YC-DC-071 | Bảng điều khiển tải trong tối đa 3 giây ở P95; báo cáo tổng hợp, xuất tệp tối đa 10 giây ở P95. | IV |

#### UC-DC-16. Xem bảng điều khiển và báo cáo thống kê

| Mục | Nội dung |
|---|---|
| Tác nhân | Lãnh đạo, chỉ huy; cán bộ nghiệp vụ |
| Mục đích | Nắm tình hình của cấp mình và cấp dưới. |
| Tiền điều kiện | Người dùng đã đăng nhập, có quyền xem báo cáo. |
| Kết quả | Người dùng xem hoặc tải báo cáo. |
| Yêu cầu đáp ứng | YC-DC-067, YC-DC-068, YC-DC-069, YC-DC-070, YC-DC-071 |

**Luồng chính**

1. Lãnh đạo mở bảng điều khiển; hệ thống hiện chỉ số của phạm vi mình.
2. Lãnh đạo chọn một đơn vị cấp dưới, một chỉ số; hệ thống hiện danh sách chi tiết.
3. Cán bộ mở hồ sơ báo cáo, tải văn bản báo cáo đã ký (PDF).

**Luồng phụ**

- Có đơn vị chưa nộp số liệu: báo cáo ghi rõ đơn vị chưa có số liệu.

**Tiêu chí chấp nhận**

- UC-DC-16-TC01. Lãnh đạo tỉnh A không thấy số liệu tỉnh B.
- UC-DC-16-TC02. Tổng của bảng điều khiển bằng tổng danh sách chi tiết.
- UC-DC-16-TC03. Tải bảng điều khiển ≤ 3 giây, xuất báo cáo ≤ 10 giây ở P95 với 300 người dùng đồng thời.

### 3.8. Nhật ký hệ thống

Căn cứ: II.1.1 đ8; I (Thay đổi thực hiện bằng cấu hình (c)); VI điểm b (nhật ký ứng dụng); BG1.11 (thời gian lưu, chống sửa đổi).

Dữ liệu nhạy cảm tối thiểu: văn bản, hồ sơ có độ mật; số định danh cá nhân, ngày sinh, địa chỉ, số điện thoại; sức khỏe, kỷ luật, khiếu nại, tố cáo; tài khoản ngân hàng, khoản chi trả; nội dung hội thoại với trợ lý AI. Danh sách là cấu hình.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-072 | Ghi nhật ký mọi thao tác thêm, sửa, xóa dữ liệu: người làm, vai, đơn vị, thời điểm, địa chỉ máy, hồ sơ, bước, giá trị trước và sau. Ghi trong cùng giao dịch với thay đổi dữ liệu. | II.1.1 đ8 |
| YC-DC-073 | Ghi nhật ký mọi lần xem dữ liệu nhạy cảm: người xem, thời điểm, hồ sơ, loại dữ liệu, lý do (khi quy trình yêu cầu nhập lý do). | II.1.1 đ8 |
| YC-DC-074 | Ghi nhật ký sự kiện an ninh: đăng nhập, từ chối truy cập, đổi quyền, đổi cấu hình, xuất dữ liệu hàng loạt. | II.1.1 đ8; VI |
| YC-DC-075 | Nhật ký không sửa, không xóa được qua phần mềm; các dòng nối chuỗi băm; có chức năng kiểm tra chuỗi để phát hiện dòng bị sửa. | II.1.1 đ8; BG1.11 |
| YC-DC-076 | Thời gian lưu nhật ký tối thiểu 12 tháng; nhật ký xem dữ liệu nhạy cảm và sự kiện an ninh theo thời hạn Bên A quy định tại BG1.11. | BG1.11 |
| YC-DC-077 | Người kiểm tra được giao quyền xem, lọc (theo người, đơn vị, hồ sơ, loại thao tác, khoảng thời gian) và trích xuất nhật ký ra tệp; mỗi lần xem, trích xuất nhật ký cũng được ghi nhật ký. | II.1.1 đ8; BG1.24 |
| YC-DC-078 | Nhật ký được đẩy về hệ thống giám sát tập trung theo thiết kế BG1.11. | BG1.11 |

#### UC-DC-17. Xem và trích xuất nhật ký

| Mục | Nội dung |
|---|---|
| Tác nhân | Người kiểm tra |
| Mục đích | Truy được ai đã làm gì, xem gì, khi nào. |
| Tiền điều kiện | Người dùng có quyền xem nhật ký trong phạm vi. |
| Kết quả | Người kiểm tra có kết quả tra cứu hoặc tệp trích xuất. |
| Yêu cầu đáp ứng | YC-DC-072, YC-DC-073, YC-DC-074, YC-DC-075, YC-DC-077 |

**Luồng chính**

1. Người kiểm tra mở màn Nhật ký, chọn điều kiện lọc.
2. Hệ thống hiện kết quả, mới trước, phân trang.
3. Người kiểm tra mở một dòng xem giá trị trước và sau.
4. Người kiểm tra trích xuất kết quả ra tệp; hệ thống ghi nhật ký việc trích xuất.
5. Người kiểm tra chạy kiểm tra chuỗi; hệ thống báo toàn vẹn hoặc dòng bị sửa.

**Luồng phụ**

- Không có quyền xem nhật ký: không có màn Nhật ký.

**Tiêu chí chấp nhận**

- UC-DC-17-TC01. Sửa một trường của hồ sơ thì có dòng nhật ký với giá trị trước và sau.
- UC-DC-17-TC02. Mở xem một văn bản mật thì có dòng nhật ký xem.
- UC-DC-17-TC03. Sửa trực tiếp một dòng nhật ký trong cơ sở dữ liệu thì chức năng kiểm tra chuỗi chỉ ra dòng đó.
- UC-DC-17-TC04. Phần mềm không có thao tác sửa, xóa nhật ký.

### 3.9. Cấu hình hệ thống; cổng giao tiếp API

Căn cứ: II.1.1 đ9; III.2.3 (trao đổi dữ liệu qua API); IV (mô hình triển khai, cổng kết nối theo TCVN 14423:2026).

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-079 | Cấu hình hệ thống trên giao diện quản trị cho vai Quản trị hệ thống: lịch ngày nghỉ lễ theo năm (dùng tính hạn theo ngày làm việc); tham số thời hạn, ngưỡng cảnh báo; tham số tệp đính kèm; tham số phiên đăng nhập; tham số email; nội dung trang thông tin hệ thống. Mỗi lần đổi có nhật ký; đổi lịch nghỉ chỉ ảnh hưởng hạn tính sau lúc lưu. | II.1.1 đ9 |
| YC-DC-080 | Hệ thống nhắc Quản trị hệ thống nhập lịch nghỉ lễ năm sau từ ngày 01/11; khi chưa có lịch, hạn được tính tạm và ghi rõ "tính tạm". | II.1.1 đ9, đ11b |
| YC-DC-081 | Cổng giao tiếp API là điểm vào duy nhất cho ứng dụng di động, nền tảng dữ liệu và hệ thống AI: xác thực mọi lời gọi; phân quyền theo hệ gọi và theo người dùng; giới hạn tần suất; ghi nhật ký; trả mã lỗi ổn định. | II.1.1 đ9 |
| YC-DC-082 | API có đánh số phiên bản; giữ tương thích tối thiểu với 01 phiên bản liền trước; đặc tả theo OpenAPI 3.x (BG1.6). | II.1.1 đ9; II.1.3 đ11 |
| YC-DC-083 | Trao đổi với phân hệ di động ở vùng Internet đi qua cổng kết nối theo TCVN 14423:2026, dạng gói có chữ ký số, có hợp đồng dữ liệu đánh phiên bản, kiểm tra ở cả hai chiều; phía mạng nội bộ là bên chủ động mở kết nối. | II.1.1 đ9; IV |
| YC-DC-084 | Cấu hình triển khai (địa chỉ, kết nối, khóa) tách khỏi mã nguồn; không có mật khẩu, khóa mặc định trong bản phát hành. | II.1.1 đ9; VI |

#### UC-DC-18. Cấu hình tham số và lịch ngày nghỉ lễ

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị hệ thống |
| Mục đích | Hạn xử lý tính đúng ngày làm việc; tham số đúng quy định. |
| Tiền điều kiện | Tài khoản có vai Quản trị hệ thống. |
| Kết quả | Tham số mới có hiệu lực; có nhật ký. |
| Yêu cầu đáp ứng | YC-DC-079, YC-DC-080, YC-DC-052 |

**Luồng chính**

1. Quản trị hệ thống đăng nhập; hệ thống mở giao diện quản trị.
2. Chọn năm; thêm, bỏ ngày nghỉ lễ; hệ thống đánh dấu dòng mới, dòng sẽ bỏ.
3. Lưu; hệ thống ghi nhật ký; hạn tính sau lúc lưu theo lịch mới.

**Luồng phụ**

- Ngày trùng: báo lỗi.
- Ngày 01/11 chưa có lịch năm sau: hệ thống nhắc.

**Tiêu chí chấp nhận**

- UC-DC-18-TC01. Thêm ngày nghỉ bù thì hạn của bước mở sau đó lùi đúng một ngày làm việc.
- UC-DC-18-TC02. Hạn đã tính trước lúc lưu không đổi.

#### UC-DC-19. Hệ khác gọi API qua cổng

| Mục | Nội dung |
|---|---|
| Tác nhân | Ứng dụng di động; nền tảng dữ liệu; hệ thống AI |
| Mục đích | Hệ khác lấy, gửi dữ liệu an toàn, có kiểm soát. |
| Tiền điều kiện | Hệ gọi đã được cấp định danh, quyền. |
| Kết quả | Lời gọi được phục vụ hoặc từ chối; có nhật ký. |
| Yêu cầu đáp ứng | YC-DC-081, YC-DC-082, YC-DC-034 |

**Luồng chính**

1. Hệ gọi gửi lời gọi kèm thẻ, số phiên bản API.
2. Cổng kiểm tra thẻ, quyền, tần suất.
3. Cổng chuyển lời gọi tới dịch vụ, trả kết quả, ghi nhật ký.

**Luồng phụ**

- Thẻ sai, hết hạn: từ chối.
- Vượt tần suất: trả mã lỗi vượt tần suất kèm thời gian thử lại.
- Phiên bản API không còn hỗ trợ: trả mã lỗi riêng.

**Tiêu chí chấp nhận**

- UC-DC-19-TC01. Lời gọi không có thẻ bị từ chối ở mọi điểm cuối.
- UC-DC-19-TC02. Vượt giới hạn tần suất cấu hình thì bị từ chối, có nhật ký.
- UC-DC-19-TC03. Phiên bản API liền trước vẫn được phục vụ.

### 3.10. Quản lý quy trình và quy tắc nghiệp vụ theo phiên bản

Căn cứ: II.1.1 đ10; bảng Danh mục chức năng cấu hình dòng 2.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-085 | Mỗi phiên bản quy trình, quy tắc nghiệp vụ (bảng quyết định, thời hạn, ngưỡng, công thức tính đã lập trình sẵn) gắn với văn bản quy định làm căn cứ (số, ký hiệu, ngày ban hành, điều khoản) và ngày hiệu lực. | II.1.1 đ10; I-CH dòng 2 |
| YC-DC-086 | Hệ thống áp dụng phiên bản có hiệu lực theo ngày hiệu lực: nhiều phiên bản cùng tồn tại; hồ sơ mới dùng phiên bản có hiệu lực tại ngày xử lý (hoặc ngày phát sinh, khi quy tắc khai báo như vậy). | II.1.1 đ10; I-CH dòng 2 |
| YC-DC-087 | Hồ sơ, dữ liệu đã xử lý được lưu kèm phiên bản quy trình, quy tắc đã áp dụng tại thời điểm xử lý từng bước; xem lại được phiên bản và văn bản căn cứ đó trên dòng thời gian. | II.1.1 đ10 |
| YC-DC-088 | Khi văn bản quy định thay đổi, Bên A cập nhật phiên bản mới bằng tệp cấu hình theo UC-DC-10, khai báo văn bản căn cứ và ngày hiệu lực; không sửa mã nguồn. | II.1.1 đ10 |
| YC-DC-089 | Xem danh sách phiên bản của một quy trình, quy tắc với văn bản căn cứ, ngày hiệu lực; so sánh hai phiên bản. | II.1.1 đ10; Thay đổi bằng cấu hình (c) |
| YC-DC-090 | Phiên bản có ngày hiệu lực trong tương lai được áp dụng trước và tự có hiệu lực đúng ngày, không cần thao tác thêm. | II.1.1 đ10 |

#### UC-DC-20. Cập nhật phiên bản quy trình, quy tắc khi văn bản quy định thay đổi

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị hệ thống |
| Mục đích | Hệ thống làm theo văn bản mới từ đúng ngày hiệu lực, không làm sai hồ sơ cũ. |
| Tiền điều kiện | Có văn bản quy định mới; thay đổi nằm trong phạm vi cấu hình (mục 4). |
| Kết quả | Phiên bản mới có hiệu lực đúng ngày; hồ sơ cũ giữ phiên bản cũ. |
| Yêu cầu đáp ứng | YC-DC-085, YC-DC-086, YC-DC-087, YC-DC-088, YC-DC-089, YC-DC-090 |

**Luồng chính**

1. Quản trị hệ thống sửa tệp quy trình, quy tắc; khai báo văn bản căn cứ, ngày hiệu lực.
2. Kiểm tra, xem so sánh với phiên bản đang chạy, áp dụng (UC-DC-10).
3. Đến ngày hiệu lực, hồ sơ mới và bước mới dùng phiên bản mới.
4. Cán bộ xem dòng thời gian của hồ sơ thấy phiên bản, văn bản căn cứ của từng bước.

**Luồng phụ**

- Ngày hiệu lực đã qua: hệ thống cảnh báo, yêu cầu xác nhận.
- Thay đổi cần loại bước, phép, trường hoặc công thức chưa có: ngoài phạm vi cấu hình, xử lý theo đoạn "Mở rộng ngoài phạm vi cấu hình".

**Tiêu chí chấp nhận**

- UC-DC-20-TC01. Mức trợ cấp đổi từ ngày 01/01/2027: hồ sơ xử lý ngày 31/12/2026 tính theo phiên bản cũ, ngày 02/01/2027 theo phiên bản mới.
- UC-DC-20-TC02. Bên A tự thực hiện bộ thay đổi mẫu dòng 2 chỉ bằng tệp, lệnh, hướng dẫn.
- UC-DC-20-TC03. Mỗi bước trên dòng thời gian hiện số phiên bản và văn bản căn cứ đã áp dụng.

### 3.11. Tự động hóa thao tác

Căn cứ: II.1.1 đ11 (a) nhập liệu, (b) quy trình, (c) báo cáo, (d) nguyên tắc; bảng Danh mục chức năng cấu hình dòng 3, 4, 5, 6.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-091 | Nhập hàng loạt từ tệp Excel theo mẫu tải về từ hệ thống, cho mọi loại hồ sơ có nhu cầu nhập ban đầu hoặc nhập định kỳ (danh sách Phụ lục C); tối thiểu 5.000 dòng mỗi tệp. | II.1.1 đ11a |
| YC-DC-092 | Kiểm tra và báo lỗi từng dòng trước khi ghi: thiếu trường bắt buộc, sai định dạng, sai mã danh mục, ngoài phạm vi đơn vị, trùng trong tệp, trùng với dữ liệu đã có, vi phạm quy tắc nghiệp vụ. Mỗi lỗi nêu dòng, cột, lý do; tải được tệp lỗi có cột "Lý do". Chỉ ghi khi người dùng xác nhận; ghi trọn một lần; lưu tệp gốc. | II.1.1 đ11a |
| YC-DC-093 | Tự sinh mã cho hồ sơ, văn bản, kế hoạch theo quy tắc cấu hình (tiền tố, đơn vị, năm, số thứ tự). | II.1.1 đ11a |
| YC-DC-094 | Tự tính tuổi, thời hạn và ngày hết hạn nghĩa vụ theo quy định (độ tuổi tham gia, thời hạn phục vụ, gia hạn) và ngày làm việc. | II.1.1 đ11a |
| YC-DC-095 | Cảnh báo hồ sơ trùng khi nhập tay và khi nhập Excel: theo số định danh cá nhân; theo họ tên kết hợp ngày sinh, nơi cư trú. | II.1.1 đ11a |
| YC-DC-096 | Cập nhật hàng loạt: chọn nhiều hồ sơ theo bộ lọc, đặt giá trị cho trường cho phép, xem trước, xác nhận; mỗi hồ sơ được cập nhật qua bước của quy trình và ghi nhật ký. | II.1.1 đ11a |
| YC-DC-097 | Nguyên tắc: dữ liệu đã có trên hệ thống không bắt người dùng nhập lại ở bước, phân hệ hoặc cấp khác; ô đã có dữ liệu được điền sẵn. | II.1.1 đ11d |
| YC-DC-098 | (ĐK) Tự điền thông tin công dân từ VNeID hoặc CSDL quốc gia về dân cư khi kết nối tại mục III.2.3 sẵn sàng; tra cứu chưa có kết quả ghi "chưa tra được", không ghi "không có". | II.1.1 đ11a; III.2.3 |
| YC-DC-099 | Tự giao việc theo đơn vị và vai trò: khi hồ sơ tới một chặng, hệ thống giao việc cho người giữ vai làm bước kế tiếp ở đơn vị đúng; Bên A cấu hình quy tắc giao bằng tệp. | II.1.1 đ11b; I-CH dòng 3 |
| YC-DC-100 | Nhắc hạn trước hạn theo số ngày cấu hình; cảnh báo khi quá hạn; tự chuyển lên cấp trên khi quá hạn theo cấu hình (người nhận ở cấp trên, số ngày quá hạn). Hạn tính theo ngày làm việc, giờ Việt Nam. | II.1.1 đ11b; I-CH dòng 3 |
| YC-DC-101 | Tự lập danh sách theo vòng đời để cán bộ xem xét: đến tuổi, hết thời hạn nghĩa vụ, đến hạn huấn luyện, và loại khác do quy trình khai báo; danh sách cập nhật hằng ngày. | II.1.1 đ11b |
| YC-DC-102 | Số liệu tự tổng hợp từ cấp dưới lên cấp trên theo kỳ từ dữ liệu đã có trên hệ thống; báo cáo cấp trên ghi rõ đơn vị cấp dưới chưa có số liệu. | II.1.1 đ11c |
| YC-DC-103 | Báo cáo định kỳ tự tạo theo lịch: Bên A cấu hình lịch (mẫu báo cáo, kỳ, ngày tạo, cửa sổ số liệu, hạn nộp, đơn vị lập) bằng tệp; đến lịch hệ thống tạo dự thảo báo cáo điền sẵn số liệu và giao việc cho người lập. | II.1.1 đ11c; I-CH dòng 5 |
| YC-DC-104 | Khóa số liệu khi hết kỳ: số liệu kỳ đã khóa không đổi khi dữ liệu gốc đổi. Mở lại kỳ đã khóa phải được cấp có thẩm quyền duyệt, có lý do, ghi nhật ký; khóa lại sau khi sửa. | II.1.1 đ11c |
| YC-DC-105 | Bộ lập lịch báo cáo dùng chung với chức năng AI-7: Bên A cấu hình lịch tự soạn báo cáo định kỳ theo các mẫu đã chốt tại BG2.2. | I-CH dòng 6; III.2.2 AI-7 |
| YC-DC-106 | Bộ dựng biểu mẫu khai báo, khảo sát trên giao diện quản trị của Phần mềm nội bộ: thêm, sửa, sắp xếp trường thuộc các loại tại mục 4.4; đặt bắt buộc nhập, kiểm tra định dạng; chọn đối tượng nhận; duyệt, phát hành tới ứng dụng di động không phát hành lại ứng dụng; xem, xuất kết quả. Phần khảo sát trên ứng dụng di động: xem đề xuất thay đổi CR-07 (trang quản trị riêng của phân hệ di động). | I-CH dòng 4; II.1.3 đ7 |

#### UC-DC-21. Nhập hàng loạt từ Excel

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ nghiệp vụ |
| Mục đích | Đưa nhiều hồ sơ vào hệ thống nhanh, không sai. |
| Tiền điều kiện | Có mẫu nhập cho loại hồ sơ; người dùng có quyền tạo hồ sơ đó trong phạm vi. |
| Kết quả | Hồ sơ hợp lệ được ghi; tệp gốc được lưu. |
| Yêu cầu đáp ứng | YC-DC-091, YC-DC-092, YC-DC-093, YC-DC-094, YC-DC-095 |

**Luồng chính**

1. Cán bộ tải mẫu Excel, điền dữ liệu.
2. Cán bộ tải tệp lên; hệ thống đọc, kiểm tra từng dòng, hiện kết quả xem trước: số dòng hợp lệ, số dòng lỗi, danh sách lỗi theo dòng, cột, lý do.
3. Cán bộ sửa tệp, tải lại tới khi hết lỗi.
4. Cán bộ xác nhận ghi; hệ thống ghi trọn một lần, tự sinh mã, tự tính tuổi, thời hạn; báo kết quả.

**Luồng phụ**

- Có dòng trùng với hồ sơ đã có: cảnh báo, cán bộ chọn bỏ qua dòng hoặc xem hồ sơ trùng.
- Tệp sai mẫu (thiếu cột): từ chối, nêu cột thiếu.
- Lỗi giữa chừng khi ghi: không dòng nào được ghi.

**Tiêu chí chấp nhận**

- UC-DC-21-TC01. Tệp có một dòng sai mã danh mục: kết quả xem trước nêu đúng dòng, cột, lý do; không ghi gì khi chưa xác nhận.
- UC-DC-21-TC02. Tải tệp lỗi về được, có cột "Lý do".
- UC-DC-21-TC03. Hai dòng cùng số định danh trong tệp bị báo trùng.
- UC-DC-21-TC04. 5.000 dòng hợp lệ ghi xong trong một lần xác nhận.

#### UC-DC-22. Cập nhật hàng loạt

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ nghiệp vụ |
| Mục đích | Sửa một trường cho nhiều hồ sơ một lần. |
| Tiền điều kiện | Người dùng có quyền sửa trường đó trong phạm vi. |
| Kết quả | Hồ sơ được cập nhật; có nhật ký từng hồ sơ. |
| Yêu cầu đáp ứng | YC-DC-096, YC-DC-072 |

**Luồng chính**

1. Cán bộ lọc danh sách hồ sơ, chọn nhiều hồ sơ.
2. Chọn Cập nhật hàng loạt, chọn trường, nhập giá trị.
3. Hệ thống hiện xem trước: hồ sơ cập nhật được, hồ sơ không cập nhật được kèm lý do.
4. Cán bộ xác nhận; hệ thống cập nhật, ghi nhật ký.

**Luồng phụ**

- Hồ sơ ở chặng không cho sửa: bỏ qua, nêu lý do.

**Tiêu chí chấp nhận**

- UC-DC-22-TC01. Mỗi hồ sơ cập nhật có dòng nhật ký riêng.
- UC-DC-22-TC02. Hồ sơ ngoài phạm vi không xuất hiện trong danh sách chọn.

#### UC-DC-23. Tự giao việc, nhắc hạn, chuyển lên cấp trên khi quá hạn

| Mục | Nội dung |
|---|---|
| Tác nhân | Bộ lập lịch; cán bộ nghiệp vụ; lãnh đạo cấp trên |
| Mục đích | Việc tới đúng người, không bị bỏ quá hạn. |
| Tiền điều kiện | Quy trình có cấu hình giao việc, thời hạn, chuyển cấp. |
| Kết quả | Việc được giao, nhắc, chuyển đúng cấu hình; có dòng thời gian. |
| Yêu cầu đáp ứng | YC-DC-099, YC-DC-100, YC-DC-042, YC-DC-060 |

**Luồng chính**

1. Hồ sơ tới chặng mới; hệ thống giao việc cho người giữ vai ở đơn vị đúng, tính hạn theo ngày làm việc.
2. Trước hạn N ngày (cấu hình), hệ thống nhắc người được giao.
3. Quá hạn, hệ thống đánh dấu quá hạn, cảnh báo người được giao và chỉ huy đơn vị.
4. Quá hạn M ngày (cấu hình), hệ thống chuyển việc lên người giữ vai được cấu hình ở cấp trên, ghi dòng thời gian.

**Luồng phụ**

- Chưa có người giữ vai ở đơn vị: việc vào hàng việc chung của đơn vị, cảnh báo quản trị tài khoản.
- Việc được xử lý trước hạn: hủy nhắc.

**Tiêu chí chấp nhận**

- UC-DC-23-TC01. Bên A tự cấu hình được: nhắc trước 3 ngày, chuyển cấp sau 5 ngày quá hạn, chỉ bằng tệp và lệnh.
- UC-DC-23-TC02. Đúng ngày theo cấu hình, người nhận ở cấp trên thấy việc trong hộp việc.
- UC-DC-23-TC03. Hạn không tính thứ Bảy, Chủ nhật và ngày nghỉ lễ đã cấu hình.

#### UC-DC-24. Lập danh sách theo vòng đời

| Mục | Nội dung |
|---|---|
| Tác nhân | Bộ lập lịch; cán bộ nghiệp vụ |
| Mục đích | Cán bộ biết trước ai đến tuổi, hết nghĩa vụ, đến hạn huấn luyện. |
| Tiền điều kiện | Hồ sơ có ngày sinh, ngày tham gia, thời hạn, lịch huấn luyện. |
| Kết quả | Danh sách cập nhật; cán bộ xử lý từ danh sách. |
| Yêu cầu đáp ứng | YC-DC-101, YC-DC-094 |

**Luồng chính**

1. Hằng ngày, hệ thống tính lại danh sách theo ngưỡng cảnh báo cấu hình.
2. Cán bộ mở danh sách của đơn vị mình, lọc theo loại.
3. Cán bộ mở hồ sơ từ danh sách, bắt đầu quy trình liên quan (ví dụ đề nghị thôi phục vụ).

**Luồng phụ**

- Ngưỡng cảnh báo đổi: danh sách tính lại ở lần chạy kế tiếp.

**Tiêu chí chấp nhận**

- UC-DC-24-TC01. Chiến sĩ còn 180 ngày tới hạn tuổi (ngưỡng mặc định) có trong danh sách "đến tuổi".
- UC-DC-24-TC02. Danh sách chỉ gồm hồ sơ trong phạm vi người xem.

#### UC-DC-25. Báo cáo định kỳ tự tạo, tổng hợp từ cấp dưới, khóa kỳ

| Mục | Nội dung |
|---|---|
| Tác nhân | Bộ lập lịch; cán bộ lập báo cáo; lãnh đạo |
| Mục đích | Báo cáo định kỳ đúng hạn, số liệu lấy từ hệ thống, không đổi sau khi chốt. |
| Tiền điều kiện | Bên A đã cấu hình lịch báo cáo. |
| Kết quả | Báo cáo kỳ được nộp; số liệu kỳ bị khóa. |
| Yêu cầu đáp ứng | YC-DC-102, YC-DC-103, YC-DC-104, YC-DC-067 |

**Luồng chính**

1. Đến ngày tạo theo lịch, hệ thống tạo dự thảo báo cáo cho từng đơn vị lập, điền sẵn số liệu của cửa sổ kỳ và số liệu tổng hợp từ cấp dưới.
2. Cán bộ lập rà soát, trình; lãnh đạo duyệt; báo cáo gửi cấp trên.
3. Cấp trên tiếp nhận hoặc trả lại; nhắc đơn vị chưa nộp.
4. Hết kỳ, hệ thống khóa số liệu kỳ.

**Luồng phụ**

- Đơn vị cấp dưới chưa nộp: báo cáo cấp trên ghi rõ, hệ thống nhắc.
- Quá hạn nộp: đánh dấu quá hạn.

**Tiêu chí chấp nhận**

- UC-DC-25-TC01. Bên A tự cấu hình lịch một báo cáo tháng mới chỉ bằng tệp, lệnh; đến ngày, dự thảo tự tạo.
- UC-DC-25-TC02. Sửa dữ liệu gốc sau khi khóa kỳ không đổi số liệu báo cáo kỳ đó.
- UC-DC-25-TC03. Số liệu tổng hợp cấp tỉnh bằng tổng số liệu đã nộp của các xã thuộc tỉnh.

#### UC-DC-26. Mở lại kỳ báo cáo đã khóa

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ lập báo cáo; cấp có thẩm quyền |
| Mục đích | Sửa số liệu sai của kỳ đã khóa có kiểm soát. |
| Tiền điều kiện | Kỳ đã khóa. |
| Kết quả | Kỳ được mở, sửa, khóa lại; có nhật ký. |
| Yêu cầu đáp ứng | YC-DC-104, YC-DC-072 |

**Luồng chính**

1. Cán bộ lập đề nghị mở lại kỳ, nêu lý do.
2. Cấp có thẩm quyền duyệt.
3. Hệ thống mở kỳ, ghi nhật ký; cán bộ sửa số liệu, trình lại.
4. Sau khi duyệt, hệ thống khóa lại kỳ.

**Luồng phụ**

- Cấp có thẩm quyền từ chối: kỳ giữ khóa.

**Tiêu chí chấp nhận**

- UC-DC-26-TC01. Không mở được kỳ khi chưa có duyệt.
- UC-DC-26-TC02. Nhật ký ghi người đề nghị, người duyệt, lý do, số liệu trước và sau.

#### UC-DC-27. Cấu hình biểu mẫu khai báo, khảo sát cho ứng dụng di động

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ soạn nội dung; cán bộ duyệt nội dung |
| Mục đích | Thu thập thông tin từ cán bộ, chiến sĩ mà không phát hành lại ứng dụng. |
| Tiền điều kiện | Cán bộ có vai soạn, duyệt biểu mẫu của đơn vị. |
| Kết quả | Biểu mẫu đã phát hành tới ứng dụng di động; kết quả xem được. |
| Yêu cầu đáp ứng | YC-DC-106, YC-DC-034 |

**Luồng chính**

1. Cán bộ soạn tạo biểu mẫu trên giao diện quản trị: tên, hạn, đối tượng nhận.
2. Thêm trường, chọn loại, đặt bắt buộc, định dạng, danh mục (với trường chọn từ danh mục).
3. Xem trước như trên điện thoại; gửi duyệt.
4. Cán bộ duyệt phát hành; hệ thống gửi biểu mẫu tới phân hệ di động.
5. Cán bộ xem, xuất kết quả.

**Luồng phụ**

- Cán bộ duyệt trả lại kèm lý do.
- Đóng biểu mẫu trước hạn.

**Tiêu chí chấp nhận**

- UC-DC-27-TC01. Biểu mẫu có đủ tám loại trường hiện và gửi được trên ứng dụng đang cài, không cài lại.
- UC-DC-27-TC02. Bên A tự thực hiện bộ thay đổi mẫu dòng 4 trên giao diện quản trị.

## 4. Danh sách thành phần cấu hình được

Căn cứ: đoạn "Giới hạn của chức năng cấu hình" mục I Phụ lục 01 giao Bên B đề xuất danh sách đầy đủ tại BG1.1. Danh sách dưới đây không ít hơn danh sách tối thiểu của Phụ lục 01. Cấu hình là chọn, sắp xếp, bật, tắt và đặt tham số cho thành phần đã lập trình sẵn. Thêm loại bước, phép so sánh, loại trường, công thức mới không thuộc phạm vi cấu hình.

### 4.1. Loại bước xử lý

| Mã | Loại bước | Ý nghĩa |
|---|---|---|
| YC-DC-111 | Trình | Chuyển hồ sơ lên cấp duyệt |
| YC-DC-112 | Duyệt | Chấp thuận, chuyển chặng tiếp |
| YC-DC-113 | Từ chối | Kết thúc hồ sơ ở chặng từ chối, bắt buộc lý do |
| YC-DC-114 | Trả lại | Đưa hồ sơ về chặng trước để sửa, bắt buộc lý do |
| YC-DC-115 | Chuyển tiếp | Chuyển hồ sơ sang đơn vị, người khác xử lý |
| YC-DC-116 | Lấy ý kiến | Gửi hồ sơ tới các đơn vị, người để có ý kiến; ghi từng ý kiến |
| YC-DC-117 | Ký số (ĐK) | Ký số văn bản của hồ sơ khi có dịch vụ theo II.1.1 đ6; trước đó là bước ký, tải bản ký tay |
| YC-DC-118 | Gửi thông báo | Gửi thông báo trên hệ thống, email tới người, vai, đơn vị |
| YC-DC-119 | Nhập, cập nhật dữ liệu | Ghi thêm dữ liệu vào hồ sơ, không đổi chặng (bổ sung của Bên B) |
| YC-DC-120 | Tự động | Bước hệ thống tự làm khi đủ điều kiện hoặc tới hạn (bổ sung của Bên B) |

Thao tác cấu hình trên bước: bật, tắt; sắp xếp; đổi chặng đích; đổi vai trong danh sách vai hợp lệ của bước; đặt điều kiện; đặt tự động; đặt thời hạn; đặt nhắc hạn, chuyển cấp; đổi số cấp duyệt bằng thêm, bớt bước Trình, Duyệt.

### 4.2. Phép điều kiện

| Phép | Áp dụng cho kiểu trường | Ghi chú |
|---|---|---|
| Có giá trị | Mọi kiểu | |
| Chưa có giá trị | Mọi kiểu | |
| Thuộc danh sách giá trị cho trước | Văn bản, lựa chọn, danh mục, số | |
| Trong khoảng | Số, ngày | Cho phép để trống một cận |
| Đủ ý kiến của các cấp theo quy trình | Dựng sẵn | Xét các bước Lấy ý kiến, Duyệt của hồ sơ |
| Quá thời hạn xử lý | Dựng sẵn | Theo hạn của chặng hiện tại |
| Hồ sơ đủ trường bắt buộc | Dựng sẵn | Theo khai báo trường bắt buộc của hồ sơ |

Nhiều điều kiện đơn của một bước được kết hợp theo "và" (đồng thời thỏa mãn).

### 4.3. Trường dùng làm điều kiện

Mỗi loại hồ sơ có danh sách trường dùng làm điều kiện. Danh sách chung cho mọi hồ sơ:

| Trường | Kiểu |
|---|---|
| Loại hồ sơ, loại việc | Lựa chọn |
| Cấp của đơn vị làm chủ hồ sơ | Lựa chọn |
| Độ mật, độ khẩn | Lựa chọn |
| Ngày tạo, ngày trình, hạn xử lý | Ngày |
| Số tiền, số lượng (khi hồ sơ có) | Số |
| Kết quả ý kiến của từng cấp | Lựa chọn |
| Trường dữ liệu nghiệp vụ của hồ sơ có kiểu văn bản, số, ngày, lựa chọn, danh mục | Theo kiểu |

Danh sách trường của từng loại hồ sơ nghiệp vụ được xác định tại BG1.2 (SRS từng mảng) và tra được trên màn Danh mục bước của giao diện quản trị (YC-DC-054). Trường tệp đính kèm, trường lồng nhiều cấp không dùng làm điều kiện.

### 4.4. Loại trường biểu mẫu

| Loại trường | Thuộc tính cấu hình |
|---|---|
| Văn bản (một dòng, nhiều dòng) | Bắt buộc; độ dài tối thiểu, tối đa; mẫu định dạng (số điện thoại, thư điện tử, số định danh) |
| Số | Bắt buộc; giá trị nhỏ nhất, lớn nhất; số chữ số thập phân |
| Ngày | Bắt buộc; khoảng ngày hợp lệ |
| Lựa chọn một giá trị | Bắt buộc; danh sách giá trị |
| Lựa chọn nhiều giá trị | Bắt buộc; danh sách giá trị; số lựa chọn tối thiểu, tối đa |
| Chọn từ danh mục dùng chung | Bắt buộc; danh mục; lọc theo cấp cha |
| Tệp đính kèm | Bắt buộc; định dạng cho phép; dung lượng tối đa; số tệp |
| Ảnh | Bắt buộc; dung lượng tối đa; số ảnh |
| Đánh giá theo thang điểm (bổ sung của Bên B) | Bắt buộc; thang |

### 4.5. Cấu hình bằng tệp theo từng dòng của bảng Danh mục chức năng cấu hình

| Dòng | Chức năng | Cách cấu hình | Yêu cầu |
|---|---|---|---|
| 1 | Quy trình phê duyệt nhiều cấp | Tệp quy trình | YC-DC-044 đến YC-DC-055 |
| 2 | Quy trình, quy tắc theo phiên bản | Tệp quy trình, quy tắc có văn bản căn cứ, ngày hiệu lực | YC-DC-085 đến YC-DC-090 |
| 3 | Giao việc, nhắc hạn, chuyển cấp | Tệp quy trình (thời hạn, nhắc, chuyển cấp, quy tắc giao) | YC-DC-099, YC-DC-100 |
| 4 | Biểu mẫu khai báo, khảo sát trên ứng dụng di động | Giao diện quản trị | YC-DC-106 |
| 5 | Báo cáo định kỳ tự tạo theo lịch | Tệp lịch báo cáo | YC-DC-103 |
| 6 | Báo cáo do AI tự soạn theo lịch | Tệp lịch báo cáo, kết nối AI-7 | YC-DC-105 |
| 7 | Quản trị hệ thống AI | Giao diện quản trị AI (đặc tả tại DQTV-SRS-AI) | — |

## 5. Yêu cầu phi chức năng

Căn cứ: mục IV, VI Phụ lục 01.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-DC-131 | Đáp ứng 3.000 tài khoản nội bộ và 300 người dùng đồng thời. | IV |
| YC-DC-132 | Thao tác thông thường trên Web và API: tối đa 3 giây ở P95. Tra cứu nhiều điều kiện, báo cáo tổng hợp, xuất tệp: tối đa 10 giây ở P95. Đo theo điều kiện tại mục IV. | IV |
| YC-DC-133 | Mức sẵn sàng 99% theo tháng cho phần mềm do Bên B phát triển. | IV |
| YC-DC-134 | Sao lưu và khôi phục: RPO không quá 24 giờ; RTO không quá 04 giờ cho sự cố thuộc phạm vi phần mềm của Bên B; kiểm chứng bằng diễn tập tại BG4.4. | IV |
| YC-DC-135 | Trình duyệt: Chrome, Edge hai phiên bản chính gần nhất; Safari, Firefox phiên bản chính mới nhất tại ngày ký Hợp đồng. Giao diện hiển thị thích ứng với nhiều kích thước màn hình. | IV; BG1.7 |
| YC-DC-136 | Bảo mật đáp ứng TCVN 14423:2026 theo cấp độ được phê duyệt, phần thuộc phạm vi phần mềm (xác thực, mật khẩu, tài khoản, phiên, nhật ký, mã hóa, kiểm tra toàn vẹn, phân quyền dữ liệu); kiểm tra theo OWASP ASVS 5.0 Mức 2 và OWASP API Security Top 10 2023. | IV; VI |
| YC-DC-137 | Mã hóa khi truyền bằng TLS 1.2 trở lên (ưu tiên TLS 1.3); mã hóa dữ liệu nhạy cảm khi lưu; kiểm tra toàn vẹn dữ liệu quan trọng bằng mã băm. | VI |
| YC-DC-138 | Toàn bộ dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định; không gửi ra ngoài lãnh thổ khi chưa có văn bản phê duyệt của Bên A. | IV; III.2.2 |
| YC-DC-139 | Mô hình triển khai, phân vùng mạng, đồng bộ giữa đơn vị và trung tâm, hoạt động khi đơn vị mất kết nối với trung tâm theo phương án Bên A duyệt tại BG1.4, BG1.10. | IV |
| YC-DC-140 | Thành phần chạy tại đơn vị (nếu có) được cập nhật tự động từ trung tâm; bản cập nhật kiểm tra toàn vẹn và chữ ký số trước khi cài; quay về được phiên bản trước; trạng thái phiên bản và tình trạng từng điểm báo về trung tâm. | IV |
| YC-DC-141 | Giao diện, thông báo lỗi, tài liệu bằng tiếng Việt; thông báo lỗi nêu việc người dùng cần làm. | VI |
| YC-DC-142 | Dữ liệu cá nhân xử lý theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định số 356/2025/NĐ-CP; trường chứa dữ liệu cá nhân được đánh dấu tại BG1.5. | VI |
| YC-DC-143 | Hệ thống tiếp tục phục vụ nghiệp vụ khi hệ thống AI, máy chủ thư điện tử hoặc hệ thống bên ngoài không phản hồi; việc gọi hệ ngoài được ghi lại và thử lại, không làm hỏng bước nghiệp vụ. | IV |
| YC-DC-144 | Áp dụng một bộ tệp cấu hình hợp lệ không làm gián đoạn phục vụ quá 5 phút. | I; IV |

## 6. Giao diện với hệ khác

| Mã | Giao diện | Chiều | Cách kết nối | Dữ liệu | Căn cứ |
|---|---|---|---|---|---|
| YC-DC-151 | Phần mềm nội bộ ↔ phân hệ di động | Hai chiều, qua cổng kết nối giữa Internet và mạng nội bộ | Gói có chữ ký số, TLS hai chiều; phía trong chủ động mở kết nối | Tài khoản ứng dụng, hồ sơ cá nhân, danh mục, khóa mã QR, biểu mẫu, tin tức; phản ánh, trạng thái xử lý, điểm danh, yêu cầu dữ liệu cá nhân | II.1.1 đ9; II.1.3 |
| YC-DC-152 | Phần mềm nội bộ ↔ hệ thống AI | Hai chiều | API qua cổng giao tiếp; đăng nhập dùng chung | Văn bản và siêu dữ liệu vào kho AI; câu hỏi, trả lời AI-1; gợi ý phân loại phản ánh AI-3; lịch báo cáo AI-7 | II.1.1 đ6, đ9; III.2.2 |
| YC-DC-153 | Phần mềm nội bộ → nền tảng dữ liệu | Ra (theo lô và gần thời gian thực theo BG2.3) | API, luồng xử lý dữ liệu | Dữ liệu nghiệp vụ, danh mục, nhật ký truy cập | II.1.1 đ9; III.2.1 |
| YC-DC-154 | Phần mềm nội bộ, giao diện quản trị AI, nền tảng dữ liệu ↔ dịch vụ xác thực dùng chung | Hai chiều | OpenID Connect | Đăng nhập, vai, phạm vi | II.1.1 đ1; III.2.3 |
| YC-DC-155 | Phần mềm nội bộ → máy chủ thư điện tử của Bên A | Ra | SMTP có TLS | Email thông báo | II.1.1 đ6 |
| YC-DC-156 | (ĐK) Phần mềm nội bộ ↔ dịch vụ chữ ký số | Hai chiều | Theo chuẩn dịch vụ Bên A bàn giao | Văn bản cần ký, chữ ký, chứng thư | II.1.1 đ6 |
| YC-DC-157 | (ĐK) Phần mềm nội bộ ↔ VNeID, CSDL quốc gia về dân cư | Hai chiều | Theo chuẩn kết nối do Bên A bàn giao (BG2.12); không gọi đồng bộ trong bước nghiệp vụ | Thông tin công dân, định danh | II.1.1 đ11a; III.2.3 |
| YC-DC-158 | Phần mềm nội bộ ↔ nền tảng chia sẻ, điều phối dữ liệu theo Nghị định 278/2025/NĐ-CP và hệ thống qua nền tảng | Hai chiều | Theo chuẩn của nền tảng | Theo đặc tả BG2.12 | III.2.3 |
| YC-DC-159 | Phần mềm nội bộ ↔ tối đa 02 hệ thống bổ sung do Bên A xác định | Theo đặc tả | Theo đặc tả BG2.12 | Theo đặc tả | III.2.3 (iv) |
| YC-DC-160 | Tệp cấu hình ↔ GitLab của Bên A | Lấy từ GitLab, áp dụng bằng lệnh | Git | Tệp quy trình, quy tắc, lịch, tham số, danh mục | I (Cấu hình bằng tệp (d)) |
| YC-DC-161 | Phần mềm nội bộ → hệ thống giám sát, nhật ký tập trung | Ra | Theo thiết kế BG1.11 | Nhật ký ứng dụng, an ninh, chỉ số | BG1.11 |
| YC-DC-162 | Phần mềm nội bộ ↔ kho tệp | Hai chiều | API lưu trữ đối tượng tương thích S3 | Tệp đính kèm, bản quét, văn bản sinh từ mẫu | II.1.1 đ6 |

## 7. Truy vết tới Phụ lục 01

| Điểm Phụ lục 01 | Mã yêu cầu | Ca sử dụng |
|---|---|---|
| II.1.1 đ1 — Tài khoản, SSO, xác thực hai lớp | YC-DC-001 đến YC-DC-013 | UC-DC-01, UC-DC-02 |
| II.1.1 đ2 — Phân quyền theo vai, đơn vị, cấp | YC-DC-014 đến YC-DC-022 | UC-DC-03 |
| II.1.1 đ3 — Cơ cấu tổ chức, đơn vị, cán bộ | YC-DC-023 đến YC-DC-029 | UC-DC-04, UC-DC-05 |
| II.1.1 đ4 — Danh mục dùng chung | YC-DC-030 đến YC-DC-039 | UC-DC-06 đến UC-DC-08 |
| II.1.1 đ5 — Quy trình phê duyệt nhiều cấp; I — Danh mục chức năng cấu hình dòng 1, Giới hạn (a) (b), Cấu hình bằng tệp | YC-DC-040 đến YC-DC-055; YC-DC-111 đến YC-DC-120 | UC-DC-09 đến UC-DC-11 |
| II.1.1 đ6 — Văn bản, tệp, thông báo, email, mẫu, kho AI, ký số | YC-DC-056 đến YC-DC-066 | UC-DC-12 đến UC-DC-15 |
| II.1.1 đ7 — Báo cáo, thống kê, bảng điều khiển | YC-DC-067 đến YC-DC-071 | UC-DC-16 |
| II.1.1 đ8 — Nhật ký hệ thống | YC-DC-072 đến YC-DC-078 | UC-DC-17 |
| II.1.1 đ9 — Cấu hình hệ thống, API gateway | YC-DC-079 đến YC-DC-084 | UC-DC-18, UC-DC-19 |
| II.1.1 đ10 — Quy trình, quy tắc theo phiên bản; I dòng 2 | YC-DC-085 đến YC-DC-090 | UC-DC-20 |
| II.1.1 đ11a — Nhập liệu | YC-DC-091 đến YC-DC-098 | UC-DC-21, UC-DC-22 |
| II.1.1 đ11b — Quy trình tự động; I dòng 3 | YC-DC-099 đến YC-DC-101 | UC-DC-23, UC-DC-24 |
| II.1.1 đ11c — Báo cáo tự động; I dòng 5, 6 | YC-DC-102 đến YC-DC-105 | UC-DC-25, UC-DC-26 |
| II.1.1 đ11d — Không nhập lại | YC-DC-097 | — |
| I dòng 4 — Biểu mẫu trên ứng dụng di động; Giới hạn (c) | YC-DC-106; mục 4.4 | UC-DC-27 |
| IV, VI — Phi chức năng | YC-DC-131 đến YC-DC-144 | — |
| III.2.3 — Tích hợp | YC-DC-151 đến YC-DC-162 | — |

## 8. Nội dung cần Bên A xác nhận

| STT | Nội dung | Yêu cầu liên quan |
|---|---|---|
| 1 | Yếu tố thứ hai khi đăng nhập Web: mã TOTP, chứng thư số trên USB token của hạ tầng chứng thư số Bộ Quốc phòng, hay cả hai. | YC-DC-003 |
| 2 | Thời hạn lưu nhật ký xem dữ liệu nhạy cảm và nhật ký sự kiện an ninh (tối thiểu 12 tháng; Bên B đề xuất 5 năm). | YC-DC-076 |
| 3 | Danh sách dữ liệu nhạy cảm phải ghi nhật ký khi xem (mục 3.8 là danh sách đề xuất). | YC-DC-073 |
| 4 | Cấp có thẩm quyền duyệt mở lại kỳ báo cáo đã khóa, theo từng mẫu báo cáo. | YC-DC-104 |
| 5 | Đề xuất thay đổi CR-05 về tổ chức kho văn bản AI theo hai vùng mạng. | YC-DC-064 |
| 6 | Đề xuất thay đổi CR-07 về nơi cấu hình khảo sát, nội dung ứng dụng di động (dòng 4). | YC-DC-106 |
| 7 | Danh sách loại hồ sơ cần mẫu nhập Excel (Phụ lục C là danh sách đề xuất). | YC-DC-091 |
| 8 | Nguồn bảng mã chính thức cho danh mục trình độ, dân tộc, tôn giáo, đơn vị hành chính (Phụ lục B). | YC-DC-035 |

## Phụ lục A. Danh sách vai theo cấp

| Cấp | Vai | Chức trách |
|---|---|---|
| Xã | AC-CHT | Chỉ huy trưởng Ban CHQS cấp xã — trình, đối chiếu, ra lệnh, duyệt |
| Xã | AC-CTV | Chính trị viên — bình xét, lập hồ sơ, trình khen thưởng |
| Xã | AC-TLQL | Trợ lý Quân lực — hồ sơ chiến sĩ, chế độ, tài khoản ứng dụng di động |
| Xã | AC-TLTH | Trợ lý Tác huấn — huấn luyện, điều động |
| Xã | AC-NVQK | Nhân viên Quân lực, quân khí kiêm thủ kho — trang bị, phương tiện |
| Xã | AC-NVVT | Nhân viên Văn thư, công nghệ thông tin |
| Xã | AC-NVTC | Nhân viên Tài chính kiêm hậu cần |
| Tỉnh | AC-BCHt | Bộ CHQS cấp tỉnh — phê duyệt kế hoạch, nhất trí điều động |
| Tỉnh | AC-BDQt | Ban (Phòng) Dân quân tự vệ, Bộ CHQS cấp tỉnh — soạn kế hoạch, giao chỉ tiêu |
| Tỉnh | AC-TCt | Cán bộ tài chính Bộ CHQS cấp tỉnh |
| Tỉnh | AC-TCT | Cơ quan tài chính cấp trên — thẩm định, duyệt quyết toán cấp xã |
| Tỉnh | AC-CTT | Chủ tịch UBND cấp tỉnh |
| Tỉnh | AC-PCTt | Phòng Chính trị Bộ CHQS cấp tỉnh — thi đua khen thưởng |
| Tỉnh | AC-NVVTt | Văn thư Bộ CHQS cấp tỉnh |
| Tỉnh | AC-CUYt | Chính ủy Bộ CHQS cấp tỉnh |
| Tỉnh | AC-NVQKt | Nhân viên kho Phòng Hậu cần – Kỹ thuật Bộ CHQS tỉnh |
| Quân khu | AC-PDQqk | Phòng Dân quân tự vệ quân khu |
| Quân khu | AC-TLqk | Tư lệnh quân khu |
| Quân khu | AC-CCTqk | Cục Chính trị quân khu — đơn thư gửi quân khu |
| Quân khu | AC-NVVTqk | Văn thư quân khu |
| Quân khu | AC-CUYqk | Chính ủy quân khu |
| Trung ương | AC-CUC | Cục Dân quân tự vệ — tổng hợp toàn quốc |
| Trung ương | AC-PKH | Phòng Kế hoạch tổng hợp, Cục DQTV |
| Trung ương | AC-BCTc | Ban Chính trị, Cục DQTV — đơn thư gửi Cục |
| Trung ương | AC-NVVTc | Văn thư Cục DQTV |
| Trung ương | AC-CUYc | Chính ủy Cục DQTV |
| Trung ương | AC-BQP | Cấp thẩm quyền Bộ Quốc phòng, Nhà nước |
| Trung ương | AC-QTHT | Quản trị hệ thống — cấu hình, không làm nghiệp vụ |
| Trung ương | AC-QTAI | Quản trị AI — không làm nghiệp vụ |
| Trung ương | AC-QTKT | Quản trị kho tri thức AI |
| Ban CHQS cơ quan, tổ chức | AC-CHTcq, AC-PCHTcq, AC-CTVcq | Chỉ huy trưởng, Phó chỉ huy trưởng, Chính trị viên |
| Ban CHQS bộ, ngành | AC-CHTbn, AC-PCHTbn, AC-CTVbn | Chỉ huy trưởng, Phó chỉ huy trưởng, Chính trị viên |
| Đơn vị khác | AC-CHKV | Thủ trưởng đơn vị (lữ đoàn, trung đoàn…) |
| Đơn vị khác | AC-CSDV, AC-NVCS | Cơ sở động viên công nghiệp (báo thay đổi; chỉ xem) |
| Đơn vị khác | AC-TTGD, AC-NVVTgd | Trung tâm GDQP&AN; văn thư trung tâm |

Danh sách vai là cấu hình; Bên A thêm, đổi vai theo YC-DC-020.

## Phụ lục B. Danh mục chi tiết

Mỗi danh mục tuân theo quy tắc tại mục 3.4 (YC-DC-030 đến YC-DC-038). Danh mục có bảng mã của cơ quan nhà nước dùng đúng bảng mã đó; giá trị của danh mục luật định kèm văn bản căn cứ và ngày hiệu lực. Danh mục trong tài liệu phân tích nghiệp vụ và SRS từng mảng (BG1.2) được bổ sung vào bảng này theo cùng cách.

| Mã danh mục | Danh mục | Nhóm (Phụ lục 01) | Cấp ban hành | Nguồn mã, căn cứ | Cấp dưới được bổ sung |
|---|---|---|---|---|---|
| DM-HC-01 | Đơn vị hành chính cấp tỉnh, cấp xã, thôn (kèm lịch sử sáp nhập, chia tách) | Hành chính và tổ chức | Trung ương | Bảng mã đơn vị hành chính do cơ quan nhà nước có thẩm quyền ban hành; tên gọi thôn theo Luật DQTV 2019 Đ.2 k2 | Không |
| DM-HC-02 | Cơ quan quân sự các cấp (Cục, quân khu, Bộ CHQS tỉnh, Ban CHQS xã, Ban CHQS bộ ngành, cơ quan, tổ chức) | Hành chính và tổ chức | Trung ương | Văn bản tổ chức của Bộ Quốc phòng | Không |
| DM-HC-03 | Cơ quan, tổ chức có tự vệ; loại cơ quan, tổ chức; chủ thể tổ chức lực lượng | Hành chính và tổ chức | Trung ương; tỉnh bổ sung cơ quan, tổ chức trên địa bàn | Luật DQTV 2019 Đ.2 k1 | Tỉnh |
| DM-HC-04 | Đơn vị DQTV theo cấp tổ chức (tiểu đội, trung đội, đại đội, tiểu đoàn…); thành phần, binh chủng | Hành chính và tổ chức | Trung ương | Luật DQTV 2019 Đ.6, Đ.15 | Không |
| DM-HC-05 | Cấp quản lý | Hành chính và tổ chức | Trung ương | Bên B đề xuất theo mục 3.3 | Không |
| DM-CN-01 | Chức vụ DQTV | Con người | Trung ương | Luật DQTV 2019 Đ.19 k2; Nghị định 72/2020/NĐ-CP Đ.7 (sửa đổi) | Không |
| DM-CN-02 | Cấp bậc, chức vụ cán bộ quân sự | Con người | Trung ương | Luật Sĩ quan QĐND Việt Nam; văn bản của Bộ Quốc phòng | Không |
| DM-CN-03 | Thành phần DQTV | Con người | Trung ương | Luật DQTV 2019 Đ.6 | Không |
| DM-CN-04 | Trình độ học vấn, chuyên môn | Con người | Trung ương | Bảng mã của cơ quan nhà nước có thẩm quyền | Không |
| DM-CN-05 | Dân tộc | Con người | Trung ương | Danh mục các dân tộc Việt Nam do cơ quan thống kê nhà nước ban hành | Không |
| DM-CN-06 | Tôn giáo | Con người | Trung ương | Danh mục tôn giáo do cơ quan quản lý nhà nước về tôn giáo công nhận | Không |
| DM-CN-07 | Tình trạng hồ sơ | Con người | Trung ương | Bên B đề xuất theo quy trình quản lý hồ sơ | Không |
| DM-VD-01 | Hình thức tuyển chọn | Vòng đời DQTV | Trung ương | Luật DQTV 2019 | Không |
| DM-VD-02 | Lý do tạm hoãn; lý do miễn thực hiện nghĩa vụ; lý do miễn đăng ký; hoàn cảnh cần xác nhận của Chủ tịch UBND cấp xã | Vòng đời DQTV | Trung ương | Luật DQTV 2019 Đ.9 k1, Đ.11 k1, k2 | Không |
| DM-VD-03 | Lý do thôi thực hiện nghĩa vụ trước thời hạn; lý do đưa ra khỏi danh sách DQTV | Vòng đời DQTV | Trung ương | Luật DQTV 2019 Đ.12 k1, k2 | Không |
| DM-VD-04 | Trạng thái nghĩa vụ | Vòng đời DQTV | Trung ương | Luật DQTV 2019 | Không |
| DM-HL-01 | Chương trình, nội dung huấn luyện | Huấn luyện và hoạt động | Trung ương; tỉnh bổ sung nội dung | Văn bản huấn luyện của Bộ Quốc phòng | Tỉnh |
| DM-HL-02 | Hình thức hoạt động, nhiệm vụ; lĩnh vực phối hợp; loại thảm họa, sự cố | Huấn luyện và hoạt động | Trung ương | Luật DQTV 2019 Đ.31; Nghị định 02/2020/NĐ-CP | Không |
| DM-HL-03 | Loại diễn tập | Huấn luyện và hoạt động | Trung ương | Văn bản về diễn tập của Bộ Quốc phòng | Không |
| DM-HL-04 | Kết quả, xếp loại | Huấn luyện và hoạt động | Trung ương | Văn bản huấn luyện của Bộ Quốc phòng | Không |
| DM-CĐ-01 | Chế độ chính sách, phụ cấp; định mức chi | Chế độ và thi đua | Trung ương; tỉnh quy định mức trong khung | Luật DQTV 2019 Đ.34, Đ.35; Nghị định 72/2020/NĐ-CP (sửa đổi) | Tỉnh (mức) |
| DM-CĐ-02 | Hình thức khen thưởng; danh hiệu thi đua | Chế độ và thi đua | Trung ương | Văn bản về thi đua, khen thưởng trong Bộ Quốc phòng | Không |
| DM-CĐ-03 | Hình thức kỷ luật; thẩm quyền xử lý kỷ luật | Chế độ và thi đua | Trung ương | Luật DQTV 2019 Đ.48; văn bản hướng dẫn của Bộ Quốc phòng | Không |
| DM-TB-01 | Loại trang bị; loại vật chất | Trang bị | Trung ương; tỉnh bổ sung chủng loại | Văn bản bảo đảm vật chất của Bộ Quốc phòng | Tỉnh |
| DM-TB-02 | Tình trạng trang bị | Trang bị | Trung ương | Bên B đề xuất theo quy trình quản lý trang bị | Không |
| DM-TB-03 | Hình thức cấp phát, thu hồi; đối tượng cấp phát trang phục | Trang bị | Trung ương | Nghị định 72/2020/NĐ-CP Phụ lục II | Không |
| DM-GD-01 | Đối tượng bồi dưỡng kiến thức quốc phòng và an ninh | Giáo dục quốc phòng và an ninh | Trung ương | Luật Giáo dục quốc phòng và an ninh; văn bản hướng dẫn | Không |
| DM-GD-02 | Loại khóa học | Giáo dục quốc phòng và an ninh | Trung ương | Văn bản hướng dẫn GDQP&AN | Không |
| DM-GD-03 | Cơ sở giáo dục; trung tâm GDQP&AN | Giáo dục quốc phòng và an ninh | Trung ương; tỉnh bổ sung cơ sở trên địa bàn | Danh sách do cơ quan có thẩm quyền công bố | Tỉnh |
| DM-GD-04 | Loại chứng chỉ | Giáo dục quốc phòng và an ninh | Trung ương | Văn bản hướng dẫn GDQP&AN | Không |
| DM-VB-01 | Loại văn bản | Văn bản và báo cáo | Trung ương | Nghị định 30/2020/NĐ-CP | Không |
| DM-VB-02 | Cơ quan ban hành | Văn bản và báo cáo | Trung ương; cấp dưới bổ sung | Bên B đề xuất | Tỉnh, xã |
| DM-VB-03 | Lĩnh vực | Văn bản và báo cáo | Trung ương | Bên B đề xuất | Không |
| DM-VB-04 | Mẫu báo cáo | Văn bản và báo cáo | Trung ương | Văn bản quy định chế độ báo cáo; tài liệu phân tích nghiệp vụ | Không |
| DM-VB-05 | Kỳ báo cáo (tuần, tháng, quý, 6 tháng, năm, giai đoạn) và cửa sổ số liệu | Văn bản và báo cáo | Trung ương | Văn bản quy định chế độ báo cáo | Không |
| DM-PA-01 | Loại phản ánh, kiến nghị, khiếu nại, tố cáo | Phản ánh và AI | Trung ương | Luật Khiếu nại; Luật Tố cáo; quy định tiếp nhận phản ánh, kiến nghị | Không |
| DM-PA-02 | Mức độ khẩn | Phản ánh và AI | Trung ương | Bên B đề xuất | Không |
| DM-PA-03 | Nhóm chủ đề AI được phép trả lời (xem đề xuất thay đổi CR-04) | Phản ánh và AI | Trung ương | Bên A cung cấp | Không |
| DM-TS-01 | Tham số thời hạn, ngưỡng cảnh báo, thời hạn phục vụ, độ tuổi | Tham số và lịch | Trung ương; tỉnh đặt trong khung | Luật DQTV 2019 và văn bản hướng dẫn | Tỉnh (trong khung) |
| DM-TS-02 | Lịch ngày nghỉ lễ theo năm | Tham số và lịch | Trung ương | Bộ luật Lao động; thông báo nghỉ lễ hằng năm | Không |

## Phụ lục C. Loại hồ sơ có mẫu nhập Excel (đề xuất)

| STT | Loại hồ sơ |
|---|---|
| 1 | Danh sách công dân trong độ tuổi (từ dữ liệu dân cư do Công an cung cấp) |
| 2 | Hồ sơ cán bộ, chiến sĩ DQTV hiện có (khởi tạo hiện trạng) |
| 3 | Đơn vị DQTV và biên chế |
| 4 | Lực lượng đóng quân trên địa bàn |
| 5 | Cơ sở động viên công nghiệp |
| 6 | Trang bị và tình trạng |
| 7 | Kết quả huấn luyện, điểm danh |
| 8 | Học viên, chứng chỉ GDQP&AN |
| 9 | Mục danh mục dùng chung |
