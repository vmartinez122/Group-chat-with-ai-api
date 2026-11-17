import express from 'express';
import { getRoomMessages, createRoomMessage } from '../controllers/messages.js';
import { getRoom } from '../controllers/rooms.js';
import { isAuth, getManageGroup, addMemberToGroup, removeMemberFromGroup, updateGroupName } from '../controllers/users.js';

const router = express.Router();

router.get('/:roomId/manage', isAuth, getManageGroup);
router.post('/:roomId/add-member', isAuth, addMemberToGroup);
router.post('/:roomId/remove-member', isAuth, removeMemberFromGroup);
router.post('/:roomId/update-name', isAuth, updateGroupName);

// GET /messages/:roomId -> Obtener mensajes de la sala
router.get('/:roomId', isAuth, async function(req, res) {
    try {
        const messages = await getRoomMessages(req, res);
        const room = await getRoom(req, res);
        if (!room) return res.redirect('/list?error=room doesn\'t exist.');
        res.render('chat', {messages, room, user: req.session.user});
    } catch (error) {
        res.redirect('/list?error=Something went wrong.');
    }
});

// POST /messages/:roomId -> Guardar un nuevo mensaje en la sala
router.post('/:roomId', isAuth, createRoomMessage);
export default router;