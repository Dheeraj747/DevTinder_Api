const express = require("express");
const db = require('./config/db')
const app = express();
const User = require('./config/models/user');

app.post('/insert', async (req,res) => {
    const user = new User({
        firstName:"N G",
        lastName:"Chakrapani",
        age:25,
    });
    user.save();
    res.send("User updated successfully").status(200);
})

db().then(()=>{
    console.log('Database connection is established');
    app.listen(3000,()=>{
        console.log('Server is listening on 3000')
    })
}).catch(()=>{
    console.log('Database connection is not established');
})

