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
        url: 'https://expressjs.com/',
      },
      {
        label: 'Mongoose Docs',
        url: 'https://mongoosejs.com/',
      },
      {
        label: 'Node.js Docs',
        url: 'https://nodejs.org/docs/latest/api/',
      },
    ],
    milestones: [
      {
        id: 'sdn-m1',
        order: 1,
        title: 'HTTP/HTTPS & Node.js Fundamentals',
        sessionsLabel: 'Module 1 · CLO1',
        topics: [
          'Giao thức HTTP vs HTTPS, Request/Response, Methods & Status Codes',
          'Node.js runtime, Event Loop, CommonJS / ES Modules, Async I/O',
          'Tạo HTTP server thuần bằng module http và xử lý URL/method',
        ],
        practiceTask:
          'Viết Node.js HTTP server thuần trả về JSON cho 2 route / và /health.',
      },
      {
        id: 'sdn-m2',
        order: 2,
        title: 'Express.js, Routing & Middleware',
        sessionsLabel: 'Module 2 · CLO2',
        topics: [
          'Khởi tạo project Express / Express Generator',
          'express.Router(), params, query string, req.body',
          'Built-in middleware (express.json), custom middleware & error-handling middleware (4 tham số)',
        ],
        practiceTask:
          'Tạo Express app có router tách file, logging middleware và centralized error handler.',
      },
      {
        id: 'sdn-m3',
        order: 3,
        title: 'Template Engines (EJS & Handlebars)',
        sessionsLabel: 'Module 3 · CLO3',
        topics: [
          'Server-Side Rendering (SSR) với EJS và Handlebars',
          'Truyền biến, vòng lặp, điều kiện và layout/partials',
          'Phục vụ static files với express.static',
        ],
        practiceTask:
          'Render danh sách sản phẩm từ mảng server ra view EJS có header/footer partial.',
      },
      {
        id: 'sdn-m4',
        order: 4,
        title: 'MongoDB & Mongoose ODM',
        sessionsLabel: 'Module 4 · CLO4',
        topics: [
          'Cơ sở dữ liệu NoSQL, Document/Collection & MongoDB Compass',
          'Kết nối MongoDB từ Node.js bằng Mongoose',
          'Schema, Model, Validation rules & thao tác CRUD (find, create, findByIdAndUpdate, delete)',
        ],
        practiceTask:
          'Kết nối MongoDB local/Atlas qua Mongoose, tạo Schema Book và thực hiện đủ CRUD.',
      },
      {
        id: 'sdn-m5',
        order: 5,
        title: 'Mongoose Population & Relationships',
        sessionsLabel: 'Module 5 · CLO4',
        topics: [
          'Mô hình hóa quan hệ Embedding vs Referencing (ObjectId)',
          'Sử dụng .populate() để join dữ liệu giữa các collection',
          'Subdocuments và virtual fields cơ bản',
        ],
        practiceTask:
          'Tạo quan hệ Author – Book dùng ObjectId ref và query danh sách Book kèm tên Author qua .populate().',
      },
      {
        id: 'sdn-m6',
        order: 6,
        title: 'RESTful API & MVC Architecture',
        sessionsLabel: 'Module 6 · CLO5',
        topics: [
          'Nguyên tắc thiết kế RESTful API (resource naming, HTTP verbs, status codes 200/201/400/401/404/500)',
          'Tổ chức thư mục theo mô hình MVC (Models, Controllers, Routes)',
          'Test toàn bộ API collection bằng Postman',
        ],
        practiceTask:
          'Tách CRUD thành cấu trúc Routes + Controllers + Models và test đủ case hợp lệ/lỗi trên Postman.',
      },
      {
        id: 'sdn-m7',
        order: 7,
        title: 'Authentication & Security (Bcrypt, Session, JWT, Passport)',
        sessionsLabel: 'Module 7 · CLO6',
        topics: [
          'Hash mật khẩu an toàn với Bcrypt',
          'Session & Cookie-based auth vs Stateless JWT (Access Token & middleware bảo vệ route)',
          'Passport.js (Local/JWT/OAuth) & bảo mật HTTPS',
        ],
        practiceTask:
          'Làm chức năng Register (bcrypt) + Login (trả JWT) + authMiddleware chặn route private.',
      },
      {
        id: 'sdn-m8',
        order: 8,
        title: 'File Upload (Multer), Download & CORS',
        sessionsLabel: 'Module 8 · CLO5, CLO7',
        topics: [
          'Upload file multipart/form-data với Multer (diskStorage, fileFilter, limits)',
          'Download/serve file tĩnh an toàn',
          'Cấu hình CORS để kết nối Frontend React với Node.js server',
        ],
        practiceTask:
          'Viết API upload ảnh đại diện bằng Multer, trả URL và bật CORS cho React app gọi vào.',
      },
      {
        id: 'sdn-m9',
        order: 9,
        title: 'React Integration & Server Deployment',
        sessionsLabel: 'Module 9 · CLO7',
        topics: [
          'Kết nối React frontend (fetch/axios + Bearer token) với Express API',
          'Quản lý biến môi trường (.env, dotenv)',
          'Deploy Node.js + MongoDB Atlas lên Hosting/Cloud (Render/Railway/Vercel)',
        ],
        practiceTask:
          'Đẩy 1 Express + MongoDB API lên Render/Railway với biến môi trường và test gọi từ frontend.',
      },
      {
        id: 'sdn-m10',
        order: 10,
        title: 'Modern Frameworks: NestJS & Hono',
        sessionsLabel: 'Module 10 · CLO8',
        topics: [
          'NestJS: TypeScript, Modules, Controllers, Services & Dependency Injection',
          'Hono: Web-standard lightweight API framework, routing & middleware tốc độ cao',
          'So sánh Express vs NestJS vs Hono khi chọn kiến trúc dự án',
        ],
        practiceTask:
          'Tạo thử 1 endpoint CRUD nhỏ bằng NestJS hoặc Hono để nắm cú pháp cơ bản.',
      },
    ],
  },
};
