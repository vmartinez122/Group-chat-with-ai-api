import express from 'express';
import { addUsersByMail, isAuth } from "../controllers/users.js";
import { getRooms, createRoom } from "../controllers/rooms.js";

const router = express.Router();

router.get('/', isAuth, getRooms);
router.post('/add', isAuth, createRoom);
router.get('/new', isAuth, (req, res) => res.render('chat-new'));

export default router;