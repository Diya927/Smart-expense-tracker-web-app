const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper function to generate JWT tokens
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d' // Token remains valid for 30 days
    });
};

// @desc    Register a new user account
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    try {
        const { name, email, password, currency } = req.body;

        // 1. Validation check for missing parameters
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Please provide name, email, and password' });
        }

        // 2. Check if user already exists in the cloud database
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ error: 'A user with this email already exists' });
        }

        // 3. Encrypt the raw user password string safely
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Write new user record to MongoDB Atlas cluster
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            currency: currency || 'INR'
        });

        // 5. Send back account profiles and auth token to client browser
        return res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            currency: user.currency,
            token: generateToken(user._id)
        });

    } catch (error) {
        console.error('Registration processing failure:', error.message);
        return res.status(500).json({ error: 'Server registration error. Please try again.' });
    }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Validation check for missing field data
        if (!email || !password) {
            return res.status(400).json({ error: 'Please provide both email and password' });
        }

        // 2. Locate user document by matching email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email credentials' });
        }

        // 3. Compare login input password text against hashed password in database
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid password credentials' });
        }

        // 4. If credentials match, return user data and active session token
        return res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            currency: user.currency,
            token: generateToken(user._id)
        });

    } catch (error) {
        console.error('Login processing failure:', error.message);
        return res.status(500).json({ error: 'Server authentication error. Please try again.' });
    }
};

module.exports = {
    registerUser,
    loginUser
};