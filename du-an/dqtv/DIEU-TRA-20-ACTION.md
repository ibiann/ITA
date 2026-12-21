# Điều tra 20 action chưa nối nút ở QT-1

Nguồn: app commit `b4e44326098ad183ed14da553ca871ad01d5e9be`, đối chiếu ngày 21/12/2026. [Dữ liệu trích đầy đủ](dieu-tra-20-action.json) giữ từng khai báo workflow, dòng nguồn và các vị trí tham chiếu trong mã. Đây là điều tra tĩnh; không khẳng định web đang chạy cùng bản hoặc mọi điều kiện đã được kiểm trên runtime.

Điều kiện trong YAML là một phần của quyết định. Máy chủ còn xét vai theo cấp, phạm vi, dữ kiện, các bảng quyết định và tầng dịch vụ. `to: null` được giữ nguyên trong dữ liệu nguồn; không tự suy mọi hiệu ứng là không thay đổi gì. Không bấm trực tiếp các action hệ thống chỉ vì chúng có tên trong workflow.

## Văn bản đến

1. **`deliverIncomingFromSystem`** — hệ tạo văn bản đến `AWAITING_RECEIPT` khi phát hành văn bản đi đến đơn vị trong hệ. Workflow khai `senderName`, `summary`, `documentType`; hạn tiếp nhận một ngày làm việc. `read/outgoing-document.ts:780–797` gọi `deliverToUnits` cùng giao dịch phát hành; không phải nút tiếp nhận. Nguồn: `workflow/incoming-document.yaml:111`.
2. **`flagIncomingReceiptOverdue`** — tác vụ nền đánh dấu quá hạn. Luồng quét chọn văn bản `AWAITING_RECEIPT`, có hạn trước ngày xét và chưa có `overdueAt`; ghi mốc quá hạn. Nguồn: `workflow/incoming-document.yaml:267`, `read/incoming-document.ts:365–390`.
3. **`viewSecretContent`** — cửa xem văn bản đến mật của văn thư; workflow đòi `RECEIVED` hoặc `DISTRIBUTED`, vai `operator`, người thuộc đơn vị chủ. Giao diện dùng nút chung “Xem nội dung văn bản mật”; máy chủ chọn action theo quyền và ghi lượt xem trước khi trả nội dung. Nguồn: `workflow/incoming-document.yaml:315`, `server/routes.ts:45–67`, `ui/pages/IncomingDocument.tsx:233–235`.
4. **`viewSecretContentAsSigner`** — cùng nút xem, cửa của chỉ huy/`approver`, cùng hai trạng thái và điều kiện đơn vị chủ. Cổng chọn action ưu tiên cửa chỉ huy trước cửa văn thư. Nguồn: `workflow/incoming-document.yaml:328`, `server/routes.ts:53–67`.
5. **`viewSecretContentAsReader`** — cùng nút xem, dành cho người được nêu tên. Cổng kiểm `session.actor` trong danh sách người đọc và trạng thái `RECEIVED`/`DISTRIBUTED`; dịch vụ còn chấm bước xem. Nguồn: `workflow/incoming-document.yaml:341`, `server/routes.ts:53–67`, `read/incoming-document.ts:327–336`.

## Việc và chỉ tiêu

