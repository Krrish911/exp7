const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
cors: { origin: "*" }
});

// Sample product API
let products = [
{ id: 1, name: "Shoes", price: 200 },
{ id: 2, name: "Shirt", price: 100 }
];

app.get("/products", (req, res) => {
res.json(products);
});

// Socket.io chat
io.on("connection", (socket) => {
console.log("User connected");

socket.on("message", (msg) => {
io.emit("message", msg);
});
});

server.listen(5000, () => {
console.log("Server running on port 5000");
});
