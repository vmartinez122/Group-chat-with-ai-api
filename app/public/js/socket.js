const socket = io("http://localhost:2000");
let chatText = document.getElementById("chatText");
let formChat = document.getElementById("chat");
let message = document.getElementById("message");
let submitButton = document.getElementById("sendMsg");

const userName = chatText.dataset.user;
const mensajesMostrados = [];


submitButton.addEventListener("click", (e) => {
  e.preventDefault();
  const texto = message.value;
  if (texto === "") {
    return;
  }
  socket.emit("chatMessage", { userName: userName, texto: texto,ia: document.getElementById("ia").checked}, () => {
    formChat.submit();
  });
});


socket.on("chatMessage", (data) => {

  let yaMostrado = false;
  
  if (data.ia) {
    burbuja.className = "d-inline-block text-start text-break rounded-4 px-3 py-2 bubble-ai";
  } else if (mine) {
    burbuja.className = "d-inline-block text-start text-break rounded-4 px-3 py-2 text-bg-primary";
  } else {
    burbuja.className = "d-inline-block text-start text-break rounded-4 px-3 py-2 bg-body-secondary";
  }

  for (let i = 0; i < mensajesMostrados.length; i++) {
    if (mensajesMostrados[i] === data.id) {
      yaMostrado = true;
    }
  }
  if (yaMostrado) {
    return;
  }
  mensajesMostrados.push(data.id);

  let parrafos = chatText.getElementsByTagName("p");
  if (parrafos.length > 0) {
    parrafos[0].remove();
  }

  let mine = false;
  if (data.userName === userName) {
    mine = true;
  }
  
  let nombres = chatText.getElementsByClassName("sender-name");
  let ultimo = null;
  
  if (nombres.length > 0) {
    ultimo = nombres[nombres.length - 1].textContent.trim();
  }
  let startsGroup = false;
  if (data.userName !== ultimo) {
    startsGroup = true;
  }

  let fila = document.createElement("div");
  if (startsGroup) {
    fila.className = "row mx-0 chat-msg mt-3";
  } else {
    fila.className = "row mx-0 chat-msg mt-1";
  }

  let col = document.createElement("div");
  if (mine) {
    col.className = "col-9 offset-3 text-end";
  } else {
    col.className = "col-9";
  }

  let nombre = document.createElement("div");
  if (startsGroup) {
    nombre.className = "sender-name small text-body-secondary mb-1 px-2";
  } else {
    nombre.className = "sender-name small text-body-secondary mb-1 px-2 d-none";
  }

  nombre.textContent = data.userName;


  let burbuja = document.createElement("span");
  if (mine) {
    burbuja.className = "msg d-inline-block text-start text-break rounded-4 px-3 py-2 text-bg-primary";
  } else {
    burbuja.className = "d-inline-block text-start text-break rounded-4 px-3 py-2 bg-body-secondary";
  }
  burbuja.textContent = data.texto;

  let ahora = new Date();
  let horas = ahora.getHours();
  let minutos = ahora.getMinutes();
  if (horas < 10) {
    horas = "0" + horas;
  }
  if (minutos < 10) {
    minutos = "0" + minutos;
  }

  let hora = document.createElement("span");
  hora.className = "msg-time d-inline-block text-secondary small";
  hora.textContent = horas + ":" + minutos;

  col.append(nombre, burbuja, " ", hora);
  fila.append(col);
  chatText.append(fila);

  chatText.scrollTop = chatText.scrollHeight;
});

chatText.scrollTop = chatText.scrollHeight;