6. **`openObligationTasking`** — mở việc theo luật, vào `ASSIGNED`; không phải cửa nhận nhiệm vụ từ văn bản đến đã phân phối. Vai tĩnh `operator`; dịch vụ kiểm cấp làm việc, loại văn kiện hợp lệ, việc luật giao thuộc danh mục cấp, và căn cứ. Không được vừa chọn văn bản sổ đến vừa tải văn bản; không có văn bản chỉ được đi nhánh chu kỳ luật định. Nguồn: `workflow/mission-tasking.yaml:155`, `read/mission-tasking.ts:497–577`; cửa mở tại màn kế hoạch cần truy cụ thể trước khi gán selector.
7. **`copyTaskingTargetFromAssignment`** — hệ chép chỉ tiêu từ bản giao khi cấp nhận nhận việc. Workflow nhận `RECEIVED`/`ASSIGNED`; dịch vụ từ chối phiên không phải `auto`, không có nút người dùng trực tiếp. Nguồn: `workflow/mission-tasking.yaml:382`, `read/mission-tasking.ts:1242–1258`.
8. **`placeTaskingOnFoundation`** — xếp việc vào việc luật giao hoặc ghi lý do không xếp được. Workflow nhận `RECEIVED`/`ASSIGNED`/`BROKEN_DOWN`, vai `operator`, cùng đơn vị chủ, có thể lặp. Phải chọn một trong hai hướng; lý do ngoài danh mục cần diễn giải; mã việc được chọn phải thuộc danh mục cấp phiên. Nút đầu trang chỉ cuộn tới khối xếp việc; không phải nút gửi. Nguồn: `workflow/mission-tasking.yaml:417`, `ui/tasking-actions.tsx:154–171,208`, `read/mission-tasking.ts:1573–1585`, `functions/mission-tasking.ts:830–858`.
9. **`editTaskingTarget`** — sửa một chỉ tiêu của việc `ASSIGNED`; `operator` thuộc đơn vị chủ, cần `taskingId`, `targetId`. Dịch vụ preflight, lấy số đã chia và số bản giao đã ký để tầng ghi xét thêm; không mặc định sửa số nào cũng hợp lệ. Nguồn: `workflow/mission-tasking.yaml:479`, `read/mission-tasking.ts:1386–1415`, `functions/mission-tasking.ts:1019`.
10. **`withdrawTaskingTarget`** — gỡ chỉ tiêu của việc `ASSIGNED`; cùng vai/đơn vị, cần mã chỉ tiêu và lý do. Cổng ghi chặn khi còn dòng con chưa gỡ hoặc đã ký giao xuống; ghi dấu và lý do gỡ. Nguồn: `workflow/mission-tasking.yaml:557`, `read/mission-tasking.ts:1470–1502`, `functions/mission-tasking.ts:1048–1079`.
11. **`withdrawTaskingTask`** — gỡ việc phải làm; cùng điều kiện, nhưng dùng `taskId`. Cổng dùng chung với mục 10: cần lý do, không còn con chưa gỡ, không có bản giao đã ký. Nguồn: `workflow/mission-tasking.yaml:580`, `read/mission-tasking.ts:1470–1502`, `functions/mission-tasking.ts:1048–1080`.
12. **`editTaskingTask`** — sửa việc phải làm của việc `ASSIGNED`; cùng vai/đơn vị, cần `taskingId`, `taskId`. Dịch vụ phân biệt rõ loại đầu việc, preflight và lấy số bản giao đã ký; tầng ghi còn kiểm nội dung. Nguồn: `workflow/mission-tasking.yaml:603`, `read/mission-tasking.ts:1386–1415`, `functions/mission-tasking.ts:1026`.
13. **`splitTargetByPeriod`** — bổ chỉ tiêu theo kỳ trong việc `ASSIGNED`, `operator` thuộc đơn vị chủ. Chỉ tiêu cha phải thuộc việc; thước tỷ lệ không bổ, kỳ cha phải bổ nhỏ được, chưa chia cho nơi; kỳ con phải hợp lệ, không trùng, số lớn hơn 0. Cổng còn xét thời gian cha. Nguồn: `workflow/mission-tasking.yaml:671`, `read/mission-tasking.ts:1304–1353`, `functions/mission-tasking.ts:1101–1160`; nút liên quan nằm trong `core/platform/ui/blocks/work-items.tsx`.
14. **`closeTaskingOnRevocation`** — hệ đóng việc do cấp trên thu hồi; từ `RECEIVED`/`ASSIGNED`/`BROKEN_DOWN` sang `REVOKED`. Luồng tự động chỉ đóng khi có dấu nguồn bị thu hồi và không còn bản giao xuống đang mở; sau đó lưu trữ hồ sơ. Nguồn: `workflow/mission-tasking.yaml:871`, `read/mission-tasking.ts:941–980`.

## Văn bản đi

