import type { Chapter } from '../../../types/study';

export const wduChapters: Chapter[] = [
  {
    id: 'wdu-ch1',
    order: 1,
    title: 'MOOC 1: Principles, Perception & Heuristic Evaluation',
    summary: '4 yếu tố UX, cách mắt & não người dùng hoạt động, và 10 nguyên tắc Heuristic (dễ hiểu kèm ví dụ).',
    sections: [
      {
        id: 'wdu-ch1-sec1',
        type: 'concept',
        title: '1. UX là gì? (Hiểu đơn giản trong 30 giây)',
        content:
          'UX là toàn bộ cảm giác của người dùng: từ lúc tìm tải app, lúc đang xài, cho tới lúc app hư cần sửa. (Không cần bằng tâm lý học vẫn làm UX được!).\n\n4 yếu tố của UX tốt:\n• Value (Có ích không?): App có giải quyết đúng vấn đề của mình không?\n• Usability (Có dễ xài không?): Bấm có mượt, dễ hiểu, ít lỗi không?\n• Adoptability (Có dễ bắt đầu không?): Có dễ tìm thấy, tải về, đăng ký không?\n• Desirability (Có thích không?): Nhìn có đẹp, có cảm tình muốn xài không?\n\nQuy trình làm UX (Iterative Design / Spiral Model):\n• Design → Build → Assess (lặp đi lặp lại). Châm ngôn: "Fail early and often" — sai sớm ở bản vẽ tay còn hơn sai lúc code xong.\n• Reification = biến ý tưởng trong đầu thành thứ sờ/nhìn thấy được (bản vẽ, prototype).\n• Sketching (Phác thảo): Không cần vẽ đẹp! Giai đoạn nghĩ ý tưởng cứ vẽ thật nhiều, đừng dừng lại ngay khi vừa cạn ý tưởng đầu.',
      },
      {
        id: 'wdu-ch1-sec2',
        type: 'concept',
        title: '2. Mắt nhìn & Não nhớ thế nào? (Hay hỏi trắc nghiệm)',
        content:
          '• Vùng nhìn rõ của mắt (Central vision): Chỉ rộng có 5° thôi!\n• Cách đọc web: Mắt lướt theo hình chữ F (đọc kỹ dòng trên, lướt dọc mép trái).\n• Pop-out effect: Cái gì khác màu/khác kiểu hẳn xung quanh thì mắt thấy ngay (như nút Đỏ nổi trên nền Trắng).\n• Trí nhớ ngắn hạn (Short-term memory): Chỉ nhớ được khoảng 7 món (7 ± 2) trong vài giây → Vì vậy menu/danh sách lựa chọn phải NGẮN, dài quá là quên đầu quên đuôi!\n• Trí nhớ dài hạn & Schema: Schema là "kinh nghiệm có sẵn trong đầu" (vd: thấy icon thùng rác là biết nút Xóa). Dùng giao diện quen thuộc giúp user xài được ngay. Khả năng nhớ lại phụ thuộc vào: độ gắn kết, tần suất dùng, và mới dùng gần đây (KHÔNG phụ thuộc việc thông tin đó đúng hay sai).',
      },
      {
        id: 'wdu-ch1-sec3',
        type: 'comparison',
        title: '3. Mấy từ tiếng Anh dễ lộn (Đọc ví dụ là nhớ liền)',
        content:
          '• Affordance vs. Signifier:\n  - Affordance = Cái đó LÀM ĐƯỢC GÌ (cái nút sinh ra để bấm).\n  - Signifier = DẤU HIỆU CHỈ CHỖ BẤM (chữ "Bấm vào đây", link gạch chân).\n• Gulf of Execution vs. Gulf of Evaluation:\n  - Gulf of Execution = "Muốn làm mà KHÔNG BIẾT BẤM ĐÂU" (tìm không ra nút).\n  - Gulf of Evaluation = "Bấm rồi mà KHÔNG BIẾT XONG CHƯA" (không thấy thông báo gì).\n• Feedback vs. Constraints:\n  - Feedback = Hệ thống báo lại kết quả (loading xoay xoay, hiện "Đã lưu!").\n  - Constraints = Khóa bớt nút không hợp lệ để user đỡ bấm nhầm.\n• Conceptual Model: Hình dung trong đầu user về cách app chạy, giúp họ đoán trước bấm nút này sẽ ra gì.\n• 6 bước hành động (Norman): Muốn làm (Intention) → Chọn cách (Select) → Bấm (Execute) → Nhìn màn hình (Perceive) → Hiểu (Interpret) → Đánh giá xong chưa (Evaluate).',
      },
      {
        id: 'wdu-ch1-sec4',
        type: 'exam_tip',
        title: '4. 10 Nguyên tắc Nielsen & Mẹo chọn đáp án nhanh',
        content:
          '• 100ms (0.1 giây): Phản hồi nhanh hơn 100ms = user thấy "tức thì".\n• Hiện mã lỗi "Error 0x8004" = Vi phạm Match between system and the real world (nói tiếng người thay vì tiếng máy).\n• Có nút Undo / Redo = User control and freedom (lỡ bấm nhầm còn quay lại được).\n• Check lỗi ngay khi đang gõ / Hỏi "Chắc chắn xóa?" = Error prevention (ngăn lỗi trước khi xảy ra).\n• Gợi ý sẵn / Xem gần đây = Recognition over recall (nhìn là nhận ra, khỏi bắt nhớ).\n• Phím tắt (Ctrl+C, Ctrl+V) = Flexibility and efficiency of use.\n• Giao diện tối giản = Bỏ bớt rác để user dễ tìm cái họ cần.\n• Tài liệu Help & Docs = Ngắn, tìm kiếm được, hướng dẫn từng bước theo việc của user (KHÔNG viết theo kiểu kỹ thuật của dev).',
      },
    ],
  },
  {
    id: 'wdu-ch2',
    order: 2,
    title: 'MOOC 2: Understanding User Needs (UX Research)',
    summary: 'Cách đi hỏi & quan sát người dùng để biết họ cần gì, và cách gom ghi chú bằng Affinity Wall.',
    sections: [
      {
        id: 'wdu-ch2-sec1',
        type: 'concept',
        title: '1. Khi nào đi tìm hiểu người dùng & Chọn câu hỏi vừa tầm',
        content:
          '• Khi nào làm? Làm TRƯỚC khi thiết kế app mới hoặc TRƯỚC khi thiết kế lại app cũ (KHÔNG phải để so sánh bản A hay B đẹp hơn).\n• Định tính (Qualitative) vs. Định lượng (Quantitative):\n  - Định tính = Hỏi "Tại sao?", phỏng vấn trò chuyện để hiểu sâu.\n  - Định lượng = Đếm số liệu lớn, thống kê bao nhiêu %.\n• Chọn phạm vi câu hỏi (Scoping — rất hay ra thi!):\n  - Câu hỏi nghiên cứu nhỏ phải VỪA ĐỦ CỤ THỂ (không quá rộng như "cả Microsoft", không quá nhỏ như "1 nút lẻ").\n  - Ví dụ ĐÚNG hay thi: "Tính năng kiểm tra chính tả của Word", "Nút bật/tắt của thiết bị", "Giao diện làm quiz của Coursera", "Người học khóa này muốn gì".',
      },
      {
        id: 'wdu-ch2-sec2',
        type: 'concept',
        title: '2. Cách đi phỏng vấn & quan sát người dùng',
        content:
          '• Phỏng vấn bán cấu trúc (Semi-structured): Gặp riêng từng người, có sẵn câu hỏi khung nhưng linh hoạt hỏi thêm ngoài kịch bản (giống "chơi nhạc Jazz" — ứng biến theo câu trả lời).\n• Sắp xếp buổi phỏng vấn chuẩn: Đúng người dùng + Đúng nơi họ hay xài + Đúng lúc họ hay xài.\n• Mở đầu buổi phỏng vấn: Giới thiệu mục tiêu, thời gian dự kiến, cam kết bảo mật (KHÔNG cần kể có bao nhiêu người khác tham gia, và KHÔNG kể chuyện của người khác).\n• Cách đặt câu hỏi: Hỏi câu mở về trải nghiệm thật gần nhất (vd: "Kể lại lần gần nhất bạn dùng GPS..."). TRÁNH câu hỏi dẫn dắt/phán xét/Yes-No (như "Có phải bạn không biết nút Undo nên làm không được đúng không?").\n• Nếu người được phỏng vấn xúc động/buồn: Ghi nhận cảm xúc và đề nghị nghỉ giải lao.\n• Quan sát (Observation) + Think-Aloud: Nhìn chỗ họ ở, chỗ họ khựng lại, và nhắc khéo họ nói thành tiếng suy nghĩ trong đầu.',
      },
      {
        id: 'wdu-ch2-sec3',
        type: 'exam_tip',
        title: '3. Ghi chú & Affinity Wall (Bẫy thi hay gặp)',
        content:
          '• Bẫy số 1: Khi phỏng vấn, hãy để ý nhất những câu trả lời BẤT NGỜ / NGOÀI DỰ ĐOÁN (surprising or unexpected) — đừng chỉ đi tìm câu trả lời đúng ý mình!\n• Ghi chú (Notes): Không có 1 cách ghi chú duy nhất nào là chuẩn tuyệt đối. Nhưng khi viết Affinity Note (giấy nhớ) thì: mỗi tờ 1 ý cụ thể tự hiểu được (~1 tờ/phút), KHÔNG viết giải thích dài dòng.\n• Affinity Wall: Gom các tờ giấy nhớ có ý giống nhau thành từng nhóm (clustering) để rút ra vấn đề chính ("Condensing information is understanding").\n• Quy tắc làm Affinity Wall: Không bắt buộc dán lên tường thật (dán bàn/online đều được); cứ mạnh dạn dời giấy đổi nhóm khi thấy hợp lý hơn; tờ nhãn đặt tên nhóm phải tóm gọn được hết ý của cả nhóm bên dưới.',
      },
    ],
  },
  {
    id: 'wdu-ch3',
    order: 3,
    title: 'MOOC 3: Evaluating Designs with Users (User Testing)',
    summary: 'Cách tổ chức một buổi cho người dùng xài thử sản phẩm, cách viết đề bài test và viết báo cáo lỗi.',
    sections: [
      {
        id: 'wdu-ch3-sec1',
        type: 'concept',
        title: '1. Hai kiểu User Test & Đo những gì?',
        content:
          '• Formative Test (Test tìm lỗi): Làm lúc đang thiết kế để tìm xem user vấp chỗ nào rồi sửa ngay. Quan trọng nhất là ghi lại các sự cố (Critical Incidents) và hiểu TẠI SAO user làm được hay thất bại.\n• Benchmark Test (Test chấm điểm): Làm để chứng minh con số cụ thể (vd: "99% bác sĩ làm xong trong dưới 1 phút").\n• Dữ liệu thu được: Tỉ lệ xong task, thời gian làm (chỉ số khách quan), sự cố & lời kể (định tính). KHÔNG hỏi "Expected purchase price" (giá muốn mua) trong user test!',
      },
      {
        id: 'wdu-ch3-sec2',
        type: 'concept',
        title: '2. Tuyển người, Viết Task & Điều phối buổi Test',
        content:
          '• Recruiting criteria = Tiêu chuẩn chọn/loại người test (vd: hỏi tuần rồi học mấy tiếng = lọc theo hành vi Behavioral). Diversity criteria = Tiêu chuẩn cho đa dạng người.\n• Viết đề bài (Test Task) cho người test làm:\n  - Phải thực tế và kiểm chứng được xong hay chưa (tránh viết mơ hồ kiểu "tìm khóa học nào bạn thấy thú vị").\n  - CẤM dẫn dắt ("leads the witness"): Không chỉ từng bước bấm nút nào, không dùng tên nhãn UI (như "Shopping Cart") kẻo lộ đáp án.\n  - Xếp task từ DỄ đến KHÓ để người test tự tin dần.\n• Vai trò Moderator (Người điều phối): Trung lập, không nhắc bài, không báo "Bạn làm xong rồi" — để người test TỰ BÁO khi nào họ nghĩ mình đã xong!\n• Phòng test & Máy test: Chỉ cần yên tĩnh, riêng tư (không cần phòng chuyên dụng). Dùng chung 1 máy của lab thì nhớ xóa cache/data người trước (không cần check laptop riêng của họ).',
      },
      {
        id: 'wdu-ch3-sec3',
        type: 'exam_tip',
        title: '3. Bảng hỏi, Đạo đức & Báo cáo kết quả (Bẫy thi)',
        content:
          '• Bảng hỏi: Pre-test KHÔNG bắt buộc mọi lúc. SUS dùng để đo mức độ dễ dùng theo cảm nhận (Perceived usability). Buổi Debrief (nói chuyện cuối giờ) KHÔNG hỏi tuổi tác/giới tính.\n• Biases dễ gặp: Demand characteristics = người test hay nói nịnh cho vừa lòng mình. Confirmation bias = mình chỉ tin cái mình muốn → khắc phục bằng cách nhờ bên thứ 3 trung lập đi test.\n• Đạo đức: Người test là ĐỐI TÁC cùng tìm lỗi (ta đang test app, không test trí thông minh của họ). Informed Consent = giải thích rõ mục đích & quyền rút lui.\n• User Test Report: Thường có 5–10 phát hiện chính + số liệu nền. Mỗi lỗi gồm 4 món: Mô tả + Mức độ nặng (Severity — chính UX Researcher tự chấm, KHÔNG đùn cho PO!) + Bằng chứng (vẫn phải quay màn hình dù ghi chú kỹ) + Đề xuất sửa.\n• CẤM TUYỆT ĐỐI: Không bao giờ ghi tên thật người tham gia vào báo cáo.',
      },
    ],
  },
  {
    id: 'wdu-ch4',
    order: 4,
    title: 'MOOC 4: UX Design — From Concept to Prototype',
    summary: 'Lên ý tưởng, vẽ Personas/Storyboard, phân biệt Input/Output và làm Prototype từ thô (Lo-fi) đến thật (Hi-fi).',
    sections: [
      {
        id: 'wdu-ch4-sec1',
        type: 'concept',
        title: '1. Lên ý tưởng (Ideation), Personas & Storyboard',
        content:
          '• Tư duy thiết kế: Designer không chỉ làm cho đẹp, và thường phải định hình lại đề bài (reframe). "Design space" = tập hợp các cách giải quyết khác nhau. Viết kế hoạch kinh doanh (business plan) KHÔNG phải việc của designer.\n• Ideation (Lên ý tưởng): Diễn ra liên tục suốt dự án. Càng nhiều ý tưởng nhanh càng tốt (Brainstorming, Mind-mapping, Sketching — bản vẽ cần nhanh, dễ bỏ, KHÔNG cần trau chuốt). Tradeoff analysis là bước chấm điểm chọn lọc, KHÔNG phải ideation.\n• QOC Framework: Questions (Câu hỏi) – Options (Phương án) – Criteria (Tiêu chí chọn).\n• Personas (Chân dung user): Phải dựa trên nghiên cứu thật (không bịa). Số lượng persona = số nhóm người dùng mục tiêu tìm ra từ nghiên cứu (khớp câu C!). Tập trung vào nhu cầu, rào cản và động lực.\n• Scenarios & Storyboards: Scenario gồm Agent, Actions, Goals, Events (KHÔNG gồm Location). Storyboard là vẽ truyện tranh để nhìn rõ bối cảnh xung quanh & quan hệ nhiều người.',
      },
      {
        id: 'wdu-ch4-sec2',
        type: 'concept',
        title: '2. Input / Output & Các loại Prototype',
        content:
          '• Input (Đầu vào):\n  - User-entered (Người dùng tự nhập): Gõ chữ, chọn lịch, bật công tắc, nói, CHỤP ẢNH BẰNG CAMERA.\n  - Passive (Hệ thống tự lấy ngầm): GPS, thời tiết, số bước chân, dữ liệu lịch có sẵn.\n• Output (Đầu ra): Pull (user tự mở xem khi cần) vs. Push (app tự đẩy thông báo đúng lúc). Kênh output: Nhìn (Visual), Nghe (Audio), Rung/Chạm (Tactile) — KHÔNG có Mùi (Olfactory).\n• Wireframe: Bản phác thảo khung sườn & điều hướng — KHÔNG dùng để soi màu sắc đẹp xấu hay sắp xếp thứ tự chữ.\n• Lo-fi Prototype (Bản mẫu giấy/thô): Làm nhanh, rẻ, KHÔNG cần giống thật (realistic), KHÔNG cần làm hết cả app. Test Lo-fi thường cần 2 người (1 người hỏi, 1 người lật giấy giả làm máy).\n• Hi-fi Prototype: Tốn công hơn, user tự bấm được không cần người chỉ, dùng làm tài liệu cho dev code.\n• Wizard of Oz: Người đứng sau giả lập làm hệ thống thông minh (rất hợp cho AI/giọng nói, không phải tối ưu cho app màn hình thường).',
      },
      {
        id: 'wdu-ch4-sec3',
        type: 'exam_tip',
        title: '3. Defaults & Mấy câu bẫy chắc chắn gặp (MOOC 4)',
        content:
          '• Defaults (Giá trị mặc định): Cực kỳ quan trọng vì user rất lười đổi lại mặc định!\n• Xã hội & Công nghệ: Social determinists (nhu cầu xã hội quyết định dùng công nghệ nào) vs. Technical determinists (tính chất công nghệ tạo ra hệ quả).\n• 4 câu tủ MOOC 4 nhớ nằm lòng:\n  1. Ảnh chụp bằng camera = User-entered input (KHÔNG phải passive input).\n  2. Bao nhiêu Personas? = Khớp với số nhóm người dùng mục tiêu (classes of target users).\n  3. Lo-fi prototype KHÔNG cần giống thật và KHÔNG cần cover hết hệ thống.\n  4. Gulf of Execution (không biết bấm đâu) vs. Gulf of Evaluation (bấm rồi không biết xong chưa).',
      },
    ],
  },
  {
    id: 'wdu-ch5',
    order: 5,
    title: 'MOOC 5: UX Research at Scale (Surveys, Analytics & Testing)',
    summary: 'Làm khảo sát (Survey) không bị sai số, viết câu hỏi chuẩn, đọc Analytics và chạy A/B Testing / Remote Testing.',
    sections: [
      {
        id: 'wdu-ch5-sec1',
        type: 'concept',
        title: '1. Khảo sát (Surveys) & 4 loại lỗi hay thi nhất',
        content:
          '• Survey mạnh nhất ở chỗ: Mô tả ý kiến của một nhóm đông người (không mạnh để hiểu "tại sao"). Phải chốt mục tiêu UX trước rồi mới làm survey.\n• 4 loại lỗi khảo sát (Nhớ từng từ khóa):\n  1. Coverage Error: Chọn sai nơi phát khảo sát nên bỏ sót nhóm người cần hỏi (vd: hỏi người già nhưng chỉ đăng link trên app game trẻ con).\n  2. Sampling Error: Sai số tự nhiên do chỉ hỏi một nhóm mẫu nhỏ thay vì hỏi hết tất cả mọi người.\n  3. Nonresponse Error: Nhiều người từ chối trả lời làm kết quả bị lệch.\n  4. Measurement Error: Câu hỏi viết khó hiểu/hai nghĩa khiến user chọn sai ý.\n• Mẹo vàng về Response Rate: Tỷ lệ trả lời CAO từ mẫu NHỎ TỐT HƠN tỷ lệ trả lời thấp từ mẫu lớn!\n• Social Desirability Bias: Phỏng vấn trực tiếp dễ bị lệch vì người trả lời muốn tỏ ra "đẹp mặt/ngoan" trước mặt người hỏi.',
      },
      {
        id: 'wdu-ch5-sec2',
        type: 'concept',
        title: '2. Chọn mẫu & Cách viết câu hỏi khảo sát chuẩn',
        content:
          '• Probability Sample = Ai trong nhóm mục tiêu cũng có cơ hội được chọn. Sampling Frame = Danh sách để bốc mẫu (email công ty, log user — Twitter KHÔNG phải sampling frame chuẩn).\n• Social Exchange Theory: Người ta làm survey dựa vào niềm tin. Làm survey ngắn là "giảm gánh nặng", tặng quà trước như món quà sẽ hiệu quả hơn trả tiền thật to.\n• Cách viết câu hỏi:\n  - Viết đơn giản, dễ hiểu (đừng cố viết kiểu hàn lâm), mỗi câu 1 ý.\n  - Câu hỏi Nominal (không thứ tự, vd chọn màu): Nên đảo ngẫu nhiên thứ tự đáp án; hạn chế "chọn nhiều đáp án" (select all that apply).\n  - Câu hỏi Ordinal (có thứ tự): Thang đo 2 cực (Bipolar: Rất thích ↔ Rất ghét) thì câu hỏi cũng phải nhắc cả 2 cực ("thích hay ghét"). Tránh dùng từ mơ hồ ("thường xuyên"); tránh kiểu "Đồng ý / Không đồng ý" vì user hay bấm bừa "Đồng ý" (Acquiescence bias).\n  - Câu hỏi Mở (Open-ended): Khó phân tích nhất & hay bị bỏ qua nhưng rất có giá trị; đừng nhét sau mọi câu hỏi.\n  - Nút "Don\'t Know": Chỉ dùng khi hỏi về trí nhớ (recall), đừng dùng cho câu hỏi ý kiến.',
      },
      {
        id: 'wdu-ch5-sec3',
        type: 'exam_tip',
        title: '3. Analytics, A/B Testing & Remote Testing (MOOC 5)',
        content:
          '• Behavioral Analytics (Clickstream, Heatmaps): Cho biết CÁI GÌ đang xảy ra (vd 60% thoát ở trang giỏ hàng), nhưng KHÔNG biết TẠI SAO.\n• A/B Testing: Chia 2 nhóm dùng bản A và B (chỉ đổi đúng 1 thứ) để đo tỷ lệ chuyển đổi (Conversion rate). Preference testing = hỏi thẳng user thích A hay B hơn.\n• UX Maturity: Giai đoạn đầu tiên công ty nhận ra mình có vấn đề UX là "Recognized".\n• Remote Testing (Test từ xa): Rất hợp khi người test ở xa nhiều nơi và thời gian gấp.\n  - Remote Moderated (có người dẫn): Dùng khi cần hỏi vặn/thảo luận.\n  - Remote Unmoderated (tự làm): Test được rất đông người nhanh, nhưng không hỏi lại ngay lúc user khựng được.\n• Báo cáo cho sếp/team: Đừng viết báo cáo dài dằng dặc ít ai đọc — hãy mời họ xem trực tiếp hoặc gửi video ngắn mấy chỗ user vấp!',
      },
    ],
  },
];
