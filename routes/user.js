const express = require('express');
const validateToken = require('../auth/auth');
const Request = require('../config/models/request');
const User = require('../config/models/user');
const userRouter = express.Router();

userRouter.get('/user/requests', validateToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const requests = await Request.find({
            toUser: userId, status: 'intrested'
        }).populate("fromUser", ["firstName", "lastName"])
        if (requests.length > 0) {
            return res.status(200).json({ 'message': 'Requests Fetched Successfully', requests });
        }
        return res.status(404).json({ 'message': 'Requests Not found' });
    } catch (err) {
        return res.status(500).json('Error:' + err.message);
    }
})

userRouter.get('/user/connections', validateToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const requests = await Request.find({
            $or: [{ toUser: userId, status: 'accepted' }, { fromUser: userId, status: 'accepted' }]
        }).populate("fromUser", ["firstName", "lastName"]).populate("toUser", ["firstName", "lastName"])
        if (requests.length > 0) {
            console.log('requests', requests);
            const data = requests.map((row) => {
                if (row.fromUser._id.toString() === userId.toString()) {
                    return row.toUser;
                }
                return row.fromUser;
            })
            return res.status(200).json({ 'message': 'Fetched Connections Successfully', data });
        }
        return res.status(404).json({ 'message': 'No Connections found' });
    } catch (err) {
        return res.status(500).json('Error:' + err.message);
    }
})

userRouter.get('/user/feed', validateToken, async (req, res) => {
    try {
        const userId = req.user.id;
        const users = await Request.find({
            $or: [{
                toUser: userId
            }, {
                fromUser: userId
            }]
        })
        const notAllowedUsers = new Set();
        users.forEach((user) => { notAllowedUsers.add(user.fromUser.toString()), notAllowedUsers.add(user.toUser.toString()) })
        const feed = await User.find({
            _id: { $nin: Array.from(notAllowedUsers).concat(userId) }
        })
        if (feed) {
            return res.status(200).json(feed);
        }
        return res.status(404).json({ 'message': 'User Not Found' });
    } catch (err) {
        return res.status(500).json('Error:' + err.message);
    }
})


module.exports = userRouter;