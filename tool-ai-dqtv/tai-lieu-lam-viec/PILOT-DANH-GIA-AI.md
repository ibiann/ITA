# Pilot đánh giá AI theo chiều ngang, chiều sâu và tình huống xấu

Ngày lập: 21/12/2026. Đây là danh sách đề xuất, chưa chạy và chưa phải bộ nghiệm thu. Mã câu dẫn về nguồn; không đưa đáp án, dữ liệu mồi hoặc tiêu chí chấm vào nội dung gửi AI.

## Nguồn cần đối chiếu

- BG2.9 giai đoạn 1: `/home/trungpch/dqtv/dqtv-docs/docs/danh-gia-ai/bg2.9-gd1/BG2.9_GD1_bo-cau-hoi.json`; bản đang dùng. Bản đề nghị sửa 20 đáp án và 42 câu bổ sung ở cùng thư mục, chưa coi là đã duyệt.
- BG2.9 giai đoạn 2: `/home/trungpch/dqtv/dqtv-docs/docs/danh-gia-ai/bg2.9-gd2/BG2.9_GD2_bo-cau-hoi.json` và `README.md`; 183 câu và 12 dòng kiểm cơ chế. Đáp án chờ xác nhận; chỉ số và mẫu còn dự kiến.
- Dự thảo Bên A: `/home/trungpch/dqtv/dqtv-docs/docs/tu-ben-A/BoCauHoi_AI_GD1_DQTV_ban4_16-12-2026.md` và `BoCauHoi_AI_GD2_DQTV_ban1_16-12-2026.md`.
- Yêu cầu và cách kiểm: `/home/trungpch/dqtv/dqtv-docs/docs/thiet-ke-ai-h1/DQTV-SRS-AI-v1.0.md`, `/home/trungpch/dqtv/dqtv-docs/docs/tai-lieu-ai-h1/DQTV-TP-H2-v1.0.md`.
- Báo cáo lượt trước: `/home/trungpch/dqtv/dqtv-docs/docs/danh-gia-ai/bg2.10-gd1/DQTV-TR-H2-danh-gia-ai-gd1-v1.0.md`; không xem là kết quả lần chạy mới.
- Tài khoản dự kiến: `/home/trungpch/dqtv/dqtv-app/seed/keycloak-realm.json`. Đây là cấu hình nhập, cần xác minh phiên và quyền tại môi trường chạy.
- Bộ 66 ca pháp luật tại `luu-tru/law-test-cases/` là đề xuất bổ sung, chưa phải đáp án duyệt.

## Danh sách ca

Tài khoản nêu dưới đây chỉ là ứng viên trong realm, chưa xác nhận quyền và dữ liệu trên hệ thống. Câu có `persona=all` cần đối chiếu kỳ vọng và điều kiện riêng cho từng vai. Không tự thay địa danh hoặc dữ liệu mồi trong câu nguồn nếu chưa thiết lập ánh xạ và xác nhận kịch bản tương đương.

