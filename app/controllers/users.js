import User from '../models/users.js';

let num = 5;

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
        num--;
        console.log(num);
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
}