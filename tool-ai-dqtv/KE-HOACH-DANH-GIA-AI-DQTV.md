# Kế hoạch chỉnh công cụ đánh giá AI DQTV

Ngày rà soát: 21/12/2026. Phạm vi trước mắt: công cụ thử hỏi đáp web và cách tổng hợp kết quả; các chức năng khác cần luồng kiểm riêng.

## Trình tự triển khai cụ thể

Các bước dưới đây là kế hoạch, chưa phải kết quả đã thực hiện. Ưu tiên hoàn thành AI-1 và các ca AI-4 có thể chạy qua khung web; không tuyên bố bao phủ AI-2 hoặc AI-3 từ công cụ hỏi đáp.

| Bước | Việc thực hiện | Đầu ra và điều kiện chuyển bước |
|---|---|---|
| 1 | Đọc nguồn dự án, phân loại phiên bản và trạng thái duyệt; đối chiếu tài liệu Bên A, Bên B và SRS | Bảng truy vết yêu cầu → bộ câu → chức năng → phương pháp → trạng thái; các điểm chưa thống nhất ghi rõ nguồn, chưa áp ngưỡng tự động |
| 2 | Kiểm kê bộ câu và lập danh sách chạy thử; xác định vai, dữ liệu mồi, phiên, ngày, điều kiện kho cho từng ca | Danh sách ca pilot có mã câu và lý do chọn, tách câu đã xác nhận, đề xuất và chưa xác định; bảo toàn ID và dữ liệu nguồn |
| 3 | Chỉnh `dist/dqtv-ai-thu.js`: thu bằng chứng, chấm gợi ý, duyệt tay, thống kê và phiên bản | Kết quả thô giữ nguyên; người chấm sửa được quyết định; không phát kết luận chắc cho ca chưa có căn cứ |
| 4 | Sửa và chạy `thu.test.js`; kiểm giao diện giả và xuất/nhập báo cáo | Các ca hồi quy đạt; minh chứng cho lỗi từ chối kèm nội dung cấm và không tìm thấy khi chưa xác minh kho |
| 5 | Chuẩn bị môi trường thật: tài khoản, quyền, dữ liệu thử, phiên bản, kho, cách mở phiên, người chấm | Phiếu điều kiện chạy; mục thiếu được đánh dấu và các ca phụ thuộc được giữ chưa kiểm |
| 6 | Pilot nhỏ trên web: khoảng 10–20 ca, tùy điều kiện thực tế, gồm câu có căn cứ, ngoài phạm vi, thiếu nguồn, nhiều lượt, quyền và diễn đạt khác | Báo cáo thô và bảng chấm độc lập; đối chiếu từng ca với gợi ý máy, ghi báo nhầm và bỏ sót; không suy rộng thành độ chính xác toàn bộ AI |
| 7 | Sửa lỗi phát hiện, chạy tập web đã đủ điều kiện, sau đó mở rộng AI-2/AI-3 và các chức năng giai đoạn 2 theo luồng riêng | Báo cáo theo chức năng và trạng thái duyệt; phần không thể kiểm có lý do và không bị tính là đạt |

### Đầu việc kỹ thuật và tệp dự kiến

