document.addEventListener("DOMContentLoaded", function () {
  const workCheckboxes = document.querySelectorAll(".work");
  const areaInput = document.getElementById("area");
  const calculateButton = document.getElementById("calculate");
  const resetButton = document.getElementById("reset");
  const result = document.getElementById("result");

  calculateButton.addEventListener("click", function () {
    const area = Number(areaInput.value);
    const selectedWorks = Array.from(workCheckboxes).filter(function (checkbox) {
      return checkbox.checked;
    });

    if (selectedWorks.length === 0) {
      result.textContent = "Выберите хотя бы один вид работы.";
      return;
    }

    if (!Number.isFinite(area) || area <= 0 || area > 100000) {
      result.textContent = "Введите корректную площадь от 1 до 100 000 м².";
      return;
    }

    const totalPricePerMeter = selectedWorks.reduce(function (sum, checkbox) {
      return sum + Number(checkbox.value);
    }, 0);

    const total = totalPricePerMeter * area;

    result.textContent =
      "Предварительная стоимость: " +
      total.toLocaleString("ru-RU") +
      " BYN";
  });

    if (resetButton) {
    resetButton.addEventListener("click", function () {
      workCheckboxes.forEach(function (checkbox) {
        checkbox.checked = false;
      });

      areaInput.value = "";
      result.textContent = "Здесь появится результат расчёта";
    });
  }
  });
