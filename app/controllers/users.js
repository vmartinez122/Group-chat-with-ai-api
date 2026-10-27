import User from '../models/users.js';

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
    if(!req.body.email || !req.body.password){
        return res.redirect('/login?error=All fields are mandatory.');
    };
    try {
        const search = await User.findOne({email: req.body.email, password: req.body.password});
        if (!search) {
            return res.redirect("/login?error= user does not exist.");
        }else{
            req.session.user = search._id;
            console.log(req.session.user);
            return res.redirect("/list");
        }
    }catch(error){
        console.log(error);
    }
};

export const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Error al destruir la sesión:', err);
            return res.redirect('/list');
        }
        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
};


export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.session.user);
        if (!user) return res.redirect('/login');
        res.render('profile', { user, isOtherUser: false });
    } catch (error) {
        console.error(error);
        res.redirect('/list');
    }
};

export const getEditProfile = async (req, res) => {
    try {
        const user = await User.findById(req.session.user);
        if (!user) return res.redirect('/login');
        res.render('profile-conf', { user });
    } catch (error) {
        console.error(error);
        res.redirect('/profile');
    }
};

export const updateProfile = async (req, res) => {
    const { name, status } = req.body;
    try {
        await User.findByIdAndUpdate(req.session.user, {
            username: name,
            status: status
        });
        res.redirect('/profile');
    } catch (error) {
        console.error(error);
        res.redirect('/profile/conf');
    }
};

export const getUserProfileById = async (req, res) => {
    try {
        const targetUser = await User.findById(req.params.id);
        if (!targetUser) return res.redirect('/list');
        res.render('profile', { 
            user: targetUser,
            isOtherUser: true
        });
    } catch (error) {
        console.error(error);
        res.redirect('/list');
    }
};