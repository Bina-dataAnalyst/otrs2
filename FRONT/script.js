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
//   "КАБИНЕТ": {
//     "Клининг": "end",
//     "Кабинетная табличка": "end",
//     "Повесить доску / часы / зеркало / и тд": "end",
//     "Закрыть провода коробом": "end",
//     "Мебель": {
//       "Утилизировать": "end",
//       "Ремонт": "end",
//       "Замена": "end",
//       "Перенести": "end"
//     },
//     "Электрика": {
//       "Розетка": "end",
//       "Выключатель": "end",
//       "Свет": "end"
//     },
//     "Батареи": {
//       "Жарко": "end",
//       "Холодно": "end",
//       "Течет": "end"
//     },
//     "Вентиляция": {
//       "Душно": "end",
//       "Запах": "end"
//     },
//     "Кондиционирование": {
//       "Не работает": "end",
//       "Не холодит": "end"
//     },
//     "Двери, окна, пол, стены, потолок": {
//       "Двери": {
//         "Замок": "end",
//         "Ручка": "end",
//         "Провис": "end",
//         "Скрип": "end",
//         "Не открывается/не закрывается": "end"
//       },
//       "Стены": {
//         "Трещина": "end",
//         "Косметический ремонт": "end"
//       },
//       "Окна": {
//         "Дует": "end",
//         "Протекает": "end",
//         "Сломанная ручка": "end",
//         "Не открывается/не закрывается": "end",
//         "Жалюзи": "end",
//         "Замена стекла": "end",
//         "Ремонт откосов": "end",
//         "Ремонт подоконников": "end",
//         "Ограничитель открывания окна": "end"
//       },
//       "Пол": {
//         "Порвался линолеум": "end",
//         "Треснула плитка": "end",
//         "Плинтус": "end",
//         "Неровный пол": "end"
//       },
//       "Потолок": {
//         "Пятна": "end",
//         "Покраска потолка": "end",
//         "Осыпается штукатурка": "end",
//         "Армстронг, грильято": "end"
//       }
//     }
//   },
//   "МЕСТА ОБЩЕГО ПОЛЬЗОВАНИЯ": {
//     "Лифт": {
//       "Сломан": "end",
//       "Грязно": "end"
//     },
//     "Лестница": {
//       "Ступеньки": {
//         "Замена плитки": "end",
//         "Противоскользящая лента": "end"
//       },
//       "Перила": "end"
//     },
//     "Коридор и зоны отдыха": {
//       "Двери, окна, пол, стены, потолок": { /* такой же как в кабинете */ },
//       "Клининг": "end",
//       "Мебель": {
//         "Ремонт": "end",
//         "Замена": "end"
//       }
//     },
//     "Переговорные": {
//       "Двери, окна, пол, стены, потолок": { /* копия */ },
//       "Мебель": {
//         "Ремонт": "end",
//         "Замена": "end"
//       },
//       "Освещение": "end",
//       "Кондиционер": {
//         "Не работает": "end",
//         "Не холодит": "end"
//       },
//       "Вентиляция": "end"
//     },
//     "Туалет": {
//       "Двери, окна, пол, стены, потолок": { /* копия */ },
//       "Вода": {
//         "Нет воды (теплой)": "end",
//         "Нет воды (холодной)": "end",
//         "Грязная вода": "end",
//         "Течь воды (унитаз)": "end",
//         "Течь воды (раковина)": "end",
//         "Слабый напор": "end",
//         "Не останавливается вода из крана": "end",
//         "Сломан кран": "end"
//       },
//       "Расходники": {
//         "Туалетная бумага": "end",
//         "Освежитель воздуха": "end",
//         "Туалетный ершик": "end",
//         "Мыло": "end"
//       },
//       "Унитаз": {
//         "Не набирается вода в бачок": "end",
//         "Не смывается вода из бачка": "end",
//         "Не уходит вода из унитаза": "end"
//       },
//       "Раковина": {
//         "Не уходит вода": "end",
//         "Трещина": "end"
//       },
//       "Электрика": {
//         "Розетка": "end",
//         "Выключатель": "end",
//         "Свет": "end"
//       },
//       "Клининг": "end",
//       "Бумагодержатель": "end",
//       "Не работает сушилка рук": "end"
//     },
//     "Комната приема пищи": {
//       "Двери, окна, пол, стены, потолок": { /* копия */ },
//       "Вода": { /* копия из туалета */ },
//       "Расходники": {
//         "Губки": "end",
//         "Тряпки": "end",
//         "Гель для мытья посуды": "end",
//         "Мыло": "end"
//       },
//       "Неисправность техники": {
//         "Чайник": "end",
//         "Микроволновка": "end",
//         "Холодильник": "end"
//       },
//       "Переполненные мусорные корзины": "end",
//       "Клининг": "end",
//       "Замена фильтра": "end"
//     }
//   }
// };

