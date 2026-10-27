import express from 'express';
import { getRoomMessages, createRoomMessage } from '../controllers/messages.js';

const router = express.Router();

// GET /messages/:roomId -> Obtener mensajes de la sala
router.get('/:roomId', async function(req, res) {
    let messages = await getRoomMessages(req, res);
    console.log("cl1:" + messages);
    console.log("cl2:" + messages.map(n => n.Message));
    res.render('chat', {messages, roomId: req.params.roomId});
});

// POST /messages/:roomId -> Guardar un nuevo mensaje en la sala
router.post('/:roomId', createRoomMessage);
export default router;