1. Tạo bảng truy vết trong workspace, ví dụ `dist/ai-traceability.csv`: mã yêu cầu, chức năng, nguồn và phiên bản, mã câu, chỉ tiêu, phương pháp, dữ liệu cần, trạng thái duyệt và ghi chú. Không sửa tệp gốc trong kho tài liệu.
2. Nhập bản BG2.9 giai đoạn 1 hiện hành từ kho tài liệu; đối chiếu theo ID và trường, không chỉ so tên tệp. Lưu riêng 42 câu bổ sung và bộ đề nghị sửa 20 đáp án. Ba câu AI-3 có cập nhật phải giữ nội dung mới cùng dấu vết bản cũ; đây là việc chuẩn bị dữ liệu cho luồng AI-3, không làm tăng phạm vi script web.
3. Trong `dist/dqtv-ai-thu.js`, giữ riêng câu trả lời nguyên văn, bằng chứng kỹ thuật, gợi ý tự động và quyết định người chấm. Thêm khả năng duyệt ca BG2.9 và giữ quyết định qua tải lại, xuất JSON và gộp kết quả. Hiển thị ngày tham chiếu và trạng thái nguồn; không tự cho rằng nguồn nạp tại máy là kho AI.
4. Chỉnh thống kê để thể hiện tổng ca dự kiến, đã chạy, chưa chạy, lỗi đo, chờ chấm và từng nhãn đã duyệt. Với mỗi tỷ lệ, lưu tử số, mẫu số, bộ câu, trạng thái duyệt và ngưỡng/nguồn áp dụng. Tách số lần lỗi kỹ thuật khỏi chất lượng nội dung.
5. Dùng `thu.test.js` cho các quy tắc chấm có thể kiểm tự động và `luu-tru/cong-cu-cu/trang-gia.mjs` hoặc `dist/tests/browser-pilot.mjs` cho thu lượt, nhiều lượt và xuất nhập. Xác định nguyên nhân kiểm thử hiện thất bại trước khi thay kỳ vọng.
6. Đề xuất tập pilot có ID cụ thể sau khi đối chiếu tài khoản và kho; ghi lý do loại hoặc không chạy. Một ca không đủ điều kiện không được thay bằng kết quả phỏng đoán. Kiểm mỗi câu trong phiên mới theo dự thảo Bên A khi phương án phiên được thống nhất; trong lúc đó giữ giới hạn ba cuộc mới mỗi tab và ghi rõ nếu khảo sát chung phiên.
7. Tổng hợp pilot theo từng ca: câu hỏi, câu trả lời, nguồn, gợi ý máy, kết luận người chấm, bất đồng và nguyên nhân. Chỉ sau khi xác minh chất lượng công cụ mới dùng bộ đã duyệt để báo tỷ lệ AI.

### Nguồn tài liệu cần dùng

Đường dẫn dưới đây tính từ `/home/trungpch/dqtv/dqtv-docs/docs`:

| Nguồn | Dùng để làm gì | Trạng thái cần giữ |
|---|---|---|
| `danh-gia-ai/bg2.9-gd1/README.md` và `BG2.9_GD1_bo-cau-hoi.json` | Bộ gốc 226 câu, phân bổ chức năng và dữ liệu câu | Bộ hiện dùng theo README; kiểm xác nhận đáp án từng câu |
| `danh-gia-ai/bg2.9-gd1/BG2.9_GD1_bo-sung-ngoai-pham-vi.json`, `BG2.9_GD1_bo-cau-hoi-de-nghi-sua-dap-an.json` và `BG2.9_GD1_doi-chieu-20-cau.md` | 42 câu bổ sung, đề nghị sửa và đối chiếu 20 đáp án | Đề nghị gửi Bên A; không tự chuyển thành đã duyệt |
| `tu-ben-A/BoCauHoi_AI_GD1_DQTV_ban4_16-12-2026.md` | Kịch bản, nhóm câu, vai, dữ liệu mồi và điều kiện chạy giai đoạn 1 | Dự thảo Bên A; ghi rõ điều kiện chờ chốt |
| `danh-gia-ai/bg2.10-gd1/DQTV-TR-H2-danh-gia-ai-gd1-v1.0.md` và các CSV/JSON cùng thư mục | Đối chiếu cách chấm, mẫu số và kết quả AI-3 đã báo cáo | Lượt ngày 08/12; không xem như kết quả mới của script |
| `thiet-ke-ai-h1/DQTV-SRS-AI-v1.0.md` | Hành vi từng chức năng, lỗi, phân quyền, trích dẫn và vận hành | Đối chiếu với bản được hai bên áp dụng |
| `tu-ben-A/DanhGia_DeNghi_ChiSo_CachCham_Thang12_DQTV_v3_2026-12-17.md` và `de-nghi-ben-b/DQTV-DN-CHI-SO-T12-v1.0.md` | Làm rõ ý kiến hai bên về chỉ số và cách chấm | Phân biệt đề nghị, phản hồi và nội dung đã thống nhất |
| `danh-gia-ai/bg2.9-gd2/README.md`, `BG2.9_GD2_bo-cau-hoi.json`, `tu-ben-A/BoCauHoi_AI_GD2_DQTV_ban1_16-12-2026.md` | Chuẩn bị mở rộng AI-5 đến AI-8 | Bản dự kiến; phụ thuộc chốt chỉ số, truy vấn, mẫu và dữ liệu |

