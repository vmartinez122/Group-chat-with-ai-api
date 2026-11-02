import express from 'express';
import path from 'path';
//import {newMessage, getMessages } from '../controllers/base.js';
import { createUser, logUser, logout, getProfile, getEditProfile, updateProfile, getUserProfileById } from "../controllers/users.js";

const router = express.Router();

router.get('/', function (req, res) {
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

router.get('/list', function (req,res){
  return res.render('chat-list');
});

router.get('/profile', getProfile);

router.get('/profile/conf', getEditProfile);

router.post('/auth/logout', logout);

router.get('/profile', getProfile);
router.get('/profile/conf', getEditProfile);
router.post('/profile/conf', updateProfile);

router.get('/profile/:id', getUserProfileById);

export default router;