// // Копируем повторяющиеся блоки
// const commonBlock = {
//   "Двери": {
//     "Замок": "end", "Ручка": "end", "Провис": "end", "Скрип": "end", "Не открывается/не закрывается": "end"
//   },
//   "Стены": { "Трещина": "end", "Косметический ремонт": "end" },
//   "Окна": {
//     "Дует": "end", "Протекает": "end", "Сломанная ручка": "end", "Не открывается/не закрывается": "end",
//     "Жалюзи": "end", "Замена стекла": "end", "Ремонт откосов": "end", "Ремонт подоконников": "end",
//     "Ограничитель открывания окна": "end"
//   },
//   "Пол": { "Порвался линолеум": "end", "Треснула плитка": "end", "Плинтус": "end", "Неровный пол": "end" },
//   "Потолок": { "Пятна": "end", "Покраска потолка": "end", "Осыпается штукатурка": "end", "Армстронг, грильято": "end" }
// };

// ["КАБИНЕТ", "МЕСТА ОБЩЕГО ПОЛЬЗОВАНИЯ"].forEach(section => {
//   Object.keys(data[section]).forEach(key => {
//     if (key.includes("Двери, окна, пол, стены, потолок")) {
//       data[section][key] = commonBlock;
//     }
//   });
// });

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

// === ПРИМЕНЯЕМ ВЕЗДЕ, ГДЕ ЕСТЬ ===
function applyCommonBlock(obj) {
  for (const key in obj) {
    if (key === "Двери, окна, пол, стены, потолок") {
      obj[key] = { ...commonBlock }; // копия
    } else if (typeof obj[key] === "object" && obj[key] !== null) {
      applyCommonBlock(obj[key]);
    }
  }
}

// Применяем рекурсивно ко всему дереву
applyCommonBlock(data);

let currentPath = [];
let menuColumns = [];

document.addEventListener("DOMContentLoaded", () => {
  renderColumn(data, 0);
});

// function renderColumn(obj, level) {
//   const container = document.getElementById("menu-container");
  
//   const column = document.createElement("div");
//   column.className = "menu-column";
//   column.dataset.level = level;

//   const title = document.createElement("h3");
//   title.textContent = level === 0 ? "Выберите раздел" : currentPath[level - 1];
//   column.appendChild(title);

//   Object.keys(obj).forEach(key => {
//     const item = document.createElement("div");
//     item.className = "menu-item";
//     item.textContent = key;

//     if (obj[key] !== "end") {
//       item.classList.add("has-submenu");
//       item.onclick = () => selectItem(item, key, obj[key], level + 1);
//     } else {
//       item.onclick = () => {
//         selectItem(item, key, null, level + 1);
//         setTimeout(showForm, 300);
//       };
//     }

//     column.appendChild(item);
//   });

//   container.appendChild(column);
//   menuColumns = Array.from(container.children);

