// --- 1. Расчёт (перенесено с пары 20 без изменений) ---
function getResult(quantityText, unitAmount, extraAmount) {
  if (quantityText.trim() === "") return "Ошибка: укажите количество";
  const quantity = Number(quantityText);
  if (!Number.isFinite(quantity)) return "Ошибка: введите число";
  if (quantity <= 0) return "Ошибка: нужно положительное целое количество";
  if (!Number.isInteger(quantity)) return "Ошибка: нужно положительное целое количество";
  const totalAmount = unitAmount * quantity + extraAmount;
  return "Итого: " + totalAmount;
}

// --- 2. Константы расчёта (те же значения, что на паре 20) ---
const unitValue = 450;
const extraValue = 100;

// --- 3. Ссылки на элементы ---
const form = document.querySelector("form");
const result = document.querySelector("#result");

// --- 4. Обработчик отправки ---
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Количество из поля
  const quantityText = document.querySelector("#quantity").value;

  // Название выбранной позиции (видимая подпись, не value)
  const select = document.querySelector("#route");
  const itemName = select.options[select.selectedIndex].text;

  // Расчёт
  const message = getResult(quantityText, unitValue, extraValue);

  // Вывод на страницу
  result.textContent = itemName + ". " + message;
});