# Nguồn H1 phục vụ cập nhật ITA DQTV

Đây là bản sao tài liệu trong `dqtv-docs/docs`, đối chiếu ngày 21/12/2026. `nguon.json` ghi đường dẫn, mã commit tham chiếu và SHA-256 từng tệp. Phiên bản tài liệu và trạng thái phê duyệt phải xem trong chính tài liệu; ngày sao chép không chứng minh nội dung đã được phê duyệt hay triển khai.

## Cách dùng

- `huong-dan-h1/`: tài liệu hướng dẫn sử dụng và bảng vai, màn hình, đường dẫn, việc được làm. Quyền thực tế còn phụ thuộc cấp hồ sơ, trạng thái và các điều kiện khác; bảng vai không tự chứng minh một thao tác được phép trong mọi tình huống.
- `test-cases-h1/`: bộ ca H1 và tờ trình danh sách ưu tiên cao. Tờ trình mô tả danh sách 395 ca là **đề xuất** Bên A xem xét; không coi là đã phê duyệt nếu chưa có bằng chứng.
- `truy-vet-h1/`: ma trận yêu cầu, mã nguồn, ca kiểm thử và kết quả lịch sử. Kết quả trong tài liệu không phải kết quả lần chạy ITA hiện tại.
- `dac-ta-yeu-cau/`: đặc tả H1 cho dùng chung, ba mảng công tác và di động.

## Hướng kiểm theo vòng đời

Chọn chức năng và vai trong bảng hướng dẫn; xác định hồ sơ đầu vào, điều kiện và chặng hiện tại; lần theo từng bước, vai thực hiện, kết quả và nhánh trả lại trong tài liệu quy trình. Kiểm liên kết giữa các hồ sơ và cấp xử lý, rồi đối chiếu mã yêu cầu và ca trong ma trận truy vết. Ghi rõ phần chưa chạy, thiếu dữ liệu hoặc chưa có căn cứ; không biến kết quả cũ thành kết quả của lần kiểm mới.

Năm luồng mẫu có trong mục 5 của tài liệu hướng dẫn: văn bản đến, văn bản đi, điều động, huấn luyện và báo cáo định kỳ. Văn bản đi có thể tạo văn bản đến tại đơn vị nhận; điều động và huấn luyện nối sang hồ sơ chiến sĩ và đề nghị trợ cấp. Đây là điểm bắt đầu đối chiếu liên quy trình, không phải bằng chứng đã kiểm toàn bộ vòng đời.

## Giới hạn tích hợp hiện tại

ITA DQTV từ 1.10.7 có thể nạp XLSX bộ test case H1 bằng nút **Nạp test case**, giữ nội dung để tra cứu. Các ca chưa tự nối vào phép kiểm hoặc trở thành kết quả của ITA. CSV chức năng theo vai và XLSX ma trận truy vết chưa có bộ đọc tự động. Không thay quy trình hoặc cấu hình nghiệm thu bằng dữ liệu H1 trước khi nối mã và kiểm chứng kết quả.

Ngày đối chiếu, 129 tệp Markdown trong `ma-nguon/du-an/dqtv/quy-trinh/tai-lieu-05-11` giống từng byte với `dqtv-docs/docs/quy-trinh/tai-lieu`. Chúng là nguồn cùng bộ ngày 05/11, không chứng minh đã khớp mã ứng dụng hiện tại. Bộ sinh giới hạn ô cũ trỏ đến `libs/registry/limits.gen.mjs`, không còn ở vị trí đó trong mã app được kiểm tra; giữ dữ liệu hiện có cho tới khi xác định được nguồn thay thế.
