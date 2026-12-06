# Anar's Node.js HTTP Server

**Course:** Gachon University — Web Programming, Week 14  
**Developer:** Batsuren Anar  
**Student ID:** 202637018

## Requirements
- Node.js 22.9.0 or newer
- npm (included with Node.js)

Check versions:

```powershell
node --version
npm --version
```

## Start the server

Open a terminal in this folder and run:

```powershell
npm start
```

The server listens at `http://localhost:3000`.

For automatic restarts during development:

```powershell
npm run dev
```

Stop the server with `Ctrl + C`.

## API endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/` | API welcome message and endpoint list |
| GET | `/time` | Current server time in ISO format |
| GET | `/health` | Server health and uptime |
| GET | `/students` | List all students |
| GET | `/students/:id` | Retrieve one student by ID |
| POST | `/students` | Add a student |
| GET | `/about` | Read project information |

Unknown routes return `404`. Unsupported methods on known routes return `405`.

## Add a student with PowerShell

With the server running, open a second PowerShell window:

```powershell
Invoke-RestMethod `
  -Uri "http://localhost:3000/students" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"name":"Alex Kim","major":"Computer Science","year":2}'
```

Then request the student list:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/students"
```

Student records are persisted in `data/students.json`.

## Implementation concepts
- Node.js built-in `http`, `fs/promises`, `path`, and `url` modules
- CommonJS modules (`require` and `module.exports`)
- Asynchronous file operations with `async`/`await`
- JSON request parsing and input validation
- HTTP methods and status codes
- Environment configuration through `.env`
- Error handling for malformed JSON, oversized bodies, missing students, and unknown routes
