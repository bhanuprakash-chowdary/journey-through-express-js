# journey-through-express-js

# Express Crash Course Practice 🚀

A lightweight Express.js REST API practice project.  
This project covers core Express concepts including routing, controllers, middleware, error handling, query strings, request params, and API requests from the frontend.

## 📚 Features
- Express HTTP server
- Static file serving
- REST API (CRUD)
- Custom middleware (logger)
- Custom 404 handler + error handler
- Body parsing with JSON + URL encoded
- Frontend fetch requests
- Organized folder structure with controllers & routes

## 🔧 Tech Stack
- Node.js
- Express.js
- Vanilla JS (frontend)
- HTML
- Colors npm package for logging


## ▶️ Run the App
```bash
npm install
npm run dev

The server runs by default on:

http://localhost:8000

```

## 🎯 API Routes

| Method |	Route |	Description |
|--------|--------|-------------|
| GET	| /api/posts	| Get all posts |
| GET	| /api/posts/:id	| Get a single post |
| POST	| /api/posts	| Create a new post |
| PUT	| /api/posts/:id	| Update a post |
| DELETE	| /api/posts/:id	| Delete a post |


## 🧪 Example Request Body (POST)
```bash
{
  "title": "New Post"
}
```
