const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

// @desc User Controller
// @route POST /api/users/register
// @access public
const registerUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    if(!username || !email || !password) {
        res.status(400);
        throw new Error('All fields are mandatory');
    }

    const userAvailable = await User.findOne({ email });

    if(userAvailable) {
        res.status(400).json({ message: 'Email already exists' });
        throw new Error('Email already exists');
    }

    //Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        username,
        email,
        password : hashedPassword
    });

    if(user) {
        res.status(201).json({ _id: user.id, email: user.email });
    } else {
        res.status(400).json({ message: 'User data is not valid' });
        throw new Error('User data is not valid');
    }
});

// @desc User Login
// @route POST /api/users/login
// @access public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if(!email || !password) {
        res.status(400).json({ message: 'All fields are mandatory' });
        throw new Error('All fields are mandatory');
    }
    const user = await User.findOne({ email });

    if(user && (await bcrypt.compare(password, user.password))) {
        const accessToken = jwt.sign(
            {
                user: {
                    username: user.username,
                    id: user.id,
                    email: user.email
                }
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '15m' }
        );
        res.status(200).json({ accessToken });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
        throw new Error('Invalid email or password');
    }
});


// @desc Get Current User Profile
// @route GET /api/users/current
// @access public
const getCurrentUser = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
});

module.exports = {
    registerUser,
    loginUser,
    getCurrentUser
}