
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


// ===== ЭКРАНЫ ТЕЛЕФОНА =====

const homeScreen = document.getElementById("homeScreen");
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
  lockScreen.classList.add("hidden");
  pinScreen.classList.remove("hidden");

  enteredPin = "";
  pinError.textContent = "";
  updatePinDots();
}

function returnToLockScreen() {
  pinScreen.classList.add("hidden");
  lockScreen.classList.remove("hidden");

  enteredPin = "";
  pinError.textContent = "";
  updatePinDots();
}

function checkPin() {
  if (enteredPin === correctPin) {
    pinScreen.classList.add("hidden");
    homeScreen.classList.remove("hidden");

    enteredPin = "";
    updatePinDots();
  } else {
    pinError.textContent = "Неверный PIN-код";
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
    pinError.textContent = "";
    updatePinDots();
  });
}


// ===== ЗАМЕТКИ =====

const openNotes = document.getElementById("openApp");
const notesApp = document.getElementById("appContent");
const closeNotes = document.getElementById("closeApp");

const notesListScreen = document.getElementById("notesListScreen");
const notesList = document.getElementById("notesList");
const noteEditor = document.getElementById("noteEditor");

const addNoteButton = document.getElementById("addNote");
const notesBack = document.getElementById("notesBack");

const noteTitle = document.getElementById("noteTitle");
const noteText = document.getElementById("noteText");

const saveNoteButton = document.getElementById("saveNote");
const deleteNoteButton = document.getElementById("deleteNote");
const noteDate = document.getElementById("noteDate");

let notes = [];

try {
  notes = JSON.parse(localStorage.getItem("jungkookNotes")) || [];
} catch (error) {
  notes = [];
}

let currentNoteId = null;

function saveNotesToStorage() {
  localStorage.setItem("jungkookNotes", JSON.stringify(notes));
}

function formatNoteDate(value) {
  if (!value) return "";

  return new Date(value).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long"
  });
}

function renderNotes() {
  if (!notesList) return;

  notesList.innerHTML = "";

  notes.forEach(function(note) {
    const card = document.createElement("article");
    card.className = "note-card";

    const title = document.createElement("h3");
    title.textContent = note.title || "Без названия";

    const preview = document.createElement("p");
    preview.textContent = note.text || "Пустая заметка";

    const noteDateElement = document.createElement("small");
    noteDateElement.textContent = formatNoteDate(note.updatedAt);

    card.append(title, preview, noteDateElement);

    card.addEventListener("click", function() {
      openNote(note.id);
    });

    notesList.appendChild(card);
  });
}

function showNotesList() {
  noteEditor.classList.add("hidden");
  notesListScreen.classList.remove("hidden");
  renderNotes();
}

function openNote(id) {
  const note = notes.find(function(item) {
    return item.id === id;
  });

  if (!note) return;

  currentNoteId = note.id;

  noteTitle.value = note.title;
  noteText.value = note.text;

  noteDate.textContent = "Изменено: " + formatNoteDate(note.updatedAt);

  notesListScreen.classList.add("hidden");
  noteEditor.classList.remove("hidden");
}

function createNote() {
  const note = {
    id: Date.now(),
    title: "",
    text: "",
    updatedAt: new Date().toISOString()
  };

  notes.unshift(note);
  saveNotesToStorage();

  openNote(note.id);
}

function saveCurrentNote() {
  const note = notes.find(function(item) {
    return item.id === currentNoteId;
  });

  if (!note) return;

  note.title = noteTitle.value.trim();
  note.text = noteText.value.trim();
  note.updatedAt = new Date().toISOString();

  saveNotesToStorage();
  showNotesList();
}

function deleteCurrentNote() {
  if (currentNoteId === null) return;

  notes = notes.filter(function(item) {
    return item.id !== currentNoteId;
  });

  saveNotesToStorage();

  currentNoteId = null;
  showNotesList();
}

if (openNotes && notesApp) {
  openNotes.addEventListener("click", function() {
    homeScreen.classList.add("hidden");
    notesApp.classList.remove("hidden");

    showNotesList();
  });
}

if (closeNotes) {
  closeNotes.addEventListener("click", function() {
    notesApp.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });
}

if (addNoteButton) {
  addNoteButton.addEventListener("click", createNote);
}

if (notesBack) {
  notesBack.addEventListener("click", showNotesList);
}

if (saveNoteButton) {
  saveNoteButton.addEventListener("click", saveCurrentNote);
}

if (deleteNoteButton) {
  deleteNoteButton.addEventListener("click", deleteCurrentNote);
}


// ===== ПЕРВЫЕ ЗАМЕТКИ ЧОНГУКА =====

if (notes.length === 0) {
  notes = [
    {
      id: 1,
      title: "не забыть",
      text: "купить кофе\nзарядить наушники\nответить тэхёну",
      updatedAt: new Date().toISOString()
    },
    {
      id: 2,
      title: "мысли",
      text: "иногда мне кажется, что люди слишком много говорят о том, чего совершенно не понимают.",
      updatedAt: new Date().toISOString()
    },
    {
      id: 3,
      title: "пароль",
      text: "3301\n\nне использовать один и тот же пароль дважды.",
      updatedAt: new Date().toISOString()
    }
  ];

  saveNotesToStorage();
}

renderNotes();


// ===== СООБЩЕНИЯ =====

const messagesApp = document.getElementById("messagesApp");
const openMessages = document.getElementById("openMessages");
const messagesBack = document.getElementById("messagesBack");

const chatList = document.getElementById("chatList");
const conversation = document.getElementById("conversation");
const chatBack = document.getElementById("chatBack");

