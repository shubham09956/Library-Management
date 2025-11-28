const jwt = require('jsonwebtoken');
const User = require('../models/User');
module.exports = async (req, res, next) => {
const token = req.header('Authorization')?.replace('Bearer ','');
if (!token) return res.status(401).json({ error: 'No token' });
try {
const payload = jwt.verify(token, process.env.JWT_SECRET);
const user = await User.findById(payload.id);
if (!user) return res.status(401).json({ error: 'Invalid token' });
req.user = user;
next();
} catch (err) {
return res.status(401).json({ error: 'Token invalid' });
}
};