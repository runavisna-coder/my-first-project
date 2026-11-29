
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

// ===== ЧАСЫ И ДАТА =====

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

// ===== ЭКРАНЫ СООБЩЕНИЙ =====

const homeScreen = document.getElementById("homeScreen");
const messagesApp = document.getElementById("messagesApp");
const openMessages = document.getElementById("openMessages");
const messagesBack = document.getElementById("messagesBack");

const chatList = document.getElementById("chatList");
const taehyungChat = document.getElementById("taehyungChat");
const openTaehyungChat = document.getElementById("openTaehyungChat");
const chatBack = document.getElementById("chatBack");

if (openMessages) {
  openMessages.addEventListener("click", function() {
    homeScreen.classList.add("hidden");
    messagesApp.classList.remove("hidden");
    chatList.classList.remove("hidden");
    taehyungChat.classList.add("hidden");
  });
}

if (messagesBack) {
  messagesBack.addEventListener("click", function() {
    messagesApp.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });
}

if (openTaehyungChat) {
  openTaehyungChat.addEventListener("click", function() {
    chatList.classList.add("hidden");
    taehyungChat.classList.remove("hidden");
  });
}

if (chatBack) {
  chatBack.addEventListener("click", function() {
    taehyungChat.classList.add("hidden");
    chatList.classList.remove("hidden");
  });
}

// ===== ОТПРАВКА СООБЩЕНИЙ =====

const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");
const messageHistory = document.getElementById("messageHistory");

if (messageForm && messageInput && messageHistory) {
  messageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = messageInput.value.trim();

    if (text === "") {
      return;
    }

    const message = document.createElement("div");
    message.classList.add("message", "sent");

    const messageText = document.createElement("span");
    messageText.textContent = text;

    const messageTime = document.createElement("small");
    messageTime.textContent = new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit"
    });

    message.appendChild(messageText);
    message.appendChild(messageTime);

    messageHistory.appendChild(message);

    messageInput.value = "";
    messageHistory.scrollTop = messageHistory.scrollHeight;
  });
}
