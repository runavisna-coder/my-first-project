
// ===== ЗАМЕТКИ =====

const openButton = document.getElementById("openApp");
const closeButton = document.getElementById("closeApp");
const appContent = document.getElementById("appContent");

if (openButton && appContent) {
  openButton.addEventListener("click", function() {
    appContent.classList.remove("hidden");
  });
}

if (closeButton && appContent) {
  closeButton.addEventListener("click", function() {
    appContent.classList.add("hidden");
  });
}

// ===== СМЕНА ТЕМЫ =====

const themeButton = document.getElementById("themeToggle");

if (themeButton) {
  themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeButton.textContent = isLight
      ? "🌙 Тёмная тема"
      : "☀️ Светлая тема";
  });
}
