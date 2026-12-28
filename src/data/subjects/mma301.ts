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
        label: 'RN Core Components',
        url: 'https://reactnative.dev/docs/components-and-apis',
      },
      {
        label: 'React Navigation',
        url: 'https://reactnavigation.org/docs/getting-started',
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
        weekLabel: 'Tuần 5 · T2',
        sessionsLabel: 'Sessions 1–7 · CLO1–3',
        topics: [
          'Kiến trúc React Native & Virtual DOM so với Web DOM',
          'Cài đặt Node.js, Android Studio (AVD) / iOS Simulator, ANDROID_HOME',
          'Expo Go, Expo CLI vs React Native CLI & cấu trúc thư mục (App.js, package.json)',
        ],
        practiceTask:
          'Khởi tạo project Expo mới, chạy thành công app lên Android Emulator hoặc điện thoại qua Expo Go.',
        codingSteps: [
          'Chạy npx create-expo-app mma301-app --template blank',
          'Chạy npx expo start và mở trên Expo Go / Android Emulator',
          'Sửa text trong App.js để xác nhận Fast Refresh hoạt động',
        ],
        codeExample: `import { Text, View } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Hello MMA301 + Expo!</Text>
    </View>
  );
}`,
      },
      {
        id: 'mma-m2',
        order: 2,
        title: 'Core Components & React Navigation',
        weekLabel: 'Tuần 5 · T4',
        sessionsLabel: 'Sessions 8–9 · CLO4',
        topics: [
          'View, Text, Image, Button, TextInput, ScrollView',
          'React Navigation: Stack Navigator, Tab Navigator, Drawer Navigator',
          'Truyền params giữa các màn hình',
        ],
        practiceTask:
          'Tạo app mini 3 màn hình (Login → TaskList + Tab Profile) dùng @react-navigation/native.',
        codingSteps: [
          'Cài @react-navigation/native và @react-navigation/native-stack',
          'Tạo Stack.Navigator với HomeScreen và DetailScreen',
          'Dùng navigation.navigate("Detail", { taskId: 1 }) và đọc route.params',
        ],
        codeExample: `import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Detail" component={DetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}`,
      },
      {
        id: 'mma-m3',
        order: 3,
        title: 'Styling, Flexbox & Styled-Components',
        weekLabel: 'Tuần 5 · T4, T5 & T7',
        sessionsLabel: 'Sessions 10–12 · CLO5',
        topics: [
          'StyleSheet.create, margin, padding, typography',
          'Flexbox layout (flexDirection mặc định column, justifyContent, alignItems, flex)',
          'CSS-in-JS với Styled-Components',
        ],
        practiceTask:
          'Dựng giao diện Login + màn hình danh sách Task Card responsive bằng Flexbox và StyleSheet.',
        codingSteps: [
          'Tách styles bằng StyleSheet.create({ container, card, row, badge })',
          'Dùng flexDirection: "row" và justifyContent: "space-between" cho item card',
        ],
        codeExample: `import { StyleSheet, View, Text } from 'react-native';

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
});`,
      },
      {
        id: 'mma-m4',
        order: 4,
        title: 'State Management (Hooks, Context & Redux)',
        weekLabel: 'Tuần 6 · T2',
        sessionsLabel: 'Sessions 13–15 · CLO6',
        topics: [
          'useState & useReducer cho state cục bộ và logic phức tạp',
          'Context API (createContext, Provider, useContext)',
          'Redux core (store, actions, reducers, dispatch)',
        ],
        practiceTask:
          'Tạo AuthContext lưu user/token dùng chung cho toàn bộ màn hình trong app.',
        codingSteps: [
          'Tạo AuthContext.js với token state + hàm signIn / signOut',
          'Bọc <AuthProvider> quanh NavigationContainer để điều hướng tự động khi có token',
        ],
        codeExample: `import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  return (
    <AuthContext.Provider value={{ token, setToken }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);`,
      },
      {
        id: 'mma-m5',
        order: 5,
        title: 'Forms, Validation & AsyncStorage',
        weekLabel: 'Tuần 6 · T4 & T7',
        sessionsLabel: 'Sessions 16–18 · CLO4, CLO9',
        topics: [
          'Controlled TextInput & xử lý submit form',
          'Quản lý & validate form với Formik + Yup',
          'Lưu dữ liệu bền vững (token, preferences) bằng AsyncStorage',
        ],
        practiceTask:
          'Code màn hình Login dùng Formik + Yup gọi API POST /api/login của SDN302 và lưu JWT vào AsyncStorage.',
        codingSteps: [
          'Cài formik yup @react-native-async-storage/async-storage',
          'Validate email & password (min 6 ký tự) với Yup schema',
          'Gọi fetch(API_URL + "/login"), nhận token rồi AsyncStorage.setItem("token", token)',
        ],
        codeExample: `import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Yup from 'yup';

const LoginSchema = Yup.object({
  email: Yup.string().email('Email không hợp lệ').required('Bắt buộc'),
  password: Yup.string().min(6, 'Ít nhất 6 ký tự').required('Bắt buộc'),
});

// Sau khi login thành công:
await AsyncStorage.setItem('token', data.token);`,
      },
      {
        id: 'mma-m6',
        order: 6,
        title: 'Lists & Infinite UX (FlatList, SectionList)',
        weekLabel: 'Tuần 6 · T5 & T7',
        sessionsLabel: 'Sessions 19–21 · CLO7',
        topics: [
          'FlatList (data, renderItem, keyExtractor) & SectionList cho dữ liệu nhóm',
          'Pull-to-Refresh với RefreshControl',
          'Infinite Scrolling với onEndReached',
        ],
        practiceTask:
          'Render danh sách Task lấy từ API SDN302 bằng FlatList có kéo để tải lại (RefreshControl) và tạo/xóa item.',
        codingSteps: [
          'Gọi GET /api/tasks kèm header Authorization: Bearer <token>',
          'Render bằng FlatList với keyExtractor={(item) => item._id}',
          'Gắn refreshing + onRefresh gọi lại API',
        ],
        codeExample: `<FlatList
  data={tasks}
  keyExtractor={(item) => item._id}
  refreshing={loading}
  onRefresh={fetchTasks}
  onEndReached={loadMore}
  onEndReachedThreshold={0.4}
  renderItem={({ item }) => <TaskRow task={item} />}
/>`,
      },
      {
        id: 'mma-m7',
        order: 7,
        title: 'Debugging, Profiling & Release Build',
        weekLabel: 'Tuần 7 · T2',
        sessionsLabel: 'Sessions 26–30 · CLO3, CLO8, CLO13',
        topics: [
          'React DevTools: inspect component tree, props/state & Profiler tìm bottleneck',
          'Error Boundaries, breakpoints & Chrome DevTools debugging',
          'Build APK/AAB cho Android & khái niệm Over-the-Air (OTA) updates',
        ],
        practiceTask:
          'Bật React DevTools Profiler kiểm tra re-render và viết ErrorBoundary bọc app.',
        codingSteps: [
          'Tạo class component ErrorBoundary với getDerivedStateFromError',
          'Dùng React DevTools inspect state và đo render time',
        ],
        codeExample: `class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return <Text>Đã xảy ra lỗi giao diện.</Text>;
    return this.props.children;
  }
}`,
      },
      {
        id: 'mma-m8',
        order: 8,
        title: 'Embedded SQLite & Remote REST API',
        weekLabel: 'Tuần 7 · T4 & T7',
        sessionsLabel: 'Sessions 34–38 · CLO9, CLO11',
        topics: [
          'Local DB (SQLite / expo-sqlite) vs Remote DB (SQL/NoSQL/BaaS)',
          'Viết truy vấn CRUD bất đồng bộ trong SQLite',
          'Gọi REST API lấy dữ liệu và xử lý lỗi mạng',
        ],
        practiceTask:
          'Lưu cache danh sách Notes/Tasks offline bằng expo-sqlite đủ 4 thao tác Thêm/Xem/Sửa/Xóa.',
        codingSteps: [
          'Cài expo-sqlite: npx expo install expo-sqlite',
          'Mở DB với SQLite.openDatabaseAsync("app.db") và CREATE TABLE IF NOT EXISTS',
          'Viết hàm runAsync (INSERT/UPDATE/DELETE) và getAllAsync (SELECT)',
        ],
        codeExample: `import * as SQLite from 'expo-sqlite';

const db = await SQLite.openDatabaseAsync('study.db');
await db.execAsync(
  'CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT);'
);
await db.runAsync('INSERT INTO notes (title) VALUES (?)', ['Học SQLite']);
const rows = await db.getAllAsync('SELECT * FROM notes');`,
      },
      {
        id: 'mma-m9',
        order: 9,
        title: 'Firebase & Push Notifications (FCM)',
        weekLabel: 'Tuần 7 · T5 & T7',
        sessionsLabel: 'Sessions 31–33, 39–41 · CLO11–12',
        topics: [
          'Luồng Push Notification (xin quyền, token thiết bị, server gửi, client nhận)',
          'expo-notifications cho local/test push notifications',
          'Kết nối Firebase Project: Firestore / Realtime DB & Firebase Cloud Messaging (FCM)',
        ],
        practiceTask:
          'Thêm nút đặt nhắc nhở bằng expo-notifications và đọc/ghi 1 collection mẫu trên Firestore.',
        codingSteps: [
          'Cài expo-notifications và xin quyền Notifications.requestPermissionsAsync()',
          'Lên lịch local notification với scheduleNotificationAsync',
        ],
        codeExample: `import * as Notifications from 'expo-notifications';

await Notifications.requestPermissionsAsync();
await Notifications.scheduleNotificationAsync({
  content: { title: 'Nhắc học bài', body: 'Đến giờ review Milestone rồi!' },
  trigger: { seconds: 5 },
});`,
      },
      {
        id: 'mma-m10',
        order: 10,
        title: 'Gemini AI, Maps & Image Picker',
        weekLabel: 'Tuần 8 · T2, T4 & T7',
        sessionsLabel: 'Sessions 42–45 · CLO4, CLO10',
        topics: [
          'Tích hợp Gemini API (API key bảo mật, chọn model, gửi prompt & hiển thị kết quả)',
          'react-native-maps: xin quyền Location, lấy tọa độ hiện tại & hiển thị Marker',
          'expo-image-picker: xin quyền & chọn ảnh từ thư viện/camera',
        ],
        practiceTask:
          'Dùng expo-image-picker chọn ảnh trên điện thoại và upload thẳng lên API POST /api/upload (Multer) của SDN302.',
        codingSteps: [
          'Cài expo-image-picker và gọi ImagePicker.launchImageLibraryAsync()',
          'Đóng gói ảnh vào FormData và gửi POST lên API Multer của SDN302',
          'Thử thêm 1 màn hình gọi Gemini API tóm tắt ghi chú',
        ],
        codeExample: `import * as ImagePicker from 'expo-image-picker';

const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });
if (!result.canceled) {
  const form = new FormData();
  form.append('image', {
    uri: result.assets[0].uri,
    name: 'photo.jpg',
    type: 'image/jpeg',
  });
  await fetch(\`\${API_URL}/api/upload\`, { method: 'POST', body: form });
}`,
      },
    ],
  },
};
