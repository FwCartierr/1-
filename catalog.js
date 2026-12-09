// --- 1. Функция расчёта ---
function getResult(quantityText, unitAmount, extraAmount) {
  if (quantityText.trim() === "") return "Ошибка: укажите количество";
  const quantity = Number(quantityText);
  if (!Number.isFinite(quantity)) return "Ошибка: введите число";
  if (quantity <= 0) return "Ошибка: нужно положительное целое количество";
  if (!Number.isInteger(quantity)) return "Ошибка: нужно положительное целое количество";
  const totalAmount = unitAmount * quantity + extraAmount;
  return "Итого: " + totalAmount + " ₽";
}

// --- 2. Массив каталога ---
const catalog = [
  { position: 1, name: "Лесная тропа", specs: "3 км · лёгкий маршрут", description: "Тень деревьев и тихая прогулка", image: "./images/forest.png" },
  { position: 2, name: "Берег реки", specs: "5 км · средний маршрут", description: "Дорожка вдоль воды и место отдыха", image: "./images/river.png" },
  { position: 3, name: "Космические шахматы", specs: "1200 ₽ · настольная игра", description: "Логическая игра на трёх уровнях", image: "./images/mountains.png" }
];

// --- 3. Переменные ---
const quantityText = "2";
const unitValue = 450;
const extraValue = 100;

// --- 4. Выбор маршрута (клик по карточкам в каталоге) ---
window.selectRoute = function(routeName) {
  let foundCount = 0;
  console.log(`\n=== ВЫБРАН МАРШРУТ: ${routeName} ===`);
  for (const item of catalog) {
    if (item.name === routeName) {
      foundCount++;
      console.log(item.position + ". " + item.name);
      console.log("Характеристика: " + item.specs);
      console.log("Описание: " + item.description);
      const message = getResult(quantityText, unitValue, extraValue);
      console.log(message);
    }
  }
  if (foundCount === 0) console.log("Запись не найдена:", routeName);
};

// --- 5. Функция фильтрации ---
function filterByText(items, query) {
  const normalized = query.trim().toLowerCase();
  if (normalized === "") return items;
  return items.filter(item => item.name.toLowerCase().includes(normalized));
}

// --- 6. АВТОМАТИЧЕСКИЕ ПРОВЕРКИ ДЛЯ КОНСОЛИ (ПАРА 22) ---
console.log("%c--- ПРОВЕРКИ ПАРА 22 ---", "color: green; font-weight: bold; font-size: 14px;");
console.table(catalog);
console.log("Массив названий (map):", catalog.map(item => item.name));
console.log("Отбор > 8 букв (filter):", catalog.filter(item => item.name.length > 8).length);
console.log("Фильтр (Лес):", filterByText(catalog, "").length);
console.log("Фильтр ('лес'):", filterByText(catalog, "лес"));
console.log("Фильтр (' ЛЕС '):", filterByText(catalog, "  ЛЕС  ").length);
console.log("Фильтр (нет совпадений):", filterByText(catalog, "Космос"));
console.log("%c------------------------", "color: green;");

// --- 7. РАБОТА С DOM НА ГЛАВНОЙ (ПАРА 23) ---
const status = document.querySelector("#status");
if (status) {
  status.textContent = "Записей в каталоге: " + catalog.length;
}

const namesList = document.querySelector("#names");
function renderNames() {
  if (!namesList) return;
  namesList.replaceChildren();
  for (const item of catalog) {
    const line = document.createElement("li");
    line.textContent = item.name;
    namesList.append(line);
  }
}

const showButton = document.querySelector("#show-names");
if (showButton) {
  showButton.addEventListener("click", renderNames);
}

// --- 8. Поиск для консоли ---
window.search = function(query) {
  console.log(`\n🔎 Ищем: "${query}"`);
  const result = filterByText(catalog, query);
  if (result.length === 0) console.log("❌ Ничего не найдено []");
  else { console.table(result); console.log(`✅ Найдено: ${result.length} из ${catalog.length}`); }
  return result;
};
const selectedName = "Лесная тропа";
const found = catalog.find(item => item.name === selectedName);
console.log(found);
// Автозапуск для консоли
window.selectRoute("Лесная тропа");