import 'dotenv/config';
import os from 'node:os';
import express from 'express';
import sessions from 'express-session';
import baseRouter from './routes/base.js';
import messagesRouter from './routes/messages.js';
import roomsRouter from './routes/rooms.js';
import groqRouter from './routes/groq.js';
import { connectDB } from './db.js';
import './io.js';

//creamos una aplicación de tipo "express"
const app = express();
//Gestiona las peticiones HTTP para que los valores de fonularios se puedan acceder a traves de req.body
app.use(express.urlencoded({ extended: true }));

//Poder devolver los resultados de la base de datos en formato json
app.use(express.json());

//Acceso a la carpeta public directamente desde el navegador
app.use(express.static('public'));

app.set("view engine", "ejs");
app.use(sessions({
  secret: "thisismysecrctekeyfhrgfgrfrty84fwir767",
  saveUninitialized: false,
  resave: false,
  cookie: { 
    maxAge: 1000 * 60 * 60 * 24,
    secure: false 
  }
}));

//TEST de balanceo

app.use((req, res, next) => {
  console.log(`[${os.hostname()}] ${req.method} ${req.url}`);
  next();
});

app.get('/whoami', (req, res) => res.send(os.hostname()));

//Definimos el comportamiento de http://localhost/
app.use('/', baseRouter);
app.use('/messages', messagesRouter);
app.use('/list', roomsRouter);
app.use('/groq', groqRouter);

//Conectamos con la base de datos
connectDB();

//Hacemos que nuestra aplciación escuche a traves del puerto 3000
app.listen(3000, function () {
  console.log(`Server ${os.hostname()} listening on port 3000`);
});

// 404: no route matched
app.use((req, res) => {
  res.status(404).redirect('login/?error=404 page not found.'); // or res.status(404).send('Page not found')
});

// Error handler: 4 arguments is what marks it as an error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).redirect('login/?error=Internal server error');
});