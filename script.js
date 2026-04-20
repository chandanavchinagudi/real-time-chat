let username = "";
let messages = [];

// ENTER CHAT
function enterChat() {
  const input = document.getElementById("usernameInput");

  if (input.value.trim() === "") {
    alert("Enter username");
    return;
  }

  username = input.value;

  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("chatScreen").classList.remove("hidden");

  loadMessages();
}

// LOAD MESSAGES
function loadMessages() {
  const saved = JSON.parse(localStorage.getItem("chatMessages")) || [];
  messages = saved;
  renderMessages();
}

// SAVE MESSAGES
function saveMessages() {
  localStorage.setItem("chatMessages", JSON.stringify(messages));
}

// SEND MESSAGE
function sendMessage() {
  const input = document.getElementById("messageInput");

  if (input.value.trim() === "") return;

  const newMessage = {
    id: Date.now(),
    username: username,
    text: input.value,
    time: new Date().toLocaleTimeString()
  };

  messages.push(newMessage);
  saveMessages();
  renderMessages();

  input.value = "";
}

// RENDER MESSAGES
function renderMessages() {
  const container = document.getElementById("messages");
  container.innerHTML = "";

  messages.forEach(msg => {
    const div = document.createElement("div");

    div.className = "flex " +
      (msg.username === username ? "justify-end" : "justify-start");

    div.innerHTML = `
      <div class="p-3 rounded-lg max-w-xs ${
        msg.username === username
          ? "bg-blue-500 text-white"
          : "bg-white"
      }">
        <p class="text-sm font-semibold">${msg.username}</p>
        <p>${msg.text}</p>
        <p class="text-xs text-gray-400">${msg.time}</p>
      </div>
    `;

    container.appendChild(div);
  });

  // AUTO SCROLL
  container.scrollTop = container.scrollHeight;
}

// SYNC BETWEEN TABS
window.addEventListener("storage", () => {
  loadMessages();
});