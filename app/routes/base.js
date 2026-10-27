import express from 'express';
import path from 'path';
//import {newMessage, getMessages } from '../controllers/base.js';
import { createUser, logUser } from "../controllers/users.js";
import { logout } from '../controllers/base.js';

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

router.get('/profile', function(req, res){
  res.render('profile');
});

router.get('/profile/conf', function(req, res){
  res.render('profile-conf');
});

router.post('/auth/logout', logout);

export default router;
