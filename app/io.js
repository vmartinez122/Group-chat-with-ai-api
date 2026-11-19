//io.js
const socketPort = 2000;
import { sessionMiddleware } from './session.js';
import { Server } from 'socket.io';
import { createServer } from 'node:http';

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

io.engine.use(sessionMiddleware);

let contador = 0;
io.on("connection", (socket) => {
  console.log("session:", socket.request.session);
  const user = socket.request.session?.user;
  if (!user) return socket.disconnect();
  console.log('connection successful:', user);
  socket.join("user:" + user.id);

  socket.on("chatMessage", (data, callback) => {
    contador++;

    io.emit("chatMessage", {
      id: contador,
      userName: data.userName,
      texto: data.texto,
    });
    callback();   // avisamos al cliente de que ya lo hemos repartido
  });
});