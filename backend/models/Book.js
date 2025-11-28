const mongoose = require('mongoose');
const BookSchema = new mongoose.Schema({
title: { type: String, required: true },
author: { type: String, required: true },
type: { type: String, enum: ['book','movie'], default: 'book' },
serial_no: { type: String, required: true, unique: true },
available: { type: Boolean, default: true }
});
module.exports = mongoose.model('Book', BookSchema);