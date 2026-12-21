# Đối chiếu vai và phạm vi DQTV

Đối chiếu ngày 21/12/2026 từ `dqtv-app/seed/keycloak-realm.json`, bảng chức năng theo vai H1 và phụ lục A tài liệu quản trị H1. Hash nguồn nằm trong `doi-chieu-vai-seed.json`. Các tệp này mô tả nguồn trên máy, chưa xác nhận realm đang chạy trên web.

- `tai-khoan-vai-pham-vi-seed.csv`: một dòng cho mỗi cặp tài khoản và vai `AC-`, kèm phạm vi và mã người làm theo seed. Không chứa mật khẩu.
- `ma-tran-vai-man-h1.csv`: tổng hợp số tài khoản seed và đường dẫn xuất hiện trong bảng hướng dẫn H1 theo vai. Số dòng hướng dẫn không phải số phép kiểm hoặc số quyền đã xác minh.
- `ho-so.json`: ánh xạ tên 41 mã vai seed. Ba tên `AC-CTVbn`, `AC-NVQKt`, `AC-TCT` lấy từ phụ lục A tài liệu quản trị vì không có trong CSV hướng dẫn chức năng.

Realm có 150 tài khoản mang vai `AC-` và 152 cặp tài khoản-vai. Cả 41 vai có tài khoản trong seed. Ba vai trên không có dòng trong CSV hướng dẫn chức năng; điều này không chứng minh vai không có màn hình hoặc không có quyền. Ví dụ workflow `procurement/workflow/procurement.yaml` có `AC-NVQKt`, các workflow khen thưởng có `AC-CTVbn`. Mã app cũng ghi thay đổi nghiệp vụ đối với `AC-TCT` trong `budget/workflow/budget-commune.yaml`; không suy quyền hiện tại chỉ từ mô tả vai.

Cần nối tiếp từng dòng hướng dẫn với menu, đường dẫn, hồ sơ, action và điều kiện trong mã app. Phân biệt quyền khai báo, quyền thực tế ở máy chủ và phần ITA đã quan sát; chưa dùng bảng này làm kết luận kiểm quyền. Các CSV đối chiếu chưa phải định dạng ITA tự nạp để chạy.

## Vai và phạm vi địa bàn

Theo `DQTV-ADM-H1-v1.1.md` mục 4.1 và 4.3, vai liên quan đến màn và bước; cấp và mã đơn vị quyết định phạm vi dữ liệu. Hướng dẫn sử dụng H1 mục 1.3 còn nêu vai theo cấp hồ sơ, người được phân công, đơn vị chủ, chặng và giấy tờ có thể ảnh hưởng thao tác. Vì vậy không gom mọi tài khoản cùng vai thành một lần kiểm. Phần sau dấu chấm của tên đăng nhập chỉ là tên: lấy cấp và mã phạm vi từ thuộc tính tài khoản, không suy từ hậu tố.

Ví dụ trong seed: `tlql.ductinh` thuộc xã mã `18277`, tỉnh `42`; `tlql.ducdong` thuộc xã `18304`, tỉnh `42`; `tlql.quephong` thuộc xã `16738`, tỉnh `40`. Cùng vai `AC-TLQL` nhưng khác địa bàn. `bchqs.hatinh` có cấp tỉnh mã `42`, `pdq.qk4` có cấp quân khu `QK4`, còn `cuc.dqtv` có cấp trung ương. Không suy `tlql.hatinh` tồn tại từ tên ví dụ: phải kiểm tra seed hoặc realm đang chạy.

`ma-tran-vai-pham-vi-seed.csv` nhóm theo vai và toàn bộ thuộc tính phạm vi được liệt kê, có tên tài khoản; 152 cặp chia thành 149 nhóm. Nhóm này chỉ hỗ trợ chọn mẫu, không chứng minh các tài khoản trong nhóm tương đương: `actor`, chức danh, nhiều vai, phân công và dữ liệu hồ sơ vẫn có thể khác. Chi tiết từng tài khoản nằm trong `tai-khoan-vai-pham-vi-seed.csv`.

Khi nối với workflow và chạy thử cần phân biệt: cùng vai cùng xã khác người; cùng vai khác xã cùng tỉnh; khác tỉnh; cùng quân khu và khác quân khu; vai cấp trên với hồ sơ cấp dưới; đơn vị cơ quan, bộ ngành, cơ sở và trung tâm. Kiểm theo quan hệ đơn vị thực tế và điều kiện có căn cứ, gồm quyền xem danh sách, mở trực tiếp hồ sơ và thực hiện bước. Ghi rõ thiếu tài khoản hoặc hồ sơ phù hợp; không kết luận từ dữ liệu rỗng hay nút bị ẩn. Bảng seed không chứng minh web đang dùng đúng cấu hình đó.

## Khai báo bước trong app

`ma-tran-buoc-workflow.jsonl` trích 1.406 bước từ 118 tệp workflow của app tại thời điểm đối chiếu. Mỗi dòng giữ action, toàn bộ khai báo bước, vai mặc định và vai theo cấp trong workflow, đường dẫn, số dòng và SHA-256 của tệp nguồn. Sinh lại bằng `python3 du-an/dqtv/sinh-ma-tran-workflow.py` (cần PyYAML); công cụ chỉ đọc app và ghi trong `du-an/dqtv`.

Đây là bảng nguồn thô, chưa phải quyền đã giải quyết: vai trong bước có thể là bí danh, vai theo cấp còn có quy tắc chung hoặc xử lý ở tầng dịch vụ. Ví dụ `draftOutgoingDocument` có vai `drafter`, workflow ghi thêm các vai theo cấp và mô tả trường hợp dịch vụ nới vai. Không suy mọi vai/tài khoản của một cấp đều được phép từ một dòng này. Cần nối tiếp nguồn phân giải vai, điều kiện và đường dẫn màn, rồi kiểm thực tế. Bảng JSONL chưa được ITA nạp tự động.