const conversationName = document.getElementById("conversationName");
const conversationAvatar = document.getElementById("conversationAvatar");
const conversationStatus = document.getElementById("conversationStatus");

const messageHistory = document.getElementById("messageHistory");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");


// ===== КОНТАКТЫ =====

const chats = {
  taehyung: {
    name: "с золотой ложкой в жопе...",
    avatar: "🐻",
    status: "был недавно",
    messages: [
      {
        text: "ты опять не спишь?",
        from: "received",
        time: "23:48"
      },
      {
        text: "а ты следишь?",
        from: "sent",
        time: "23:49"
      },
      {
        text: "случайно заметил.",
        from: "received",
        time: "23:49"
      }
    ]
  },

  gemchik: {
    name: "гемчик",
    avatar: "🧑🏻",
    status: "в сети",
    messages: []
  },

  ykratkaya: {
    name: "йкраткая",
    avatar: "👩🏻",
    status: "была недавно",
    messages: []
  },

  group: {
    name: "взлом очка",
    avatar: "👥",
    status: "3 участника",
    messages: []
  }
};

let activeChatId = null;


// ===== ЗАГРУЗКА СОХРАНЁННЫХ ПЕРЕПИСОК =====

try {
  const savedChats = JSON.parse(localStorage.getItem("jungkookChats"));

  if (savedChats) {
    Object.keys(chats).forEach(function(id) {
      if (Array.isArray(savedChats[id])) {
        chats[id].messages = savedChats[id];
      }
    });
  }
} catch (error) {
  console.log("Не удалось загрузить переписки");
}

function saveChats() {
  const data = {};

  Object.keys(chats).forEach(function(id) {
    data[id] = chats[id].messages;
  });

  localStorage.setItem("jungkookChats", JSON.stringify(data));
}


// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====

function getCurrentTime() {
  return new Date().toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function getLastMessage(chat) {
  if (!chat.messages.length) {
    return chat.name === "взлом очка"
      ? "групповой чат"
      : "личные сообщения";
  }

  const last = chat.messages[chat.messages.length - 1];

  if (last.type === "system") {
    return last.text;
  }

  return last.text;
}


// ===== ОБНОВЛЕНИЕ СПИСКА ЧАТОВ =====

function renderChatList() {
  const previews = chatList.querySelectorAll("[data-chat]");

  previews.forEach(function(preview) {
    const id = preview.dataset.chat;
    const chat = chats[id];

    if (!chat) return;

    const small = preview.querySelector("small");
    const time = preview.querySelector(".chat-time");

    if (small) {
      small.textContent = getLastMessage(chat);
    }

    if (time && chat.messages.length) {
      time.textContent = chat.messages[chat.messages.length - 1].time;
    }
  });
}


// ===== ОТКРЫТИЕ ЧАТА =====

function openChat(id) {
  const chat = chats[id];

  if (!chat) return;

  activeChatId = id;

  conversationName.textContent = chat.name;
  conversationAvatar.textContent = chat.avatar;
  conversationStatus.textContent = chat.status;

  chatList.classList.add("hidden");
  conversation.classList.remove("hidden");

  renderMessages();
}

document.querySelectorAll("[data-chat]").forEach(function(button) {
  button.addEventListener("click", function() {
    openChat(button.dataset.chat);
  });
});


// ===== ВОЗВРАТ К СПИСКУ ЧАТОВ =====

function closeChat() {
  activeChatId = null;

  conversation.classList.add("hidden");
  chatList.classList.remove("hidden");

  renderChatList();
}

if (chatBack) {
  chatBack.addEventListener("click", closeChat);
}

if (openMessages) {
  openMessages.addEventListener("click", function() {
    homeScreen.classList.add("hidden");
    messagesApp.classList.remove("hidden");

    chatList.classList.remove("hidden");
    conversation.classList.add("hidden");

    renderChatList();
  });
}

if (messagesBack) {
  messagesBack.addEventListener("click", function() {
    messagesApp.classList.add("hidden");
    homeScreen.classList.remove("hidden");
  });
}


// ===== ОТОБРАЖЕНИЕ СООБЩЕНИЙ =====

function renderMessages() {
  if (!activeChatId) return;

  const chat = chats[activeChatId];

  messageHistory.innerHTML = "";

  const dateLabel = document.createElement("p");
  dateLabel.className = "chat-date";
  dateLabel.textContent = "Сегодня";

  messageHistory.appendChild(dateLabel);

  chat.messages.forEach(function(item) {
    const message = document.createElement("div");

    if (item.type === "system") {
      message.className = "message system";
      message.textContent = item.text;
    } else {
      message.className = "message " + item.from;

      const text = document.createElement("span");
      text.textContent = item.text;

      const time = document.createElement("small");
      time.textContent = item.time || "";

      message.append(text, time);
    }

    messageHistory.appendChild(message);
  });

  messageHistory.scrollTop = messageHistory.scrollHeight;
}


// ===== ОТПРАВКА СООБЩЕНИЙ =====

if (messageForm && messageInput) {
  messageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!activeChatId) return;

    const text = messageInput.value.trim();

    if (!text) return;

    const message = {
      text: text,
      from: "sent",
      time: getCurrentTime()
    };

    chats[activeChatId].messages.push(message);

    saveChats();
    renderMessages();
    renderChatList();

    messageInput.value = "";
  });
}


// ===== СТАРТОВОЕ СОСТОЯНИЕ =====

if (homeScreen) homeScreen.classList.add("hidden");
if (lockScreen) lockScreen.classList.remove("hidden");
if (pinScreen) pinScreen.classList.add("hidden");
if (notesApp) notesApp.classList.add("hidden");
if (messagesApp) messagesApp.classList.add("hidden");

renderChatList();
