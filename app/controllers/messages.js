import Message from '../models/messages.js';
import { consultarGroq } from './../groq.js';
import { io } from './../io.js';

// Leer todos los mensajes de una sala determinada
export const getRoomMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    return await Message.find({ ChanelID: roomId }).sort({ Timestamp: 1 }).populate('User', 'username');
  } catch (error) {
    console.log('Error al mostrar los mensajes:'+ error);
    res.redirect('/list?error=Error loading messages.');
  }
};

// Escribir un mensaje en una sala determinada
export const createRoomMessage = async (req, res) => {
  try {
    const roomId = req.room._id;
    if (!req.body.messageContent.trim()){
      return res.redirect('/messages/'+roomId)
    }
    const newMessage = new Message({
      ChanelID: roomId,
      User: req.session.user.id,
      Message: req.body.messageContent.trim(),
      Type: "human"
    });
    await newMessage.save();

    if (req.body.ia){
      const aiMessage = new Message({
        ChanelID: roomId,
        User: null,
        Type: 'AI',
      });
           
      const messageHistory = await Message.find({ ChanelID: roomId })
      .select('Message Type User')
      .sort({ Timestamp: -1 })
      .limit(10)            // Solo los 10 últimos mensajes
      .populate('User', 'username')
      .lean(); //Lean devuelve objetos JS en vez de documentos Mongoose

      //Formateamos el mensaje para que sea más legible para nuestra API.
      const context = messageHistory
        .reverse()            // Lo revertimos a orden cronológico
        .map(m => `${m.Type === 'AI' ? 'IA' : m.User.username ?? 'User'}: ${m.Message}`)
        .join('\n');

      const prompt = `Responde en español (si no se indica lo contrario) al siguiente mensaje.
        Este es el contexto de nuestra conversación:
        ${context}
        Responde a este mensaje: ${req.body.messageContent}`;

      const respuesta = ((await consultarGroq(prompt)) ?? '').trim();
      if (!respuesta) return res.redirect('/list?error=Invalid response from AI.');
      
      aiMessage.Message = respuesta;
      await aiMessage.save();

      const memberRooms = req.room.Members.map(id => 'user:' + id);
      io.to(memberRooms).emit("chatMessage", {
        id: String(aiMessage._id),
        roomId: String(roomId),
        userName: 'AI',
        texto: aiMessage.Message,
        ia: true
      });
    }
    res.end();
    //res.redirect('/messages/'+roomId);
  } catch (error) {
    console.log('Error al enviar el mensaje:'+ error);
    res.redirect('/list?error=Error sending the message.');
  }
};