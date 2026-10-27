export const list =   (req, res) => {
    res.json({ message: 'Hola desde el controlador base!' });
};

export const redirectLogin = (req, res) => {
    if(!req.body.name || !req.body.password){
        return res.redirect('/login?error=All fields are mandatory.');
    };
    res.redirect('/list');
}

export const redirectRegister = (req, res) => {
    if(!req.body.name || !req.body.email || !req.body.password || !req.body.passwordRepeat){
        return res.redirect('/register?error=All fields are mandatory.');
      }else if(req.body.password !== req.body.passwordRepeat){
        return res.redirect('/register?error=Password does not match.');
      }
      res.redirect('/list');
}

export const logout = (req, res) => {
    /*req.session.destroy((err) => {
      if (err) {
        console.error('Error al destruir sesión:', err);
      }
      res.clearCookie('connect.sid');*/
      res.redirect('/login');
    //});
};