15. **`viewOutgoingSecretContent`** — người tạo tờ trình xem nội dung mật; workflow cho `DRAFT`, `PENDING_SIGNATURE`, `SIGNED`, `ISSUED`, vai `drafter` thuộc đơn vị chủ. Máy chủ kiểm chính người tạo qua `asOwnDrafter`; giao diện dùng nút xem mật chung. Nguồn: `workflow/outgoing-document.yaml:467`, `read/outgoing-document.ts:910–925`, `ui/pages/OutgoingDocument.tsx:401–404`.
16. **`viewOutgoingSecretContentAsSigner`** — người ký xem nội dung mật ở `PENDING_SIGNATURE`/`SIGNED`/`ISSUED`; vai ký lấy theo `signerRole` trên hồ sơ và thuộc đơn vị chủ; dịch vụ gọi `signerGate`. Cùng nút xem mật. Nguồn: `workflow/outgoing-document.yaml:480`, `read/outgoing-document.ts:910–928`.
17. **`viewSecretContentAsClerk`** — văn thư xem nội dung mật ở ba chặng như mục 16; vai `clerk`, thuộc đơn vị chủ, dịch vụ gọi `roleFirst`. Cùng nút xem mật. Nguồn: `workflow/outgoing-document.yaml:494`, `read/outgoing-document.ts:910–932`.
18. **`openDelegationSubmission`** — tạo văn bản giao việc để trình ký, vào `PENDING_SIGNATURE`. Cửa dịch vụ được gọi trong luồng trình lô, suy vai soạn và nối việc từ bản giao; từ chối văn bản tuyệt mật và trường hợp văn bản mật kèm tệp. Quyền người trình được chấm ở bước của lô; đây không phải nút văn bản đi độc lập. Nguồn: `workflow/outgoing-document.yaml:532`, `server/routes.ts:562`, `read/outgoing-document.ts:1083–1115`.
19. **`flagOutgoingDocumentOverdue`** — tác vụ nền ghi quá hạn phát hành văn bản `SIGNED` khi có hạn và chưa ghi `overdueAt`; thời điểm quá hạn được kiểm bởi bộ xử lý. Không phải nút văn thư. Nguồn: `workflow/outgoing-document.yaml:658`, `read/outgoing-document.ts:289–296,935–973`.
20. **`flagUrgentAwaitingIssue`** — hệ báo văn thư khi văn bản khẩn đã ký chờ phát hành: `SIGNED`, mức khẩn thuộc danh sách khai báo, chưa có `urgentFlaggedAt`. Gọi ngay sau ký và có vòng nền hỗ trợ, không ai bấm. Nguồn: `workflow/outgoing-document.yaml:695`, `read/outgoing-document.ts:973–1008`.

## Đường giao diện và dịch vụ đã truy thêm

- Mở việc theo luật: `/dqtv/ke-hoach`, nút “Mở việc theo luật” chỉ hiện khi có danh mục nghĩa vụ và có thể bị khoá theo `canOpenObligation`; gửi `POST /api/mission-taskings/from-obligation`. Cổng ghi còn kiểm vai cầm việc cùng cấp, loại việc và căn cứ. Nguồn: `assignment/ui/pages/PlanOfWork.tsx:350–364,3141`, `functions/mission-tasking.ts:249–285`.
- Xếp việc: màn hồ sơ nhiệm vụ mở khối `PlaceOnFoundation`; gửi `POST /api/mission-taskings/:id/place-on-foundation`. Hai nút gửi là “Xếp vào việc này” hoặc “Báo lên chỉ huy”; nút đầu trang chỉ cuộn đến khối. Giao diện khoá khi chưa chọn hoặc nhánh không xếp được thiếu lý do; máy chủ kiểm lại. Nguồn: `core/platform/ui/blocks/place-on-foundation.tsx:70–77,171–177`.
- Sửa và gỡ chỉ tiêu/việc: `/dqtv/ke-hoach/chi-tieu/:id` dùng lại `HopDauViec` từ `PlanOfWork.tsx`. Gửi lần lượt `POST /api/mission-taskings/:id/edit-item` hoặc `withdraw-item`; thân yêu cầu chỉ rõ `action` và `targetId`/`taskId`. Gỡ cần lý do. Sửa bị chặn khi đầu việc đã ký giao xuống, số phải hợp lệ và ngày/kỳ phải đúng dạng. Nguồn: `PlanTargetOne.tsx:25–28`, `PlanOfWork.tsx:1803–1813,3397–3411`, `functions/mission-tasking.ts:949–990,1051–1080`.
- Bổ kỳ: màn nhiệm vụ dùng `work-items.tsx`, mở hộp “Bổ chỉ tiêu vào kỳ”; nút “Bổ vào kỳ” gửi `POST /api/mission-taskings/:id/split-by-period` kèm `parentTargetId` và `periods`. Nguồn: `work-items.tsx:823–843`, `MissionTasking.tsx:408–412`.
- Sáu action xem mật dùng `GET` chi tiết với `?xem=1`, không coi việc xem là đọc thuần: máy chủ thực hiện action ghi sự kiện xem. Cổng chọn theo người ký, văn thư, rồi người tạo/người được nêu tên tuỳ văn bản. Nguồn: `IncomingDocument.tsx:49–50,233–235`, `OutgoingDocument.tsx:159–161,401–404`, `server/routes.ts:45–67`, `read/outgoing-document.ts:910–932`.
- Bảy action còn lại được phân loại hệ thống hoặc thực hiện gián tiếp trong `ma-tran-action-man-qt1.csv`: giao đến, hai mốc quá hạn, báo khẩn, chép chỉ tiêu, đóng khi thu hồi và mở tờ trình của lô. Chúng không có nút action độc lập theo đường mã đã truy; kiểm bằng quan sát hệ quả của luồng kích hoạt, không coi là nút thiếu.

