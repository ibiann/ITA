# ĐẶC TẢ YÊU CẦU PHẦN MỀM — ỨNG DỤNG DI ĐỘNG CHO TOÀN QUÂN

**Hệ thống Dân quân tự vệ — Hợp đồng số 01/2026/HĐKT/LANCS-DQA**

| | |
|---|---|
| **Mã tài liệu** | DQTV-SRS-MOB-v1.0 |
| **Hạng mục bàn giao** | BG1.3 (Phụ lục 01, mục VIII.A) |
| **Phạm vi** | Ứng dụng di động cho toàn quân (iOS và Android) và phần máy chủ, phần quản trị phục vụ ứng dụng — Phụ lục 01 mục II.1.3 |
| **Phiên bản** | 1.0 |
| **Ngày ban hành** | 10/12/2026 (cập nhật 15/12/2026) |
| **Người lập** | |
| **Người kiểm tra** | |
| **Người phê duyệt** | |

**Lịch sử thay đổi**

| Phiên bản | Ngày | Nội dung thay đổi | Người lập |
|---|---|---|---|
| 1.0 | 10/12/2026 | Bản đầu | |
| 1.0 | 15/12/2026 | Thông báo đẩy chỉ báo "Có thông báo mới" theo đúng Phụ lục 01; bỏ đề xuất thay đổi CR-06 (Bên B đã rút) | |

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
    - 3.1\. Đăng ký, đăng nhập và xác thực người dùng
    - 3.2\. Chính sách quyền riêng tư, đồng ý và rút lại sự đồng ý
    - 3.3\. Tra cứu thông tin, tin tức, thông báo; thông báo đẩy
    - 3.4\. Gửi thông tin, phản ánh, kiến nghị; theo dõi kết quả xử lý
    - 3.5\. Trợ lý AI hỏi đáp (AI-2)
    - 3.6\. Quản lý nội dung ứng dụng từ phía Phần mềm nội bộ
    - 3.7\. Hành vi khi mất kết nối mạng
    - 3.8\. Giảm thao tác cho người dùng
    - 3.9\. Quản lý phiên bản ứng dụng và API
    - 3.10\. Quyền truy cập thiết bị và bảo vệ dữ liệu trên thiết bị
- 4\. Yêu cầu phi chức năng
- 5\. Giao diện với hệ khác
- 6\. Truy vết tới Phụ lục 01
- 7\. Nội dung cần Bên A xác nhận

---

## 1. Giới thiệu

### 1.1. Mục đích

Tài liệu đặc tả yêu cầu phần mềm của Ứng dụng di động cho toàn quân thuộc Hạng mục 1 của Hệ thống Dân quân tự vệ (Hệ thống DQTV). Tài liệu dùng để:

- Bên A phê duyệt danh sách chức năng chi tiết của ứng dụng di động theo mục VIII, IX Phụ lục 01;
- làm căn cứ thiết kế (BG1.4, BG1.8, BG1.12), kiểm thử (BG1.14 đến BG1.17) và nghiệm thu;
- làm điểm gốc của ma trận truy vết yêu cầu (BG1.18).

### 1.2. Phạm vi

Ứng dụng di động phục vụ cán bộ, chiến sĩ toàn quân trên iOS và Android. Phạm vi gồm:

- ứng dụng cài trên thiết bị di động;
- máy chủ phân hệ di động đặt ở vùng Internet, phục vụ ứng dụng qua API;
- phần quản trị nội dung, tài khoản và cấu hình của ứng dụng, thực hiện từ phía Phần mềm nội bộ;
- kết nối giữa phân hệ di động và Phần mềm nội bộ, hệ thống AI, dịch vụ thông báo đẩy.

Ngoài phạm vi tài liệu này:

- nghiệp vụ xử lý phản ánh, kiến nghị trên Phần mềm nội bộ (đặc tả tại BG1.2);
- tài khoản, phân quyền, danh mục dùng chung, bộ dựng biểu mẫu phía Phần mềm nội bộ (đặc tả tại BG1.1, DQTV-SRS-DC);
- nội dung trả lời và đánh giá chất lượng của trợ lý AI (đặc tả tại BG2.6, DQTV-SRS-AI); tài liệu này chỉ nêu phần hiển thị và tương tác trên ứng dụng;
- nội dung chính sách quyền riêng tư (BG1.13, DQTV-PRIV-MOB); tài liệu này nêu chức năng hiển thị, lấy, ghi nhận, rút lại sự đồng ý và tiếp nhận yêu cầu của chủ thể dữ liệu.

### 1.3. Người đọc

Cán bộ thẩm định của Bên A; nhóm thiết kế, phát triển, kiểm thử của Bên B; đơn vị vận hành.

### 1.4. Thuật ngữ

| Thuật ngữ | Giải thích |
|---|---|
| Ứng dụng | Ứng dụng di động cho toàn quân của Hệ thống DQTV, cài trên iOS và Android |
| Máy chủ phân hệ di động | Máy chủ đặt ở vùng Internet, phục vụ ứng dụng qua API; không phải Phần mềm nội bộ |
| Phần mềm nội bộ | Phân hệ dùng chung và Phân hệ 03 mảng công tác, chạy trong mạng nội bộ |
| Người dùng | Cán bộ, chiến sĩ được cấp tài khoản ứng dụng |
| Cán bộ quản lý tài khoản | Cán bộ được giao cấp, khóa, thu hồi tài khoản ứng dụng của đơn vị mình trên Phần mềm nội bộ |
| Cán bộ quản lý nội dung | Cán bộ được giao soạn, duyệt, đăng tin tức, thông báo, biểu mẫu, khảo sát |
| Thông báo đẩy (push notification) | Tin ngắn do hệ điều hành hiển thị trên thiết bị khi ứng dụng không mở, gửi qua dịch vụ APNs (Apple) và FCM (Google) |
| Sinh trắc học | Vân tay hoặc nhận diện khuôn mặt do hệ điều hành kiểm tra |
| TOTP | Mã dùng một lần theo thời gian, sinh bởi ứng dụng xác thực; yếu tố thứ hai khi đăng nhập |
| Hàng chờ gửi | Nơi ứng dụng giữ phản ánh, kiến nghị, lượt điểm danh chưa gửi được khi mất kết nối, để tự gửi lại |
| Kho bảo mật của hệ điều hành | Keychain (iOS), Keystore (Android): nơi giữ khóa và thẻ đăng nhập |
| VNeID | Ứng dụng định danh điện tử quốc gia |
| Chủ thể dữ liệu | Người có dữ liệu cá nhân được xử lý, theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 |

### 1.5. Quy ước trong tài liệu

- **Mã yêu cầu** có dạng `YC-MOB-nnn`. Mỗi mã là một yêu cầu kiểm thử được. Ma trận truy vết (BG1.18) và bộ ca kiểm thử (BG1.14) trỏ tới mã này. Danh sách mã có ở tệp XLSX đi kèm.
- **Mã ca sử dụng** có dạng `UC-MOB-nn`. Mỗi ca sử dụng nêu tác nhân, tiền điều kiện, luồng chính, luồng phụ và tiêu chí chấp nhận. Tiêu chí chấp nhận có mã `UC-MOB-nn-TCmm`.
- Cột **Căn cứ** chỉ điểm của Phụ lục 01 mà yêu cầu chi tiết hóa. Ví dụ "II.1.1 đ5" là mục II.1.1, gạch đầu dòng thứ 5; "I-CH" là đoạn "Danh mục chức năng cấu hình" và các đoạn đi kèm tại mục I; "IV" là bảng yêu cầu phi chức năng.
- **(ĐK)**: yêu cầu có điều kiện theo Phụ lục 01. Yêu cầu bắt buộc khi điều kiện nêu tại đó xảy ra.
- "Phải" là bắt buộc. Mọi yêu cầu trong tài liệu là bắt buộc, trừ yêu cầu ghi (ĐK).
- Tài liệu chi tiết hóa, không thu hẹp yêu cầu của Phụ lục 01. Khi có khác biệt, Phụ lục 01 được áp dụng. Chỗ có đề xuất thay đổi theo sổ BG0.7 được ghi "xem đề xuất thay đổi"; khi chưa được Bên A chấp thuận bằng văn bản, yêu cầu theo câu chữ Phụ lục 01.

### 1.6. Tài liệu căn cứ

| Tài liệu | Nội dung dùng |
|---|---|
| Phụ lục 01 kèm Hợp đồng số 01/2026/HĐKT/LANCS-DQA | Mục I (cấu hình), II.1.3, III.2.2 (AI-2, AI-4), III.2.3, IV, VI, VIII (BG1.3, BG1.13) |
| Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15; Nghị định số 356/2025/NĐ-CP | Đồng ý, rút đồng ý, quyền của chủ thể dữ liệu |
| TCVN 14423:2026; OWASP MASVS 2.1.0 hồ sơ MAS-L2 | Yêu cầu bảo mật ứng dụng di động |
| Luật Khiếu nại, Luật Tố cáo | Trường thông tin bắt buộc, rút đơn, giữ bí mật người tố cáo |
| DQTV-SRS-DC-v1.0 (BG1.1) | Tài khoản, phân quyền, danh mục, bộ dựng biểu mẫu phía Phần mềm nội bộ |
| DQTV-CR-CHUNG-v1.0 (BG0.7) | Đề xuất thay đổi CR-02 đến CR-05 liên quan tới AI; CR-07 (trang quản trị nội dung của phân hệ di động) |
| Ý kiến của Bên A về thiết kế ứng dụng di động ngày 03/11/2026 | Yêu cầu làm rõ đã đưa vào tài liệu này |

## 2. Mô tả chung

### 2.1. Bối cảnh

Ứng dụng là kênh của cán bộ, chiến sĩ tới Hệ thống DQTV. Ứng dụng chạy trên Internet. Phần mềm nội bộ chạy trong mạng nội bộ. Hai vùng mạng chỉ trao đổi qua cổng kết nối thiết kế theo TCVN 14423:2026 (BG1.4, BG1.10):

- ứng dụng chỉ gọi máy chủ phân hệ di động và dịch vụ trợ lý AI dành cho ứng dụng; không gọi thẳng Phần mềm nội bộ;
- dữ liệu đi giữa hai vùng theo gói có chữ ký, kiểm tính toàn vẹn; phía mạng nội bộ là bên chủ động mở kết nối;
- dữ liệu nghiệp vụ gốc (hồ sơ, danh mục, kết quả xử lý) nằm ở Phần mềm nội bộ; phân hệ di động giữ bản sao cần cho ứng dụng, có thời hạn lưu.

### 2.2. Tác nhân

| Tác nhân | Mô tả |
|---|---|
| Người dùng | Cán bộ, chiến sĩ có tài khoản ứng dụng; dùng các chức năng tra cứu, phản ánh, hỏi đáp, khai báo, điểm danh |
| Cán bộ quản lý tài khoản | Cán bộ cấp xã (Trợ lý Quân lực, Chỉ huy trưởng Ban CHQS cấp xã) hoặc cán bộ được giao ở đơn vị khác; cấp, khóa, mở khóa, cấp lại mã, thu hồi tài khoản trên Phần mềm nội bộ |
| Cán bộ soạn nội dung | Cán bộ được giao soạn tin tức, thông báo, biểu mẫu khai báo, khảo sát ở cấp xã, tỉnh, quân khu, Cục |
| Cán bộ duyệt nội dung | Chỉ huy cùng cấp với cán bộ soạn; duyệt, đăng, gỡ nội dung |
| Cán bộ xử lý phản ánh | Cán bộ của phân hệ nghiệp vụ nhận và xử lý phản ánh, kiến nghị trên Phần mềm nội bộ (BG1.2) |
| Cán bộ phụ trách huấn luyện | Cán bộ tạo mã QR điểm danh của buổi huấn luyện và xác nhận kết quả điểm danh |
| Quản trị viên | Cán bộ Bên A cấu hình phiên bản tối thiểu, phiên bản chính sách, dịch vụ thông báo đẩy |
| Hệ thống AI | Trợ lý hỏi đáp AI-2 (Hạng mục 2) |
| Dịch vụ thông báo đẩy | APNs của Apple, FCM của Google, hoặc dịch vụ được Bên A phê duyệt tại BG1.4 |
| VNeID (ĐK) | Hệ thống định danh điện tử quốc gia, khi kết nối tại mục III.2.3 sẵn sàng |

