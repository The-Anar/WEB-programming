
"use strict";

const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const { URL } = require("node:url");

const { sendJSON, sendText } = require("./modules/response");

const {
  getAllStudents,
  getStudentById,
  addStudent
} = require("./modules/studentStore");

const PORT = Number(process.env.PORT) || 3000;
const MAX_BODY_SIZE = 1024 * 1024;

// Allow the coursework page to communicate with this API.
function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
}

async function readRequestBody(req) {
  const chunks = [];
  let size = 0;

  for await (const chunk of req) {
    size += chunk.length;

    if (size > MAX_BODY_SIZE) {
      const error = new Error("Request body is too large.");
      error.statusCode = 413;
      throw error;
    }

    chunks.push(chunk);
  }

  const rawBody = Buffer.concat(chunks).toString("utf8");

  if (!rawBody.trim()) return {};

  try {
    return JSON.parse(rawBody);
  } catch {
    const error = new Error("Request body must contain valid JSON.");
    error.statusCode = 400;
    throw error;
  }
}

function isValidStudent(data) {
  return Boolean(
    data &&
    typeof data.name === "string" &&
    data.name.trim().length > 0 &&
    typeof data.major === "string" &&
    data.major.trim().length > 0 &&
    Number.isInteger(data.year) &&
    data.year >= 1 &&
    data.year <= 6
  );
}

async function handleRequest(req, res) {
  // Add CORS headers to every response.
  setCorsHeaders(res);

  // Handle browser preflight requests.
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  try {
    const requestURL = new URL(
      req.url,
      `http://${req.headers.host || "localhost"}`
    );

    const pathname = decodeURIComponent(requestURL.pathname);

    // GET /
    if (pathname === "/" && req.method === "GET") {
      return sendJSON(res, 200, {
        message: "Welcome to Anar's Node.js HTTP Server!",
        project: "Student Information API",
        endpoints: [
          "GET /",
          "GET /time",
          "GET /health",
          "GET /students",
          "GET /students/:id",
          "POST /students",
          "GET /about"
        ]
      });
    }

    // GET /time
    if (pathname === "/time" && req.method === "GET") {
      return sendJSON(res, 200, {
        currentTime: new Date().toISOString(),
        timezone: "UTC"
      });
    }

    // GET /health
    if (pathname === "/health" && req.method === "GET") {
      return sendJSON(res, 200, {
        status: "OK",
        uptimeSeconds: Number(process.uptime().toFixed(2))
      });
    }

    // GET /about
    if (pathname === "/about" && req.method === "GET") {
      const aboutPath = path.join(__dirname, "public", "about.txt");
      const content = await fs.readFile(aboutPath, "utf8");

      return sendText(res, 200, content);
    }

    // GET /students
    if (pathname === "/students" && req.method === "GET") {
      const students = await getAllStudents();

      return sendJSON(res, 200, {
        count: students.length,
        students
      });
    }

    // POST /students
    if (pathname === "/students" && req.method === "POST") {
      const body = await readRequestBody(req);

      if (!isValidStudent(body)) {
        return sendJSON(res, 400, {
          error: "Invalid student data.",
          required: {
            name: "Non-empty string",
            major: "Non-empty string",
            year: "Integer from 1 to 6"
          }
        });
      }

      const student = await addStudent(body);

      return sendJSON(res, 201, {
        message: "Student created successfully.",
        student
      });
    }

    // GET /students/:id
    const studentMatch = pathname.match(/^\/students\/(\d+)$/);

    if (studentMatch && req.method === "GET") {
      const student = await getStudentById(Number(studentMatch[1]));

      if (!student) {
        return sendJSON(res, 404, {
          error: "Student not found."
        });
      }

      return sendJSON(res, 200, { student });
    }

    // Check whether the requested route exists.
    const knownPath =
      pathname === "/" ||
      pathname === "/time" ||
      pathname === "/health" ||
      pathname === "/about" ||
      pathname === "/students" ||
      /^\/students\/\d+$/.test(pathname);

    if (knownPath) {
      res.setHeader(
        "Allow",
        pathname === "/students" ? "GET, POST" : "GET"
      );

      return sendJSON(res, 405, {
        error: "Method not allowed."
      });
    }

    // 404 Not Found
    return sendJSON(res, 404, {
      error: "Route not found."
    });

  } catch (error) {
    console.error("Request error:", error);

    if (!res.headersSent) {
      const statusCode = error.statusCode || 500;

      return sendJSON(res, statusCode, {
        error: statusCode >= 500
          ? "Internal server error."
          : error.message
      });
    }

    res.end();
  }
}

// Create the HTTP server.
const server = http.createServer((req, res) => {
  handleRequest(req, res);
});

// Start listening.
server.listen(PORT, () => {
  console.log("-----------------------------------");
  console.log(" Anar's Node.js HTTP Server");
  console.log("-----------------------------------");
  console.log(`Server running at http://localhost:${PORT}`);
  console.log("Press Ctrl + C to stop the server.");
});

server.on("error", error => {
  console.error("Server error:", error);
  process.exitCode = 1;
});
