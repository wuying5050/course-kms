const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true, maxlength: 200, default: '无标题' },
  content: { type: String, default: '' },
  plainText: { type: String, default: '' },
  tags: [{ type: String, trim: true }],
  attachments: [{
    fileId: { type: mongoose.Schema.Types.ObjectId, ref: 'File' },
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    uploadedAt: { type: Date, default: Date.now }
  }],
  notebookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Notebook',
    required: true,
    index: true
  },
  isPinned: { type: Boolean, default: false },
  colorMark: { type: String, default: null },
  aiSummary: { type: String, default: '' },
  aiQuiz: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

NoteSchema.index({ notebookId: 1, updatedAt: -1 });
NoteSchema.index({ tags: 1 });
NoteSchema.index({ plainText: 'text' });

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

NoteSchema.pre('save', function(next) {
  if (this.isModified('content')) {
    this.plainText = stripHtml(this.content);
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Note', NoteSchema);
