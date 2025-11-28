const express = require('express');
const router = express.Router();
const Issue = require('../models/Issue');
const Book = require('../models/Book');
const auth = require('../middleware/auth');


// issue a book
router.post('/issue', auth, async (req,res)=>{
const { serial_no, membership_no, issue_date, return_date, remarks } = req.body;
if (!serial_no || !membership_no || !issue_date || !return_date) return res.status(400).json({ error: 'Required fields missing' });
const book = await Book.findOne({ serial_no });
if (!book) return res.status(404).json({ error: 'Book not found' });
if (!book.available) return res.status(400).json({ error: 'Book not available' });
const issue = new Issue({ book: book._id, membership_no, serial_no, issue_date, return_date, remarks });
await issue.save();
book.available = false; await book.save();
res.json(issue);
});


// return book (creates pending fine if any)
router.post('/return', auth, async (req,res)=>{
const { serial_no, actual_return_date } = req.body;
if (!serial_no || !actual_return_date) return res.status(400).json({ error: 'serial_no and actual_return_date required' });
const issue = await Issue.findOne({ serial_no, returned: false });
if (!issue) return res.status(404).json({ error: 'Issued record not found' });
const act = new Date(actual_return_date);
const due = new Date(issue.issue_date); due.setDate(due.getDate() + 15);
let fine = 0;
if (act > due) {
const diff = Math.ceil((act - due) / (1000*60*60*24));
fine = diff * 10; // Rs10 per day
}
issue.actual_return_date = act; issue.fine_amount = fine; await issue.save();
res.json({ fine, issue_id: issue._id });
});


// pay fine & complete return
router.post('/pay', auth, async (req,res)=>{
const { issue_id, paid_amount } = req.body;
if (!issue_id) return res.status(400).json({ error: 'issue_id required' });
const issue = await Issue.findById(issue_id);
if (!issue) return res.status(404).json({ error: 'Issue not found' });
if (issue.fine_amount > 0 && (!paid_amount || paid_amount < issue.fine_amount)) return res.status(400).json({ error: 'Insufficient payment' });
issue.returned = true; issue.fine_paid = true; await issue.save();
const book = await Book.findById(issue.book);
book.available = true; await book.save();
res.json({ ok: true });
});


module.exports = router;