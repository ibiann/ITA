# Đối chiếu văn bản đi → văn bản đến → giao việc

Đối chiếu nguồn trên máy ngày 21/12/2026. Đây là phân tích tài liệu và mã, chưa chạy trên web. Trạng thái nguồn, người làm và điều kiện ở runtime phải kiểm theo hồ sơ thật và tài khoản thực tế.

## Màn hình và vai

- Văn bản đi: `/dqtv/outgoing-documents`, chi tiết `/dqtv/outgoing-documents/:id`. Văn bản đến: `/dqtv/incoming-documents`, chi tiết `/dqtv/incoming-documents/:id`. Việc: `/dqtv/mission-taskings/:id`, kế hoạch `/dqtv/ke-hoach`. Tuyến khai tại `dqtv-app/libs/ui-shell/App.tsx` dòng 604, 805, 859–889; tiền tố `/dqtv` theo hướng dẫn H1 mục 5. Tuyến trang không chứng minh một tài khoản được phép vào hay một bước nằm trên trang đó.
- `ung-vien-vai-buoc-man.jsonl` nối 1.406 bước với vai tĩnh hoặc vai khai riêng theo cấp, các tài khoản seed mang vai đó và các đường dẫn H1 của vai. Tên trường `man_h1_theo_vai` chỉ là màn của vai trong hướng dẫn, không xác nhận action thuộc màn. Các vai chung theo cấp chưa được giải trong bảng này.
- `ma-tran-action-man-qt1.csv` đối chiếu 54 action của ba workflow với mã màn, nhãn nút và tuyến API. Trong đó 47 action đã nối tới đường giao diện, bảy action được phân loại là hệ thống hoặc gián tiếp. Xem `DIEU-TRA-20-ACTION.md` để biết điều kiện và giới hạn. Bảng chỉ phản ánh mã nguồn được đọc, chưa chứng minh web triển khai đúng bản này. Nhãn workflow, nút mở và nút gửi có thể khác nhau.
- App giải vai theo cấp hồ sơ, `rolesAtLevel`, bảng chung và điều kiện riêng; đọc `dqtv-app/libs/process/index.ts` vùng 2630–2766. Ví dụ văn bản đi cấp tỉnh và quân khu khai văn thư riêng trong `tasking/workflow/outgoing-document.yaml` dòng 44–47; bước tạo còn có xử lý mở rộng vai ở tầng dịch vụ. Không coi tài khoản seed là tài khoản đủ quyền nếu chưa kiểm phạm vi, trạng thái và điều kiện.
- Cửa `raiseTaskingFromDocument` là nút riêng trên màn văn bản đến, không nằm trong `nextActions` của văn bản đến: giao diện đòi `canRaiseTasking` và trạng thái `DISTRIBUTED` (`IncomingDocument.tsx` dòng 182–205). API đồng thời kiểm phạm vi, văn bản tồn tại và trạng thái (`mission-tasking.ts` dòng 681–698).
- `placeTaskingOnFoundation` có nút chính để cuộn đến khu vực xếp việc (`tasking-actions.tsx` dòng 154–171, 208), không phải chính nút gửi. Nút gửi và lời gọi nằm trong `core/platform/ui/blocks/place-on-foundation.tsx`. Các action hệ thống và action nội dung mật cần phân biệt với nút bấm thông thường.

## Chuỗi theo nguồn

1. Văn bản đi: `draftOutgoingDocument` → `initiateSigningRequest` → `signOutgoingDocument` → `issueOutgoingDocument` (workflow dòng 84, 126, 153, 405). Các nhánh gồm trả lại để sửa, rút về, huỷ, nhập văn bản đã ký ngoài hệ. Hướng dẫn H1 mục 5.2 mô tả luồng người dùng.
2. Phát hành tới đơn vị trong hệ: `tasking/server/read/outgoing-document.ts` dòng 780–797 gọi `issueOutgoingDocument` rồi `deliverToUnits` trong cùng giao dịch. Hướng dẫn H1 mục 5.1–5.2 nói văn bản đến ở chặng chờ tiếp nhận. Cần kiểm từng đơn vị nhận và không suy rằng mọi văn bản ngoài hệ đều tự tạo văn bản đến.
3. Văn bản đến: `deliverIncomingFromSystem` → `receiveDeliveredIncomingDocument` → `approveIncomingDocumentDistribution` hoặc `forwardIncomingDocument`, rồi `markDocumentTasking` nếu phù hợp. Có nhánh đăng ký văn bản ngoài hệ và trả lại nơi gửi. Các khai báo nằm trong `tasking/workflow/incoming-document.yaml` dòng 54–267.
4. Giao việc: `raiseTaskingFromDocument` → `assignTaskingHandler` → các bước lập và xác nhận chỉ tiêu → `closeTaskingWithOutgoingDocument`, có nhánh trả lại và mở lại. Nguồn `tasking/workflow/mission-tasking.yaml` dòng 95–919. Tên và trình tự chỉ là sơ đồ đối chiếu; việc hoàn thành còn phụ thuộc điều kiện trong mã và dữ liệu.

## Case xấu ưu tiên, có căn cứ

| Trường hợp | Căn cứ nguồn | Cần kiểm |
|---|---|---|
| Phát hành nhưng một đơn vị nhận không xử lý được | `outgoing-document.ts` 780–797 | Giao dịch trả lỗi và trạng thái, số văn bản, văn bản đến có nhất quán không; dựng lỗi phù hợp trước khi kết luận. |
| Tạo nhiệm vụ khi văn bản chưa phân phối | `mission-tasking.ts` 681–698 | Bị từ chối `WRONG_STATE`, không tạo nhiệm vụ. |
| Tạo nhiệm vụ từ văn bản ngoài phạm vi | `mission-tasking.ts` 689–695 | Không tìm thấy trong phạm vi; kiểm không lộ dữ liệu và không tạo hồ sơ. |
| Đã có nhiệm vụ mở, đánh văn bản là không giao nhiệm vụ | `incoming-document.ts` 350–356 | Bị từ chối `TASKING_RAISED`; đối chiếu trạng thái nhiệm vụ trước/sau. |
| Cờ văn bản là không giao nhiệm vụ, sau đó tạo nhiệm vụ | `mission-tasking.ts` 699–701 | Mã ghi rõ cờ này không chặn cửa tạo; xác minh hành vi và đối chiếu yêu cầu, không tự kết luận lỗi. |
| Sai vai hoặc sai đơn vị tại bước ký, phát hành, phân phối, giao việc | Workflow ba tệp và `libs/process/index.ts` | Chuẩn bị hồ sơ đúng trạng thái; thử vai hoặc phạm vi sai, quan sát giao diện và kết quả máy chủ, xác nhận không thay đổi hồ sơ. |
| Trả lại hoặc rút tờ trình đang chờ ký | `outgoing-document.yaml` 208–250 | Trở về dự thảo; xác minh người thực hiện, dữ liệu và có thể trình lại theo điều kiện thật. |

Không suy rằng các trường hợp này đã được thực hiện hoặc đã đạt. Trước khi chạy, lập dữ liệu tiền đề, xác định tài khoản cùng/khác đơn vị từ bảng seed, kiểm quan hệ đơn vị trên web và ghi kết quả từng vai. Cần đối chiếu tiếp điều kiện chi tiết, các ca hiện hữu và nguồn dịch vụ trước khi thêm kiểm tự động.
