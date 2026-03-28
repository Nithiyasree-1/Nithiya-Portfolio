const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const Contact = require('./models/Contact');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio_db';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes
app.post('/api/contact', async (req, res) => {
    console.log('📬 NEW SUBMISSION RECEIVED:', req.body);
    try {
        const { name, email, message } = req.body;

        // Basic validation
        if (!name || !email || !message) {
            console.log('⚠️ VALIDATION FAILED: Missing fields');
            return res.status(400).json({ success: false, message: 'Please provide all fields' });
        }

        // Create new contact record
        const newContact = new Contact({
            name,
            email,
            message
        });

        // Save to database
        await newContact.save();
        console.log('✅ DATA SAVED TO MONGODB SUCCESSFULLY');

        res.status(201).json({ success: true, message: 'Message saved successfully!' });
    } catch (error) {
        console.error('❌ DATABASE ERROR:', error);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
