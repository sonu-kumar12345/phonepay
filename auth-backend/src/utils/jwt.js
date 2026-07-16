const jwt = require('jsonwebtoken');

const secretKey = process.env.JWT_SECRET || 'your_secret_key';

const generateToken = (userId) => {
    const payload = { id: userId };
    const options = { expiresIn: '1h' };
    return jwt.sign(payload, secretKey, options);
};

const verifyToken = (token) => {
    try {
        return jwt.verify(token, secretKey);
    } catch (error) {
        return null;
    }
};

module.exports = {
    generateToken,
    verifyToken,
};