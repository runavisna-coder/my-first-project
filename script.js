
// Находим кнопку открытия
const openButton = document.getElementById("openApp");

// Находим кнопку закрытия
const closeButton = document.getElementById("closeApp");

// Находим содержимое приложения
const appContent = document.getElementById("appContent");

// Открываем заметки
openButton.addEventListener("click", function() {
  appContent.classList.remove("hidden");
});

// Закрываем заметки
closeButton.addEventListener("click", function() {
  appContent.classList.add("hidden");
});
