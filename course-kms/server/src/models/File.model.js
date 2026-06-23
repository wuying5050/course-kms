const mongoose = require('mongoose');

const FileSchema = new mongoose.Schema({
  originalName: { type: String, required: true },
  filename: { type: String, required: true, unique: true },
  mimetype: { type: String, required: true },
  size: { type: Number, required: true },
  path: { type: String, required: true },
  url: { type: String },
  category: {
    type: String,
    enum: ['note-attachment', 'tool-file', 'avatar'],
    default: 'note-attachment'
  },
  noteId: { type: mongoose.Schema.Types.ObjectId, ref: 'Note' },
  metadata: {
    width: Number,
    height: Number,
    duration: Number,
    pageCount: Number
  },
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('File', FileSchema);
