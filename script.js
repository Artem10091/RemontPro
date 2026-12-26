
document.addEventListener("DOMContentLoaded", function () {
  // МОБИЛЬНОЕ МЕНЮ
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
      );
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
      });
    });
  }

  // КАЛЬКУЛЯТОР
  const workCheckboxes = document.querySelectorAll(".work");
  const areaInput = document.getElementById("area");
  const calculateButton = document.getElementById("calculate");
  const resetButton = document.getElementById("reset");
  const result = document.getElementById("result");

  if (
    areaInput &&
    calculateButton &&
    resetButton &&
    result
  ) {
    calculateButton.addEventListener("click", function () {
      const area = Number(areaInput.value);

      const selectedWorks = Array.from(workCheckboxes).filter(
        function (checkbox) {
          return checkbox.checked;
        }
      );

      if (selectedWorks.length === 0) {
        result.textContent = "Выберите хотя бы один вид работы.";
        return;
      }

      if (!Number.isFinite(area) || area <= 0 || area > 100000) {
        result.textContent =
          "Введите корректную площадь от 1 до 100 000 м².";
        return;
      }

      const totalPricePerMeter = selectedWorks.reduce(
        function (sum, checkbox) {
          return sum + Number(checkbox.value);
        },
        0
      );

      const total = totalPricePerMeter * area;

      result.textContent =
        "Предварительная стоимость: " +
        total.toLocaleString("ru-RU") +
        " BYN";
    });

    resetButton.addEventListener("click", function () {
      workCheckboxes.forEach(function (checkbox) {
        checkbox.checked = false;
      });

      areaInput.value = "";
      result.textContent = "Здесь появится результат расчёта";
    });
  }

  // ДЕМОНСТРАЦИОННАЯ ФОРМА
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      alert(
        "Это демонстрационная форма. Для приёма заявок необходимо подключить сервис отправки данных."
      );
    });
  }
});
