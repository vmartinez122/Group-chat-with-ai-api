import express from 'express';
import path from 'path';
import { createUser, logUser, logout, getProfile, getEditProfile, updateProfile, getUserProfileById, addUsersByMail, isAuth } from "../controllers/users.js";
import { getRooms, createRoom } from "../controllers/rooms.js";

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

router.get('/list', isAuth, getRooms);
router.post('/list/add', isAuth, createRoom);
router.get('/list/new', isAuth, (req, res) => res.render('chat-new', {name: '', members: [], error: null}));
router.post('/list/new/add-user', isAuth, addUsersByMail);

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
