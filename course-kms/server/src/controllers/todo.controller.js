const TodoService = require('../services/todo.service');
const { success, created, error } = require('../utils/apiResponse');

class TodoController {
  async list(req, res, next) {
    try {
      const result = await TodoService.list(req.query);
      return res.json({
        success: true,
        data: result.todos,
        pagination: result.pagination,
        message: 'ok',
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const todo = await TodoService.getById(req.params.id);
      return success(res, todo);
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const { text, date, deadline, priority, category } = req.body;
      if (!text) {
        return error(res, 'MISSING_TEXT', '待办内容不能为空', 400);
      }
      if (!date) {
        return error(res, 'MISSING_DATE', '请选择日期', 400);
      }
      const todo = await TodoService.create({ text, date, deadline, priority, category });
      return created(res, todo);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const todo = await TodoService.update(req.params.id, req.body);
      return success(res, todo, '更新成功');
    } catch (err) {
      next(err);
    }
  }

  async toggle(req, res, next) {
    try {
      const todo = await TodoService.toggle(req.params.id);
      return success(res, todo);
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const result = await TodoService.delete(req.params.id);
      return success(res, null, result.message);
    } catch (err) {
      next(err);
    }
  }

  async deleteCompleted(req, res, next) {
    try {
      const result = await TodoService.deleteCompleted();
      return success(res, null, result.message);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new TodoController();
