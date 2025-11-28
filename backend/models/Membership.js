const mongoose = require('mongoose');
const MembershipSchema = new mongoose.Schema({
membership_no: { type: String, required: true, unique: true },
name: { type: String, required: true },
start_date: { type: Date, required: true },
expiry_date: { type: Date, required: true },
status: { type: String, enum: ['active','cancelled','expired'], default: 'active' }
});
module.exports = mongoose.model('Membership', MembershipSchema);