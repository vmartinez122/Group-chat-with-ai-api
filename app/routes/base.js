import express from 'express';
import path from 'path';
import { redirectLogin, redirectRegister, redirectChat, newMessage, getMessages } from '../controllers/base.js';
import { createUser, logUser } from "../controllers/users.js";

const router = express.Router();

router.get('/', function (req, res) {
  res.render('index');
});

router.get('/login',function(req,res){
  res.render('login');
});

router.post('/auth/login', logUser);

router.get('/register', function(req, res){
  res.render('register');
});

router.post('/auth/register', createUser);

router.get('/list', function (req,res){
  return res.render('chat-list');
});

router.post('/list', function (req, res){
  redirectChat;
})

// router.post('/chat', function (req, res){
//   res.redirect('/chat', {newMessage});
// });
// 
// router.get('/chat', function (req, res) {
//   //El chat ahora se gestiona en el router messages.
//   //1 ha de ser la ChanelID
//   //res.redirect('messages/1')
//   res.render('chat');
// });


router.post('/chat', newMessage);

router.get('/chat', getMessages);



router.get('/profile', function(req, res){
  res.render('profile');
});

router.get('/profile/conf', function(req, res){
  res.render('profile-conf');
});
export default router;
