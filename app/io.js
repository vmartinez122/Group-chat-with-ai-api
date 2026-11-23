//io.js
const socketPort = 2000;
import { Server } from 'socket.io';
import { createServer } from 'node:http';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';
import { randomUUID } from 'node:crypto';
import Room from './models/rooms.js';

const webServer = createServer();

webServer.listen(socketPort, (err, res) => {
  if (err) console.log(`ERROR: Connecting APP ${err}`);
  else console.log(`Server is running on port ${socketPort}`);
});

export const io = new Server(webServer, {
  cors: {
    origin: ["http://localhost:8088", "http://localhost:3000"],
  },
});

io.on("connection", (socket) => {
  const userId = socket.handshake.auth.userId;
  if (!userId) return socket.disconnect();
  socket.join("user:" + userId);
  console.log("socket connected for", userId);

socket.on("chatMessage", async (data, callback) => {
  try {
    const room = await Room.findOne({ _id: data.roomId, Members: userId }).select('Members');
    if (room) {
      io.to(room.Members.map(id => 'user:' + id)).emit("chatMessage", {
        id: randomUUID(), // identificador único entre réplicas
        roomId: String(room._id),
        userName: data.userName,
        texto: data.texto,
      });
    }
  } catch (error) {
    console.log('Error en chatMessage:', error.message);
  }
  callback();   // avisamos al cliente de que ya lo hemos repartido
  });
});

//Conexión a servidor redis
const pub = createClient({ url: process.env.REDIS_URL });
const sub = pub.duplicate();
await Promise.all([pub.connect(), sub.connect()]);
io.adapter(createAdapter(pub, sub));