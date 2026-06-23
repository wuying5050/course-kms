const NotebookService = require('../services/notebook.service');
const { success, created, paginated, error } = require('../utils/apiResponse');

class NotebookController {
  async list(req, res, next) {
    try {
      const notebooks = await NotebookService.list(req.query);
      return success(res, notebooks);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const notebook = await NotebookService.getById(req.params.id);
      return success(res, notebook);
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const { name, color, icon } = req.body;
      if (!name) {
        return error(res, 'MISSING_NAME', '笔记本名称不能为空', 400);
      }
      const notebook = await NotebookService.create({ name, color, icon });
      return created(res, notebook);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const notebook = await NotebookService.update(req.params.id, req.body);
      return success(res, notebook, '更新成功');
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await NotebookService.delete(req.params.id);
      return success(res, null, result.message);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new NotebookController();