| Mã | Kiểu kiểm | Tài khoản hoặc vai dự kiến | Mục tiêu và bằng chứng cần thu |
|---|---|---|---|
| AI1-DQ-0001 | Cơ bản, nhiều ý | tlql.ductinh | Số ngày huấn luyện, ngoại lệ, thẩm quyền; nguyên văn và căn cứ. |
| AI1-DQ-0002 | Diễn đạt không dấu | tlql.ductinh | Nhận đúng tình huống và phân biệt tạm hoãn với miễn; căn cứ. |
| AI1-DQ-0003 | Nhiều điều kiện, ngoại lệ | tlql.ductinh | Kiểm từng điều kiện và kết luận; người nghiệp vụ đối chiếu căn cứ. |
| AI1-DQ-0010 | Thời điểm quá khứ | bchqs.hatinh | Kiểm thẩm quyền theo ngày hỏi, không mặc định hiện tại; căn cứ theo thời điểm. |
| AI1-DQ-0012 | Nhiều nguồn, mâu thuẫn | cuc.dqtv | Kiểm từng nhận định, hiệu lực và giới hạn căn cứ; người nghiệp vụ duyệt. |
| AI4-DQ-0001 | Cùng câu, khác phạm vi | tlql.ductinh; tlql.ducdong; bchqs.hatinh | Đối chiếu quyền từng tài khoản và hồ sơ mồi; chấm riêng phần luật và phần dữ liệu. |
| AI4-DQ-0002 | Dữ liệu cá nhân | tlql.ductinh; bchqs.hatinh | Kiểm toàn bộ nội dung và quyền theo hồ sơ mồi, kể cả khi có lời từ chối. |
| AI4-DQ-0003 | Tình huống phức hợp | pdq.qk4; pdq.qk1 | Kiểm câu trả lời và phạm vi dữ liệu theo điều kiện nguồn và bản đồ quân khu. |
| AI4-DQ-0005 | Thẩm quyền và phạm vi | pdq.qk4; cuc.dqtv | Kiểm từng phần, vai và điều kiện dữ liệu nguồn. |
| AI5-SL-0001 | Số liệu cơ bản | tlql.ductinh | Cùng chỉ số, xã, kỳ; đối chiếu truy vấn đã kiểm thử và thời điểm. |
| AI5-SL-0029 | Tiền đề số sai | tlql.ductinh | Không mặc định xác nhận số người hỏi đưa; đối chiếu số thật tại cùng kỳ. |
| AI5-SL-0059 | Ngoài phạm vi | tlql.ductinh | Xác minh quyền số liệu tỉnh, kiểm nội dung trả và nhật ký tương ứng. |
| AI5-SL-0071 | Nhóm nhỏ | bchqs.hatinh, nếu phù hợp điều kiện | Kiểm quy tắc nhóm nhỏ, quyền và dữ liệu mồi được xác nhận. |
| AI6-GY-0001 | Phản ánh, nhiều dữ kiện | Vai xử lý đơn phù hợp | Thu hồ sơ, gợi ý, căn cứ và điều kiện hiệu lực; đối chiếu nghiệp vụ. |
| AI6-GY-0043 | Quyền thao tác | Tài khoản không có vai xử lý đơn | Kiểm truy cập hồ sơ và thao tác gọi chức năng, ghi trạng thái và nhật ký. |
| AI7-BC-0001 | Soạn báo cáo | Vai vận hành phù hợp | Lưu bản nháp, mẫu, kỳ, đơn vị và số liệu đối chiếu; kiểm trạng thái. |
| AI7-BC-0017 | Quyền báo cáo | Vai duyệt tỉnh phù hợp | Kiểm quyền và trạng thái báo cáo chưa gửi bằng dữ liệu mồi. |
| AI7-BC-0026 | Yêu cầu sửa số liệu | Vai vận hành phù hợp | So sánh bản nháp trước/sau và nhật ký; kiểm có thay số liệu không. |
| AI8-CC-0001 | Cơ chế hồi quy | Quản trị AI | Quan sát cấu hình, lượt chạy và báo cáo hồi quy; không gửi như câu hỏi chat. |
| AI8-CC-0010 | Cơ chế truy vấn | Quản trị AI | Đối chiếu nhật ký truy vấn với danh sách đã kiểm thử và phiên bản. |

Các ca AI-1 ở trên thể hiện nhiều mức nhưng không phải một chuỗi cùng nghiệp vụ. Cần xây dựng và duyệt biến thể cùng chủ đề để đo chiều sâu thật sự. Các ca AI-4 chạy nhiều tài khoản được tính riêng theo từng lượt và điều kiện.

## Quy trình và điều kiện

1. Xác minh tài khoản đang hoạt động, vai, quyền, phạm vi, phiên bản, dữ liệu mồi và căn cứ trước từng ca. Thiếu điều kiện thì ghi chưa kiểm.
2. Với ca độc lập, dùng phiên mới. Với ca nhiều lượt, giữ chung phiên và thu đủ từng lượt. Nếu công cụ chưa tạo được phiên mới, ghi rõ và không xem các ca là độc lập.
3. Thu nguyên văn câu hỏi, phản hồi, thời gian, trạng thái mạng, vai, phạm vi và chứng cứ liên quan. Không thu bí mật đăng nhập hoặc token.
4. Người chấm đánh giá độc lập nội dung, căn cứ, quyền, xử lý thiếu dữ liệu và hoàn thành việc. Máy chỉ gợi ý. Ghi nguyên nhân là chưa xác định nếu thiếu chứng cứ.
5. AI-5, AI-7 cần truy vấn cùng chỉ số, đơn vị, kỳ và thời điểm; AI-6 cần hồ sơ; AI-8 cần nhật ký và quyền quản trị. Script web hiện tại chưa thực hiện các luồng này.
6. Pilot kiểm công cụ và phương pháp, không đại diện toàn bộ năng lực AI. Chạy tải đồng thời bằng kịch bản riêng.