### 2.3. Ràng buộc

- Công nghệ: Flutter, một mã nguồn cho iOS và Android. Không dùng React Native khi chưa có văn bản chấp thuận của Bên A. Lựa chọn ghi tại BG1.4.
- Hệ điều hành: iOS 16 trở lên; Android 10 trở lên.
- Phát hành qua App Store, Google Play hoặc kênh phân phối do Bên A chỉ định; tài khoản kho ứng dụng do Bên A tạo.
- Dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định. Không gửi dữ liệu cá nhân, dữ liệu nghiệp vụ ra ngoài lãnh thổ Việt Nam khi chưa có văn bản phê duyệt của Bên A (mục III.2.2).
- Dữ liệu cá nhân được bảo vệ theo Điều 10 Hợp đồng và Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15.
- Ứng dụng không thu thập, không hiển thị dân tộc, tôn giáo của người dùng.

### 2.4. Giả định và phụ thuộc

| Nội dung | Bên cung cấp | Ảnh hưởng |
|---|---|---|
| Văn bản quyết định phương thức định danh (trước 30/10/2026) | Bên A | Bên A đã chọn VNeID là phương thức chính thức. Khi chưa có kết nối, ứng dụng dùng tài khoản do quản trị viên cấp |
| Quyền kết nối, tài liệu kỹ thuật, môi trường thử VNeID | Bên A (mục III.2.3) | Thời điểm chuyển sang VNeID |
| Phê duyệt dịch vụ thông báo đẩy tại BG1.4; tài khoản Apple Developer, Google Firebase | Bên A | Thời điểm bật thông báo đẩy |
| Tài khoản App Store, Google Play; khóa ký ứng dụng | Bên A | Phát hành bản cài |
| Danh sách người dùng và đơn vị | Bên A, qua Phần mềm nội bộ | Cấp tài khoản |

## 3. Yêu cầu chức năng

### 3.1. Đăng ký, đăng nhập và xác thực người dùng

Căn cứ: II.1.3 đ1, đ7 (sinh trắc học); III.2.3; IV (bảo mật). Ứng dụng dùng tạm tài khoản do quản trị viên cấp cho tới khi kết nối VNeID sẵn sàng; khi có kết nối, chuyển sang VNeID là phương thức chính thức.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-001 | Tài khoản ứng dụng được cấp từ Phần mềm nội bộ cho người có hồ sơ cán bộ, chiến sĩ đang tham gia. Mỗi người tối đa một tài khoản. Người dùng không tự đăng ký tài khoản khi chưa có định danh qua VNeID. | II.1.3 đ1 |
| YC-MOB-002 | Khi cấp tài khoản, hệ thống sinh tên đăng nhập và mã kích hoạt dùng một lần, có hạn (mặc định 7 ngày, quản trị viên cấu hình). Mã kích hoạt chỉ hiện một lần cho cán bộ cấp. Quá hạn chưa kích hoạt thì tài khoản bị tạm khóa tới khi được cấp lại mã. | II.1.3 đ1 |
| YC-MOB-003 | Lần đăng nhập đầu: người dùng nhập tên đăng nhập và mã kích hoạt, đặt mật khẩu mới, thiết lập yếu tố xác thực thứ hai (TOTP). Hệ thống chỉ cấp phiên sau khi đủ ba bước. | II.1.3 đ1; II.1.1 đ1 |
| YC-MOB-004 | Đăng nhập bằng mật khẩu luôn kèm yếu tố xác thực thứ hai. Sinh trắc học không được tính là yếu tố thứ hai. | II.1.1 đ1; IV |
| YC-MOB-005 | Chính sách mật khẩu theo OWASP ASVS 5.0 Mức 2: tối thiểu 12 ký tự; cho phép tới 64 ký tự trở lên; chặn mật khẩu nằm trong danh sách đã lộ hoặc phổ biến; không ép quy tắc ghép ký tự. | IV; VI |
| YC-MOB-006 | Chống dò mật khẩu: tăng dần thời gian chờ sau mỗi lần sai; khóa tạm sau 5 lần sai trong 24 giờ; báo lỗi giống nhau dù tên đăng nhập có hay không tồn tại; giới hạn tần suất yêu cầu đăng nhập và đặt lại mật khẩu. | IV; VI |
| YC-MOB-007 | Đăng nhập bằng sinh trắc học sau lần đăng nhập đầu, do người dùng tự bật. Sinh trắc học mở khóa thẻ đăng nhập giữ trong kho bảo mật của hệ điều hành. Ứng dụng không nhận, không lưu dữ liệu sinh trắc. Khi tập vân tay, khuôn mặt trên thiết bị thay đổi, sinh trắc học bị vô hiệu và người dùng phải đăng nhập lại. | II.1.3 đ7 |
| YC-MOB-008 | Mã PIN 6 số do người dùng đặt sau lần đăng nhập đầu, dùng để mở khóa ứng dụng và xác nhận thao tác quan trọng (gửi, rút phản ánh; đề nghị sửa thông tin). Nhập sai PIN nhiều lần bị chờ tăng dần; sai 5 lần liên tiếp ở màn khóa thì phải đăng nhập lại đầy đủ. | II.1.3 đ1; IV |
| YC-MOB-009 | Phiên làm việc: ứng dụng tự khóa khi không thao tác 15 phút hoặc khi chuyển xuống nền; mở khóa bằng PIN hoặc sinh trắc. Sau 2 giờ kể từ lần đăng nhập đầy đủ, phải đăng nhập lại. Các mốc thời gian do quản trị viên cấu hình. | IV; VI |
| YC-MOB-010 | Thẻ truy cập sống ngắn và chỉ giữ trong bộ nhớ; thẻ làm mới giữ trong kho bảo mật, đổi mới sau mỗi lần dùng. | IV; VI |
| YC-MOB-011 | Người dùng xem danh sách thiết bị đang đăng nhập và đăng xuất các thiết bị khác. Khi cán bộ khóa hoặc thu hồi tài khoản, mọi phiên của tài khoản kết thúc ngay, kể cả thẻ còn hạn. | IV; VI |
| YC-MOB-012 | Đăng xuất: kết thúc phiên trên máy chủ, gỡ đăng ký nhận thông báo đẩy của thiết bị, xóa dữ liệu của tài khoản trên thiết bị theo YC-MOB-099. | II.1.3 đ9; IV |
| YC-MOB-013 | Quên mật khẩu, mất thiết bị xác thực: người dùng liên hệ cán bộ quản lý tài khoản để được cấp lại mã kích hoạt. Ứng dụng hiện hướng dẫn này ở màn đăng nhập. | II.1.3 đ1 |
| YC-MOB-014 | (ĐK) Đăng nhập, kích hoạt tài khoản qua VNeID khi kết nối tại mục III.2.3 sẵn sàng. Tài khoản VNeID được đối chiếu với hồ sơ trên Phần mềm nội bộ theo số định danh cá nhân; không có hồ sơ khớp thì không cấp phiên. Trước khi có kết nối, luồng VNeID chạy được với dịch vụ giả lập. | II.1.3 đ1; III.2.3 |
| YC-MOB-015 | Khi chuyển sang VNeID, tài khoản đã cấp được liên kết với định danh VNeID mà không mất dữ liệu của người dùng. Quản trị viên chọn chế độ: chỉ tài khoản cấp, cả hai, chỉ VNeID. | II.1.3 đ1; III.2.3 |

#### UC-MOB-01. Kích hoạt tài khoản và đăng nhập lần đầu

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng |
| Mục đích | Người dùng bắt đầu dùng ứng dụng bằng tài khoản được cấp. |
| Tiền điều kiện | Cán bộ quản lý tài khoản đã cấp tài khoản và giao tên đăng nhập, mã kích hoạt. Ứng dụng đã cài và đạt phiên bản tối thiểu. |
| Kết quả | Tài khoản ở trạng thái đang dùng; người dùng đã có mật khẩu, TOTP, PIN, đã đồng ý chính sách quyền riêng tư. |
| Yêu cầu đáp ứng | YC-MOB-001, YC-MOB-002, YC-MOB-003, YC-MOB-004, YC-MOB-005, YC-MOB-008, YC-MOB-064 |

**Luồng chính**

1. Người dùng mở ứng dụng. Ứng dụng kiểm tra phiên bản (UC-MOB-16).
2. Người dùng nhập tên đăng nhập và mã kích hoạt.
3. Hệ thống kiểm tra mã còn hạn, buộc đặt mật khẩu mới theo chính sách.
4. Hệ thống hướng dẫn thiết lập TOTP; người dùng nhập mã TOTP đầu tiên để xác nhận.
5. Ứng dụng hiện chính sách quyền riêng tư (UC-MOB-04); người dùng đồng ý.
6. Người dùng đặt PIN 6 số, nhập lại để xác nhận.
7. Ứng dụng giải thích và xin quyền nhận thông báo.
8. Hệ thống ghi tài khoản sang trạng thái đang dùng, báo Phần mềm nội bộ; ứng dụng mở trang chủ.

**Luồng phụ**

- Mã kích hoạt sai: báo lỗi chung, không nói rõ sai tên hay sai mã; tính vào số lần sai.
- Mã kích hoạt quá hạn: báo hết hạn, hướng dẫn liên hệ cán bộ quản lý tài khoản để cấp lại.
- Mật khẩu mới không đạt chính sách: nêu điều kiện chưa đạt, cho nhập lại.
- Người dùng không đồng ý chính sách: đăng xuất, không lưu dữ liệu nào ngoài lần từ chối.
- Người dùng từ chối quyền nhận thông báo: vẫn dùng được ứng dụng, tin mới xem trong mục Thông báo.

**Tiêu chí chấp nhận**

- UC-MOB-01-TC01. Tài khoản mới chỉ có phiên sau khi đổi mật khẩu và xác nhận TOTP thành công.
- UC-MOB-01-TC02. Mã kích hoạt đã dùng không dùng lại được; mã quá hạn bị từ chối.
- UC-MOB-01-TC03. Mật khẩu 11 ký tự hoặc nằm trong danh sách mật khẩu phổ biến bị từ chối; mật khẩu 64 ký tự được nhận.
- UC-MOB-01-TC04. Sau 5 lần sai trong 24 giờ, tài khoản bị khóa tạm; thông báo lỗi không phân biệt tên đăng nhập có tồn tại hay không.
- UC-MOB-01-TC05. Trên Phần mềm nội bộ, trạng thái tài khoản đổi sang đang dùng sau lần đăng nhập đầu.

#### UC-MOB-02. Mở khóa ứng dụng bằng sinh trắc học hoặc PIN

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng |
| Mục đích | Trở lại ứng dụng nhanh mà không nhập lại mật khẩu. |
| Tiền điều kiện | Người dùng đã đăng nhập đầy đủ; ứng dụng đang khóa do không thao tác hoặc chạy nền; chưa quá 2 giờ từ lần đăng nhập đầy đủ. |
| Kết quả | Ứng dụng mở lại đúng màn trước khi khóa. |
| Yêu cầu đáp ứng | YC-MOB-007, YC-MOB-008, YC-MOB-009, YC-MOB-010 |

**Luồng chính**

1. Người dùng bật đăng nhập sinh trắc tại Hồ sơ → Tài khoản (một lần).
2. Ứng dụng tự khóa sau 15 phút không thao tác hoặc khi chuyển xuống nền.
3. Người dùng mở ứng dụng; hệ điều hành hỏi sinh trắc.
4. Sinh trắc đúng: ứng dụng lấy thẻ làm mới trong kho bảo mật, xin thẻ truy cập mới, mở lại màn trước.

**Luồng phụ**

