import Room from '../models/rooms.js';

export const getRooms = async (req, res) => {
  try {
    const chats = await Room.find({ Members: req.session.user.id });
    res.render('chat-list', {chats, error: req.query.error});
  } catch (error) {
    console.log('Error al buscar las salas: ' + error);
    res.redirect('/list?error=Could not load rooms.');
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