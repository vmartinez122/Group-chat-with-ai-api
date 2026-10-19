import express from 'express';
import baseRouter from './routes/base.js'; 

//creamos una aplicación de tipo "express"
var app = express();
//Gestiona las peticiones HTTP para que los valores de fonularios se puedan acceder a traves de req.body
app.use(express.urlencoded({ extended: true }));
//Acceso a la carpeta public directamente desde el navegador
app.use(express.static('public'));

app.set("view engine", "ejs");

//Definimos el comportamiento de http://localhost/
app.get('/', function (req, res) {
  res.send('Hello World!');
});

//Asociamos a http://localhost/base los comportamiento de las URLS, definidas en el archivo 'routes/base'
app.use('/base',baseRouter);


//Hacemos que nuestra aplciación escuche a traves del puerto 3000
app.listen(3000, function () {
  console.log('Example app listening on port 3000!');
});