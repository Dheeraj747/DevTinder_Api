const express = require("express");
const authRouter = express.Router();
const User = require('../config/models/user');
const {validateUser,validatePassword} = require('../common');
const bcrypt = require('bcrypt');
const validateToken = require('../auth/auth');

authRouter.post('/login', async (req, res) => {
    try {
        validateUser(req);
        const { email, password } = req.body;
        const user = await User.findOne({ email: email });
        if (!user || user.length === 0) {
            return res.status(401).json({ "error": "Invalid Crdentials" });
        }
        else {
            const password = await user.verifyPassword(req.body.password);
            if (password) {
                const token =  await user.getJWT();
                res.cookie("token",token);
                return res.status(200).json("User updated successfully");
            } else {
                return res.status(401).json({ "error": "Please enter correct Password" });
            }
        }
    } catch (err) {
        res.status(400).json('Error:'+err.message);
    }
})

authRouter.post('/signUp', async (req, res) => {
    try {
        validateUser(req);
        console.log(req.body);
        const users = await User.find({ email: req.body.email });
        if (users.length > 0) {
            return res.status(409).json({ "error": "Email Already Present" });
        } else {
            const { firstName, lastName, age, email, password } = req.body;
            const passwordHash = await bcrypt.hash(password, 10);
            const user = new User({
                firstName, lastName, age, email, password: passwordHash
            });
            await user.save();
            res.json("User updated successfully").status(200);
        }
    } catch (err) {
        res.status(400).json(err.message);
    }
})

authRouter.patch('/updatePassword', validateToken, async (req, res) => {
    const { oldPassword, newPassword, confirmPassword } = req.body;
    const user = req.user;
    const isPasswordCorrect = await user.verifyPassword(oldPassword);
    if (!isPasswordCorrect) {
        return res.status(400).json('Old Password is wrong');
    } else if (oldPassword === newPassword) {
        return res.status(400).json('old and New Passowrd Cannot be same');
    } else if (newPassword != confirmPassword) {
        return res.status(400).json('Password does not match');
    } else {
        validatePassword(newPassword);
        const passwordHash = await bcrypt.hash(newPassword, 10);
        user.password = passwordHash;
        await user.save();
        return res.status(200).json('Password Updated Successfully');
    }
})

authRouter.post('/logout', async (req, res) => {
    res.cookie("token",null, {
        expiresIn: new Date(Date.now())
    });
    res.status(200).send('Logout Successfull');
})

module.exports= authRouter;