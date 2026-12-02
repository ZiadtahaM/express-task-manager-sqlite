const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// On Vercel the project filesystem is read-only, so the database lives in /tmp.
// Data there is ephemeral: it resets when the serverless instance recycles.
const dbPath = process.env.VERCEL
  ? path.join('/tmp', 'tasks.db')
  : path.resolve(__dirname, 'tasks.db');

const isNew = !fs.existsSync(dbPath);
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT 0
  )`);
  if (isNew && process.env.VERCEL) {
    const seed = db.prepare('INSERT INTO tasks (title, description, completed) VALUES (?, ?, ?)');
    seed.run('Welcome to the live demo', 'This task was seeded on first run. Data resets when the demo instance recycles.', 0);
    seed.run('Try it out', 'Add, complete and delete tasks with the API or the UI.', 0);
    seed.finalize();
  }
});

const getTasks = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM tasks', [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

const addTask = (title, description) => {
  return new Promise((resolve, reject) => {
    db.run('INSERT INTO tasks (title, description) VALUES (?, ?)', [title, description], function (err) {
      if (err) reject(err);
      else resolve(this.lastID);
    });
  });
};

const updateTask = (id, completed) => {
  return new Promise((resolve, reject) => {
    db.run('UPDATE tasks SET completed = ? WHERE id = ?', [completed ? 1 : 0, id], function (err) {
      if (err) reject(err);
      else resolve();
    });
  });
};

const deleteTask = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM tasks WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      else resolve();
    });
  });
};

module.exports = {
  getTasks,
  addTask,
  updateTask,
  deleteTask
};
