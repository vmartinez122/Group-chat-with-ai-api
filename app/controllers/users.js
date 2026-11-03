import User from '../models/users.js';
import mongoose from 'mongoose';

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

let num = 5;
let currentTime;
let banTime;

export const logUser = async (req, res) => {
    if (banTime && banTime >= Date.now()){
        return res.redirect('/login?error=Too many attempts');
    }
    try {
        const search = await User.findOne({ email: req.body.email, password: req.body.password });
        if (!search || !req.body.email || !req.body.password) {
            num--;
            console.log(num);
            if (num == 0) {
                currentTime = new Date();
                banTime = Date.now() + 5 * 60 * 1000;
                num = 5;
                return res.redirect('/login?error=Too many attempts');
            }
            if (!search) {
                return res.redirect('/login?error=Invalid email or password. ' + num + " left");
            }
        } else {
            num = 5;
            req.session.user = search._id;
            console.log(req.session.user);
            return res.redirect("/list");
        }
    } catch (error) {
        console.log(error);
    }
};

export const logout = (req, res) => {
    req.session.destroy();
    res.clearCookie('connect.sid');
    res.redirect('/login');
};


export const getProfile = async (req, res) => {
    const user = await User.findById(req.session.user);
    if (!user) {
        return res.redirect('/login');
    }
    res.render('profile', { user: user, isOtherUser: false });
};

export const getEditProfile = async (req, res) => {
    const user = await User.findById(req.session.user);
    if (!user) {
        return res.redirect('/login');
    }
    res.render('profile-conf', { user: user });
};

export const updateProfile = async (req, res) => {
    await User.findByIdAndUpdate(req.session.user, {
        username: req.body.name,
        status: req.body.status
    });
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

export const isAuth = (req, res, next) => {
    if (req.session && req.session.user) {
        next();
    } else {
        res.redirect('/login?error=Acces denied: you have to log in.');
    }
};