// --- 1. Расчёт ---
function getResult(quantityText, unitAmount, extraAmount) {
  if (quantityText.trim() === "") return "Ошибка: укажите количество";
  const quantity = Number(quantityText);
  if (!Number.isFinite(quantity)) return "Ошибка: введите число";
  if (quantity <= 0) return "Ошибка: нужно положительное целое количество";
  if (!Number.isInteger(quantity)) return "Ошибка: нужно положительное целое количество";
  const totalAmount = unitAmount * quantity + extraAmount;
  return "Итого: " + totalAmount + " ₽";
}

// --- 2. Константы расчёта ---
const unitValue = 450;
const extraValue = 100;

// --- 3. Ссылки на элементы ---
const form = document.querySelector("form");
const result = document.querySelector("#result");

// Очищаем старый результат при любом изменении полей
form.addEventListener("input", function () {
  result.textContent = "";
});

// --- 4. Обработчик отправки ---
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const quantityText = document.querySelector("#quantity").value;
  const select = document.querySelector("#route");
  const itemName = select.options[select.selectedIndex].text;

  // Для «Космических шахмат» берём цену 1200 ₽ и нулевую добавку
  let currentUnit = unitValue;
  let currentExtra = extraValue;
  if (itemName === "Космические шахматы") {
    currentUnit = 1200;
    currentExtra = 0;
  }

  const message = getResult(quantityText, currentUnit, currentExtra);
  result.textContent = itemName + ". " + message;