const { Schema, model } = require('mongoose');
module.exports = model('User', new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  title: { type: String, default: 'Developer' },
  about: { type: String, default: '' },
  skills: { type: [String], default: [] },
  solved: [{ type: Schema.Types.ObjectId, ref: 'Problem' }],
}, { timestamps: true }));
