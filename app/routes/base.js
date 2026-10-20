import express from 'express';
import path from 'path';
import { list } from '../controllers/base.js';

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

router.get('/list', function(req, res){
  res.render('chat-list');
});

router.post('/chat', function (req, res) {
  if(!req.body.name || !req.body.password){
    return res.redirect('/login?error=Los campos son obligaorios');
  };
  res.render('chat');
});

router.get('/profile', function(req, res){
  res.render('profile');
});

router.get('/profile/conf', function(req, res){
  res.render('profile-conf');
});
export default router;