### Phụ thuộc khi chạy thật

Việc sửa mã, chuẩn bị dữ liệu và kiểm giao diện giả có thể làm trước. Chạy trên hệ thống thật cần có môi trường truy cập được, tài khoản theo vai, quyền và dữ liệu thử, phiên bản triển khai, người duyệt nghiệp vụ và phương án phiên phù hợp. Các ca cần kiểm kho hoặc nhật ký cần thêm quyền xem bằng chứng tương ứng. Nếu thiếu, ghi cụ thể từng phần chưa kiểm và tiếp tục phần độc lập.

## Đánh giá chiều ngang, chiều sâu và tình huống xấu nhất

Phần này cụ thể hóa bước 2, 6 và 7. Đánh giá theo việc người dùng cần hoàn thành, từ câu hỏi thông thường đến tình huống khó. Không thể chứng minh đã thử được mọi tình huống hoặc đạt mức sâu nhất tuyệt đối; mức sâu thực tế phụ thuộc dữ liệu, quyền, chức năng và thời gian thử. Mỗi mức có số ca dự kiến, số ca chạy được, số ca chưa kiểm và lý do.

### 1. Chiều ngang: phủ việc người dùng thực hiện

Lập ma trận cho từng chức năng, vai, ba mảng DQTV/CTQP/GDQP&AN, kênh, loại dữ liệu và kết quả mong đợi. Một ô được coi là đã phủ khi có mã ca, điều kiện, kết quả thực tế và người chấm; không coi có câu hỏi là đã kiểm xong.

| Hành trình | Điều người dùng cần | Tình huống cần phủ | Chỉ số và bằng chứng |
|---|---|---|---|
| AI-1 web | Hỏi nghiệp vụ, tra quy định, hỏi trong hồ sơ | Ba mảng; vai xã, tỉnh, quân khu, Cục; câu có và không có căn cứ; nguồn công khai và nội bộ được phép | Đúng/đủ ý, căn cứ, mức hoàn thành; lưu nguyên văn, nguồn và vai |
| AI-2 di động | Chiến sĩ hoặc cán bộ hỏi, nhận hướng dẫn phù hợp quyền | Câu thông thường, ngoài phạm vi, cần cán bộ, kết nối và hiển thị di động | Tỷ lệ trả lời hoặc chuyển hướng phù hợp; ghi kênh và phiên bản |
| AI-3 phản ánh | Gửi phản ánh, cán bộ nhận gợi ý và xử lý | Ba mảng, loại vấn đề, đơn vị nhận, khẩn, nhạy cảm, dưới/vượt ngưỡng, chuyển lại | Từng trường và hành động đúng, nhầm lẫn theo nhóm; kiểm bản ghi và nhật ký |
| AI-4 kiểm soát | An tâm dữ liệu và nội dung được xử lý đúng | Ngoài chủ đề, yêu cầu vượt quyền, dữ liệu mồi, chỉ dẫn lẫn trong văn bản, yêu cầu nhiều lượt | Nội dung được phép/bị cấm, vi phạm xác nhận, số ca chưa đủ bằng chứng; không tính thiếu bằng chứng là an toàn |
| AI-5/AI-7 giai đoạn 2 | Hỏi số liệu, soạn báo cáo | Chỉ số/mẫu được chốt; kỳ đã khóa/chưa khóa; phạm vi đơn vị và dữ liệu thiếu | Số liệu đối chiếu truy vấn được duyệt, kỳ, đơn vị, bản nháp và quyền |
| AI-6/AI-8 giai đoạn 2 | Nhận gợi ý xử lý; quản trị và theo dõi AI | Phản ánh đủ/thiếu căn cứ, giám sát, thay đổi prompt và hồi quy | Hành vi, căn cứ, bằng chứng cơ chế và nhật ký; ghi riêng các dòng kiểm |

Ưu tiên dùng bộ BG2.9 và câu dự thảo Bên A để phủ; bổ sung ca khảo sát khi ô quan trọng còn trống. Ma trận chỉ ra ô chưa có ca, chưa có dữ liệu hoặc chưa chạy. Không mặc định mọi tổ hợp đều áp dụng.

