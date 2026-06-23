const mongoose = require('mongoose');

const NotebookSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  color: { type: String, default: '#7C3AED' },
  icon: { type: String, default: 'book' },
  description: { type: String, default: '', trim: true, maxlength: 200 },
  sortIndex: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

NotebookSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

NotebookSchema.virtual('noteCount', {
  ref: 'Note',
  localField: '_id',
  foreignField: 'notebookId',
  count: true
});

NotebookSchema.set('toJSON', { virtuals: true });
NotebookSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Notebook', NotebookSchema);
