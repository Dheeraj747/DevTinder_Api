const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const userSchema = mongoose.Schema({
    firstName: {
        type: String
    },
    lastName: {
        type: String,
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    age: {
        type: Number
    }
}, { timestamps: true });

userSchema.methods.getJWT =  async function () {
    const user = this;
    const token = await jwt.sign({ id: user._id }, "Dheerajng@25");
    return token;
}

userSchema.methods.verifyPassword =  async function (password) {
    const user = this;
    const passkey = await bcrypt.compare(password, user.password);
    return passkey;
}

module.exports = mongoose.model("user", userSchema);