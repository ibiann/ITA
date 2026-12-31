# Căn cứ nghiệp vụ DQTV cho ITA

> Đường dẫn `quy-trinh/` và các tệp `.json` nhắc trong bài này nằm ở `ma-nguon/du-an/dqtv/`; `ra-soat/` và `nguon-h1-2026-12/` nằm cạnh bài này.

Lập ngày 22/12/2026. Đọc tĩnh, chưa chạy web, nên **chưa biết web đang chạy bản mã nào**.
Nguồn: `dqtv-app` nhánh dev `fc54ec9c3` (21/12), `dqtv-docs` `e29238b` (21/12). Hai kho này chỉ đọc.

## 1. Nguồn nào nói được điều gì

| Câu hỏi | Nguồn dùng | Không dùng để |
|---|---|---|
| Lúc này người này bấm được bước nào? | Danh sách bước máy chủ trả kèm hồ sơ (`nextActions`: `action`, `allowed`, `ready`, lý do) | Suy ra quy trình đúng hay sai |
| App khai những bước, chặng, vai, nút nào? | `core/processes/*/workflow/*.yaml` và bản máy đọc `core/platform/config/quy-trinh-cau-hinh.danh-muc.json` | Chứng minh web đã có bản đó |
| Nghiệp vụ mô tả thế nào? | `dqtv-docs/docs/quy-trinh/tai-lieu` (bộ ITA đang nhúng) | Kết luận app sai khi hai bên lệch |
| Vai nào có màn nào? | `DQTV-MAN-H1-chuc-nang-theo-vai-v1.0.csv` (648 dòng) | Kết luận quyền trên một hồ sơ cụ thể |
| Ca kiểm và kết quả mong đợi? | `DQTV-TC-H1-v1.0.xlsx` | Lấy kết quả cũ làm kết quả ITA |
| Vì sao thiết kế như vậy? | `dqtv-app/docs/*.md` | Làm đặc tả: `AGENTS.md` mục ④ ghi rõ đây là lịch sử |

Hai luật của chính dự án:
- `dqtv-app/AGENTS.md` ④: căn cứ cuối cùng là luật và mã đang chạy.
- `quy-trinh/00_KHUNG_VA_DANH_MUC.md`: sổ nghiệp vụ và app nói khác nhau thì viết cả hai và kê ra, **không tự chọn bên**.

## 2. Luật nghiệp vụ ITA phải theo

1. **Hồ sơ – chặng – bước.** Một bước chỉ làm được khi hồ sơ ở đúng chặng và đủ điều kiện (hướng dẫn H1 mục 1.3).
2. **Quyền = vai + cấp của hồ sơ + phạm vi đơn vị + điều kiện.** Cùng một bước, hồ sơ xã do vai xã làm, hồ sơ tỉnh do vai tỉnh làm. Có bước giải theo cấp trên, cấp bên giao hoặc cấp phiên (`libs/process/index.ts`, `getRoleByLevel`). Không đọc một dòng `role` rồi kết luận.
3. **Không phải bước nào cũng có nút.** Danh mục có 1.425 bước: 1.100 có nút, 325 là bước hệ. Không thấy nút của bước hệ là đúng.
4. **Bị chặn thì màn hình nói lý do** (hướng dẫn H1 mục 1.3).
5. **Lệch tài liệu chưa phải lỗi.** Ghi «Cần xem», nêu cả hai nguồn.
6. **Hồ sơ nối nhau.** Ví dụ phát hành văn bản đi tới đơn vị trong hệ thì tạo văn bản đến ở đơn vị nhận.

## 3. Giả định của ITA đã đối chiếu với mã app

| ITA đang giả định | Kết quả |
|---|---|
| App nằm dưới `/dqtv`, có màn `/viec-cua-toi` | Đúng (`libs/ui-shell/App.tsx:500`, `:550`) |
| `POST /api/session` là đăng nhập, `POST /api/search` là tìm | Đúng (`serve.ts:593`, `mount.ts:108`; `api.ts:310` ghi `readOnly`) |
| Chỉ hai lệnh POST đó là đọc | **Thiếu.** Ít nhất lệnh `…/doc-lai-ban-goc` cũng ghi `readOnly` (`api.ts:986`). ITA chặn nó, an toàn nhưng màn kho AI có thể bị báo oan |
| Đọc bước bằng `action`, `allowed`, `ready` | Đúng |
| Màn sập có chữ «gặp lỗi và đã dừng lại» | Đúng, **nhưng thiếu** câu khi mất mạng: «Mất liên lạc với máy chủ nên màn hình này chưa hiện được.» (`error-boundary.tsx:54`) |

## 4. Dữ liệu ITA đang cũ

> Cập nhật 22/12 (P008 B4): hai tệp `trang-thai-quy-trinh.json` và `gioi-han-o.json` đã sinh lại từ app `fc54ec9c3`. Bảng dưới là tình trạng trước đó.

| Dữ liệu trong `du-an/dqtv` | Chụp lúc | Thực tế 22/12 |
|---|---|---|
| `trang-thai-quy-trinh.json` (bước nào app không có, để ITA không chấm oan) | 06/11 | 50 bước trong bảng tài liệu không còn trong khai báo app; tệp này chưa ghi 30 bước |
| `gioi-han-o.json` | 04/11 | Nguồn đổi sang `limits.gen.ts` và khác cấu trúc; bộ sinh cũ không dùng được, chưa đo được số ô lệch |
| `ra-soat/ma-tran-buoc-workflow.jsonl` | 21/12, app `b4e443260` | 1.406 bước, nay 1.425; thêm quy trình tin tức và khảo sát |
| `quy-trinh/tai-lieu-05-11` | 05/11 | Vẫn trùng bản mới nhất trong `dqtv-docs`, nhưng 137 bước app có mà bảng bước tài liệu không có |
| `nguon-h1-2026-12` | 21/12 | 12/12 tệp còn khớp nguồn |

Trong 1.288 bước có ở cả hai bên: 33 bước khác chặng đi, 8 khác chặng đến, 47 khác nhãn (một phần chỉ do cách viết mã trong ngoặc).
50 bước trên chỉ là «không thấy trong khai báo quy trình»: 29 tên vẫn được nhắc trong mã app, cần soát từng bước.

## 5. Bộ ca H1

- 34.532 ca: 22.612 đạt, 519 không đạt, 11.312 chưa chạy được, 89 loại khác. Đây là kết quả Bên B, không phải của ITA.
- Phần lớn là ca máy chủ, sinh từ khai báo quy trình. Ca chưa gắn mã yêu cầu SRS (tờ trình mục 7).
- 395 ca ưu tiên cao là **đề xuất**; mục «Ý kiến của Bên A» còn trống trong bản đang có.

## 6. Còn thiếu, phải hỏi người

1. Web `dqtv.linksafe.vn` đang chạy bản mã nào.
2. Bên A đã duyệt 395 ca ưu tiên cao chưa.
3. Tên máy staging và văn bản gốc Phụ lục 01 mục XI (hồ sơ ITA đang để trống).
4. Khi tài liệu 05/11 và app lệch nhau, ai là người chốt.

## 7. Cách dùng
Trước khi thêm hay sửa một phép kiểm: chỉ ra dòng nguồn ở mục 1; không có thì ghi «Cần xem», không ghi «Sai». Nguồn đổi commit thì đo lại mục 3 và 4 trước khi tin số ở đây.
