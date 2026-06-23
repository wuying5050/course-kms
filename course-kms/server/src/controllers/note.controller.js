const NoteService = require('../services/note.service');
const { success, created, paginated, error } = require('../utils/apiResponse');

class NoteController {
  async list(req, res, next) {
    try {
      const result = await NoteService.list(req.query);
      return paginated(res, result.notes, result.pagination);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const note = await NoteService.getById(req.params.id);
      return success(res, note);
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const { title, content, tags, notebookId, isPinned, colorMark } = req.body;
      if (!notebookId) {
        return error(res, 'MISSING_NOTEBOOK', '请选择笔记本', 400);
      }
      const note = await NoteService.create({
        title, content, tags, notebookId, isPinned, colorMark
      });
      return created(res, note);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const note = await NoteService.update(req.params.id, req.body);
      return success(res, note, '更新成功');
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await NoteService.delete(req.params.id);
      return success(res, null, result.message);
    } catch (err) {
      next(err);
    }
  }

  async addAttachment(req, res, next) {
    try {
      if (!req.file) {
        return error(res, 'NO_FILE', '请选择文件', 400);
      }
      const { note, attachment } = await NoteService.addAttachment(req.params.id, req.file);
      return created(res, { note, attachment }, '附件上传成功');
    } catch (err) {
      next(err);
    }
  }

  async deleteAttachment(req, res, next) {
    try {
      const result = await NoteService.deleteAttachment(req.params.id, req.params.attachmentId);
      return success(res, null, result.message);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new NoteController();
