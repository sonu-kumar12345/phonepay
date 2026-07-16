const jwt = require('jsonwebtoken');

const secretKey = process.env.JWT_SECRET || 'your_secret_key'; // Use a secure key in production

// Generate a JSON Web Token
function generateToken(user) {
    const payload = {
        id: user._id,
        username: user.username,
        email: user.email
    };

    return jwt.sign(payload, secretKey, { expiresIn: '1h' }); // Token expires in 1 hour
}

// Verify a JSON Web Token
function verifyToken(token) {
    try {
        return jwt.verify(token, secretKey);
    } catch (error) {
        return null; // Return null if token is invalid
    }
}

module.exports = {
    generateToken,
    verifyToken
};