document.addEventListener("DOMContentLoaded", function () {
  const workSelect = document.getElementById("work");
  const areaInput = document.getElementById("area");
  const calculateButton = document.getElementById("calculate");
  const result = document.getElementById("result");

  if (!workSelect || !areaInput || !calculateButton || !result) {
    console.error("Не найдены элементы калькулятора");
    return;
  }

  calculateButton.addEventListener("click", function () {
    const price = Number(workSelect.value);
    const area = Number(areaInput.value);

    if (!Number.isFinite(area) || area <= 0 || area > 100000) {
      result.textContent = "Введите корректную площадь от 1 до 100 000 м²";
      return;
    }

    const total = price * area;

    result.textContent =
      "Предварительная стоимость: " +
      total.toLocaleString("ru-RU") +
      " BYN";
  });
});
