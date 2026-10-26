import Message from '../models/messages.js';

// Leer todos los mensajes de una sala determinada
export const getRoomMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    return await Message.find({ ChanelID: roomId }).sort({ Timestamp: 1 });
    //return res.status(200).json(messages);
  } catch (error) {
    return res.status(500).json({ error: 'Error al obtener los mensajes de la sala.' });
  }
};

// Escribir un mensaje en una sala determinada
export const createRoomMessage = async (req, res) => {
  try {
    const { roomId } = req.params;
    //const { UserID, UserName, Message: messageContent, Type } = req.body;

    const newMessage = new Message({
      ChanelID: roomId,
      UserID: 1,
      UserName: 'Yo',
      Message:  req.body.messageContent,
      Type: 'human'
    });
    await newMessage.save();
    console.log("Mensaje guardado");
    console.log(newMessage);
    res.redirect('/messages/'+roomId);
    //return res.status(201).json(newMessage);
  } catch (error) {
    console.log('Error al guardar mensaje:'+ error)
    //return res.status(500).json({ error: 'Error al guardar el mensaje en la base de datos.' });
  }
};