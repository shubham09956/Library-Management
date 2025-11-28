const express = require('express');
const router = express.Router();
const Membership = require('../models/Membership');
const auth = require('../middleware/auth');


// add membership
router.post('/', auth, async (req,res)=>{
const { name, duration } = req.body; // duration: 6 | 12 | 24
if (!name) return res.status(400).json({ error: 'Name mandatory' });
const start = new Date();
let expiry = new Date(start);
if (duration === 12) expiry.setFullYear(expiry.getFullYear()+1);
else if (duration === 24) expiry.setFullYear(expiry.getFullYear()+2);
else expiry.setMonth(expiry.getMonth()+6);
const mem_no = 'M' + (1000 + Math.floor(Math.random()*9000));
const membership = new Membership({ membership_no: mem_no, name, start_date: start, expiry_date: expiry });
await membership.save();
res.json(membership);
});


// update membership (extend or cancel)
router.put('/:membership_no', auth, async (req,res)=>{
const { action, extendMonths } = req.body; // action: extend|cancel
const mem = await Membership.findOne({ membership_no: req.params.membership_no });
if (!mem) return res.status(404).json({ error: 'Membership not found' });
if (action === 'cancel') { mem.status = 'cancelled'; await mem.save(); return res.json(mem); }
// extend
mem.expiry_date = new Date(mem.expiry_date.setMonth(mem.expiry_date.getMonth() + (extendMonths||6)));
await mem.save();
module.exports = router;