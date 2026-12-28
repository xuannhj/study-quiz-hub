import type { Subject } from '../../types/study';

export const sdn302Subject: Subject = {
  id: 'sdn302',
  code: 'SDN302',
  name: 'Server-Side Development with NodeJS, Express & MongoDB',
  description:
    'HTTP/Node.js, Express Middleware, MongoDB/Mongoose, REST API/MVC, Auth (Session/JWT/Passport), Multer, NestJS & Hono.',
  termId: 'term-6',
  mode: 'roadmap',
  chapters: [],
  questions: [],
  examPacks: [],
  roadmap: {
    assessmentSummary:
      "Assignment / Lab · PE 85' (Code Backend + Auth/DB) · Project · FE 50 MCQs",
    resources: [
      {
        label: 'Express Docs',
        url: 'https://expressjs.com/en/guide/routing.html',
      },
      {
        label: 'MDN HTTP Status',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
      },
      {
        label: 'Mongoose Populate',
        url: 'https://mongoosejs.com/docs/populate.html',
      },
      {
        label: 'JWT Intro',
        url: 'https://jwt.io/introduction',
      },
      {
        label: 'NestJS Docs',
        url: 'https://docs.nestjs.com/first-steps',
      },
      {
        label: 'Hono Docs',
        url: 'https://hono.dev/docs/getting-started/basic',
      },
    ],
    milestones: [
      {
        id: 'sdn-m1',
        order: 1,
        title: 'HTTP/HTTPS & Node.js Fundamentals',
        weekLabel: 'Tuần 1 · T2',
        sessionsLabel: 'Module 1 · CLO1',
        topics: [
          'Giao thức HTTP vs HTTPS, Request/Response, Methods & Status Codes (200/201/400/401/404/500)',
          'Node.js runtime, Event Loop, CommonJS / ES Modules, Async I/O',
          'Tạo HTTP server thuần bằng module http và xử lý URL/method',
        ],
        practiceTask:
          'Viết Node.js HTTP server thuần trả về JSON cho 2 route / và /health, trả 404 nếu sai route.',
        codingSteps: [
          'Khởi tạo folder sdn302-practice && npm init -y',
          'Tạo server.js dùng node:http kiểm tra req.url và req.method',
          'Gọi thử bằng Postman/curl kiểm tra status 200 và 404',
        ],
        codeExample: `import http from 'node:http';

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  if (req.url === '/health' && req.method === 'GET') {
    res.writeHead(200);
    return res.end(JSON.stringify({ status: 'ok' }));
  }
  res.writeHead(404);
  res.end(JSON.stringify({ message: 'Not Found' }));
});

server.listen(3000, () => console.log('Server running on :3000'));`,
      },
      {
        id: 'sdn-m2',
        order: 2,
        title: 'Express.js, Routing & Middleware',
        weekLabel: 'Tuần 1 · T4',
        sessionsLabel: 'Module 2 · CLO2',
        topics: [
          'Khởi tạo project Express / Express Generator',
          'express.Router(), params, query string, req.body',
          'Built-in middleware (express.json), custom middleware & error-handling middleware (4 tham số)',
        ],
        practiceTask:
          'Tạo Express app có router tách file, logging middleware và centralized error handler.',
        codingSteps: [
          'Cài express: npm i express',
          'Tạo router /api/tasks hỗ trợ GET (query ?status=) và POST (req.body)',
          'Viết middleware log method + URL và errorHandler(err, req, res, next)',
        ],
        codeExample: `import express from 'express';
const app = express();
app.use(express.json());

app.use((req, _res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();
});

app.get('/api/tasks/:id', (req, res, next) => {
  if (req.params.id === '0') return next(new Error('Invalid task ID'));
  res.json({ id: req.params.id, filter: req.query.status ?? 'all' });
});

app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message });
});`,
      },
      {
        id: 'sdn-m3',
        order: 3,
        title: 'Template Engines (EJS & Handlebars)',
        weekLabel: 'Tuần 1 · T5',
        sessionsLabel: 'Module 3 · CLO3',
        topics: [
          'Server-Side Rendering (SSR) với EJS và Handlebars',
          'Truyền biến, vòng lặp, điều kiện và layout/partials',
          'Phục vụ static files với express.static',
        ],
        practiceTask:
          'Render danh sách task từ mảng server ra view EJS có header/footer partial.',
        codingSteps: [
          'Cài ejs: npm i ejs và cấu hình app.set("view engine", "ejs")',
          'Tạo views/partials/header.ejs và views/tasks.ejs',
          'Render mảng tasks qua res.render("tasks", { tasks })',
        ],
        codeExample: `app.set('view engine', 'ejs');
app.use(express.static('public'));

app.get('/tasks', (_req, res) => {
  res.render('tasks', { tasks: ['Setup Express', 'Test Postman'] });
});
// Trong views/tasks.ejs:
// <ul><% tasks.forEach(t => { %><li><%= t %></li><% }) %></ul>`,
      },
      {
        id: 'sdn-m4',
        order: 4,
        title: 'MongoDB & Mongoose ODM',
        weekLabel: 'Tuần 2 · T2 & T4',
        sessionsLabel: 'Module 4 · CLO4',
        topics: [
          'Cơ sở dữ liệu NoSQL, Document/Collection & MongoDB Compass',
          'Kết nối MongoDB từ Node.js bằng Mongoose',
          'Schema, Model, Validation rules & thao tác CRUD (find, create, findByIdAndUpdate, delete)',
        ],
        practiceTask:
          'Kết nối MongoDB local/Atlas qua Mongoose, tạo Schema Task và thực hiện đủ 4 API CRUD.',
        codingSteps: [
          'Cài mongoose dotenv và kết nối MONGO_URI trong .env',
          'Định nghĩa TaskSchema với title (required, minlength), status (enum), timestamps',
          'Viết 4 endpoint GET / POST / PATCH / DELETE và test validation 400 trên Postman',
        ],
        codeExample: `import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3 },
    status: { type: String, enum: ['todo', 'doing', 'done'], default: 'todo' },
  },
  { timestamps: true }
);

export const Task = mongoose.model('Task', taskSchema);`,
      },
      {
        id: 'sdn-m5',
        order: 5,
        title: 'Mongoose Population & Relationships',
        weekLabel: 'Tuần 2 · T5',
        sessionsLabel: 'Module 5 · CLO4',
        topics: [
          'Mô hình hóa quan hệ Embedding vs Referencing (ObjectId)',
          'Sử dụng .populate() để join dữ liệu giữa các collection',
          'Subdocuments và virtual fields cơ bản',
        ],
        practiceTask:
          'Gắn trường userId (ObjectId ref User) vào Task và query danh sách Task kèm name/email qua .populate().',
        codingSteps: [
          'Tạo UserSchema (name, email) và thêm user: { type: ObjectId, ref: "User" } vào TaskSchema',
          'Query Task.find().populate("user", "name email")',
          'Kiểm tra JSON trả về không bị lộ field nhạy cảm (password)',
        ],
        codeExample: `const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

// Controller:
const tasks = await Task.find().populate('user', 'name email');`,
      },
      {
        id: 'sdn-m6',
        order: 6,
        title: 'RESTful API & MVC Architecture',
        weekLabel: 'Tuần 3 · T2',
        sessionsLabel: 'Module 6 · CLO5',
        topics: [
          'Nguyên tắc thiết kế RESTful API (resource naming, HTTP verbs, status codes 200/201/400/401/404/500)',
          'Tổ chức thư mục theo mô hình MVC (Models, Controllers, Routes)',
          'Test toàn bộ API collection bằng Postman',
        ],
        practiceTask:
          'Tách toàn bộ CRUD sang cấu trúc routes/ + controllers/ + models/ và viết Postman tests cho cả happy & error cases.',
        codingSteps: [
          'Tạo thư mục src/models, src/controllers, src/routes',
          'Chuẩn hóa response status: 201 khi POST tạo mới, 404 khi không tìm thấy ID',
          'Viết script test nhỏ trên Postman kiểm tra status code & body',
        ],
        codeExample: `// src/controllers/taskController.js
export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create({ ...req.body, user: req.user.id });
    res.status(201).json({ data: task });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};`,
      },
      {
        id: 'sdn-m7',
        order: 7,
        title: 'Authentication & Security (Bcrypt, Session, JWT, Passport)',
        weekLabel: 'Tuần 3 · T4, T5 & T7',
        sessionsLabel: 'Module 7 · CLO6',
        topics: [
          'Hash mật khẩu an toàn với Bcrypt',
          'Session & Cookie-based auth vs Stateless JWT (Access Token & middleware bảo vệ route)',
          'Passport.js (Local/JWT/OAuth) & bảo mật HTTPS',
        ],
        practiceTask:
          'Code hoàn chỉnh Register (bcrypt) + Login (trả JWT) + authMiddleware bảo vệ route /api/tasks.',
        codingSteps: [
          'Cài bcryptjs jsonwebtoken',
          'Hash password trước khi lưu User và compare khi Login để ký JWT',
          'Viết authMiddleware đọc Authorization: Bearer <token>, gán req.user hoặc trả 401',
        ],
        codeExample: `import jwt from 'jsonwebtoken';

export const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Missing token' });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};`,
      },
      {
        id: 'sdn-m8',
        order: 8,
        title: 'File Upload (Multer), Download & CORS',
        weekLabel: 'Tuần 4 · T2',
        sessionsLabel: 'Module 8 · CLO5, CLO7',
        topics: [
          'Upload file multipart/form-data với Multer (diskStorage, fileFilter, limits)',
          'Download/serve file tĩnh an toàn',
          'Cấu hình CORS để kết nối Frontend React / Mobile Expo với Node.js server',
        ],
        practiceTask:
          'Viết API POST /api/upload nhận ảnh từ Multer (giới hạn 2MB, chỉ nhận jpg/png) và bật CORS.',
        codingSteps: [
          'Cài multer cors',
          'Cấu hình app.use(cors()) và express.static("uploads")',
          'Tạo upload.single("image") và test gửi form-data file ảnh bằng Postman',
        ],
        codeExample: `import multer from 'multer';
import cors from 'cors';

app.use(cors());
const upload = multer({
  dest: 'uploads/',
  limits: { fileSize: 2 * 1024 * 1024 },
});

app.post('/api/upload', upload.single('image'), (req, res) => {
  res.status(201).json({ filePath: \`/uploads/\${req.file.filename}\` });
});`,
      },
      {
        id: 'sdn-m9',
        order: 9,
        title: 'React/Mobile Integration & Server Deployment',
        weekLabel: 'Tuần 4 · T4 & T7',
        sessionsLabel: 'Module 9 · CLO7',
        topics: [
          'Kết nối client (fetch/axios + Bearer token) với Express API',
          'Quản lý biến môi trường (.env, dotenv)',
          'Deploy Node.js + MongoDB Atlas lên Hosting/Cloud (Render/Railway)',
        ],
        practiceTask:
          'Đẩy Backend Mini-Project lên Render/Railway kết nối MongoDB Atlas, test full luồng Register → Login → CRUD → Upload.',
        codingSteps: [
          'Tạo cluster free trên MongoDB Atlas và lấy connection string',
          'Thêm script "start": "node src/server.js" và bỏ hardcode port (dùng process.env.PORT)',
          'Deploy lên Render/Railway, cấu hình Env Vars và test lại toàn bộ Postman collection',
        ],
        codeExample: `const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(\`API live on port \${PORT}\`));
});`,
      },
      {
        id: 'sdn-m10',
        order: 10,
        title: 'Modern Frameworks: NestJS & Hono',
        weekLabel: 'Tuần 4 · T5',
        sessionsLabel: 'Module 10 · CLO8',
        topics: [
          'NestJS: TypeScript, Modules, Controllers, Services & Dependency Injection',
          'Hono: Web-standard lightweight API framework, routing & middleware tốc độ cao',
          'So sánh Express vs NestJS vs Hono khi chọn kiến trúc dự án',
        ],
        practiceTask:
          'Tạo 1 endpoint GET/POST nhỏ bằng Hono hoặc NestJS CLI để nắm cú pháp decorator / context.',
        codingSteps: [
          'Thử npm create hono@latest hoặc npx @nestjs/cli new demo',
          'Viết 1 route GET /tasks trả JSON và so sánh cách viết với Express',
        ],
        codeExample: `// Hono example:
import { Hono } from 'hono';
const app = new Hono();
app.get('/tasks', (c) => c.json([{ id: 1, title: 'Learn Hono' }]));
export default app;`,
      },
    ],
  },
};
