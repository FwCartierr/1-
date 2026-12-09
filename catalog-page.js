// 1. Массив каталога
const catalog = [
  { position: 1, name: "Лесная тропа", specs: "3 км · лёгкий маршрут", description: "Тень деревьев и тихая прогулка", image: "./images/forest.png" },
  { position: 2, name: "Берег реки", specs: "5 км · средний маршрут", description: "Дорожка вдоль воды и место отдыха", image: "./images/river.png" },
  { position: 3, name: "Космические шахматы", specs: "1200 ₽ · настольная игра", description: "Логическая игра на трёх уровнях", image: "./images/mountains.png" }
];

// 2. Функция фильтрации
function filterByText(items, query) {
  const normalized = query.trim().toLowerCase();
  if (normalized === "") return items;
  return items.filter(item => item.name.toLowerCase().includes(normalized));
}

// 3. Элементы страницы
const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");
const searchInput = document.querySelector("#search");
const STORAGE_KEY = "catalog-search-query";

// 4. Отрисовка карточек
function renderCatalog(items) {
  catalogList.replaceChildren();

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h2");
    title.textContent = item.name;

    const specs = document.createElement("p");
    specs.textContent = item.specs;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    card.append(title, specs, desc);

    if (item.image) {
      const photo = document.createElement("img");
      photo.src = item.image;
      photo.alt = item.name;
      card.append(photo);
    }

    catalogList.append(card);
  }

  // 5. Счётчик внизу
  if (items.length === 0) {
    statusText.textContent = "Ничего не найдено";
  } else {
    statusText.textContent = "Показано: " + items.length + " из " + catalog.length;
  }
}

// 6. Первый запуск и восстановление поиска после обновления
const savedQuery = sessionStorage.getItem(STORAGE_KEY) || "";
searchInput.value = savedQuery;
renderCatalog(filterByText(catalog, savedQuery));

// 7. Слушаем ввод в поиске и сохраняем запрос
searchInput.addEventListener("input", function () {
  sessionStorage.setItem(STORAGE_KEY, searchInput.value);
  const found = filterByText(catalog, searchInput.value);
  renderCatalog(found);
});