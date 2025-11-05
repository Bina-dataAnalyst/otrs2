const express = require('express');
const multer = require('multer');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config();

console.log('Инициализация сервера...');

const app = express();
const cors = require('cors');
app.use(cors());
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

pool.connect()
  .then(() => console.log('✅ Подключено к базе данных'))
  .catch(err => console.error('❌ Ошибка подключения к базе:', err));

// Папка для файлов
const uploadDir = path.join(__dirname, 'uploads');
const upload = multer({ dest: uploadDir });

// Middleware
app.use(express.json());
app.use('/uploads', express.static(uploadDir));

// POST — создать заявку
app.post('/api/tickets', upload.single('file'), async (req, res) => {
  try {
    const { fio, phone, address, floor, description, path: pathStr } = req.body;
    const fileUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const query = `
      INSERT INTO tickets (path, fio, phone, address, floor, description, file_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id
    `;
    const values = [pathStr.split(' → '), fio, phone, address, floor || null, description || null, fileUrl];

    const result = await pool.query(query, values);
    res.json({ message: 'Заявка создана', id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// GET — все заявки (для теста)
app.get('/api/tickets', async (req, res) => {
  const result = await pool.query('SELECT * FROM tickets ORDER BY id DESC');
  res.json(result.rows);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});