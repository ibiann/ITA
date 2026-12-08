# Đề xuất bổ sung bộ kiểm thử AI DQTV từ văn bản pháp luật

**Trạng thái: đề xuất để PM xem xét; chưa tích hợp hoặc chạy trên AI thật.**

## Nội dung đề xuất

Bổ sung một bộ riêng gồm **66 ca kiểm thử, 68 lượt hỏi**, được xây dựng từ 19 văn bản pháp luật đã cung cấp. Giữ nguyên 226 câu BG2.9 và bộ đáp án hiện có.

- **38 ca theo chiều ngang:** bao phủ 19 văn bản; kiểm tra tra cứu, câu diễn đạt lại/không dấu, tiền đề sai, nhầm văn bản, thiếu căn cứ.
- **28 ca theo chiều sâu:** tình huống nhiều điều kiện, sát ngưỡng, so sánh nhiều đối tượng, phép tính, chuỗi sửa đổi theo thời gian, quy định chuyển tiếp, nhiều lượt hỏi. Có 8 ca đối chiếu nhiều văn bản.

Mục tiêu là phát hiện AI hiểu quy tắc, ngoại lệ và căn cứ tới đâu; không chỉ kiểm tra AI có tạo được câu trả lời nghe hợp lý hay không. Đây là bộ bổ sung để khảo sát chất lượng, chưa dùng thay thế bộ nghiệm thu.

## Cơ sở của từng ca

Mỗi ca có câu hỏi, ngày tham chiếu, hành vi kỳ vọng, ý chính bắt buộc, ý cấm, trích dẫn Điều/Khoản và nguyên văn từ tệp nguồn. Mỗi nguồn có mã SHA256 và vị trí dòng để rà lại khi văn bản thay đổi.

Các kết luận đề xuất được đối chiếu với tài liệu đã cung cấp; không dùng câu trả lời từ trí nhớ của AI làm đáp án mặc định. Bộ đáp án vẫn cần người có chuyên môn duyệt. Việc một trích đoạn tồn tại không tự chứng minh toàn bộ kết luận hoặc tình trạng pháp lý hiện hành.

Chỉ gửi phần câu hỏi cho AI. Đáp án và nguyên văn bằng chứng dành cho người chấm, không được chèn vào câu hỏi để làm lộ đáp án.

## Nếu được phê duyệt: cách tích hợp vào script

Tận dụng script hiện có và phần nạp nhiều tệp pháp luật trong `dqtv-ai-thu-draft.js`. Chưa sửa hoặc phát hành script ở bước đề xuất này.

| Thứ tự | Thay đổi cần làm | Điểm có thể dùng lại trong script |
|---|---|---|
| 1 | Thêm lựa chọn bộ câu: BG2.9 hoặc bộ bổ sung đã duyệt. BG2.9 vẫn là mặc định; bộ bổ sung không tự nhập vào 226 câu. | `napBoCau`, `chuyenBoCau`, cấu hình bộ câu |
| 2 | Giữ các trường chiều kiểm thử, mục tiêu, ngày, trạng thái duyệt, nguyên văn bằng chứng và phiên bản nguồn khi nạp, lưu tiến độ và xuất báo cáo. | `chuyenBoCau`, `docTiep`, `ghiTiep`, xuất JSON/HTML |
| 3 | Đối chiếu số hiệu, tên/phạm vi, Điều và Khoản theo cùng một nguồn. Chuẩn hóa Unicode tiếng Việt; đối chiếu ngày tham chiếu và chuỗi sửa đổi đã được người duyệt xác nhận. | `tachTLPL`, `canCuTLPL`, `chamTraLoi` |
| 4 | Tách kiểm tra có thể xác định bằng mã với đánh giá ngữ nghĩa. Máy có thể kiểm chứng trích đoạn và gợi ý; các kết luận về ý nghĩa, điều kiện, ngoại lệ cần người chấm xác nhận khi chưa đủ chắc. | `chamTraLoi`, `cham`, chi tiết bằng chứng trong báo cáo |
| 5 | Báo cáo riêng bộ bổ sung theo chiều ngang/chiều sâu, nhóm tình huống, văn bản và ngày. Không cộng vào tỷ lệ nghiệm thu BG2.9 khi chưa có quyết định riêng. | `tongHop`, `htmlBaoCao`, tên/phiên bản bộ câu trong kết quả |
| 6 | Chạy thử một nhóm nhỏ sau tích hợp, kiểm tra cách thu đúng câu trả lời và các ca nhiều lượt; sau đó chạy bộ được duyệt. Khi tài liệu đổi, rà lại các ca dẫn nguồn đó và giữ bản lịch sử. | Luồng gửi/thu hiện có, `05 - Đối chiếu nguồn pháp luật.csv` |