//   // Прокрутка к новой колонке
//   setTimeout(() => {
//     column.scrollIntoView({ behavior: "smooth", inline: "nearest" });
//   }, 100);

//   updateActiveState();
// }

function renderColumn(obj, level) {
  const container = document.getElementById("menu-container");
  
  const column = document.createElement("div");
  column.className = "menu-column";
  column.dataset.level = level;

  // === КНОПКА НАЗАД ===
  if (level > 0) {
    const backBtn = document.createElement("button");
    backBtn.className = "back-btn";
    backBtn.innerHTML = "×";
    backBtn.onclick = (e) => {
      e.stopPropagation();
      goToLevel(level - 1);
    };
    column.appendChild(backBtn);
  }

  const title = document.createElement("h3");
  title.textContent = level === 0 ? "Выберите раздел" : currentPath[level - 1];
  column.appendChild(title);

  Object.keys(obj).forEach(key => {
    const item = document.createElement("div");
    item.className = "menu-item";
    item.textContent = key;

    if (obj[key] !== "end") {
      item.classList.add("has-submenu");
      item.onclick = () => selectItem(item, key, obj[key], level + 1);
    } else {
      item.onclick = () => {
        selectItem(item, key, null, level + 1);
        setTimeout(showForm, 300);
      };
    }

    column.appendChild(item);
  });

  container.appendChild(column);
  menuColumns = Array.from(container.children);

  setTimeout(() => {
    column.scrollIntoView({ behavior: "smooth", inline: "nearest" });
  }, 100);

  updateActiveState();
}

function selectItem(item, key, subObj, nextLevel) {
  // Снять выделение
  document.querySelectorAll(".menu-item.selected").forEach(i => {
    i.classList.remove("selected");
  });
  item.classList.add("selected");

  // Обновить путь
  currentPath = currentPath.slice(0, nextLevel - 1);
  currentPath.push(key);
  updateBreadcrumb();

  // Удалить колонки правее
  const container = document.getElementById("menu-container");
  while (container.children.length > nextLevel) {
    container.removeChild(container.lastChild);
  }

  // Добавить новую
  if (subObj && subObj !== "end") {
    renderColumn(subObj, nextLevel);
  }
}

function updateActiveState() {
  menuColumns.forEach((col, i) => {
    col.classList.remove("active", "inactive");
    if (i === menuColumns.length - 1) {
      col.classList.add("active");
    } else if (i < menuColumns.length - 1) {
      col.classList.add("inactive");
    }
  });
}

// function updateBreadcrumb() {
//   document.getElementById("breadcrumb").textContent = currentPath.join(" → ") + " →";
// }

function updateBreadcrumb() {
  const breadcrumb = document.getElementById("breadcrumb");
  breadcrumb.innerHTML = ""; // очищаем

  // Главная
  const home = document.createElement("span");
  home.textContent = "Главная";
  home.className = "breadcrumb-path";
  home.onclick = () => goToLevel(0);
  breadcrumb.appendChild(home);

  // Путь
  currentPath.forEach((item, i) => {
    const separator = document.createElement("span");
    separator.textContent = " → ";
    separator.style.color = "white";
    breadcrumb.appendChild(separator);

    const part = document.createElement("span");
    part.textContent = item;
    part.className = "breadcrumb-path";
    part.onclick = () => goToLevel(i + 1);
    breadcrumb.appendChild(part);
  });

  // Стрелка в конец
  const arrow = document.createElement("span");
  arrow.textContent = " →";
  arrow.style.color = "white";
  breadcrumb.appendChild(arrow);
}

