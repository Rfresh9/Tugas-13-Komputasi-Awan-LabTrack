const http = require("http");
const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const APP_ENV = process.env.APP_ENV || "development";
const FRONTEND_PORT = Number(process.env.FRONTEND_PORT || 3000);
const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:8000/api";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || "/").split("?")[0];

  if (cleanUrl === "/config.js") {
    const configPayload = `window.APP_CONFIG = ${JSON.stringify({
      APP_ENV,
      API_BASE_URL,
    })};\n`;
    res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8" });
    return res.end(configPayload);
  }

  const target = cleanUrl === "/" ? "/login.html" : cleanUrl;
  const safePath = path.normalize(target).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(__dirname, safePath);

  if (!filePath.startsWith(__dirname) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("404 Not Found");
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(FRONTEND_PORT, () => {
  console.log(`LabTrack Frontend (${APP_ENV}) berjalan di http://localhost:${FRONTEND_PORT}`);
  console.log(`Menggunakan API_BASE_URL=${API_BASE_URL}`);
});
