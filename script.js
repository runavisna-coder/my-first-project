
// ===== ЗАМЕТКИ =====

const openButton = document.getElementById("openApp");
const closeButton = document.getElementById("closeApp");
const appContent = document.getElementById("appContent");

openButton.addEventListener("click", function() {
  appContent.classList.remove("hidden");
});

closeButton.addEventListener("click", function() {
  appContent.classList.add("hidden");
});

// ===== СМЕНА ТЕМЫ =====

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeButton.textContent = "☀️ Светлая тема";
  } else {
    themeButton.textContent = "🌙 Тёмная тема";
  }
});
