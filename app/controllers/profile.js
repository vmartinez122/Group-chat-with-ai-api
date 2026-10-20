// Temporary data in memory. Later it will come from the database

let user = {
    name: 'Username',
    status: 'Available'
  };
  
  export const showProfile = (req, res) => {
    res.render('profile', { user });
  };
  
  export const showEditProfile = (req, res) => {
    res.render('edit-profile', { user });
  };
  
  export const updateProfile = (req, res) => {
    const name = req.body.name.trim();
    const status = req.body.status.trim();
  
    if (name) user.name = name;
    user.status = status;
  
    res.redirect('/profile');
  };