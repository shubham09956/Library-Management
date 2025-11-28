const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const auth = require('../middleware/auth');


// add book (admin only) --> check req.user.role
router.post('/', auth, async (req,res)=>{
if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
const { title, author, type, serial_no } = req.body;
if (!title || !author || !serial_no) return res.status(400).json({ error: 'All fields mandatory' });
const exists = await Book.findOne({ serial_no });
if (exists) return res.status(400).json({ error: 'Serial exists' });
const book = new Book({ title, author, type: type||'book', serial_no });
await book.save();
res.json(book);
});


// update book
router.put('/:id', auth, async (req,res)=>{
if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
const { title, author, type, serial_no } = req.body;
if (!title || !author || !serial_no) return res.status(400).json({ error: 'All fields mandatory' });
const book = await Book.findById(req.params.id);
if (!book) return res.status(404).json({ error: 'Book not found' });
book.title = title; book.author = author; book.type = type; book.serial_no = serial_no;
await book.save();
res.json(book);
});


// search books
router.get('/', auth, async (req,res)=>{
const { title, author } = req.query;
const q = {};
if (title) q.title = { $regex: title, $options: 'i' };
if (author) q.author = { $regex: author, $options: 'i' };
const list = await Book.find(q);
res.json(list);
});
module.exports = router;