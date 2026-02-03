const validator = require("validator");

function validateUser(req) {
    const { firstName, secondName, email, password } = req.body;
    if (firstName?.length > 50) {
        throw new Error("First Name should be less that 50 letters");
    }
    if (secondName?.length > 50) {
        throw new Error("Second Name should be less that 50 letters");
    }
    if (!validator.isEmail(email)) {
        throw new Error("Invalid Email");
    }
    if (!validator.isStrongPassword(password)) {
        throw new Error("Password is not Strong");
    }
}

function validateEditUser(req) {
    allowedEditFields = ["firstName", "lastName", "age"];
    const isAllowed = Object.keys(req.body).every(field =>
        allowedEditFields.includes(field)
    )
    return isAllowed;
}

function validatePassword(password){
    if (!validator.isStrongPassword(password)) {
        throw new Error("Password is not Strong");
    }
}


module.exports={validateUser,validateEditUser,validatePassword};
