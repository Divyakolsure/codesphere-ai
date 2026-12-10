const { Schema, model } = require('mongoose');
module.exports = model('Project', new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: String, stack: String, description: String, repoUrl: String,
}, { timestamps: true }));
