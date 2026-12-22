# Roadmap ITA — tool kiểm giao diện, từ sơ khai đến bản 1.10

Viết lại ngày 04/12/2026, thay cho bản ngày 18/11 (`docs/Roadmap phát triển tool kiểm giao diện (DQTV → ITA).md`). Bản cũ đã xoá khỏi thư mục; muốn xem lại thì mở commit `35f23cf` trong git.

## Cách đọc

Mỗi mốc đều ghi nguồn. Mức chắc chắn ghi bằng một trong bốn nhãn sau:

| Nhãn | Nghĩa |
|---|---|
| **[tệp]** | Đọc thấy trong tệp script, như số bản `PHIEN_BAN`, chú thích đầu tệp hay ngày đóng gói ghi trong tệp |
| **[commit]** | Có trong lịch sử git của repo này |
| **[ghi chép]** | Có trong `PLAN.md`, `CHANGELOG.md`, `docs/plans/P00x` hoặc PLAN của tool AI. Đây là lời ghi lại, chưa đối chiếu với mã |
| **[suy luận]** | Rút ra từ các bằng chứng trên, không có câu nào nói thẳng |

Chỗ nào không có nguồn thì ghi «chưa có căn cứ» và để trống, không tự điền.

Các tệp script trước khi có ITA nằm ở `luu-tru/truoc-ita/` (trước 22/12 là `base-script-scrap/`). Thư mục này được đưa vào repo ngày 03/12 (commit `cc3676c`), nên **ngày sửa tệp trên đĩa không phải ngày tệp được viết**. Ngày dưới đây lấy từ ngày đóng gói ghi trong tệp, hoặc từ ghi chép.

---

## Đang ở giai đoạn nào: **Alpha, chưa đóng băng tính năng**

