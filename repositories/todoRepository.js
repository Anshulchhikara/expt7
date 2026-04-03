const Todo = require('../models/Todo');

class TodoRepository {
  async findAll() {
    return await Todo.find();
  }

  async findById(id) {
    return await Todo.findOne({ id });
  }

  async create(todoData) {
    const todo = new Todo(todoData);
    return await todo.save();
  }

  async update(id, updateData) {
    return await Todo.findOneAndUpdate({ id }, updateData, { new: true });
  }

  async delete(id) {
    return await Todo.findOneAndDelete({ id });
  }
}

module.exports = new TodoRepository();