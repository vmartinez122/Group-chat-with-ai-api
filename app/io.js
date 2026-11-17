//io.js
const socketPort = 2000;
import { Server } from 'socket.io';
import { createServer } from 'node:http';

const webServer = createServer();

webServer.listen(socketPort, (err, res) => {
  if (err) console.log(`ERROR: Connecting APP ${err}`);
  else console.log(`Server is running on port ${socketPort}`);
});

const io = new Server(webServer, {
  cors: {
    origin: ["http://localhost:8080", "http://localhost:3000"],
  },
});

let contador = 0;

io.on("connection", (socket) => {
  console.log("Nuevo cliente conectado");

  socket.on("chatMessage", (data, callback) => {
    contador++;
    console.log("Mensaje recibido:", data.texto);

    //let respuesta = (data.ia == "checked") ? await consultarGroq(data.texto):data.texto;
    
    let respuesta = data.texto;

    io.emit("chatMessage", {
      id: contador,
      userName: data.userName,
      texto: respuesta,
      ia: data.ia
    });
    console.log('EMMITED');
    callback();   // avisamos al cliente de que ya lo hemos repartido
  });
});