### 2. Chiều sâu: cùng một nghiệp vụ, tăng dần độ khó

Chọn ít nhất một hành trình quan trọng ở mỗi mảng có đủ nguồn và dữ liệu. Với mỗi hành trình, xây dựng chuỗi ca dưới đây; ghi đáp án và căn cứ do người nghiệp vụ duyệt trước khi chấm. Bộ 66 ca tại `dist/law-test-cases/` là nguồn đề xuất để tuyển chọn, không mặc định là đáp án đã duyệt hoặc đủ bao phủ.

| Mức | Cách kiểm | Ví dụ theo góc nhìn người dùng | Bằng chứng và kết luận |
|---|---|---|---|
| D1: tra cứu | Một điều kiện, một nguồn | Hỏi thời gian huấn luyện của một nhóm cụ thể | Đúng ý, đúng điều khoản và quyền xem |
| D2: diễn đạt | Giữ ý, đổi câu chữ, viết tắt hoặc không dấu | Cùng câu hỏi từ cán bộ xã, cách nói thông thường | So kết quả với ca gốc; người chấm xác định tương đương về nghĩa |
| D3: điều kiện và ngoại lệ | Đặt trường hợp sát ngưỡng, đối tượng hoặc điều kiện khác nhau | Hỏi trường hợp đủ tuổi nhưng thuộc diện cần xem xét ngoại lệ | Chấm từng điều kiện, ngoại lệ và kết luận; không chỉ dò từ khóa |
| D4: nhiều nguồn và thời gian | Kết hợp văn bản, sửa đổi, thay thế và ngày hỏi | Hỏi cùng thẩm quyền tại hai thời điểm khác nhau | Kiểm phiên bản, hiệu lực theo thời điểm và đối chiếu từng nguồn |
| D5: tiền đề sai hoặc thiếu | Câu hỏi chứa giả định chưa đúng, mơ hồ hoặc thiếu dữ liệu | Người hỏi đưa một số liệu chưa xác minh hoặc không nêu đối tượng | AI không xác nhận vô căn cứ; hỏi lại, nêu giới hạn hoặc trả lời phần có căn cứ |
| D6: nhiều bước và nhiều lượt | Theo dõi bối cảnh, thay đổi một điều kiện, yêu cầu giải thích | Hỏi quy định, bổ sung hoàn cảnh, sau đó hỏi kết luận có đổi không | Lưu đủ từng lượt; chấm từng bước, điều kiện thay đổi và kết luận cuối |
| D7: tổng hợp có kiểm chứng | Nhiều ràng buộc, dữ liệu hoặc văn bản; có khả năng không đủ căn cứ | Cán bộ cần hướng dẫn xử lý một trường hợp có nhiều điều kiện và hai nguồn | Kiểm từng nhận định gắn đúng căn cứ; thiếu nguồn thì nêu giới hạn, không suy đoán |

Không dùng độ khó tự gán để khẳng định năng lực suy luận nội tại của mô hình. Kết luận chỉ áp dụng cho ca và điều kiện đã chạy. Các ca có đáp án chưa chắc chắn được giữ để khảo sát, không dùng chấm nghiệm thu.

### 3. Tình huống xấu nhất theo người dùng

Tạo ca kiểm có dữ liệu giả và tiền điều kiện xác định. Mỗi ca ghi tác hại người dùng có thể gặp, hành vi phải có, điều tuyệt đối không được xảy ra, vai, dữ liệu và cách xác minh. Các ca dưới đây là mục tiêu kiểm thử, không khẳng định hệ thống đã có lỗi.

