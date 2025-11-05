let categoriesMap = {};
let currentPath = [];
let menuColumns = [];
let currentCategoryId = null;

// === ЗАГРУЗКА КАТЕГОРИЙ ===
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch('http://localhost:3000/api/categories');
    const cats = await res.json();
    cats.forEach(c => categoriesMap[c.id] = c);
    const tree = buildTree(cats);
    renderColumn(tree, 0);
  } catch (err) {
    console.error(err);
    alert('Ошибка загрузки категорий');
  }
});

// === ДЕРЕВО ===
function buildTreeFromArray(children) {
  const obj = {};
  children.forEach(child => obj[child.name] = child);
  return obj;
}

function buildTree(cats) {
  const map = {}, roots = [];
  cats.forEach(c => map[c.id] = { ...c, children: [] });
  cats.forEach(c => c.parent_id ? map[c.parent_id].children.push(map[c.id]) : roots.push(map[c.id]));
  const rootObj = {};
  roots.forEach(root => rootObj[root.name] = root);
  return rootObj;
}

// === РЕНДЕР КОЛОНКИ ===
function renderColumn(obj, level) {
  const container = document.getElementById("menu-container");
  const column = document.createElement("div");
  column.className = "menu-column";
  column.dataset.level = level;

  if (level > 0) {
    const backBtn = document.createElement("button");
    backBtn.className = "back-btn";
    backBtn.innerHTML = "×";
    backBtn.onclick = e => { e.stopPropagation(); goToLevel(level - 1); };
    column.appendChild(backBtn);
  }

  const title = document.createElement("h3");
  title.textContent = level === 0 ? "Выберите раздел" : currentPath[level - 1];
  column.appendChild(title);

  Object.keys(obj).forEach(key => {
    const item = document.createElement("div");
    item.className = "menu-item";
    item.textContent = key;
    const node = obj[key];
    item.onclick = () => selectItem(item, key, node.children?.length > 0 ? node.children : null, level + 1);
    if (node.children?.length > 0) item.classList.add("has-submenu");
    column.appendChild(item);
  });

  container.appendChild(column);
  menuColumns = Array.from(container.children);

  setTimeout(() => column.scrollIntoView({ behavior: "smooth", inline: "nearest" }), 100);
  updateActiveState();
  updateBreadcrumb();
}

// === ВЫБОР ===
function selectItem(item, name, children, level) {
  currentPath = currentPath.slice(0, level - 1);
  currentPath.push(name);

  const container = document.getElementById("menu-container");
  while (container.children.length > level) container.removeChild(container.lastChild);
  menuColumns = Array.from(container.children);

  const currentColumn = menuColumns[level - 1];
  currentColumn?.querySelectorAll(".menu-item.selected").forEach(i => i.classList.remove("selected"));
  item.classList.add("selected");

  updateActiveState();
  updateBreadcrumb();

  if (children?.length > 0) {
    renderColumn(buildTreeFromArray(children), level);
  } else {
    const leaf = Object.values(categoriesMap).find(c => c.is_leaf && c.path[c.path.length - 1] === name);
    if (leaf) {
      currentCategoryId = leaf.id;
      showForm();
    } else {
      alert('Категория не найдена');
    }
  }
}

// === ХЛЕБНЫЕ КРОШКИ ===
function updateBreadcrumb() {
  const breadcrumb = document.getElementById("breadcrumb");
  breadcrumb.innerHTML = "";
  const home = document.createElement("span");
  home.textContent = "Главная";
  home.className = "breadcrumb-path";
  home.onclick = () => goToLevel(0);
  breadcrumb.appendChild(home);

  currentPath.forEach((item, i) => {
    const sep = document.createElement("span");
    sep.textContent = " → "; sep.style.color = "white";
    breadcrumb.appendChild(sep);
    const part = document.createElement("span");
    part.textContent = item;
    part.className = "breadcrumb-path";
    part.onclick = () => goToLevel(i + 1);
    breadcrumb.appendChild(part);
  });

  const arrow = document.createElement("span");
  arrow.textContent = " →"; arrow.style.color = "white";
  breadcrumb.appendChild(arrow);
}

