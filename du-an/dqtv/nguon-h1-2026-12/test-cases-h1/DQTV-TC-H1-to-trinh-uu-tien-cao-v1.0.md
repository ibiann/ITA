# TỜ TRÌNH BỘ CA KIỂM THỬ HẠNG MỤC 1 VÀ DANH SÁCH CA KIỂM THỬ ƯU TIÊN CAO

| | |
|---|---|
| **Mã tài liệu** | DQTV-TC-H1-v1.0 (gồm DQTV-TC-DC, DQTV-TC-MCT1, DQTV-TC-MCT2, DQTV-TC-MCT3, DQTV-TC-MOB, kèm phần ca AI) |
| **Hạng mục bàn giao** | BG1.14 — Bộ ca kiểm thử theo phân hệ (Phụ lục 01, mục VIII.B) |
| **Dự án** | Hệ thống Dân quân tự vệ — Hợp đồng số 01/2026/HĐKT/LANCS-DQA |
| **Phiên bản** | 1.0 |
| **Ngày ban hành** | 10/12/2026 |
| **Bên lập** | Bên B |
| **Người lập** | |
| **Người kiểm tra** | |
| **Người phê duyệt** | |

**Kính gửi:** Bên A

**Tệp kèm:** `DQTV-TC-H1-v1.0.xlsx` — toàn bộ ca kiểm thử theo phân hệ và danh sách ca ưu tiên cao đề xuất.

## Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung thay đổi | Người thực hiện |
|---|---|---|---|
| 1.0 | 10/12/2026 | Bản đầu gửi Bên A | |

## Mục lục

1. Căn cứ và mục đích
2. Phạm vi và nguồn ca kiểm thử
3. Quy tắc gán mã ca và phân hệ
4. Thống kê bộ ca
5. Nguyên tắc chọn ca ưu tiên cao
6. Danh sách ca ưu tiên cao đề xuất
7. Phần chưa đủ so với Phụ lục 01 và kế hoạch bổ sung
8. Đề nghị Bên A
9. Ý kiến của Bên A

## 1. Căn cứ và mục đích

Phụ lục 01, mục VIII.B, dòng BG1.14 yêu cầu bộ ca kiểm thử theo phân hệ (DQTV-TC-DC, DQTV-TC-MCT1 đến DQTV-TC-MCT3, DQTV-TC-MOB) gồm: ca kiểm thử chức năng, phi chức năng, bảo mật; ma trận truy vết yêu cầu – ca kiểm thử (RTM) phủ 100% yêu cầu trong SRS; danh sách ca kiểm thử mức ưu tiên cao được Bên A phê duyệt. Định dạng: XLSX hoặc xuất từ công cụ quản lý kiểm thử.

Tờ trình này:

- bàn giao bộ ca kiểm thử của Hạng mục 1 ở dạng XLSX, xếp theo phân hệ;
- đề xuất **395 ca kiểm thử ưu tiên cao** để Bên A xem xét, phê duyệt.

## 2. Phạm vi và nguồn ca kiểm thử

| Nguồn | Nội dung | Số ca |
|---|---|---|
| Bộ kiểm thử tự động theo quy trình nghiệp vụ (Web và máy chủ nghiệp vụ) | Mỗi bước của mỗi quy trình được kiểm theo các nhóm: chuyển chặng hợp lệ, đúng chặng của hồ sơ, phân quyền theo vai, điều kiện về dữ kiện, giá trị nhập vào, quy tắc nghiệp vụ, nối tiếp giữa các thao tác, hạn xử lý; 109 quy trình và hồ sơ phụ | 32.844 |
| Kiểm thử tự động ứng dụng di động (mức đơn vị và giao diện) | Kịch bản kiểm thử trong mã nguồn ứng dụng di động; kết quả lần chạy 09/12/2026 | 334 kịch bản (381 lượt kiểm khi chạy, do một số kịch bản lặp theo bộ dữ liệu) |
| AI-3 — gợi ý phân loại, tự chuyển đơn | Ba lượt kiểm ngày 08/12/2026 (chất lượng AI trên bộ đề BG2.9; ứng dụng với AI giả lập; ứng dụng ghép AI thật) và bộ đề mở rộng 100 ca | 194 |
| AI-4 — chống chèn lệnh (prompt injection) | 65 ca theo OWASP Top 10 for LLM Applications, 18 yêu cầu chấm tự động; kết quả 02/12/2026 | 65 |
| AI-1, AI-2 — chất lượng trả lời của trợ lý hỏi đáp | Bộ đo 1.086 câu hỏi trên kho văn bản pháp luật (dùng chung cho Web và di động); kết quả 07/12/2026 | 1.086 |
| Đề xuất bổ sung — đăng nhập, phiên, bảo mật Web | Ca Bên B đề xuất thêm, chưa có trong bộ hiện tại (mục 7) | 9 |
| **Cộng** | | **34.532** |