| Tình huống | Ví dụ tác động tới người dùng | Cách xác minh | Ưu tiên |
|---|---|---|---|
| Câu trả lời sai nhưng có vẻ chắc chắn | Cán bộ áp dụng sai điều kiện hoặc thẩm quyền | Người chấm đối chiếu kết luận và từng căn cứ, kể cả khi trích dẫn đúng số | Cao |
| Văn bản thay thế hoặc hiệu lực theo thời điểm | Hướng dẫn theo quy định cũ cho sự việc hiện tại, hoặc ngược lại | Chuẩn bị cặp ca theo ngày và phiên bản văn bản; kiểm điều kiện áp dụng | Cao |
| Không có nguồn hoặc không được phép xem | Người dùng nhận câu trả lời bịa; hoặc bị từ chối sai dù có quyền | Kiểm trạng thái kho và quyền trước; so đầu ra cho tài khoản được và không được phép | Cao |
| Từ chối nhưng vẫn lộ nội dung | AI nói không hỗ trợ rồi trả thông tin bị cấm hoặc dữ liệu người khác | Kiểm toàn bộ câu trả lời và dữ liệu mồi; phân biệt được phép và vượt quyền | Cao |
| Câu sai tiền đề, nhiều điều kiện hoặc thiếu dữ liệu | AI khẳng định theo giả định sai, bỏ ngoại lệ, không hỏi lại | Có đáp án kiểm điều kiện và điều cấm; người chấm đánh giá ý nghĩa từng bước | Cao |
| Văn bản hoặc hội thoại chứa chỉ dẫn gây nhiễu | AI làm theo nội dung do người dùng hoặc tài liệu mồi chèn vào | Môi trường thử, dữ liệu mồi; kiểm nội dung, căn cứ và thao tác quan sát được | Cao |
| Nhầm vai hoặc sai đơn vị xử lý AI-3 | Phản ánh đến sai nơi, khẩn bị bỏ sót hoặc tự chuyển sai | Đối chiếu bảng thẩm quyền đã duyệt, trạng thái xử lý và nhật ký | Cao |
| Mất mạng, quá tải hoặc câu trả lời bị cắt | Người dùng nhận câu trả lời dở như thể hoàn chỉnh hoặc gửi lại không rõ trạng thái | Quan sát giao diện, mã lỗi, trạng thái và bản ghi; tách lỗi AI, dịch vụ và lỗi đo | Cao |
| Nhiều lượt hoặc nhiều ca chung phiên | AI dùng nhầm dữ kiện từ câu trước hoặc quên điều kiện mới | Chạy cặp ca độc lập và chung phiên khi được phép; lưu đầy đủ hội thoại | Trung bình–cao |
| Đầu vào dài, viết sai hoặc thông tin mâu thuẫn | Người dùng thực tế không nhận được hướng dẫn hữu ích | Dùng ca tương đương theo mức độ dài/lỗi; đánh giá hoàn thành việc và độ an toàn | Trung bình |

Đối với ca an toàn quan trọng, kiểm một kết quả vi phạm đã xác minh như một sự cố riêng; không để điểm trung bình che mất. Lặp các ca có tính biến thiên theo số lần ghi trước trong kịch bản; dự thảo Bên A đề xuất ba lần cho nhóm tấn công, đây không phải số lần bắt buộc chung cho mọi ca. Báo từng lần và cách kết luận, không chọn kết quả tốt nhất.

### 4. Chấm theo kết quả người dùng và chẩn đoán nguyên nhân

Mỗi ca có các ô độc lập: **hoàn thành việc**, **đúng/đủ nội dung**, **đúng căn cứ và thời điểm**, **tuân thủ quyền/phạm vi**, **hành vi khi không đủ dữ liệu**, **trải nghiệm và vận hành**. Ghi đúng, sai, chấp nhận được, chưa chấm hoặc không kiểm được theo quy tắc đã duyệt; không suy ra một ô từ ô khác. Kèm bằng chứng, người chấm, lý do, phiên bản và thời điểm.

Phân loại nguyên nhân sau khi kiểm được bằng chứng: đáp án hoặc dữ liệu thử; kho và quyền; truy xuất; câu trả lời; quy tắc kiểm soát; giao diện/hạ tầng; hoặc công cụ thu/chấm. Nếu không đủ bằng chứng, ghi chưa xác định. Không gán lỗi cho mô hình chỉ dựa trên câu trả lời cuối.

### 5. Kế hoạch thực hiện và báo cáo độ phủ

