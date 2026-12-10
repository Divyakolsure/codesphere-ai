const { Schema, model } = require('mongoose');
module.exports = model('Problem', new Schema({
  title: String,
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'] },
  topic: String,
  description: String,
  example: String,
  fnName: String,
  starterCode: String,
  acceptance: { type: Number, default: 50 },
  tests: [{ args: Array, expected: Schema.Types.Mixed }],
}));
