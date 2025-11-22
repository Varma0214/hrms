// src/middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');
const { User } = require('../models'); // Assuming models are exported correctly from db.js

module.exports.authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Authentication failed: No token provided.' });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    
    // Attach user info to the request
    req.user = { 
      userId: payload.userId, 
      orgId: payload.orgId,
      // Optional: Fetch user/org to ensure they exist and are active
    };

    next();

  } catch (error) {
    console.error('JWT Verification Error:', error.message);
    return res.status(401).json({ message: 'Authentication failed: Invalid token.' });
  }
};