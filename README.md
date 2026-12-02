# Express Task Manager: RESTful Task Management with SQLite

## Live Demo

https://express-task-manager-sqlite.vercel.app

Lightweight task management REST API and web application built with Express.js, SQLite3, and CORS middleware.

```mermaid
graph TD
    Client[REST Client / Frontend] --> Express[Express.js Application Router]
    Express --> Middleware[CORS & JSON Body Parser]
    Middleware --> Controller[Task Controller]
    Controller --> SQLite[(SQLite3 Embedded Database)]
```

## API Endpoints

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| `GET` | `/api/tasks` | Retrieve all active tasks |
| `GET` | `/api/tasks/:id` | Fetch task details by unique ID |
| `POST` | `/api/tasks` | Create a new task item |
| `PUT` | `/api/tasks/:id` | Update status, title, or description |
| `DELETE` | `/api/tasks/:id` | Remove task record |

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js 4.18+
- **Persistence**: SQLite3

## Running Locally

```bash
# Install dependencies
npm install

# Start server
npm start
```
