import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  ChanelID: {
    type: String,
    required: true,
    index: true
  },
  UserID: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  UserName: {
    type: String,
    required: true
  },
  Message: {
    type: String,
    required: true
  },
  Type: {
    type: String,
    enum: ['human', 'AI'],
    default: 'human'
  },
  Timestamp: {
    type: Date,
    default: Date.now
  }
});

const Message = mongoose.model('Message', messageSchema);
export default Message;