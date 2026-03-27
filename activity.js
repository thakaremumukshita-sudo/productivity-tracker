// Activity.js
const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  activityData: Object,          // stores site times
  timestamp: { type: Date, default: Date.now }  // when data was recorded
});

module.exports = mongoose.model('Activity', activitySchema);