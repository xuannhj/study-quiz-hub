# WDU203c (UI/UX Design) — Lý thuyết trọng tâm theo 5 MOOC & Đề cũ

> **Cấu trúc thi FE:** 50 câu trắc nghiệm / 60 phút — đề được lấy trực tiếp từ quiz của 5 MOOC (University of Michigan — *User Experience Research and Design*).
> Tài liệu này tổng hợp ngắn gọn **thuật ngữ tiếng Anh + giải thích tiếng Việt dễ hiểu + bẫy hay gặp** trong 4 bộ đề cũ (`SU26-RE`, `SU26`, `SP26-RE`, `SP26`).

---

## MOOC 1: Introduction to User Experience Principles and Processes

### 1. UX là gì & 4 yếu tố tạo nên UX tốt
- **UX (User Experience):** Trải nghiệm tổng thể của người dùng khi tương tác với sản phẩm/dịch vụ (không chỉ là giao diện đẹp).
- **4 yếu tố UX (4 Components of UX):**
  1. **Value (Giá trị):** Sản phẩm có giải quyết đúng vấn đề / mang lại giá trị cho người dùng không?
  2. **Usability (Tính khả dụng):** Có dễ học, dễ dùng, hiệu quả và ít lỗi không?
  3. **Adoptability (Khả năng tiếp nhận):** Người dùng có dễ dàng bắt đầu sử dụng (tìm thấy, tải về, cài đặt, đăng ký) không?
  4. **Desirability (Sự hấp dẫn/mong muốn):** Giao diện, cảm xúc, thương hiệu có tạo cảm giác thích thú muốn dùng không?
- **UCD (User-Centered Design) & Iterative Design:** Thiết kế lấy người dùng làm trung tâm theo vòng lặp: *Hiểu người dùng → Thiết kế → Đánh giá (Test) → Sửa & lặp lại*.

### 2. Con người nhận thức & tương tác như thế nào?
- **Affordance (Khả năng gợi ý hành động):** Đặc tính của vật/giao diện cho thấy nó *làm được gì* (vd: cái nút bấm có thể nhấn, thanh trượt có thể kéo).
- **Signifier (Dấu hiệu chỉ dẫn):** Tín hiệu thị giác/âm thanh chỉ cho người dùng biết *thao tác ở đâu và như thế nào* (vd: chữ *"Click here"*, biểu tượng mũi tên, đường gạch chân dưới link).
  - *Mẹo nhớ:* **Affordance** = làm được gì; **Signifier** = dấu hiệu chỉ chỗ bấm.
- **System State (Trạng thái hệ thống):** Hệ thống phải luôn phản hồi cho người dùng biết chuyện gì đang xảy ra (vd: loading spinner, nút bị disable khi đang gửi, thông báo *"Saved!"*).
- **Mental Model vs. Conceptual Model:** Mô hình tư duy có sẵn trong đầu người dùng vs. mô hình thiết kế của hệ thống — thiết kế tốt là 2 cái này khớp nhau.

### 3. Design Heuristics & Heuristic Evaluation (Đánh giá theo 10 nguyên tắc Jakob Nielsen)
- **Heuristic Evaluation:** Chuyên gia UX tự rà soát giao diện dựa trên bộ nguyên tắc (heuristics) để tìm lỗi UX **trước khi** mang đi test với người dùng thật (nhanh, rẻ).
- Một số nguyên tắc hay thi:
  - *Visibility of system status* (Hiển thị trạng thái hệ thống rõ ràng)
  - *Match between system and the real world* (Ngôn ngữ quen thuộc với người dùng, không dùng mã lỗi kỹ thuật)
  - *User control and freedom* (Có nút Undo / Cancel / Back để thoát khi bấm nhầm)
  - *Consistency and standards* (Nhất quán nút bấm, màu sắc, thuật ngữ)
  - *Error prevention* (Ngăn lỗi trước khi xảy ra, vd: hộp thoại xác nhận trước khi xóa)
  - *Recognition rather than recall* (Gợi ý sẵn để nhận diện thay vì bắt người dùng tự nhớ)

---

## MOOC 2: Understanding User Needs (Nghiên cứu người dùng)

### 1. Nghiên cứu định tính (Qualitative / Formative Research)
- **Formative Research:** Nghiên cứu ở giai đoạn đầu để *hiểu vấn đề và nhu cầu người dùng* (khác với *Summative/Benchmark* ở cuối để đo điểm số).
- **Purposive Sampling (Chọn mẫu có chủ đích):** Chọn đúng đối tượng người dùng mục tiêu có đặc điểm phù hợp với sản phẩm (không chọn bừa).

