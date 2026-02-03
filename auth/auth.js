const jwt = require('jsonwebtoken');
const User = require('../config/models/user');

const verifyToken = async (req, res, next) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).send("Token is missing.");
        }
        const decodedToken = jwt.verify(token, "Dheerajng@25");
        if (!decodedToken) {
            return res.status(401).send("Invalid token.");
        }
        const user = await User.findById(decodedToken.id);
        if (!user) {
            return res.status(404).send("User not found.");
        }
        req.user = user;
        next();
    } catch (err) {
        return res.status(400).send("Error: " + err.message);
    }
};

module.exports = verifyToken;
