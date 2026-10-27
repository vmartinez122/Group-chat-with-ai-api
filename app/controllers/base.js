export const list =   (req, res) => {
    res.json({ message: 'Hola desde el controlador base!' });
};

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