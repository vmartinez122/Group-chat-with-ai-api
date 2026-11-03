import express from 'express';
import { getRoomMessages, createRoomMessage } from '../controllers/messages.js';
import { isAuth } from '../controllers/users.js';

const router = express.Router();

// GET /messages/:roomId -> Obtener mensajes de la sala
router.get('/:roomId', isAuth, async function(req, res) {
    console.log(req.session.user);
    const messages = await getRoomMessages(req, res);
    res.render('chat', {messages, roomId: req.params.roomId});
});

// POST /messages/:roomId -> Guardar un nuevo mensaje en la sala
router.post('/:roomId', isAuth, createRoomMessage);
export default router;