# Công cụ kiểm khung hỏi đáp AI của DQTV

## Cách dùng

1. Mở trang DQTV đã đăng nhập, dán nội dung `dist/dqtv-ai-thu.js` vào Console (F12).
2. Mở tab **Cấu hình**, bấm **Nạp bộ câu .json**, chọn `bo-cau/BG2.9_GD1_BenA-xac-nhan_21-12.json`.
3. Cần đối chiếu luật: bấm **Nạp văn bản .md / .txt**, chọn tất cả tệp trong `luat/`.
4. Lần sau chỉ cần tick hoặc bỏ tick. Bộ câu và văn bản đã nạp được giữ trong trình duyệt, riêng cho từng địa chỉ web; đổi trình duyệt hoặc xoá dữ liệu trang thì phải nạp lại. Muốn gỡ hẳn một bộ câu hay văn bản thì bấm ✕ cạnh nó.

## Thư mục

| Thư mục | Có gì |
|---|---|
| `dist/` | Script để dán, kèm bài kiểm của script |
| `bo-cau/` | Bộ câu để nạp. Bộ chính nằm ngay ngoài; `bo-sung/` là bộ chấm riêng; `cho-xac-nhan/` là bản v1.1, còn câu Bên A chưa xác nhận |
| `luat/` | 19 văn bản luật, nghị định để đối chiếu |
| `ket-qua/` | Kết quả các lượt chạy |
| `docs/` | Kế hoạch, hướng dẫn, ghi chú và bảng kiểm kê |
| `luu-tru/` | Bản cũ, không nạp |
