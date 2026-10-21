import express from 'express';
import path from 'path';
import { redirectLogin, redirectRegister } from '../controllers/base.js';


const router = express.Router();

router.get('/', function (req, res) {
  res.render('index');
});

router.get('/login',function(req,res){
  res.render('login');
});

router.get('/register', function(req, res){
  res.render('register');
});

router.post('/auth/login', function(req, res){
  redirectLogin(req, res);
});

router.post('/auth/register', function(req, res){
  redirectRegister(req, res);
});

router.get('/list', function (req,res){
  return res.render('chat-list');
});

router.get('/chat', function (req, res) {
  //El chat ahora se gestiona en el router messages.
  //Temporalmente, redirijo a la pàgina correcta. 1 ha de ser la ChanelID
  res.redirect('messages/1')
  //res.render('chat');
});

router.get('/profile', function(req, res){
  res.render('profile');
});

router.get('/profile/conf', function(req, res){
  res.render('profile-conf');
});
export default router;