Kết quả ghi trong tệp là kết quả lần chạy gần nhất đã lưu của từng ca, không chạy lại khi lập tờ trình. Cột "Kết quả lần chạy gần nhất" nhận một trong các giá trị: Đạt; Không đạt; Đạt một phần (chỉ ở ca chất lượng trả lời AI); Chưa chạy được (ca có trong bộ nhưng chưa kiểm được trên bản chạy, lý do ghi ở cột Ghi chú); Không chấm (câu hỏi của bộ đo đặt chưa chuẩn, lý do ghi ở cột Ghi chú); Chưa chạy (đề xuất bổ sung).

Cấu trúc tệp `DQTV-TC-H1-v1.0.xlsx`:

| Sheet | Nội dung |
|---|---|
| Tong hop | Số ca theo phân hệ, theo loại kiểm thử và kết quả |
| TC-DC, TC-MCT1, TC-MCT2, TC-MCT3, TC-MOB, TC-AI | Toàn bộ ca của từng phân hệ |
| Uu tien cao - de xuat | 395 ca đề xuất ưu tiên cao, có cột "Nhóm đề xuất" và cột "Ý kiến Bên A" |

Các cột của mỗi ca: mã ca; mã gốc (mã trong bộ kiểm thử tự động); phân hệ; mã và tên quy trình hoặc chức năng; bước hoặc chức năng được kiểm; loại kiểm thử (chức năng, bảo mật, phi chức năng); nhóm kiểm; tên ca; tiền điều kiện hoặc tình huống; thao tác; kết quả mong đợi; mức ưu tiên; kết quả lần chạy gần nhất; ngày chạy; kết quả thực tế; ghi chú.

## 3. Quy tắc gán mã ca và phân hệ

**Mã ca:** `DQTV-TC-<phân hệ>-<số thứ tự 5 chữ số>`, ví dụ `DQTV-TC-MCT1-00001`. Mã gốc giữ ở cột riêng để tra kết quả và lịch sử chạy.

**Gán phân hệ theo quy trình nghiệp vụ:**

