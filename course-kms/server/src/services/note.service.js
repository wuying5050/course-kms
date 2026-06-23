const Note = require('../models/Note.model');
const File = require('../models/File.model');
const fs = require('fs');
const path = require('path');

class NoteService {
  async list(query = {}) {
    const {
      notebookId, tag, keyword, isPinned,
      sortBy = 'updatedAt', order = 'desc',
      page = 1, limit = 20
    } = query;

    const filter = {};
    if (notebookId) filter.notebookId = notebookId;
    if (tag) filter.tags = tag;
    if (isPinned !== undefined) filter.isPinned = isPinned === 'true';
    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { plainText: { $regex: keyword, $options: 'i' } }
      ];
    }

    const sortOrder = order === 'desc' ? -1 : 1;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [notes, total] = await Promise.all([
      Note.find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(parseInt(limit))
        .lean(),
      Note.countDocuments(filter)
    ]);

    return {
      notes,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    };
  }

  async getById(id) {
    const note = await Note.findById(id);
    if (!note) {
      const err = new Error('笔记不存在');
      err.statusCode = 404;
      throw err;
    }
    return note;
  }

  async create(data) {
    const note = await Note.create(data);
    return note;
  }

  async update(id, data) {
    const note = await Note.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    });
    if (!note) {
      const err = new Error('笔记不存在');
      err.statusCode = 404;
      throw err;
    }
    return note;
  }

  async delete(id) {
    const note = await Note.findById(id);
    if (!note) {
      const err = new Error('笔记不存在');
      err.statusCode = 404;
      throw err;
    }

    if (note.attachments && note.attachments.length > 0) {
      for (const att of note.attachments) {
        if (att.fileId) {
          const file = await File.findById(att.fileId);
          if (file && file.path && fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
          await File.deleteOne({ _id: att.fileId });
        }
      }
    }

    await note.deleteOne();
    return { message: '笔记已删除' };
  }

  async addAttachment(noteId, fileData) {
    const note = await Note.findById(noteId);
    if (!note) {
      const err = new Error('笔记不存在');
      err.statusCode = 404;
      throw err;
    }

    const fileRecord = await File.create({
      originalName: fileData.originalname,
      filename: fileData.filename,
      mimetype: fileData.mimetype,
      size: fileData.size,
      path: fileData.path,
      url: `/api/files/${fileData.filename}/download`,
      category: 'note-attachment',
      noteId: noteId
    });

    const attachment = {
      fileId: fileRecord._id,
      filename: fileData.filename,
      originalName: fileData.originalname,
      mimetype: fileData.mimetype,
      size: fileData.size
    };

    note.attachments.push(attachment);
    await note.save();

    return { note, attachment };
  }

  async deleteAttachment(noteId, attachmentId) {
    const note = await Note.findById(noteId);
    if (!note) {
      const err = new Error('笔记不存在');
      err.statusCode = 404;
      throw err;
    }

    const attachment = note.attachments.id(attachmentId);
    if (!attachment) {
      const err = new Error('附件不存在');
      err.statusCode = 404;
      throw err;
    }

    if (attachment.fileId) {
      const file = await File.findById(attachment.fileId);
      if (file && file.path && fs.existsSync(file.path)) {
        fs.unlinkSync(file.path);
      }
      await File.deleteOne({ _id: attachment.fileId });
    }

    note.attachments.pull(attachmentId);
    await note.save();
    return { message: '附件已删除' };
  }
}

module.exports = new NoteService();
