import sessions from 'express-session';
import MongoStore from 'connect-mongo';

//Separado de app para poder ser utilizado en io.js
export const sessionMiddleware = sessions({
  secret: "thisismysecrctekeyfhrgfgrfrty84fwir767",
  saveUninitialized: false,
  resave: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { 
    maxAge: 1000 * 60 * 60 * 24,
    secure: false 
  }
});