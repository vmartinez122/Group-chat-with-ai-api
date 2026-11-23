const chatText = document.getElementById("chatText");
const formChat = document.getElementById("chat");
const message = document.getElementById("message");
const submitButton = document.getElementById("sendMsg");
const iaCheckbox = document.getElementById("ia");

const userName = chatText.dataset.user;
const mensajesMostrados = [];

const socket = io("http://localhost:2000", {
  auth: { userId: chatText.dataset.userId }
});

formChat.addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = message.value;
  if (texto === "") return;

  const body = new URLSearchParams(new FormData(formChat));
  
  socket.emit("chatMessage",
    { userName, texto, roomId: chatText.dataset.roomId },
    async () => {
    try {
      message.value = ""; //Limpia la chat box
      const res = await fetch(formChat.action, { method: "POST", body }); //Para enviar el contenido a la IA sin recargar la página
      if (res.redirected) window.location.href = res.url; //Redirección de errores
    } catch {
      window.location.href = "/list?error=Error sending the message.";
    }
    });
});

socket.on("removedFromRoom", ({ roomId }) => {
  if (chatText.dataset.roomId === roomId){
    window.location.href = "/list?error=You were removed from the chat.";
  }
});

socket.on("updatedRoom", ({ name }) => {
  document.getElementById("roomName").textContent = name;
  document.getElementById("svgText").textContent = name.charAt(0).toUpperCase();
});

socket.on("chatMessage", (data) => {
  if (data.roomId !== chatText.dataset.roomId) return;
  let yaMostrado = false;
  for (let i = 0; i < mensajesMostrados.length; i++) {
    if (mensajesMostrados[i] === data.id) {
      yaMostrado = true;
    }
  }
  if (yaMostrado) {
    return;
  }
  mensajesMostrados.push(data.id);

  const parrafos = chatText.getElementsByTagName("p");
  if (parrafos.length > 0) {
    parrafos[0].remove();
  }

  const mine = data.userName === userName;
  const nombres = chatText.getElementsByClassName("sender-name");
  const ultimo = nombres.length > 0 ? nombres[nombres.length - 1].textContent.trim() : null;
  const startsGroup = data.userName !== ultimo;

  const fila = document.createElement("div");
  fila.className = `row mx-0 chat-msg ${startsGroup ? "mt-3" : "mt-1"}`;

  const col = document.createElement("div");
  col.className = `col-9 ${mine ? "offset-3 text-end" : ""}`;

  const nombre = document.createElement("div");
  nombre.className = `sender-name small text-body-secondary mb-1 px-2 ${startsGroup ? "" : "d-none"}`;
  nombre.textContent = data.userName;

  const burbuja = document.createElement("span");
  let color = mine ? "text-bg-primary" : "bg-body-secondary";
  color = data.ia ? "bubble-ai" : color;
  burbuja.className = `msg d-inline-block text-start text-break rounded-4 px-3 py-2 ${color}`
  burbuja.textContent = data.texto;

  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, "0");
  const minutos = String(ahora.getMinutes()).padStart(2, "0");

  const hora = document.createElement("span");
  hora.className = "msg-time d-inline-block text-secondary small";
  hora.textContent = horas + ":" + minutos;

  col.append(nombre, burbuja, " ", hora);
  fila.append(col);
  chatText.append(fila);

  chatText.scrollTop = chatText.scrollHeight;
});

chatText.scrollTop = chatText.scrollHeight;