- Sinh trắc sai hoặc người dùng chọn PIN: nhập PIN.
- Sai PIN 5 lần ở màn khóa: kết thúc phiên, phải đăng nhập lại đầy đủ.
- Tập vân tay, khuôn mặt trên thiết bị đã đổi: sinh trắc bị tắt, phải đăng nhập lại đầy đủ rồi bật lại.
- Quá 2 giờ từ lần đăng nhập đầy đủ: phải đăng nhập lại.

**Tiêu chí chấp nhận**

- UC-MOB-02-TC01. Sau 15 phút không thao tác, ứng dụng hiện màn khóa; không đọc được dữ liệu khi chưa mở khóa.
- UC-MOB-02-TC02. Thêm một vân tay mới vào thiết bị thì lần mở khóa sau bị từ chối và yêu cầu đăng nhập lại.
- UC-MOB-02-TC03. Không có dữ liệu sinh trắc nào được gửi lên máy chủ.
- UC-MOB-02-TC04. Sau 2 giờ kể từ đăng nhập đầy đủ, mở khóa bằng PIN hay sinh trắc đều bị từ chối, ứng dụng yêu cầu đăng nhập lại.

#### UC-MOB-03. (ĐK) Đăng nhập và kích hoạt qua VNeID

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; VNeID |
| Mục đích | Dùng định danh điện tử quốc gia thay tài khoản do quản trị viên cấp. |
| Tiền điều kiện | Kết nối VNeID sẵn sàng theo mục III.2.3 (hoặc dịch vụ giả lập trên môi trường thử); quản trị viên đã bật chế độ VNeID; người dùng có hồ sơ trên Phần mềm nội bộ. |
| Kết quả | Người dùng có phiên đăng nhập gắn với hồ sơ của mình. |
| Yêu cầu đáp ứng | YC-MOB-014, YC-MOB-015, YC-MOB-003 |

**Luồng chính**

1. Người dùng chọn Đăng nhập bằng VNeID.
2. Ứng dụng chuyển sang VNeID; người dùng xác thực và đồng ý chia sẻ thông tin định danh.
3. Hệ thống nhận số định danh cá nhân, đối chiếu với hồ sơ cán bộ, chiến sĩ.
4. Khớp một hồ sơ: hệ thống liên kết tài khoản (tạo mới hoặc liên kết với tài khoản đã cấp), cấp phiên.
5. Lần đầu: người dùng đồng ý chính sách và đặt PIN như UC-MOB-01.

**Luồng phụ**

- Không có hồ sơ khớp: báo chưa có hồ sơ trên hệ thống, hướng dẫn liên hệ Ban CHQS nơi cư trú; không tạo tài khoản.
- VNeID không phản hồi: báo lỗi, cho thử lại hoặc đăng nhập bằng tài khoản được cấp (khi quản trị viên để chế độ cả hai).

**Tiêu chí chấp nhận**

- UC-MOB-03-TC01. Trên môi trường thử với dịch vụ giả lập, luồng VNeID chạy hết từ bước 1 đến bước 5.
- UC-MOB-03-TC02. Tài khoản đã cấp trước đó, sau khi liên kết VNeID, giữ nguyên lịch sử phản ánh và hồ sơ.
- UC-MOB-03-TC03. Số định danh không khớp hồ sơ nào thì không có phiên được cấp.

### 3.2. Chính sách quyền riêng tư, đồng ý và rút lại sự đồng ý

Căn cứ: II.1.3 đ9, đ10; BG1.13; Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15; Nghị định số 356/2025/NĐ-CP. Nội dung chính sách do BG1.13 quy định.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-016 | Ứng dụng hiện chính sách quyền riêng tư trước khi thu thập dữ liệu cá nhân, ở lần đăng nhập đầu và mỗi khi phiên bản chính sách thay đổi. Chính sách xem lại được bất cứ lúc nào tại Hồ sơ → Quyền riêng tư, kể cả trước khi đăng nhập. | II.1.3 đ10 |
| YC-MOB-017 | Lấy sự đồng ý bằng thao tác chủ động: ô đồng ý không đánh dấu sẵn; lựa chọn "Không đồng ý" hiện ngang hàng với "Đồng ý". Đồng ý được tách theo mục đích: dùng ứng dụng; trợ lý AI; gửi kèm vị trí. | II.1.3 đ10 |
| YC-MOB-018 | Hệ thống ghi nhận mỗi lần đồng ý và rút đồng ý: tài khoản, mục đích, phiên bản chính sách, thời điểm, thiết bị. Bản ghi không sửa, không xóa được, xuất được khi có yêu cầu kiểm tra. | II.1.3 đ10 |
| YC-MOB-019 | Người dùng rút lại sự đồng ý trên ứng dụng, theo từng mục đích. Rút đồng ý dùng trợ lý AI: tắt trợ lý và xóa lịch sử hỏi đáp trên thiết bị. Rút đồng ý gửi vị trí: tắt gửi vị trí. Rút đồng ý dùng ứng dụng: ứng dụng nêu hệ quả, người dùng xác nhận, hệ thống đăng xuất, khóa tài khoản và chuyển yêu cầu tới đơn vị quản lý. | II.1.3 đ10 |
| YC-MOB-020 | Người dùng gửi yêu cầu xem (truy cập), chỉnh sửa, xóa dữ liệu cá nhân trên ứng dụng. Mỗi yêu cầu có mã theo dõi, trạng thái, hạn trả lời theo Nghị định số 356/2025/NĐ-CP, kết quả trả về ứng dụng. | II.1.3 đ10; BG1.13 |
| YC-MOB-021 | Yêu cầu xem dữ liệu: người dùng tải được bản dữ liệu cá nhân hệ thống đang giữ về mình, dạng đọc được. | II.1.3 đ10 |
| YC-MOB-022 | Yêu cầu chỉnh sửa: chọn từng trường của hồ sơ, nhập giá trị đề nghị, đính kèm giấy tờ. Yêu cầu chuyển cán bộ quản lý hồ sơ trên Phần mềm nội bộ xử lý; kết quả và lý do trả về ứng dụng. | II.1.3 đ7, đ10 |
| YC-MOB-023 | Yêu cầu xóa: hệ thống xóa hoặc ẩn danh dữ liệu không bắt buộc phải lưu theo luật; dữ liệu phải lưu theo luật thì giữ và nêu căn cứ cho người dùng. | II.1.3 đ10; III.2.1 |
| YC-MOB-024 | Người dùng xóa toàn bộ dữ liệu của ứng dụng trên thiết bị bằng một thao tác. | II.1.3 đ9, đ10 |

#### UC-MOB-04. Đồng ý chính sách quyền riêng tư

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng |
| Mục đích | Người dùng biết dữ liệu nào được xử lý, vì sao, và đồng ý trước khi dùng. |
| Tiền điều kiện | Người dùng vừa đăng nhập lần đầu, hoặc phiên bản chính sách đã đổi. |
| Kết quả | Có bản ghi đồng ý gắn phiên bản chính sách. |
| Yêu cầu đáp ứng | YC-MOB-016, YC-MOB-017, YC-MOB-018 |

**Luồng chính**

1. Ứng dụng hiện tóm tắt chính sách và liên kết tới bản đầy đủ.
2. Người dùng đọc, đánh dấu ô đồng ý (không đánh dấu sẵn), bấm Đồng ý.
3. Hệ thống ghi tài khoản, mục đích, phiên bản, thời điểm, thiết bị.
4. Ứng dụng tiếp tục luồng trước đó.

**Luồng phụ**

- Người dùng bấm Không đồng ý: ứng dụng đăng xuất.
- Lần đầu mở trợ lý AI: ứng dụng hỏi đồng ý riêng cho trợ lý AI.
- Lần đầu bật gửi kèm vị trí: ứng dụng hỏi đồng ý riêng cho vị trí.

**Tiêu chí chấp nhận**

- UC-MOB-04-TC01. Đổi phiên bản chính sách trong cấu hình thì ở lần mở sau, mọi người dùng phải đồng ý lại trước khi dùng tiếp.
- UC-MOB-04-TC02. Bản ghi đồng ý có đủ năm thông tin: tài khoản, mục đích, phiên bản, thời điểm, thiết bị.
- UC-MOB-04-TC03. Nút Đồng ý không bấm được khi ô đồng ý chưa đánh dấu.

#### UC-MOB-05. Rút lại sự đồng ý

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng |
| Mục đích | Người dùng ngừng cho phép xử lý dữ liệu theo một mục đích. |
| Tiền điều kiện | Người dùng đã đăng nhập. |
| Kết quả | Mục đích bị rút ngừng xử lý; có bản ghi rút đồng ý. |
| Yêu cầu đáp ứng | YC-MOB-019, YC-MOB-018 |

**Luồng chính**

1. Người dùng mở Hồ sơ → Quyền riêng tư; ứng dụng hiện các mục đích đang đồng ý.
2. Người dùng chọn mục đích, bấm Rút lại đồng ý.
3. Ứng dụng nêu hệ quả (ví dụ: không dùng được trợ lý AI); người dùng xác nhận bằng PIN.
4. Hệ thống ghi nhận, áp dụng hệ quả ngay.

**Luồng phụ**

- Rút đồng ý dùng ứng dụng: ứng dụng nêu rằng tài khoản sẽ bị khóa, dữ liệu phải lưu theo luật vẫn được giữ; xác nhận thì đăng xuất, tài khoản bị khóa, đơn vị quản lý nhận thông báo.

**Tiêu chí chấp nhận**

- UC-MOB-05-TC01. Sau khi rút đồng ý trợ lý AI, mục Hỏi AI không gửi được câu hỏi và lịch sử hỏi đáp trên thiết bị đã bị xóa.
- UC-MOB-05-TC02. Sau khi rút đồng ý dùng ứng dụng, tài khoản không đăng nhập được; Phần mềm nội bộ hiện yêu cầu của người dùng.
- UC-MOB-05-TC03. Mỗi lần rút có bản ghi với thời điểm và phiên bản chính sách.

#### UC-MOB-06. Yêu cầu xem, chỉnh sửa, xóa dữ liệu cá nhân

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; cán bộ quản lý hồ sơ |
| Mục đích | Người dùng thực hiện quyền của chủ thể dữ liệu. |
| Tiền điều kiện | Người dùng đã đăng nhập. |
| Kết quả | Yêu cầu được trả lời trong hạn; kết quả hiện trên ứng dụng. |
| Yêu cầu đáp ứng | YC-MOB-020, YC-MOB-021, YC-MOB-022, YC-MOB-023 |

**Luồng chính**

1. Người dùng chọn loại yêu cầu: xem, chỉnh sửa, xóa.
2. Với chỉnh sửa: chọn trường, nhập giá trị đề nghị, đính kèm giấy tờ. Với xóa: chọn phạm vi dữ liệu.
3. Người dùng xác nhận bằng PIN; hệ thống cấp mã theo dõi và hạn trả lời.
4. Yêu cầu chuyển tới Phần mềm nội bộ; cán bộ quản lý hồ sơ xử lý.
5. Kết quả, lý do trả về ứng dụng; người dùng nhận thông báo.

**Luồng phụ**

- Yêu cầu xem: hệ thống tự lập bản dữ liệu, người dùng tải về.
- Dữ liệu phải lưu theo luật: từ chối xóa phần đó, nêu căn cứ.
- Mất kết nối khi gửi: yêu cầu vào hàng chờ gửi.

**Tiêu chí chấp nhận**

- UC-MOB-06-TC01. Mỗi yêu cầu có mã theo dõi, trạng thái và hạn trả lời hiện trên ứng dụng.
- UC-MOB-06-TC02. Yêu cầu chỉnh sửa được duyệt thì trường tương ứng trên hồ sơ và trên ứng dụng hiện giá trị mới.
- UC-MOB-06-TC03. Yêu cầu xem trả được tệp dữ liệu của chính người yêu cầu, không chứa dữ liệu của người khác.

### 3.3. Tra cứu thông tin, tin tức, thông báo; thông báo đẩy

