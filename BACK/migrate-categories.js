//скрипт миграции data → categories



const { Pool } = require('pg');
const crypto = require('crypto');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// === ТВОЙ data ИЗ script.js (вставь сюда) ===
const data = {
  "УЛИЦА": {
    "Уборка территории": "end",
    "Зоны отдыха": {
      "Свет": "end",
      "Скамейки и столы": "end",
      "Клининг": "end",
      "Мусорные урны": "end"
    },
    "Парковка": {
      "Свет": "end",
      "Уборка снега": "end"
    },
    "Уличные работы": {
      "Откололась плитка": "end",
      "Сломалась ливневая канализация": "end"
    },
    "Контейнер ТБО": {
      "Вывезти мусор": "end",
      "Сломан": "end"
    },
    "Деревья и кустарники": {
      "Сухое дерево": "end",
      "Упавшие ветки": "end",
      "Высохшие кустарники": "end",
      "Мешает проезду": "end",
      "Ветки стучат в окна": "end"
    }
  },

"КАБИНЕТ": {
    "Клининг": "end",
    "Кабинетная табличка": "end",
    "Повесить доску / часы / зеркало / и тд": "end",
    "Закрыть провода коробом": "end",
    "Мебель": { "Утилизировать": "end", "Ремонт": "end", "Замена": "end", "Перенести": "end" },
    "Электрика": { "Розетка": "end", "Выключатель": "end", "Свет": "end" },
    "Батареи": { "Жарко": "end", "Холодно": "end", "Течет": "end" },
    "Вентиляция": { "Душно": "end", "Запах": "end" },
    "Кондиционирование": { "Не работает": "end", "Не холодит": "end" },
    "Двери, окна, пол, стены, потолок": {} // ← будет заполнено
  },

  "МЕСТА ОБЩЕГО ПОЛЬЗОВАНИЯ": {
    "Лифт": { "Сломан": "end", "Грязно": "end" },
    "Лестница": {
      "Ступеньки": { "Замена плитки": "end", "Противоскользящая лента": "end" },
      "Перила": "end"
    },
    "Коридор и зоны отдыха": {
      "Двери, окна, пол, стены, потолок": {}, // ← будет раскрыто
      "Клининг": "end",
      "Мебель": { "Ремонт": "end", "Замена": "end" }
    },
    "Переговорные": {
      "Двери, окна, пол, стены, потолок": {}, // ← будет раскрыто
      "Мебель": { "Ремонт": "end", "Замена": "end" },
      "Освещение": "end",
      "Кондиционер": { "Не работает": "end", "Не холодит": "end" },
      "Вентиляция": "end"
    },
    "Туалет": {
      "Двери, окна, пол, стены, потолок": {}, // ← будет раскрыто
      "Вода": {
        "Нет воды": {
          "теплой": "end",
          "холодной": "end"
        },
        "Грязная вода": "end",
        "Течь воды": {
          "унитаз": "end",
          "раковина": "end"
        },
        "Слабый напор": "end",
        "Не останавливается вода из крана": "end",
        "Сломан кран": "end"
      },
      "Расходники": {
        "Туалетная бумага": "end",
        "Освежитель воздуха": "end",
        "Туалетный ершик": "end",
        "Мыло": "end"
      },
      "Унитаз": {
        "Не набирается вода в бачок": "end",
        "Не смывается вода из бачка": "end",
        "Не уходит вода из унитаза": "end"
      },
      "Раковина": { "Не уходит вода": "end", "Трещина": "end" },
      "Электрика": { "Розетка": "end", "Выключатель": "end", "Свет": "end" },
      "Клининг": "end",
      "Бумагодержатель": "end",
      "Не работает сушилка рук": "end"
    },
    "Комната приема пищи": {
      "Двери, окна, пол, стены, потолок": {}, // ← будет раскрыто
      "Вода": {"Нет воды": {
          "теплой": "end",
          "холодной": "end"
        },
        "Грязная вода": "end",
        "Течь воды": "end"
        },
      "Расходники": { "Губки": "end", "Тряпки": "end", "Гель для мытья посуды": "end", "Мыло": "end" },
      "Неисправность техники": { "Чайник": "end", "Микроволновка": "end", "Холодильник": "end" },
      "Переполненные мусорные корзины": "end",
      "Клининг": "end",
      "Замена фильтра": "end"
    }
  }
};

// === ОДИН РАЗ — ОБЩИЙ БЛОК ===
const commonBlock = {
  "Двери": {
    "Замок": "end",
    "Ручка": "end",
    "Провис": "end",
    "Скрип": "end",
    "Не открывается/не закрывается": "end"
  },
  "Стены": {
    "Трещина": "end",
    "Косметический ремонт": "end"
  },
  "Окна": {
    "Дует": "end",
    "Протекает": "end",
    "Сломанная ручка": "end",
    "Не открывается/не закрывается": "end",
    "Жалюзи": "end",
    "Замена стекла": "end",
    "Ремонт откосов": "end",
    "Ремонт подоконников": "end",
    "Ограничитель открывания окна": "end"
  },
  "Пол": {
    "Порвался линолеум": "end",
    "Треснула плитка": "end",
    "Плинтус": "end",
    "Неровный пол": "end"
  },
  "Потолок": {
    "Пятна": "end",
    "Покраска потолка": "end",
    "Осыпается штукатурка": "end",
    "Армстронг, грильято": "end"
  }
};

function applyCommonBlock(obj) {
  for (const key in obj) {
    if (key === "Двери, окна, пол, стены, потолок") {
      obj[key] = { ...commonBlock };
    } else if (typeof obj[key] === "object" && obj[key] !== null && obj[key] !== "end") {
      applyCommonBlock(obj[key]);
    }
  }
}
applyCommonBlock(data);

// === ХЭШ-ФУНКЦИЯ ===
function generateCode(pathArray) {
  const pathStr = pathArray.join(' → ');
  const hash = crypto.createHash('md5').update(pathStr).digest('hex');
  return hash.substring(0, 16); // 16 символов
}

// === МИГРАЦИЯ ===
async function migrate() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('TRUNCATE TABLE categories RESTART IDENTITY CASCADE');

    async function insertNode(node, parentId = null, currentPath = []) {
      for (const [name, value] of Object.entries(node)) {
        const isLeaf = value === "end";
        const isConsumable = name.includes("бумага") || name.includes("мыло") || name.includes("губки") || name.includes("тряпки");

        const fullPath = [...currentPath, name];
        const code = generateCode(fullPath); // УНИКАЛЬНЫЙ ХЭШ

        const res = await client.query(
          `INSERT INTO categories (name, parent_id, is_leaf, is_consumable, code, path)
           VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
          [name, parentId, isLeaf, isConsumable, code, fullPath]
        );
        const id = res.rows[0].id;

        if (!isLeaf && typeof value === "object") {
          await insertNode(value, id, fullPath);
        }
      }
    }

    await insertNode(data);
    await client.query('COMMIT');
    console.log('Миграция завершена! Все коды уникальны.');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Ошибка:', err.message);
  } finally {
    client.release();
  }
}

migrate().then(() => pool.end());