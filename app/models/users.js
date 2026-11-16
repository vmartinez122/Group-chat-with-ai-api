import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String
  },
  status: {
    type: String,
    default: 'Disponible'
  }
}, {
  timestamps: true  
});

const User = mongoose.model('User', userSchema);
export default User;