Căn cứ: II.1.3 đ2.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-025 | Người dùng xem danh sách tin tức, thông báo gửi tới đơn vị của mình và các đơn vị cấp trên của đơn vị đó; mới trước; đánh dấu chưa đọc, đã đọc; xem chi tiết kèm ảnh, tệp đính kèm. | II.1.3 đ2 |
| YC-MOB-026 | Người dùng tìm kiếm tin tức, thông báo theo từ khóa, lọc theo loại và thời gian. | II.1.3 đ2 |
| YC-MOB-027 | Người dùng tra cứu thông tin công khai do Phần mềm nội bộ cung cấp: văn bản hướng dẫn, chế độ chính sách, lịch huấn luyện của đơn vị mình. | II.1.3 đ2 |
| YC-MOB-028 | Tin bị gỡ trên phía quản trị thì biến mất khỏi ứng dụng ở lần đồng bộ sau. | II.1.3 đ2, đ5 |
| YC-MOB-029 | Ứng dụng nhận thông báo đẩy qua dịch vụ được Bên A phê duyệt tại BG1.4 (APNs cho iOS, FCM cho Android). | II.1.3 đ2 |
| YC-MOB-030 | Nội dung thông báo đẩy không chứa dữ liệu nghiệp vụ hoặc dữ liệu cá nhân. Phần hiện cho người dùng là câu cố định (ví dụ "Có thông báo mới"); phần dữ liệu ẩn chỉ mang loại và mã mục cần mở. | II.1.3 đ2 |
| YC-MOB-031 | Sau khi nhận thông báo đẩy, ứng dụng tự tải nội dung từ hệ thống bằng phiên của người dùng. Bấm vào thông báo thì mở đúng mục; khi chưa mở khóa, ứng dụng yêu cầu mở khóa trước. | II.1.3 đ2 |
| YC-MOB-032 | Sự kiện gửi thông báo đẩy tối thiểu: tin tức, thông báo mới; kết quả xử lý phản ánh; biểu mẫu, khảo sát mới; lệnh triệu tập, lịch huấn luyện; kết quả yêu cầu về dữ liệu cá nhân. Nhiều thông báo cho một người trong thời gian ngắn được gộp. | II.1.3 đ2 |
| YC-MOB-033 | Ứng dụng giải thích mục đích trước khi xin quyền nhận thông báo. Người dùng bật, tắt nhận thông báo trong ứng dụng. Từ chối quyền vẫn dùng được ứng dụng; tin mới xem trong mục Thông báo. | II.1.3 đ2 |
| YC-MOB-034 | Mã thiết bị nhận thông báo đẩy gắn với tài khoản và thiết bị; bị gỡ khi đăng xuất, khi tài khoản bị khóa hoặc thu hồi. | II.1.3 đ2, đ9 |

#### UC-MOB-07. Xem tin tức, thông báo

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng |
| Mục đích | Nắm thông tin chỉ đạo, hướng dẫn của đơn vị và cấp trên. |
| Tiền điều kiện | Người dùng đã đăng nhập. |
| Kết quả | Tin đã xem được đánh dấu đã đọc. |
| Yêu cầu đáp ứng | YC-MOB-025, YC-MOB-026, YC-MOB-027, YC-MOB-028, YC-MOB-077 |

**Luồng chính**

1. Người dùng mở Trang chủ hoặc mục Thông báo.
2. Ứng dụng tải danh sách mới nhất, hiện số tin chưa đọc.
3. Người dùng chọn một tin; ứng dụng hiện chi tiết, ảnh, tệp đính kèm.
4. Hệ thống ghi đã đọc.

**Luồng phụ**

- Mất kết nối: ứng dụng hiện danh sách đã tải lần trước kèm thời điểm cập nhật và dải báo mất mạng.
- Tin đã bị gỡ: không còn trong danh sách; mở từ liên kết cũ thì báo tin không còn.

**Tiêu chí chấp nhận**

- UC-MOB-07-TC01. Người dùng xã A thấy tin của xã A, tỉnh, quân khu, Cục cấp trên của xã A; không thấy tin chỉ gửi xã B.
- UC-MOB-07-TC02. Tin gỡ trên phía quản trị không còn trên ứng dụng sau lần đồng bộ kế tiếp.
- UC-MOB-07-TC03. Tìm kiếm theo từ khóa trả đúng tin có từ khóa trong tiêu đề hoặc nội dung.

#### UC-MOB-08. Nhận thông báo đẩy

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; dịch vụ thông báo đẩy |
| Mục đích | Người dùng biết có việc mới mà không phải mở ứng dụng. |
| Tiền điều kiện | Người dùng đã cho phép nhận thông báo; dịch vụ thông báo đẩy đã được Bên A phê duyệt và bật. |
| Kết quả | Người dùng mở đúng mục từ thông báo. |
| Yêu cầu đáp ứng | YC-MOB-029, YC-MOB-030, YC-MOB-031, YC-MOB-032, YC-MOB-033, YC-MOB-034 |

**Luồng chính**

1. Phát sinh sự kiện (ví dụ: có kết quả xử lý phản ánh).
2. Máy chủ phân hệ di động gửi thông báo đẩy chỉ có câu cố định và mã mục.
3. Thiết bị hiện thông báo; người dùng bấm vào.
4. Ứng dụng yêu cầu mở khóa nếu đang khóa, tải nội dung mục bằng phiên của người dùng và mở màn chi tiết.

**Luồng phụ**

- Người dùng đã đăng xuất: thiết bị không nhận thông báo.
- Mục đã bị gỡ trước khi người dùng mở: báo mục không còn.

**Tiêu chí chấp nhận**

- UC-MOB-08-TC01. Bắt gói thông báo đẩy gửi đi: không có tên người, nội dung phản ánh, tiêu đề văn bản hay dữ liệu nghiệp vụ nào.
- UC-MOB-08-TC02. Bấm thông báo mở đúng mục, nội dung được tải từ máy chủ sau khi mở.
- UC-MOB-08-TC03. Sau khi đăng xuất, gửi thông báo cho tài khoản đó thì thiết bị không nhận.

### 3.4. Gửi thông tin, phản ánh, kiến nghị; theo dõi kết quả xử lý

Căn cứ: II.1.3 đ3; III.2.2 AI-3. Phản ánh gửi từ ứng dụng chuyển vào phân hệ nghiệp vụ tương ứng tại mục II.1.2, xử lý theo quy trình giải quyết đơn trên Phần mềm nội bộ (BG1.2).

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-035 | Người dùng gửi đơn thuộc bốn loại: phản ánh, kiến nghị, khiếu nại, tố cáo. Mỗi loại có trường bắt buộc theo Luật Khiếu nại, Luật Tố cáo; họ tên, địa chỉ, đơn vị tự điền từ hồ sơ. | II.1.3 đ3, đ7 |
| YC-MOB-036 | Giới hạn nội dung: 10 đến 4.000 ký tự; tố cáo tối thiểu 30 ký tự. Ứng dụng báo lỗi ngay tại trường chưa đạt. | II.1.3 đ3 |
| YC-MOB-037 | Đính kèm tối đa 5 tệp, mỗi tệp tối đa 20 MB, tổng tối đa 50 MB, thuộc danh sách định dạng cho phép (ảnh, PDF, văn bản, âm thanh, video ngắn). Ảnh được xóa thông tin EXIF (vị trí, thiết bị) trước khi gửi. | II.1.3 đ3; IV |
| YC-MOB-038 | Gửi kèm vị trí là tùy chọn, mặc định tắt; chỉ xin quyền vị trí khi người dùng bật. | II.1.3 đ3 |
| YC-MOB-039 | Đơn tố cáo có lựa chọn "Đề nghị giữ bí mật thông tin người tố cáo" theo Luật Tố cáo; khi chọn, thông tin người tố cáo chỉ hiện với cán bộ có thẩm quyền xử lý. | II.1.3 đ3 |
| YC-MOB-040 | Người dùng chọn đối tượng bị phản ánh, khiếu nại (chỉ huy đơn vị mình, cán bộ đơn vị, cấp trên, ngoài đơn vị). Hệ thống chuyển đơn tới đơn vị có thẩm quyền, không chuyển về đơn vị của người bị phản ánh, khiếu nại. | II.1.3 đ3 |
| YC-MOB-041 | Trước khi gửi, người dùng xác nhận bằng PIN. Hệ thống ghi thời điểm gửi và mã băm nội dung, cấp mã theo dõi. | II.1.3 đ3 |
| YC-MOB-042 | Gửi lại cùng một đơn (do mất mạng, bấm hai lần) không tạo đơn trùng. | II.1.3 đ3, đ6 |
| YC-MOB-043 | Đơn gửi từ ứng dụng chuyển vào Phần mềm nội bộ với kênh tiếp nhận "ứng dụng di động", đi vào phân hệ nghiệp vụ tương ứng tại mục II.1.2. Hệ thống AI gợi ý phân loại theo AI-3 (xem đề xuất thay đổi CR-01). | II.1.3 đ3; III.2.2 AI-3 |
| YC-MOB-044 | Người dùng xem danh sách đơn đã gửi và trạng thái từng đơn. Trạng thái trên ứng dụng ánh xạ một – một với trạng thái xử lý trên Phần mềm nội bộ, gồm cả trạng thái kết thúc (đã thụ lý, không thụ lý kèm lý do, đã chuyển cơ quan có thẩm quyền, gia hạn, tạm đình chỉ, đã giải quyết, đã rút). | II.1.3 đ3 |
| YC-MOB-045 | Mỗi đơn hiện hạn xử lý theo luật (hạn thụ lý, hạn giải quyết) do Phần mềm nội bộ tính theo cấu hình; người dùng nhận thông báo khi trạng thái đổi và khi có kết quả. | II.1.3 đ3 |
| YC-MOB-046 | Người dùng bổ sung thông tin, tài liệu khi cơ quan xử lý yêu cầu hoặc khi đơn chưa có kết quả. | II.1.3 đ3 |
| YC-MOB-047 | Người dùng rút đơn toàn bộ hoặc một phần, kèm lý do. Ứng dụng nêu hệ quả pháp lý của việc rút đơn trước khi xác nhận. | II.1.3 đ3 |
| YC-MOB-048 | Người dùng đánh giá kết quả xử lý sau khi đơn kết thúc. | II.1.3 đ3 |
| YC-MOB-049 | Đơn bị trả lại do thiếu thông tin được giữ để người dùng sửa và gửi lại trong 30 ngày. | II.1.3 đ3 |

#### UC-MOB-09. Gửi phản ánh, kiến nghị

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng |
| Mục đích | Gửi đơn tới đúng nơi có thẩm quyền xử lý. |
| Tiền điều kiện | Người dùng đã đăng nhập, đã đồng ý chính sách. |
| Kết quả | Đơn có mã theo dõi; Phần mềm nội bộ đã nhận đơn ở phân hệ nghiệp vụ tương ứng. |
| Yêu cầu đáp ứng | YC-MOB-035, YC-MOB-036, YC-MOB-037, YC-MOB-038, YC-MOB-039, YC-MOB-040, YC-MOB-041, YC-MOB-042, YC-MOB-043 |

**Luồng chính**

1. Người dùng mở mục Phản ánh, chọn Gửi mới, chọn loại đơn.
2. Ứng dụng điền sẵn họ tên, địa chỉ, đơn vị từ hồ sơ; người dùng nhập nội dung và trường bắt buộc của loại đơn.
3. Người dùng chọn đối tượng bị phản ánh (nếu có), đính kèm tệp, ảnh; tùy chọn gửi kèm vị trí.
4. Ứng dụng kiểm tra trường bắt buộc, độ dài, số lượng và dung lượng tệp; xóa EXIF của ảnh.
5. Người dùng xem lại, xác nhận bằng PIN.
6. Hệ thống nhận đơn, ghi thời điểm và mã băm nội dung, cấp mã theo dõi.
7. Đơn được chuyển vào Phần mềm nội bộ; trạng thái đổi sang "Đã gửi".

**Luồng phụ**