function showForm() {
  //Это если я захочу чтобы форма открывалась не внизу а поверх 
  // const overlay = document.getElementById("form-overlay");
  // const content = document.getElementById("form-content");

  // content.innerHTML = `
  //   <div class="final-path">
  //     <strong>Выбрано:</strong> ${currentPath.join(" → ")}
  //   </div>
  //   <h2>Заполните данные</h2>
  //   <form id="request-form">
  //     <div class="form-group"><label>ФИО *</label><input type="text" required placeholder="Иванов Иван Иванович"/></div>
  //     <div class="form-group"><label>Телефон *</label><input type="tel" required placeholder="+7 (999) 123-45-67"/></div>
  //     <div class="form-group"><label>Адрес / Кабинет *</label><input type="text" required placeholder="Каб. 407, 4 этаж"/></div>
  //     <div class="form-group"><label>Этаж</label><input type="text" placeholder="4"/></div>
  //     <div class="form-group"><label>Описание (до 200 символов)</label><textarea maxlength="200" placeholder="Дверь в туалете скрипит и не закрывается плотно. Нужно смазать петли или заменить."></textarea></div>
  //     <div class="form-group"><label>Фото / файл</label><input type="file" accept="image/*,.pdf" class="file-input" /></div>
  //     <button type="submit">Отправить заявку</button>
  //   </form>
  // `;
  // container.classList.remove("hidden");
  // container.scrollIntoView({ behavior: "smooth" });

  // document.getElementById("request-form").onsubmit = e => {
  //   e.preventDefault();
  //   alert("Заявка отправлена!\nПуть: " + currentPath.join(" → "));
  // };
  // overlay.classList.add("active");

  const container = document.getElementById("form-container");
  container.innerHTML = `
    <div class="final-path">
      <strong>Выбрано:</strong> ${currentPath.join(" → ")}
    </div>
    <h2>Заполните данные</h2>
    <form id="request-form">
  <div class="form-group">
    <label>ФИО *</label>
    <input name="fio" type="text" required placeholder="Иванов Иван Иванович"/>
  </div>
  <div class="form-group">
    <label>Телефон *</label>
    <input name="phone" type="tel" required placeholder="+7 (999) 123-45-67"/>
  </div>
  <div class="form-group">
    <label>Адрес / Кабинет *</label>
    <input name="address" type="text" required placeholder="Каб. 407, 4 этаж"/>
  </div>
  <div class="form-group">
    <label>Этаж</label>
    <input name="floor" type="text" placeholder="4"/>
  </div>
  <div class="form-group">
    <label>Описание</label>
    <textarea name="description" maxlength="200"
      placeholder="Дверь в туалете скрипит..."></textarea>
  </div>
  <div class="form-group">
    <label>Фото / файл</label>
    <input name="file" type="file" accept="image/*,.pdf" class="file-input" />
  </div>
  <button type="submit">Отправить заявку</button>
</form>
  `;
  container.classList.remove("hidden");
  container.scrollIntoView({ behavior: "smooth" });

  // document.getElementById("request-form").onsubmit = e => {
  //   e.preventDefault();
  //   alert("Заявка отправлена!\nПуть: " + currentPath.join(" → "));
  // };

  // === ОТПРАВКА НА СЕРВЕР ===
  document.getElementById("request-form").onsubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    formData.append('path', currentPath.join(' → ')); // пока так

    try {
      const res = await fetch('http://localhost:3000/api/tickets', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();

      if (res.ok) {
        alert(`Заявка №${data.id} отправлена!`);
        closeForm();
      } else {
        alert('Ошибка: ' + data.error);
      }
    } catch (err) {
      alert('Сервер не запущен. Запусти: node app.js');
    }
  };
}

function goToLevel(targetLevel) {
  if (targetLevel < 0) return;

  // Обновляем путь
  currentPath = currentPath.slice(0, targetLevel);

  // Удаляем колонки правее
  const container = document.getElementById("menu-container");
  while (container.children.length > targetLevel + 1) {
    container.removeChild(container.lastChild);
  }

  menuColumns = Array.from(container.children);
  updateActiveState();
  updateBreadcrumb();

  // Если уровень 0 — скрыть форму
  if (targetLevel === 0) {
    document.getElementById("form-container").classList.add("hidden");
  }
}