const { Schema, model } = require('mongoose');
module.exports = model('Job', new Schema({
  company: String, title: String, location: String,
  type: { type: String, default: 'Full Time' },
  experience: String, description: String,
  skills: [String],
}, { timestamps: true }));