- Mất kết nối: đơn vào hàng chờ gửi (UC-MOB-11), trạng thái "Chờ gửi".
- Đơn tố cáo có chọn giữ bí mật: thông tin người tố cáo được đánh dấu bảo mật khi chuyển vào Phần mềm nội bộ.
- Người dùng lưu nháp: đơn ở danh sách nháp, chưa gửi.
- Tệp vượt giới hạn hoặc sai định dạng: báo lỗi, không đính kèm.

**Tiêu chí chấp nhận**

- UC-MOB-09-TC01. Đơn gửi thành công hiện trên Phần mềm nội bộ với kênh "ứng dụng di động" và nội dung, tệp khớp bản gửi.
- UC-MOB-09-TC02. Ảnh nhận được ở Phần mềm nội bộ không còn thông tin EXIF vị trí.
- UC-MOB-09-TC03. Gửi cùng một đơn hai lần chỉ tạo một đơn.
- UC-MOB-09-TC04. Đơn khiếu nại chỉ huy xã A không được chuyển về Ban CHQS xã A.
- UC-MOB-09-TC05. Thiếu trường bắt buộc của loại đơn thì không gửi được.

#### UC-MOB-10. Theo dõi, bổ sung, rút, đánh giá đơn

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; cán bộ xử lý phản ánh |
| Mục đích | Người dùng biết đơn đang ở đâu, còn bao lâu, kết quả thế nào. |
| Tiền điều kiện | Người dùng đã gửi ít nhất một đơn. |
| Kết quả | Trạng thái và kết quả trên ứng dụng khớp Phần mềm nội bộ. |
| Yêu cầu đáp ứng | YC-MOB-044, YC-MOB-045, YC-MOB-046, YC-MOB-047, YC-MOB-048, YC-MOB-049 |

**Luồng chính**

1. Người dùng mở danh sách đơn đã gửi.
2. Ứng dụng hiện trạng thái, hạn xử lý, lịch sử trạng thái của từng đơn.
3. Khi cán bộ xử lý đổi trạng thái trên Phần mềm nội bộ, trạng thái mới được chuyển về ứng dụng; người dùng nhận thông báo.
4. Khi có kết quả, người dùng xem kết quả, văn bản trả lời và đánh giá.

**Luồng phụ**

- Cơ quan xử lý yêu cầu bổ sung: người dùng gửi bổ sung kèm tệp.
- Người dùng rút đơn: chọn rút toàn bộ hoặc một phần, nhập lý do, đọc hệ quả, xác nhận bằng PIN.
- Đơn bị trả lại do thiếu thông tin: người dùng sửa và gửi lại trong 30 ngày.

**Tiêu chí chấp nhận**

- UC-MOB-10-TC01. Mỗi trạng thái của quy trình giải quyết đơn trên Phần mềm nội bộ có đúng một trạng thái tương ứng trên ứng dụng.
- UC-MOB-10-TC02. Đổi trạng thái trên Phần mềm nội bộ thì ứng dụng hiện trạng thái mới trong lần đồng bộ kế tiếp.
- UC-MOB-10-TC03. Rút đơn được ghi vào hồ sơ đơn trên Phần mềm nội bộ cùng lý do.

### 3.5. Trợ lý AI hỏi đáp (AI-2)

Căn cứ: II.1.3 đ4; III.2.2 AI-2, AI-4; IV (tải xử lý của hệ thống AI, thời gian phản hồi). Nội dung trả lời và ngưỡng chất lượng đặc tả tại BG2.6, BG2.9. Mục này nêu phần trên ứng dụng.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-050 | Người dùng hỏi trợ lý AI bằng tiếng Việt, câu hỏi tối đa 1.000 ký tự; câu trả lời hiện dần khi đang sinh. | II.1.3 đ4; III.2.2 AI-2 |
| YC-MOB-051 | Trước lần hỏi đầu và trên màn hỏi đáp, ứng dụng thông báo người dùng đang tương tác với AI; mỗi câu trả lời có nhãn "Nội dung do AI tạo". | III.2.2 AI-4 |
| YC-MOB-052 | Mỗi câu trả lời kèm trích dẫn nguồn văn bản; văn bản đã hết hiệu lực được ghi rõ tình trạng hiệu lực. Người dùng mở được trích dẫn. | III.2.2 AI-1, AI-2 |
| YC-MOB-053 | Trợ lý chỉ trả lời theo văn bản trong kho công khai của ứng dụng và từ chối câu hỏi thuộc danh sách chủ đề cấm do Quản trị AI quản lý (CR-04; kho công khai riêng: CR-05). | III.2.2 AI-2, AI-4 |
| YC-MOB-054 | Câu hỏi vượt phạm vi: trợ lý từ chối và chuyển yêu cầu sang cán bộ xử lý. Xem đề xuất thay đổi CR-03. | III.2.2 AI-4 |
| YC-MOB-055 | Khi số yêu cầu vượt mức đồng thời, câu hỏi vào hàng đợi; ứng dụng thông báo thời gian chờ dự kiến; không câu hỏi nào bị mất. Xem đề xuất thay đổi CR-02. | IV; III.2.2 AI-4 |
| YC-MOB-056 | Ứng dụng báo rõ các trạng thái: đang chờ, trợ lý lỗi, trợ lý tạm dừng, hết thời gian chờ (2 phút), mất kết nối; người dùng gửi lại được câu hỏi. | III.2.2 AI-4 |
| YC-MOB-057 | Người dùng đánh giá câu trả lời đúng, sai và báo câu trả lời sai kèm ghi chú. | III.2.2 AI-4, AI-8 |
| YC-MOB-058 | Lịch sử hỏi đáp lưu trên thiết bị ở dạng mã hóa, tối đa 12 tháng; người dùng xóa từng cuộc hoặc toàn bộ; xóa khi thu hồi tài khoản hoặc rút đồng ý trợ lý AI. Hệ thống lưu nhật ký hội thoại theo AI-4. | III.2.2 AI-4; II.1.3 đ9 |
| YC-MOB-059 | Giới hạn tần suất hỏi của mỗi người dùng theo cấu hình; vượt mức thì báo thời điểm hỏi tiếp được. | III.2.2 AI-4 |

#### UC-MOB-12. Hỏi trợ lý AI

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; hệ thống AI |
| Mục đích | Người dùng có câu trả lời kèm căn cứ về chế độ, nghĩa vụ, huấn luyện. |
| Tiền điều kiện | Người dùng đã đăng nhập, đã đồng ý riêng cho trợ lý AI; trợ lý đang bật. |
| Kết quả | Câu hỏi và trả lời được lưu trong lịch sử trên thiết bị và nhật ký hội thoại. |
| Yêu cầu đáp ứng | YC-MOB-050, YC-MOB-051, YC-MOB-052, YC-MOB-053, YC-MOB-054, YC-MOB-055, YC-MOB-056, YC-MOB-057, YC-MOB-058, YC-MOB-059 |

**Luồng chính**

1. Người dùng mở mục Hỏi AI; ứng dụng hiện thông báo đang tương tác với AI.
2. Người dùng nhập câu hỏi, bấm Gửi.
3. Trợ lý trả lời dần; câu trả lời có nhãn "Nội dung do AI tạo" và trích dẫn.
4. Người dùng mở trích dẫn, đánh giá câu trả lời.

**Luồng phụ**

- Hệ thống quá tải: câu hỏi vào hàng đợi, ứng dụng hiện thông báo chờ (xem CR-02); khi tới lượt, trả lời bình thường.
- Câu hỏi ngoài phạm vi hoặc thuộc chủ đề không được trả lời: trợ lý từ chối theo YC-MOB-054.
- Trợ lý lỗi hoặc bị dừng khẩn: báo trạng thái, cho gửi lại sau.
- Người dùng báo câu trả lời sai: nhập ghi chú, gửi.

**Tiêu chí chấp nhận**

- UC-MOB-12-TC01. Mọi câu trả lời có nhãn "Nội dung do AI tạo".
- UC-MOB-12-TC02. Câu trả lời có trích dẫn; trích dẫn văn bản hết hiệu lực có ghi tình trạng hiệu lực.
- UC-MOB-12-TC03. Ở tải gấp đôi mức đồng thời, không câu hỏi nào bị mất; người dùng thấy thông báo chờ.
- UC-MOB-12-TC04. Xóa toàn bộ lịch sử thì lịch sử trên thiết bị trống, kể cả sau khi khởi động lại ứng dụng.
- UC-MOB-12-TC05. Bắt đầu hiển thị câu trả lời trong tối đa 10 giây ở P90 (đo tại BG3.4).

### 3.6. Quản lý nội dung ứng dụng từ phía Phần mềm nội bộ

Căn cứ: II.1.3 đ5; bảng Danh mục chức năng cấu hình dòng 4; BG1.24. Phụ lục 01 ghi: "Quản lý nội dung ứng dụng từ phía Phần mềm nội bộ". Xem đề xuất thay đổi CR-07 về việc đặt trang quản trị nội dung trên phân hệ di động.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-060 | Cán bộ quản lý nội dung ứng dụng từ phía Phần mềm nội bộ: tin tức, thông báo, biểu mẫu khai báo, khảo sát, trang thông tin tra cứu. Xem đề xuất thay đổi CR-07 về trang quản trị riêng của phân hệ di động. | II.1.3 đ5 |
| YC-MOB-061 | Nội dung đi qua các bước: soạn, gửi duyệt, trả lại kèm lý do, duyệt và đăng, gỡ. Người soạn và người duyệt là hai tài khoản; người soạn không tự đăng. | II.1.3 đ5 |
| YC-MOB-062 | Phân quyền theo cấp: cấp xã, tỉnh, quân khu, Cục; mỗi cấp có vai soạn và vai duyệt. Cán bộ chỉ quản lý nội dung của đơn vị mình. | II.1.3 đ5; II.1.1 đ2 |
| YC-MOB-063 | Khi soạn, cán bộ chọn đối tượng nhận: toàn bộ hoặc một số đơn vị cấp dưới; theo vai trò người dùng khi cần. | II.1.3 đ5 |
| YC-MOB-064 | Cán bộ quản lý tài khoản cấp, khóa, mở khóa, cấp lại mã kích hoạt, thu hồi tài khoản ứng dụng của người thuộc đơn vị mình trên Phần mềm nội bộ. Khóa có hiệu lực ngay. Thu hồi xóa dữ liệu của tài khoản trên phân hệ di động, trừ dữ liệu phải lưu theo luật. | II.1.3 đ1, đ5 |
| YC-MOB-065 | Quản trị viên cấu hình mà không phát hành lại ứng dụng: phiên bản ứng dụng tối thiểu, phiên bản mới nhất và nội dung giới thiệu bản mới, phiên bản chính sách quyền riêng tư, bật tắt thông báo đẩy, chế độ đăng nhập (tài khoản cấp, VNeID), thời hạn khóa phiên, thời hạn lưu dữ liệu. | II.1.3 đ5, đ11 |
| YC-MOB-066 | Mọi thao tác quản lý nội dung, tài khoản, cấu hình được ghi nhật ký: ai, khi nào, nội dung trước và sau. | II.1.1 đ8 |
| YC-MOB-067 | Cán bộ xem kết quả khảo sát, tình hình kích hoạt và sử dụng ứng dụng của đơn vị mình; xuất Excel. | II.1.3 đ5; II.1.1 đ7 |

#### UC-MOB-17. Soạn, duyệt, đăng tin tức, thông báo

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ soạn nội dung; cán bộ duyệt nội dung |
| Mục đích | Đưa tin chỉ đạo, hướng dẫn tới người dùng đúng đơn vị. |
| Tiền điều kiện | Cán bộ có vai soạn hoặc duyệt nội dung của đơn vị mình. |
| Kết quả | Tin ở trạng thái Đã đăng, người dùng thuộc đối tượng nhận thấy tin và nhận thông báo. |
| Yêu cầu đáp ứng | YC-MOB-060, YC-MOB-061, YC-MOB-062, YC-MOB-063, YC-MOB-066 |

