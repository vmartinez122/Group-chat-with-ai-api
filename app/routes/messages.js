import express from 'express';
import { getRoomMessages, createRoomMessage } from '../controllers/messages.js';
import { getValidRoom, getManageRoom, addMemberToRoom, removeMemberFromRoom, updateRoomName } from '../controllers/rooms.js';
import { isAuth } from '../controllers/users.js';

const router = express.Router();

router.get('/:roomId/manage', isAuth, getValidRoom, getManageRoom);
router.post('/:roomId/add-member', isAuth, getValidRoom, addMemberToRoom);
router.post('/:roomId/remove-member', isAuth, getValidRoom, removeMemberFromRoom);
router.post('/:roomId/update-name', isAuth, getValidRoom, updateRoomName);

// GET /messages/:roomId -> Obtener mensajes de la sala
router.get('/:roomId', isAuth, getValidRoom, async function(req, res) {
    try {
        const messages = await getRoomMessages(req, res);
        res.render('chat', {messages, room: req.room, user: req.session.user});
    } catch (error) {
        res.redirect('/list?error=Something went wrong.');
    }
});

// POST /messages/:roomId -> Guardar un nuevo mensaje en la sala
router.post('/:roomId', isAuth, getValidRoom, createRoomMessage);
export default router;