Đối chiếu theo định nghĩa vòng đời phát hành phần mềm ([Wikipedia — Software release life cycle](https://en.wikipedia.org/wiki/Software_release_life_cycle)). Bảng dưới xét lần lượt từng giai đoạn.

| Giai đoạn | Định nghĩa trong nguồn | ITA hiện tại | Kết luận |
|---|---|---|---|
| Pre-alpha | Mọi việc làm trước khi kiểm thử chính thức: phân tích, thiết kế, viết mã, test đơn vị | Đã có bộ test `kiem/` và đã chạy thật trên DQTV, PMS (M4 → M9) | **Đã qua** |
| Alpha | Giai đoạn kiểm thử đầu tiên. Người viết mã test trước, sau đó một nhóm kiểm thử riêng test. Thường kết thúc bằng **đóng băng tính năng** (feature freeze) | Người làm tool tự test và tự chạy thật; PM đọc báo cáo. Tính năng vẫn được thêm liên tục (1.8.1, 1.9, 1.10) | **Đang ở đây** |
| Beta | Bắt đầu khi phần mềm **đủ tính năng** (feature-complete). Người thử thường là khách hàng hoặc đại diện khách hàng. Beta đóng là chỉ mở cho một nhóm nhỏ | Chưa chốt danh sách tính năng của bản ổn định; chưa ai ngoài người làm tool tự chạy trên app của họ | Chưa tới |
| Release candidate | Mọi tính năng đã thiết kế, viết và test qua beta; không còn lỗi chặn (showstopper); không thêm mã mới | — | Chưa tới |
| Ổn định | Bản RC cuối cùng đã qua mọi bước kiểm; các lỗi còn lại được chấp nhận | — | Chưa tới |

**Vì sao chưa phải beta:** cần đủ hai điều kiện, và ITA chưa có điều nào. Một là đủ tính năng: 1.9 và 1.10 vẫn đang thêm tính năng lớn. Hai là có người ngoài nhóm làm tool chạy thử: chưa có.

**Về số bản:** theo [SemVer](https://semver.org/), giai đoạn phát triển ban đầu dùng số 0.y.z («Anything MAY change at any time»), còn bản 1.0.0 là lúc «defines the public API». ITA đã ở số 1.x, trong khi «API» của ITA (các lệnh `ita.*` và định dạng `ho-so.json`) vẫn đang đổi. Ví dụ rõ nhất: cùng là cổng ghi, nhưng bản PMS 1.8.1 dùng khối `ghi`, còn 1.9 dùng khối `ghi_that`. Đề xuất: **giữ số 1.x** (đã phát cho người dùng, đổi lại sẽ gây rối), nhưng ghi rõ **1.x = alpha**. Bản ổn định đầu tiên lấy số **2.0** khi qua sổ tay giai đoạn bên dưới.

---

## Tóm tắt các mốc

| # | Mốc | Ngày | Bản | Nguồn |
|---|---|---|---|---|
| M0 | Script DQTV «bản 3» của PM | trước 27/10, chưa có căn cứ về ngày | bản 3 | [tệp] |
| M1 | Ba nhánh chạy song song: v4, 3.5 → 3.6, dacta 3.17 → 3.23 | 27/10 → 29/10 | 4.0 · 3.6 · 3.23 | [tệp] |
| M2 | Gộp lại thành một trục: 3.25 → 3.26 | 30/10 | 3.26 | [tệp] |
| M3 | Nhánh theo ma trận TC v7 của PM: 3.30 → 3.31 (sau đó bỏ) | 02/11 → 04/11 | 3.30 · 3.31 | [tệp] |
| M4 | Làm lại trên nền 3.26, tách mã khỏi dữ liệu dự án | 03/11 → 06/11 | 3.26.1 → 3.26.6 | [commit] [ghi chép] |
| M5 | Đổi tên thành ITA, dùng cho nhiều dự án (thêm PMS) | 07/11 → 11/11 | ITA 1.0 → 1.4 | [ghi chép] |
| M6 | Rẽ riêng cho DQTV («dqtv-script (only)»), tạm dừng | 12/11 | 1.5 · 1.6 riêng | [ghi chép] |
| M7 | Mở lại ITA, sửa sau lần chạy trên PMS | 13/11 → 17/11 | gói «1.6» (mã vẫn ghi 1.4) | [commit] |
| M8 | Dọn nền: thống nhất số bản, trả nợ test | 18/11 | 1.7 | [commit] |
| M9 | Sửa lỗi sau các lần chạy thật trên PMS | 19/11 | 1.7.1 · 1.7.2 | [commit] |
| M10 | Đưa lại chụp ảnh màn lỗi; mở tool AI riêng cho DQTV | 20/11 → 23/11 | 1.8 · AI 0.x | [commit] [ghi chép] |
| M11 | Quãng việc lẻ: bản PMS, kiểm lưu form DQTV, bản nháp | 25/11 → 27/11 | `ita-pms` 1.8.1 · P004 | [commit] |
| M12 | Phát triển lại: ghi thật theo vai, tự học hồ sơ dự án | 03/12 | 1.9 · 1.10 | [commit] [ghi chép] |

---

## M0 — Script DQTV «bản 3» của PM

**Tệp:** `luu-tru/truoc-ita/dqtv-kiem-tra-v3.js`, 1.823 dòng.

**Có trong tệp [tệp]:**
- Chú thích đầu tệp: «DQTV — bộ kiểm giao diện tự động, bản 3». Mục đích là để «Bên A tự kiểm giao diện… trước khi chuyển yêu cầu sửa cho Bên B».
- Cách dùng: đăng nhập, mở Console, dán cả tệp. Bảng điều khiển hiện ở góc phải, bật/tắt bằng Alt+Shift+D, lệnh gọi là `dqtv.*`. Cách dán Console này giữ tới tận ITA bây giờ.
- An toàn: mặc định chặn mọi lệnh ghi. Tuy vậy vẫn **mở ghi được** khi tên máy nằm trong `moiTruongKiemThu` và `mucQuyTrinh` ≥ 2.
- Có sẵn các lệnh xuất `json / csv / html / truong`, quét tay `quetManNay` và ghi kịch bản `ghi`.

**[suy luận]:** Bản roadmap cũ gọi tệp này là «≈ 3.4». Căn cứ của cách gọi đó là tệp 3.6 ghi «Bản 3.5 sửa so với 3.4», và các lỗ mà 3.5 liệt kê còn thấy trong tệp này (như `choPhepPost`, chế độ mở ghi). Bản thân tệp không tự ghi là 3.4. Không có tệp nào của bản 1 hay bản 2.

---

## M1 — Ba nhánh chạy song song (27/10 → 29/10)

Ba tệp, ba hướng khác nhau, phát triển cùng lúc.

| Nhánh | Tệp | Có trong tệp |
|---|---|---|
| **Kiểm UI 4.0** | `kiemui-v4.js` (1.411 dòng, `PHIEN_BAN = '4.0'`) | «bịt 15 lỗ chốt chặn», bỏ chế độ mở ghi. Viết thành công cụ dùng chung, lệnh gọi `kiemUI.*` [tệp] |
| **3.5 → 3.6** | `dqtv-kiem-tra-v3.6.user.js` (2.267 dòng, Tampermonkey) | 3.5 liệt kê các chỗ sửa so với 3.4: chặn `form.submit()`, `choPhepPost` chỉ áp cho POST, so đúng tên máy chủ… Chú thích tự ghi «bản 3.6 = 3.5 + các phép kiểm lấy từ» v4 [tệp] |
| **dacta 3.17 → 3.23** | `dqtv-kiem-tra-dacta.js` (2.417 dòng, `PHIEN_BAN = '3.23'`, «đóng gói 29/10/2026», 113 bảng đặc tả) | Đối chiếu đặc tả quy trình; có chú thích riêng cho từng bản 3.20 → 3.23 [tệp] |

- Tệp `dqtv-kiem-tra-dacta (5).js` giống hệt `dqtv-kiem-tra-dacta.js`: cùng mã băm `fdf3bfd9…` [tệp].
- Thứ tự «v4 có trước 3.6» dựa vào chú thích trong tệp 3.6, không có lịch sử commit [suy luận].
- Kết quả chạy của tool cũ ngày 28/10 nằm ở `~/Downloads/dqtv/test-ui-tool-28-10-2026/`. PLAN nhận xét: «phần kiểm giao diện đã đúng, nhưng thiếu đặc tả» [ghi chép].

---

## M2 — Gộp thành một trục: 3.26 (30/10)

**Tệp:** `dqtv-kiem-tra-dacta-3.26.js`, 3.057 dòng, `PHIEN_BAN = '3.26'`, «đóng gói 2026-10-30» [tệp]. Bản sao để đối chiếu nằm ở `luu-tru/ban-goc/`.

- Trong tệp có cả chú thích «Bản 3.5 sửa so với 3.4» lẫn «Bản 3.6 THÊM…». Kết hợp với phần đặc tả của nhánh dacta, có thể thấy 3.26 là chỗ gộp ba nhánh của M1 [tệp + suy luận].
- Dữ liệu đóng gói kèm: 118 bảng quy trình, 109 quy trình, 5.855 ca nhập ô, danh mục **22.623 TC do tool tự sinh** [tệp].
- **3.26 là nền của mọi bản về sau.** PLAN ghi: «Nền: `dqtv-kiem-tra-dacta-3.26.js`. Giữ nguyên tệp này, không sửa» [ghi chép].

---

## M3 — Nhánh theo ma trận TC v7 của PM: 3.30 → 3.31 (02/11 → 04/11, đã bỏ)

| Bản | Tệp | Có trong tệp hoặc ghi chép |
|---|---|---|
| 3.30 | `dqtv-kiem-tra-dacta-3.30.js` (3.086 dòng, «đóng gói 2026-11-02») | Danh mục TC v7 gồm 10.744 TC tính phủ, 24.664 TC chỉ đánh dấu và 8.716 TC chờ PM quyết, cộng lại là **44.124** [tệp] |
| 3.31 | `dqtv-kiem-tra-3.31.zip` (30 tệp, có `PLAN.md` riêng) | «làm lại theo ma trận v7 của PM». Ngày 03/11: Việc 1–5 xong, test `test_thuan.mjs` đạt 36/36, `test_dong_goi.py` đạt 8/8. **Việc 6, chạy trên giao diện thật, chưa chạy** [ghi chép trong zip] |

**Vì sao bỏ:** `PLAN.md` ngày 05/11 chỉ ghi «Không dùng: 3.23, 3.30, 3.31, 3.31.1, ITA 5.0», **không ghi lý do**. Không có tệp nào của 3.31.1 hay ITA 5.0.
**[suy luận]:** PLAN mới đặt mục đích là «làm lại trên nền 3.26, tách mã khỏi dữ liệu» và bỏ «danh mục TC tự sinh». Điều đó cho thấy hướng đi đã đổi sang tách lõi khỏi dữ liệu dự án. Dù vậy, đây vẫn chưa phải lý do được ghi chính thức.

---

## M4 — Làm lại trên nền 3.26: 3.26.1 → 3.26.6 (03/11 → 06/11)

Repo này bắt đầu từ commit `fb6b12a` ngày 03/11 [commit]. Các bước dưới đây theo `PLAN.md` [ghi chép].

| Ngày | Bản | Việc |
|---|---|---|
| 05/11 | 3.26.1 | Bước 1–2: cắt 3.26 thành 8 tệp trong `may/`, ghép lại khớp từng byte; bỏ dữ liệu tự sinh |
| 05/11 | 3.26.1 | Bước 3: chữ riêng của DQTV chuyển sang `du-an/dqtv/ho-so.json` |
| 05/11 | 3.26.1 | Bước 4: chỉ cho POST tới `/api/session` và `/api/search`, có căn cứ trong mã app; **luôn chỉ đọc** (người dùng chốt ngày 04/11); bỏ `choPhepPost` |
| 05/11 | 3.26.1 | Bước 5: quy tắc căn cứ. Kết luận ĐẠT / LỆCH / CẢNH BÁO phải có căn cứ và quan sát |
| 05/11 | 3.26.1 | Bước 6–9: nút Nạp và `bo-doc/`; chuỗi quy trình → UC → TC v7 → giao diện; kiểm ô theo giới hạn khai trong app; đối chiếu tài liệu × app (119 tài liệu) |
| 06/11 | 3.26.2 | Bước 10: lưu điểm dừng vào IndexedDB; tìm nút theo mã bước; đọc danh sách bước máy chủ trả về; xếp nguyên nhân theo mắt xích; thêm `so_truoc_sau.py` |
| 06/11 | 3.26.3 | Bước 11: axe-core 4.14.0 (WCAG 2.2 A/AA); thêm 27 TC `KHUNG-CHUNG` |
| 06/11 | 3.26.4 → 3.26.6 | Sửa sau các báo cáo **chạy thật** của tài khoản Trợ lý Tác huấn; sửa lỗi «không thấy ô» giả. Bản 3.26.6 dùng cho nghiệm thu DQTV |

**Chạy thật lần đầu có ghi lại:** 03/11 → 05/11, tài khoản Trợ lý Quân lực, số màn kiểm được giảm từ 123 xuống 42; `so_truoc_sau.py` báo đúng 81 màn bị mất [ghi chép].

---

## M5 — Đổi tên thành ITA, dùng cho nhiều dự án: 1.0 → 1.4 (07/11 → 11/11)

Theo `PLAN.md` các bước 13–17 và `CHANGELOG.md` [ghi chép]. Commit của giai đoạn này chỉ ghi «update tool», không tách theo bước.

| Ngày | Bản | Việc |
|---|---|---|
| 07/11 | 1.0 | Đổi `dqtv.*` thành `ita.*`; hồ sơ dự án nạp được từ tệp; hai kiểu app `rest-buoc` (DQTV) và `openslides` (PMS); thêm gói `du-an/pms/` |
| 10/11 | 1.1 | Lỗi 401 xử lý theo từng dịch vụ, mất phiên thật thì dừng hẳn; chưa có hồ sơ thì chỉ kiểm giao diện thuần |
| 10/11 | 1.2 | Khoá an toàn không đặt lại được; có các bộ cấu hình nhanh / chuẩn / sâu |
| 10/11 | 1.3 | Một tệp `ita.js` dùng cho mọi dự án, kèm nút «Nạp thư mục» |
| 11/11 | 1.4 | Chạy được khi app không có menu trái; thử biên ô theo DOM; ô chọn tự vẽ |

**Chạy thật:** PMS ngày 09/11 và DQTV ngày 06/11 là nguồn yêu cầu của bước 14 [ghi chép]. Còn lại: 13f (bộ đọc UC/TC chung) chưa làm [ghi chép].

---

## M6 — Rẽ riêng cho DQTV, tạm dừng (12/11)

- Bản riêng «dqtv-script (only)» có 1.5 và 1.6 (ngày 12/11), gồm lõi ITA 1.4 cộng mô-đun chụp ảnh màn lỗi (1.5 / 1.5b) [ghi chép trong CHANGELOG 1.7 và 1.8].
- Người dùng dừng cải tiến để chờ PM xem bản 1.6. Bản 1.7 riêng (đo bố cục) viết dở, chưa test [ghi chép trong bộ nhớ phiên].
- Thư mục `~/Downloads/dqtv-script (only)/` **không còn trên máy** lúc viết bản này. Nội dung chỉ còn qua ghi chép.

---

## M7 — Mở lại ITA, sửa sau lần chạy trên PMS: gói «1.6» (13/11 → 17/11)

Có commit cho từng việc, kèm test riêng [commit]:

- Ngày 16/11: trang «Rào cản khi đem ITA sang dự án mới» (`rao-can/`); chia `dist/` thành `goc/`, `chung/`, `rieng/`.
- An toàn khi bấm: không bao giờ bấm nút đặt lại / khôi phục / reset (`30e73d5`).
- Kết luận chỉ dùng bốn chữ: **Sai / Lệch chuẩn / Không thống nhất / Cần xem**; ITA không chắc thì hạ về Cần xem (`b0fcecf`, `83bae52`).
- Giả lỗi đọc dữ liệu để xem màn có báo lỗi hay không (`b7f1c52`).
- Bỏ tên DQTV và PMS khỏi mã dùng chung (`97c8506`).
- Ghi việc sau vào PLAN: cơ chế cho web có AI (`e8b99ad`, 17/11).

**Lệch:** gói tên «1.6» nhưng mã vẫn ghi `PHIEN_BAN = '1.4'` [ghi chép]. Số 1.6 cũng trùng với bản riêng DQTV ở M6.

---

## M8 — Dọn nền: 1.7 (18/11)

Commit `0743b07` [commit]. Theo quy tắc riêng đặt ra lúc đó, bản này **không thêm phép kiểm mới**.

- Số bản thống nhất: mã, gói và CHANGELOG cùng ghi 1.7. Bỏ qua 1.5 và 1.6 để không trùng với bản riêng DQTV.
- Sửa lỗi lõi:
  - app định tuyến bằng `#`: trước chỉ kiểm được mục menu đầu tiên;
  - app có luồng phản hồi (SSE): mỗi lần chờ kéo tới 10 giây;
  - lỗi `Response body is already used` thấy trên PMS.
- Trả nợ test: từ 11/21 lên **21/24**. Ba test còn lại cần mã nguồn app hoặc bản 3.26 gốc [ghi chép trong CHANGELOG].
- Thêm `docs/ma-tran-nang-luc.md`: 21 năng lực × 6 bản dựng.
- Đặt ra 5 quy tắc làm việc và 5 giai đoạn sắp tới (GĐ 8 → 12), mỗi giai đoạn có cổng đo được (roadmap ngày 18/11).

---

## M9 — Sửa lỗi sau các lần chạy thật trên PMS: 1.7.1, 1.7.2 (19/11)

| Bản | Nguồn lỗi | Việc | Nguồn |
|---|---|---|---|
| 1.7.1 | 4 báo cáo PMS chạy bằng 1.7 ngày 18/11 (Thư ký, Chủ tọa, Đại biểu, Không nhóm) | Sửa 8 lỗi báo cáo: 3 lỗi giả và 5 chỗ làm người đọc hiểu sai. Test 20/21 đạt | `P001`, [commit] `518f8fd`, `be4e1cb` |
| 1.7.2 | Báo cáo của tài khoản admin PMS ngày 19/11: chỉ kiểm được 1 màn | Mục menu dẫn ra ngoài cuộc họp thì không bấm; lỡ rời trang thì quay về trang bắt đầu | `P002`, CHANGELOG |

**Lệch:** `P002` vẫn ghi «Đang làm», trong khi CHANGELOG ghi 1.7.2 đã xong.
**[suy luận]:** 1.7.1 và 1.7.2 có tự gắn nhãn «GĐ 9», nhưng đây là sửa lỗi sau khi chạy. Chưa có số đo lỗi giả hay bỏ sót mà cổng GĐ 9 đòi.

Cùng ngày có tệp `~/Downloads/ita-flutter-soi-0.1.zip` (19/11), gồm `HUONG-DAN.md` và `ita-flutter-soi.js`. Đây là thử nghiệm dò app Flutter. Repo không có ghi chép nào về tệp này.

---

## M10 — Chụp ảnh màn lỗi (1.8) và tool AI riêng cho DQTV (20/11 → 23/11)

**1.8, ngày 20/11** [ghi chép trong `P003` và CHANGELOG]
- Chép nguyên văn mô-đun chụp ảnh từ bản riêng DQTV vào `may/45-chup-anh.js`. Ảnh có khung đánh dấu chỗ lỗi và không lộ bảng của công cụ.
- **Lệch:** `P003` ghi «chưa commit». Thực tế mã vào repo ở commit `35f23cf` ngày 23/11, nhưng commit này mang tên «add tool check AI for only dqtv» [commit].

**Tool AI riêng, ngày 20/11 → 03/12** [ghi chép trong `tool-ai-dqtv/PLAN.md`]
- Đây là script riêng, dán Console, dùng để thử khung «Hỏi đáp» AI của DQTV theo tài liệu BA. Bộ câu hỏi lấy từ `BG2.9_GD1_bo-cau-hoi.json` (226 câu, script dùng 9 câu).
- Đi qua các bản 0.2 (20/11), 0.6, rồi 0.7 → 0.7.3 (commit `a7cf3e9`, `d2ca265`).
- Trạng thái theo PLAN: bước 1 (phần thuần) chạy được. Bước 2–4 (chạy thật trên trang, chỉnh cách dò khung, chụp ảnh) **ghi «chưa chạy»**. Bước 5–6 để sau.
- Roadmap 18/11 và CHANGELOG **không nhắc tới tool này**.

---

## M11 — Quãng việc lẻ (25/11 → 27/11)

| Ngày | Việc | Nguồn | Ghi chép |
|---|---|---|---|
| 25/11 | `dist/rieng/ita-pms.js` lên **1.8.1**: thêm **cổng ghi thật** cho PMS lab. Ghi chỉ bật khi đủ bốn điều: hồ sơ khai khối `ghi` (tên miền và tài khoản), đúng tên miền và đúng tài khoản đang đăng nhập, người chạy tích ô «✍ Ghi thật» rồi bấm thật nút Chạy, và bấm OK ở hộp hỏi lại. Hồ sơ đóng gói khai `pms.lab.linksafe.vn` và 6 tài khoản «ITA …» | [tệp] [commit] `138cabb` | Trước đây CHANGELOG không ghi bản này (nay đã bổ sung). Cổng **chỉ có trong tệp đóng gói này**: lõi `may/` và `du-an/pms/ho-so.json` không có. Khối `ghi` ở đây khác định dạng với khối `ghi_that` của 1.9 |
| 26/11 | P004: kiểm form sửa / lưu theo nhận định của PM, chỉ áp cho DQTV (cờ `kiem_luu`) | [commit] `12a9980`: sửa `may/30-loi-kiem.js` (+255 dòng), thêm `test_luu_m0` → `m6` | **Lệch:** plan ghi «Chờ duyệt, chưa sửa mã» nhưng mã đã sửa. CHANGELOG không có mục riêng; mục 1.9 chỉ nhắc «giá trị Lưu thử của P004» |
| 27/11 | Bản nháp `luu-tru/ban-nhap/ita-chung-nhap.js`, `ita-dqtv-nhap.js`; `docs/hoc-hoi-tu-bao-cao-cong-cu-khac.md` | [commit] `02c7827` | Không có ghi chép riêng |

---

## M12 — Phát triển lại: 1.9 và 1.10 (03/12)

Ngày 03/12 có 17 commit. Phần 1.9 và 1.10 đều có tên commit ghi rõ nội dung; 4 commit còn lại chỉ ghi «update» hoặc là commit lưu trữ [commit].

**1.9 — «Ghi thật theo vai»** (`P005`, commit `8883e26`, `fdb39ba`, `b147d28`)
- **Lý do:** Bên B cho phép ghi trên bản thử `dqtv.linksafe.vn` và tự làm mới dữ liệu (03/12) [ghi chép].
- Đây là lần đầu **lõi `may/`** cho gửi lệnh ghi thật. Lần đầu tiên nói chung là bản `ita-pms.js` 1.8.1 ngày 25/11 (xem M11), nhưng bản đó làm riêng trong tệp đóng gói. Ở 1.9, lệnh chỉ đi khi đủ bốn điều kiện:
  1. đã xác nhận ở lần chạy này;
  2. công cụ đang trong cú bấm của một bước;
  3. tên máy nằm trong `ghi_that.ten_mien`;
  4. đường dẫn lệnh mang đúng mã của bước đó.
- Mỗi lần chạy có hai lượt:
  - **lượt ngang:** mở mọi màn và đo thời gian, màn mở lâu hơn 3 giây ghi «Cần xem»;
  - **lượt dọc:** bấm thật 1–5 bước mỗi quy trình, đọc lại chặng rồi so với tài liệu qt-NN.
- Test `kiem/test_ghi_that.py` gồm 11 ca. Có cố ý làm hỏng mã, và bài thử đều báo lỗi.
- Bản nháp DQTV dựng lại từ `may/`, bỏ bản vá ITA-MR.

**1.10 — Tự học hồ sơ dự án** (commit `1f3fe0d` → `e02ae58`)
- **Lý do:** người dùng chọn «tính năng mới: tự học» (03/12). Trên app lạ chưa có hồ sơ thì mọi phép kiểm đều thiếu căn cứ [ghi chép].
- Trong lúc chạy, ITA nghe phản hồi của app rồi soạn **bản nháp** `ho-so.json`. Mỗi mục có kèm căn cứ.
- **Bản nháp không bao giờ được tự áp dụng**, cũng không mở cửa ghi. Không lưu tên, thư hay mã phiên.
- Hai vòng chấm độc lập rồi sửa theo kết quả chấm. Có test `test_hoc_ho_so.py` và `test_hoc_tinh_chat.mjs` (9 nhóm tính chất).
- Có nút «⤓ Hồ sơ tự học» trên bảng điều khiển.

**Đi ngược quy tắc đã đặt:** CHANGELOG 1.10 tự ghi «Vượt quy tắc 4 của roadmap theo lựa chọn của người dùng». Nghĩa là thêm tính năng mới khi cổng GĐ 9 chưa qua.

**Trạng thái tệp lúc viết bản này** [tệp]:

| Tệp | Bản |
|---|---|
| `may/20-cau-hinh.js`, `dist/chung/ita.js` | 1.10 |
| `dist/rieng/ita-dqtv.js`, `luu-tru/ban-nhap/ita-dqtv-nhap.js`, `luu-tru/ban-nhap/ita-chung-nhap.js` | 1.9 |
| `dist/rieng/ita-pms.js` | 1.8.1 |

---

## Các lần chạy thật có ghi lại

| Ngày | App | Tài khoản / bản | Dẫn tới | Nguồn |
|---|---|---|---|---|
| 28/10 | DQTV | tool cũ | PLAN: «kiểm giao diện đúng, thiếu đặc tả» | [ghi chép] |
| 03–05/11 | DQTV | Trợ lý Quân lực | `so_truoc_sau.py`, phát hiện 81 màn bị mất | [ghi chép] |
| 06/11 | DQTV | Trợ lý Tác huấn, bản 3.26.2 → 3.26.4 | 3.26.4 → 3.26.6 | [ghi chép] |
| 09/11 | PMS | không ghi | Bước 14 (1.1) | [ghi chép] |
| 18/11 | PMS | 4 vai, bản 1.7 | 1.7.1 | [ghi chép] |
| 19/11 | PMS | admin, bản 1.7.1 | 1.7.2 | [ghi chép] |
| sau 03/12 | DQTV | bản 1.9 ghi thật | chưa có báo cáo trong repo | chưa có căn cứ |

---

## Đối chiếu với kế hoạch ngày 18/11

| Kế hoạch 18/11 | Thực tế đến 04/12 |
|---|---|
| GĐ 8: dọn nền | Xong phần lớn ở 1.7. Phần chưa xong: ghi lý do bỏ các nhánh, 4 cột còn thiếu của ma trận năng lực |
| GĐ 9: kiểm chứng trên app thật, đếm lỗi giả và bỏ sót | Có chạy thật trên PMS và sửa theo kết quả. **Chưa có số đếm lỗi giả hay bỏ sót.** Cổng chưa qua |
| GĐ 10: an toàn trên app lạ → 2.0 | Chưa làm. 1.9 đi theo hướng khác: mở ghi có kiểm soát, chỉ trên bản thử DQTV |
| GĐ 11: một tool cho mọi dự án → 3.0 | 1.10 (tự học hồ sơ) đi đúng hướng này, nhưng làm trước khi qua cổng GĐ 9 và GĐ 10 |
| GĐ 12: web có AI, ca cần ghi, mobile | Đã có: tool AI riêng, ghi thật (1.9), thử Flutter (19/11). Cả ba đều làm sớm hơn kế hoạch |
| Quy tắc 1: chỉ một trục phát triển | Không giữ được: ngoài trục chính còn có bản riêng PMS (1.8.1), bản nháp DQTV và tool AI tách riêng |
| Quy tắc 4: chưa qua cổng thì không thêm tính năng | Bị vượt từ 1.8 trở đi, có ghi lại ở 1.10 |

### Năm quy tắc đặt ngày 18/11 (chép nguyên văn từ bản cũ, vì CHANGELOG dẫn tới)

1. **Một trục phát triển:** chỉ nhánh `dev`; nhánh tính năng ngắn, gộp xong thì xoá. Không mở bản song song như v4, 3.6 và dacta đã từng chạy cùng lúc.
2. **Ma trận năng lực:** mỗi dòng một năng lực, mỗi cột một bản. Soát lại mỗi lần gộp hoặc nâng bản.
3. **Số bản theo SemVer:** số chính chỉ tăng khi qua cổng (2.0 = an toàn trên app lạ, 3.0 = dùng cho mọi dự án); số phụ cho từng bước; một CHANGELOG duy nhất.
4. **Qua cổng mới sang giai đoạn sau:** không thêm tính năng mới khi giai đoạn trước chưa chạy thật.
5. **Ghi lý do cho mọi quyết định lớn:** chọn nền nào, bỏ bản nào, vì sao.

---

## Học từ cách các sản phẩm số khác làm

Chỉ dẫn những nguồn đã đọc được ngày 04/12/2026. Sổ tay phát triển của GitLab không mở được (trang đòi đăng nhập), nên không dẫn.

| Cách làm | Nguồn | ITA đang có | ITA còn thiếu |
|---|---|---|---|
| **Giai đoạn phát hành có tiêu chí vào / ra** (pre-alpha, alpha, beta, RC, ổn định) | [Software release life cycle](https://en.wikipedia.org/wiki/Software_release_life_cycle) | Roadmap 18/11 có nói «alpha» | Không có tiêu chí ra khỏi alpha → bổ sung bằng **sổ tay giai đoạn** ngay bên dưới |
| **Changelog cho người đọc**: mỗi bản một mục, bản mới nhất ở trên, có ngày, nói rõ có theo SemVer không; gom theo nhóm Thêm / Đổi / Sắp bỏ / Bỏ / Sửa / Bảo mật (Added, Changed, Deprecated, Removed, Fixed, Security); mục «Chưa phát hành» (Unreleased) ở đầu; không dán nguyên git log | [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) | `CHANGELOG.md` ở gốc repo: bản mới ở trên, có ngày, có nói quy tắc số bản, viết cho người đọc | Không chia theo nhóm Thêm / Sửa / Bỏ / Bảo mật. Không có mục «Chưa phát hành». Thiếu bản PMS 1.8.1 (nay đã bổ sung). Tool AI không có changelog. Commit chỉ ghi «update» thì không suy ra được bản |
| **Số bản theo nghĩa** (lớn.nhỏ.vá) | [SemVer 2.0.0](https://semver.org/) | Dùng X.Y.Z | 1.x trong khi API còn đổi (xem phần trên) |
| **Sổ quyết định**: mỗi quyết định quan trọng một bản ghi gồm tiêu đề, trạng thái, bối cảnh, quyết định, hệ quả (ADR) | [adr.github.io](https://adr.github.io/) | Quyết định nằm rải rác trong PLAN và plan P00x, ví dụ «người dùng chốt 04/11», «người dùng chốt bỏ Task dọn» | **Không có sổ quyết định.** Chính vì vậy lý do bỏ 3.23, 3.30, 3.31, ITA 5.0 bị mất |

### Sổ tay giai đoạn cho ITA (đề xuất, chưa chốt)

Khung lấy theo định nghĩa ở nguồn trên; điều kiện cụ thể viết theo việc thật của ITA. **Các con số (bao nhiêu app, bao nhiêu người) do người dùng chốt**, tài liệu này không tự đặt.

| Giai đoạn | Làm gì trong giai đoạn | Ra khỏi giai đoạn khi |
|---|---|---|
| **Alpha** (bây giờ) | Thêm tính năng, tự test, tự chạy trên DQTV và PMS | 1. Chốt danh sách tính năng của bản ổn định, sau đó **đóng băng tính năng**. 2. Thống nhất định dạng hồ sơ (`ghi` / `ghi_that`). 3. Mọi tệp `dist/` dựng lại được từ `may/`. 4. Có số đo lỗi giả và lỗi bỏ sót trên ít nhất một app (cổng GĐ 9) |
| **Beta đóng** | Chỉ sửa lỗi, không thêm tính năng. Mời vài designer / BA ngoài người làm tool tự chạy trên app của họ, chỉ đọc | 1. Người thử tự dựng được hồ sơ chỉ bằng hướng dẫn. 2. Không còn lỗi chặn. Lỗi chặn với ITA gồm: lệnh ghi lọt khi cổng ghi chưa mở; mất kết quả; báo cáo kết luận «Sai» nhầm |
| **Release candidate** | Không thêm mã mới, chỉ vá | Bộ test đủ đạt; chạy lại trên các app của beta mà không có lỗi chặn mới |
| **Ổn định → 2.0** | Phát hành | Ghi vào CHANGELOG cùng các lỗi còn lại được chấp nhận |

Giai đoạn nào cũng phải giữ:
- CHANGELOG có mục «Chưa phát hành»: mỗi lần commit có thay đổi người dùng thấy được thì ghi một dòng.
- Mỗi quyết định lớn (chọn nền, bỏ bản, mở ghi) có một bản ghi trong sổ quyết định.

---

## Mốc tiếp theo — đề xuất, chưa chốt

Mỗi mốc dưới đây lấy từ một việc đang còn mở ở trên, không thêm hướng mới.

| Mốc | Việc | Vì sao (việc còn mở) | Xong khi |
|---|---|---|---|
| **M13 — Khớp sổ sách** | CHANGELOG chia theo nhóm Thêm / Đổi / Sửa / Bỏ / Bảo mật và thêm mục «Chưa phát hành»; bổ sung P004 và tool AI; lập sổ quyết định; sửa trạng thái P002, P003, P004; ghi lý do bỏ 3.23, 3.30, 3.31, ITA 5.0 (người quyết định ghi, không nhớ thì ghi «không rõ») | M9, M10, M11 có 5 chỗ lệch giữa ghi chép và mã | Mọi tệp `dist/` có bản nằm trong CHANGELOG; mọi plan ghi đúng trạng thái |
| **M14 — Chạy thật 1.9 / 1.10** | Chạy 1.9 với từng vai trên `dqtv.linksafe.vn`; chạy 1.10 trên một app chưa có hồ sơ rồi so bản nháp với hồ sơ viết tay | 1.9 và 1.10 mới chỉ đạt test trên app giả | Có báo cáo thật trong repo; với 1.10, số mục khớp / khác so với hồ sơ thật |
| **M15 — Cổng GĐ 9: đếm lỗi giả và bỏ sót** | Lấy một bộ báo cáo thật, chấm tay từng dòng xem đúng hay sai | Cổng này đặt từ 18/11, chưa có số nào | Có tỉ lệ lỗi giả và số lỗi bỏ sót cho ít nhất một app |
| **M16 — Gom về một trục** | Quyết định `ita-pms.js` 1.8.1, bản nháp DQTV và tool AI: gộp vào `may/` hay giữ riêng có ghi lý do | Quy tắc 1 không giữ được | Mỗi tệp `dist/` dựng lại được từ `may/` bằng `dong_goi.py`, hoặc có dòng ghi lý do giữ riêng |
| **M17 — Tool AI: chạy thật** | Làm bước 2–4 trong PLAN của tool AI | PLAN ghi «chưa chạy» | Có báo cáo `ai-thu-*.html` với 9 dòng kết quả |

Thứ tự đề xuất: M13 trước, vì nhanh và không đụng mã. Sau đó M14 và M15, vì từ 1.8 đến giờ tính năng mới được thêm liên tục mà chưa đo xem tool đúng đến đâu.