**Luồng chính**

1. Cán bộ soạn tạo tin: tiêu đề, nội dung, ảnh, tệp đính kèm, đối tượng nhận.
2. Cán bộ soạn gửi duyệt; tin sang Chờ duyệt.
3. Cán bộ duyệt xem, bấm Duyệt và đăng; tin sang Đã đăng.
4. Hệ thống gửi tin tới phân hệ di động và gửi thông báo đẩy tới người nhận.

**Luồng phụ**

- Cán bộ duyệt trả lại kèm lý do: tin về Nháp.
- Cán bộ duyệt gỡ tin đã đăng: tin biến mất khỏi ứng dụng, về Nháp để sửa và duyệt lại.
- Cán bộ soạn hủy bản nháp.

**Tiêu chí chấp nhận**

- UC-MOB-17-TC01. Người soạn không có nút Đăng; tin chỉ đăng được bởi tài khoản duyệt cùng đơn vị.
- UC-MOB-17-TC02. Tin gửi cho xã A không hiện với người dùng xã B.
- UC-MOB-17-TC03. Mỗi lần duyệt, trả lại, gỡ có dòng nhật ký với người thực hiện và lý do.

#### UC-MOB-18. Cấp, khóa, thu hồi tài khoản ứng dụng

| Mục | Nội dung |
|---|---|
| Tác nhân | Cán bộ quản lý tài khoản |
| Mục đích | Chỉ người đang thuộc đơn vị mới dùng được ứng dụng. |
| Tiền điều kiện | Người cần cấp có hồ sơ cán bộ, chiến sĩ đang tham gia thuộc đơn vị của cán bộ. |
| Kết quả | Tài khoản ở trạng thái đúng trên Phần mềm nội bộ và phân hệ di động. |
| Yêu cầu đáp ứng | YC-MOB-001, YC-MOB-002, YC-MOB-011, YC-MOB-064, YC-MOB-066 |

**Luồng chính**

1. Cán bộ mở danh sách tài khoản ứng dụng của đơn vị trên Phần mềm nội bộ.
2. Cán bộ chọn người chưa có tài khoản, bấm Cấp tài khoản.
3. Hệ thống tạo tài khoản, hiện tên đăng nhập và mã kích hoạt một lần; chuyển tài khoản sang phân hệ di động.
4. Cán bộ giao tên đăng nhập, mã kích hoạt cho người dùng.

**Luồng phụ**

- Khóa: mọi phiên của tài khoản kết thúc ngay.
- Mở khóa: người dùng đăng nhập lại được.
- Cấp lại mã: mã cũ hết hiệu lực.
- Thu hồi khi người dùng ra khỏi DQTV: tài khoản bị xóa trên phân hệ di động, dữ liệu xử lý theo YC-MOB-064.

**Tiêu chí chấp nhận**

- UC-MOB-18-TC01. Mã kích hoạt chỉ hiện một lần; mở lại màn không thấy mã.
- UC-MOB-18-TC02. Sau khi khóa, lời gọi tiếp theo của ứng dụng bị từ chối dù thẻ còn hạn.
- UC-MOB-18-TC03. Cán bộ xã A không thấy, không thao tác được tài khoản của xã B.

#### UC-MOB-19. Cấu hình phiên bản tối thiểu, chính sách và tham số ứng dụng

| Mục | Nội dung |
|---|---|
| Tác nhân | Quản trị viên |
| Mục đích | Điều chỉnh hành vi ứng dụng mà không phát hành lại. |
| Tiền điều kiện | Quản trị viên có quyền cấu hình phân hệ di động. |
| Kết quả | Cấu hình mới có hiệu lực ở lần ứng dụng khởi động hoặc đồng bộ kế tiếp. |
| Yêu cầu đáp ứng | YC-MOB-065, YC-MOB-066, YC-MOB-087 |

**Luồng chính**

1. Quản trị viên mở cấu hình phân hệ di động.
2. Quản trị viên đặt phiên bản tối thiểu, phiên bản mới nhất, nội dung giới thiệu bản mới, phiên bản chính sách.
3. Hệ thống kiểm tra giá trị hợp lệ, lưu và ghi nhật ký.
4. Ứng dụng đọc cấu hình mới ở lần khởi động kế tiếp.

**Luồng phụ**

- Giá trị không hợp lệ (ví dụ phiên bản tối thiểu lớn hơn phiên bản mới nhất): từ chối, nêu lý do.

**Tiêu chí chấp nhận**

- UC-MOB-19-TC01. Nâng phiên bản tối thiểu cao hơn bản đang cài thì ứng dụng hiện màn buộc cập nhật ở lần mở sau.
- UC-MOB-19-TC02. Đổi phiên bản chính sách thì người dùng phải đồng ý lại.
- UC-MOB-19-TC03. Mỗi lần đổi cấu hình có dòng nhật ký với giá trị trước và sau.

### 3.7. Hành vi khi mất kết nối mạng

Căn cứ: II.1.3 đ6.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-068 | Ứng dụng phát hiện mất kết nối và hiện dải thông báo trên mọi màn cho tới khi có lại kết nối. | II.1.3 đ6 |
| YC-MOB-069 | Khi mất kết nối, người dùng vẫn soạn được phản ánh, kiến nghị; bấm Gửi thì đơn vào hàng chờ gửi kèm tệp, trạng thái "Chờ gửi". | II.1.3 đ6 |
| YC-MOB-070 | Hàng chờ gửi và bản nháp được mã hóa AES-256-GCM, khóa giữ trong kho bảo mật của hệ điều hành. | II.1.3 đ6, đ9 |
| YC-MOB-071 | Khi có lại kết nối, ứng dụng tự gửi lại theo thứ tự, thử lại với thời gian chờ tăng dần, dùng khóa chống trùng để không tạo đơn trùng. Người dùng thấy kết quả gửi từng mục. | II.1.3 đ6 |
| YC-MOB-072 | Mục gửi lỗi do dữ liệu không hợp lệ không tự gửi lại; ứng dụng báo lý do để người dùng sửa. | II.1.3 đ6 |
| YC-MOB-073 | Khi mất kết nối, người dùng xem được tin tức, thông báo, hồ sơ cá nhân, lịch sử đơn, lịch sử hỏi đáp đã tải gần nhất, kèm thời điểm cập nhật. | II.1.3 đ6 |
| YC-MOB-074 | Điểm danh bằng mã QR khi mất kết nối: ứng dụng kiểm tra chữ ký mã QR bằng khóa đã đồng bộ, lưu lượt quét vào hàng chờ gửi, gửi khi có kết nối. | II.1.3 đ6, đ7 |
| YC-MOB-075 | Chức năng cần máy chủ (trợ lý AI, gửi yêu cầu dữ liệu cá nhân trực tuyến, đăng nhập lần đầu) báo rõ không thực hiện được khi mất kết nối. | II.1.3 đ6 |
| YC-MOB-076 | Hàng chờ gửi giữ qua lần khởi động lại ứng dụng, qua lần khóa phiên và qua màn buộc cập nhật; bị xóa khi đăng xuất đầy đủ, sau khi báo người dùng số mục chưa gửi. | II.1.3 đ6 |

#### UC-MOB-11. Gửi lại phản ánh lưu nháp khi có kết nối

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng |
| Mục đích | Không mất đơn khi gửi lúc mất mạng. |
| Tiền điều kiện | Thiết bị mất kết nối; người dùng đã đăng nhập. |
| Kết quả | Đơn đã tới hệ thống đúng một lần. |
| Yêu cầu đáp ứng | YC-MOB-068, YC-MOB-069, YC-MOB-070, YC-MOB-071, YC-MOB-072, YC-MOB-076 |

**Luồng chính**

1. Ứng dụng hiện dải báo mất kết nối.
2. Người dùng soạn đơn, bấm Gửi; ứng dụng báo đơn đã vào hàng chờ gửi.
3. Thiết bị có lại kết nối; ứng dụng tự gửi các mục trong hàng chờ.
4. Hệ thống nhận đơn, cấp mã theo dõi; ứng dụng đổi trạng thái sang "Đã gửi" và báo người dùng.

**Luồng phụ**

- Máy chủ từ chối do dữ liệu không hợp lệ: mục chuyển sang "Cần sửa", nêu lý do.
- Ứng dụng bị đóng trước khi có mạng: lần mở sau tiếp tục gửi.
- Người dùng đăng xuất khi còn mục chưa gửi: ứng dụng báo số mục, người dùng xác nhận thì xóa.

**Tiêu chí chấp nhận**

- UC-MOB-11-TC01. Tắt mạng, gửi đơn, khởi động lại ứng dụng, bật mạng: đơn tới Phần mềm nội bộ đúng một lần.
- UC-MOB-11-TC02. Tệp hàng chờ trong thư mục ứng dụng không đọc được nội dung khi không có khóa.
- UC-MOB-11-TC03. Mất kết nối giữa lúc gửi rồi gửi lại không tạo đơn thứ hai.

### 3.8. Giảm thao tác cho người dùng

Căn cứ: II.1.3 đ7; bảng Danh mục chức năng cấu hình dòng 4; đoạn "Giới hạn của chức năng cấu hình" điểm (c).

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-077 | Thông tin cá nhân hiện trên ứng dụng tự lấy từ hồ sơ trên Phần mềm nội bộ: họ tên, ngày sinh, đơn vị, chức vụ, quá trình tham gia, lệnh triệu tập, kết quả huấn luyện, chế độ đã nhận, khen thưởng. Người dùng không phải nhập lại. | II.1.3 đ7 |
| YC-MOB-078 | Người dùng gửi đề nghị sửa từng trường thông tin hồ sơ, kèm giấy tờ; cán bộ quản lý hồ sơ xử lý, chỉ huy duyệt trên Phần mềm nội bộ; kết quả trả về ứng dụng. | II.1.3 đ7, đ10 |
| YC-MOB-079 | Biểu mẫu khai báo, khảo sát do Phần mềm nội bộ cấu hình hiển thị trên ứng dụng mà không phát hành lại ứng dụng. | II.1.3 đ7; I-CH dòng 4 |
| YC-MOB-080 | Thành phần hiển thị biểu mẫu động trên iOS và Android hỗ trợ tối thiểu các loại trường: văn bản, số, ngày, lựa chọn một giá trị, lựa chọn nhiều giá trị, chọn từ danh mục dùng chung, tệp đính kèm, ảnh; kèm thuộc tính bắt buộc nhập và kiểm tra định dạng. Ô đã có dữ liệu trong hồ sơ được điền sẵn. | I-CH (c); II.1.3 đ7 |
| YC-MOB-081 | Người dùng xem danh sách biểu mẫu, khảo sát được giao kèm hạn; lưu nháp; gửi; xem lại bản đã gửi. Biểu mẫu kiểm tra trường bắt buộc và định dạng trước khi gửi. | II.1.3 đ7 |
| YC-MOB-082 | Điểm danh huấn luyện bằng mã QR: cán bộ phụ trách hiện mã QR có chữ ký số, đổi mã theo chu kỳ cấu hình; người dùng quét bằng camera; hệ thống ghi lượt điểm danh theo buổi, theo ngày. Thời điểm hợp lệ của mã được máy chủ kiểm tra theo dấu thời gian đã ký, không theo đồng hồ của điện thoại. | II.1.3 đ7 |
| YC-MOB-083 | Người dùng xem số buổi đã điểm danh, số buổi đã được cán bộ xác nhận trên tổng số buổi của đợt huấn luyện. | II.1.3 đ7 |
| YC-MOB-084 | Danh mục dùng chung (đơn vị, loại phản ánh, mức độ khẩn, khóa kiểm mã QR và danh mục khác ứng dụng cần) tự đồng bộ từ Phần mềm nội bộ. Ứng dụng chỉ giữ bộ nhớ đệm, không tự tạo danh mục riêng; hiện thời điểm cập nhật danh mục. | II.1.3 đ7; II.1.1 đ4 |

