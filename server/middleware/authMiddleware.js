const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    // Check for token inside the incoming request Authorization Header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract token string out of the "Bearer <token>" format
            token = req.headers.authorization.split(' ')[1];

            // Decode and verify token signature against your environment secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch the respective user profile from MongoDB and attach it to the request object (excluding password hash)
            req.user = await User.findById(decoded.id).select('-password');

            // Pass execution control safely forward to the next controller function
            return next();
        } catch (error) {
            console.error('JWT Token Verification Error:', error.message);
            return res.status(401).json({ error: 'Not authorized, token validation failed' });
        }
    }

    // Return an error if no authorization token was sent at all
    if (!token) {
        return res.status(401).json({ error: 'Not authorized, access token missing' });
    }
};

module.exports = { protect };