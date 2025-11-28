require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');
const cors = require('cors');


app.use(express.json());
app.use(cors());


const PORT = process.env.PORT || 5000;
(async ()=>{
try {
await connectDB(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lms');
console.log('Mongo connected');
// routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/books', require('./routes/books'));
app.use('/api/memberships', require('./routes/memberships'));
app.use('/api/transactions', require('./routes/transactions'));


app.listen(PORT, ()=> console.log('Server started on '+PORT));
} catch (err) {
console.error(err);
process.exit(1);
}
})();