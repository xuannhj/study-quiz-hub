import type { Chapter } from '../../../types/study';

export const wduChapters: Chapter[] = [
  {
    id: 'wdu-ch1',
    order: 1,
    title: 'MOOC 1: Principles, Perception & Heuristic Evaluation',
    summary:
      'Tổng hợp đầy đủ từ 47 câu Coursera & đề FE: 4 yếu tố UX, Iterative Design (Spiral Model), Sketching/Reification, Thị giác & Trí nhớ, Norman Stages of Action, Affordance/Signifier và 10 Nielsen Heuristics.',
    sections: [
      {
        id: 'wdu-ch1-sec1',
        type: 'concept',
        title: '1. Bản chất UX, 4 yếu tố UX & Quy trình thiết kế lặp',
        content:
          '• UX (User Experience) bao gồm toàn bộ trải nghiệm trước (tìm hiểu, mua/tải), trong khi dùng, và sau khi dùng (bảo trì, sửa lỗi). Không cần bằng tâm lý học để thiết kế UX tốt.\n• 4 thành phần cốt lõi của UX: Value (giá trị), Usability (tính khả dụng), Adoptability (khả năng tiếp nhận — tìm thấy & bắt đầu dùng), Desirability (sự hấp dẫn).\n• Iterative Design (Spiral Model): Thiết kế → Xây dựng (Build) → Đánh giá (Assess) lặp lại để tiến dần tới mục tiêu. Nguyên tắc vàng: "Fail early and often" ở giai đoạn phác thảo.\n• Reification: Biến ý tưởng trừu tượng thành vật thể/bản mẫu cụ thể (Prototype). Sketching (phác thảo — theo Bill Buxton) là trung tâm của tư duy thiết kế; không cần vẽ đẹp, giai đoạn tạo ý tưởng ưu tiên số lượng và không dừng lại ngay khi vừa cạn ý tưởng đầu.',
      },
      {
        id: 'wdu-ch1-sec2',
        type: 'concept',
        title: '2. Nhận thức thị giác (Visual Perception) & Trí nhớ (Memory)',
        content:
          '• Thị giác: Vùng nhìn trung tâm (Central vision) chỉ rộng ~5°. Khi đọc web, mắt quét theo hình chữ F (F-shaped pattern). Hiệu ứng Pop-out giúp nhận ra ngay vật thể khác biệt về màu sắc/kết cấu. Các đặc trưng xử lý nhanh nhất (primitive visual features) gồm góc giao, độ tương phản, chuyển động (KHÔNG gồm Proximity thuộc Gestalt).\n• Trí nhớ ngắn hạn (Short-term memory): Giữ được khoảng 7 mục (~7 ± 2) và chỉ tồn tại vài giây nếu không nhẩm lại → Vì vậy phải giữ danh sách lựa chọn ngắn (keep lists short).\n• Trí nhớ dài hạn & Schema: Schema là mạng lưới khái niệm liên kết nhau. Khả năng nhớ lại phụ thuộc vào: độ mạnh liên kết (strength), tần suất dùng (frequency), và độ gần đây (recency) — KHÔNG phụ thuộc tính chính xác của thông tin. Dùng Consistency & Metaphor giúp tận dụng Schema có sẵn của người dùng.',
      },
      {
        id: 'wdu-ch1-sec3',
        type: 'concept',
        title: '3. Norman Stages of Action, Gulfs, Affordance & Signifier',
        content:
          '• 6 bước hành động của Norman (theo đúng thứ tự thi): (1) Forming Intention → (2) Selecting Action → (3) Executing Action → (4) Perceiving State of World → (5) Interpreting State → (6) Evaluating Outcome.\n• Hai khoảng cách (Gulfs): Gulf of Execution (không biết làm sao/bấm đâu để đạt mục tiêu) vs. Gulf of Evaluation (bấm rồi nhưng không biết hệ thống đã làm gì/thành công chưa).\n• Khái niệm cốt lõi: Affordance (hình dáng gợi ý làm được gì) • Signifier (chữ/icon chỉ rõ bấm ở đâu & chuyện gì xảy ra) • Feedback (phản hồi đã nhận lệnh) • Constraints (giới hạn chỉ cho bấm những gì hợp lệ) • Conceptual Model (giúp người dùng dự đoán kết quả).',
      },
      {
        id: 'wdu-ch1-sec4',
        type: 'exam_tip',
        title: '4. 10 Nielsen Heuristics & Bẫy trắc nghiệm MOOC 1',
        content:
          '• Bản chất 10 Heuristics: Ngắn gọn (dạy được trong vài giờ), áp dụng đa nền tảng, có nghiên cứu chứng minh — KHÔNG phải danh sách chi tiết từng element cho mọi UI.\n• Mẹo nhớ các Heuristic hay thi:\n  - Phản hồi dưới 100ms (0.1s) = cảm giác tức thì (instantaneous).\n  - Mã lỗi khó hiểu ("Error 0x8004") = vi phạm Match between system and the real world.\n  - Undo / Redo = User control and freedom (hỗ trợ học qua thử-và-sai).\n  - Validation ngay khi đang gõ (in-process feedback) / Hộp thoại xác nhận = Error Prevention.\n  - Direct manipulation / Recently viewed = Recognition over recall.\n  - Phím tắt (keyboard accelerators) = Flexibility and efficiency of use.\n  - Aesthetic & minimalist design = giảm nhiễu để dễ tìm thông tin.\n  - Help & Documentation = tập trung vào task của user, ngắn & tìm kiếm được, từng bước — KHÔNG viết theo góc nhìn của developer.',
      },
    ],
  },
  {
    id: 'wdu-ch2',
    order: 2,
    title: 'MOOC 2: Understanding User Needs (UX Research)',
    summary:
      'Tổng hợp đầy đủ từ 38 câu Coursera & đề FE: Qualitative vs. Quantitative, Scoping câu hỏi, Phỏng vấn bán cấu trúc, Quan sát & Think-Aloud, và kỹ thuật Affinity Wall.',
    sections: [
      {
        id: 'wdu-ch2-sec1',
        type: 'concept',
        title: '1. User Needs Assessment, Định tính & Cách chọn phạm vi (Scoping)',
        content:
          '• Khi nào làm? Trước khi thiết kế sản phẩm mới hoặc trước khi thiết kế lại (re-design) — KHÔNG dùng để so sánh phiên bản A hay B tốt hơn.\n• Định tính (Qualitative) vs. Định lượng (Quantitative): Định tính giải thích "Tại sao / Như thế nào" và tạo giả thuyết; định lượng kiểm chứng trên quy mô lớn. Phỏng vấn người dùng về cách dùng sản phẩm là định tính.\n• Scoping câu hỏi nghiên cứu (rất hay thi): Chọn phạm vi vừa đủ cụ thể — vd: "vấn đề với tính năng kiểm tra chính tả của MS Word", "nút bật/tắt của thiết bị", "giao diện quiz của Coursera", "người học khóa này muốn gì" (tránh quá rộng như "cả Microsoft" hay quá hẹp như "1 câu hỏi lẻ").',
      },
      {
        id: 'wdu-ch2-sec2',
        type: 'concept',
        title: '2. Phỏng vấn bán cấu trúc (Semi-structured Interview) & Quan sát',
        content:
          '• Loại phỏng vấn chính: Individual, in-person, semi-structured (cá nhân, trực tiếp, bán cấu trúc — giống như "chơi nhạc Jazz" vì cần ứng biến đi chệch kịch bản khi gặp ý hay).\n• Sắp xếp buổi phỏng vấn: Đúng đối tượng user/tiềm năng + đúng nơi sử dụng + đúng thời điểm sử dụng (I, II, III).\n• Interview Protocol: Có Overarching Question (câu hỏi bao trùm giữ trọng tâm). Phần mở đầu giới thiệu mục tiêu, thời lượng, bảo mật (KHÔNG nói có bao nhiêu người khác tham gia). Sau khi có câu hỏi chính → gom nhóm (cluster) và thêm follow-up.\n• Cách hỏi & thái độ: Dùng câu hỏi mở gợi trải nghiệm gần nhất; tránh Leading / Closed-ended / Judgmental questions. Học thuộc protocol để nói chuyện tự nhiên. Không kể chuyện người khác để tạo rapport. Nếu người phỏng vấn xúc động → ghi nhận cảm xúc & đề nghị nghỉ.',
      },
      {
        id: 'wdu-ch2-sec3',
        type: 'exam_tip',
        title: '3. Observation, Affinity Notes & Affinity Wall (Bẫy thi MOOC 2)',
        content:
          '• Quan sát (Observation): Chú ý bối cảnh vật lý, lúc khựng/bấm nhầm (pauses/missteps) và bình luận của user. Trong Think-Aloud, nhắc khéo bằng câu hỏi ngắn.\n• Ghi chú (Notes): Không có 1 cách ghi chú duy nhất là đúng tuyệt đối. Khi viết Affinity Notes: mỗi note là 1 mẩu thông tin cụ thể tự đứng độc lập (~1 note/phút), TRÁNH viết giải thích dài dòng.\n• Affinity Wall: Là cách phân tích định tính ("Condensing information is understanding"). Gom cụm (clustering) từ dữ liệu thô (trích dẫn, quan sát, suy luận), luôn sẵn sàng di chuyển note và đổi cụm. Nhãn cụm mới viết phải tóm tắt trọn vẹn kiến thức của cụm (cân bằng giữa tính khái quát và độ chính xác). Không bắt buộc phải dán lên tường thật.\n• Bẫy thi số 1 MOOC 2: Trong phỏng vấn bán cấu trúc, luôn chú ý câu trả lời BẤT NGỜ / NGOÀI DỰ ĐOÁN (surprising or unexpected), không chỉ tìm câu xác nhận giả thuyết!',
      },
    ],
  },
  {
    id: 'wdu-ch3',
    order: 3,
    title: 'MOOC 3: Evaluating Designs with Users (User Testing)',
    summary:
      'Tổng hợp đầy đủ từ 40 câu Coursera & đề FE: Formative vs. Benchmark, Recruiting & Diversity Criteria, Thiết kế Test Task, Think-Aloud, Biases & Ethics, và User Test Report.',
    sections: [
      {
        id: 'wdu-ch3-sec1',
        type: 'concept',
        title: '1. Formative vs. Benchmark Testing & Dữ liệu thu thập',
        content:
          '• Formative Testing: Thực hiện trước khi release để tìm ra các lỗi UI/UX quan trọng cần sửa (dữ liệu quý giá nhất là Critical Incidents và hiểu TẠI SAO user thành công/thất bại).\n• Benchmark (Summative) Testing: Đo lường để chứng minh đạt ngưỡng định lượng (vd: 99% bác sĩ làm xong trong dưới 1 phút).\n• Dữ liệu thu thập: Task completion, Task timing (chỉ số khách quan — không phải cảm nhận chủ quan), Critical incidents & Verbal reports (định tính). KHÔNG thu thập "Expected purchase price" (giá bán kỳ vọng).',
      },
      {
        id: 'wdu-ch3-sec2',
        type: 'concept',
        title: '2. Recruiting, Thiết kế Test Task & Vai trò Moderator',
        content:
          '• Recruiting criteria (điều kiện lọc In/Out, vd hỏi số giờ học tuần qua = Behavioral) vs. Diversity criteria (yếu tố đa dạng hóa mẫu).\n• Thiết kế Task tốt: Thực tế (Realistic), Kiểm chứng được (Verifiable — tránh mơ hồ kiểu "find a course that looks interesting"), Không dẫn dắt ("leads the witness" — không chỉ từng nút bấm hay dùng nhãn UI như "Shopping Cart"), Không để mỗi người hiểu một kiểu. Sắp xếp task từ DỄ đến KHÓ.\n• Chuẩn bị phòng lab & Moderator: Dùng chung máy lab thì xóa cache, reset data, cấp tài khoản giống nhau (không cần kiểm tra laptop cá nhân của user). Phòng test chỉ cần yên tĩnh, riêng tư, không nhất thiết phải là phòng chuyên dụng chỉ để test; nếu có nhiều stakeholder xem thì nên có phòng quan sát riêng.\n• Điều phối (Moderator): Không báo cho user khi họ đạt tiêu chí thành công; yêu cầu user TỰ BÁO khi xong task (để tránh gợi ý).',
      },
      {
        id: 'wdu-ch3-sec3',
        type: 'exam_tip',
        title: '3. Bảng hỏi, Biases, Đạo đức & User Test Report (Bẫy thi MOOC 3)',
        content:
          '• Bảng hỏi & Debrief: Pre-test questionnaire KHÔNG bắt buộc mọi lúc. Post-test questionnaire (SUS đo Perceived usability; QUIS, PSSUQ đáng tin cậy & chi phí thấp) dùng để lượng hóa cảm nhận chủ quan. Debrief KHÔNG hỏi lại nhân khẩu học (tuổi, giới tính).\n• Biases & Đạo đức: Demand characteristics (user nói điều họ nghĩ ta muốn nghe); Confirmation bias (giảm bằng cách nhờ bên thứ 3 trung lập test); Participant là ĐỐI TÁC tìm lỗi thiết kế; Informed Consent (biết mục đích, quyền rút lui, cách dùng dữ liệu).\n• User Test Report chuẩn: Thường có 5–10 key findings + baseline statistics (tỉ lệ xong, thời gian, tỉ lệ lỗi). Mỗi lỗi cần 4 phần: Description, Severity (UX Researcher tự gán, KHÔNG đùn cho PO), Evidence (kết hợp quay màn hình + ghi chú), Recommendation (luôn có đề xuất).\n• Tuyệt đối bảo mật (Confidentiality): KHÔNG BAO GIỜ ghi tên thật người tham gia vào báo cáo.',
      },
    ],
  },
  {
    id: 'wdu-ch4',
    order: 4,
    title: 'MOOC 4: UX Design — From Concept to Prototype',
    summary:
      'Tổng hợp đầy đủ từ 59 câu Coursera & đề FE: Design Space, Ideation & Sketching, Personas & Scenarios, QOC, Inputs/Outputs, Wireframe, Lo-fi/Hi-fi/Wizard of Oz & Defaults.',
    sections: [
      {
        id: 'wdu-ch4-sec1',
        type: 'concept',
        title: '1. Tư duy thiết kế, Ideation & QOC Framework',
        content:
          '• Bản chất Design: Design là "compromise" (cân bằng đánh đổi tradeoffs, không phải thiết kế nào cũng tệ); designer thường phải định hình lại (reframe) vấn đề ban đầu chứ không giải nguyên xi đề bài. "Design space" là tập hợp các giải pháp khả dĩ. Lập kế hoạch kinh doanh (business plan) KHÔNG phải kỹ năng cốt lõi của designer.\n• Ideation: Diễn ra lặp lại xuyên suốt dự án (không chỉ lúc đầu). Mục tiêu là tạo thật nhiều ý tưởng nhanh (không dừng ở 6 ý tưởng). Phương pháp: Brainstorming (cần Facilitator giữ nhịp & cấm chỉ trích), Mind-mapping, Timed idea generation, Sketching (Quick, Disposable, Evocative, Ambiguous — KHÔNG Refined). Tradeoff analysis KHÔNG phải ideation.\n• QOC Framework: Questions (câu hỏi) – Options (phương án) – Criteria (tiêu chí/ràng buộc đánh giá).',
      },
      {
        id: 'wdu-ch4-sec2',
        type: 'concept',
        title: '2. Personas, Scenarios, Storyboards & Wireframes',
        content:
          '• Personas: Không phải nhân vật bịa đặt mà tổng hợp từ dữ liệu nghiên cứu; tập trung vào nhu cầu, rào cản và động lực. Số lượng persona nên khớp với số nhóm người dùng mục tiêu (classes of target users) xác định được từ formative work.\n• Scenarios & Storyboards: Scenario gồm Agent, Actions, Goals, Events (KHÔNG gồm Location). Storyboard dùng hình vẽ chuỗi cảnh để thể hiện môi trường vật lý, kích thước thiết bị và quan hệ nhiều người.\n• Wireframes: Kiểm tra thành phần chức năng, bố cục màn hình, luồng điều hướng và ý tưởng thiết kế — KHÔNG dùng để đánh giá phối màu (color scheme) hay chi tiết đồ họa.',
      },
      {
        id: 'wdu-ch4-sec3',
        type: 'concept',
        title: '3. Inputs/Outputs, Prototyping (Lo-fi, Hi-fi, Wizard of Oz) & Defaults',
        content:
          '• Input & Output: User-entered input (text, calendar picker, switch, voice, CHỤP ẢNH CAMERA) vs. Passive input (GPS, thời tiết, số bước chân, lịch/danh bạ). Output: Pull (user chủ động lấy, kiểm soát cao) vs. Push (đẩy đúng thời điểm). Các kênh output phổ biến: Visual, Audio, Tactile/Haptic (KHÔNG có Olfactory — mùi hương). System State = giá trị hiện tại của các input/biến + quy tắc vận hành.\n• Lo-fi vs. Hi-fi Prototype: Lo-fi (làm nhanh, rẻ bằng giấy/post-it) KHÔNG cần realistic và KHÔNG cần cover toàn bộ hệ thống; test Lo-fi thường cần 2 người (không thể 1 mình). Hi-fi tốn công hơn, user tự chạy không cần trợ giúp và dùng làm spec cho dev.\n• Wizard of Oz: Hữu ích nhất cho hệ thống thông minh/phản hồi phức tạp (AI, voice), KHÔNG phải tối ưu cho app màn hình tĩnh đơn giản.\n• Defaults: Giá trị mặc định cực kỳ quan trọng vì user hiếm khi đổi lại (giảm thời gian onboarding, định hình trải nghiệm ban đầu).',
      },
      {
        id: 'wdu-ch4-sec4',
        type: 'exam_tip',
        title: '4. Góc nhìn xã hội & Bẫy thi MOOC 4',
        content:
          '• Social Determinists (nhu cầu nhóm xã hội quyết định việc chấp nhận công nghệ) vs. Technical Determinists (đặc tính công nghệ tất yếu dẫn đến hệ quả).\n• Bẫy thi hay gặp:\n  1. Ảnh chụp bằng camera điện thoại là user-entered input, KHÔNG phải passive input.\n  2. Câu "How many personas...?" chọn đáp án khớp với "classes of target users identified in formative work" (C).\n  3. Lo-fi prototype KHÔNG cần realistic và KHÔNG cần cover toàn hệ thống.\n  4. Gulf of Execution = không biết làm sao đạt mục tiêu; Gulf of Evaluation = không biết hệ thống đã làm đúng ý mình chưa.',
      },
    ],
  },
  {
    id: 'wdu-ch5',
    order: 5,
    title: 'MOOC 5: UX Research at Scale (Surveys, Analytics & Testing)',
    summary:
      'Tổng hợp đầy đủ từ 61 câu Coursera & đề FE: 4 lỗi Survey, Sampling & Modes, Social Exchange Theory, Thiết kế câu hỏi Nominal/Ordinal/Open-ended, Analytics & Remote Testing.',
    sections: [
      {
        id: 'wdu-ch5-sec1',
        type: 'concept',
        title: '1. Surveys: Population, Sampling & 4 loại lỗi kinh điển',
        content:
          '• Thế mạnh của Survey: Mô tả ý kiến/thái độ của nhóm đông người (không mạnh về đo hành vi hay tìm hiểu "tại sao"). Phải xác định UX goal trước khi làm survey. Instrument = bộ câu hỏi.\n• 4 loại lỗi Survey: (1) Coverage Error (Sampling frame không phủ hết population, vd gửi survey cho người già qua app game trẻ em), (2) Sampling Error (sai số do chỉ lấy mẫu thay vì cả population), (3) Nonresponse Error (người không trả lời khác biệt với người trả lời), (4) Measurement Error (câu hỏi tối nghĩa/không đo đúng khái niệm).\n• Chọn mẫu: Probability sample (mọi người đều có xác suất > 0 được chọn) vs. Non-probability (Convenience, Purposive, Panel giảm chi phí). Sampling Frame (vd danh bạ email công ty, log đăng nhập — Twitter KHÔNG phải sampling frame chuẩn).',
      },
      {
        id: 'wdu-ch5-sec2',
        type: 'concept',
        title: '2. Response Rate, Social Exchange Theory & Viết câu hỏi',
        content:
          '• Response Rate: Tỷ lệ phản hồi CAO từ mẫu nhỏ TỐT HƠN tỷ lệ thấp từ mẫu lớn (giảm Nonresponse bias). Interview-led survey dễ bị Social Desirability Bias (người trả lời cố tỏ ra đẹp mặt trước người hỏi).\n• Social Exchange Theory: Người dùng dựa vào niềm tin (trust) để cân nhắc lợi ích/chi phí khi trả lời. Làm survey ngắn là "giảm gánh nặng" (reduce burden), không phải "tăng lợi ích". Quà tặng (incentive) nên tặng trước và coi như quà, KHÔNG phải tiền càng nhiều càng tốt.\n• Thiết kế câu hỏi: Dựa vào loại phân tích dự kiến để chọn kiểu câu hỏi. Tránh jargon, tránh viết kiểu hàn lâm, mỗi câu chỉ hỏi 1 ý. Nhớ con người hay quên hành động lặp lại hằng ngày.\n  - Nominal (không thứ tự): Nên randomize đáp án để tránh Anchoring/Primacy/Recency; tránh "select all that apply", ưu tiên forced choice.\n  - Ordinal (có thứ tự): Bipolar (2 cực đối lập) vs. Unipolar; stem phải khớp cả 2 cực; tránh từ mơ hồ ("thường xuyên"); tránh Agree/Disagree vì gây Acquiescence bias.\n  - Open-ended: Khó phân tích nhất & hay bị bỏ qua nhưng dữ liệu giá trị; KHÔNG nhét sau mọi câu đóng.\n  - Nút "Don\'t Know": Chỉ nên dùng cho câu hỏi trí nhớ (recall), tránh dùng cho câu hỏi ý kiến.',
      },
      {
        id: 'wdu-ch5-sec3',
        type: 'exam_tip',
        title: '3. Behavioral Analytics, A/B Testing & Remote Testing (MOOC 5)',
        content:
          '• Behavioral Analytics (Clickstream, Heatmaps): Cho biết CÁI GÌ đang xảy ra ở quy mô lớn (phase Optimization → Analytics Review), nhưng KHÔNG giải thích được TẠI SAO.\n• A/B Testing & Preference Testing: A/B test đo lường phổ biến nhất là Conversion Rate; chỉ đổi 1 yếu tố mỗi lần. Preference testing hỏi user thích A hay B hơn.\n• UX Maturity & Research at Scale: Áp dụng được ở mọi giai đoạn (Discovery, Design, Optimization) và mọi mức độ trưởng thành. Giai đoạn đầu tiên tổ chức nhận ra có vấn đề usability là "Recognized".\n• Remote Testing: Phù hợp khi cần người test ở nhiều địa điểm và thời gian gấp. Remote Moderated dùng khi cần thảo luận/chuyển hướng & xem ngữ cảnh số. Chuẩn bị trước cho cả Moderated & Unmoderated: review alternate paths, xác định metrics, lấy informed consent, overrecruit (tuyển dư phòng vắng). Tránh báo cáo quá dài ít người đọc — hãy mời stakeholder xem trực tiếp hoặc gửi video khoảnh khắc đắt giá!',
      },
    ],
  },
];
