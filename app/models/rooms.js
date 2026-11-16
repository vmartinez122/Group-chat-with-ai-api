import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  RoomName: {
    type: String,
    trim: true,
    required: true
  },
  Members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
});

const Room = mongoose.model('Room', roomSchema);
export default Room;