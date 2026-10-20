import express from 'express';
import baseRouter from './routes/base.js';
import { connectDB } from './db.js';


//creamos una aplicación de tipo "express"
const app = express();
//Gestiona las peticiones HTTP para que los valores de fonularios se puedan acceder a traves de req.body
app.use(express.urlencoded({ extended: true }));
//Acceso a la carpeta public directamente desde el navegador
app.use(express.static('public'));

app.set("view engine", "ejs");

//Definimos el comportamiento de http://localhost/
app.use('/', baseRouter);

//Conectamos con la base de datos
connectDB();

//Hacemos que nuestra aplciación escuche a traves del puerto 3000
app.listen(3000, function () {
  console.log('Example app listening on port 3000!');
});