### 2. Phỏng vấn (Interviews) & Quan sát (Observation)
- **Semi-structured Interview (Phỏng vấn bán cấu trúc):** Có sẵn bộ câu hỏi khung nhưng linh hoạt hỏi đào sâu theo câu trả lời của người dùng.
  - **Bẫy thi:** Khi phỏng vấn bán cấu trúc, hãy chú ý những câu trả lời **bất ngờ / ngoài dự đoán (*surprising or unexpected*)** để khám phá insight mới, **KHÔNG** chỉ đi tìm câu trả lời để xác nhận giả thuyết có sẵn của mình!
  - **Tránh Leading Questions:** Không hỏi dẫn dắt (vd: *sai* khi hỏi *"Bạn có thấy nút này dễ dùng không?"*; *đúng* là *"Bạn thấy thế nào khi thực hiện bước vừa rồi?"*).
- **Observation & Contextual Inquiry:** Quan sát người dùng làm việc thật trong môi trường thật của họ (vì nhiều khi người dùng *nói một đằng nhưng làm một nẻo*).
- **Critical Incidents (Sự cố nghiêm trọng/đáng nhớ):** Hỏi người dùng kể lại một lần gần nhất họ gặp sự cố khó chịu hoặc ấn tượng mạnh khi dùng sản phẩm/quy trình cũ.

### 3. Trích xuất dữ liệu & Affinity Wall
- **Data Extraction:** Rút ra các ghi chú ngắn (observation notes / quotes) từ bản ghi phỏng vấn.
- **Affinity Wall (Affinity Diagram):** Dán các mảnh ghi chú lên tường/bảng rồi **nhóm các ý tương đồng lại với nhau** (từ dưới lên — bottom-up) để tìm ra các **chủ đề lớn (themes)** và vấn đề cốt lõi của người dùng.

---

## MOOC 3: Evaluating Designs with Users (User Testing / Usability Testing)

### 1. Benchmark Testing vs. Formative Testing
- **Formative Testing:** Thực hiện *trong quá trình thiết kế* để tìm ra lỗi UX và sửa ngay (mục tiêu: phát hiện vấn đề, mẫu nhỏ 5–8 người là đủ).
- **Benchmark (Summative) Testing:** Thực hiện khi sản phẩm đã hoàn thiện hơn để *đo lường hiệu năng bằng số liệu* (tỉ lệ hoàn thành task, thời gian làm xong, số lỗi) nhằm so sánh giữa các phiên bản hoặc với đối thủ.

### 2. Thiết kế Test Task & Vai trò của Moderator
- **Viết Test Task (Kịch bản giao việc cho người dùng test):**
  - **Bẫy thi cực hay gặp:** **KHÔNG dùng từ ngữ/nhãn đặc thù của UI** trong đề bài! (Ví dụ: không viết *"Click on Shopping Cart to checkout"*, mà viết *"Hãy hoàn tất việc mua món đồ bạn vừa chọn"* — để xem người dùng có tự tìm thấy giỏ hàng không).
  - Giao việc theo tình huống thực tế, ngắn gọn, rõ mục tiêu.
- **Moderator (Người điều phối buổi test):**
  - Giữ thái độ **trung lập**, không gợi ý hay hướng dẫn người dùng bấm đâu.
  - Khuyến khích người dùng **Think-Aloud** (nói thành tiếng suy nghĩ của mình trong lúc thao tác).
- **Debrief (Phỏng vấn kết thúc buổi test):** Hỏi lại những chỗ người dùng bị khựng, giải thích lý do, cảm nhận tổng thể sau khi làm xong các task.

### 3. Phân tích & Báo cáo kết quả (User Test Report)
- **Thành phần bắt buộc trong Report:**
  1. **Description:** Mô tả lỗi gặp phải.
  2. **Severity:** Mức độ nghiêm trọng (thường dùng **4-point Severity Scale**: *Minor / Moderate / Major / Critical* hoặc tương đương).
  3. **Evidence:** Bằng chứng (trích dẫn câu nói, ảnh chụp, video lúc user vấp).
  4. **Recommendation:** Đề xuất hướng sửa.
- **2 Bẫy thi sống còn:**
  - **Ai gán Severity?** Chính **UX Researcher** là người đánh giá và gán mức độ nghiêm trọng cho lỗi (không đùn đẩy cho Product Owner hay Dev).
  - **Confidentiality (Bảo mật danh tính):** **KHÔNG BAO GIỜ** ghi tên thật hay thông tin định danh người tham gia test vào báo cáo gửi cho team/sếp (chỉ dùng mã như *P1, P2...*).

---

## MOOC 4: UX Design: From Concept to Prototype

### 1. Wicked Problems, Ideation & QOC Framework
- **Wicked Problem (Vấn đề hóc búa):** Vấn đề phức tạp, không có công thức giải duy nhất, không có đáp án đúng/sai tuyệt đối (chỉ có tốt hơn hoặc tệ hơn), mỗi giải pháp lại kéo theo hệ quả mới — thiết kế UX là giải quyết wicked problems.
- **Ideation & Brainstorming:** Kỹ thuật tạo ra **thật nhiều ý tưởng nhanh chóng** (ưu tiên số lượng trước, không phán xét vội trong lúc brainstorm).
- **QOC Framework (Design Rationale):** Cách phân tích và chọn phương án thiết kế có lý lẽ:
  - **Q (Questions):** Vấn đề/câu hỏi thiết kế cần giải quyết là gì?
  - **O (Options):** Các phương án có thể làm là gì?
  - **C (Criteria):** Tiêu chí để chấm điểm chọn phương án tối ưu là gì?

