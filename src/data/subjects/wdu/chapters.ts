import type { Chapter } from '../../../types/study';

export const wduChapters: Chapter[] = [
  {
    id: 'wdu-ch1',
    order: 1,
    title: 'MOOC 1: Principles, Perception & Heuristic Evaluation',
    summary:
      'Nền tảng UX (4 yếu tố Value, Usability, Adoptability, Desirability), UCD, cách con người nhận thức & hành động (Affordance, Signifier, System State) và 10 Design Heuristics.',
    sections: [
      {
        id: 'wdu-ch1-sec1',
        type: 'concept',
        title: '1. UX là gì & 4 yếu tố tạo nên UX tốt (4 Components of UX)',
        content:
          'UX (User Experience) là trải nghiệm tổng thể của người dùng khi tương tác với sản phẩm, gồm 4 yếu tố:\n• Value (Giá trị): Sản phẩm có giải quyết đúng vấn đề của người dùng không?\n• Usability (Tính khả dụng): Có dễ học, dễ dùng, hiệu quả và ít lỗi không?\n• Adoptability (Khả năng tiếp nhận): Có dễ bắt đầu sử dụng (tìm, tải, cài đặt, đăng ký) không?\n• Desirability (Sự hấp dẫn): Có tạo cảm xúc thích thú, muốn sử dụng không?\n\nQuy trình thiết kế lấy người dùng làm trung tâm (UCD — User-Centered Design) luôn đi theo vòng lặp (Iterative Design): Hiểu người dùng → Thiết kế → Đánh giá (Test) → Sửa & lặp lại.',
      },
      {
        id: 'wdu-ch1-sec2',
        type: 'concept',
        title: '2. Nhận thức & Hành động: Affordance, Signifier & System State',
        content:
          '• Affordance (Khả năng gợi ý hành động): Đặc tính của đối tượng cho thấy nó làm được gì (vd: nút bấm có thể nhấn, thanh trượt có thể kéo).\n• Signifier (Dấu hiệu chỉ dẫn): Tín hiệu thị giác/âm thanh chỉ rõ thao tác ở đâu và như thế nào (vd: chữ "Click here", gạch chân link, icon mũi tên).\n• System State (Trạng thái hệ thống): Giao diện phải phản hồi rõ hệ thống đang làm gì (vd: loading spinner, nút bị disable khi đang gửi, thông báo "Saved!").\n• Mental Model vs. Conceptual Model: Mô hình tư duy trong đầu người dùng cần khớp với mô hình thiết kế của hệ thống.',
      },
      {
        id: 'wdu-ch1-sec3',
        type: 'exam_tip',
        title: '3. Heuristic Evaluation & Bẫy thi MOOC 1',
        content:
          '• Heuristic Evaluation: Chuyên gia UX tự rà soát giao diện theo bộ 10 nguyên tắc (Jakob Nielsen) để phát hiện lỗi UX sớm trước khi test với người dùng thật.\n• Các nguyên tắc hay ra thi: Visibility of system status (hiển thị trạng thái), Match between system and real world (dùng ngôn ngữ quen thuộc, tránh mã lỗi kỹ thuật), User control and freedom (có Undo/Cancel), Error prevention (xác nhận trước khi xóa), Recognition rather than recall (gợi ý sẵn thay vì bắt nhớ).\n• Mẹo phân biệt nhanh: Affordance = "làm được gì", Signifier = "dấu hiệu chỉ chỗ bấm".',
      },
    ],
  },
  {
    id: 'wdu-ch2',
    order: 2,
    title: 'MOOC 2: Understanding User Needs (UX Research)',
    summary:
      'Nghiên cứu định tính (Qualitative / Formative Research), Purposive Sampling, phỏng vấn bán cấu trúc (Semi-structured Interview), Observation, Critical Incidents và Affinity Wall.',
    sections: [
      {
        id: 'wdu-ch2-sec1',
        type: 'concept',
        title: '1. Formative Research & Purposive Sampling',
        content:
          '• Formative Research (Nghiên cứu định hình): Thực hiện ở giai đoạn đầu để hiểu vấn đề, nhu cầu và thói quen của người dùng (khác với Benchmark/Summative ở cuối để đo điểm số).\n• Qualitative Research (Nghiên cứu định tính): Tập trung vào "Tại sao?" và "Như thế nào?" thông qua phỏng vấn, quan sát.\n• Purposive Sampling (Chọn mẫu có chủ đích): Tuyển chọn đúng nhóm người dùng mục tiêu có đặc điểm phù hợp với bài toán đang nghiên cứu, không chọn ngẫu nhiên bừa bãi.',
      },
      {
        id: 'wdu-ch2-sec2',
        type: 'concept',
        title: '2. Interview Protocols, Observation & Critical Incidents',
        content:
          '• Semi-structured Interview (Phỏng vấn bán cấu trúc): Có sẵn danh sách câu hỏi khung nhưng linh hoạt hỏi đào sâu tùy theo câu trả lời của người dùng.\n• Tránh Leading Questions: Không đặt câu hỏi dẫn dắt/áp đặt (vd: tránh hỏi "Bạn có thấy nút này rất tiện không?", hãy hỏi "Bạn cảm thấy thế nào khi thực hiện bước vừa rồi?").\n• Observation & Contextual Inquiry: Quan sát người dùng làm việc thật trong ngữ cảnh thật vì người dùng hay "nói một đằng, làm một nẻo".\n• Critical Incidents: Hỏi người dùng kể lại một sự cố đáng nhớ/khó chịu gần nhất họ từng gặp khi dùng sản phẩm/quy trình cũ.',
      },
      {
        id: 'wdu-ch2-sec3',
        type: 'exam_tip',
        title: '3. Affinity Wall & Bẫy thi MOOC 2',
        content:
          '• Data Extraction & Affinity Wall: Trích xuất từng quan sát/câu nói (observation notes) rồi nhóm các mảnh ý tương đồng lại với nhau từ dưới lên (bottom-up) để tìm ra các chủ đề lớn (themes).\n• Bẫy thi cực hay gặp: Khi phỏng vấn bán cấu trúc, nhà nghiên cứu phải chú ý những câu trả lời BẤT NGỜ / NGOÀI DỰ ĐOÁN (surprising or unexpected) để phát hiện insight mới — KHÔNG phải chỉ đi tìm câu trả lời xác nhận giả thuyết có sẵn!',
      },
    ],
  },
  {
    id: 'wdu-ch3',
    order: 3,
    title: 'MOOC 3: Evaluating Designs with Users (User Testing)',
    summary:
      'Formative vs. Benchmark Testing, nguyên tắc viết Test Task, vai trò Moderator, Debrief và cách viết User Test Report chuẩn (Severity & Confidentiality).',
    sections: [
      {
        id: 'wdu-ch3-sec1',
        type: 'concept',
        title: '1. Formative Testing vs. Benchmark Testing',
        content:
          '• Formative User Testing: Chạy trong quá trình thiết kế để phát hiện lỗi UX và sửa nhanh (mẫu nhỏ 5–8 người là tìm được phần lớn lỗi).\n• Benchmark (Summative) Testing: Chạy khi sản phẩm đã tương đối hoàn chỉnh để đo lường hiệu năng bằng số liệu định lượng (tỷ lệ hoàn thành task, thời gian thao tác, số lỗi) nhằm so sánh giữa các phiên bản hoặc với đối thủ.',
      },
      {
        id: 'wdu-ch3-sec2',
        type: 'concept',
        title: '2. Thiết kế Test Task, Moderator & Debrief',
        content:
          '• Viết Test Task: Giao cho người dùng một tình huống/mục tiêu thực tế, ngắn gọn, rõ ràng.\n• Moderator (Người điều phối): Giữ thái độ trung lập, KHÔNG gợi ý hay chỉ tay cho người dùng bấm; khuyến khích người dùng Think-Aloud (nói thành tiếng suy nghĩ trong lúc thao tác).\n• Debrief (Phỏng vấn sau test): Hỏi lại những điểm người dùng bị khựng/bối rối và cảm nhận tổng thể sau khi hoàn thành các task.',
      },
      {
        id: 'wdu-ch3-sec3',
        type: 'exam_tip',
        title: '3. User Test Report & 3 Bẫy thi sống còn MOOC 3',
        content:
          '• Thành phần bắt buộc trong User Test Report: Description (mô tả lỗi), Severity (mức độ nghiêm trọng theo thang 4-point Severity Scale), Evidence (ảnh/video/trích dẫn), và Recommendation (đề xuất sửa).\n• Bẫy 1 (Test Task): KHÔNG BAO GIỜ dùng nhãn/từ ngữ đặc thù của giao diện UI trong đề bài (vd: không viết "Click Shopping Cart to checkout", phải viết "Hoàn tất mua món hàng bạn đã chọn") để tránh gợi ý đáp án.\n• Bẫy 2 (Ai gán Severity?): Chính UX Researcher là người đánh giá và gán mức độ nghiêm trọng cho lỗi, KHÔNG đùn đẩy cho Product Owner hay Developer.\n• Bẫy 3 (Confidentiality): KHÔNG BAO GIỜ ghi tên thật hay thông tin định danh người tham gia vào báo cáo (chỉ dùng mã P1, P2...).',
      },
    ],
  },
  {
    id: 'wdu-ch4',
    order: 4,
    title: 'MOOC 4: UX Design — From Concept to Prototype',
    summary:
      'Wicked Problems, Ideation & Brainstorming, QOC Framework, Personas, Storyboarding, Wireframe, Lo-fi vs. Hi-fi Prototype và Passive Input vs. User-entered Input.',
    sections: [
      {
        id: 'wdu-ch4-sec1',
        type: 'concept',
        title: '1. Wicked Problems, Ideation & QOC Framework',
        content:
          '• Wicked Problem (Vấn đề hóc búa): Vấn đề phức tạp không có công thức giải duy nhất, không có đúng/sai tuyệt đối (chỉ có tốt hơn hoặc tệ hơn) và mỗi giải pháp lại tạo ra hệ quả mới.\n• Brainstorming (Ideation): Kỹ thuật tạo ra thật nhiều ý tưởng nhanh chóng trong thời gian ngắn (ưu tiên số lượng trước khi lọc/đánh giá).\n• QOC Framework (Design Rationale): Questions (vấn đề cần giải quyết) → Options (các phương án thiết kế) → Criteria (tiêu chí để chọn phương án tốt nhất).',
      },
      {
        id: 'wdu-ch4-sec2',
        type: 'concept',
        title: '2. Personas, Storyboarding, Wireframe & Prototyping',
        content:
          '• Personas: Chân dung đại diện người dùng xây từ dữ liệu nghiên cứu thật. Số lượng persona nên tương ứng với số nhóm/lớp người dùng mục tiêu (classes of target users) đã xác định từ formative research.\n• Storyboarding: Vẽ chuỗi khung cảnh minh họa người dùng tương tác với sản phẩm trong bối cảnh thực tế.\n• Wireframe: Bản phác thảo cấu trúc bố cục (layout) và luồng điều hướng (navigation), thường dùng tông đen/trắng/xám.\n• Low-Fidelity (Lo-fi) Prototype: Bản mẫu thô (giấy, wireframe bấm chuyển màn hình) giúp thử nghiệm và lặp lại ý tưởng cực nhanh, KHÔNG cần đẹp hay giống thật (realistic) và KHÔNG cần cover toàn bộ hệ thống.',
      },
      {
        id: 'wdu-ch4-sec3',
        type: 'exam_tip',
        title: '3. Passive Input vs. Active Input & Bẫy thi MOOC 4',
        content:
          '• Passive Input (Đầu vào thụ động): Dữ liệu hệ thống tự động thu thập từ cảm biến/ngữ cảnh mà user không cần thao tác (vd: vị trí GPS, thời tiết, số bước chân, lịch/danh bạ có sẵn).\n• User-entered / Active Input: Dữ liệu user chủ động tạo ra (vd: gõ text, chụp ảnh bằng camera điện thoại).\n• Bẫy thi hay gặp:\n  1. Wireframe KHÔNG dùng để đánh giá phối màu (color scheme) hay chi tiết đồ họa.\n  2. Ảnh do người dùng tự bấm chụp bằng camera KHÔNG phải passive input.\n  3. Số lượng Personas phải khớp với số nhóm người dùng mục tiêu (classes of target users) từ formative research.',
      },
    ],
  },
  {
    id: 'wdu-ch5',
    order: 5,
    title: 'MOOC 5: UX Research at Scale (Surveys, Analytics & A/B Testing)',
    summary:
      'Survey Design & 4 loại lỗi khảo sát (Coverage, Sampling, Nonresponse, Measurement), Behavioral Analytics, Remote Unmoderated Testing và A/B Testing.',
    sections: [
      {
        id: 'wdu-ch5-sec1',
        type: 'concept',
        title: '1. Survey Design & 4 loại lỗi khảo sát (Survey Errors)',
        content:
          '• Coverage Error (Lỗi độ phủ): Danh sách đối tượng được chọn để gửi khảo sát (Sampling Frame) không đại diện hết cho tập người dùng mục tiêu.\n• Sampling Error (Lỗi chọn mẫu): Sai số tự nhiên do chỉ khảo sát một mẫu nhỏ thay vì toàn bộ dân số.\n• Nonresponse Error (Lỗi không phản hồi): Nhóm người không trả lời khảo sát có đặc điểm khác nhóm trả lời, làm kết quả bị lệch.\n• Measurement Error (Lỗi đo lường): Câu hỏi viết tối nghĩa, dẫn dắt (leading), hoặc hỏi 2 ý trong 1 câu khiến người dùng trả lời sai ý muốn nói.',
      },
      {
        id: 'wdu-ch5-sec2',
        type: 'concept',
        title: '2. Behavioral Analytics, Remote Testing & A/B Testing',
        content:
          '• Behavioral Analytics (Google Analytics, heatmaps, clickstream): Đo lường hành vi thực tế ở quy mô lớn — cho biết CÁI GÌ đang xảy ra (vd: 60% user thoát ở bước thanh toán), nhưng KHÔNG giải thích được TẠI SAO.\n• Remote Unmoderated Testing: Người dùng tự làm test tại nhà qua công cụ ghi màn hình/giọng nói mà không có Moderator ngồi cạnh (tiết kiệm, tiếp cận rộng nhưng không hỏi đào sâu ngay được).\n• A/B Testing: Chia ngẫu nhiên người dùng thành 2 nhóm xem phiên bản A và B (thường chỉ đổi 1 yếu tố) để so sánh hiệu quả/tỷ lệ chuyển đổi.\n• Preference Testing: Hỏi trực tiếp người dùng thích phương án A hay B hơn.',
      },
      {
        id: 'wdu-ch5-sec3',
        type: 'exam_tip',
        title: '3. Bẫy thi kinh điển MOOC 5',
        content:
          '• Bẫy 1 (Response Rate): Tỷ lệ phản hồi CAO từ một mẫu nhỏ (high response rate from a small sample) TỐT HƠN tỷ lệ phản hồi thấp từ mẫu lớn, vì nó giảm thiểu Nonresponse Bias.\n• Bẫy 2 (Analytics vs. Qualitative): Web analytics chỉ trả lời được "What/How many", muốn biết "Why" phải kết hợp phỏng vấn hoặc usability testing.\n• Bẫy 3 (Sampling Frame): Chọn sai kênh phát khảo sát (vd: khảo sát người cao tuổi nhưng chỉ phát link trên TikTok) là lỗi Coverage Error.',
      },
    ],
  },
];
