const Notebook = require('../models/Notebook.model');
const Note = require('../models/Note.model');

class NotebookService {
  async list(query = {}) {
    const { sort = 'sortIndex', order = 'asc' } = query;
    const sortOrder = order === 'desc' ? -1 : 1;
    const notebooks = await Notebook.find()
      .sort({ [sort]: sortOrder })
      .populate('noteCount');
    return notebooks;
  }

  async getById(id) {
    const notebook = await Notebook.findById(id).populate('noteCount');
    if (!notebook) {
      const err = new Error('笔记本不存在');
      err.statusCode = 404;
      throw err;
    }
    return notebook;
  }

  async create(data) {
    const notebook = await Notebook.create(data);
    return notebook;
  }

  async update(id, data) {
    const notebook = await Notebook.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).populate('noteCount');
    if (!notebook) {
      const err = new Error('笔记本不存在');
      err.statusCode = 404;
      throw err;
    }
    return notebook;
  }

  async delete(id) {
    const notebook = await Notebook.findById(id);
    if (!notebook) {
      const err = new Error('笔记本不存在');
      err.statusCode = 404;
      throw err;
    }
    await Note.deleteMany({ notebookId: id });
    await notebook.deleteOne();
    return { message: '笔记本及其下所有笔记已删除' };
  }
}

module.exports = new NotebookService();