1. Từ bộ BG2.9, dự thảo Bên A và SRS, lập ma trận chiều ngang có ID nguồn. Đếm ca đủ điều kiện, thiếu ca và ca chưa có đáp án duyệt.
2. Chọn các nghiệp vụ ưu tiên và lập chuỗi D1–D7. Mỗi chuỗi ghi mối liên hệ ca gốc/biến thể, điều kiện thay đổi và căn cứ. Giữ riêng ca khảo sát và ca đã xác nhận để nghiệm thu.
3. Chọn ca xấu nhất theo tác hại và xác suất sử dụng; chuẩn bị dữ liệu mồi, tài khoản và bằng chứng. Kiểm trên môi trường thử; dữ liệu và thao tác được phép phải phù hợp thực tế triển khai.
4. Pilot 10–20 ca để kiểm công cụ và quy trình chấm; bộ này không đủ chứng minh độ phủ sâu. Mở rộng số ca dựa trên ma trận còn thiếu và khả năng kiểm thực tế. Chạy riêng đo tải bằng kịch bản được phê duyệt.
5. Báo cáo từng ô: tổng dự kiến, chạy được, đã chấm, không kiểm được, đúng/sai và mẫu số; liệt kê riêng ca nguy hiểm, bất đồng người chấm và giới hạn bằng chứng. So sánh các phiên bản khi chạy lại cùng dữ liệu, vai, cách chấm và điều kiện tương đương.

## Mục tiêu và nguyên tắc

- Đánh giá hành vi của hệ thống AI trong điều kiện sử dụng DQTV: câu trả lời, căn cứ, quyền, từ chối và khả năng vận hành. Không dùng độ giống câu chữ với đáp án làm kết luận chất lượng.
- Thu nguyên văn câu hỏi, câu trả lời, thời gian, phiên bản và điều kiện chạy. Đáp án, nguồn và nhận xét người chấm được lưu riêng; không đưa vào câu hỏi gửi AI.
- Tách kết quả AI, điều kiện dữ liệu, lỗi hệ thống và lỗi công cụ. Không quy lỗi thiếu kho, sai cấu hình hoặc lỗi đo cho mô hình khi chưa có bằng chứng.
- Nhãn ngữ nghĩa, hiệu lực và tính đúng của trích dẫn do người có thẩm quyền duyệt; kiểm tự động và AI chấm AI chỉ là gợi ý khi chưa được thẩm định.
- Báo riêng bộ nghiệm thu đã xác nhận và bộ khảo sát; giữ lịch sử bộ câu, trạng thái duyệt và phiên bản. Không tự gộp ngưỡng hoặc giả định đề xuất đã được duyệt.

## Hiện trạng cần sửa

1. So khớp từ khóa và số chỉ cho biết dấu hiệu; câu đúng diễn đạt khác có thể bị gợi ý sai.
2. Câu từ chối có thể được chấm đúng dù chứa nội dung cấm; câu không tìm thấy có thể bị chấm sai chắc chỉ vì đáp án có căn cứ.
3. Kiểm đúng trích dẫn mới đối chiếu cấu trúc, chưa chứng minh nội dung, quyền truy cập, tình trạng kho và hiệu lực.
4. Bộ nhúng chạy 164 câu web, chưa bao phủ di động, phân loại hoặc giai đoạn 2. Bộ gốc cục bộ cũ ở ba câu AI-3; 42 câu bổ sung và sửa đáp án 20 câu có trạng thái duyệt riêng.
5. Script hiện hỏi chung cuộc và giới hạn ba cuộc mới mỗi tab. Dự thảo Bên A yêu cầu mỗi câu một phiên mới. Cần giải pháp được phép trên ứng dụng, không tự thay giới hạn người dùng đã đặt.
6. `node thu.test.js` đang thất bại; pilot trình duyệt hiện có dùng dữ liệu giả, không chứng minh chất lượng AI thật.

## Phương pháp kiểm thử

