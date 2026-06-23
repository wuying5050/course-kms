const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
  text: { type: String, required: true, maxlength: 500 },
  completed: { type: Boolean, default: false },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  deadline: Date,
  date: { type: Date, required: true, index: true },
  category: {
    type: String,
    enum: ['course', 'homework', 'review', 'other'],
    default: 'other'
  },
  completedAt: Date,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

TodoSchema.index({ date: 1, completed: 1 });

TodoSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.isModified('completed') && this.completed && !this.completedAt) {
    this.completedAt = Date.now();
  }
  next();
});

module.exports = mongoose.model('Todo', TodoSchema);
