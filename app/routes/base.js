import express from 'express';
import { list } from '../controllers/base.js';
import { showProfile, showEditProfile, updateProfile } from '../controllers/profile.js';

const router = express.Router();

//Analiza la ruta y el protocolo y reacciona en consecuencia
router.get('/', function (req, res) {
  res.render('index');
});
router.get('/list', list);

// Profile
router.get('/profile', showProfile);
router.get('/edit', showEditProfile);
router.post('/edit', updateProfile);

export default router;