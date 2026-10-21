import express from 'express';
import { getRoomMessages, createRoomMessage } from '../controllers/messages.js';

const router = express.Router();

// GET /messages/:roomId -> Obtener mensajes de la sala
router.get('/:roomId', getRoomMessages);

// POST /messages/:roomId -> Guardar un nuevo mensaje en la sala
router.post('/:roomId', createRoomMessage);

export default router;