//io.js
const socketPort = 2000;
import { Server } from 'socket.io';
import { createServer } from 'node:http';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';
import { randomUUID } from 'node:crypto';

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

  socket.on("chatMessage", (data, callback) => {

    io.emit("chatMessage", {
      id: randomUUID(), // identificador único entre réplicas
      userName: data.userName,
      texto: data.texto,
    });
    callback();   // avisamos al cliente de que ya lo hemos repartido
  });
});

//Conexión a servidor redis
const pub = createClient({ url: process.env.REDIS_URL });
const sub = pub.duplicate();
await Promise.all([pub.connect(), sub.connect()]);
io.adapter(createAdapter(pub, sub));