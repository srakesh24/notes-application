const bcrypt = require("bcryptjs");

const users = require("../data/users");

const generateToken = require("../utils/generateToken");


// REGISTER
const registerUser = async (req, res) => {

    const { name, email, password } = req.body;


    // Check existing user
    const userExists = users.find(user => user.email === email);

    if (userExists) {
        return res.status(400).json({
            message: "User already exists"
        });
    }


    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);


    // Create user
    const user = {
        id: users.length + 1,
        name,
        email,
        password: hashedPassword
    };

    users.push(user);


    res.status(201).json({
        message: "User Registered",
        token: generateToken(user.id)
    });
};


// LOGIN
const loginUser = async (req, res) => {

    const { email, password } = req.body;


    // Find user
    const user = users.find(user => user.email === email);

    if (!user) {
        return res.status(400).json({
            message: "Invalid Email"
        });
    }


    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({
            message: "Invalid Password"
        });
    }


    res.json({
        message: "Login Success",
        token: generateToken(user.id)
    });
};


module.exports = {
    registerUser,
    loginUser
};