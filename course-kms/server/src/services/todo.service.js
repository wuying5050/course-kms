const Todo = require('../models/Todo.model');

class TodoService {
  async list(query = {}) {
    const { date, completed, priority, category, page = 1, limit = 50 } = query;

    const filter = {};
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    }
    if (completed !== undefined) filter.completed = completed === 'true';
    if (priority) filter.priority = priority;
    if (category) filter.category = category;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const [todos, total] = await Promise.all([
      Todo.find(filter).sort({ date: 1, priority: -1 }).skip(skip).limit(parseInt(limit)),
      Todo.countDocuments(filter)
    ]);

    return {
      todos,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit))
      }
    };
  }

  async getById(id) {
    const todo = await Todo.findById(id);
    if (!todo) {
      const err = new Error('待办不存在');
      err.statusCode = 404;
      throw err;
    }
    return todo;
  }

  async create(data) {
    if (data.deadline && typeof data.deadline === 'string') {
      data.deadline = new Date(data.deadline);
    }
    if (data.date && typeof data.date === 'string') {
      data.date = new Date(data.date);
    }
    const todo = await Todo.create(data);
    return todo;
  }

  async update(id, data) {
    if (data.deadline && typeof data.deadline === 'string') {
      data.deadline = new Date(data.deadline);
    }
    const todo = await Todo.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    });
    if (!todo) {
      const err = new Error('待办不存在');
      err.statusCode = 404;
      throw err;
    }
    return todo;
  }

  async toggle(id) {
    const todo = await Todo.findById(id);
    if (!todo) {
      const err = new Error('待办不存在');
      err.statusCode = 404;
      throw err;
    }
    todo.completed = !todo.completed;
    await todo.save();
    return todo;
  }

  async delete(id) {
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) {
      const err = new Error('待办不存在');
      err.statusCode = 404;
      throw err;
    }
    return { message: '待办已删除' };
  }

  async deleteCompleted() {
    const result = await Todo.deleteMany({ completed: true });
    return { message: `已删除 ${result.deletedCount} 条已完成的待办` };
  }
}

module.exports = new TodoService();
