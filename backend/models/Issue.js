const mongoose = require('mongoose');
const IssueSchema = new mongoose.Schema({
book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
membership_no: { type: String, required: true },
serial_no: { type: String, required: true },
issue_date: { type: Date, required: true },
return_date: { type: Date, required: true },
actual_return_date: { type: Date },
remarks: { type: String },
returned: { type: Boolean, default: false },
fine_paid: { type: Boolean, default: false },
fine_amount: { type: Number, default: 0 }
});
module.exports = mongoose.model('Issue', IssueSchema);