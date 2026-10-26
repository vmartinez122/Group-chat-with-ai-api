import User from '../models/users.js';

export const createUser = async (req, res) => {
    let username = req.body.name;
    let email = req.body.email;
    let password = req.body.password;
    let passwordRepeat = req.body.passwordRepeat;

    if(!req.body.name || !req.body.email || !req.body.password || !req.body.passwordRepeat){
        return res.redirect('/register?error=All fields are mandatory 2.');
      }else if(req.body.password !== req.body.passwordRepeat){
        return res.redirect('/register?error=Password does not match.');
      }
    
    try {
        let newUser = new User({username, email, password});
        await newUser.save();
        req.newUser = newUser;
        return res.redirect('/list');
    }catch(error){
        return res.redirect('/register?error=Username or email already in use.');
    }
};

export const logUser = async (req, res) => {
    let username = req.body.name;
    let password = req.body.password;

    if(!req.body.name || !req.body.password){
        return res.redirect('/login?error=All fields are mandatory 1.');
    };

    try {
        search = await User.findOne({username: req.body.user, password: req.body.password});
        if (!search) {
            return res.redirect("/login?error= user does not exist.");
        }else{
            return res.redirect("/list");
        }
    }catch(error){
        console.log(error);
    }
}