const todoRepository = require('../repositories/todoRepository');

class TodoController {
  async getAllTodos(req, res) {
    try {
      const todos = await todoRepository.findAll();
      res.json(todos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getTodoById(req, res) {
    try {
      const { id } = req.params;
      const todo = await todoRepository.findById(parseInt(id));
      if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
      }
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createTodo(req, res) {
    try {
      const { id, title, status } = req.body;
      const todo = await todoRepository.create({ id, title, status });
      res.status(201).json(todo);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateTodo(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;
      const todo = await todoRepository.update(parseInt(id), updateData);
      if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
      }
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteTodo(req, res) {
    try {
      const { id } = req.params;
      const todo = await todoRepository.delete(parseInt(id));
      if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
      }
      res.json({ message: 'Todo deleted' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new TodoController();