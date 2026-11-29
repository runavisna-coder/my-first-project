alert("JAVASCRIPT ЗАПУСТИЛСЯ");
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
const lockClock = document.getElementById("lockClock");
const lockDate = document.getElementById("lockDate");

function updateTime() {
  const now = new Date();

  const time = now.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });

  const fullDate = now.toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  if (clock) clock.textContent = time;
  if (lockClock) lockClock.textContent = time;
  if (date) date.textContent = fullDate;
  if (lockDate) lockDate.textContent = fullDate;
}

updateTime();
setInterval(updateTime, 1000);

// ===== ГЛАВНЫЙ ЭКРАН И ПРИЛОЖЕНИЯ =====

const homeScreen = document.getElementById("homeScreen");

const appButtons = document.querySelectorAll("[data-open-app]");
const appBackButtons = document.querySelectorAll(".app-back");

let currentApp = null;

appButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const appId = button.dataset.openApp;
    const app = document.getElementById(appId);

    if (!app || !homeScreen) return;

    homeScreen.classList.add("hidden");
    app.classList.remove("hidden");

    currentApp = app;
  });
});

appBackButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    if (!currentApp || !homeScreen) return;

    currentApp.classList.add("hidden");
    homeScreen.classList.remove("hidden");

    currentApp = null;
  });
});

// ===== СООБЩЕНИЯ =====

const messagesApp = document.getElementById("messagesApp");
const openMessages = document.getElementById("openMessages");
const messagesBack = document.getElementById("messagesBack");
const chatList = document.getElementById("chatList");
const taehyungChat = document.getElementById("taehyungChat");
const openTaehyungChat = document.getElementById("openTaehyungChat");
const chatBack = document.getElementById("chatBack");

if (openMessages && homeScreen && messagesApp) {
  openMessages.addEventListener("click", function() {
    homeScreen.classList.add("hidden");
    messagesApp.classList.remove("hidden");

    if (chatList) chatList.classList.remove("hidden");
    if (taehyungChat) taehyungChat.classList.add("hidden");
  });
}

if (messagesBack && homeScreen && messagesApp) {
  messagesBack.addEventListener("click", function() {
    messagesApp.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });
}

if (openTaehyungChat && chatList && taehyungChat) {
  openTaehyungChat.addEventListener("click", function() {
    chatList.classList.add("hidden");
    taehyungChat.classList.remove("hidden");
  });
}

if (chatBack && chatList && taehyungChat) {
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

    if (text === "") return;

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

// ===== БЛОКИРОВКА ТЕЛЕФОНА =====

const lockScreen = document.getElementById("lockScreen");
const pinScreen = document.getElementById("pinScreen");
const showPin = document.getElementById("showPin");
const pinBack = document.getElementById("pinBack");
const pinDots = document.getElementById("pinDots");
const pinError = document.getElementById("pinError");

const pinButtons = document.querySelectorAll("[data-digit]");
const deleteButton = document.querySelector('[data-action="delete"]');

const correctPin = "3301";
let enteredPin = "";

function updatePinDots() {
  if (!pinDots) return;

  let dots = "";

  for (let i = 0; i < 4; i++) {
    dots += i < enteredPin.length ? "● " : "○ ";
  }

  pinDots.textContent = dots.trim();
}

function openPinScreen() {
  if (!lockScreen || !pinScreen) return;

  lockScreen.classList.add("hidden");
  pinScreen.classList.remove("hidden");

  enteredPin = "";

  if (pinError) pinError.textContent = "";

  updatePinDots();
}

function returnToLockScreen() {
  if (!pinScreen || !lockScreen) return;

  pinScreen.classList.add("hidden");
  lockScreen.classList.remove("hidden");

  enteredPin = "";

  if (pinError) pinError.textContent = "";

  updatePinDots();
}

function checkPin() {
  if (enteredPin === correctPin) {
    if (pinScreen) pinScreen.classList.add("hidden");
    if (homeScreen) homeScreen.classList.remove("hidden");

    enteredPin = "";
    updatePinDots();
  } else {
    if (pinError) {
      pinError.textContent = "Неверный PIN-код";
    }

    enteredPin = "";
    updatePinDots();
  }
}

if (showPin) {
  showPin.addEventListener("click", openPinScreen);
}

if (pinBack) {
  pinBack.addEventListener("click", returnToLockScreen);
}

pinButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    if (enteredPin.length >= 4) return;

    enteredPin += button.dataset.digit;

    updatePinDots();

    if (enteredPin.length === 4) {
      checkPin();
    }
  });
});

if (deleteButton) {
  deleteButton.addEventListener("click", function() {
    enteredPin = enteredPin.slice(0, -1);

    if (pinError) pinError.textContent = "";

    updatePinDots();
  });
});

// ===== СТАРТОВОЕ СОСТОЯНИЕ =====

if (homeScreen) homeScreen.classList.add("hidden");
if (lockScreen) lockScreen.classList.remove("hidden");
if (pinScreen) pinScreen.classList.add("hidden");
  