### Những điểm đã kiểm tra trong mã hiện tại

- Bộ 226 câu trong workbook bao gồm nhiều chức năng; script web đang nhúng **164 câu phù hợp luồng web**, không đồng nghĩa mất 62 câu còn lại. Chưa mở rộng script này sang luồng di động hoặc phân loại phản ánh.
- JSON của bộ bổ sung đã thử qua hàm `chuyenBoCau`: nhận đủ 66 ca, giữ được ngày riêng và ca ba lượt.
- Tuy nhiên, hàm chuyển đổi hiện bỏ các trường mới như `evidence`, `axis`, `reviewStatus`. Nạp thành công chưa có nghĩa script đã sử dụng được bằng chứng để chấm.
- Chức năng nạp bộ JSON hiện thay bộ đang chọn trong trình duyệt. Cần lựa chọn bộ rõ ràng để không lẫn bộ bổ sung với BG2.9 hoặc lẫn tiến độ chạy.
- Bản draft đã hỗ trợ nhiều tệp `.md/.txt` nhưng chủ yếu hiển thị Điều để đối chiếu. Cần ghép đúng nguồn–Điều–Khoản và xử lý ngày; không coi tệp nạp cục bộ là chứng nhận văn bản đang hiệu lực trong kho AI.
- Script hiện hỏi nhiều câu trong cùng một cuộc chat và có giới hạn số cuộc mới. Khi tích hợp phải ghi nhận nguy cơ câu trước ảnh hưởng câu sau, đồng thời giữ đúng các lượt thuộc cùng ca. Chưa đề xuất thay giới hạn đã có ở bước này.

## Nội dung cần PM xem xét

1. Đồng ý hoặc điều chỉnh phạm vi 19 văn bản, 66 ca; xác định văn bản nào thuộc phạm vi trợ lý và trường hợp nào nên báo thiếu nguồn/ngoài phạm vi.
2. Phân công người duyệt đáp án, căn cứ, ngày áp dụng và các ca chuyển tiếp/thiếu văn bản liên quan.
3. Phê duyệt việc triển khai bộ bổ sung thành một lựa chọn riêng và báo cáo riêng; chưa dùng để thay hoặc gộp điểm 226 câu BG2.9.

## Tệp gửi kèm

- `02 - Bộ 66 ca kiểm thử bổ sung.md`: danh sách dễ đọc, kèm nguyên văn bằng chứng.
- `03 - Bộ 66 ca kiểm thử bổ sung.csv`: bảng để lọc và rà soát bằng Excel.
- `04 - Bộ 66 ca kiểm thử bổ sung.json`: dữ liệu cho bước tích hợp sau phê duyệt.
- `05 - Đối chiếu nguồn pháp luật.csv`: nguồn, mã SHA256 và các ca bị ảnh hưởng khi nguồn đổi.
- `06 - Hướng dẫn rà soát.txt`: cách dùng, cách chấm và giới hạn.

**Đã xác minh:** tất cả đoạn trích và dòng nguồn khớp tệp gốc; đủ 19 nguồn; mã ca không trùng; JSON nhận đủ 66 ca; không sửa workbook 226 câu hoặc hai script.

**Chưa thực hiện:** duyệt pháp lý độc lập, chạy bộ này trên AI thật, tích hợp các trường mới vào script, đo tải nhiều người dùng đồng thời. Bộ hiện tại kiểm tra chất lượng và phạm vi suy luận, chưa đo năng lực tải đồng thời.
