const express = require("express");
const profileRouter = express.Router();
const User = require('../config/models/user');
const Request = require('../config/models/request');
const validateToken = require('../auth/auth');
const { validateEditUser } = require('../common');

profileRouter.post('/profile', validateToken, async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email: email });
    return res.status(200).json(user);
});

profileRouter.patch('/profile/edit', validateToken, async (req, res) => {
    try {
        if (!validateEditUser(req)) {
            throw new Error("Bad Request");
        } else {
            const user = req.user;
            Object.keys(req.body).forEach((key) => {
                user[key] = req.body[key]
            })
            await user.save();
            return res.status(200).json("profile Updated Successfully");
        }
    } catch (err) {
        return res.status(400).json('Error:' + err.message);
    }
});

profileRouter.post('/sendRequest/:status/:id', validateToken, async (req, res) => {
    try {
        const status = req.params.status;
        const toUser = req.params.id;
        const fromUser = req.user.id;
        const acceptedStatus = ['intrested', 'ignored'];
        const ispresent = await Request.findOne({ $or: [{ fromUser, toUser }, { fromUser: toUser, toUser: fromUser }] });
        const userExist = await User.findById(toUser);
        if(!userExist){
           return res.status(400).json("User not Defined"); 
        }
        if (toUser === fromUser) {
           return res.status(400).json("FromUser and ToUser cannot be same");
        } else if (!acceptedStatus.includes(status)) {
           return  res.status(400).json("Invalid status type");
        } else if (ispresent) {
            return res.status(400).json("Request Already Exist");
        } else {
            const request = new Request({
                fromUser, toUser, status
            })
            await request.save();
            return res.status(200).json(`${fromUser} has successfully ${status} to ${toUser}`);
        }
    } catch (err) {
        return res.status(500).json('Error:' + err.message);
    }
})

profileRouter.post('/request/review/:status/:requestId', validateToken, async (req, res) => {
    try {
        const requestId = req.params.requestId;
        const status = req.params.status;
        const user =  req.user.id;
        const allowedStatus = ['rejected', 'accepted'];
        if (!allowedStatus.includes(status)) {
            return res.status(400).json('Bad Request');
        }
        const request = await Request.findOne({
            _id: requestId, toUser: user, status: "intrested"
        });
        if (!request) {
            return res.status(404).json('Request Not Found');
        }
        request.status = status;
        const data = await request.save();
        return res.status(200).json({ "message": `Request Successfully ${status}`, data })
    } catch (err) {
        return res.status(500).json('Error:' + err.message);
    }
})

profileRouter.patch('/update', async (req, res) => {
    const users = await User.findByIdAndUpdate(req.body.userId, req.body);
    res.send("User updated successfully").status(200);
});

profileRouter.patch('/updateByLastname', async (req, res) => {
    const users = await User.findOneAndUpdate({ lastName: req.body.lastName }, req.body);
    res.send("User updated successfully").status(200);
});

module.exports = profileRouter;