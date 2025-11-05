const express = require('express');
const multer = require('multer');
const path = require('path');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

console.log('Инициализация сервера...');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
pool.connect()
  .then(() => console.log('Подключено к базе данных'))
  .catch(err => console.error('Ошибка подключения:', err));

// Загрузка файлов
// const upload = multer({ dest: 'uploads' });
const upload = multer({ dest: 'uploads' }).array('files', 7);
app.use('/uploads', express.static('uploads'));

// === GET: все категории ===
app.get('/api/categories', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT id, name, parent_id, is_leaf, path FROM categories ORDER BY id
    `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// === POST: создать заявку ===
// === POST: создать заявку (ДО 7 ФАЙЛОВ) ===
app.post('/api/tickets', upload, async (req, res) => {
  try {
    const {
      category_id,
      employee_id = 1,
      location_id,
      description
    } = req.body;

    // Все файлы (может быть 0–7)
    const files = req.files || [];
    const fileUrls = files.map(f => `/uploads/${f.filename}`);

    // Проверка
    if (!category_id || !location_id) {
      return res.status(400).json({ error: 'Выберите категорию и адрес' });
    }

    const query = `
      INSERT INTO tickets 
        (	category_id, employee_id, location_id, description, file_url)
      VALUES 
        ($1, $2, $3, $4, $5)
      RETURNING id, created_at
    `;

    const values = [
      category_id,
      employee_id,
      location_id,
      description || null,
      fileUrls.length > 0 ? '{' + fileUrls.join(',') + '}' : null
    ];

    const result = await pool.query(query, values);
    res.json({ id: result.rows[0].id, created_at: result.rows[0].created_at });
  } catch (err) {
    console.error('Ошибка создания заявки:', err);
    res.status(500).json({ error: err.message });
  }
});

// === GET: все заявки ===
app.get('/api/tickets', async (req, res) => {
  const result = await pool.query(`
    SELECT t.*, c.name as category_name, c.path as category_path
    FROM tickets t
    JOIN categories c ON t.category_id = c.id
    ORDER BY t.id DESC
  `);
  res.json(result.rows);
});

//чтобы в Адресе можно было выбрать ЗУЭС
// === GET: СПИСОК ОТДЕЛОВ ===
app.get('/api/departments', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name FROM departments ORDER BY name');
    res.json(result.rows);
  } catch (err) {
    console.error('Ошибка загрузки отделов:', err);
    res.status(500).json({ error: 'Не удалось загрузить отделы' });
  }
});

// GET: локации по отделу
app.get('/api/locations/:departmentId', async (req, res) => {
  const { departmentId } = req.params;
  const result = await pool.query(
    'SELECT id, room, floor FROM locations WHERE department_id = $1 ORDER BY room',
    [departmentId]
  );
  res.json(result.rows);
});

// POST: создать локацию (если нет)
app.post('/api/locations', async (req, res) => {
  const { department_id, room, floor } = req.body;
  const result = await pool.query(
    `INSERT INTO locations (department_id, room, floor)
     VALUES ($1, $2, $3)
     ON CONFLICT (department_id, room, floor) DO UPDATE SET room = EXCLUDED.room
     RETURNING id`,
    [department_id, room, floor || null]  
  );
  res.json({ id: result.rows[0].id });
});


// === СТАТИЧЕСКИЕ ФАЙЛЫ ===
app.use(express.static(__dirname));

// === ГЛАВНАЯ СТРАНИЦА ===
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер: http://localhost:${PORT}`);
});