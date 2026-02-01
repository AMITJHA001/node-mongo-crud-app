import http from "http";
import { ObjectId } from "mongodb";
// import { connectDB, db } from "./db.js";
// import { getRequestBody } from "./utils.js";

// await connectDB();

const server = http.createServer(async (req, res) => {
  if (req.url == "/" && req.method == "GET") {
    console.log("1");
    return res.end("Hello world!");
  }

  if (req.url == "/users" && req.method == "POST") {
    console.log("2");
    res.writeHead(201, { "Content-Type": "application/json" });
    return res.end("Hello world!");
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  return res.end("Route not found");
});

server.listen(5000, () => {
  console.log("server is running!");
});
