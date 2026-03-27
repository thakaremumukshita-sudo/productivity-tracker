// server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();  // load MONGO_URI from .env

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());  // parse JSON body

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

// Activity model
const Activity = require('./Activity');

// Routes
app.get('/', (req, res) => {
    res.send("Server is running");
});

// Save activity data from Chrome extension
app.post('/saveData', async (req, res) => {
    const { activityData, timestamp } = req.body;

    if (!activityData) {
        return res.status(400).send("No activity data provided");
    }

    try {
        const activity = new Activity({ activityData, timestamp });
        await activity.save();
        res.status(200).send("Data saved successfully");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving data");
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});