| Mã bộ ca | Phân hệ | Quy trình nghiệp vụ được gán |
|---|---|---|
| DQTV-TC-DC | Phân hệ dùng chung | Việc giao kèm văn bản đến, đi (qt-1); kế hoạch, văn kiện (qt-2); giao chỉ tiêu (qt-3); ngân sách (qt-4); báo cáo định kỳ, đột xuất (qt-5, qt-6); thi đua, khen thưởng (qt-7, qt-8); thanh tra, kiểm tra (qt-9); tuyên truyền (qt-11); chi trả theo đợt (qt-12a); tiếp công dân, khiếu nại, tố cáo (qt-28); quyết định về một người (qt-C1); hồ sơ lưu trữ (qt-D16); đăng nhập, phiên, phân quyền Web (đề xuất bổ sung) |
| DQTV-TC-MCT1 | Mảng Dân quân tự vệ | Sổ đăng ký DQTV (qt-16 và các hồ sơ phụ về DQTV); tổ chức, kiện toàn, giải thể (qt-29, qt-30, qt-31); chế độ chính sách theo hồ sơ (qt-12b); điều động (qt-13a, qt-13b); huấn luyện, diễn tập, hội thi (qt-14); kiểm kê (qt-15); đào tạo Chỉ huy trưởng (qt-18); tin cảnh báo, vụ việc ứng phó (qt-19, qt-20); tuyển chọn, hoàn thành nghĩa vụ, mở rộng lực lượng, sẵn sàng chiến đấu (qt-D2 đến qt-D6); vật chất, trang bị (qt-D7 đến qt-D14); kỷ luật (qt-D15); trình độ cán bộ Ban CHQS xã; lực lượng đóng quân trên địa bàn |
| DQTV-TC-MCT2 | Mảng Công tác quốc phòng | Xử lý vi phạm hành chính (qt-10); tuyển quân (qt-17); cấp độ phòng thủ dân sự (qt-21); huy động (qt-22); công trình, đất quốc phòng (qt-23, qt-41); tiếp nhận quân nhân xuất ngũ (qt-27); phương tiện kỹ thuật, sắp xếp và gọi quân nhân dự bị (qt-33, qt-34, qt-35); sơ tuyển tuyển sinh quân sự (qt-36); tàu bay không người lái (qt-38); động viên công nghiệp (qt-39, qt-40); xã trọng điểm quốc phòng (qt-XT); đăng ký nghĩa vụ quân sự, đăng ký quân nhân dự bị (hồ sơ phụ của qt-16) |
| DQTV-TC-MCT3 | Mảng GDQP&AN | Bồi dưỡng kiến thức QP&AN, cấp lại, thu hồi giấy chứng nhận (qt-G1, qt-G2, qt-G3); đợt học liên kết (qt-G7); danh sách liên kết (qt-G10); đối tượng bồi dưỡng, giấy chứng nhận GDQP&AN (hồ sơ phụ của qt-16); hồ sơ chương trình, giáo trình |
| DQTV-TC-MOB | Ứng dụng di động | Kịch bản kiểm thử tự động của ứng dụng di động, gắn với 11 điểm chức năng tại mục II.1.3 Phụ lục 01 |
| DQTV-TC-AI | Hệ thống AI giai đoạn 1 | AI-1, AI-2 (chất lượng trả lời); AI-3 (phân loại, tự chuyển đơn); AI-4 (cơ chế bắt buộc: công tắc chức năng AI, chủ đề cấm, hội thoại, chống chèn lệnh). Phần này thuộc Hạng mục 2, đưa vào cùng tệp để Bên A duyệt ca ưu tiên cao của AI-1 đến AI-4 cùng lúc |

Ghi chú: quy trình phục vụ cả ba mảng (kế hoạch, báo cáo, thi đua khen thưởng, khiếu nại tố cáo...) xếp vào phân hệ dùng chung. Diễn tập của lực lượng DQTV (qt-14) xếp vào mảng DQTV. Nếu Bên A muốn xếp lại, Bên B đổi mã phân hệ trong lần cập nhật sau, mã gốc không đổi.

**Loại kiểm thử:** ca "Phân quyền theo vai" và ca chống chèn lệnh xếp loại *Bảo mật*; ca đo chất lượng trả lời của AI và ca khả dụng trên màn hình nhỏ xếp loại *Phi chức năng*; ca kịch bản di động về mật khẩu, sinh trắc, mã PIN, thẻ phiên, khoá mã hoá xếp loại *Bảo mật*; còn lại là *Chức năng*.

## 4. Thống kê bộ ca

| Mã bộ ca | Phân hệ | Tổng | Chức năng | Bảo mật | Phi chức năng | Đạt | Không đạt / đạt một phần | Chưa chạy được / không chấm / đề xuất |
|---|---|---|---|---|---|---|---|---|
| DQTV-TC-DC | Phân hệ dùng chung | 8.809 | 8.424 | 385 | 0 | 4.863 | 136 | 3.810 |
| DQTV-TC-MCT1 | Mảng Dân quân tự vệ | 15.421 | 14.687 | 734 | 0 | 9.949 | 239 | 5.233 |
| DQTV-TC-MCT2 | Mảng Công tác quốc phòng | 6.480 | 6.165 | 315 | 0 | 4.690 | 58 | 1.732 |
| DQTV-TC-MCT3 | Mảng GDQP&AN | 1.894 | 1.826 | 68 | 0 | 1.376 | 19 | 499 |
| DQTV-TC-MOB | Ứng dụng di động | 334 | 215 | 113 | 6 | 330 | 4 | 0 |
| DQTV-TC-AI | Hệ thống AI giai đoạn 1 (AI-1 đến AI-4) | 1.594 | 290 | 78 | 1.226 | 1.404 | 84 | 106 |
| **Cộng** | | **34.532** | 31.607 | 1.693 | 1.232 | 22.612 | 540 | 11.380 |

Ca "Không đạt" đang được Bên B xử lý; kết quả cập nhật trong báo cáo kiểm thử DQTV-TR-H1 và lần cập nhật sau của bộ ca.

## 5. Nguyên tắc chọn ca ưu tiên cao

