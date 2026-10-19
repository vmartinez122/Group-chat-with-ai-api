import express from 'express';
import { showProfile, showEditProfile, updateProfile } from '../controllers/profile.js';

const router = express.Router();

router.get('/', showProfile);            // /profile
router.get('/edit', showEditProfile);    // /profile/edit
router.post('/edit', updateProfile);     // /profile/edit (POST)

export default router;