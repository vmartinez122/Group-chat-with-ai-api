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
        return res.redirect('/register?error=All fields are mandatory 3');
      }else if(req.body.password !== req.body.passwordRepeat){
        return res.redirect('/register?error=Password does not match.');
      }
      res.redirect('/list');
}

export const redirectChat = (req, res) => {
    return res.redirect('/chat?id=' + req.body.id);
}

let messages =  [{content: "Hola", name: "Jose"}, {content: "Hola 2", name: "Pepe"}];


export const newMessage = (req, res) => {
    let newMessage = req.body.newMessage;
    console.log(newMessage);
    console.log(messages);

    if (newMessage) {
        messages.push({content: newMessage,name: "Juan"});
        console.log(messages);
    }
    console.log(newMessage);
    res.redirect('/chat');
};

export const getMessages = (req, res) => {
    res.render('chat', { messages: messages });
};