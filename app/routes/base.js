import express from 'express';
import path from 'path';
//import {newMessage, getMessages } from '../controllers/base.js';
import { createUser, logUser, logout, getProfile, getEditProfile, updateProfile, getUserProfileById, isAuth } from "../controllers/users.js";
import os from 'os';
import mongoose from 'mongoose';

const router = express.Router();

router.get('/', function (req, res) {
  //docker compose logs -f app 
  console.log("Hostname: "+os.hostname());
  res.render('index');
});

router.get('/login?:error',function(req,res){
  res.render('login', {error: req.query.error});
});

router.post('/auth/login', logUser);

router.get('/register', function(req, res){
  res.render('register', {error: req.query.error});
});
  
router.post('/auth/register', createUser);

router.get('/list', isAuth, function (req, res) {
  return res.render('chat-list');
});

router.post('/auth/logout', isAuth, logout);

router.get('/profile', isAuth, getProfile);
router.get('/profile/conf', isAuth, getEditProfile);
router.post('/profile/conf', isAuth, updateProfile);

router.get('/profile/:id', isAuth, getUserProfileById);

router.get('/health', (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  
  if (dbStatus === 1) {
      res.status(200).json({ 
          status: 'ok', 
          database: 'conectada' 
      });
  } else {
      res.status(500).json({ 
          status: 'error', 
          database: 'desconectada' 
      });
  }
});

export default router;
