# Bài học khi làm ITA

Đọc trước khi sửa ITA. Mỗi bài: chuyện đã xảy ra → lần sau làm gì. Gặp vấn đề mới thì thêm một bài; bài đã có thì sửa bài cũ, không ghi trùng.

## 1. Chép mã thành nhiều bản (21/12/2026)
- **Chuyện gì:** tách mã riêng cho DQTV và PMS bằng cách chép cả bộ. Ba bản gần y hệt, DQTV chỉ khác thật khoảng 50 dòng.
- **Lần sau:** không chép thêm bản mới khi chỉ khác dữ liệu; phần riêng của dự án để trong hồ sơ, dữ liệu hoặc một tệp nhỏ riêng. Các bản đang có thì mỗi bản một mục đích (bài 12): không tự gộp, không tự sửa đồng loạt.

## 2. Dời thư mục mà không chạy lại bài kiểm (11/12/2026)
- **Chuyện gì:** `cong-cu/`, `may/`, `bo-doc/` dời vào `docs/` (commit `3a8b12d`), còn 32 bài trong `kiem/` vẫn trỏ chỗ cũ. Rà ngày 22/12 mới thấy.
- **Lần sau:** dời hoặc đổi tên thì tìm mọi nơi đang trỏ tới, sửa cùng lượt, rồi chạy cả bộ kiểm.

## 3. Nhồi thêm vào một hàm lớn
- **Chuyện gì:** `itaAudit` dài 3.105 dòng, gần trọn `30-loi-kiem.js`. Sửa một chỗ khó biết ảnh hưởng tới đâu.
- **Lần sau:** việc mới là hàm riêng, một trách nhiệm, đặt ngoài `itaAudit`. Tìm hàm đã có trước khi viết hàm mới.

## 4. Dọn ghi chú nửa chừng
- **Chuyện gì:** bỏ nhãn bước cũ nhưng để lại 24 dấu `//` rỗng, và khoảng 90 nhãn khác vẫn còn.
- **Lần sau:** ghi chú chỉ nêu lý do; lịch sử để ở git và CHANGELOG. Dọn xong thì tìm lại xem còn sót không.

## 5. Nạp được chưa phải là kiểm được
- **Chuyện gì:** ITA nạp 34.532 ca H1 nhưng mới tra cứu được, chưa chạy hay chấm ca nào.
- **Lần sau:** trước khi thêm dữ liệu, ghi rõ nó giúp ra kết luận nào trong báo cáo. Chưa có thì nói rõ «chỉ tra cứu».

## 6. Giữ bản cũ và bản nháp trong kho
- **Chuyện gì:** `dist/draft` và `base-script-scrap` chiếm khoảng 20 MB, có tệp trùng hệt trong `dist/goc`.
- **Nay (22/12/2026):** đã gom vào `luu-tru/` (`ban-nhap`, `truoc-ita`, `ban-goc`), chưa xoá tệp nào.
- **Lần sau:** bản cũ lấy lại từ git. Chỉ giữ tệp mà bài kiểm hoặc công cụ đang dùng.

## 7. Tin bản chụp nguồn mà không đo lại
- **Chuyện gì:** danh sách «bước app không có» của ITA chụp ngày 06/11, đến 22/12 thiếu 30 bước, nên có thể báo oan. Bảng bước chụp ngày 21/12 thì hôm sau đã lệch (1.406 so với 1.425).
- **Lần sau:** dữ liệu lấy từ app phải ghi commit. Trước khi kiểm thì so commit; lệch thì sinh lại hoặc hạ kết luận về «Cần xem». Căn cứ: `du-an/dqtv/CAN-CU-NGHIEP-VU.md`.

## 8. Bớt dữ liệu trong gói mà không xem còn chạy được gì
- **Chuyện gì:** ngày 21/12 bỏ bộ TC v7 khỏi gói DQTV. Bảng đặc tả ghép từ tài liệu và TC, nên gói còn 0 bảng: phần đối chiếu quy trình không chạy khi mở ra dùng ngay.
- **Lần sau:** bỏ hay thêm dữ liệu trong gói thì chạy `python3 -I kiem/chay_dqtv.py test_buoc16.mjs` và so số bảng đặc tả trước, sau.

## 9. Để bài kiểm trượt lâu thành quen
- **Chuyện gì:** ba bài kiểm Lưu form trượt từ 26/11, CHANGELOG ghi «hỏng sẵn từ trước» qua nhiều bản. Trong đó có hai lỗi thật của ITA (bấm nhầm công tắc, ghi «Đạt» sai).
- **Lần sau:** bài trượt thì tìm ra bên nào sai rồi sửa ngay, không ghi «hỏng sẵn» rồi đi tiếp. Sửa bài xong thì chạy lại trên mã cũ để chắc bài vẫn bắt được lỗi.

## 10. App giả dễ hơn app thật
- **Chuyện gì:** cửa ghi thật đòi địa chỉ lệnh trùng mã bước. App giả đặt địa chỉ đúng như vậy nên bài kiểm luôn đạt, còn DQTV đặt tên khác nên phần lớn bước bị chặn.
- **Lần sau:** app giả phải chép cách đặt địa chỉ, màn danh sách và lệnh kèm theo từ mã app thật. Viết bài xong thì cố ý phá mã một lần; bài vẫn đạt nghĩa là bài chưa kiểm được gì.

