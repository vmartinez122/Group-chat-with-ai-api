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

router.post('/auth/login', function(req, res){
  if(!req.body.name || !req.body.password){
    return res.redirect('/login?error=Los campos son obligaorios');
  };
  res.redirect('/list');
});

router.post('/auth/register', function(req, res){
  if(!req.body.name || !req.body.email || !req.body.password || !req.body.passwordRepit){
    return res.redirect('/register?error=Los campos son obligaorios');
  }else if(req.body.password !== req.body.passwordRepit){
    return res.redirect('/register?error=Las contraseña a de ser la misma');
  }
  res.redirect('/list');
});

router.get('/list', function (req,res){
  return res.render('chat-list');
});

router.get('/chat', function (req, res) {
  res.render('chat');
});

router.get('/profile', function(req, res){
  res.render('profile');
});

router.get('/profile/conf', function(req, res){
  res.render('profile-conf');
});
export default router;
