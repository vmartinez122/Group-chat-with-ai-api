const chatList = document.getElementById('chatList');
const chatNav = document.getElementById('chatNav');
const chatCount = document.getElementById('chatCount');
const emptyMsg = document.getElementById('emptyMsg');

const socket = io("http://localhost:2000", {
  auth: { userId: chatList.dataset.userId }
});

socket.on("removedFromRoom", ({ roomId }) => {
  chatNav.querySelector(`[data-id="${roomId}"]`)?.remove();
  const total = chatNav.querySelectorAll('[data-id]').length;
  chatCount.textContent = `${total} ${total === 1 ? 'conversation' : 'conversations'}`;
  emptyMsg.classList.toggle('d-none', total > 0);
  chatNav.classList.toggle('d-none', total === 0);
});

socket.on("addedToRoom", () => location.reload()); //Refresca la página, ya que hemos de recibir los datos de la nueva sala

socket.on("updatedRoom", ({ roomId, name }) => {
  const room = chatNav.querySelector(`[data-id="${roomId}"]`);
  if (!room) return;
  room.querySelector('span').textContent = name;
  room.querySelector('text').textContent = name.charAt(0).toUpperCase()
});