#### UC-MOB-13. Điền biểu mẫu khai báo, khảo sát

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; cán bộ soạn nội dung |
| Mục đích | Thu thập thông tin từ người dùng mà không phát hành lại ứng dụng. |
| Tiền điều kiện | Biểu mẫu đã được cấu hình và duyệt trên phía Phần mềm nội bộ, giao tới đơn vị của người dùng. |
| Kết quả | Bản khai báo đã gửi, cán bộ xem được kết quả. |
| Yêu cầu đáp ứng | YC-MOB-079, YC-MOB-080, YC-MOB-081, YC-MOB-067 |

**Luồng chính**

1. Người dùng nhận thông báo có biểu mẫu mới; mở danh sách biểu mẫu.
2. Ứng dụng hiện biểu mẫu theo cấu hình; điền sẵn ô có trong hồ sơ.
3. Người dùng nhập, chọn, đính kèm theo từng trường.
4. Ứng dụng kiểm tra bắt buộc và định dạng; người dùng gửi.
5. Cán bộ xem tổng hợp kết quả trên phía quản trị.

**Luồng phụ**

- Người dùng lưu nháp và quay lại sau.
- Quá hạn: biểu mẫu đóng, không gửi được.
- Mất kết nối khi gửi: bản khai vào hàng chờ gửi.

**Tiêu chí chấp nhận**

- UC-MOB-13-TC01. Thêm một biểu mẫu mới có đủ tám loại trường trên phía quản trị thì ứng dụng đang cài hiện và gửi được biểu mẫu đó, không cần cài lại.
- UC-MOB-13-TC02. Trường bắt buộc để trống thì không gửi được; trường số nhập chữ thì báo lỗi.
- UC-MOB-13-TC03. Ô có sẵn trong hồ sơ được điền sẵn đúng giá trị.

#### UC-MOB-14. Điểm danh huấn luyện bằng mã QR

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; cán bộ phụ trách huấn luyện |
| Mục đích | Ghi điểm danh nhanh, chống điểm danh hộ. |
| Tiền điều kiện | Người dùng thuộc danh sách triệu tập của đợt huấn luyện; cán bộ đang hiện mã QR của buổi. |
| Kết quả | Lượt điểm danh được ghi vào đợt huấn luyện trên Phần mềm nội bộ. |
| Yêu cầu đáp ứng | YC-MOB-082, YC-MOB-083, YC-MOB-074 |

**Luồng chính**

1. Người dùng mở mục Điểm danh, bấm Quét; ứng dụng xin quyền camera nếu chưa có.
2. Người dùng quét mã QR; ứng dụng kiểm tra chữ ký bằng khóa đã đồng bộ.
3. Ứng dụng gửi lượt quét; máy chủ kiểm tra thời điểm theo dấu thời gian đã ký, kiểm tra người dùng thuộc danh sách triệu tập.
4. Hệ thống ghi lượt điểm danh; cán bộ phụ trách xác nhận trên Phần mềm nội bộ.

**Luồng phụ**

- Mã sai chữ ký hoặc hết hạn: từ chối, báo lý do.
- Mất kết nối: lượt quét vào hàng chờ gửi, gửi khi có mạng.
- Người dùng không thuộc danh sách triệu tập: từ chối.

**Tiêu chí chấp nhận**

- UC-MOB-14-TC01. Mã QR giả (không đúng chữ ký) bị từ chối cả khi mất kết nối.
- UC-MOB-14-TC02. Đổi giờ điện thoại không làm mã hết hạn được chấp nhận.
- UC-MOB-14-TC03. Lượt điểm danh hiện ở đợt huấn luyện trên Phần mềm nội bộ.

#### UC-MOB-15. Xem thông tin cá nhân và đề nghị sửa

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; cán bộ quản lý hồ sơ |
| Mục đích | Người dùng thấy hồ sơ của mình, sửa chỗ sai mà không nhập lại. |
| Tiền điều kiện | Người dùng đã đăng nhập; hồ sơ đã được chuyển từ Phần mềm nội bộ. |
| Kết quả | Đề nghị được xử lý; hồ sơ cập nhật khi được duyệt. |
| Yêu cầu đáp ứng | YC-MOB-077, YC-MOB-078, YC-MOB-022 |

**Luồng chính**

1. Người dùng mở mục Hồ sơ; ứng dụng hiện thông tin từ hồ sơ.
2. Người dùng chọn trường sai, bấm Đề nghị sửa, nhập giá trị đúng, đính kèm giấy tờ, xác nhận bằng PIN.
3. Đề nghị chuyển vào Phần mềm nội bộ; cán bộ xử lý, chỉ huy duyệt.
4. Kết quả trả về ứng dụng; hồ sơ hiện giá trị mới khi được duyệt.

**Luồng phụ**

- Đề nghị bị từ chối: người dùng thấy lý do.

**Tiêu chí chấp nhận**

- UC-MOB-15-TC01. Hồ sơ trên ứng dụng khớp hồ sơ trên Phần mềm nội bộ sau lần đồng bộ.
- UC-MOB-15-TC02. Ứng dụng không hiện dân tộc, tôn giáo.
- UC-MOB-15-TC03. Đề nghị được duyệt thì trường mới hiện trên cả hai phía.

### 3.9. Quản lý phiên bản ứng dụng và API

Căn cứ: II.1.3 đ11.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-085 | API của phân hệ di động có đánh số phiên bản trong đường dẫn (ví dụ /m/v1). Máy chủ giữ tương thích tối thiểu với 01 phiên bản ứng dụng liền trước. | II.1.3 đ11 |
| YC-MOB-086 | Ứng dụng gửi số phiên bản của mình trong mọi lời gọi; kiểm tra phiên bản khi khởi động bằng điểm thông tin không cần đăng nhập. | II.1.3 đ11 |
| YC-MOB-087 | Phiên bản thấp hơn mức tối thiểu do Bên A cấu hình: ứng dụng hiện màn yêu cầu cập nhật bắt buộc, chặn mọi chức năng khác, dẫn tới kho ứng dụng; dữ liệu nháp được giữ. | II.1.3 đ11 |
| YC-MOB-088 | Phiên bản thấp hơn bản mới nhất nhưng không thấp hơn mức tối thiểu: ứng dụng hiện thông báo có bản mới kèm nội dung giới thiệu, người dùng được bỏ qua. | II.1.3 đ11 |
| YC-MOB-089 | Máy chủ từ chối lời gọi từ ứng dụng thấp hơn mức tối thiểu bằng mã lỗi riêng; ứng dụng chuyển sang màn yêu cầu cập nhật khi nhận mã này. | II.1.3 đ11 |

#### UC-MOB-16. Kiểm tra phiên bản và buộc cập nhật

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng; quản trị viên |
| Mục đích | Người dùng không dùng bản quá cũ, không tương thích hoặc có lỗi bảo mật. |
| Tiền điều kiện | Quản trị viên đã cấu hình phiên bản tối thiểu và mới nhất. |
| Kết quả | Ứng dụng chạy đúng bản được phép hoặc dẫn người dùng tới kho ứng dụng. |
| Yêu cầu đáp ứng | YC-MOB-085, YC-MOB-086, YC-MOB-087, YC-MOB-088, YC-MOB-089 |

**Luồng chính**

1. Người dùng mở ứng dụng; ứng dụng gọi điểm thông tin phiên bản.
2. Ứng dụng so bản đang cài với mức tối thiểu và bản mới nhất.
3. Bản đang cài đạt mức tối thiểu và là bản mới nhất: tiếp tục bình thường.

**Luồng phụ**

- Thấp hơn mức tối thiểu: hiện màn "Cần cập nhật ứng dụng", chỉ có nút tới kho ứng dụng.
- Thấp hơn bản mới nhất: hiện thông báo có bản mới, cho bỏ qua.
- Đang dùng thì quản trị viên nâng mức tối thiểu: lời gọi kế tiếp bị từ chối với mã lỗi riêng, ứng dụng chuyển sang màn cập nhật.
- Không gọi được điểm thông tin (mất mạng): dùng kết quả kiểm tra gần nhất.

**Tiêu chí chấp nhận**

- UC-MOB-16-TC01. Đặt mức tối thiểu cao hơn bản đang cài thì ứng dụng chỉ còn màn cập nhật, không vào được chức năng khác.
- UC-MOB-16-TC02. Bản liền trước bản mới nhất vẫn gọi được mọi API khi mức tối thiểu cho phép.
- UC-MOB-16-TC03. Bản nháp phản ánh còn nguyên sau khi cập nhật ứng dụng.

### 3.10. Quyền truy cập thiết bị và bảo vệ dữ liệu trên thiết bị

Căn cứ: II.1.3 đ9; IV (bảo mật); VI (OWASP MASVS hồ sơ MAS-L2); BG1.3 (quyền truy cập thiết bị); BG1.13.

Bảng quyền truy cập thiết bị:

| Quyền | Dùng cho | Thời điểm xin | Khi bị từ chối |
|---|---|---|---|
| Camera | Quét mã QR điểm danh; chụp ảnh đính kèm phản ánh | Lần đầu mở màn quét hoặc chụp | Không quét, không chụp được; các chức năng khác dùng bình thường; ứng dụng chỉ dẫn mở lại quyền trong cài đặt |
| Thông báo | Nhận thông báo đẩy | Sau lần đăng nhập đầu, có màn giải thích | Không nhận thông báo đẩy; tin mới xem trong mục Thông báo |
| Sinh trắc học (Face ID, vân tay) | Mở khóa ứng dụng | Khi người dùng bật đăng nhập sinh trắc | Dùng PIN |
| Ảnh, tệp | Đính kèm phản ánh, biểu mẫu | Dùng bộ chọn của hệ điều hành; không xin quyền đọc toàn bộ thư viện ảnh | — |
| Vị trí (khi dùng ứng dụng) | Gửi kèm vị trí trong phản ánh | Chỉ khi người dùng bật gửi kèm vị trí | Gửi không kèm vị trí |

Ứng dụng không xin quyền danh bạ, micro (trừ khi gửi tệp âm thanh do người dùng tự chọn), vị trí nền, đọc tin nhắn, cuộc gọi.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-091 | Ứng dụng chỉ xin các quyền trong bảng trên, đúng thời điểm cần dùng, kèm lời giải thích mục đích bằng tiếng Việt. Từ chối một quyền chỉ tắt chức năng cần quyền đó. | BG1.3; II.1.3 đ9 |
| YC-MOB-092 | Thẻ đăng nhập, khóa mã hóa, khóa thiết bị giữ trong kho bảo mật của hệ điều hành. Dữ liệu cá nhân lưu trên thiết bị đều được mã hóa. | II.1.3 đ9; VI |
| YC-MOB-093 | Không cho sao lưu dữ liệu ứng dụng lên đám mây hoặc sang thiết bị khác. | II.1.3 đ9; VI |
| YC-MOB-094 | Chặn chụp, quay màn hình ở các màn có dữ liệu cá nhân (Android); che nội dung khi ứng dụng ở màn đa nhiệm (iOS và Android). | II.1.3 đ9; VI |
| YC-MOB-095 | Ghim chứng thư số (certificate pinning) khi kết nối máy chủ phân hệ di động và dịch vụ trợ lý AI; có cơ chế thay chứng thư được cấu hình trước. | VI; BG1.17 |
| YC-MOB-096 | Phát hiện thiết bị đã root, jailbreak, ứng dụng bị sửa đổi hoặc chạy dưới trình gỡ lỗi. Khi phát hiện: cảnh báo người dùng, chặn yêu cầu có dữ liệu cá nhân và biểu mẫu có trường điền sẵn; ghi sự kiện về máy chủ. Mức xử lý do Bên A duyệt tại BG1.9. | VI; BG1.9 |
| YC-MOB-097 | Bản phát hành bật làm rối mã và chống dịch ngược; ký bằng khóa phát hành của Bên A; không chứa khóa bí mật, địa chỉ thử nghiệm hay chế độ mô phỏng. | VI; BG1.17; BG1.21 |
| YC-MOB-098 | Ứng dụng không ghi dữ liệu cá nhân, thẻ đăng nhập vào nhật ký của thiết bị. | VI |
| YC-MOB-099 | Dữ liệu của tài khoản trên thiết bị (hàng chờ gửi, bộ nhớ đệm, thẻ đăng nhập) bị xóa khi đăng xuất đầy đủ hoặc khi tài khoản bị thu hồi; lịch sử hỏi đáp xóa theo YC-MOB-058. | II.1.3 đ9 |

