import express from 'express';
import { addUsersByMail, isAuth } from "../controllers/users.js";
import { getRooms, createRoom } from "../controllers/rooms.js";

const router = express.Router();

router.get('/', isAuth, getRooms);
router.post('/add', isAuth, createRoom);
router.get('/new', isAuth, (req, res) => res.render('chat-new', {name: '', members: [], error: null}));
router.post('/new/add-user', isAuth, addUsersByMail);
router.post('/new/remove-user', isAuth, addUsersByMail);

export default router;