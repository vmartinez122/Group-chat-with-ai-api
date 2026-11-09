import Room from '../models/rooms.js';
//import mongoose from 'mongoose';

export const getRooms = async (req, res) => {
  try {
    const chats = await Room.find({});
    res.render('chat-list', {chats, error: req.query.error});
  } catch (error) {
    //NO hay res
    console.log('Error al buscar las salas:'+ error);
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
    //NO hay res
    console.log('Error al buscar la sala:'+ error);
  }
};


//TODO incomplete / needs review
export const createRoom = async (req, res) => {
  try {
    const { name, users } = req.body;
    console.log("Try createRoom:",name, users);
    //No funcionaría con múltiples usuarios.
    if (await Room.findOne({RoomName: name})){
       res.redirect('/list?error=Room already exists.');
    }
    const newRoom = new Room({
      RoomName: name,
      Members: [req.session.user.name]
    });
    if (users){
      Members.push()
        for (let u of users){
          newRoom.Members.push()
      }
    }
    await newRoom.save();
    console.log("Sala creada:", newRoom);
    res.redirect('/messages/' + newRoom._id);
  } catch (error) {
    res.redirect('/list?error=Could not create room.');
    console.log('Error al guardar la sala:'+ error)
  }
};

const renderNew = (res, { name = '', members = [], error = null }) =>
  res.render('chat-new', { name, members, error });

const loadMembers = async ids =>
  ids.length ? User.find({ _id: { $in: ids } }).select('_id UserName').lean() : [];