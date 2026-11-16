import Message from '../models/messages.js';
import { consultarGroq } from './../groq.js';

// Leer todos los mensajes de una sala determinada
export const getRoomMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    return await Message.find({ ChanelID: roomId }).sort({ Timestamp: 1 }).populate('User', 'username');
    
  } catch (error) {
    console.log('Error al guardar mensaje:'+ error);
  }
};

// Escribir un mensaje en una sala determinada
export const createRoomMessage = async (req, res) => {
  try {
    const { roomId } = req.params;
    if (!req.body.messageContent.trim()){
      return res.redirect('/messages/'+roomId)
    }
    const newMessage = new Message({
      ChanelID: roomId,
      User: req.session.user.id,
      Message: req.body.messageContent.trim(),
      Type: "human"
    });
    if (req.body.ia){
      newMessage.User = null;
      newMessage.Type = 'AI';
      newMessage.Message = await consultarGroq(req.body.messageContent);
    }
    await newMessage.save();
    console.log("Mensaje guardado:");
    console.log(newMessage);
    res.redirect('/messages/'+roomId);
  } catch (error) {
    console.log('Error al guardar mensaje:'+ error)
  }
};