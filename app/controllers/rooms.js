import Room from '../models/rooms.js';
import User from '../models/users.js';
import Message from '../models/messages.js';
import { io } from './../io.js'; 

export const getRooms = async (req, res) => {
  try {
    const chats = await Room.find({ Members: req.session.user.id });
    res.render('chat-list', {chats, user: req.session.user, error: req.query.error});
  } catch (error) {
    console.log('Error al buscar las salas: ' + error);
    res.redirect('/list?error=Could not load rooms.');
  }
};

export const createRoom = async (req, res) => {
  const name = String(req.body.name ?? '').trim();

  try {
    if (!name) {
      return res.render('chat-new', { name, error: 'Give the chat a name.' });
    }

    const newRoom = new Room({
      RoomName: name,
      Members: [req.session.user.id]
    });
    await newRoom.save();
    console.log('Sala creada:', newRoom);
    res.redirect('/messages/' + newRoom._id);
  } catch (error) {
    console.log('Error al guardar la sala:' + error);
    return res.render('chat-new', { name, error: 'Could not create room.' });
  }
};

export const getValidRoom = async (req, res, next) => {
  try {
    const { roomId } = req.params;
    const room = await Room.findOne({_id: roomId, Members: req.session.user.id});
    if (!room){
      return res.redirect('/list?error=Invalid room.');
    }
    req.room = room;
    next();
  } catch (error) {
    console.log('Error al buscar la sala:' + error);
    return res.redirect('/list?error=Something went wrong.');
  }
};

export const getManageRoom = async (req, res) => {
    try {
        //Rooms inválidas controlado por middleware getValidRoom
        const room = await req.room.populate('Members', 'username email status');
        return res.render('chat-manage', {
            room: room,
            user: req.session.user,
            error: req.query.error
        });
    } catch (error) {
        res.redirect('/list/?error=Something went wrong.');
    }
};

export const addMemberToRoom = async (req, res) => {
    const room = req.room;
    const roomId = String(room._id);
    try {
        const user = await User.findOne({ email: req.body.mail.trim() });
        if (!user) {
            return res.redirect(`/messages/${roomId}/manage?error=User doesn't exist.`);
        }
        if (room.Members.includes(user._id)) {
            return res.redirect(`/messages/${roomId}/manage?error=User already in the group.`);
        }
        room.Members.push(user._id);
        await room.save();

        io.to('user:' + user._id).emit("addedToRoom", { roomId });
        res.redirect(`/messages/${roomId}/manage`);
    } catch (error) {
        res.redirect(`/messages/${roomId}/manage?error=Something went wrong.`);
    }
};

export const removeMemberFromRoom = async (req, res) => {
    const room = req.room;
    const roomId = req.room._id;
    const userId = req.body.userId;
    try {
        room.Members = room.Members.filter(id => String(id) !== String(userId));
        if (room.Members.length === 0) {
            await Message.deleteMany({ ChanelID: roomId });
            await Room.findByIdAndDelete(roomId);
            return res.redirect('/list');
        }
        await room.save();
        if (String(userId) === String(req.session.user.id)) {
            return res.redirect('/list');
        }
        io.to('user:' + userId).emit("removedFromRoom", { roomId });
        res.redirect(`/messages/${roomId}/manage`);
    } catch (error) {
        res.redirect(`/messages/${roomId}/manage?error=Something went wrong.`);
    }
};

export const updateRoomName = async (req, res) => {
    const roomId = req.room._id;
    const newName = String(req.body.roomName ?? '').trim();
    if (!newName) {
        return res.redirect(`/messages/${roomId}/manage?error=Group name cannot be empty.`);
    }
    try {
        await Room.findByIdAndUpdate(roomId, { RoomName: newName });
        const memberRooms = req.room.Members.map(id => 'user:' + id); //Todos los usuarios que pertenezcan a la sala
        io.to(memberRooms).emit("updatedRoom", { roomId, name: newName});
        res.redirect(`/messages/${roomId}/manage`);
    } catch (error) {
        res.redirect(`/messages/${roomId}/manage?error=Something went wrong.`);
    }
};