## Giới hạn đối chiếu

Đã đối chiếu đủ 20 action với đường mã có thể xác định, gồm cả bảy action hệ thống/gián tiếp. Không khẳng định liệt kê hết mọi điều kiện trong các thư viện và bảng quyết định được gọi gián tiếp. Selector thực tế, cấu hình tài khoản và hành vi trên web chưa được kiểm. Tên trạng thái, vai và tham số YAML không đủ để suy tài khoản được phép thao tác. Dữ liệu này chưa được ITA dùng để chạy tự động.

## Kiểm tiếp điều kiện và ca biên

Các điều dưới đây đã đối chiếu thêm trong mã và bài thử nguồn; việc bài thử có nội dung này **không có nghĩa là đã chạy đạt trong lần đối chiếu**.

- **Xếp việc:** `rules.ts:58–67` đòi đúng một lựa chọn: một dòng việc hoặc lý do không xếp được. Hai mã lý do được phép là `ngoai_nhiem_vu` và `thieu_dong`; cả hai đều cần lời giải thích không trống. Chọn cả hai, không chọn gì hoặc mã lý do lạ đều bị từ chối. `place-button.test.tsx` còn kiểm nút đầu trang theo `nextActions.allowed` và trạng thái đã phân loại.
- **Mở việc theo luật:** `functions/mission-tasking.ts:249–285` còn kiểm tên việc, loại văn kiện, loại việc, vai cầm việc hợp lệ và cùng cấp. `read/mission-tasking.ts:497–577` kiểm ngày nhận là ngày thật, không nhận đồng thời văn bản sổ và tệp tải lên; ngoại lệ không kèm văn bản chỉ áp dụng cho dòng có chu kỳ luật định.
- **Sửa đầu việc:** `functions/mission-tasking.ts:949–990` chặn khi đã có bản giao xuống đã ký. Số được giao phải là số nguyên an toàn, lớn hơn 0 và không quá 100.000.000; ngày và kỳ có kiểm định dạng và khoảng. Không lấy 100.000.000 làm giới hạn của mọi ô khác.
- **Gỡ đầu việc:** `functions/mission-tasking.ts:1051–1080` kiểm lý do, con chưa gỡ và số bản giao đã ký; gỡ để lại dấu thay vì xoá bản ghi. `read/mission-tasking.ts:1470–1502` là nơi đếm dữ liệu liên quan trước khi gọi action.
- **Bổ kỳ:** `functions/mission-tasking.ts:1101–1160` chặn thước tỷ lệ, kỳ cha rỗng hoặc không thể chia nhỏ, đã chia cho nơi, kỳ con ngoài kỳ cha, ngoài thời gian cha, số không dương và kỳ trùng. Dịch vụ xác nhận chỉ tiêu cha thuộc đúng nhiệm vụ (`read/mission-tasking.ts:1304–1353`).
- **Giao văn bản trong hệ:** `functions/incoming-document.ts:121–145` còn kiểm nơi gửi, trích yếu, loại văn bản và hạn thu hồi nếu có; chủ hồ sơ là đơn vị nhận. Không có số đến cho tới khi văn thư tiếp nhận.
- **Mốc quá hạn:** `functions/incoming-document.ts:265–274` chỉ ghi mốc khi ngày xét sau hạn; bài thử `ledger-28-10.test.ts:80–110` mô tả cả đúng ngày hạn, chạy lại, sai vai và tiếp nhận sau quá hạn. Quá hạn không tự ngăn tiếp nhận hay trả lại. Quá hạn văn bản đi có ngoại lệ mẫu KC đã vào sổ chờ lệnh tại `read/outgoing-document.ts:935–970`.
- **Xem văn bản mật:** `ledger-28-10.test.ts:112–149` mô tả kiểm sai vai, chưa được nêu tên, cùng vai nhưng khác người và nhật ký sự kiện. `server/routes.ts:53–67` chọn bước xem theo chính phiên và hồ sơ; không dùng tên gửi trong yêu cầu làm bằng chứng người xem.

Ngày 21/12 đã thử gọi trực tiếp hàm `placementVerdict` từ `/tmp`, không ghi vào app. Node dừng ở lỗi `ERR_MODULE_NOT_FOUND: Cannot find package '@dqtv/core-runtime'`, trước khi chạy được sáu phép kiểm. Chưa cài gói và chưa tính các phép kiểm là đạt. Chưa chạy bài thử dùng cơ sở dữ liệu hay ghi trên web.

