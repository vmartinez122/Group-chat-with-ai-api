const socket = io("http://localhost:2000");

socket.on("removedFromRoom", ({ roomId }) => {
  console.log('removed from room');
  document.querySelector(`[data-id="${roomId}"]`).remove();
});