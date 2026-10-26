import express from 'express';
import { getRoomMessages, createRoomMessage } from '../controllers/messages.js';

const router = express.Router();

// GET /messages/:roomId -> Obtener mensajes de la sala
router.get('/:roomId', async function(req, res) {
    res.render('chat', {messages: await getRoomMessages, roomId: req.params.roomId});
});

// POST /messages/:roomId -> Guardar un nuevo mensaje en la sala
router.post('/:roomId', async function(req, res) {
    createRoomMessage();
});

export default router;