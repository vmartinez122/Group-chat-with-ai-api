import 'dotenv/config';
import express from 'express';
import baseRouter from './routes/base.js';
import sessions from 'express-session';
import messagesRouter from './routes/messages.js';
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
//Definimos el comportamiento de http://localhost/
app.use('/', baseRouter);
app.use('/messages', messagesRouter);
app.use('/groq', groqRouter);

//Conectamos con la base de datos
connectDB();

//Hacemos que nuestra aplciación escuche a traves del puerto 3000
app.listen(3000, function () {
  console.log('Example app listening on port 3000!');
});