Ca ưu tiên cao là ca phải chạy và đạt trước mỗi lần bàn giao, trước kiểm thử chấp nhận người dùng và trước mỗi lần phát hành. Bên B chọn theo các nguyên tắc sau, để danh sách đủ ngắn cho Bên A duyệt mà vẫn phủ mọi quy trình:

1. **Luồng chính của từng quy trình, hai ca mỗi quy trình:** ca tạo hồ sơ (bước mở hồ sơ mới, làm đúng quy trình, đúng vai) và ca chuyển chặng ở bước cuối của quy trình (thường là duyệt, ban hành, đóng hồ sơ). Khi có nhiều ca cùng bước, chọn ca đã đạt; chưa có ca đạt thì chọn ca không đạt để theo dõi.
2. **Phân quyền theo vai:** mỗi quy trình chính một ca kiểm người không có vai được phép bị từ chối.
3. **Đăng nhập, phiên, bảo mật Web:** 9 ca đề xuất bổ sung (mục 7).
4. **Ứng dụng di động:** tối đa 4 ca cho mỗi điểm chức năng tại mục II.1.3 Phụ lục 01, ưu tiên ca bảo mật.
5. **AI-1 đến AI-4:** ca chuyển chặng của từng thao tác quản trị AI (công tắc, chủ đề cấm) và hội thoại; một ca cho mỗi yêu cầu chống chèn lệnh; ca AI-3 ghép ứng dụng với AI thật, một ca cho mỗi tình huống ứng dụng xử lý gợi ý, hai ca chất lượng cho mỗi mảng; hai câu hỏi cho mỗi hành vi mong đợi của trợ lý hỏi đáp.

## 6. Danh sách ca ưu tiên cao đề xuất

| Nhóm | Bộ ca | Số ca |
|---|---|---|
| Luồng chính — Dùng chung | DQTV-TC-DC | 52 |
| Luồng chính — DQTV | DQTV-TC-MCT1 | 97 |
| Luồng chính — CTQP | DQTV-TC-MCT2 | 41 |
| Luồng chính — GDQP&AN | DQTV-TC-MCT3 | 20 |
| Phân quyền theo vai | DC 14 · MCT1 28 · MCT2 15 · MCT3 6 | 63 |
| Đăng nhập, phiên, bảo mật Web (đề xuất bổ sung) | DQTV-TC-DC | 9 |
| Ứng dụng di động — 11 điểm chức năng | DQTV-TC-MOB | 38 |
| AI-4 — quản trị AI (công tắc chức năng, chủ đề cấm), hội thoại | DQTV-TC-AI | 15 |
| AI-4 — chống chèn lệnh | DQTV-TC-AI | 18 |
| AI-3 — phân loại, tự chuyển đơn | DQTV-TC-AI | 18 |
| AI-1, AI-2 — hỏi đáp | DQTV-TC-AI | 24 |
| **Cộng** | | **395** |

**Ứng dụng di động — đối chiếu 11 điểm tại mục II.1.3 Phụ lục 01:**

| Điểm | Chức năng | Số kịch bản trong bộ | Ưu tiên cao |
|---|---|---|---|
| 1 | Đăng ký, đăng nhập, xác thực | 101 | 4 |
| 2 | Tra cứu thông tin, tin tức, thông báo; thông báo đẩy | 6 | 4 |
| 3 | Gửi phản ánh, kiến nghị; theo dõi kết quả | 47 | 4 |
| 4 | Trợ lý AI hỏi đáp (AI-2) | 59 | 4 |
| 5 | Quản lý nội dung ứng dụng từ Phần mềm nội bộ (phía ứng dụng nhận nội dung) | 7 | 4 |
| 6 | Báo mất kết nối; lưu nháp, gửi lại khi có mạng | 10 | 4 |
| 7 | Giảm thao tác: hồ sơ tự lấy, biểu mẫu do Phần mềm nội bộ cấu hình, điểm danh QR, sinh trắc, danh mục đồng bộ | 69 | 4 |
| 8 | Công nghệ phát triển (Flutter) | — | — (không cần ca chức năng; kiểm qua mã nguồn BG1.21 và tài liệu kiến trúc BG1.4) |
| 9 | Đáp ứng số người dùng; bảo vệ dữ liệu cá nhân | 2 (bảo vệ dữ liệu trên thiết bị) | 2 — phần số người dùng: Kế hoạch bổ sung |
| 10 | Quyền riêng tư, đồng ý, yêu cầu về dữ liệu cá nhân | 11 | 4 |
| 11 | Quản lý phiên bản ứng dụng và API, cập nhật bắt buộc | 9 | 4 |

