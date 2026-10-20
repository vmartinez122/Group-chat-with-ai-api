import express from 'express';
import { list } from '../controllers/base.js';
import { showProfile, showEditProfile, updateProfile } from '../controllers/profile.js';

const router = express.Router();

router.get('/', function (req, res) {
  res.render('index');
});
router.get('/list', list);

router.get('/login', function (req, res) {
  res.render('login');
});

router.get('/register', function(req, res) {
  res.render('register');
})

router.post('/chat', function (req, res) {
  if(!req.body.name || !req.body.password){
    return res.redirect('/login?error=Los campos son obligaorios');
  };
  res.render('chat');
});

export default router;