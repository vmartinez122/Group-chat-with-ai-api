import User from '../models/users.js';
import Room from '../models/rooms.js';
import mongoose from 'mongoose';
import Message from '../models/messages.js';

export const createUser = async (req, res) => {
    let username = req.body.name;
    let email = req.body.email;
    let password = req.body.password;

    if(!req.body.name || !req.body.email || !req.body.password || !req.body.passwordRepeat){
        return res.redirect('/register?error=All fields are mandatory.');
      }else if(req.body.password !== req.body.passwordRepeat){
        return res.redirect('/register?error=Password does not match.');
      }
    
    try {
        let newUser = new User({username, email, password});
        await newUser.save();
        req.newUser = newUser;
        return res.redirect('/login');
    }catch(error){
        return res.redirect('/register?error=Username or email already in use.');
    }
};

export const logUser = async (req, res) => {
    if (req.session.banTime && req.session.banTime >= Date.now()){
        return res.redirect('/login?error=Too many attempts');
    }
    if (req.session.attempt === undefined) req.session.attempt = 5;
    try {
        const search = await User.findOne({ email: req.body.email, password: req.body.password });
        if (!search || !req.body.email || !req.body.password) {
            req.session.attempt--;
            console.log(req.session.attempt);
            if (req.session.attempt == 0) {
                req.session.banTime = Date.now() + 5 * 60 * 1000;
                req.session.attempt = 5;
                return res.redirect('/login?error=Too many attempts');
            }
            if (!search) {
                return res.redirect('/login?error=Invalid email or password. ' + req.session.attempt + " left");
            }
        } else {
            req.session.attempt = 5;
            req.session.user = {
                id: search._id,
                name: search.username,
                email: search.email,
                avatar: search.avatar
            };
            console.log("New Session:",req.session);
            return res.redirect("/list");
        }
    } catch (error) {
        console.log(error);
        return res.redirect('/login?error=Something went wrong.');
    }
};

export const logout = (req, res) => {
    req.session.destroy();
    res.clearCookie('connect.sid');
    res.redirect('/login');
};


export const getProfile = async (req, res) => {
    const user = await User.findById(req.session.user.id);
    if (!user) {
        return res.redirect('/login');
    }
    res.render('profile', { user: user, isOtherUser: false });
};

export const getEditProfile = async (req, res) => {
    const user = await User.findById(req.session.user.id);
    if (!user) {
        return res.redirect('/login');
    }
    res.render('profile-conf', { user: user });
};

export const updateProfile = async (req, res) => {
    await User.findByIdAndUpdate(req.session.user.id, {
        username: req.body.name.trim(),
        status: req.body.status
    });
    req.session.user.name = req.body.name.trim(); //Actualiza el nombre guardado en sesión
    res.redirect('/profile');
};

export const getUserProfileById = async (req, res) => {
    try {
        const userId = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.redirect('/list');
        }
        const user = await User.findById(userId);
        if (!user) {
            return res.redirect('/list');
        }
        res.render('profile', { user: user, isOtherUser: true });
    } catch (error) {
        res.redirect('/list');
    }
};

export const addUsersByMail = async (req, res) => {
    const name = String(req.body.name ?? '').trim();
    const ids = [].concat(req.body.users ?? []); //Lista de usuarios [].concat lo convierte a Array
    let members = [];
    let error = null;

    try {
        members = await User.find({ _id: { $in: ids } });
        const user = await User.findOne({email: req.body.mail});
        if (!user) {
            error = "User doesn't exist.";
        } else if (String(user._id) === req.session.user.id){
            error = "You're already in the chat.";
        } else if (members.some(m => String(m._id) === String(user._id))){
            error = "User already added";
        } else {
            console.log('Nuevo miembro: ' + user.username);
            members.push(user);
            console.log('Lista miembros: ' + members.map(n => n.username));
        }
    } catch (error) {
        console.log('Error al buscar usuario: ' + error);
        error = 'Something went wrong.';
    }
    res.render('chat-new', { name, members, error });
};

export const isAuth = (req, res, next) => {
    if (req.session?.user?.id) {
        next();
    } else {
        res.redirect('/login?error=Acces denied: you have to log in.');
    }
};

export const getManageGroup = async (req, res) => {
    try {
        const room = await Room.findById(req.params.roomId).populate('Members');
        if (!room) return res.redirect('/list');
        res.render('manageGroup', {
            room: room,
            user: req.session.user,
            error: req.query.error
        });
    } catch (error) {
        res.redirect('/list');
    }
};

export const addMemberToGroup = async (req, res) => {
    const roomId = req.params.roomId;
    try {
        const room = await Room.findById(roomId);
        const user = await User.findOne({ email: req.body.mail });
        if (!user) {
            return res.redirect(`/messages/${roomId}/manage?error=User doesn't exist.`);
        }
        if (room.Members.includes(user._id)) {
            return res.redirect(`/messages/${roomId}/manage?error=User already in the group.`);
        }
        room.Members.push(user._id);
        await room.save();
        res.redirect(`/messages/${roomId}/manage`);
    } catch (error) {
        res.redirect(`/messages/${roomId}/manage?error=Something went wrong.`);
    }
};

export const removeMemberFromGroup = async (req, res) => {
    const roomId = req.params.roomId;
    const userId = req.body.userId;
    try {
        const room = await Room.findById(roomId);
        if (!room) return res.redirect('/list');
        room.Members = room.Members.filter(id => String(id) !== String(userId));
        if (room.Members.length === 0) {
            await Message.deleteMany({ ChanelID: roomId });
            await Room.findByIdAndDelete(roomId);
            return res.redirect('/list');
        }
        await room.save();
        if (String(userId) === String(req.session.user.id)) {
            return res.redirect('/list');
        }
        res.redirect(`/messages/${roomId}/manage`);
    } catch (error) {
        res.redirect(`/messages/${roomId}/manage?error=Something went wrong.`);
    }
};

export const updateGroupName = async (req, res) => {
    const roomId = req.params.roomId;
    const newName = String(req.body.roomName ?? '').trim();
    if (!newName) {
        return res.redirect(`/messages/${roomId}/manage?error=Group name cannot be empty.`);
    }
    try {
        await Room.findByIdAndUpdate(roomId, { RoomName: newName });
        res.redirect(`/messages/${roomId}/manage`);
    } catch (error) {
        res.redirect(`/messages/${roomId}/manage?error=Something went wrong.`);
    }
};