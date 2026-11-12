import Message from '../models/messages.js';
import { consultarGroq } from './../groq.js';


// Leer todos los mensajes de una sala determinada
export const getRoomMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    return await Message.find({ ChanelID: roomId }).sort({ Timestamp: 1 });
  } catch (error) {
    console.log('Error al guardar mensaje 1:'+ error);
  }                           
};

// Escribir un mensaje en una sala determinada
export const createRoomMessage = async (req, res) => {
  try {
    const { roomId } = req.params;
    //const { UserID, UserName, Message: messageContent, Type } = req.body;
    //Los valores son temporales
    let type = 'human';
    let content = req.body.messageContent;
    if (req.body.ia){
      type = 'AI';
      content = await consultarGroq(req.body.messageContent);
    }
    const newMessage = new Message({
      ChanelID: roomId,
      UserName: 'Yo',
      Message: content,
      Type: type
    });
    await newMessage.save();
    console.log("Mensaje guardado:");
    console.log(newMessage);
    res.redirect('/messages/'+roomId);
  } catch (error) {
    console.log('Error al guardar mensaje 2:'+ error)
  }
};