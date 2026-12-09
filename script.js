// --- 1. Функция расчёта из пары 20 ---
function getResult(quantityText, unitAmount, extraAmount) {
  if (quantityText.trim() === "") return "Ошибка: укажите количество";
  
  const quantity = Number(quantityText);
  
  if (!Number.isFinite(quantity)) return "Ошибка: введите число";
  if (quantity <= 0) return "Ошибка: нужно положительное целое количество";
  if (!Number.isInteger(quantity)) return "Ошибка: нужно положительное целое количество";
  
  const totalAmount = unitAmount * quantity + extraAmount;
  return "Итого: " + totalAmount;
}

// --- 2. Массив каталога ---
const catalog = [
  {
    position: 1,
    name: "Лесная тропа",
    specs: "3 км · лёгкий маршрут",
    description: "Тень деревьев и тихая прогулка"
  },
  {
    position: 2,
    name: "Берег реки",
    specs: "5 км · средний маршрут",
    description: "Дорожка вдоль воды и место отдыха"
  },
  {
    position: 3,
    name: "Горный обзор",
    specs: "7 км · сложный маршрут",
    description: "Подъём и панорама с высоты"
  }
];

// --- 3. Переменные ---
let selectedName = "Лесная тропа"; // Изменяемая, чтобы работали кнопки
const quantityText = "2";
const unitValue = 450;
const extraValue = 100;

// --- 4. Функция пересчёта ---
function runCalculation() {
  let foundCount = 0;
  console.log("\n=== РАСЧЁТ ===");
  console.log("Записей:", catalog.length);

  for (const item of catalog) {
    console.log(item.position + ". " + item.name);
    console.log("Характеристика: " + item.specs);
    console.log("Описание: " + item.description);
    
    if (item.name === selectedName) {
      foundCount = foundCount + 1;
      console.log("Выбрано для расчёта:", item.name);
      
      const message = getResult(quantityText, unitValue, extraValue);
      console.log(message);
      console.log("Единица расчёта: усл. руб.");
    }
  }

  console.log("Найдено записей:", foundCount);
  
  if (foundCount === 0) {
    console.log("Запись не найдена:", selectedName);
  }
  if (foundCount > 1) {
    console.log("Проверьте повторяющиеся названия");
  }
}

// --- 5. Функция для кнопок HTML ---
window.selectRoute = function(routeName) {
  selectedName = routeName;
  runCalculation(); // Пересчитываем при клике
};

// Первый запуск при загрузке страницы
runCalculation();