Sau đó chạy thay thế bằng `python3 kiem/test_dqtv_ham_doc_lap.py`: chép nguyên văn từng hàm thuần cùng hằng liên quan vào thư mục tạm, dùng `asText` gốc, rồi chạy Node. Kết quả: `placementVerdict` 12/12, `qtyError` 8/8, `recallDueDateProblem` 8/8, `dateWindowError` 5/5. Công cụ in SHA-256 của từng tệp nguồn để đối chiếu. Đây chỉ kiểm các hàm trích riêng, không kiểm việc nạp module nguyên vẹn, kernel, quyền, giao dịch, giao diện hoặc web; không thay kết quả kiểm toàn hệ thống. Không sửa hai kho nguồn.

## Một lượt kiểm bằng bản sao cách ly

Ngày 21/12 tạo bản sao tại `/tmp/ita-dqtv-sandbox-check`, chép mã và gói cục bộ; ánh xạ các gói cũ `@dqa-ai-solutions/*` sang tên `@dqtv/*` trong bản sao. Core 0.2.0, ontology 0.2.0, app 0.3.0 cùng số bản ghi trong lockfile; UI thay bằng 0.2.1 trong khi lockfile yêu cầu 0.2.4. Cùng số bản không chứng minh hai gói giống nhau. Không cài hay thay đổi gói trong app gốc.

- `edit-locked-after-sign.test.ts`: 34/34 kiểm tra đạt trong bản sao.
- `place-button.test.tsx`: 6/6 kiểm tra đạt trong bản sao, dùng UI thay thế.
- `tasking.golden.test.ts`: 500/507 trường hợp khớp dữ liệu đối chiếu; bảy trường hợp không khớp gồm ba của `read/incoming-document` và bốn của `routes`. Bộ thử dùng pool và kernel giả; không phải kiểm app đang chạy. Nhật ký đầy đủ lưu tại `/tmp/ita-dqtv-golden-result.log`.
- Bộ golden hiệu ứng có tên 11/20 action đang điều tra. Chín action còn lại không có tên trong tệp ca hiệu ứng đó; không suy chúng đã được kiểm bởi các ca đạt. Các bài thử khác có thể bao phủ một phần, nhưng chưa chạy xác nhận toàn bộ 20 action.

Không quy bảy sai khác cho app hoặc runtime thay thế khi chưa đối chiếu bằng đúng gói. Không chạy bài thử cần cơ sở dữ liệu và không ghi lên web. Vì vậy đây chưa phải kết quả kiểm tích hợp hay kiểm đủ trên ứng dụng thật.

### Bổ sung chín action

- `copy-target-from-assignment.test.ts`: 12/12 kiểm tra đạt trong bản sao cách ly, gồm chép dữ liệu, dùng chung cổng thêm chỉ tiêu, thước không hợp lệ và người thường gọi bước hệ bị từ chối.
- `kiem/test_dqtv_chin_action.mjs`: chạy hiệu ứng và cổng của tám action còn lại trên IO giả: ba cửa xem mật văn bản đến, ba cửa xem mật văn bản đi, đánh dấu quá hạn tiếp nhận và thông báo văn bản khẩn. Đối chiếu sự kiện, danh sách người xem, ngày hạn và dữ liệu ghi. Bài kiểm cần bản sao `/tmp/ita-dqtv-sandbox-check` đã chuẩn bị ở trên.

Cả chín action đã được kiểm bổ sung ở mức thành phần. Các phép gọi trực tiếp `guard`/`effect` không chạy bộ máy xét vai, chặng, phạm vi và giao dịch; không thay bài kiểm với runtime chính thức, CSDL hoặc web. Bản sao vẫn dùng runtime thay thế và UI 0.2.1. Bảy sai khác của bộ golden chưa được giải thích.

### Đối chiếu bảy sai khác golden

So cấu trúc JSON trong `/tmp/ita-dqtv-golden-result.log`: năm ca văn bản đến chỉ khác chuỗi SQL truy vấn các quan hệ hồ sơ; kết quả hiện tại thêm quan hệ `t_dqtv.v_rel_authority_rejected_by_incoming_document` và đánh số lại các nhánh sau đó. Hai ca tuyến văn bản đi có thêm `signerRole` trong dữ liệu; ca danh sách còn thêm `canOpen`. Đây là khác biệt quan sát được so với fixture, chưa xác định fixture cũ, mã thay đổi hay gói runtime thay thế gây ra. Không cập nhật fixture và không tính bảy ca là đạt.