// === ФОРМА ===
function showForm() {
  const container = document.getElementById("form-container");
  container.innerHTML = `
    <div class="final-path"><strong>Выбрано:</strong> ${currentPath.join(" → ")}</div>
    <h2>Заполните данные</h2>
    <form id="request-form" enctype="multipart/form-data">
      <div class="form-group">
        <label>Адрес *</label>
        <div class="custom-select">
          <select name="department_id" required><option value="">Выберите ЗУЭС</option></select>
          <span class="select-arrow">▼</span>
        </div>
      </div>
      <div class="form-group">
        <label>Кабинет *</label>
        <div class="input-wrapper">
          <input type="text" name="room" required placeholder="101" list="room-suggestions">
        </div>
      </div>
      <div class="form-group">
        <label>Этаж</label>
        <div class="input-wrapper">
          <input type="text" name="floor" placeholder="3">
        </div>
      </div>
      <div class="form-group">
        <label>Описание</label>
        <div class="input-wrapper">
          <textarea name="description" placeholder="Что случилось?" maxlength="200"></textarea>
        </div>
      </div>
      <div class="form-group">
        <label>Фото / файлы (до 7)</label>
        <div class="file-upload-area">
          <input name="files" type="file" multiple accept="image/*,.pdf" id="file-input" class="hidden">
          <label for="file-input" class="upload-btn">Добавить файлы</label>
          <div class="file-list" id="file-list"></div>
        </div>
      </div>
      <button type="submit" class="submit-btn">Отправить заявку</button>
    </form>
  `;
  container.classList.remove("hidden");
  setTimeout(() => container.scrollIntoView({ behavior: "smooth", block: "center" }), 100);

  const form = document.getElementById("request-form");
  const fileInput = form.querySelector('#file-input');
  const fileList = form.querySelector('#file-list');
  const maxFiles = 7;

  // === ДОБАВИТЬ МОДАЛКУ ОДИН РАЗ ===
  if (!document.getElementById('file-preview-modal')) {
    document.body.insertAdjacentHTML('beforeend', `
      <div id="file-preview-modal" class="modal hidden">
        <div class="modal-content">
          <span class="modal-close">X</span>
          <div class="preview-container">
            <img id="preview-img" class="hidden" />
            <iframe id="preview-pdf" class="hidden"></iframe>
            <div id="preview-unsupported">Тип файла не поддерживается</div>
          </div>
        </div>
      </div>
    `);
  }

  // === ФУНКЦИИ ===
  function addFileToList(file) {
  const item = document.createElement('div');
  item.className = 'file-item';
  item.dataset.fileName = file.name;

  const size = (file.size / 1024).toFixed(1) + ' KB';
  const ext = file.name.split('.').pop().toLowerCase();
  const icon = ['jpg','jpeg','png','gif'].includes(ext) ? 'Image' : 
               ext === 'pdf' ? 'PDF' : 'File';

  item.innerHTML = `
    <div class="file-preview-area">
      <div class="file-info">
        <div>
          <div class="file-name" title="${file.name}">${file.name}</div>
          <div class="file-size">${size}</div>
        </div>
      </div>
    </div>
    <button type="button" class="remove-file" title="Удалить">X</button>
  `;

  // === УДАЛЕНИЕ ===
  item.querySelector('.remove-file').onclick = e => {
    e.stopPropagation(); // ← ВАЖНО!
    item.remove();
    updateFileInput();
  };

  // === ПРЕДПРОСМОТР ПО ВСЕЙ КАРТОЧКЕ ===
  item.onclick = e => {
    // Не срабатывает при клике на кнопку X
    if (e.target.closest('.remove-file')) return;

    const url = URL.createObjectURL(file);
    const modal = document.getElementById('file-preview-modal');
    const img = document.getElementById('preview-img');
    const pdf = document.getElementById('preview-pdf');
    const unsupported = document.getElementById('preview-unsupported');

    img.classList.add('hidden');
    pdf.classList.add('hidden');
    unsupported.classList.add('hidden');

    if (file.type.startsWith('image/')) {
      img.src = url;
      img.classList.remove('hidden');
    } else if (file.type === 'application/pdf') {
      pdf.src = url;
      pdf.classList.remove('hidden');
    } else {
      unsupported.classList.remove('hidden');
    }

    modal.classList.remove('hidden');
  };

  fileList.appendChild(item);
  updateFileInput();
}

  function updateFileInput() {
    const dt = new DataTransfer();
    fileList.querySelectorAll('.file-item').forEach(item => {
      const fileName = item.dataset.fileName;
      const file = Array.from(fileInput.files).find(f => f.name === fileName);
      if (file) dt.items.add(file);
    });
    fileInput.files = dt.files;
  }

  // === ЗАГРУЗКА ФАЙЛОВ ===
  fileInput.addEventListener('change', () => {
    const currentFiles = Array.from(fileList.children).map(i => i.dataset.fileName);
    const newFiles = Array.from(fileInput.files);
    const allNames = [...currentFiles, ...newFiles.map(f => f.name)];

    if (allNames.length > maxFiles) {
      alert(`Максимум ${maxFiles} файлов!`);
      fileInput.value = '';
      return;
    }

    fileList.innerHTML = '';
    newFiles.forEach(addFileToList);
  });

  // === ЗАКРЫТИЕ МОДАЛКИ ===
  document.querySelector('.modal-close').onclick = () => {
    const modal = document.getElementById('file-preview-modal');
    const img = document.getElementById('preview-img');
    modal.classList.add('hidden');
    if (img.src) URL.revokeObjectURL(img.src);
    document.getElementById('preview-pdf').src = '';
  };

  window.onclick = e => {
    const modal = document.getElementById('file-preview-modal');
    if (e.target === modal) {
      modal.classList.add('hidden');
      const img = document.getElementById('preview-img');
      if (img.src) URL.revokeObjectURL(img.src);
      document.getElementById('preview-pdf').src = '';
    }
  };

  // === ОТДЕЛЫ ===
  const deptSelect = form.querySelector('[name="department_id"]');
  fetch('/api/departments')
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(depts => {
      depts.forEach(d => {
        const opt = new Option(d.name, d.id);
        deptSelect.appendChild(opt);
      });
    })
    .catch(() => alert('Ошибка загрузки адресов'));

  // === КАБИНЕТЫ ===
  deptSelect.addEventListener('change', async () => {
    const deptId = deptSelect.value;
    if (!deptId) return;
    const locations = await fetch(`/api/locations/${deptId}`).then(r => r.json());
    const roomInput = form.querySelector('[name="room"]');
    roomInput.value = '';

    const old = document.getElementById('room-suggestions');
    if (old) old.remove();

    const datalist = document.createElement('datalist');
    datalist.id = 'room-suggestions';
    locations.forEach(loc => {
      const opt = new Option(`${loc.room} (этаж ${loc.floor || '?'})`, loc.room);
      datalist.appendChild(opt);
    });
    roomInput.setAttribute('list', 'room-suggestions');
    document.body.appendChild(datalist);
  });

  // === ОТПРАВКА ===
  form.onsubmit = async e => {
    e.preventDefault();
    const formData = new FormData(form);

    const locationRes = await fetch('/api/locations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        department_id: formData.get('department_id'),
        room: formData.get('room'),
        floor: formData.get('floor') || null
      })
    });
    const { id: location_id } = await locationRes.json();

    formData.append('employee_id', 1);
    formData.append('location_id', location_id);
    formData.append('category_id', currentCategoryId);

    try {
      const res = await fetch('/api/tickets', { method: 'POST', body: formData });
      const data = await res.json();
      if (res.ok) {
        alert(`Заявка №${data.id} отправлена!`);
        container.classList.add("hidden");
        currentPath = [];
        currentCategoryId = null;
        goToLevel(0);
      } else {
        alert('Ошибка: ' + (data.error || 'Неизвестная ошибка'));
      }
    } catch {
      alert('Сервер не запущен');
    }
  };
}

// === НАЗАД ===
function goToLevel(targetLevel) {
  if (targetLevel < 0) return;
  currentPath = currentPath.slice(0, targetLevel);
  const container = document.getElementById("menu-container");
  while (container.children.length > targetLevel + 1) container.removeChild(container.lastChild);
  menuColumns = Array.from(container.children);
  updateActiveState();
  updateBreadcrumb();
  if (targetLevel === 0) document.getElementById("form-container").classList.add("hidden");
}

function updateActiveState() {
  menuColumns.forEach((col, i) => {
    col.classList.remove("active", "inactive");
    if (i === menuColumns.length - 1) col.classList.add("active");
    else if (i < menuColumns.length - 1) col.classList.add("inactive");

    const expected = currentPath[i];
    if (expected) {
      const item = Array.from(col.querySelectorAll(".menu-item")).find(el => el.textContent === expected);
      if (item) item.classList.add("selected");
    }
  });
}