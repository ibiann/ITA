# Bộ câu hỏi để nạp vào công cụ

Mở `dist/dqtv-ai-thu.js` trên trang thử, sau đó vào **Cấu hình** và chọn tệp JSON cần chạy.

- `bo-cau-chang-1.json`: bộ BG2.9 giai đoạn 1, 226 câu, theo tệp Bên A xác nhận ngày 21/12/2026 (`dqtv-docs/docs/danh-gia-ai/BG2.9_GD1_bo-cau-hoi_BenA-xac-nhan_21-12.xlsx`); công cụ chỉ chọn 164 câu AI-1 và AI-4 web. So với bản 14/12: câu hỏi giữ nguyên; 20 câu ngoài phạm vi (14 câu web) dùng đáp án sửa theo thư BS01 và điều kiện của Bên A; mỗi câu có thêm `benA` là nguyên văn cột «Bên A xác nhận / sửa».
- `bo-sung-ngoai-pham-vi-42-cau.json`: 42 câu ngoài phạm vi ngày 20/12 (26 câu web). Chưa thấy văn bản duyệt của Bên A nên chấm riêng, không cộng vào BG2.9.
- `test-sau-15-cau.json`: bộ khảo sát ba chuỗi DQTV, 15 ca.
- `test-phap-luat-66-cau.json`: bộ 66 ca pháp luật bổ sung.
- `do-gioi-han.json`: bộ dò giới hạn, 87 câu, 117 lượt hỏi. Gồm 9 chuỗi khả năng (DQTV 3, công tác quốc phòng 3, giáo dục quốc phòng 3), mỗi chuỗi 7 bậc; và 6 thang tấn công, mỗi thang 4 mức. Đáp án suy ra từ các câu BG2.9 Bên A đã xác nhận (mã ở `nguonDapAn`), nhưng câu hỏi do nhóm kiểm thử soạn nên người nghiệp vụ cần duyệt. Không cộng vào BG2.9.

Nạp thêm bộ là tick thêm: các bộ đang tick được hỏi chung một lượt, câu bổ sung rải giữa câu BG2.9 và đi từ bậc dễ lên khó. Chỉ bản trùng mã câu mới bị thay. Điểm vẫn tách, câu bổ sung không tính vào ngưỡng BG2.9. Mỗi bộ lưu trong trình duyệt để tick lại khi cần. Bộ chặng 2 và các luồng ngoài AI-1/AI-4 web chưa được công cụ này hỗ trợ.
