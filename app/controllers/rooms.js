import Room from '../models/rooms.js';
//import mongoose from 'mongoose';

export const getRooms = async (req, res) => {
  try {
    const chats = await Room.find({});
    res.render('chat-list', {chats})
  } catch (error) {
    console.log('Error al buscar las salas:'+ error);
  }
};

export const getRoom = async (req, res) => {
  try {
    return await Room.findOne({_id: req.params.roomId});
  } catch (error) {
    console.log('Error al buscar la sala:'+ error);
  }
};


//TODO incomplete / needs review
export const createRoom = async (req, res) => {
  try {
    const { name, users } = req.params;
    //const { UserID, UserName, Message: messageContent, Type } = req.body;
    //Los valores son temporales
    const newRoom = new Message({
      RoomName: name,
      Members: []
    });
    for (let u of users){
        newRoom.Members.push()
    }
    await newRoom.save();
    console.log("Sala creada:", newRoom);
    res.redirect('/list/' + newRoom._id);
  } catch (error) {
    console.log('Error al guardar la sala:'+ error)
  }
};