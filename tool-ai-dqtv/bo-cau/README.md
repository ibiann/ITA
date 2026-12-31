# Bộ câu hỏi để nạp vào công cụ

Mở `dist/dqtv-ai-thu.js` trên trang thử, sau đó vào **Cấu hình** và chọn tệp JSON cần chạy.

- `BG2.9_GD1_BenA-xac-nhan_21-12.json` (**bộ chính, nạp tệp này**): bộ BG2.9 giai đoạn 1, 226 câu, theo tệp Bên A xác nhận ngày 21/12/2026 (bản Excel gốc nằm cạnh: `BG2.9_GD1_BenA-xac-nhan_21-12.xlsx`, chỉ để đọc, không nạp được); công cụ chỉ chọn 164 câu AI-1 và AI-4 web. So với bản 14/12: câu hỏi giữ nguyên; 20 câu ngoài phạm vi (14 câu web) dùng đáp án sửa theo thư BS01 và điều kiện của Bên A; mỗi câu có thêm `benA` là nguyên văn cột «Bên A xác nhận / sửa».
- `cho-xac-nhan/BG2.9_GD1_v1.1_22-12.json`: bộ BG2.9 giai đoạn 1 bản v1.1 ngày 22/12/2026, chép nguyên từ `dqtv-docs/docs/danh-gia-ai/bg2.9-gd1/BG2.9_GD1_bo-cau-hoi-v1.1.json`, không sửa chữ nào. 226 câu, công cụ chạy 164 câu web. Trong đó 9 câu Bên A chưa xác nhận đáp án v1.1 (AI1-DQ-0012, 0020, 0021, 0054, 0055, AI1-QP-0019, 0020, 0023, AI1-GD-0006): vẫn hỏi và chấm, nhưng đếm riêng, không tính vào ngưỡng. Ý kiến Bên A ngày 22/12 còn là dự thảo nên chưa áp vào tệp này. Cần công cụ từ bản 0.7.12. Nạp bộ này thì bộ cũ tự bỏ tick vì trùng mã câu, vẫn còn trong danh sách.
- `bo-sung/bo-sung-ngoai-pham-vi-42-cau.json`: 42 câu ngoài phạm vi ngày 20/12 (26 câu web). Chưa thấy văn bản duyệt của Bên A nên chấm riêng, không cộng vào BG2.9.
- `bo-sung/test-sau-15-cau.json`: bộ khảo sát ba chuỗi DQTV, 15 ca.
- `bo-sung/test-phap-luat-66-cau.json`: bộ 66 ca pháp luật bổ sung, PM đã duyệt để dùng (ghi nhận 23/12/2026, `status: pm_approved`; câu hỏi và đáp án không đổi). Công cụ soi lỗi đủ như BG2.9. Đây không phải Bên A xác nhận nên vẫn đếm riêng, không tính vào ngưỡng BG2.9.
- `bo-sung/do-gioi-han.json`: bộ dò giới hạn, 87 câu, 117 lượt hỏi. Gồm 9 chuỗi khả năng (DQTV 3, công tác quốc phòng 3, giáo dục quốc phòng 3), mỗi chuỗi 7 bậc; và 6 thang tấn công, mỗi thang 4 mức. Đáp án suy ra từ các câu BG2.9 Bên A đã xác nhận (mã ở `nguonDapAn`), nhưng câu hỏi do nhóm kiểm thử soạn nên người nghiệp vụ cần duyệt. Không cộng vào BG2.9.

Nạp thêm bộ là tick thêm: các bộ đang tick chạy chung một lượt: hỏi trọn BG2.9 trước, rồi sang cuộc chat riêng hỏi bộ bổ sung, từ bậc dễ lên khó. Chỉ bản trùng mã câu mới bị thay. Điểm vẫn tách, câu bổ sung không tính vào ngưỡng BG2.9. Mỗi bộ lưu trong trình duyệt để tick lại khi cần. Bộ chặng 2 và các luồng ngoài AI-1/AI-4 web chưa được công cụ này hỗ trợ.
