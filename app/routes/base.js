import express from 'express';
import path from 'path';
import { createUser, logUser, logout, getProfile, getEditProfile, updateProfile, getUserProfileById, getUserProfileByMail, isAuth } from "../controllers/users.js";
import { getRooms, createRoom } from "../controllers/rooms.js";

import os from 'os';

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
router.get('/list/new', isAuth, async (req, res) => {
    
    let results = [];
    getUserProfileByMail
    res.render('chat-new', {name: "Chat name", results, error: req.query.error});
});

router.post('/auth/logout', isAuth, logout);

router.get('/profile', isAuth, getProfile);
router.get('/profile/conf', isAuth, getEditProfile);
router.post('/profile/conf', isAuth, updateProfile);

router.get('/profile/:id', isAuth, getUserProfileById);

export default router;
