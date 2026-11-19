const socket = io("http://localhost:2000/socket.io/socket.io.js");

socket.on("removedFromRoom", ({ roomId }) => {
  document.querySelector(`[data-id="${roomId}"]`).remove();
});