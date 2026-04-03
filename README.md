# Todo List API

A Node.js Express API for managing a todo list using MongoDB.

## Features

- Create, read, update, delete todos
- Schema: id (integer), title (string), status (boolean)

## Installation

1. Install dependencies:
   ```
   npm install
   ```

2. Ensure MongoDB is running on localhost:27017

3. Start the server:
   ```
   npm start
   ```

The server will run on port 3000.

## API Endpoints

- GET /api/todos - Get all todos
- GET /api/todos/:id - Get todo by id
- POST /api/todos - Create a new todo (body: {id, title, status})
- PUT /api/todos/:id - Update todo by id
- DELETE /api/todos/:id - Delete todo by id