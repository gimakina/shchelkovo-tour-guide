const STORAGE_KEY = 'shchelkovo-places';

const DEFAULT_PLACES = [
  {
    id: '1',
    name: 'Троицкий собор',
    type: 'Храм',
    address: 'Пролетарский просп., 8',
    description: 'Единственный в России храм, посвящённый цесаревичу Алексию',
    visited: false
  },
  {
    id: '2',
    name: 'Щёлковский историко-художественный музей',
    type: 'Музей',
    address: 'ул. Советская, 54',
    description: 'Расположен в здании 1911 года',
    visited: false
  },
  {
    id: '3',
    name: 'Усадьба Фряново',
    type: 'Усадьба',
    address: 'пос. Фряново',
    description: 'Главный дом 1801 года, не перестраивался',
    visited: false
  },
  {
    id: '4',
    name: 'Усадьба Гребнево',
    type: 'Усадьба',
    address: 'д. Гребнево',
    description: 'Реставрируется, часть территории открыта',
    visited: false
  },
  {
    id: '5',
    name: 'Парк Солнечных часов',
    type: 'Парк',
    address: 'ул. Парковая',
    description: 'Скульптура «Человек-часы» и солнечные часы',
    visited: false
  },
  {
    id: '6',
    name: 'Лесопарк «Спутник»',
    type: 'Парк',
    address: 'мкр. Спутник',
    description: 'Новое общественное пространство',
    visited: false
  }
];

let places = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_PLACES;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(places));
}

function getFilteredPlaces() {
  const query = document.getElementById('search').value.toLowerCase().trim();
  const type = document.getElementById('filter-type').value;
  const visited = document.getElementById('filter-visited').value;

  return places.filter(p => {
    if (query && !p.name.toLowerCase().includes(query)) return false;
    if (type && p.type !== type) return false;
    if (visited === 'visited' && !p.visited) return false;
    if (visited === 'not-visited' && p.visited) return false;
    return true;
  });
}
function render() {
  const list = document.getElementById('places-list');
  const filtered = getFilteredPlaces();

  if (filtered.length === 0) {
    list.innerHTML = '<p class="empty">Ничего не найдено</p>';
    return;
  }

  list.innerHTML = filtered.map(p => `
    <div class="card ${p.visited ? 'visited' : ''}">
      <span class="type-badge type-${p.type.toLowerCase()}">${p.type}</span>
      <h3>${p.name}</h3>
      <p class="address">${p.address || 'Адрес не указан'}</p>
      <p class="description">${p.description || ''}</p>
      <div class="card-actions">
        <button class="btn-visited" onclick="toggleVisited('${p.id}')">
          ${p.visited ? 'Вернуть в план' : 'Посещено'}
        </button>
        <button class="btn-delete" onclick="deletePlace('${p.id}')">Удалить</button>
      </div>
    </div>
  `).join('');
}

document.getElementById('place-form').addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  if (!name) {
    alert('Введите название');
    return;
  }

  const newPlace = {
    id: Date.now().toString(),
    name: name,
    type: document.getElementById('type').value,
    address: document.getElementById('address').value.trim(),
    description: document.getElementById('description').value.trim(),
    visited: false
  };

  places.push(newPlace);
  save();
  render();
  e.target.reset();
});

function toggleVisited(id) {
  const place = places.find(p => p.id === id);
  if (!place) return;
  place.visited = !place.visited;
  save();
  render();
}

function deletePlace(id) {
  if (!confirm('Удалить объект?')) return;
  places = places.filter(p => p.id !== id);
  save();
  render();
}

document.getElementById('search').addEventListener('input', render);
document.getElementById('filter-type').addEventListener('change', render);
document.getElementById('filter-visited').addEventListener('change', render);

render();
