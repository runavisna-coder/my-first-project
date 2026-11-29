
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

// ===== ЖИВЫЕ ЧАСЫ И ДАТА =====

const clock = document.getElementById("clock");
const date = document.getElementById("date");

function updateTime() {
  const now = new Date();

  if (clock) {
    clock.textContent = now.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
  }

  if (date) {
    date.textContent = now.toLocaleDateString("ru-RU", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  }
}

updateTime();
setInterval(updateTime, 1000);
