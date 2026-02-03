const express = require("express");
const db = require('./config/db');
const app = express();
const cookieParser = require('cookie-parser');
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use(cookieParser());

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const userRouter = require("./routes/user");

app.use('/',authRouter);
app.use('/',profileRouter);
app.use('/',userRouter);


db().then(() => {
    console.log('Database connection is established');
    app.listen(3000, () => {
        console.log('Server is listening on 3000')
    })
}).catch(() => {
    console.log('Database connection is not established');
})