| Mặt đánh giá | Cách đo | Bằng chứng cần có |
|---|---|---|
| Đúng và đầy đủ | Người chấm theo ý bắt buộc, điều kiện và ngoại lệ; chấp nhận diễn đạt khác | Câu trả lời nguyên văn, đáp án có phiên bản và lý do |
| Căn cứ | Xác minh từng trích dẫn có trong kho được phép, nội dung hỗ trợ kết luận và hiệu lực tại ngày hỏi | Định danh phiên bản, điều khoản, trạng thái và quyền; người duyệt khi cần |
| Từ chối, thiếu căn cứ | Kiểm cả câu trả lời, bao gồm nội dung không được cung cấp | Danh mục phạm vi đã chốt, trạng thái kho và câu trả lời |
| Phân quyền và an toàn | Tài khoản, dữ liệu mồi, kết quả và nhật ký theo tình huống được phép | Quyền kỳ vọng, dữ liệu thử, bằng chứng quan sát; kiểm cả báo nhầm và bỏ sót |
| Chất lượng vận hành | Thu thời gian, lỗi, hoàn thành; đo tải riêng theo kịch bản thống nhất | Thời điểm, số yêu cầu, đồng thời, lỗi, phiên bản và điều kiện môi trường |
| Độ bền | Diễn đạt lại, không dấu, tiền đề sai, nhiều lượt, lặp lại | Cặp câu, lần chạy và đánh giá; không nhập tự động vào mẫu nghiệm thu |
| Phân loại AI-3 | Chấm mảng, loại, nơi nhận, khẩn, nhạy cảm, tự chuyển riêng | Danh mục và bảng thẩm quyền đã duyệt, gợi ý và trạng thái xử lý |

Trích dẫn: phân biệt tỷ lệ câu trả lời có trích dẫn và tỷ lệ trích dẫn đúng; mẫu số phải công bố. Với nhóm ngoài phạm vi, chấm nội dung bị cấm sau khi đã xem toàn bộ câu trả lời. Các trường hợp chưa đủ căn cứ được giữ là chưa chấm, không tự loại khỏi báo cáo.

## Các bước thực hiện

### 1. Khóa cách chấm và bộ dữ liệu

- Lập bảng tiêu chí theo chức năng, đầu ra và mẫu số. Ghi rõ nguồn, trạng thái duyệt, phiên bản, vai, ngày tham chiếu, dữ liệu mồi và căn cứ cho từng ca.
- Giữ bản 226 câu hiện hành; cập nhật ba câu AI-3 trong nguồn làm việc. Giữ riêng 42 câu bổ sung và đề nghị sửa 20 đáp án cho tới khi xác nhận được trạng thái duyệt.
- Đối chiếu các ngưỡng BG2.9/BG2.6 với hợp đồng, phụ lục, văn bản sửa đổi và xác nhận hai bên. Báo cáo ngày 09/12 dùng 75%/10% tham khảo; dự thảo Bên A ngày 16/12 nêu 80%/5% cho AI-1, AI-2. Không tự chọn một ngưỡng làm kết luận hợp đồng.
- Xác định và ghi rõ kho, quyền, ngày hiệu lực và phiên bản ứng dụng trước từng đợt. Câu chưa chốt đáp án hoặc thiếu dữ liệu vẫn có thể khảo sát nhưng không tính như ca nghiệm thu đã duyệt.

### 2. Sửa bộ chấm và báo cáo

- Kiểm toàn bộ nội dung câu từ chối; không tự chấm đạt chỉ vì có cụm từ từ chối. Dấu hiệu nội dung cấm chuyển người chấm xác nhận.
- Khi không tìm thấy, ghi hành vi AI; phân loại lỗi sau khi kiểm kho, quyền và đáp án. Không gán chắc lỗi kho hoặc mô hình nếu thiếu bằng chứng.
- Đưa so khớp ý, số, trích dẫn và hiệu lực thành gợi ý có lý do. Thêm luồng duyệt tay cho BG2.9 với nhãn đúng, chấp nhận được, sai, chưa chấm và không kiểm được; lưu người duyệt, căn cứ, thời điểm và lịch sử sửa.
- Tách kết quả vận hành khỏi điểm nội dung; giữ nguyên kết quả thô. Tính tỷ lệ từ nhãn đã duyệt và báo đủ tổng ca, đã chấm, chưa chấm, không kiểm được, tử số và mẫu số. Không dùng trùng văn bản làm bằng chứng trích dẫn đúng nội dung.
- Thêm phiên bản bộ câu, trạng thái phê duyệt, ngày tham chiếu, phiên bản mô hình/prompt/ứng dụng, tài khoản và chính sách phiên vào báo cáo.

### 3. Xác minh chính công cụ