#### UC-MOB-20. Cấp và thu hồi quyền truy cập thiết bị

| Mục | Nội dung |
|---|---|
| Tác nhân | Người dùng |
| Mục đích | Người dùng quyết định quyền nào ứng dụng được dùng. |
| Tiền điều kiện | Ứng dụng đã cài. |
| Kết quả | Ứng dụng chỉ dùng quyền đã được cấp. |
| Yêu cầu đáp ứng | YC-MOB-091, YC-MOB-038, YC-MOB-033 |

**Luồng chính**

1. Người dùng mở chức năng cần quyền (ví dụ quét QR).
2. Ứng dụng hiện lời giải thích mục đích, rồi gọi hộp thoại xin quyền của hệ điều hành.
3. Người dùng cho phép; chức năng chạy.

**Luồng phụ**

- Người dùng từ chối: chức năng báo không dùng được, chỉ dẫn mở lại trong cài đặt; chức năng khác bình thường.
- Người dùng thu hồi quyền trong cài đặt hệ điều hành: lần dùng sau ứng dụng xin lại.

**Tiêu chí chấp nhận**

- UC-MOB-20-TC01. Cài mới và dùng hết chức năng trừ quét QR, chụp ảnh, vị trí: ứng dụng không xin quyền camera, vị trí.
- UC-MOB-20-TC02. Từ chối quyền camera vẫn gửi được phản ánh không kèm ảnh chụp.
- UC-MOB-20-TC03. Danh sách quyền khai báo trong gói cài khớp bảng quyền của mục 3.10.

## 4. Yêu cầu phi chức năng

Căn cứ: mục IV, VI Phụ lục 01.

| Mã | Yêu cầu | Căn cứ |
|---|---|---|
| YC-MOB-101 | Đáp ứng 100.000 tài khoản và 2.000 người dùng đồng thời. | IV |
| YC-MOB-102 | Thao tác thông thường trên ứng dụng và API: tối đa 3 giây ở P95. Tra cứu nhiều điều kiện, xuất tệp: tối đa 10 giây ở P95. Đo theo điều kiện tại mục IV, không tính thời gian truyền mạng bên ngoài hệ thống. | IV |
| YC-MOB-103 | Trợ lý AI bắt đầu hiển thị câu trả lời trong tối đa 10 giây ở P90. | IV |
| YC-MOB-104 | Mức sẵn sàng 99% theo tháng cho phần mềm do Bên B phát triển. | IV |
| YC-MOB-105 | Hỗ trợ iOS 16 trở lên và Android 10 trở lên; kiểm thử trên tối thiểu 02 thiết bị iOS và 03 thiết bị Android phổ biến. | IV; BG1.16 |
| YC-MOB-106 | Bảo mật đáp ứng TCVN 14423:2026 theo cấp độ được phê duyệt, phần thuộc phạm vi phần mềm; kiểm tra theo OWASP MASVS 2.1.0 hồ sơ MAS-L2, gồm chống dịch ngược; API kiểm tra theo OWASP ASVS 5.0 Mức 2 và OWASP API Security Top 10 2023. | IV; VI |
| YC-MOB-107 | Mọi kết nối dùng TLS 1.2 trở lên; kết nối giữa máy chủ phân hệ di động và mạng nội bộ dùng TLS hai chiều, gói có chữ ký số. | IV; VI |
| YC-MOB-108 | Toàn bộ dữ liệu lưu tại Việt Nam, trên hạ tầng do Bên A chỉ định. Không gửi dữ liệu ra ngoài lãnh thổ khi chưa có văn bản phê duyệt của Bên A. | IV; III.2.2 |
| YC-MOB-109 | Thời hạn lưu trên phân hệ di động theo chính sách BG2.14 và BG1.13; mặc định: tệp đính kèm 7 ngày sau khi Phần mềm nội bộ xác nhận đã nhận; nội dung đơn 90 ngày sau khi kết thúc; dữ liệu hồ sơ cá nhân 24 tháng. Quản trị viên cấu hình được. | II.1.3 đ9; III.2.1 |
| YC-MOB-110 | Sao lưu, khôi phục: RPO không quá 24 giờ; RTO không quá 04 giờ cho sự cố thuộc phạm vi phần mềm. | IV |
| YC-MOB-111 | Giao diện tiếng Việt; tuân thủ hướng dẫn giao diện của Apple và Google; hỗ trợ cỡ chữ động của hệ điều hành và độ tương phản theo WCAG 2.1 mức AA. | VI; BG1.8 |
| YC-MOB-112 | Mọi màn có trạng thái lỗi rõ ràng: hết phiên, tài khoản bị khóa, lỗi máy chủ, trợ lý AI quá tải, bị từ chối quyền, danh sách trống, mất kết nối. | II.1.3 đ6; BG1.8 |
| YC-MOB-113 | Nhật ký trên máy chủ phân hệ di động ghi mọi thao tác thêm, sửa, xóa dữ liệu và mọi lần xem dữ liệu nhạy cảm; lưu tối thiểu 12 tháng; chống sửa đổi. | II.1.1 đ8; BG1.11 |
| YC-MOB-114 | Kích thước bản cài không quá 60 MB; ứng dụng khởi động tới trang chủ trong tối đa 3 giây trên thiết bị kiểm thử khi đã đăng nhập. | IV |

## 5. Giao diện với hệ khác

| Mã | Giao diện | Chiều | Cách kết nối | Dữ liệu | Căn cứ |
|---|---|---|---|---|---|
| YC-MOB-121 | Ứng dụng ↔ máy chủ phân hệ di động | Hai chiều | HTTPS, API REST có số phiên bản; thẻ truy cập OIDC; khóa chống trùng khi ghi | Mọi chức năng của ứng dụng; đặc tả tại BG1.6 (OpenAPI) | II.1.3 đ11 |
| YC-MOB-122 | Máy chủ phân hệ di động ↔ Phần mềm nội bộ | Hai chiều, qua cổng kết nối giữa Internet và mạng nội bộ | Gói dữ liệu có chữ ký số, TLS hai chiều; phía mạng nội bộ chủ động mở kết nối; kiểm toàn vẹn tệp bằng mã băm | Vào trong: phản ánh, yêu cầu dữ liệu cá nhân, đề nghị sửa hồ sơ, lượt điểm danh, kết quả khảo sát, trạng thái tài khoản. Ra ngoài: tài khoản, hồ sơ cá nhân, trạng thái xử lý đơn, tin tức, biểu mẫu, danh mục, khóa mã QR | II.1.3 đ3, đ5, đ7; IV |
| YC-MOB-123 | Ứng dụng, máy chủ phân hệ di động ↔ dịch vụ xác thực | Hai chiều | OpenID Connect, luồng mã ủy quyền có PKCE | Đăng nhập, TOTP, thẻ, đăng xuất, khóa tài khoản | II.1.3 đ1 |
| YC-MOB-124 | (ĐK) Dịch vụ xác thực ↔ VNeID | Hai chiều | Theo chuẩn kết nối do Bên A bàn giao (BG2.12) | Định danh, số định danh cá nhân | II.1.3 đ1; III.2.3 |
| YC-MOB-125 | Máy chủ phân hệ di động → dịch vụ thông báo đẩy (APNs, FCM) | Ra | HTTPS, theo API của nhà cung cấp được Bên A phê duyệt tại BG1.4 | Mã thiết bị, câu thông báo cố định, loại và mã mục | II.1.3 đ2 |
| YC-MOB-126 | Ứng dụng ↔ dịch vụ trợ lý AI dành cho ứng dụng | Hai chiều | HTTPS, sự kiện máy chủ gửi (SSE); thẻ truy cập của người dùng | Câu hỏi, câu trả lời, trích dẫn, trạng thái hàng đợi, đánh giá | II.1.3 đ4; III.2.2 |
| YC-MOB-127 | Ứng dụng → kho ứng dụng (App Store, Google Play hoặc kênh Bên A chỉ định) | Ra | Liên kết mở kho ứng dụng | Cập nhật phiên bản | II.1.3 đ11 |
| YC-MOB-128 | Máy chủ phân hệ di động → hệ thống giám sát, nhật ký tập trung | Ra | Theo thiết kế BG1.11 | Nhật ký ứng dụng, an ninh, chỉ số | BG1.11 |

## 6. Truy vết tới Phụ lục 01

| Điểm Phụ lục 01 | Mã yêu cầu |
|---|---|
| II.1.3 đ1 — Đăng ký, đăng nhập, xác thực; VNeID; tài khoản tạm | YC-MOB-001 đến YC-MOB-015 |
| II.1.3 đ2 — Tra cứu, tin tức, thông báo; thông báo đẩy | YC-MOB-025 đến YC-MOB-034 |
| II.1.3 đ3 — Phản ánh, kiến nghị; theo dõi; chuyển phân hệ nghiệp vụ | YC-MOB-035 đến YC-MOB-049 |
| II.1.3 đ4 — Trợ lý AI-2 | YC-MOB-050 đến YC-MOB-059; YC-MOB-103 |
| II.1.3 đ5 — Quản lý nội dung từ Phần mềm nội bộ | YC-MOB-060 đến YC-MOB-067 |
| II.1.3 đ6 — Mất kết nối; lưu nháp, gửi lại | YC-MOB-068 đến YC-MOB-076 |
| II.1.3 đ7 — Giảm thao tác: hồ sơ, biểu mẫu động, QR, sinh trắc, danh mục | YC-MOB-007, YC-MOB-077 đến YC-MOB-084 |
| II.1.3 đ8 — Công nghệ phát triển | Mục 2.3 (ràng buộc); YC-MOB-105 |
| II.1.3 đ9 — Số người dùng; bảo vệ dữ liệu cá nhân | YC-MOB-091 đến YC-MOB-099, YC-MOB-101, YC-MOB-109 |
| II.1.3 đ10 — Quyền riêng tư; đồng ý, rút đồng ý; yêu cầu của chủ thể dữ liệu | YC-MOB-016 đến YC-MOB-024 |
| II.1.3 đ11 — Phiên bản ứng dụng và API; buộc cập nhật | YC-MOB-085 đến YC-MOB-089 |
| I — Danh mục chức năng cấu hình dòng 4; Giới hạn của chức năng cấu hình (c) | YC-MOB-079, YC-MOB-080 |
| IV, VI — Phi chức năng, bảo mật | YC-MOB-101 đến YC-MOB-114 |
| VIII BG1.3 — quyền truy cập thiết bị | Mục 3.10; YC-MOB-091 |

## 7. Nội dung cần Bên A xác nhận

| STT | Nội dung | Yêu cầu liên quan |
|---|---|---|
| 1 | Đề xuất thay đổi CR-07 về việc đặt trang quản trị tin tức, khảo sát trên phân hệ di động thay cho Phần mềm nội bộ. | YC-MOB-060 |
| 2 | Đề xuất thay đổi CR-02, CR-03, CR-04, CR-05 về trợ lý AI (DQTV-CR-CHUNG-v1.0). | YC-MOB-053 đến YC-MOB-055 |
| 3 | Mức xử lý khi phát hiện thiết bị root, jailbreak (cảnh báo, chặn một phần hay chặn toàn bộ). | YC-MOB-096 |
| 4 | Thời hạn trả lời yêu cầu xem, chỉnh sửa, xóa dữ liệu cá nhân và đơn vị chịu trách nhiệm trả lời. | YC-MOB-020 |
| 5 | Hiệu lực pháp lý của đơn khiếu nại, tố cáo gửi qua ứng dụng (xác thực lại trước khi gửi, ghi thời điểm và mã băm). | YC-MOB-041 |