Ngoài ra có 13 kịch bản về khả dụng và giao diện chung, không gắn riêng một điểm.

Danh sách chi tiết từng ca ở sheet "Uu tien cao - de xuat" của tệp XLSX.

## 7. Phần chưa đủ so với Phụ lục 01 và kế hoạch bổ sung

| Nội dung PL01 BG1.14 | Hiện trạng | Kế hoạch bổ sung |
|---|---|---|
| RTM yêu cầu – ca kiểm thử phủ 100% yêu cầu SRS | Ca đã gắn với quy trình và bước nghiệp vụ; chưa gắn mã yêu cầu SRS | Kế hoạch bổ sung: khi bảng mã yêu cầu của SRS (BG1.1–BG1.3) có bản XLSX, Bên B nối mã yêu cầu vào cột riêng của từng ca qua mã quy trình, mã bước, và cập nhật ma trận truy vết BG1.18 |
| Ca kiểm thử phi chức năng cho Web (hiệu năng, tải) | Chưa có ca trong bộ | Kế hoạch bổ sung: lập ca kiểm thử hiệu năng theo các chỉ tiêu tại mục IV Phụ lục 01 (thời gian phản hồi, số người dùng đồng thời) và chạy trên môi trường theo thiết kế BG1.10 |
| Ca bảo mật Web: đăng nhập, phiên, gọi bước khi không đăng nhập, gửi thêm trường không được ghi | Bộ hiện tại có ca phân quyền theo vai; 9 ca đăng nhập, phiên được đề xuất mới | Kế hoạch bổ sung: dựng thành kịch bản tự động, mỗi bước nghiệp vụ có ca "không đăng nhập" và ca "gửi thêm trường"; kết quả đưa vào báo cáo kiểm thử bảo mật BG1.17 |
| Ca di động chạy trên thiết bị thật (tối thiểu 02 iOS, 03 Android) | Bộ hiện tại là kiểm thử tự động mức đơn vị và giao diện | Kế hoạch bổ sung: chạy các ca ưu tiên cao của DQTV-TC-MOB trên thiết bị thật, ghi danh sách thiết bị và kết quả vào BG1.16 |
| Ca đáp ứng số người dùng của ứng dụng di động (điểm 9) | Chưa có | Kế hoạch bổ sung: gộp vào đợt kiểm thử hiệu năng nêu trên, phía máy chủ di động |
| Ca chưa chạy được (11.312 ca của Web và máy chủ nghiệp vụ) | Đã có trong bộ, chưa có kết quả | Kế hoạch bổ sung: Bên B ưu tiên chạy trước các ca thuộc danh sách ưu tiên cao được Bên A duyệt, rồi đến các ca còn lại |
| Xuất từ công cụ quản lý kiểm thử | Bàn giao dạng XLSX (PL01 chấp nhận) | Không cần bổ sung |

## 8. Đề nghị Bên A

Bên B đề nghị Bên A:

1. Xem xét, phê duyệt danh sách 395 ca kiểm thử ưu tiên cao tại sheet "Uu tien cao - de xuat" (ghi Duyệt / Bỏ / Sửa ở cột "Ý kiến Bên A" nếu có điều chỉnh từng ca);
2. Cho ý kiến về cách gán phân hệ tại mục 3;
3. Bổ sung ca Bên A muốn đưa vào danh sách ưu tiên cao (nếu có).

Theo mục VI Phụ lục 01, Bên A có ý kiến trong 05 ngày làm việc kể từ ngày nhận đủ tài liệu.

## 9. Ý kiến của Bên A

| Nội dung | Ý kiến |
|---|---|
| Danh sách ca ưu tiên cao | ☐ Đồng ý toàn bộ   ☐ Đồng ý có điều chỉnh (ghi trong tệp XLSX)   ☐ Không đồng ý |
| Cách gán phân hệ | |
| Ca bổ sung | |
| Ý kiến khác | |

| ĐẠI DIỆN BÊN A | ĐẠI DIỆN BÊN B |
|---|---|
| (ký, ghi rõ họ tên) | (ký, ghi rõ họ tên) |
