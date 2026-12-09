// 1. Массив каталога
const catalog = [
  { position: 1, name: "Лесная тропа", specs: "3 км · лёгкий маршрут", description: "Тень деревьев и тихая прогулка" },
  { position: 2, name: "Берег реки", specs: "5 км · средний маршрут", description: "Дорожка вдоль воды и место отдыха" },
  { position: 3, name: "Горный обзор", specs: "7 км · сложный маршрут", description: "Подъём и панорама с высоты" }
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

// 4. Отрисовка карточек
function renderCatalog(items) {
  catalogList.replaceChildren(); // Очищаем список
  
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
    catalogList.append(card);
  }

  // 5. Счётчик внизу
  if (items.length === 0) {
    statusText.textContent = "Ничего не найдено";
  } else {
    statusText.textContent = "Показано: " + items.length + " из " + catalog.length;
  }
}

// 6. Первый запуск (показываем всё)
renderCatalog(catalog);

// 7. Слушаем ввод в поиске
searchInput.addEventListener("input", function () {
  const found = filterByText(catalog, searchInput.value);
  renderCatalog(found);
});