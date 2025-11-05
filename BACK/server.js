// import express from "express";
// import multer from "multer";
// import path from "path";
// import { fileURLToPath } from "url";
// import { Pool } from "pg";
// import dotenv from "dotenv";

// dotenv.config();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });

// // Настройка Multer для загрузки файлов
// const storage = multer.diskStorage({
//   destination: path.join(__dirname, "uploads"),
//   filename: (req, file, cb) => {
//     const unique = Date.now() + "-" + file.originalname;
//     cb(null, unique);
//   },
// });
// const upload = multer({ storage });

// // Парсим JSON для текстовых полей
// app.use(express.json());

// // Отдаём загруженные файлы статически
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // 📨 POST /tickets — создать заявку с файлом
// app.post("/tickets", upload.single("file"), async (req, res) => {
//   try {
//     const {
//       fio,
//       phone,
//       address,
//       description,
//       department_id,
//       location_id,
//       category_id,
//     } = req.body;

//     const fileUrl = req.file ? `/uploads/${req.file.filename}` : null;

//     const query = `
//       INSERT INTO tickets (fio, phone, address, description, file_url, department_id, location_id, category_id)
//       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
//       RETURNING id, created_at;
//     `;
//     const values = [
//       fio,
//       phone,
//       address,
//       description,
//       fileUrl,
//       department_id || null,
//       location_id || null,
//       category_id || null,
//     ];

//     const result = await pool.query(query, values);

//     res.status(201).json({
//       message: "Заявка успешно создана",
//       ticket_id: result.rows[0].id,
//       file_url: fileUrl,
//       created_at: result.rows[0].created_at,
//     });
//   } catch (err) {
//     console.error("Ошибка при создании заявки:", err);
//     res.status(500).json({ error: "Ошибка при создании заявки" });
//   }
// });

// // 🧾 GET /tickets — список всех заявок
// app.get("/tickets", async (req, res) => {
//   const result = await pool.query("SELECT * FROM tickets ORDER BY created_at DESC");
//   res.json(result.rows);
// });

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`🚀 Сервер запущен: http://localhost:${PORT}`));
