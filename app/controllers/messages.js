import Message from '../models/messages.js';

// Leer todos los mensajes de una sala determinada
export const getRoomMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    return await Message.find({ ChanelID: roomId }).sort({ Timestamp: 1 });
  } catch (error) {
    console.log('Error al guardar mensaje:'+ error);
  }
};

// Escribir un mensaje en una sala determinada
export const createRoomMessage = async (req, res) => {
  try {
    const { roomId } = req.params;
    //const { UserID, UserName, Message: messageContent, Type } = req.body;
    //Los valores son temporales
    if (!req.body.messageContent.trim()){
      return res.redirect('/messages/'+roomId)
    }
    console.log(req.session);
    const newMessage = new Message({
      ChanelID: roomId,
      UserName: req.session.user.name,
      Message:  req.body.messageContent.trim(),
      Type: 'human'
    });
    await newMessage.save();
    console.log("Mensaje guardado:");
    console.log(newMessage);
    res.redirect('/messages/'+roomId);
  } catch (error) {
    console.log('Error al guardar mensaje:'+ error)
  }
};