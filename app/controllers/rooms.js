import Room from '../models/rooms.js';
import User from '../models/users.js';

export const getRooms = async (req, res) => {
  try {
    const chats = await Room.find({ Members: req.session.user.id });
    res.render('chat-list', {chats, error: req.query.error});
  } catch (error) {
    console.log('Error al buscar las salas: ' + error);
    res.redirect('/list?error=Could not load rooms.');
  }
};

export const getRoom = async (req, res) => {
  try {
    const room = await Room.findOne({_id: req.params.roomId});
    if (room){
      return room;
    }
    return getRooms;
  } catch (error) {
    console.log('Error al buscar la sala: ' + err);
    res.redirect('/list?error=Could not load room.');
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