const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


// login route
router.post('/login', async (req,res)=>{
const { username, password } = req.body;
if (!username || !password) return res.status(400).json({ error: 'username and password required' });
const user = await User.findOne({ username });
if (!user) return res.status(401).json({ error: 'Invalid credentials' });
const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '8h' });
res.json({ token, role: user.role, username: user.username, name: user.name });
});


// seed admin route (for dev) - create admin & sample user if none exist
router.post('/seed', async (req,res)=>{
const admin = await User.findOne({ username: 'admin' });
if (!admin) {
const a = new User({ username: 'admin', password: await bcrypt.hash('admin',10), role: 'admin', name: 'Administrator' });
await a.save();
}
const u = await User.findOne({ username: 'user' });
if (!u) {
const b = new User({ username: 'user', password: await bcrypt.hash('user',10), role: 'user', name: 'Regular User' });
await b.save();
}
res.json({ ok: true });
});
module.exports = router;