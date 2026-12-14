import type { Chapter } from '../../../types/study';

export const wduChapters: Chapter[] = [
  {
    id: 'wdu-ch1',
    order: 1,
    title: 'MOOC 1: Principles, Perception & Heuristic Evaluation',
    summary:
      'Giải thích rõ ràng từng khái niệm: 4 yếu tố UX, Quy trình lặp, Cách mắt & não hoạt động, Norman Stages of Action, Affordance vs. Signifier và 10 Nielsen Heuristics.',
    sections: [
      {
        id: 'wdu-ch1-sec1',
        type: 'concept',
        title: '1. UX là gì và 4 yếu tố tạo nên UX tốt',
        content:
          'Nhiều người hay nhầm **UX (User Experience)** chỉ là làm giao diện đẹp, hoặc chỉ tính lúc người dùng đang mở app. Thực tế, **UX là toàn bộ trải nghiệm** của một người: từ lúc họ nghe nói tới sản phẩm, tìm tải/mua về, lúc đang bấm sử dụng, cho đến lúc gặp lỗi cần bảo hành/hỗ trợ.\n\n**4 yếu tố cốt lõi để đánh giá một sản phẩm có UX tốt hay không:**\n- **Value (Giá trị):** Sản phẩm có thực sự giải quyết đúng vấn đề của người dùng không? *(Ví dụ: App đặt xe có giúp bạn gọi được xe nhanh hơn đứng vẫy ngoài đường không?)*\n- **Usability (Tính khả dụng):** App có dễ học, dễ bấm, ít gây nhầm lẫn không? *(Ví dụ: Người mới mở Grab lần đầu có tự đặt được chuyến xe không?)*\n- **Adoptability (Khả năng tiếp nhận):** Người dùng có dễ dàng tìm thấy, tải về, cài đặt và bắt đầu sử dụng không? *(Ví dụ: App bắt xác minh 10 bước mới cho vào xem thử → Adoptability kém).* \n- **Desirability (Sự hấp dẫn):** Sản phẩm có tạo cảm giác thích thú, tin tưởng, đẹp mắt để người ta muốn dùng lại không?\n\n*(Lưu ý nhỏ hay thi: Bạn **không cần bằng tâm lý học** vẫn học và làm UX tốt được!)*',
      },
      {
        id: 'wdu-ch1-sec2',
        type: 'concept',
        title: '2. Quy trình thiết kế lặp (Iterative Design) & Phác thảo (Sketching)',
        content:
          'Làm UX không phải ngồi vẽ một lần là xong ngay (**Waterfall**), mà phải đi theo **mô hình xoắn ốc (Spiral Model)** — tức là lặp đi lặp lại 3 bước: **Design (Thiết kế) → Build (Làm bản mẫu) → Assess (Kiểm tra/Đánh giá)**.\n\n- **Tại sao phải "Fail early and often"?** Sai ở lúc vẽ nháp trên giấy chỉ mất 5 phút sửa; sai khi lập trình viên đã code xong thì tốn hàng tuần để đập đi làm lại. Vì vậy hãy thử nghiệm và phát hiện cái sai càng sớm càng tốt.\n- **Reification (Hiện thực hóa):** Là việc biến ý tưởng mơ hồ trong đầu bạn thành một thứ cụ thể nhìn thấy/chạm vào được (như bản vẽ giấy hoặc prototype).\n- **Sketching (Phác thảo):** Theo Bill Buxton, phác thảo là trung tâm của tư duy thiết kế. Bạn **không cần vẽ đẹp**, chỉ cần vẽ khung vuông, mũi tên, chữ viết. Ở giai đoạn nghĩ ý tưởng (*generation*), mục tiêu là vẽ ra **thật nhiều phương án khác nhau** — và **đừng dừng lại** ngay lần đầu vừa cạn ý tưởng, vì những ý hay nhất thường xuất hiện sau khi bạn ép mình nghĩ thêm.',
      },
      {
        id: 'wdu-ch1-sec3',
        type: 'concept',
        title: '3. Cách mắt nhìn & não bộ ghi nhớ (Visual Perception & Memory)',
        content:
          'Hiểu cách mắt và não hoạt động giúp bạn thiết kế màn hình dễ nhìn hơn:\n\n- **Vùng nhìn rõ (Central Vision) chỉ rộng ~5°:** Mắt người chỉ đọc rõ chữ ở một điểm rất nhỏ ngay chính giữa, xung quanh đều bị mờ. Vì vậy thông tin quan trọng phải đặt đúng chỗ người dùng đang nhìn.\n- **Mẫu quét chữ F (F-shaped pattern):** Khi vào một trang web có nhiều chữ, mắt người thường đọc ngang dòng đầu tiên, lướt ngang ngắn hơn ở đoạn thứ hai, rồi quét dọc theo mép bên trái.\n- **Hiệu ứng nổi bật (Pop-out effect):** Một vật có màu sắc hoặc hình dạng khác hẳn xung quanh sẽ đập vào mắt ngay lập tức *(vd: nút "Mua ngay" màu cam trên nền trắng)*. Các đặc điểm mắt xử lý nhanh nhất ở bước đầu gọi là **primitive visual features** (góc giao, độ tương phản, chuyển động — lưu ý **Proximity** thuộc nhóm Gestalt xử lý sau).\n- **Trí nhớ ngắn hạn (Short-term memory):** Chỉ giữ được khoảng **7 mục (7 ± 2)** và quên sạch sau **vài giây** nếu không nhẩm lại. *Ứng dụng:* Đừng làm menu hay danh sách quá dài, nếu không tới cuối danh sách là người dùng quên mất mấy mục đầu!\n- **Trí nhớ dài hạn & Schema:** **Schema** là mạng lưới kinh nghiệm đã có sẵn trong đầu *(vd: thấy hình cái thùng rác là biết nút Xóa)*. Thiết kế theo chuẩn chung và ẩn dụ (**Consistency & Metaphor**) giúp người dùng dùng được app ngay mà không cần học lại. Khả năng nhớ lại phụ thuộc vào **độ gắn kết, tần suất dùng, và mới dùng gần đây** (không phụ thuộc thông tin đó đúng hay sai).',
      },
      {
        id: 'wdu-ch1-sec4',
        type: 'comparison',
        title: '4. Norman: 6 bước hành động, Gulfs, Affordance & Signifier',
        content:
          'Don Norman chia hành động của một người khi dùng sản phẩm thành **6 bước liên tiếp** (hay hỏi thứ tự):\n1. **Forming the Intention** (Muốn làm gì: *muốn xóa ảnh*)\n2. **Selecting the Action** (Chọn cách làm: *tìm nút Xóa*)\n3. **Executing the Action** (Thực hiện: *bấm vào nút*)\n4. **Perceiving the State of the World** (Nhìn thấy gì xảy ra: *thấy hộp thoại hiện lên*)\n5. **Interpreting the State** (Hiểu nó nghĩa là gì: *nó hỏi xác nhận*)\n6. **Evaluating the Outcome** (Đánh giá xem đạt mục tiêu chưa: *ảnh đã biến mất*)\n\n| Thuật ngữ | Giải thích dễ hiểu | Ví dụ thực tế |\n| :--- | :--- | :--- |\n| **Gulf of Execution** | Khoảng cách thực thi: Muốn làm nhưng **không biết bấm đâu / làm cách nào**. | Muốn đổi mật khẩu nhưng tìm mãi không thấy chỗ cài đặt. |\n| **Gulf of Evaluation** | Khoảng cách đánh giá: Đã bấm rồi nhưng **không biết app đã làm được chưa**. | Bấm "Lưu" mà màn hình đứng im, không báo "Đã lưu!". |\n| **Affordance** | Đặc tính hình dáng gợi ý vật đó **làm được gì**. | Cái nút nổi khối gợi ý "bấm được", thanh trượt gợi ý "kéo được". |\n| **Signifier** | Dấu hiệu bằng chữ hoặc hình chỉ rõ **bấm ở đâu và chuyện gì sẽ xảy ra**. | Chữ "Click here", dòng link gạch chân màu xanh, icon mũi tên. |\n| **Feedback** | Phản hồi ngay sau khi user thao tác để báo hệ thống đã nhận lệnh. | Nút đổi màu khi bấm, vòng xoay loading, tiếng "tinh" khi chuyển khoản. |\n| **Constraints** | Giới hạn các thao tác hợp lệ theo trạng thái hiện tại để tránh bấm sai. | Làm mờ (disable) nút "Thanh toán" khi giỏ hàng đang trống. |\n| **Conceptual Model** | Hình dung trong đầu user về cách hệ thống vận hành, giúp họ **đoán trước kết quả** của hành động chưa từng thử. | Biết kéo file vào biểu tượng Thùng rác là file sẽ bị xóa. |',
      },
      {
        id: 'wdu-ch1-sec5',
        type: 'exam_tip',
        title: '5. 10 Nguyên tắc Heuristic của Nielsen (Kèm ví dụ thi)',
        content:
          '**Heuristic Evaluation** là việc chuyên gia UX tự rà soát giao diện dựa trên 10 nguyên tắc của Jakob Nielsen để bắt lỗi sớm **trước khi** mất tiền thuê người dùng thật đi test. Bộ 10 nguyên tắc này gọn nhẹ (dạy được trong vài giờ), dùng được cho mọi nền tảng, nhưng **không phải** danh sách chi tiết bắt buộc mọi nút phải vẽ thế nào.\n\n**Các nguyên tắc và tình huống hay ra thi nhất:**\n- **Visibility of system status:** Hệ thống phải phản hồi kịp thời. Để user thấy phản hồi là **"tức thì" (instantaneous)**, thời gian trễ tối đa là **100 milliseconds (0.1 giây)**.\n- **Match between system and the real world:** Dùng ngôn ngữ đời thường quen thuộc. Nếu hiện mã lỗi kiểu `"Error 0x80040115"` cho người dùng phổ thông là vi phạm nguyên tắc này.\n- **User control and freedom:** Người dùng hay học bằng cách thử-và-sai, nên phải có nút **Undo / Redo / Cancel** để lỡ bấm nhầm còn quay lại.\n- **Error prevention:** Ngăn lỗi trước khi xảy ra — ví dụ: kiểm tra email hợp lệ **ngay lúc đang gõ** (*in-process feedback*) hoặc hiện hộp thoại *"Bạn chắc chắn muốn xóa?"*.\n- **Recognition rather than recall:** Hiển thị sẵn để người dùng nhận ra thay vì bắt nhớ — ví dụ: danh sách *"Đã xem gần đây"*, hoặc giao diện thao tác trực tiếp (*direct manipulation*).\n- **Flexibility and efficiency of use:** Hỗ trợ **phím tắt (keyboard accelerators)** để người dùng quen thao tác cực nhanh.\n- **Aesthetic and minimalist design:** Bỏ thông tin thừa gây nhiễu để user dễ tìm đúng thứ họ cần.\n- **Help and documentation:** Phải ngắn gọn, tìm kiếm được, hướng dẫn từng bước theo công việc của user — **KHÔNG** viết theo góc nhìn kỹ thuật của lập trình viên.',
      },
    ],
  },
  {
    id: 'wdu-ch2',
    order: 2,
    title: 'MOOC 2: Understanding User Needs (UX Research)',
    summary:
      'Giải thích rõ ràng cách nghiên cứu nhu cầu người dùng: Định tính vs. Định lượng, Scoping câu hỏi, Phỏng vấn bán cấu trúc, Quan sát và Affinity Wall.',
    sections: [
      {
        id: 'wdu-ch2-sec1',
        type: 'concept',
        title: '1. User Needs Assessment là gì & Chọn phạm vi câu hỏi (Scoping)',
        content:
          '**User Needs Assessment** (Đánh giá nhu cầu người dùng) là bước đi tìm hiểu xem người dùng thực sự muốn gì, đang làm việc ra sao và gặp khó khăn gì **TRƯỚC khi** bắt tay vào thiết kế sản phẩm mới hoặc thiết kế lại (re-design) sản phẩm cũ. *(Lưu ý: Bước này KHÔNG dùng để so sánh xem bản thiết kế A hay B tốt hơn — việc đó thuộc về A/B testing hoặc user testing).*\n\n**Định tính (Qualitative) vs. Định lượng (Quantitative):**\n- **Định tính:** Hỏi *"Tại sao?"* và *"Như thế nào?"* qua phỏng vấn, quan sát (mẫu nhỏ nhưng hiểu rất sâu, giúp nảy ra giả thuyết và giải thích nguyên nhân).\n- **Định lượng:** Đo đếm bằng con số trên số đông (bao nhiêu %, bao nhiêu lượt bấm).\n\n**Cách chọn phạm vi câu hỏi nghiên cứu (Scoping — rất hay thi!):**\nMột dự án nghiên cứu nhỏ cần câu hỏi **vừa đủ cụ thể** — không quá khổng lồ (*"cải thiện cả tập đoàn Microsoft"*), cũng không quá vụn vặt (*"1 nút bấm trong câu hỏi này"*).\n- **Ví dụ ĐÚNG hay ra thi:**\n  - *Những vấn đề người dùng gặp khi dùng tính năng kiểm tra chính tả của Microsoft Word?*\n  - *Nút bật/tắt của thiết bị đang dùng có thể thiết kế lại thế nào?*\n  - *Người dùng cảm thấy thế nào về giao diện làm quiz của Coursera?*\n  - *Người học khóa học này mong muốn nhận được gì?*',
      },
      {
        id: 'wdu-ch2-sec2',
        type: 'concept',
        title: '2. Phỏng vấn bán cấu trúc (Semi-structured Interview)',
        content:
          'Trong khóa này, phương pháp phỏng vấn chính được dạy là **Individual, in-person, semi-structured** (Phỏng vấn cá nhân, trực tiếp, bán cấu trúc).\n\n- **Bán cấu trúc là gì?** Bạn chuẩn bị trước một bộ câu hỏi khung (*Interview Protocol*), nhưng lúc nói chuyện thì **linh hoạt ứng biến** (giống như **chơi nhạc Jazz**), thấy người dùng kể chi tiết thú vị thì hỏi đào sâu thêm chứ không đọc máy móc từng câu theo thứ tự.\n- **Chuẩn bị buổi phỏng vấn:**\n  - Tuyển đúng người đang dùng hoặc sẽ dùng sản phẩm.\n  - Phỏng vấn tại **nơi** họ thường dùng sản phẩm và vào **thời điểm** họ thường dùng.\n  - Luôn giữ **Overarching Question** (câu hỏi bao trùm lớn nhất của dự án) trong đầu để không bị lạc đề.\n  - Phần **mở đầu** cần nói: mục tiêu buổi phỏng vấn, thời lượng dự kiến, cam kết bảo mật (KHÔNG cần kể có bao nhiêu người khác tham gia).\n  - Muốn thân thiện (*rapport*): trò chuyện nhỏ lúc đầu, lắng nghe, giữ tâm thế học hỏi — **KHÔNG** kể chuyện của người tham gia khác.\n- **Cách đặt câu hỏi chuẩn:**\n  - Dùng **câu hỏi mở** gợi lại trải nghiệm cụ thể gần nhất *(vd: "Bạn kể lại lần gần nhất bạn dùng GPS được không?")*.\n  - **TRÁNH câu hỏi tệ** vừa dẫn dắt (*leading*), vừa đóng (*Yes/No*), vừa phán xét *(vd: "Có phải vì bạn không biết tính năng Undo nên làm không xong đúng không?")*.\n  - Nếu người trả lời **xúc động/buồn**: Ghi nhận cảm xúc của họ và đề nghị nghỉ giải lao.\n- **Mẹo thi cực quan trọng:** Phải đặc biệt chú ý những câu trả lời **BẤT NGỜ / NGOÀI DỰ ĐOÁN (surprising or unexpected)**, thay vì chỉ chăm chăm tìm câu trả lời xác nhận điều mình nghĩ sẵn!',
      },
      {
        id: 'wdu-ch2-sec3',
        type: 'concept',
        title: '3. Quan sát (Observation), Think-Aloud & Affinity Wall',
        content:
          'Người dùng thường nhớ nhầm hoặc *"nói một đằng, làm một nẻo"*, nên ta phải kết hợp **Quan sát thực tế**:\n- **Quan sát gì?** Bối cảnh xung quanh họ, những lúc họ **khựng lại / bấm nhầm** (*pauses or missteps*), và lời họ buột miệng nhận xét.\n- **Think-Aloud Protocol:** Khi người dùng im lặng thao tác, hãy nhắc khéo bằng câu hỏi ngắn (*"Lúc này bạn đang nghĩ gì?"*) để họ nói thành tiếng suy nghĩ trong đầu.\n- **Cách ghi chú (Note-taking):** Không có một cách ghi chú duy nhất nào là đúng tuyệt đối, miễn sao ghi kịp ý chính.\n\n**Phân tích dữ liệu định tính bằng Affinity Wall:**\n1. **Trích xuất thành Affinity Notes:** Mỗi tờ giấy nhớ ghi **1 mẩu thông tin/trích dẫn/quan sát cụ thể** tự hiểu được khi đọc riêng lẻ (mục tiêu ~1 tờ/phút phỏng vấn). **Tránh** viết giải thích dài dòng lê thê.\n2. **Gom cụm (Clustering):** Dán các tờ có ý liên quan gần nhau (không bắt buộc phải dán lên tường thật — dán bàn hay làm online đều được). Hãy sẵn sàng **di chuyển giấy và đổi nhóm** khi thấy cách chia mới hợp lý hơn.\n3. **Đặt nhãn nhóm (Cluster Summary):** Viết một tờ nhãn mới tóm tắt trọn vẹn ý nghĩa của cả nhóm bên dưới — vừa bao quát được hết các tờ trong nhóm, vừa cụ thể và sâu sắc. Đúng như câu nói trong khóa: **"Condensing information is understanding"** *(Cô đọng thông tin chính là sự thấu hiểu)*.',
      },
    ],
  },
  {
    id: 'wdu-ch3',
    order: 3,
    title: 'MOOC 3: Evaluating Designs with Users (User Testing)',
    summary:
      'Giải thích rõ ràng cách chạy một buổi Usability Test: Formative vs. Benchmark, viết Task, vai trò Moderator, Đạo đức và User Test Report.',
    sections: [
      {
        id: 'wdu-ch3-sec1',
        type: 'concept',
        title: '1. Formative Testing vs. Benchmark Testing',
        content:
          'Sau khi có thiết kế hoặc prototype, ta cho người dùng thật bấm thử (**User Testing**) để xem họ có làm được các tác vụ ta thiết kế hay không.\n\n| Loại Test | Mục đích chính | Dữ liệu quan trọng nhất |\n| :--- | :--- | :--- |\n| **Formative Testing** | Chạy *trong lúc thiết kế* để tìm ra lỗi UX quan trọng nhất rồi sửa trước khi release. | **Critical Incidents** (các điểm user vấp/lỗi) và hiểu **tại sao** họ thành công hay thất bại (dữ liệu định tính). |\n| **Benchmark (Summative) Testing** | Chạy để **đo lường & chứng minh bằng con số** *(vd: 99% bác sĩ làm xong trong dưới 1 phút)*. | **Task completion rate** (tỉ lệ xong), **Task timing** (thời gian — chỉ số khách quan), tỉ lệ lỗi. |\n\n*(Lưu ý thi: User testing **KHÔNG** thu thập "Expected purchase price" — giá bán kỳ vọng!)*',
      },
      {
        id: 'wdu-ch3-sec2',
        type: 'concept',
        title: '2. Tuyển người (Recruiting) & Viết Test Task không mắc bẫy',
        content:
          '- **Recruiting criteria** là tiêu chuẩn lọc xem ai ĐƯỢC hoặc KHÔNG ĐƯỢC tham gia (vd: *"Tuần qua bạn học bao nhiêu giờ trên edX?"* → lọc theo hành vi **Behavioral**). **Diversity criteria** là yếu tố để mẫu người test đa dạng hơn.\n- **4 tiêu chuẩn của một Test Task tốt:**\n  1. **Realistic:** Giống tình huống thật ngoài đời.\n  2. **Verifiable:** Kiểm chứng được rõ ràng khi nào xong *(tránh viết mơ hồ kiểu "Tìm khóa học nào bạn thấy thú vị rồi xem thêm về nó" — không biết thế nào là xong)*.\n  3. **Doesn’t "lead the witness" (Không mớm lời):** Cấm chỉ từng bước kiểu *"Bấm nút Explore → Cuộn xuống..."* và cấm dùng tên nhãn giao diện (như *"Shopping Cart"*) trong đề bài.\n  4. **Không để hiểu nhiều nghĩa:** Rõ ràng để mọi người hiểu giống nhau.\n- **Thứ tự task:** Nên xếp từ **DỄ đến KHÓ** để người tham gia bớt căng thẳng và tự tin dần.\n- **Chuẩn bị phòng test:** Dùng chung 1 máy tính của lab thì nhớ **xóa cache, xóa dữ liệu của người trước, dùng cùng loại tài khoản** (không cần kiểm tra laptop cá nhân của họ). Phòng test chỉ cần **yên tĩnh, riêng tư, ít xao nhãng** (không nhất thiết phải là phòng chuyên dụng); nếu có nhiều stakeholder muốn xem thì nên dùng phòng lab có phòng quan sát riêng.',
      },
      {
        id: 'wdu-ch3-sec3',
        type: 'concept',
        title: '3. Vai trò Moderator, Bảng hỏi & Thiên kiến (Biases)',
        content:
          '- **Moderator (Người điều phối):** Là người chào hỏi, giao task và nói chuyện với người test suốt buổi.\n  - Nếu người test hỏi *"Mình bấm đúng chưa?"* → Phải **trung lập**, hỏi ngược lại: *"Bạn nghĩ điều gì sẽ xảy ra?"* (Think-Aloud).\n  - **KHÔNG** báo cho người test biết khi họ vừa đạt tiêu chí thành công; hãy dặn họ **TỰ BÁO khi nào họ nghĩ đã xong task** (nếu mình tự báo "xong rồi", ta vô tình tiết lộ thông tin cho họ).\n- **Bảng hỏi & Debrief:**\n  - **Pre-test questionnaire:** Không bắt buộc phải có trong mọi buổi test.\n  - **Post-test questionnaire (SUS, QUIS, PSSUQ):** Dùng để đo cảm nhận chủ quan (**Perceived usability**). Các bộ chuẩn này đáng tin cậy và chi phí không hề đắt đỏ.\n  - **Debrief (Phỏng vấn cuối buổi):** Hỏi lại chỗ user vừa vấp và cảm nhận chung — **KHÔNG** hỏi nhân khẩu học (tuổi, giới tính, bằng cấp).\n- **Đạo đức & Biases:**\n  - Người tham gia là **đối tác (partners)** cùng tìm lỗi app, **KHÔNG phải** đang bị thi xem có đủ thông minh dùng app không.\n  - **Informed Consent:** Giải thích rõ mục đích, quyền rút lui bất cứ lúc nào và dữ liệu dùng làm gì.\n  - **Demand characteristics:** Người test hay nói điều họ nghĩ ta muốn nghe.\n  - **Confirmation bias:** Ta dễ thiên vị sản phẩm mình làm → Giảm bằng cách **nhờ bên thứ 3 trung lập** đi test.',
      },
      {
        id: 'wdu-ch3-sec4',
        type: 'exam_tip',
        title: '4. Viết User Test Report chuẩn (Bẫy thi MOOC 3)',
        content:
          'Một **User Test Report** chuẩn thường tóm tắt **5–10 phát hiện quan trọng nhất** kèm số liệu nền (*completion rate, time spent, error rates*).\n\n**Mỗi vấn đề UX trong báo cáo bắt buộc có 4 phần:**\n1. **Description:** Mô tả rõ lỗi.\n2. **Severity:** Mức độ nghiêm trọng — **chính UX Researcher là người gán Severity**, tuyệt đối không đùn cho Product Owner!\n3. **Evidence:** Bằng chứng (trích dẫn, ảnh, video — luôn phải **quay màn hình & ghi âm** dù đã ghi chép kỹ).\n4. **Recommendation:** Đề xuất hướng sửa (từ đối thủ, đề xuất nghiên cứu thêm hoặc thiết kế lặp — không được từ chối đưa đề xuất).\n\n**Cấm tuyệt đối (Confidentiality):** Không bao giờ đưa **tên thật** hay thông tin cá nhân của người tham gia vào báo cáo.',
      },
    ],
  },
  {
    id: 'wdu-ch4',
    order: 4,
    title: 'MOOC 4: UX Design — From Concept to Prototype',
    summary:
      'Giải thích rõ ràng cách đi từ ý tưởng đến Prototype: Ideation, Personas, Scenarios, QOC, Input/Output, Wireframe, Lo-fi/Hi-fi & Defaults.',
    sections: [
      {
        id: 'wdu-ch4-sec1',
        type: 'concept',
        title: '1. Tư duy thiết kế, Ideation & QOC Framework',
        content:
          '- **Design không chỉ là vẽ đẹp**, và designer hầu như **không giải nguyên xi đề bài ban đầu** mà phải định hình lại vấn đề (*reframe*). Theo Bill Buxton, mọi thiết kế đều là **"compromise"** (cân bằng/đánh đổi giữa các ràng buộc, chứ không phải thiết kế nào cũng tệ). **Design space** là tập hợp mọi phương án khả dĩ. *(Lưu ý: Lập kế hoạch kinh doanh không phải kỹ năng của designer).* \n- **Ideation (Lên ý tưởng):** Diễn ra lặp đi lặp lại suốt dự án. Chú trọng **tốc độ** để tạo ra thật nhiều ý tưởng (đừng chỉ dừng ở ~6 ý tưởng). Các phương pháp: **Brainstorming** (cần Facilitator giữ nhịp & cấm chê bai), **Mind-mapping**, **Timed idea generation**, **Sketching** (bản vẽ ideation phải *Quick, Disposable, Evocative, Ambiguous* — **KHÔNG** *Refined*). **Tradeoff analysis** là bước phân tích đánh đổi để chọn lọc, **KHÔNG** phải ideation.\n- **QOC Framework:** Cách trình bày lý do chọn phương án thiết kế:\n  - **Q (Questions):** Câu hỏi/vấn đề cần giải quyết là gì?\n  - **O (Options):** Có những phương án nào?\n  - **C (Criteria):** Tiêu chí/ràng buộc nào để quyết định chọn phương án tốt nhất?',
      },
      {
        id: 'wdu-ch4-sec2',
        type: 'concept',
        title: '2. Personas, Scenarios & Storyboards',
        content:
          '- **Personas:** Không phải nhân vật bịa cho vui, mà tổng hợp từ dữ liệu nghiên cứu thật.\n  - Nên đưa thông tin về **nhu cầu, rào cản và động lực** của nhóm người dùng đó (thay vì chỉ liệt kê tuổi tác, sở thích vụn vặt).\n  - **Số lượng Personas:** Nên **khớp với số nhóm người dùng mục tiêu** (*classes of target users*) đã tìm ra từ nghiên cứu ban đầu.\n- **Scenarios:** Câu chuyện mô tả cách sản phẩm giải quyết nhu cầu người dùng trong bối cảnh thực tế. Thành phần gồm: **Agent, Actions, Goals, Events** (lưu ý: **Location** không nằm trong danh sách các thành phần cốt lõi trong câu hỏi trắc nghiệm MOOC 4).\n- **Storyboards:** Vẽ chuỗi khung tranh minh họa tình huống sử dụng — mạnh hơn kịch bản chữ ở chỗ thể hiện rõ **môi trường vật lý xung quanh, kích thước thiết bị và mối quan hệ giữa nhiều người** (cũng không cần vẽ đẹp!).',
      },
      {
        id: 'wdu-ch4-sec3',
        type: 'concept',
        title: '3. Input / Output, System State & Wireframe',
        content:
          '- **2 loại Input hay bị hỏi phân biệt:**\n  - **User-entered (Active) Input:** Dữ liệu người dùng chủ động nhập/tạo ra *(gõ chữ, chọn lịch, bật công tắc, nói, và **chụp ảnh bằng camera điện thoại**)*.\n  - **Passive Input:** Dữ liệu hệ thống tự thu thập ngầm *(vị trí GPS, thời tiết, số bước chân, lịch/danh bạ có sẵn)*.\n- **Output:** **Pull output** (người dùng tự kéo/mở xem → kiểm soát cao) vs. **Push output** (hệ thống tự đẩy thông báo đúng thời điểm). Các kênh output phổ biến: Visual, Audio, Tactile/Haptic (**KHÔNG** có Olfactory — mùi hương).\n- **System State & Mode:** **System State** gồm giá trị hiện tại của mọi input/biến và quy tắc vận hành trên chúng. **Mode** (chế độ) có thể làm thay đổi cách nhiều phần của hệ thống hoạt động.\n- **Wireframe:** Dùng để kiểm tra **bố cục màn hình (layout), thành phần chức năng và điều hướng (navigation)** — **KHÔNG** dùng để đánh giá phối màu (*color scheme*) hay thứ tự nội dung chi tiết.',
      },
      {
        id: 'wdu-ch4-sec4',
        type: 'exam_tip',
        title: '4. Lo-fi, Hi-fi, Wizard of Oz, Defaults & Bẫy thi MOOC 4',
        content:
          '- **Lo-fi Prototype (Giấy, Post-it, Wireframe thô):** Làm nhanh, rẻ, dùng để test luồng chính. **KHÔNG cần giống thật (realistic)** và **KHÔNG cần cover toàn bộ hệ thống**. Khi test Lo-fi thường cần **ít nhất 2 người** (1 người dẫn, 1 người đóng vai máy tính đổi giấy — khó tự làm 1 mình).\n- **Hi-fi Prototype:** Tốn công làm hơn, user tự bấm được không cần trợ giúp, rất hữu ích để test usability và dùng làm spec giao cho dev.\n- **Wizard of Oz:** Có người đứng sau giả lập phản hồi hệ thống — hữu ích nhất cho hệ thống thông minh/phản hồi phức tạp (như AI, giọng nói), **không phải** tối ưu cho app màn hình tĩnh thông thường.\n- **Defaults (Giá trị mặc định):** Cực kỳ quan trọng vì người dùng **hiếm khi tự đổi lại** (*không phải dễ đổi như ta tưởng*), định hình trải nghiệm ban đầu và giảm thời gian làm quen.\n- **Social vs. Technical Determinism:** *Social determinists* tin nhu cầu nhóm xã hội quyết định sự chấp nhận công nghệ; *Technical determinists* tin tính chất của công nghệ tự nó tạo ra các hệ quả xã hội nhất định.',
      },
    ],
  },
  {
    id: 'wdu-ch5',
    order: 5,
    title: 'MOOC 5: UX Research at Scale (Surveys, Analytics & Testing)',
    summary:
      'Giải thích dễ hiểu về Survey (4 loại lỗi, chọn mẫu, viết câu hỏi), Behavioral Analytics, A/B Testing và Remote Testing.',
    sections: [
      {
        id: 'wdu-ch5-sec1',
        type: 'concept',
        title: '1. Surveys là gì & 4 loại lỗi khảo sát kinh điển',
        content:
          'Thế mạnh lớn nhất của **Survey** là **mô tả ý kiến/thái độ của một nhóm đông người** (chứ không mạnh về đo hành vi hay tìm hiểu *"tại sao"*). Phải xác định rõ mục tiêu UX trước khi làm survey. Bộ câu hỏi gọi là **Instrument**.\n\n**4 loại lỗi Survey (Không thể giảm lỗi về 0, chỉ giảm tối đa trong ngân sách):**\n1. **Coverage Error (Lỗi độ phủ):** Kênh phát/danh sách chọn mẫu (*Sampling Frame*) bỏ sót một phần nhóm mục tiêu *(vd: khảo sát người cao tuổi nhưng chỉ gửi qua app game giới trẻ)*.\n2. **Sampling Error (Lỗi chọn mẫu):** Sai số tự nhiên khi chỉ hỏi một nhóm nhỏ (*Sample*) thay vì cả tổng thể (*Population*).\n3. **Nonresponse Error (Lỗi không phản hồi):** Những người từ chối trả lời có suy nghĩ khác nhóm trả lời, làm kết quả bị lệch.\n4. **Measurement Error (Lỗi đo lường):** Câu hỏi viết tối nghĩa, hai nghĩa khiến người trả lời chọn sai điều họ muốn nói.\n\n- **Nguyên tắc vàng về Response Rate:** **Tỷ lệ phản hồi CAO từ mẫu NHỎ luôn TỐT HƠN tỷ lệ phản hồi thấp từ mẫu lớn** (vì giảm lệch do *Nonresponse*).\n- **Social Desirability Bias:** Khi có người phỏng vấn đọc câu hỏi, người trả lời dễ nói cho "đẹp mặt/vừa lòng" người hỏi.',
      },
      {
        id: 'wdu-ch5-sec2',
        type: 'concept',
        title: '2. Chọn mẫu (Sampling) & Thuyết trao đổi xã hội',
        content:
          '- **Probability Sample:** Mọi thành viên trong tổng thể đều có cơ hội (> 0) được chọn *(vd: bốc ngẫu nhiên từ danh sách email toàn trường)*. **Non-probability Sample** *(Convenience, Purposive, Panel)* dùng khi muốn **tiết kiệm chi phí & thời gian**.\n- **Purposive Sampling:** Chọn đúng người đang dùng tính năng cần hỏi *(vd: hỏi người vừa dùng giỏ hàng)*.\n- **Sampling Frame:** Danh sách thực tế dùng để rút mẫu *(danh bạ email công ty, danh sách user đăng nhập tháng này — lưu ý mạng xã hội như Twitter không phải sampling frame chuẩn)*.\n- **Social Exchange Theory:** Con người dùng **niềm tin (trust)** để cân nhắc thiệt/hơn khi tham gia khảo sát.\n  - Làm survey ngắn gọn, dễ hiểu = **giảm gánh nặng (reduce burden)** *(không phải tăng lợi ích)*.\n  - Quà tặng (*incentive*) nên gửi trước như món quà, không phải cứ tăng thật nhiều tiền là càng hiệu quả.',
      },
      {
        id: 'wdu-ch5-sec3',
        type: 'concept',
        title: '3. Cách viết câu hỏi khảo sát không bị lệch số liệu',
        content:
          '- Chọn loại câu hỏi dựa trên **kiểu phân tích dữ liệu bạn dự định làm**. Luôn dùng từ đơn giản, mỗi câu hỏi 1 ý, tránh từ chuyên môn và đừng cố viết cho có vẻ hàn lâm. *(Nhớ rằng trí nhớ người dùng phai nhanh và hay quên các việc lặp lại hằng ngày)*.\n- **Nominal (Danh định — không có thứ tự):** Nên **đảo ngẫu nhiên** thứ tự đáp án để tránh thiên kiến vị trí (*Anchoring, Primacy, Recency*). Nên dùng lựa chọn bắt buộc (*forced choice*) thay vì *"select all that apply"* để tránh người dùng bỏ sót.\n- **Ordinal (Có thứ tự):** Thang đo **Bipolar** (2 cực đối lập: *Rất thích ↔ Rất ghét*) thì câu hỏi cũng phải nhắc cả 2 cực (*"thích hay ghét"*). Tránh từ mơ hồ (*"thường xuyên"*) và tránh thang **Agree/Disagree** vì dễ gây **Acquiescence bias** (người dùng bấm Đồng ý theo thói quen).\n- **Open-ended (Câu hỏi mở):** Rất giá trị nhưng **khó phân tích nhất** và hay bị bỏ qua — đừng nhét sau mọi câu hỏi đóng.\n- **Nút "Don’t Know":** Chỉ nên thêm khi hỏi về **trí nhớ/sự kiện (recall)**, tránh dùng cho câu hỏi ý kiến.',
      },
      {
        id: 'wdu-ch5-sec4',
        type: 'exam_tip',
        title: '4. Analytics, A/B Testing, UX Maturity & Remote Testing',
        content:
          '- **Behavioral Analytics (Clickstream, Heatmaps):** Dùng nhiều ở pha Optimization (*Analytics Review*) để biết **CÁI GÌ** đang xảy ra trên số đông, nhưng **KHÔNG giải thích được TẠI SAO**.\n- **A/B Testing vs. Preference Testing:** A/B test chia nhóm ngẫu nhiên và **chỉ đổi 1 yếu tố** để đo chỉ số phổ biến nhất là **Conversion Rate** (tỷ lệ chuyển đổi). Preference testing là hỏi thẳng user thích mẫu A hay B hơn.\n- **UX Maturity:** Research at scale dùng được ở mọi giai đoạn sản phẩm và mọi cấp độ trưởng thành. Giai đoạn đầu tiên tổ chức nhận ra có vấn đề usability gọi là **Recognized**.\n- **Remote Testing:** Hợp nhất khi cần người tham gia ở nhiều vùng địa lý khác nhau và thời gian gấp.\n  - *Remote Moderated:* Khi cần hỏi đào sâu/điều hướng và xem ngữ cảnh số của user.\n  - *Chuẩn bị cho cả Moderated & Unmoderated:* Xem trước luồng phụ, chốt metrics, lấy informed consent, **overrecruit** (tuyển dư phòng người bùng kèo).\n- **Báo cáo kết quả cho team:** Tránh gửi báo cáo dài dằng dặc ít ai đọc — hãy mời stakeholder xem trực tiếp buổi test, gửi email gạch đầu dòng ngắn, hoặc cắt video những khoảnh khắc user vấp lỗi.',
      },
    ],
  },
];
