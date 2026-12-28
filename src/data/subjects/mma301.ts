import type { Subject } from '../../types/study';

export const mma301Subject: Subject = {
  id: 'mma301',
  code: 'MMA301',
  name: 'Multiplatform Mobile App Development',
  description:
    'React Native & Expo: Navigation, Flexbox, State (Hooks/Context/Redux), SQLite, Firebase/FCM, Gemini AI.',
  termId: 'term-6',
  mode: 'roadmap',
  chapters: [],
  questions: [],
  examPacks: [],
  roadmap: {
    assessmentSummary:
      "Assignment (10%) · Progress Test (10%) · PE 85' (20%) · Project (20%) · FE 50 MCQs (40%)",
    resources: [
      {
        label: 'Expo Docs',
        url: 'https://docs.expo.dev/',
      },
      {
        label: 'Coursera: React Native',
        url: 'https://www.coursera.org/learn/react-native-developing-android-and-ios-apps',
      },
      {
        label: 'Coursera: Notifications & DB',
        url: 'https://www.coursera.org/learn/mobile-app-notifications-databases-publishing',
      },
    ],
    milestones: [
      {
        id: 'mma-m1',
        order: 1,
        title: 'React Native & Expo Environment',
        sessionsLabel: 'Sessions 1–7 · CLO1–3',
        topics: [
          'Kiến trúc React Native & Virtual DOM so với Web DOM',
          'Cài đặt Node.js, Android Studio (AVD) / iOS Simulator, ANDROID_HOME',
          'Expo Go, Expo CLI vs React Native CLI & cấu trúc thư mục (App.js, package.json)',
        ],
        practiceTask:
          'Khởi tạo project Expo mới, chạy thành công app Hello World trên Android Emulator hoặc Expo Go.',
      },
      {
        id: 'mma-m2',
        order: 2,
        title: 'Core Components & React Navigation',
        sessionsLabel: 'Sessions 8–9 · CLO4',
        topics: [
          'View, Text, Image, Button, TextInput, ScrollView',
          'React Navigation: Stack Navigator, Tab Navigator, Drawer Navigator',
          'Truyền params giữa các màn hình',
        ],
        practiceTask:
          'Tạo app mini 3 màn hình (Home → Detail + Tab Profile) dùng @react-navigation/native.',
      },
      {
        id: 'mma-m3',
        order: 3,
        title: 'Styling, Flexbox & Styled-Components',
        sessionsLabel: 'Sessions 10–12 · CLO5',
        topics: [
          'StyleSheet.create, margin, padding, typography',
          'Flexbox layout (flexDirection mặc định column, justifyContent, alignItems, flex)',
          'CSS-in-JS với Styled-Components',
        ],
        practiceTask:
          'Dựng lại 1 màn hình Card List + Header responsive bằng Flexbox và StyleSheet.',
      },
      {
        id: 'mma-m4',
        order: 4,
        title: 'State Management (Hooks, Context & Redux)',
        sessionsLabel: 'Sessions 13–15 · CLO6',
        topics: [
          'useState & useReducer cho state cục bộ và logic phức tạp',
          'Context API (createContext, Provider, useContext)',
          'Redux core (store, actions, reducers, dispatch)',
        ],
        practiceTask:
          'Xây dựng giỏ hàng / danh sách công việc dùng Context API hoặc Redux Toolkit.',
      },
      {
        id: 'mma-m5',
        order: 5,
        title: 'Forms, Validation & AsyncStorage',
        sessionsLabel: 'Sessions 16–18 · CLO4, CLO9',
        topics: [
          'Controlled TextInput & xử lý submit form',
          'Quản lý & validate form với Formik + Yup',
          'Lưu dữ liệu bền vững (token, preferences) bằng AsyncStorage',
        ],
        practiceTask:
          'Làm màn hình Login/Register validate email & password với Formik/Yup, lưu trạng thái vào AsyncStorage.',
      },
      {
        id: 'mma-m6',
        order: 6,
        title: 'Lists & Infinite UX (FlatList, SectionList)',
        sessionsLabel: 'Sessions 19–21 · CLO7',
        topics: [
          'FlatList (data, renderItem, keyExtractor) & SectionList cho dữ liệu nhóm',
          'Pull-to-Refresh với RefreshControl',
          'Infinite Scrolling với onEndReached',
        ],
        practiceTask:
          'Render danh sách dài bằng FlatList có kéo để tải lại và tự load thêm trang khi cuộn cuối.',
      },
      {
        id: 'mma-m7',
        order: 7,
        title: 'Debugging, Profiling & Release Build',
        sessionsLabel: 'Sessions 26–30 · CLO3, CLO8, CLO13',
        topics: [
          'React DevTools: inspect component tree, props/state & Profiler tìm bottleneck',
          'Error Boundaries, breakpoints & Chrome DevTools debugging',
          'Build APK/AAB cho Android & khái niệm Over-the-Air (OTA) updates',
        ],
        practiceTask:
          'Bật React DevTools Profiler kiểm tra re-render và cấu hình Error Boundary cho app mẫu.',
      },
      {
        id: 'mma-m8',
        order: 8,
        title: 'Embedded SQLite & Remote REST API',
        sessionsLabel: 'Sessions 34–38 · CLO9, CLO11',
        topics: [
          'Local DB (SQLite / expo-sqlite) vs Remote DB (SQL/NoSQL/BaaS)',
          'Viết truy vấn CRUD bất đồng bộ trong SQLite',
          'Gọi REST API lấy dữ liệu và xử lý lỗi mạng',
        ],
        practiceTask:
          'Tạo app Notes lưu offline bằng expo-sqlite đủ 4 thao tác Thêm/Xem/Sửa/Xóa.',
      },
      {
        id: 'mma-m9',
        order: 9,
        title: 'Firebase & Push Notifications (FCM)',
        sessionsLabel: 'Sessions 31–33, 39–41 · CLO11–12',
        topics: [
          'Luồng Push Notification (xin quyền, token thiết bị, server gửi, client nhận)',
          'expo-notifications cho local/test push notifications',
          'Kết nối Firebase Project: Firestore / Realtime DB & Firebase Cloud Messaging (FCM)',
        ],
        practiceTask:
          'Kết nối Firestore đọc/ghi 1 collection đơn giản và test bắn local notification.',
      },
      {
        id: 'mma-m10',
        order: 10,
        title: 'Gemini AI, Maps & Image Picker',
        sessionsLabel: 'Sessions 42–45 · CLO4, CLO10',
        topics: [
          'Tích hợp Gemini API (API key bảo mật, chọn model, gửi prompt & hiển thị kết quả)',
          'react-native-maps: xin quyền Location, lấy tọa độ hiện tại & hiển thị Marker',
          'expo-image-picker: xin quyền & chọn ảnh từ thư viện/camera',
        ],
        practiceTask:
          'Tích hợp 1 màn hình hỏi đáp Gemini AI đơn giản hoặc chọn ảnh/hiển thị vị trí lên bản đồ.',
      },
    ],
  },
};