### 2. Personas, Scenarios, Storyboarding & Wireframing
- **Personas (Chân dung người dùng đại diện):** Tổng hợp từ dữ liệu nghiên cứu thật (không bịa).
  - **Bẫy thi:** Số lượng persona nên tương ứng với **số nhóm/lớp người dùng mục tiêu** (*"The number of personas should match the number of classes of target users identified in formative work"*) — tránh chọn nhầm câu *"1–2 personas"*!
- **Scenarios & Storyboarding:** Kể câu chuyện người dùng dùng sản phẩm trong ngữ cảnh thực tế (Storyboarding dùng hình vẽ từng khung cảnh giống truyện tranh).
- **Wireframe:** Bản phác thảo đen trắng/xám tập trung vào **bố cục (layout), cấu trúc thông tin và luồng điều hướng (navigation)**.
  - **Bẫy thi:** Wireframe **KHÔNG** dùng để đánh giá phối màu (*color scheme*) hay chi tiết đồ họa đẹp!

### 3. Low-Fidelity vs. High-Fidelity Prototype & Loại Input
- **Low-Fidelity (Lo-fi) Prototype:** Bản mẫu thô (vẽ giấy, wireframe bấm qua lại đơn giản).
  - *Đặc điểm:* Làm **cực nhanh, rẻ**, giúp thử nghiệm và lặp lại ý tưởng sớm; **KHÔNG cần giống thật (realistic)** và **KHÔNG cần bao phủ toàn bộ hệ thống**.
- **High-Fidelity (Hi-fi) Prototype:** Giống sản phẩm thật về giao diện, màu sắc, tương tác — dùng ở giai đoạn sau khi luồng chính đã ổn.
- **Passive Input vs. Active (User-entered) Input:**
  - **Passive Input:** Dữ liệu hệ thống **tự thu thập** từ cảm biến/ngữ cảnh mà user không cần bấm/nhập (vd: vị trí GPS, thời tiết, số bước chân, lịch/danh bạ có sẵn).
  - **User-entered / Active Input:** Dữ liệu user **chủ động thao tác tạo ra** (vd: gõ chữ, **chụp ảnh bằng camera điện thoại**).

---

## MOOC 5: UX Research at Scale (Surveys, Analytics, Online Testing)

### 1. Survey Design & 4 loại lỗi kinh điển (Survey Errors)
1. **Coverage Error (Lỗi độ phủ):** Danh sách đối tượng được chọn để gửi khảo sát (**Sampling Frame**) không đại diện hết cho tập người dùng mục tiêu (vd: khảo sát thói quen người lớn tuổi nhưng chỉ gửi link trên TikTok).
2. **Sampling Error (Lỗi chọn mẫu):** Sai số tự nhiên do chỉ khảo sát một mẫu nhỏ thay vì toàn bộ dân số.
3. **Nonresponse Error (Lỗi không phản hồi):** Những người không trả lời khảo sát có đặc điểm khác với người trả lời, làm kết quả bị lệch.
   - **Bẫy thi:** **Tỷ lệ phản hồi cao từ một mẫu nhỏ** (*high response rate from a small sample*) **TỐT HƠN** tỷ lệ phản hồi thấp từ mẫu lớn — vì nó giảm *nonresponse bias*!
4. **Measurement Error (Lỗi đo lường):** Câu hỏi viết tối nghĩa, dẫn dắt (leading), hoặc hỏi 2 ý trong 1 câu (double-barreled) khiến người trả lời chọn sai ý họ muốn nói.

- **Survey Modes:** Có nhiều kênh gửi khảo sát (Online web, Email, Phone, Face-to-face) — chọn kênh phù hợp để tránh *Coverage Error*.

### 2. Behavioral Analytics, Remote Testing & A/B Testing
- **Behavioral Analytics (Google Analytics, heatmaps, clickstream...):** Cho biết **CÁI GÌ đang xảy ra** ở quy mô lớn (bao nhiêu người thoát ở trang thanh toán), nhưng **KHÔNG giải thích được TẠI SAO** họ làm vậy (muốn biết *tại sao* phải kết hợp Qualitative / User Testing).
- **Remote Unmoderated Testing:** Người dùng tự làm test ở nhà qua phần mềm ghi màn hình/giọng nói mà không có người điều phối ngồi cạnh (tiết kiệm, lấy được nhiều người ở xa, nhưng không hỏi vặn lại ngay được).
- **A/B Testing:** Chia ngẫu nhiên người dùng làm 2 nhóm xem phiên bản A và phiên bản B (chỉ đổi **1 yếu tố** để biết cái nào có tỉ lệ chuyển đổi/hiệu quả cao hơn).
- **Preference Testing:** Hỏi người dùng thích thiết kế A hay B hơn.