## 11. Đọc bảng mà bỏ qua câu ghi dưới bảng
- **Chuyện gì:** bảng bước của tài liệu ghi tên vai cấp xã, và câu ngay dưới bảng vai nói hồ sơ cấp khác thì người giữ vai ấy ở cấp đó làm. ITA chỉ đọc bảng, nên tài khoản tỉnh, quân khu sẽ bị báo «Sai vai» ở hàng trăm bước.
- **Lần sau:** trước khi lấy một bảng làm đáp án thì đọc cả phần chú thích của bảng. Quy tắc nào app đã có hàm tính thì gọi hàm đó, không chép bảng.

## 12. Thấy mã giống nhau thì coi hai bản là một (22/12/2026)
- **Chuyện gì:** so thấy mã bản chung và bản PMS chỉ khác số bản, rồi gộp hai bản khi báo lỗi, như thể sửa bản này là phải sửa bản kia. Người dùng chỉ ra hai bản khác hẳn nhau và chưa cho phép sửa cả hai giống nhau.
- **Đúng là:** bản chung (`dist/chung/ita.js`) dùng cho mọi app, không kèm dữ liệu dự án. Bản PMS (`dist/rieng/ita-pms.js`) chỉ phục vụ dự án PMS. Bản DQTV (`dist/rieng/ita-dqtv.js`) chỉ phục vụ DQTV.
- **Lần sau:** mỗi bản xét riêng, kiểm riêng, báo riêng và xin phép riêng. Được phép sửa một bản thì chỉ sửa bản đó. Lỗi tìm thấy ở bản này chỉ là gợi ý để kiểm bản kia, không phải lý do để sửa theo.

## 13. Máy chấm chỉ tìm số đúng, không báo số sai (23/12/2026)
- **Chuyện gì:** tool kiểm thử AI DQTV chỉ xem số trong đáp án có mặt trong câu trả lời hay không. AI cộng 280.800 + 468.000 = 748.800 đồng trong khi đúng là 561.600 đồng (AI4-DQ-0006, lượt 22/12); máy thấy có 280.800 nên không nói gì về tiền. Kết quả đúng có sẵn ở cột «Ghi chú cho người chấm» của bộ câu, nhưng lúc nạp tool bỏ cột này. Khi đã bắt được, danh sách kết quả vẫn chỉ ghi «Có 3 dấu hiệu cần xem» nên người xem không biết.
- **Lần sau:** câu có phép tính thì so cả hai chiều: số đúng có mặt không, và số AI đưa ra có lệch không. Nạp bộ câu thì đọc hết các cột, cột nào bỏ phải ghi lý do. Lỗi bắt được phải hiện ngay ở danh sách. Lấy chính câu trả lời sai thật làm bài kiểm.
- **Đo cả họ lỗi, không vá một câu:** cố ý làm sai đáp án chuẩn theo 12 kiểu (tiền, ngày, phần trăm, cấp, người quyết, «được» thành «không được»…) rồi đếm. Bản cũ bỏ lọt 415/593 ca, bản sửa còn 11/599. Phép đo này nằm trong `thu.test.js`; gặp kiểu sai mới thì thêm một kiểu vào đó. Soi lại lượt 22/12 thì lộ thêm hai câu AI nói ngược luật mà lần đầu không ai thấy (AI1-GD-0016, AI1-DQ-0019).
- **Giới hạn:** máy chỉ biết tính sai khi bộ câu có ghi kết quả. Soạn câu tính toán mới thì ghi kết quả cuối vào ý chính.

## 14. Trộn hai bộ câu vào một cuộc chat làm lệch bộ chuẩn (23/12/2026)
- **Chuyện gì:** tool rải câu của bộ 66 câu pháp luật vào giữa câu BG2.9 trong cùng một cuộc chat. Câu bộ 66 mở đầu «Ngày tham chiếu: 01/01/2019. Chỉ căn cứ…», câu BG2.9 đứng sau không ghi ngày vì hỏi luật hiện hành. AI nhớ câu trước thì trả lời theo luật cũ và bị chấm sai oan. Điểm có tách riêng nhưng câu trả lời đã lẫn. Người dùng nhận ra, bài kiểm thì không, vì nó chỉ kiểm việc rải có đều không.
- **Lần sau:** trước khi chạy chung hai bộ, xem câu của bộ này có đặt điều kiện (ngày, phạm vi, vai) mà bộ kia không có không. Có thì mỗi bộ một cuộc, bộ dùng nghiệm thu hỏi trước.

## 15. Đo trên chính bộ câu dùng để sửa (31/12/2026)
- **Chuyện gì:** sau bốn đợt sửa, tool kiểm AI DQTV đo được 0/73 câu sai được gợi ý «đúng». Người soát khác viết 32 câu sai mới thì máy gợi ý «đúng» 18 câu (56%), tệ hơn bản trước khi sửa (44%).
- **Vì sao:** luật soi được chỉnh theo đúng các câu trong bộ đo. So từ khoá không thấy được lỗi diễn đạt khác đi, như đảo vai hay thêm điều kiện không có.
- **Lần sau:** giữ một bộ câu do người khác viết, không xem khi sửa, và đo trên đó trước khi nói đã tốt hơn.