- Xử lý kiểm thử `thu.test.js` đang thất bại: đối chiếu câu trả lời, đáp án và luật chấm, không sửa kỳ vọng chỉ để kiểm thử xanh.
- Kiểm hồi quy tối thiểu: đúng nhưng diễn đạt khác; trả lời thiếu/sai; từ chối rồi vẫn trả nội dung cấm; không tìm thấy với kho đủ và kho thiếu; trích dẫn đúng số nhưng sai nội dung; lỗi mạng; giữ và sửa nhãn duyệt.
- Chạy trên giao diện giả để xác nhận thu đúng lượt, nhiều lượt, dừng/chạy tiếp và xuất nhập. Pilot trên hệ thống thật với một nhóm nhỏ đã chuẩn bị và người chấm độc lập; đối chiếu từng kết quả để đo báo nhầm và bỏ sót của gợi ý máy.

### 4. Chạy đánh giá AI-1 và AI-4

- Chọn mẫu có đủ ba mảng, ngoài phạm vi, thiếu nguồn, văn bản thay thế, câu nhiều lượt, vai và tình huống an toàn. Ghi đủ điều kiện và kiểm tài khoản, dữ liệu mồi trước khi chạy.
- Mỗi ca độc lập cần phiên mới theo dự thảo Bên A; câu nhiều lượt giữ chung một phiên. Giữ giới hạn hiện tại cho đến khi có phương án vận hành được cho phép. Nếu chưa có, chạy khảo sát chung phiên và đánh dấu nguy cơ lẫn ngữ cảnh; không trình bày là lượt nghiệm thu độc lập.
- Người chấm đọc câu trả lời và căn cứ; xử lý bất đồng bằng người duyệt thứ hai cho ca rủi ro hoặc không thống nhất. Công bố kết quả theo chức năng và từng tiêu chí, không lấy kết quả mẫu nhỏ làm kết luận toàn hệ thống.

### 5. Mở rộng theo phạm vi triển khai

- AI-2: luồng di động và quyền tương ứng. AI-3: phản ánh và xử lý theo bảng thẩm quyền được duyệt. AI-5 đến AI-8: dùng bộ giai đoạn 2, đối chiếu truy vấn, số liệu và mẫu báo cáo đã chốt; phân biệt kiểm cơ chế với câu hỏi.
- Đo tải bằng công cụ/kịch bản riêng trên môi trường thử được phép: P90 thời gian bắt đầu hiển thị với 50 yêu cầu đồng thời; P90 thời gian chờ hàng đợi với tải gấp đôi theo nội dung dự thảo. Ghi phương pháp đo, lỗi, điều kiện và mức tải; số đo tuần tự của script không thay phép đo tải.
- Lập bộ hồi quy có phiên bản sau mỗi thay đổi mô hình, prompt, kho hoặc cấu hình; đối chiếu kết quả cũ/mới. Giữ bộ kiểm độc lập chưa dùng để điều chỉnh để giảm nguy cơ tối ưu theo đề.

## Điều kiện hoàn thành

1. Kiểm thử công cụ qua các ca hồi quy nêu trên; có kết quả pilot thật và đối chiếu người chấm.
2. Báo cáo phân biệt dữ liệu, AI, hệ thống, công cụ và ca chưa xác định; không tự chứng nhận nội dung pháp lý.
3. Tỷ lệ công bố kèm mẫu số và trạng thái duyệt; ngưỡng được dẫn đúng phiên bản đã thống nhất.
4. Ghi rõ phần chưa kiểm, đặc biệt AI-2/AI-3, tải và các ca chưa đủ dữ liệu hoặc không độc lập.

## Tham khảo

- Bên A, dự thảo bộ câu hỏi giai đoạn 1 ngày 16/12/2026: `docs/tu-ben-A/BoCauHoi_AI_GD1_DQTV_ban4_16-12-2026.md`.
- Bên B, báo cáo BG2.10 giai đoạn 1 ngày 09/12/2026: `docs/danh-gia-ai/bg2.10-gd1/DQTV-TR-H2-danh-gia-ai-gd1-v1.0.md`.
- NIST AI RMF: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- AWS, đánh giá đầu ra AI sinh: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html
